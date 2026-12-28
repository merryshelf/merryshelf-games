import { SpriteUnitView } from './SpriteUnitView.js';
import { GltfUnitView } from './GltfUnitView.js';

/** Picks the view class from the asset type, so callers never care what the art is. */
export function createUnitView(ctx, { heroId, team, star }) {
  const asset = ctx.assets.unit(heroId);
  if (!asset) throw new Error(`Asset for ${heroId} was not preloaded`);
  const View = asset.type === 'glb' ? GltfUnitView : SpriteUnitView;
  return new View(ctx, { heroId, team, star, asset });
}
