import { mkdirSync, writeFileSync } from "node:fs";

// Resep donat karangan sendiri untuk Donut Duel (head-to-head recipe battle).
// Ditulis baru di sesi ini; deterministik, tanpa network/clock/random.
const recipe = `Classic Glazed Ring Donuts (makes 12)

Dough: 500 g bread flour, 7 g instant yeast, 60 g caster sugar, 8 g fine salt, 2 large eggs (about 100 g), 180 ml warm whole milk (35°C), 60 g softened unsalted butter, 1 tsp vanilla extract.

Mix flour, yeast, sugar and salt. Add eggs, milk and vanilla; knead 8 minutes until smooth. Knead in butter, 2 minutes more, until elastic. Cover and proof 60-90 minutes in a warm place until doubled.

Roll dough 1.5 cm thick on a floured surface. Cut 12 rings with an 8 cm cutter and a 2.5 cm hole cutter. Proof 30 minutes on floured parchment until puffy.

Heat 1 litre neutral oil (about 4 cm deep) in a deep pan to 175°C. Fry 3-4 donuts at a time, 60-75 seconds per side, until deep golden. Drain on paper towel; cool 10 minutes.

Glaze: whisk 150 g icing sugar, 3 tbsp milk and 1/2 tsp vanilla until smooth and ribbon-like. Dip the top of each warm donut once, lift, let excess drip, set 10 minutes until the glaze sets.`;

// Validasi gate sebelum menulis: 1-1000 karakter, tanpa spasi di awal/akhir.
const trimmed = recipe.trim();
if (trimmed.length < 1 || trimmed.length > 1000) {
  throw new Error(
    `Recipe must be 1-1000 characters, got ${trimmed.length}`,
  );
}
if (recipe !== trimmed) {
  throw new Error("Recipe must not start or end with whitespace");
}

// Validasi isi wajib: gagal keras kalau edit buruk menghilangkan bagian
// yang disyaratkan juri (suhu, waktu, proofing, bagian glaze).
const requiredParts: Array<[string, string]> = [
  ["°C", "suhu (mis. 175°C)"],
  ["minutes", "waktu (mis. proof 60-90 minutes)"],
  ["proof", "tahap proofing"],
  ["yeast", "ragi pada bahan"],
  ["flour", "tepung pada bahan"],
  ["Glaze:", "bagian glaze"],
  ["icing sugar", "bahan glaze"],
];
const missing = requiredParts
  .filter(([part]) => !recipe.includes(part))
  .map(([, label]) => label);
if (missing.length > 0) {
  throw new Error(`Recipe is missing required parts: ${missing.join(", ")}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to /output/entry.txt`);
