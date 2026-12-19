import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Kitchen: inspired by Black Opium's public notes (30 g, 20% concentrate)
On a 0.1 g kitchen scale, weigh into a clean glass beaker: vanilla absolute 1.4 g,
black coffee CO2 extract 1.3 g, jasmine absolute 0.7 g, pear accord 0.7 g, orange
blossom absolute 0.6 g, patchouli oil 0.5 g, cedarwood oil 0.5 g, pink pepper oil
0.3 g (concentrate 6.0 g). Pear/pink pepper open; coffee with jasmine/orange blossom
is the heart; vanilla/patchouli/cedar form the warm base.
Stir 2 minutes. Add 24.0 g perfumer's alcohol (96% ethanol) slowly, stirring.
Funnel into a dark glass spray bottle; label ingredients and date. Macerate 4 weeks
cool/dark, shaking gently daily in week 1. Rest 48 hours, coffee-filter only if
cloudy, then cure 1 more week before wearing.
Safety: wear gloves, ventilate; flammable, so no flames. Keep from eyes, broken
skin and children; never ingest. Patch-test one spray inside the elbow, wait 24-48
hours, and stop if redness/itching occurs. Obey each supplier's IFRA skin limit.
`;
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry);
