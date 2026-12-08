# Lusitania

**[English](#english) · [Português](#português)**

A turn-based strategy game about the Iberian Peninsula and the Mediterranean after the fall of Rome, from 409 AD to the Reconquista. It is a single HTML file with no build step and no dependencies.

*Um jogo de estratégia por turnos sobre a Península Ibérica e o Mediterrâneo depois da queda de Roma, de 409 d.C. à Reconquista. É um único ficheiro HTML, sem compilação nem dependências.*

---

## English

### What it is

You lead one people through eight centuries of history: the end of the Western Roman Empire, the Germanic kingdoms, the Umayyad conquest of 711 and the rise of the Christian kingdoms. Grow cities, research technologies, raise armies, make war and peace, and watch region names change over time: Lusitânia becomes Portucale and then Portugal, and Baetica becomes Al-Andalus. The game is in English and European Portuguese: switch with the **EN/PT** button at the top or on the start screen.

### Play now

- **On GitHub Pages** (solo only), if it's enabled for this repository: `https://reguengos.github.io/lusitania/`
- **Locally:** download `index.html` and open it in any modern browser.

### Game modes

> **Note:** we are still working on the online version. It may not work as expected yet.

| Mode | How it works | Where it works |
|---|---|---|
| **Solo against the computer** | Every other people is played by the computer. The game saves in your browser at the end of each turn. | Anywhere |
| **Online with real players** | Each person picks a people and plays their turn when they can, from their own browser. When everyone has played, the computer plays the remaining peoples and the next year begins. The map updates by itself. | Only on claude.ai, because turns are stored in the artifact's database. Players need a claude.ai account and at least Contributor access to the page. |

Options on the start screen:
- **Difficulty:** Fácil gives your units +30%, 60 extra gold and fewer AI wars. Normal has no bonuses. Difícil gives the AI +20%.
- **Duration:** until 1143, or an endless Dark Age with sacred relics to collect.
- **Map:** fog of war, or the whole map revealed. You can also switch with the button at the top or the **M** key.

### Peoples

| People | Starts with | Notes |
|---|---|---|
| Lusitanos | Olisipo, Conimbriga, Pax Julia | +25% defence in their own territory; become the Condado Portucalense in 868 and the Reino de Portugal in 1139 |
| Suevos | Bracara Augusta, Lucus Augusti | Mountain fighters: +50% defence in hills, forests and mountains |
| Visigodos | Tolosa, Burdigala, Narbo | +25% attack for all units |
| Vândalos | Hispalis, Malaca | Start with Navigation, gold from the sea, double plunder |
| Império do Ocidente | Ravenna, Mediolanum, Carthago and more | Many cities, but the distant provinces rebel in 476 |
| Império do Oriente | Constantinopolis, Thessalonica, Alexandria and more | +3 gold in the capital; Justinian's reinforcements arrive in 533 |
| Francos | Tornacum, Colonia Agrippina | +1 production per forest; become the Império Carolíngio in 800 |
| Mouros | Tingis, Volubilis, Pomaria | Become the Omíadas (Umayyads) in 711, with an army |
| Ostrogodos | Sirmium, Naissus | Captured cities keep their population; +50% plunder |
| Santa Sé (the Holy See) | Roma, Perusia | Blesses Christian peoples at peace with it and excommunicates anyone who attacks it; becomes the Estados Pontifícios (Papal States) in 756 |
| Bretões (Britons) | Londinium, Eboracum, Corinium | +25% defence in coastal cities; can become the Reino de Inglaterra in 927 |

Computer-only peoples: the independent romanized cities, Asturias (722), Navarre (824) and the Anglo-Saxons, who land in Kent in 449.

### How to play

1. Click a unit, then click where it should go. Highlighted hexes are where it can move this turn.
2. Moving onto an enemy attacks it. Hover first to see the expected damage on both sides; a unit dies only when its health reaches 0.
3. Settlers found cities (**B**). Cities grow with food and build units and buildings.
4. Research technologies to unlock units and buildings. Navigation crosses coastal waters; Cartography crosses the open sea to the Azores and Madeira.
5. Press **End turn** (**Enter**). The guide bar above the map always suggests the next step.

**Victory:** control 40% of all cities (at least 15), have the highest score in 1143, or collect 12 relics in the endless mode.

**Keys:** Enter ends the turn, Space skips a unit, F fortifies, B founds a city, M reveals the map, Esc clears the selection, arrows and +/− move and zoom the map.

### The map

Iberia, France, Italy, the Balkans and Greece, North Africa and Egypt, Anatolia, Britain and Ireland, the North Sea and the Baltic. Islands: the Azores, Madeira, the Canaries, the Balearics, Corsica, Sardinia, Sicily, Malta, Crete, Cyprus, Rhodes and the Aegean islands.

### Hosting

The game is one static file, so any static host serves it for free or nearly free: GitHub Pages, Cloudflare Pages, Netlify, Vercel, or AWS S3 (add CloudFront for HTTPS). Solo mode works everywhere; online mode works only on claude.ai.

### Development

Everything is in `index.html`: map, rules, AI, rendering and interface. There is no test framework; instead, headless scripts in `.claude/skills/lusitania-game/scripts/` run the game in Node.js:

```bash
node .claude/skills/lusitania-game/scripts/sim.js index.html por 150     # full simulated game
node .claude/skills/lusitania-game/scripts/map.js index.html             # ASCII map
node .claude/skills/lusitania-game/scripts/net-test.js index.html        # two online players with a mock database
```

`.claude/skills/lusitania-game/SKILL.md` is a Claude Code skill. It explains the code's structure and the rules that are easy to break, so Claude can work on the game safely in future sessions.

---

## Português

### O que é

Conduzes um povo ao longo de oito séculos de história: o fim do Império Romano do Ocidente, os reinos germânicos, a conquista omíada de 711 e o nascimento dos reinos cristãos. Faz crescer cidades, investiga tecnologias, levanta exércitos, faz a guerra e a paz, e vê os nomes das regiões mudarem com o tempo: a Lusitânia passa a Portucale e depois a Portugal, e a Bética passa a Al-Andalus. O jogo está em português europeu e em inglês: muda de língua com o botão **EN/PT** no topo ou no ecrã inicial.

### Jogar já

- **No GitHub Pages** (só modo sozinho), se estiver ativo neste repositório: `https://reguengos.github.io/lusitania/`
- **No computador:** descarrega o `index.html` e abre-o em qualquer navegador moderno.

### Modos de jogo

> **Nota:** ainda estamos a trabalhar na versão online. Pode ainda não funcionar como esperado.

| Modo | Como funciona | Onde funciona |
|---|---|---|
| **Sozinho contra o computador** | Todos os outros povos são jogados pelo computador. O jogo fica guardado no teu navegador no fim de cada turno. | Em qualquer lado |
| **Online com jogadores reais** | Cada pessoa escolhe um povo e joga o seu turno quando puder, no seu navegador. Quando todos jogaram, o computador joga os outros povos e começa o ano seguinte. O mapa atualiza-se sozinho. | Só no claude.ai, porque os turnos ficam guardados na base de dados da página. Os jogadores precisam de conta no claude.ai e de acesso pelo menos de Contribuidor à página. |

Opções no ecrã inicial:
- **Dificuldade:** Fácil dá +30% às tuas unidades, 60 de ouro extra e menos guerras do computador. Normal não tem bónus. Difícil dá +20% ao computador.
- **Duração:** até 1143, ou uma Idade das Trevas sem fim, com relíquias sagradas para recolher.
- **Mapa:** com nevoeiro, ou todo revelado. Também podes mudar durante o jogo com o botão no topo ou a tecla **M**.

### Povos

| Povo | Começa com | Notas |
|---|---|---|
| Lusitanos | Olisipo, Conimbriga, Pax Julia | +25% de defesa no próprio território; tornam-se Condado Portucalense em 868 e Reino de Portugal em 1139 |
| Suevos | Bracara Augusta, Lucus Augusti | Montanheses: +50% de defesa em colinas, florestas e montanhas |
| Visigodos | Tolosa, Burdigala, Narbo | +25% de ataque em todas as unidades |
| Vândalos | Hispalis, Malaca | Começam com Navegação, ouro do mar e saque a dobrar |
| Império do Ocidente | Ravenna, Mediolanum, Carthago e outras | Muitas cidades, mas as províncias distantes revoltam-se em 476 |
| Império do Oriente | Constantinopolis, Thessalonica, Alexandria e outras | +3 de ouro na capital; os reforços de Justiniano chegam em 533 |
| Francos | Tornacum, Colonia Agrippina | +1 de produção por floresta; tornam-se Império Carolíngio em 800 |
| Mouros | Tingis, Volubilis, Pomaria | Tornam-se Omíadas em 711, com um exército |
| Ostrogodos | Sirmium, Naissus | As cidades conquistadas não perdem população; +50% de saque |
| Santa Sé | Roma, Perusia | Abençoa os povos cristãos em paz com ela e excomunga quem a ataca; torna-se Estados Pontifícios em 756 |
| Bretões | Londinium, Eboracum, Corinium | +25% de defesa nas cidades costeiras; podem tornar-se Reino de Inglaterra em 927 |

Povos só do computador: as cidades romanizadas independentes, as Astúrias (722), Navarra (824) e os Anglo-Saxões, que desembarcam em Kent em 449.

### Como se joga

1. Clica numa unidade e depois no destino. As casas iluminadas são onde ela chega neste turno.
2. Mover contra um inimigo é atacar. Passa o rato por cima antes para ver o dano previsto dos dois lados; uma unidade só morre quando a vida chega a 0.
3. Os colonos fundam cidades (**B**). As cidades crescem com comida e produzem unidades e edifícios.
4. Investiga tecnologias para desbloquear unidades e edifícios. A Navegação atravessa águas costeiras; a Cartografia atravessa o mar alto até aos Açores e à Madeira.
5. Carrega em **Terminar turno** (**Enter**). O guia por cima do mapa sugere sempre o próximo passo.

**Vitória:** controlar 40% de todas as cidades (pelo menos 15), ter a maior pontuação em 1143, ou reunir 12 relíquias no modo sem fim.

**Teclas:** Enter termina o turno, Espaço salta a unidade, F fortifica, B funda cidade, M revela o mapa, Esc cancela a seleção, setas e +/− movem e aproximam o mapa.

### O mapa

Península Ibérica, França, Itália, Balcãs e Grécia, Norte de África e Egito, Anatólia, Grã-Bretanha e Irlanda, o Mar do Norte e o Báltico. Ilhas: Açores, Madeira, Canárias, Baleares, Córsega, Sardenha, Sicília, Malta, Creta, Chipre, Rodes e as ilhas do Egeu.

### Alojamento

O jogo é um único ficheiro estático, por isso qualquer alojamento estático o serve de graça ou quase: GitHub Pages, Cloudflare Pages, Netlify, Vercel, ou AWS S3 (com CloudFront para HTTPS). O modo sozinho funciona em todo o lado; o modo online só funciona no claude.ai.

### Desenvolvimento

Está tudo no `index.html`: mapa, regras, IA, desenho e interface. Não há framework de testes; em vez disso, há scripts em `.claude/skills/lusitania-game/scripts/` que correm o jogo no Node.js sem navegador:

```bash
node .claude/skills/lusitania-game/scripts/sim.js index.html por 150     # partida simulada completa
node .claude/skills/lusitania-game/scripts/map.js index.html             # mapa em texto
node .claude/skills/lusitania-game/scripts/net-test.js index.html        # dois jogadores online com uma base de dados simulada
```

O `.claude/skills/lusitania-game/SKILL.md` é uma skill do Claude Code. Explica a estrutura do código e as regras fáceis de quebrar, para que o Claude possa trabalhar no jogo com segurança em sessões futuras.
