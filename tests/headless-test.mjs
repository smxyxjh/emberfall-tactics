// Headless test: runs the real game script from game/index.html under Node
// with a minimal DOM/canvas stub, then plays a full AI-vs-AI battle.
// Usage: node tests/headless-test.mjs
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
const script = html.match(/<script>([\s\S]*)<\/script>/)[1];

let fakeNow = 1000000;
const ctxStub = new Proxy({}, {
  get: (_t, p) => (p === 'measureText' ? () => ({ width: 60 }) : () => {}),
  set: () => true,
});
function makeEl(id) {
  return {
    id, style: {}, children: [], value: 'normal', textContent: '', innerHTML: '',
    disabled: false, className: '', scrollTop: 0, scrollHeight: 0,
    firstElementChild: { style: {} },
    appendChild(c) { this.children.push(c); return c; },
    addEventListener() {},
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 912, height: 684 }),
    getContext: () => ctxStub,
  };
}
const els = {};
const sandbox = {
  console, URLSearchParams, process,
  performance: { now: () => (fakeNow += 60) },
  setTimeout: (fn) => { fn(); return 0; },
  requestAnimationFrame: () => {},
  location: { search: '?test=1' },
  document: {
    title: '',
    getElementById: (id) => els[id] || (els[id] = makeEl(id)),
    createElement: () => makeEl('div'),
    addEventListener() {},
  },
};
sandbox.window = sandbox;
vm.createContext(sandbox);

const driver = `
;(async () => {
  const out = [];
  const ok = (n, c) => out.push((c ? 'PASS' : 'FAIL') + ' ' + n);
  try {
    draw(performance.now()); ok('render draw() runs without error', true);
    resetGame('normal');
    const knight = units.find(u => u.cls === 'knight');
    select(knight);
    ok('select shows move tiles', moveTiles.size > 5);
    ok('select shows attack tiles', attackTiles.size > 0);
    await animateMove(knight, pathTo(moveTiles, 4, 4)); knight.moved = true;
    ok('move lands on bridge approach (4,4)', knight.x === 4 && knight.y === 4);
    const brute = units.find(u => u.name === 'Ghorza');
    brute.x = 5; brute.y = 4; brute.px = 5 * TILE + 38; brute.py = 4 * TILE + 38;
    const hpBefore = brute.hp;
    await doAttack(knight, brute);
    ok('attack resolves and marks acted', knight.acted === true && brute.hp <= hpBefore);
    const mage = units.find(u => u.cls === 'mage');
    ok('fireball targets exist', abilityTargets(mage).size > 0);
    await doAbility(mage, brute.x, brute.y);
    ok('fireball puts mage on cooldown', mage.cd === 4);
    const cleric = units.find(u => u.cls === 'cleric');
    knight.hp = 10;
    await doAbility(cleric, knight.x, knight.y);
    ok('mend heals 14', knight.hp === 24);
    const r0 = round;
    await enemyPhase();
    ok('enemy phase advances round', round === r0 + 1 && phase === 'ally');
    for (const diff of ['story', 'normal', 'hard']) {
      resetGame(diff); let guard = 0;
      while (!gameOver && guard++ < 60) {
        for (const u of [...alive('ally')]) {
          if (gameOver || u.hp <= 0) continue;
          u.moved = false; u.acted = false;
          const act = chooseAIAction(u);
          if (act && act.path && act.path.length > 1) { await animateMove(u, act.path); u.moved = true; }
          if (act && act.type === 'attack' && act.target.hp > 0) await doAttack(u, act.target);
          else if (act && act.type === 'ability') await doAbility(u, act.tx, act.ty);
          u.acted = true;
        }
        if (gameOver) break;
        await enemyPhase();
      }
      ok('AI-vs-AI (' + diff + ') finishes, winner=' +
         (alive('ally').length ? 'heroes' : 'warband') + ' rounds=' + guard, gameOver === true);
    }
    console.log(out.join('\\n'));
    const pass = out.every(l => l.startsWith('PASS'));
    console.log(pass ? 'DRIVER ALL PASS' : 'DRIVER SOME FAIL');
    if (!pass) process.exitCode = 1;
  } catch (e) { console.log(out.join('\\n')); console.log('DRIVER ERROR', e.stack); process.exitCode = 1; }
})();
`;
vm.runInContext(script + driver, sandbox);
console.log('built-in ?test=1 title:', sandbox.document.title);
console.log(els['test-results'].textContent);
