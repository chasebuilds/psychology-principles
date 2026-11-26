# Psychology principles for building

![Psychology principles for building](docs/preview.png)

**[Open the live demo](https://chasebuilds.github.io/psychology-principles/)**

Twenty psychology ideas that shape how people use apps and websites. Each one has a small live example you can tap, plus two lines: how to use it to help people, and the version that crosses into tricking them.

| Group | Principles |
|---|---|
| Hook | Variable reward, Curiosity gap |
| Value | Loss aversion, Price anchoring, Reciprocity, IKEA effect, Decoy effect, Framing |
| Urgency | FOMO, Scarcity |
| Habit | Commitment and consistency, Sunk cost, Endowed progress, Loading the trigger, Fresh start, Tamagotchi effect, Identity-based habits |
| Social | Status, Social proof, Social currency |

## How it's built

- One HTML file, plain JavaScript, no build step and no dependencies.
- Frosted glass look with light and dark themes, works at phone width, respects reduced motion.
- Every example uses made-up coins, names and numbers.
- `node test.mjs` checks all 20 principles ship with a demo and both lines, and runs on every push.

## Run it

Open `index.html` in a browser, or serve the folder: `python -m http.server`.

MIT license. Made by [Chase Builds](https://chasebuilds.github.io).
