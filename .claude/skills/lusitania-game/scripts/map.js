// Prints the hex map as ASCII to check geography after editing polygons, islets or mountains.
// Legend: ~ deep sea, - coast, . grass, , plains, T forest, n hills, M mountains, : desert;
// a capital letter is a people's city (first letter of its id), o is an independent city.
// Usage: node map.js <index.html> [people=por]
const { load } = require('./headless');
const [html, pid = 'por'] = process.argv.slice(2);
const L = load(html);
L.newGame(pid);
const G = L.G, T = L.T, ch = '~-.,TnM:';
const cols = Math.max(...T.map(t => t.c)) + 1, rows = Math.max(...T.map(t => t.r)) + 1;
const own = {};
for (const c of G.cities) own[c.t] = c.own === 'ind' ? 'o' : c.own[0].toUpperCase();
let out = '';
for (let r = 0; r < rows; r++) {
  let s = r & 1 ? ' ' : '';
  for (let c = 0; c < cols; c++) { const i = r * cols + c; s += own[i] || ch[T[i].ter]; }
  out += s + '\n';
}
console.log(out);
console.log(`${cols}x${rows} tiles, ${T.filter(t => t.land).length} land, ${G.cities.length} cities at start`);
