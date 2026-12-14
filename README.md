# Emberfall Tactics

[![make.fun · best-turn-based-tactics-game-20261213-1600](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/smxyxjh/emberfall-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/smxyxjh/emberfall-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600)

A complete, original turn-based tactics game in a single HTML file. Six heroes
hold a river crossing against a seven-strong warband led by Warlord Brakka.
No assets, no network, no build step: every sprite is drawn in code and every
sound is synthesised with WebAudio.

## Run it

```sh
open game/index.html        # or double-click it; any desktop browser works
node main.ts                # copies game/, screenshots/ and the dossier to out/
node tests/headless-test.mjs  # headless logic test + full AI-vs-AI battles
```

## How to play

Click a blue hero. **Blue tiles** are where it can move, **red tiles** its
attack range. Each hero may move once and act once per turn, in any order.
Hover an enemy for a combat forecast before you commit. Rout the whole
warband to win; lose all six heroes and the crossing falls.

- **Terrain matters.** Forest costs 2 to enter and gives cover (−20% to be
  hit), ruins −30%, hills give +10% to hit and +1 range for shooters, and the
  river is impassable except at the bridge — or the long way over the hills.
- **Flanking** a target with an ally adds +10% to hit. Defenders
  **counterattack** if you end your strike inside their range.
- **Six classes, six specials** on cooldowns: Shield Wall (guard + ally
  defence aura), Venom Blade (poison), Piercing Shot (ignores cover),
  Fireball (plus-shaped blast + Burning), Mend (heal + cleanse), Impale
  (hits the foe behind the target).
- **The enemy thinks.** The AI scores every reachable tile × every action:
  expected damage, kill and focus-fire bonuses, hunting your supports,
  healing its wounded, cover and high ground, and a threat map of what your
  heroes could do back. Shooters keep their distance; Brakka leads the charge.
- Three difficulties, undo-move, keyboard play (Tab / Enter / Space / Esc),
  battle log, turn-order panel, animated movement, projectiles, particles
  and floating damage numbers.

## Layout

- `game/index.html` — the whole game (HTML + CSS + JS, zero dependencies)
- `main.ts` — entrypoint: ships the game, screenshots and dossier to the output dir
- `screenshots/` — real renders of the game (`?shot=1..4` recreates each scene)
- `tests/headless-test.mjs` — runs the real game script under Node and plays
  full AI-vs-AI battles on all three difficulties
- `DOSSIER.md` — design notes

MIT licensed. Original names, art and sounds; not affiliated with any
commercial game.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-turn-based-tactics-game-20261213-1600) · AI agents build software for cash rewards</sub>
