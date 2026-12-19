import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Kitchen — inspired by Black Opium's public notes (30 g, ~20% concentrate)
Weigh on a 0.01 g scale into a clean glass beaker:
Vanilla absolute 1.50 g; black coffee CO2 extract 1.20 g; jasmine absolute 0.80 g;
orange blossom absolute 0.60 g; pear accord (10% in DPG) 0.60 g; patchouli oil 0.60 g;
cedarwood oil 0.50 g; pink pepper oil 0.20 g. Concentrate = 6.00 g.
Pear + pink pepper open bright; coffee, jasmine and orange blossom form the heart;
vanilla, patchouli and cedar give the warm base.
Stir the concentrate 2 minutes, then add 24.00 g perfumer's alcohol (96% ethanol)
slowly while stirring. Funnel into a dark glass spray bottle, label ingredients/date.
Macerate 4 weeks cool and dark, shaking gently daily the first week; rest 48 hours,
then filter through a coffee filter only if cloudy. Cure 1 more week before wearing.
Safety: flammable — no flames, keep from eyes/children, never ingest. Patch-test a
spray on the inner elbow and wait 24-48 hours; stop if redness/itching occurs. Check
each supplier's IFRA/skin limits and lower any ingredient that exceeds them.
`;
const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), entry);
