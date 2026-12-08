---
name: lusitania-game
description: How to change, test and publish Lusitania, the single-file HTML canvas strategy game in this repository (post-Roman Iberia and the Mediterranean, Portuguese text). Use this skill for any work on this game's index.html, even small requests like "add a city", "the AI is too aggressive", "fix this message", "add a people or faction", "new historical event", "change the map or islands", "balance combat", "online multiplayer doesn't sync", "publish the new version" or "push to GitHub". Also use it when the user only names the game (Lusitania, Lusitanos, Reconquista game, "the civ game") rather than the file.
---

# Lusitania: working on the game

Lusitania is a turn-based strategy game in one file, `index.html`, with no build step and no dependencies. In-game text is bilingual: European Portuguese (pt-PT) and English, switched by the player. It has two modes:
- **Solo:** the player against the computer, saved in the browser's localStorage.
- **Online:** real players take turns, through the claude.ai artifact database. Every people nobody picked is played by the computer.

The README describes the game for players. This skill covers how the code is organized and how to change it safely.

## Where things are

The script is split by comment headers like `/* ---------- combat ---------- */`. Search for a header rather than trusting line numbers. In file order:

| Section | What it holds |
|---|---|
| geography | Map constants (`LON0`, `LAT1`, `S`, `COLS`, `ROWS`). Land polygons `EU`, `AN`, `AF`, `GB` and `ISL` (lon,lat pairs). `ISLETS` (single-tile islands). `MTN` (mountain lines; `h:1` means hills). Terrain rules. |
| rules | `FD` (each people: name, colour, leader, trait text, unique unit `uu`, starting techs), `PLAY` (playable peoples), `ALLF` (all peoples), `START` (starting cities as `[name,lon,lat]`), `NAMES` (names for new cities), `UT` (units), `BT` (buildings), `TECH`, `SAVEK`. |
| state | Globals, the `G` game state, small helpers (`isH`, `isSeen`, `log`, `nearLand`, `mkCity`, `mkUnit`) and `newGame(pid, humans)`. |
| territory, yields / relics / visibility / pathfinding / combat / orders / turn processing | Game mechanics. Combat: `str` (strength with all bonuses), `preview`, `attack`. |
| AI | `aiBuild`, `aiTarget`, `aiMil`, `aiDiplo`, `excom`, `blessing`, `aiTurn`. |
| historical events | `events(prev, year)`. Each event is `if(hit(YEAR)){...}`. Also `spawnFaction`. |
| end turn | `score`, `checkEnd`, `endTurn(force)`, `showNews`, `netNews`, `endModal`, `continueGame`. |
| save | `ser()` / `deser(d, me)`. |
| online | The `NET` object, the lobby (`renderLobby`) and turn sync (`netPush`, `netLoad`, `netSub`). |
| rendering / UI | Canvas drawing, side panels, modals, `act(a, v)` (every button is `data-a`/`data-v`), `clickTile`, `hint`, `advice` (the guide bar), `helpModal`. |
| boot | Start-up, plus `window.__lus`, the test hooks the scripts below rely on. Keep it working. |

## Rules that are easy to break

- **Human players vs the local viewer.** `G.humans` lists every human people. `isH(f)` is the check for *game rules*: difficulty bonuses, AI behaviour toward humans, events that skip human peoples, auto-production. `G.player` means only *the person looking at this screen*: fog of war, panels, toasts, the guide. Using `G.player` in a rule breaks online games, where several humans share one state.
- **Turn order.** `endTurn` processes `G.cur`, hands over to the next living human, and only after the last human runs the AI peoples, events and the year change. Solo mode is the same with one human.
- **Changing the map invalidates saves.** Tile indices change whenever the polygons, islets, `COLS`, `ROWS`, `LON0` or `LAT1` change. When that happens, bump `SAVEK` and the `v` number in `newGame` / `ser` / the check in `deser` / `loadSave`. Otherwise old saves load as garbage.
- **Escape everything that reaches HTML.** Anything that goes into `innerHTML` and could come from saved state, the online database or player names goes through `esc()`. Online state is written by other players, so treat it as untrusted.
- **Two languages.** All player-facing text exists in Portuguese and English. Write UI text as `L('pt…','en…')`. Write chronicle entries as `log(()=>L(`pt…`,`en…`),imp)`: `log` runs the function in both languages and stores `{pt,en}`, so each player reads the log in their own language (show entries with `tx(m)`). Data text (`FD` lead/trait/uu, `UT`, `BT`, `TECH`, `UDESC`, `TERN`) is Portuguese with English getters set up right after `TBY`; add the English there. Stored names stay Portuguese: show faction names through `fname()` / `trN()`, relic names through `relTx()`, and region labels through `LBL_EN`. Static HTML uses `data-l="pt"` / `data-l="en"` pairs. Never declare a local variable named `L` in a function that calls `L()`.
- **Portuguese text.** People names are plural ("Ostrogodos", "Anglo-Saxões"), so sentences with the people as subject get the verb wrong ("Ostrogodos responde"). Write messages as noun phrases instead: "Relíquia recolhida por X", "Apelo do Papa: guerra de X contra Y".
- **Online documents are capped at 256 KiB.** `netPush` splits the saved state into 90,000-character chunks over two alternating slots (`games/<id>/st/<slot>_<k>`) and writes the game document last. Keep that order: chunks first, then the version bump.

## Common changes

- **Add a city:** add `[name, lon, lat]` to a people's list in `START`. Independent cities go in `START.ind`. They need 3 hexes of space and land within about 0.5° of the given point, otherwise they are silently skipped. Check with `map.js`.
- **Add a people:** add an entry to `FD` with a colour that differs from its neighbours, then add it to `PLAY` (playable) or `ALLF` only (computer-only). Give it `START` cities and a `NAMES` list. Put any trait in `str()`, `cityY()` or `tileY()`, and update the trait text. Peoples that appear later in history are created by `spawnFaction` in an event.
- **Add a historical event:** add `if(hit(YEAR)){...}` in `events`. Skip effects that would take control away from a human with `!isH(f)`. Log with `log(text, true)` so it shows in the turn news. Years advance by 5, so an event fires on the first turn on or after its year.
- **Change the geography:** edit the polygons, add `ISLETS` points for islands smaller than a hex, or add `MTN` lines. Then look at the result with `map.js`, and bump the save version (see above).
- **Balance:** combat is `str` and `dmgE`. Difficulty applies inside `str`. How often the AI goes to war is in `aiDiplo`. The AI's city cap is in `aiBuild`.

To make many edits at once, put them in a patch file and run `scripts/apply-patch.js`. It applies all of them or none, and reports any edit whose text wasn't found exactly once. That makes it safer than a long chain of individual edits.

## Testing

There's no test suite; these scripts are the checks. Run them from the repository root after every change. An exception means a bug.

```bash
S=.claude/skills/lusitania-game/scripts
node $S/sim.js index.html por 150              # full solo game; prints progress, ms per AI turn, save round trip
node $S/sim.js index.html bri 120 fim "^449|927"  # also prints chronicle lines matching the pattern: shows events fired
node $S/sim.js index.html pap 60 endless        # endless Dark Age mode, with relics
node $S/map.js index.html                       # ASCII map: check geography and city placement
node $S/net-test.js index.html                  # two simulated online players through a mock artifact db
```

- `sim.js` lets the computer play the human people too, so it covers the whole engine. AI turns should stay around 0.2 seconds or less late in the game.
- `net-test.js` should print "all checks passed".
- For interface code (panels, guide, clicks), load the game with `scripts/headless.js` and call the hooks in `window.__lus.ui` (`act`, `clickTile`, `hint`, `advice`, `draw`). The DOM is stubbed, so this checks logic and catches exceptions, not layout. Say so when reporting: changes to layout or the canvas still need a look in a real browser.

## Publishing

- **claude.ai artifact:** the game is published as the artifact titled "Lusitania" (find it with `list_artifacts`; its slug starts with `5f5a7958`). It declares the `db` and `user` capabilities, which online mode needs; keep them when republishing. `publish_files` can refuse to read the repo's own `index.html` with a "more than one hard link" error. Copy it to `dist/index.html`, publish that copy, then delete `dist/`. Each artifact version keeps the online games, because the database survives republishing.
- **GitHub:** the remote is `https://github.com/reguengos/lusitania`, branch `main`. Commit and push only when the user asks.
- **Static hosting** (GitHub Pages, Cloudflare Pages, S3): serve `index.html` as it is. Solo mode works there. Online mode works only on claude.ai, because `window.claude.use('db')` exists only there, and the page says so.
