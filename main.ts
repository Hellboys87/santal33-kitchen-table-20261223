// Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe
// Writes one beginner DIY perfume recipe (<=1000 chars) to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Santal 33 at the Kitchen Table (beginner recipe inspired by its public notes, not the real formula)
100 gram batch; you need a 0.1g scale, glass bottle, pipettes:
- Perfumer's alcohol (96% ethanol): 79g
- Sandalwood oil: 6g
- Ambrox (ambroxan): 4g
- Cedarwood oil: 3g
- Iris (orris butter): 2.5g
- Leather accord: 2g
- Papyrus oil: 1.5g
- Violet leaf absolute: 1g
- Cardamom oil: 1g
Total: 100g
Steps: 1) Weigh ambrox, iris and leather into the bottle, add half the alcohol, swirl until dissolved (warm in your hands if slow). 2) Add sandalwood, cedar, papyrus, violet and cardamom, then the rest of the alcohol. 3) Cap, shake gently 30 seconds. 4) Macerate in a cool dark cupboard 2 weeks, shaking daily, then cure 2 more weeks (4 weeks total) before use; the woods soften, cardamom settles.
Safety warning: patch-test first — dab one drop on your inner wrist, wait 24 hours, stop if it itches, burns or reddens. Keep from eyes, flames and children; do not drink.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`Wrote ${recipe.length} characters to ${join(outDir, "entry.txt")}`);
