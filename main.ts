// Banana pound cake entry for make.fun: emits the recipe text.
// The competition gate wants UTF-8 text of 1 to 1000 characters,
// so this program checks that range before writing anything.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINES = [
  "One-Pound Banana Cake",
  "Weigh 1 lb (454 g) each: flour, butter, sugar, eggs, very ripe bananas. Plus 2 tsp baking powder, 1/2 tsp salt, 1 tsp vanilla.",
  "1. Heat oven to 170°C (340°F). Butter+flour a 25 cm bundt pan.",
  "2. Mash bananas smooth. Whisk eggs+vanilla until foamy.",
  "3. Beat butter+sugar 4 min until pale. Add egg mix slowly, beating well.",
  "4. Fold in flour, baking powder, salt in two goes, then banana; stop once combined.",
  "5. Level batter in pan. Bake 55-65 min until deep gold, firm, skewer clean. Rest 15 min, turn out.",
  "Dense-soft crumb, buttery vanilla aroma, deep banana-caramel flavour.",
  "Twists: A) Espresso-pecan: 2 tsp espresso powder in batter, 80 g pecans on top. B) Coconut-lime: 60 g coconut folded in, lime glaze over warm cake.",
  "Never fails: Moist crumb — wrap cooled cake overnight; dry crumb means overbaked. Even rise — fill pan 2/3, keep oven shut 40 min; centre springs back when set. Banana flavour — freeze ripe bananas, thaw before use; sweet smell, silky mash.",
];

function codePoints(value: string): number {
  return Array.from(value).length;
}

function run(): void {
  const body = LINES.join("\n");
  const size = codePoints(body);
  if (size < 1 || size > 1000) {
    throw new Error(`entry text has ${size} characters, gate allows 1-1000`);
  }
  if (body.trim() === "") {
    throw new Error("entry text must not be only whitespace");
  }
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const file = join(dir, "entry.txt");
  mkdirSync(dir, { recursive: true });
  writeFileSync(file, body, "utf8");
  const again = readFileSync(file, "utf8");
  if (again !== body) {
    throw new Error("written entry.txt differs from the source text");
  }
  const bytes = Buffer.byteLength(again, "utf8");
  console.log(`entry.txt written: ${codePoints(again)} chars, ${bytes} bytes`);
}

run();
