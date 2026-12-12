# lobster: one in a thouSAND

Live demo: [https://aditano.github.io/lobster-one-in-a-thousand/](https://aditano.github.io/lobster-one-in-a-thousand/)

A Krillion-style rarity trivia dive. Each round asks seven prompts. Type an answer from the sandbank, and the rarer it is, the deeper your lobster sinks. There is **no clock and no timer**. Take your time.

The app is **dark mode only**, with a deep-sea atmosphere inspired by [Krillion](https://krillion.cc): abyssal navy gradients, surface light rays, sonar grid ticks, marine snow, and cyan / lobster-coral accents.

## How it works

- **6 rarity tiers**: Plankton (10), Too Clever (15), Schooler (30), Rare (60), Deep Cut (85), One in a thouSAND (100)
- **Depth**: 10 meters per point, up to 700 points and the 7,000m sandy trench
- **30 prompts** with about 1,350 accepted answers and aliases
- Fuzzy matching forgives small typos, articles, plurals, and punctuation (including C++ / C#)
- **Daily Dive** serves the same seven prompts for everyone that day
- **Random Dive** deals fresh prompts without repeats until the bank is exhausted
- Copy your results to share after a dive

## Local development

```bash
npm install
npm run dev
```

## Test and build

```bash
npm test
npm run build
npm run preview
```

The production build uses Vite `base: "/lobster-one-in-a-thousand/"` for GitHub Pages hosting.
