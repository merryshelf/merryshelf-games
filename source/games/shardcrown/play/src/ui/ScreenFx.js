/** Full-screen DOM effects: flashes, slow-motion vignette, Oathbond cut-in banner. */
export class ScreenFx {
  constructor(container, assets) {
    this.assets = assets;
    this.flashEl = document.createElement('div');
    this.flashEl.className = 'screen-flash';
    this.vignetteEl = document.createElement('div');
    this.vignetteEl.className = 'screen-vignette';
    this.bannerEl = document.createElement('div');
    this.bannerEl.className = 'bond-banner';
    container.append(this.vignetteEl, this.flashEl, this.bannerEl);
    this.vignette = 0;
    this.vignetteTarget = 0;
    this.vignetteHold = 0;
    this.flashScale = 1; // settings: reduced flashes
  }

  flash(color = '#ffffff', strength = 0.5, duration = 0.25) {
    const el = this.flashEl;
    el.style.transition = 'none';
    el.style.background = color;
    el.style.opacity = String(strength * this.flashScale);
    void el.offsetWidth;
    el.style.transition = `opacity ${duration}s ease-out`;
    el.style.opacity = '0';
  }

  slowMo(realSeconds) {
    this.vignetteHold = Math.max(this.vignetteHold, realSeconds);
  }

  banner(bond, members, team) {
    const el = this.bannerEl;
    const portraits = members
      .filter(Boolean)
      .map((u) => `<img src="${this.assets.portraitURL(u.heroId)}" alt="">`)
      .join('<span class="bond-plus">+</span>');
    el.innerHTML = `<div class="bond-inner" style="--c1:${bond.colors[0]};--c2:${bond.colors[1]}">
        <div class="bond-portraits">${portraits}</div>
        <div class="bond-text"><div class="bond-kicker">${$t(team === 'A' ? 'Oathbond' : 'Enemy Oathbond')}</div><div class="bond-name">${bond.name}</div></div>
      </div>`;
    el.classList.remove('show', 'enemy');
    if (team !== 'A') el.classList.add('enemy');
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(this._bannerT);
    this._bannerT = setTimeout(() => el.classList.remove('show'), 1900);
  }

  update(realDt) {
    this.vignetteHold -= realDt;
    const target = this.vignetteHold > 0 ? 1 : 0;
    this.vignette += (target - this.vignette) * Math.min(1, realDt * 8);
    this.vignetteEl.style.opacity = this.vignette.toFixed(3);
  }
}
