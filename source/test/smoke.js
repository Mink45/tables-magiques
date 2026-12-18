const { chromium } = require('/opt/node-tools/node_modules/playwright');
(async () => {
  const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--autoplay-policy=no-user-gesture-required'] });
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text()); });
  await page.goto('file:///home/user/game/dist/index.html');
  const shot = async (n) => page.screenshot({ path: `/home/user/game/test/${n}.png` });
  await page.waitForTimeout(500); await shot('01_profiles');
  await page.click('[data-act=create]'); await page.waitForTimeout(300);
  await page.fill('input.name', 'Léa');
  await page.click('.swatches[data-k=hair] .sw[data-v=chatain]');
  await shot('02_create');
  await page.click('[data-act=save]'); await page.waitForTimeout(400); await shot('03_home');
  await page.click('[data-act=classic]'); await page.waitForTimeout(300); await shot('04_setup');
  await page.click('[data-act=go]'); await page.waitForTimeout(400); await shot('05_quiz');
  await page.click('.choices .btn >> nth=0'); await page.waitForTimeout(300); await shot('06_quiz_ans');
  await page.click('[data-act=quit]'); await page.waitForTimeout(400); await shot('07_result');
  await page.click('[data-act=home]'); await page.waitForTimeout(300);
  await page.click('[data-act=help]'); await page.waitForTimeout(300); await shot('08_help');
  await page.click('[data-act=back]'); await page.click('[data-act=mastery]'); await page.waitForTimeout(300); await shot('09_mastery');
  await page.click('[data-act=back]'); await page.click('[data-act=story]'); await page.waitForTimeout(300); await shot('10_story_setup');
  await page.click('[data-act=go]'); await page.waitForTimeout(1500); await shot('11_story_start');
  // Avance dans les dialogues et joue automatiquement
  for (let i = 0; i < 400; i++) {
    const st = await page.evaluate(() => {
      const d = document.querySelector('.dialog');
      if (d) {
        const nx = d.querySelector('.nx'); if (nx) { nx.click(); return 'say'; }
        const opt = d.querySelector('.opts [data-i]'); if (opt) { opt.click(); return 'choose'; }
        const ch = d.querySelectorAll('.choices [data-v]');
        if (ch.length) { ch[Math.floor(Math.random()*ch.length)].click(); return 'answer'; }
        const np = d.querySelectorAll('.numpad [data-d]');
        if (np.length) { np[2].click(); np[11].click(); return 'num'; }
        return 'wait';
      }
      if (document.querySelector('.title') && document.querySelector('.title').textContent.includes('Fin')) return 'END';
      return 'walk';
    });
    if (st === 'END') break;
    if (i === 6) await shot('12_story_dialog');
    if (i === 14) await shot('13_story_q');
    if (st === 'walk') {
      // marche vers le haut
      await page.keyboard.press('ArrowUp'); await page.waitForTimeout(60);
      if (Math.random() < 0.3) { await page.keyboard.press(Math.random() < .5 ? 'ArrowLeft' : 'ArrowRight'); await page.waitForTimeout(60); }
    } else await page.waitForTimeout(st === 'answer' || st === 'num' ? 1500 : 320);
    if (i === 40) await shot('14_story_walk');
  }
  await page.waitForTimeout(500); await shot('15_story_end');
  console.log(errs.join('\n') || 'no errors');
  await browser.close();
})();
