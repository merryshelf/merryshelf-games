/* Plaster Pals: the paint engine.
   Every figurine has texture coordinates, so paint lives in textures rather than on the corners of its triangles. A brush
   stroke is drawn by laying the figurine out flat (its texture coordinates as positions) and asking, for each texel, how far
   that point of the surface is from the stroke. The textures hold:
     color   the paint, premultiplied by how much plaster it covers
     finish  gloss, metal and glitter, premultiplied the same way
     glow    paint that shines in the dark (only drawn once some is used)
     dust    plaster dust still to be brushed off
   A paint job is the list of things done to it ("ops"). Undo, saving and repainting all replay that list. */

const FINISH = {
  matte: { n: 'Matte', v: [0, 0, 0], g: 0 }, gloss: { n: 'Glossy', v: [1, 0, 0], g: 0 }, metal: { n: 'Metallic', v: [.35, 1, 0], g: 0 },
  glitter: { n: 'Glitter', v: [.7, 0, 1], g: 0 }, glow: { n: 'Glow in the dark', v: [.1, 0, 0], g: 1 }
};
const PATTERN = ['solid', 'fade', 'spots', 'stripes', 'speckles', 'checks'];
const STAMP = ['star', 'heart', 'flower', 'dot', 'ring', 'moon', 'paw', 'sparkle', 'snowflake', 'tree'];
const SEG = 16;                      // stroke points drawn per pass

const NOISE_GLSL = `
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm3(vec3 p){return n3(p)*.55+n3(p*2.1+7.)*.3+n3(p*4.3+3.)*.15;}`;

/* how strongly a vertex belongs to one region compared with its strongest other region: > 0 inside, < 0 outside */
const REGION_GLSL = `
attribute vec4 w0,w1,w2,w3;
float member(int r){float s=0.,m=0.;for(int i=0;i<16;i++){float v=i<4?w0[i]:i<8?w1[i-4]:i<12?w2[i-8]:w3[i-12];if(i==r)s=v;else m=max(m,v);}return s-m;}`;

class Painter {
  constructor(renderer, size) {
    this.R = renderer; this.size = size; this.ops = []; this.redo = []; this.hasGlow = false;
    const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy()), rt = (s, mips = true) => new THREE.WebGLRenderTarget(s, s, { minFilter: mips ? THREE.LinearMipmapLinearFilter : THREE.NearestFilter, magFilter: THREE.LinearFilter, generateMipmaps: false, anisotropy: aniso, depthBuffer: false, stencilBuffer: false });
    this.color = rt(size); this.finish = rt(size / 2); this.glow = rt(size / 4); this.dust = rt(size / 2);
    this.slots = [0, 1].map(() => ({ at: -1, glow: false, t: [rt(size, false), rt(size / 2, false), rt(size / 4, false)] }));
    this.cam = new THREE.Camera(); this.scene = new THREE.Scene();
    const P = []; for (let i = 0; i <= SEG; i++) P.push(new THREE.Vector3());
    this.u = {
      uMode: { value: 0 }, uOut: { value: 0 }, uCol: { value: new THREE.Vector3() }, uFin: { value: new THREE.Vector4() }, uReg: { value: 0 }, uMask: { value: 0 }, uPat: { value: 0 }, uShape: { value: 0 },
      uP: { value: P }, uN: { value: P.map(v => v.clone()) }, uCount: { value: 0 }, uRad: { value: .2 }, uO: { value: new THREE.Vector3() }, uT: { value: new THREE.Vector3() }, uB: { value: new THREE.Vector3() }, uFront: { value: 99 }, uSpan: { value: new THREE.Vector2(0, 1) }, uTool: { value: 0 }, uStrength: { value: 1 }
    };
    const M = (o) => new THREE.ShaderMaterial(Object.assign({
      uniforms: this.u, depthTest: false, depthWrite: false, side: THREE.DoubleSide, toneMapped: false, transparent: true, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation,
      vertexShader: `${REGION_GLSL}
uniform int uReg;varying vec3 vP,vN;varying float vSel;
void main(){vP=position;vN=normal;vSel=member(uReg);gl_Position=vec4(uv*2.-1.,0.,1.);}`,
      fragmentShader: Painter.FRAG
    }, o));
    this.over = M({ blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
    this.erase = M({ blendSrc: THREE.ZeroFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor });
    this.copyM = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'uniform sampler2D t;varying vec2 v;void main(){gl_FragColor=texture2D(t,v,-9.);}' });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.copyM); this.quad.frustumCulled = false; this.qScene = new THREE.Scene(); this.qScene.add(this.quad);
    this.mesh = null;
  }

  /* lay out a new figurine: its own triangles plus the seam skirt */
  setPal(D) {
    if (this.mesh) { this.scene.remove(this.mesh); this.mesh.geometry.dispose(); }
    const { v, uv, idx } = D.skirt, n = D.nv + v.length, g = new THREE.BufferGeometry(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), tc = new Float32Array(n * 2), ix = new Uint32Array(D.idx.length + idx.length);
    pos.set(D.pos); nor.set(D.nor); tc.set(D.uv); tc.set(uv, D.nv * 2); ix.set(idx); ix.set(D.idx, idx.length);        // skirts first, so real surface wins where they touch
    for (let i = 0; i < v.length; i++) for (let c = 0; c < 3; c++) { pos[(D.nv + i) * 3 + c] = D.pos[v[i] * 3 + c]; nor[(D.nv + i) * 3 + c] = D.nor[v[i] * 3 + c]; }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.BufferAttribute(tc, 2)); g.setIndex(new THREE.BufferAttribute(ix, 1));
    D.w.forEach((w, k) => { const a = new Uint8Array(n * 4); a.set(w); for (let i = 0; i < v.length; i++) for (let c = 0; c < 4; c++) a[(D.nv + i) * 4 + c] = w[v[i] * 4 + c]; g.setAttribute('w' + k, new THREE.BufferAttribute(a, 4, true)); });
    this.mesh = new THREE.Mesh(g, this.over); this.mesh.frustumCulled = false; this.scene.add(this.mesh); this.D = D;
    this.span = D.names.map(() => [1e9, -1e9]); for (let i = 0; i < D.nu; i++) { const s = this.span[D.reg[i]], y = D.pos[i * 3 + 1]; if (y < s[0]) s[0] = y; if (y > s[1]) s[1] = y; }
    this.ops = []; this.redo = []; this.hasGlow = false; this.slots.forEach(q => q.at = -1); [this.color, this.finish, this.glow].forEach(t => this.fill(t, 0, 0));
  }
  fill(target, c, a) { const R = this.R, k = new THREE.Color(), ka = R.getClearAlpha(); R.getClearColor(k); R.setRenderTarget(target); R.setClearColor(new THREE.Color(c, c, c), a); R.clear(true, false, false); R.setClearColor(k, ka); R.setRenderTarget(null); this.dirty = true; }

  pass(target, mat) {
    const R = this.R, ac = R.autoClear, sm = R.shadowMap.autoUpdate; R.autoClear = false; R.shadowMap.autoUpdate = false;
    this.mesh.material = mat; R.setRenderTarget(target); R.render(this.scene, this.cam); R.setRenderTarget(null); R.autoClear = ac; R.shadowMap.autoUpdate = sm; this.dirty = true;
  }
  copy(from, to) { const R = this.R, ac = R.autoClear, sm = R.shadowMap.autoUpdate; R.autoClear = true; R.shadowMap.autoUpdate = false; this.copyM.uniforms.t.value = from.texture; R.setRenderTarget(to); R.render(this.qScene, this.cam); R.setRenderTarget(null); R.autoClear = ac; R.shadowMap.autoUpdate = sm; }
  /* smaller copies of the textures for the figurine seen from afar; done once per frame at most */
  finishFrame() { if (!this.dirty) return false; this.dirty = false; const R = this.R, gl = R.getContext(); for (const t of [this.color, this.finish, this.dust, this.glow]) { const h = R.properties.get(t.texture).__webglTexture; if (!h) continue; R.state.bindTexture(gl.TEXTURE_2D, h); gl.generateMipmap(gl.TEXTURE_2D); } R.state.unbindTexture(); return true; }

  /* one drawing step into every texture that needs it */
  lay(op) {
    const u = this.u, erase = op.t === 'e', m = erase ? this.erase : this.over, F = FINISH[op.f] || FINISH.matte;
    if (!erase) { const c = op.c; u.uCol.value.set(...[1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255)); u.uFin.value.set(...F.v, F.g); }
    if (F.g && !erase) this.hasGlow = true;
    u.uOut.value = 0; this.pass(this.color, m); u.uOut.value = 1; this.pass(this.finish, m); if (this.hasGlow) { u.uOut.value = 2; this.pass(this.glow, m); }
  }
  setPoints(run, i, n) { const { uP, uN, uCount } = this.u; for (let k = 0; k < n; k++) { const p = run[i + k]; uP.value[k].set(p[0], p[1], p[2]); uN.value[k].set(p[3], p[4], p[5]); } uCount.value = n; }
  flipPoints(n) { const ax = this.D.flip || 'x', { uP, uN } = this.u; for (let k = 0; k < n; k++) { uP.value[k][ax] *= -1; uN.value[k][ax] *= -1; } }

  /* part of a stroke: points from..to of one run (used live while dragging, and for whole strokes on replay) */
  stroke(op, run, from = 0) {
    const u = this.u; u.uMode.value = 1; u.uTool.value = op.t === 's' ? 1 : 0; u.uRad.value = op.w; u.uReg.value = op.r < 0 ? 0 : op.r; u.uMask.value = op.r < 0 ? 0 : 1; u.uStrength.value = 1;
    for (let i = from; i < run.length; i += SEG) { const n = Math.min(SEG + 1, run.length - i); if (n === 1 && i > 0) break; this.setPoints(run, i, n); this.lay(op); if (op.m) { this.flipPoints(n); this.lay(op); } }
  }
  fillStep(op, front) { const u = this.u, s = this.span[op.r]; u.uMode.value = 0; u.uReg.value = op.r; u.uPat.value = Math.max(0, PATTERN.indexOf(op.p)); u.uO.value.set(...op.o); u.uFront.value = front; u.uSpan.value.set(s[0], s[1]); this.lay(op); }
  stamp(op) {
    const u = this.u, put = f => {
      const n = new THREE.Vector3(...op.n), up = new THREE.Vector3(...(op.up || [0, 1, 0])), o = new THREE.Vector3(...op.o), ax = this.D.flip || 'x'; if (f) { n[ax] *= -1; up[ax] *= -1; o[ax] *= -1; }
      const t = up.clone().cross(n); if (t.lengthSq() < 1e-4) t.set(1, 0, 0); t.normalize(); const b = n.clone().cross(t), a = f ? -op.a : op.a, ca = Math.cos(a), sa = Math.sin(a);
      u.uT.value.copy(t).multiplyScalar(ca).addScaledVector(b, sa); u.uB.value.copy(b).multiplyScalar(ca).addScaledVector(t, -sa); u.uO.value.copy(o); this.setPoints([[...op.o, n.x, n.y, n.z]], 0, 1); this.lay(op);
    };
    u.uMode.value = 2; u.uRad.value = op.w; u.uShape.value = STAMP.indexOf(op.s); u.uMask.value = 0; put(false); if (op.m) put(true);
  }
  draw(op) {
    if (op.t === 'g') op.l.forEach(o => this.draw(o)); else if (op.t === 'f') this.fillStep(op, 99); else if (op.t === 'k') this.stamp(op);
    else if (op.t === 'y') { if (this.onEye) this.onEye(op); } else op.q.forEach(run => this.stroke(op, run));
  }

  /* ---------- history ----------
     Two snapshots of the textures are kept, each remembering how many ops it holds, so undo seldom starts from bare plaster. */
  best(n) { return this.slots.reduce((b, s) => s.at >= 0 && s.at <= n && (!b || s.at > b.at) ? s : b, null); }
  mark() { const n = this.ops.length; if (this.slots.some(s => s.at === n)) return; const s = this.slots[0].at <= this.slots[1].at ? this.slots[0] : this.slots[1]; this.copy(this.color, s.t[0]); this.copy(this.finish, s.t[1]); if (this.hasGlow) this.copy(this.glow, s.t[2]); s.at = n; s.glow = this.hasGlow; }
  restore(s) { this.copy(s.t[0], this.color); this.copy(s.t[1], this.finish); if (s.glow) this.copy(s.t[2], this.glow); else this.fill(this.glow, 0, 0); this.hasGlow = s.glow; }
  forget(n) { this.slots.forEach(s => { if (s.at > n) s.at = -1; }); }
  commit(op, drawn = true) { this.redo = []; this.forget(this.ops.length); if (!drawn) this.draw(op); this.ops.push(op); const b = this.best(this.ops.length); if (this.ops.length - (b ? b.at : 0) >= 10) this.mark(); }
  replay() {
    this.forget(this.ops.length); const s = this.best(this.ops.length), n = this.ops.length, from = s ? s.at : 0;
    if (this.onEye) { this.onEye(null); this.ops.forEach(o => (o.t === 'g' ? o.l : [o]).forEach(q => q.t === 'y' && this.onEye(q))); }
    if (s) this.restore(s); else { this.hasGlow = false; [this.color, this.finish, this.glow].forEach(t => this.fill(t, 0, 0)); }
    const all = this.ops; for (let i = from; i < n; i++) { if (i === n - 8 && n - from > 16) { this.ops = all.slice(0, i); this.mark(); this.ops = all; } this.draw(all[i]); }
  }
  undo() { const op = this.ops.pop(); if (!op) return null; this.redo.push(op); this.replay(); return op; }
  again() { const op = this.redo.pop(); if (!op) return null; this.draw(op); this.ops.push(op); return op; }
  load(ops) { this.ops = ops; this.redo = []; this.slots.forEach(s => s.at = -1); this.replay(); }
  /* an op while it is still spreading: always drawn over the finished ones, so it ends up exactly as a replay would draw it */
  live(op, front) { this.mark(); this.restore(this.slots.find(s => s.at === this.ops.length)); (op.t === 'g' ? op.l : [op]).forEach(o => o.t === 'f' ? this.fillStep(o, front) : this.draw(o)); }

  /* ---------- dust ---------- */
  dustAll(on) { this.fill(this.dust, on ? 1 : 0, on ? 1 : 0); }
  sweep(run, from, w, strength) { const u = this.u; u.uMode.value = 3; u.uOut.value = 3; u.uRad.value = w; u.uMask.value = 0; u.uStrength.value = strength; for (let i = from; i < run.length; i += SEG) { const n = Math.min(SEG + 1, run.length - i); if (n === 1 && i > 0) break; this.setPoints(run, i, n); this.pass(this.dust, this.erase); } }
}

Painter.FRAG = `
uniform int uMode,uOut,uMask,uPat,uShape,uCount,uTool;uniform vec3 uCol,uO,uT,uB;uniform vec4 uFin;uniform vec3 uP[${SEG + 1}],uN[${SEG + 1}];uniform float uRad,uFront,uStrength;uniform vec2 uSpan;
varying vec3 vP,vN;varying float vSel;
${NOISE_GLSL}
float inside(){return smoothstep(-.12,-.02,vSel);}          /* reaches just past the border, so no plaster shows between two colors */

/* distance to the stroke in brush widths (x) and position across it for the bristle streaks (y); z = how much it faces the brush */
vec3 nearStroke(){
  vec3 best=vec3(9.,0.,0.);
  for(int i=0;i<${SEG};i++){
    if(i>0&&i>=uCount-1)break;
    vec3 a=uP[i],na=uN[i],ab=vec3(0.),nb=na;if(uCount>1){ab=uP[i+1]-a;nb=uN[i+1];}
    float l2=dot(ab,ab),t=l2>1e-8?clamp(dot(vP-a,ab)/l2,0.,1.):0.;vec3 n=normalize(mix(na,nb,t)+vec3(1e-5)),d=vP-a-ab*t;
    float up=dot(d,n);d-=n*up*.45;float r=length(d)/uRad,f=smoothstep(-.1,.3,dot(normalize(vN),n));
    vec3 side=l2>1e-8?normalize(cross(n,ab)):normalize(cross(n,vec3(.3,.9,.2)));
    if(f>.02&&r/max(f,.3)<best.x)best=vec3(r/max(f,.3),dot(d,side)/uRad,f);
  }
  return best;
}
/* the shapes for stamping, about 1 across: < 0 inside */
float shape(vec2 p){
  if(uShape==0){ /* star */ const vec2 k1=vec2(.809016994,-.587785252),k2=vec2(-k1.x,k1.y);p.y+=.04;p.x=abs(p.x);p-=2.*max(dot(k1,p),0.)*k1;p-=2.*max(dot(k2,p),0.)*k2;p.x=abs(p.x);p.y-=.92;vec2 ba=.46*vec2(-k1.y,k1.x)-vec2(0.,1.);float h=clamp(dot(p,ba)/dot(ba,ba),0.,.92);return length(p-ba*h)*sign(p.y*ba.x-p.x*ba.y)-.07;}
  if(uShape==1){ /* heart */ p=p*.62+vec2(0.,.52);p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(dot(p-vec2(.25,.75),p-vec2(.25,.75)))-.353553;vec2 q=p-.5*max(p.x+p.y,0.);return sqrt(min(dot(p-vec2(0.,1.),p-vec2(0.,1.)),dot(q,q)))*sign(p.x-p.y);}
  if(uShape==2){ /* flower: petals with a bare middle */ float a=atan(p.y,p.x),r=length(p);return max(r-(.62+.3*cos(a*5.)),.2-r);}
  if(uShape==3)return length(p)-.8;
  if(uShape==4)return abs(length(p)-.68)-.2;
  if(uShape==5)return max(length(p)-.88,.74-length(p-vec2(.42,.18)));
  if(uShape==6){ /* paw */ float d=length((p-vec2(0.,-.3))*vec2(.92,1.12))-.45;p.x=abs(p.x);d=min(d,length((p-vec2(.24,.56))*vec2(1.2,1.))-.23);return min(d,length((p-vec2(.64,.2))*vec2(1.15,1.))-.21);}
  if(uShape==8){ /* snowflake: six arms, each with two twigs */ float r=length(p),a=mod(atan(p.x,p.y)+.5235988,1.0471976)-.5235988;p=r*vec2(abs(sin(a)),cos(a));float d=max(p.x-.075,p.y-.95);vec2 k=vec2(.70711,.70711),q=p-vec2(0.,.3);d=min(d,length(q-k*clamp(dot(q,k),0.,.26))-.065);q=p-vec2(0.,.58);return min(d,length(q-k*clamp(dot(q,k),0.,.2))-.06);}
  if(uShape==9){ /* tree: three tiers and a trunk */ p.x=abs(p.x);float d=max(.3-p.y,p.x-.5*(.98-p.y)/.68);d=min(d,max(-.18-p.y,p.x-.66*(.58-p.y)/.76));d=min(d,max(-.66-p.y,p.x-.82*(.16-p.y)/.82));return min(d,max(p.x-.13,abs(p.y+.78)-.16));}
  /* sparkle */ p=abs(p);return (p.x*p.y*9.+(p.x+p.y)*.55-.5)*.6;
}
float pattern(){
  if(uPat==1)return smoothstep(.1,.9,(vP.y-uSpan.x)/max(.01,uSpan.y-uSpan.x)+(fbm3(vP*14.)-.5)*.16);
  if(uPat==2){float k=.5,d=9.;vec3 g=floor(vP/k);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 c=g+vec3(x,y,z),j=vec3(h31(c+1.7),h31(c+9.2),h31(c+4.4));d=min(d,length(vP-(c+.2+.6*j)*k)-k*(.24+.1*j.x));}return 1.-smoothstep(-.008,.008,d+(n3(vP*16.)-.5)*.02);}
  if(uPat==3){float y=vP.y+.09*sin(vP.x*3.+vP.z*2.2)+(n3(vP*3.)-.5)*.16;return smoothstep(-.06,.06,sin(y*19.));}
  if(uPat==4){float k=.15,d=9.;vec3 g=floor(vP/k);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int z=-1;z<2;z++){vec3 c=g+vec3(x,y,z),j=vec3(h31(c+2.7),h31(c+5.2),h31(c+8.4));if(j.y>.62)d=min(d,length(vP-(c+j)*k)-k*(.12+.3*j.x*j.x));}return 1.-smoothstep(-.005,.005,d);}
  if(uPat==5){vec3 q=vP*7.2;float s=sin(q.y+.4)*sin(atan(vP.x,vP.z)*max(3.,floor(length(vP.xz)*7.2+.5)));return smoothstep(-.03,.03,s);}
  return 1.;
}
void main(){
  float a=0.,tint=1.;
  if(uMode==0){ /* fill one part, spreading out from where the brush touched */
    float d=distance(vP,uO)+(fbm3(vP*5.)-.5)*.35;a=inside()*(1.-smoothstep(uFront-.05,uFront,d))*pattern();tint=1.+(fbm3(vP*vec3(9.,3.,9.))-.5)*.05;
  }else if(uMode==1){
    vec3 s=nearStroke();if(s.x>1.4)discard;
    if(uTool==0){ /* brush: bristle marks along the stroke, a dry ragged edge */
      float br=n3(vec3(s.y*9.,uCount>0?dot(vP,vec3(1.3,1.1,.9))*1.2:0.,3.)),e=n3(vP*30.)*.12+br*.16;a=1.-smoothstep(.76+e-.05,.8+e,s.x);tint=1.+(n3(vec3(s.y*16.,dot(vP,vec3(.8)),1.))-.5)*.11;
    }else{ /* sponge: a broken, airy dab */
      float g=fbm3(vP*17.)*.62+n3(vP*41.)*.38;a=smoothstep(.0,.13,1.12-s.x*.62-g*1.25+(1.-smoothstep(.0,1.05,s.x))*.16)*(1.-smoothstep(.92,1.12,s.x+g*.2));
    }
    a*=smoothstep(0.,.25,s.z);if(uMask==1)a*=inside();
  }else if(uMode==2){
    vec3 d=vP-uO;float h=abs(dot(d,uN[0]))/uRad;vec2 p=vec2(dot(d,uT),dot(d,uB))/uRad;if(h>1.3||abs(p.x)>1.3||abs(p.y)>1.3)discard;
    float e=.02+.004/uRad;a=(1.-smoothstep(-e,e,shape(p)+(n3(vP*22.)-.5)*.03))*smoothstep(.05,.3,dot(normalize(vN),uN[0]));a*=1.-smoothstep(1.,1.3,h);
  }else{ /* sweep dust away */
    vec3 s=nearStroke();a=(1.-smoothstep(.35,1.,s.x+(n3(vP*9.)-.5)*.3))*uStrength*smoothstep(0.,.3,s.z);
  }
  if(a<.004)discard;
  if(uOut==0)gl_FragColor=vec4(clamp(uCol*tint,0.,1.)*a,a);
  else if(uOut==1)gl_FragColor=vec4(uFin.xyz*a,a);
  else if(uOut==2)gl_FragColor=vec4(vec3(uFin.w)*a,a);
  else gl_FragColor=vec4(a);
}`;

/* ---------- paint jobs as compact plain data ----------
   Positions in 1/256ths, normals in 1/100ths, each point stored as the difference from the one before. */
function thinRun(q, w) {               // drop points a straight line would hit anyway
  if (q.length < 3) return q; const out = [q[0]]; let a = 0;
  for (let i = 1; i < q.length - 1; i++) {
    const A = q[a], C = q[i + 1], ab = [C[0] - A[0], C[1] - A[1], C[2] - A[2]], L = Math.hypot(...ab) || 1; let far = 0;
    for (let k = a + 1; k <= i; k++) { const P = q[k], ap = [P[0] - A[0], P[1] - A[1], P[2] - A[2]], t = cl((ap[0] * ab[0] + ap[1] * ab[1] + ap[2] * ab[2]) / L / L, 0, 1); far = Math.max(far, Math.hypot(ap[0] - ab[0] * t, ap[1] - ab[1] * t, ap[2] - ab[2] * t)); }
    if (far > w * .07 || L > w * 3 || A[3] * C[3] + A[4] * C[4] + A[5] * C[5] < .95) { out.push(q[i]); a = i; }
  }
  out.push(q[q.length - 1]); return out;
}
const packVec = (v, k) => v.map(x => Math.round(x * k)), openVec = (v, k) => v.map(x => x / k);
function packOp(o) {
  if (o.t === 'g') return { t: 'g', l: o.l.map(packOp) }; const r = Object.assign({}, o); if (o.o) r.o = packVec(o.o, 256); if (o.n) r.n = packVec(o.n, 100); if (o.up) r.up = packVec(o.up, 100);
  if (o.q) r.q = o.q.map(run => { const l = [0, 0, 0, 0, 0, 0], out = []; run.forEach(p => p.forEach((x, i) => { const v = Math.round(x * (i < 3 ? 256 : 100)); out.push(v - l[i]); l[i] = v; })); return out; }); return r;
}
function openOp(o) {
  if (o.t === 'g') return { t: 'g', l: o.l.map(openOp) }; const r = Object.assign({}, o); if (o.o) r.o = openVec(o.o, 256); if (o.n) r.n = openVec(o.n, 100); if (o.up) r.up = openVec(o.up, 100);
  if (o.q) r.q = o.q.map(f => { const l = [0, 0, 0, 0, 0, 0], run = []; for (let i = 0; i < f.length; i += 6) { const p = []; for (let c = 0; c < 6; c++) { l[c] += f[i + c]; p.push(l[c] / (c < 3 ? 256 : 100)); } run.push(p); } return run; }); return r;
}

/* ---------- how a painted figurine looks ---------- */
function palMaterial(painter) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .7, metalness: 1, clearcoat: 1, clearcoatRoughness: .06, envMapIntensity: 1 });
  const u = m.userData.u = {
    tCol: { value: painter.color.texture }, tFin: { value: painter.finish.texture }, tDust: { value: painter.dust.texture }, tGlow: { value: painter.glow.texture },
    uDust: { value: 0 }, uHi: { value: -1 }, uHiA: { value: 0 }, uNight: { value: 0 }, uKey: { value: new THREE.Vector3(0, 0, 1) }, uDustPx: { value: 1 / painter.dust.width }
  };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>
${REGION_GLSL}
attribute float ao;uniform int uHi;uniform sampler2D tDust;uniform float uDust;varying float vAo,vHi;varying vec2 vT;varying vec3 vO;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vAo=ao;vT=uv;vO=position;vHi=uHi>=0?member(uHi):-1.;
if(uDust>0.)transformed+=normal*uDust*texture2D(tDust,uv).r*(.035+.02*sin(position.x*9.+position.y*7.)*sin(position.z*8.+position.y*5.));`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D tCol,tFin,tDust,tGlow;uniform float uDust,uHiA,uNight,uDustPx;uniform vec3 uKey;varying float vAo,vHi;varying vec2 vT;varying vec3 vO;
${NOISE_GLSL}
vec4 paint;vec3 fin;float dustA;`)
      .replace('#include <color_fragment>', `
paint=texture2D(tCol,vT);fin=texture2D(tFin,vT).rgb;
/* bare plaster: off-white, faintly mottled */
vec3 plaster=vec3(.76,.735,.695)*(.95+.10*fbm3(vO*6.));
vec3 pc=pow(paint.rgb/max(paint.a,.004),vec3(2.2));
diffuseColor.rgb=mix(plaster,pc,paint.a);
/* loose dust: thick where it has not been swept, breaking up at the edge */
float dn=0.;dustA=0.;if(uDust>0.){dn=fbm3(vO*11.);dustA=uDust*smoothstep(.30,.52,texture2D(tDust,vT).r+(dn-.5)*.55);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.585,.52)*(.74+.5*n3(vO*34.)*dn+.18*dn),dustA);}
diffuseColor.rgb*=mix(1.,vAo,.85);`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor=mix(.74,.3,fin.x);roughnessFactor=mix(roughnessFactor,.24,fin.y);roughnessFactor=mix(roughnessFactor,1.,dustA);`)
      .replace('#include <metalnessmap_fragment>', `float metalnessFactor=fin.y*.86*(1.-dustA);`)
      .replace('#include <normal_fragment_maps>', `
if(uDust>0.){ /* crumbly relief in the dust */
  float px=length(fwidth(vO)),hh=dustA*(.035*n3(vO*26.)*(1.-smoothstep(.25,.6,px*26.))+.05*dn*(1.-smoothstep(.25,.6,px*14.)))+.03*dustA;vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition),ga=cross(sy,normal),gb=cross(normal,sx);float det=dot(sx,ga);
  vec3 g=sign(det)*(dFdx(hh)*ga+dFdy(hh)*gb);normal=normalize(abs(det)*normal-g);}`)
      .replace('#include <emissivemap_fragment>', `
{ /* glitter: tiny mirrors at random angles; glow: only when the lights are low */
  if(fin.z>.02){vec3 c=floor(vO*46.),j=vec3(h31(c+1.1),h31(c+6.3),h31(c+3.9))-.5;float fl=1.-smoothstep(.28,.46,length(fract(vO*46.)-.5-j*.25));vec3 gn=normalize(normal+j*1.5),hv=normalize(normalize(vViewPosition)+uKey);float s=pow(max(dot(gn,hv),0.),42.)+.6*pow(max(dot(gn,normalize(vViewPosition)),0.),70.);
    totalEmissiveRadiance+=mix(diffuseColor.rgb,vec3(1.),.55)*s*fl*fin.z*(1.-dustA)*(2.3+j.x);}
  float gw=texture2D(tGlow,vT).r;if(gw>.01){float fc=max(dot(normal,normalize(vViewPosition)),0.);totalEmissiveRadiance+=pow(diffuseColor.rgb,vec3(1.35))*gw*uNight*(.38+.62*fc*fc)*(.85+.3*n3(vO*5.));}
  if(uHiA>0.)totalEmissiveRadiance+=vec3(1.,.82,.5)*uHiA*smoothstep(-.05,.05,vHi)*(.10+.5*smoothstep(.22,.0,abs(vHi)));
}`)
      .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
material.clearcoat*=max(fin.x,fin.z*.8)*(1.-dustA)*(1.-fin.y*.6);`)
      /* crease darkening also dims light that comes from everywhere */
      .replace('#include <aomap_fragment>', `reflectedLight.indirectDiffuse*=vAo;reflectedLight.indirectSpecular*=mix(1.,vAo,.7);`);
  };
  return m;
}

/* glossy bead eyes with an iris, a lid that takes the colour painted around the eye, and a spark of light */
function eyeMaterial(painter) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: .18, clearcoat: 1, clearcoatRoughness: .03 });
  const u = m.userData.u = { tCol: { value: painter.color.texture }, uIris: { value: new THREE.Color(.030, .019, .013) }, uGaze: { value: new THREE.Vector3(0, 0, 1) }, uBlink: { value: 0 }, uLid: { value: new THREE.Vector2() }, uDust: { value: 0 } };
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vD;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvD=normalize(position);');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
uniform sampler2D tCol;uniform vec3 uIris,uGaze;uniform float uBlink,uDust;uniform vec2 uLid;varying vec3 vD;float lid;`)
      .replace('#include <color_fragment>', `
vec3 d=normalize(vD);float g=dot(d,normalize(uGaze)),a=acos(clamp(g,-1.,1.));
vec3 rim=uIris*.22;vec3 ir=mix(uIris*1.9,uIris,smoothstep(.35,.85,a));float ray=.86+.14*sin(atan(d.y,d.x)*26.);
diffuseColor.rgb=mix(vec3(.004),ir*ray,smoothstep(.50,.56,a));diffuseColor.rgb=mix(diffuseColor.rgb,rim,smoothstep(.92,1.08,a));
vec4 lp=texture2D(tCol,uLid);vec3 lc=mix(vec3(.76,.735,.695),pow(lp.rgb/max(lp.a,.004),vec3(2.2)),lp.a)*.86;
lid=smoothstep(-.03,.03,d.y-mix(1.2,-.35,uBlink)+.25*(1.-abs(g))*uBlink);diffuseColor.rgb=mix(diffuseColor.rgb,lc,lid);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.6,.57),uDust);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mix(roughness,.75,max(lid,uDust));')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nmaterial.clearcoat*=(1.-lid)*(1.-uDust);');
  };
  return m;
}
