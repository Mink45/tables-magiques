// Loads dist, then re-evaluates a patched copy of src/js/story.js exposing internals (src untouched).
const fs = require('fs');
const { launch } = require('./lib.js');
async function withInternals(opts) {
  const L = await launch(opts);
  let src = fs.readFileSync('/home/user/game/src/js/story.js', 'utf8');
  src = src.replace('window.Story = { setup, start, _dbg };',
    'window.Story = { setup, start, _dbg, _t: { generate, reachable, stepAside, blocked, findPath, enterZone, finish, saveProgress, setZ: (z) => { Z = z; }, setRun: (r) => { run = r; }, getRun: () => run, SOFT, BIOMES, BIOME_ORDER, splitEven, vars, view: () => ({ scale, viewW, viewH, dpr }) } };');
  if (opts.fixes) for (const [a, b] of require('./fix_stepaside.js')) { if (!src.includes(a)) throw new Error('fix anchor not found'); src = src.replace(a, b); }
  if (opts.fixCam || process.env.FIXCAM === '1') for (const [a, b] of require('./fix_camera.js')) { if (!src.includes(a)) throw new Error('cam anchor not found'); src = src.replace(a, b); }
  await L.page.addScriptTag({ content: src });
  return L;
}
module.exports = { withInternals };
