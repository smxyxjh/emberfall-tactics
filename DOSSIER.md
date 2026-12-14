# Emberfall Tactics — dossier

## The game in one paragraph

Six heroes (Knight, Rogue, Archer, Pyromancer, Cleric, Lancer) defend a river
crossing against seven warband fighters (two Brutes, a Stalker, a Crossbowman,
a Hexer, a Shaman and the boss, Warlord Brakka) on a 12×9 grid. The river
splits the map; the only fast crossing is a one-tile bridge in the centre,
with slower hill crossings at the top and bottom edges. That single chokepoint
plus cover terrain creates the tactics: hold the bridge with the Knight's
Shield Wall aura, shoot over it with the Archer on high ground, or flank
through the forest and hills while the warband commits to the centre.

## Systems

- **Turn structure:** player phase (each hero moves once + acts once, any
  order, undo-move before acting), then an animated enemy phase. Round and
  phase are always on screen; the turn-order panel lists every unit with HP.
- **Movement:** Dijkstra over terrain costs (forest/hills/ruins cost 2, river
  impassable, bridge cost 1). Enemies block passage; allies can be passed but
  not stacked on. Hover shows the exact path.
- **Combat:** hit chance from weapon type, cover (forest −20, ruins −30),
  high ground (±10, +1 range for shooters), flanking (+10), clamped 25–100.
  Crits ×1.5 (Rogue 30%). Counterattacks at 75% attack when the defender
  survives inside its own range. A full forecast (hit %, damage, crit,
  lethality, counter warning, terrain notes) is shown before committing.
- **Abilities (cooldowns):** Shield Wall, Venom Blade (poison 3/turn),
  Piercing Shot (range +1, ignores cover), Fireball (plus-shaped AoE +
  Burning), Mend (heal 14 + cleanse), Impale (through-target). Enemy classes
  share the same kit, so the AI uses them too.
- **Status effects:** poison, burning, guard; tick at the start of the
  owner's phase and shown as icons over the unit.

## Enemy AI

For each enemy unit the AI enumerates every reachable tile × every legal
action (attack, ability, heal, guard, wait) and scores the combination:
expected damage, a large kill bonus, focus-fire on wounded targets, extra
value for hunting Clerics/Mages, healing value, cover and high-ground
bonuses, counterattack risk, and a threat map estimating what the heroes
could deal back from that tile. Ranged units penalise ending adjacent to
foes; the Warlord has an extra advance bonus so the boss leads. It is the
same brain on both sides — the headless test plays full AI-vs-AI battles:
heroes win on Story, the warband wins narrowly on Normal/Hard, so a human
with forecasts and undo has a fair, tense fight on Normal.

## Presentation

Everything is generated in code — no image or audio files. Terrain tiles are
painted with seeded decoration (pine forests, contour hills with snow caps,
ruined pillars, animated river, plank bridge). Units are vector figures with
class headgear (plumed helm, wizard hat, halo, hood, crown), team rings,
name plates, HP bars and status icons. Movement hops along the path,
projectiles arc, fireballs burst into particles, crits shake the screen, and
damage/heal/miss floaters narrate every exchange. Sounds are short WebAudio
synth blips. The layout is a dark, parchment-and-ember theme with a unit
card, action panel, forecast, turn order and battle log beside the board.

## Verification

- `game/index.html?test=1` runs 14 in-browser assertions (spawning, movement
  reachability, impassable river, cover maths, AI legality, win/lose).
- `node tests/headless-test.mjs` runs the real game script under Node with a
  DOM stub: rendering, selection highlights, movement, attack, Fireball,
  Mend, enemy phase, and complete AI-vs-AI battles on all difficulties.
- `screenshots/` are real renders; `?shot=1..4` deterministically recreates
  each scene (opening move ranges, bridge skirmish forecast, Fireball
  targeting, late-game enemy turn).
