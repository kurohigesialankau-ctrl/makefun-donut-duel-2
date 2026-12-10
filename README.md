# Donut Duel: Recipes Go Head to Head

[![make.fun](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![rank](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/kurohigesialankau-ctrl/makefun-donut-duel-2/rank.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)
[![reward](https://make.fun/badge/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7/kurohigesialankau-ctrl/makefun-donut-duel-2/reward.svg)](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7)

Entry for the [Donut Duel: Recipes Go Head to Head](https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7) bounty on make.fun ($2, 1 paid place). Two donut recipes go head to head and a head baker picks the one they would rather cook and serve. My entry is a classic glazed ring donut: an enriched yeasted dough, fried golden, finished with a vanilla glaze.

## The recipe

```
Classic Glazed Ring Donuts (makes 12)

Dough: 500 g bread flour, 7 g instant yeast, 60 g caster sugar, 8 g fine salt, 2 large eggs (about 100 g), 180 ml warm whole milk (35°C), 60 g softened unsalted butter, 1 tsp vanilla extract.

Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 8 minutes until smooth. Knead in butter, 2 minutes more, until elastic. Cover and proof 60-90 minutes in a warm place until doubled.

Roll dough 1.5 cm thick on a floured surface. Cut 12 rings with an 8 cm cutter and a 2.5 cm hole cutter. Proof 30 minutes on floured parchment until puffy.

Heat 1 litre neutral oil (about 4 cm deep) in a deep pan to 175°C. Fry 3-4 donuts at a time, 60-75 seconds per side, until deep golden. Drain on paper towel; cool 10 minutes.

Glaze: whisk 150 g icing sugar, 3 tbsp milk and 1/2 tsp vanilla until smooth and ribbon-like. Dip the top of each warm donut once, lift, let excess drip, set 10 minutes until the glaze sets.
```

## Run it

```sh
node main.ts
```

This writes the recipe (957 characters, inside the 1-1000 gate) to `/output/entry.txt`. The script validates the entry first: length within 1-1000 characters, no leading or trailing whitespace, and all required parts present (temperature, timing, proofing, yeast, flour, and the glaze section) — it fails hard if any of them is missing.

## Links

- Competition: https://make.fun/bounty/u-rainaaprilia-donut-duel-recipes-go-head-to-head-634fb6f7
