// Golden Salted-Egg-Yolk Fried Rice with XO Sauce & Char Siu.
// Writes the competition entry (one complete fried rice recipe, 1-1000 chars)
// to /output/entry.txt. Node 22, no dependencies, no network.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe = "Golden Salted-Egg-Yolk Fried Rice with XO Sauce & Char Siu\n\nServes 2: 400g cold day-old jasmine rice, 3 salted egg yolks, 2 eggs, 150g char siu, 80g peas, 2 spring onions, 3 garlic, 1 red chilli, 2 tbsp XO sauce, 1 tbsp light soy, 1 tbsp oil, 1 tsp sesame oil, white pepper.\n\n1. Mash yolks with 1 tbsp water into a golden paste.\n2. Beat eggs; scramble on high 30 sec, set aside.\n3. Heat oil on high; fry garlic, chilli, onion whites 20 sec.\n4. Add char siu; fry 1 min until edges char.\n5. Add rice and peas; press flat, toss 2 min until grains separate.\n6. Stir in yolk paste FIRST; toss 1 min until every grain turns gold.\n7. Add XO, soy and sesame oil around the wok edge; toss 1 min.\n8. Fold in eggs, onion greens and white pepper.\n\nVariations: swap char siu for prawns or crispy tofu; swap XO for sambal and lime.\nTips: cold day-old rice only, warm rice clumps. Wok screaming hot; spread rice thin, don't stir 20 sec so it chars. Sauce on the hot wok edge, never the rice, so grains stay dry.";

// The gate requires 1-1000 UTF-8 characters, not whitespace-only.
if (recipe.length < 1 || recipe.length > 1000 || !recipe.trim()) {
  throw new Error(`entry must be 1-1000 characters, got ${recipe.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf-8");
console.log(`Wrote /output/entry.txt (${recipe.length} characters)`);
