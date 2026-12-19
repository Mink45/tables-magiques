const fs = require('fs');
const { launch } = require('../agent1/lib.js');
async function withInternals(opts = {}) {
  const L = await launch(opts);
  let src = fs.readFileSync('/home/user/game/src/js/story.js', 'utf8');
  src = src.replace('window.Story = { setup, start, _dbg };',
    'window.Story = { setup, start, _dbg, _t: { generate, reachable, stepAside, blocked, enterZone, finish, doWander, doFilou, doFinale, onArrive, interact, setZ: (z) => { Z = z; }, setRun: (r) => { run = r; }, getRun: () => run, SOFT, BIOMES, BIOME_ORDER, splitEven, vars, setDlg: (v) => { dlgOpen = v; }, getDlg: () => dlgOpen } };');
  await L.page.addScriptTag({ content: src });
  return L;
}
module.exports = { withInternals };
