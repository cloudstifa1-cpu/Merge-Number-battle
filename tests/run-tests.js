// Merge Titans tests. Run: node tests/run-tests.js   (needs Playwright)
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 360, height: 720 } });
  const errs = []; pg.on('pageerror', e => errs.push(e.message));
  await pg.goto('file://' + path.join(__dirname, '..', 'index.html')); await pg.waitForTimeout(500);
  const results = await pg.evaluate(() => {
    const out = []; const t = (name, ok) => out.push([name, !!ok]);
    // tapped merge lands on the tapped tile
    let g = [[1,2,1,2,1],[2,1,2,1,2],[4,4,3,1,2],[1,2,1,2,1],[2,1,2,1,2]];
    let r = mergeOnce(applyCard(g,2,2,1,7),7,[2,2]);
    t('tapped merge lands on tapped tile', r.info[0].winner+'' === '2,2');
    // chain merge lands where the falling tile landed (not the top-left of the group)
    g = [[1,2,1,2,1],[2,1,2,1,2],[1,2,1,2,1],[2,1,2,1,2],[3,3,3,1,2]];
    r = mergeOnce(g,7,null,new Set([4*GS+2]));
    t('chain merge lands where tile dropped', r.info[0].winner+'' === '4,2');
    r = mergeOnce(g,7,null,null);
    t('no drop info: falls back to first tile', r.info[0].winner+'' === '4,0');
    // landed() finds where falling tiles end up
    const pre = [[5,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0],[0,1,1,1,1]];
    const post = gravity(pre);
    t('landed() marks the spot a tile fell to', landed(pre,post).has(4*GS+0) && landed(pre,post).size === 1);
    // ×2 truly doubles
    t('x2 doubles every number', [1,4,6,9].every(v => { const q = makeGrid(); q[0][0] = v; return applyCard(q,0,0,'x2',7)[0][0] === v*2; }));
    // new tiles never drop in as a free match
    let bad = 0; for (let i = 0; i < 3000; i++) { const q = makeGrid(); for (let k = 0; k < 8; k++) q[Math.floor(Math.random()*GS)][Math.floor(Math.random()*GS)] = 0; const f = refill(gravity(q), 7); for (const s of f.spawned) if (grpSize(f.grid, Math.floor(s/GS), s%GS) >= 3) { bad++; break; } }
    t('refill never makes a free match', bad === 0);
    // starting numbers 1-7, no bomb cards
    t('start numbers 1-7', Math.max(...makeGrid().flat()) <= 7 && START_MAX === 7);
    S.power = true; let bomb = false; for (let i = 0; i < 5000; i++) if (randCard() === 'bomb') bomb = true;
    t('no bomb cards', !bomb);
    // difficulty levels
    t('expert stats exist', Array.isArray(ST.expert));
    showMenu(); t('menu has EXPERT', document.getElementById('menu').innerText.includes('EXPERT'));
    // number glow on tiles
    const c = buildCell(5,'',false,0,0), n = c.querySelector('.num');
    document.body.appendChild(c); const gl = getComputedStyle(n, '::before');
    t('tile numbers glow (soft light behind number)', n && n.textContent === '5' && gl.backgroundImage.includes('radial-gradient') && parseFloat(gl.opacity) > 0);
    t('glow breathes slowly', gl.animationName === 'numGlow' && gl.animationDuration === '3.4s');
    t('glow sits behind the number', gl.zIndex === '-1');
    c.remove();
    t('white numbers keep a dark edge for contrast', buildCell(1,'',false,0,0).querySelector('.num').style.textShadow.includes('rgba(0, 0, 0'));
    t('block glow kept at original size', c.style.boxShadow.includes('14px'));
    t('empty tiles have no glow', !buildCell(0,'',false,0,0).querySelector('.num'));
    return out;
  });
  let fail = 0; for (const [n, ok] of results) { console.log((ok ? 'PASS ' : 'FAIL ') + n); if (!ok) fail++; }
  if (errs.length) { console.log('PAGE ERRORS', errs); fail++; }
  console.log(fail ? fail + ' failed' : 'all ' + results.length + ' tests passed');
  await b.close(); process.exit(fail ? 1 : 0);
})();
