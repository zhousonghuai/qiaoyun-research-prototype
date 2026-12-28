import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { sensitivity, threeHingedParabolicArch } from "../../src/lib/arch-model.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, "../..");
const rawPath = resolve(projectRoot, "data/raw/zhaozhou-parameters.json");
const raw = JSON.parse(readFileSync(rawPath, "utf8"));
const byId = Object.fromEntries(raw.inputs.map((input) => [input.id, input]));
for (const id of ["span", "rise", "mass"]) {
  if (!byId[id]) throw new Error(`Missing raw input: ${id}`);
}

const computed = threeHingedParabolicArch({
  spanM: byId.span.value,
  riseM: byId.rise.value,
  totalMassT: byId.mass.value,
});
const sensitivities = sensitivity({
  spanM: byId.span.value,
  riseM: byId.rise.value,
  totalMassT: byId.mass.value,
});

const output = {
  schemaVersion: raw.schemaVersion,
  generatedBy: "scripts/model/build-models.mjs",
  modelId: raw.modelId,
  bridgeId: raw.bridgeId,
  bridgeName: raw.bridgeName,
  retrievedAt: raw.retrievedAt,
  status: raw.status,
  sources: raw.sources,
  inputs: raw.inputs,
  model: raw.model,
  results: {
    geometry: computed.geometry,
    baseline: computed.baseline,
    axisIdealization: computed.axisIdealization,
    sensitivity: sensitivities,
  },
};

const publicPath = resolve(projectRoot, "src/data/verified-models.json");
const resultsPath = resolve(projectRoot, "results/model-summary.json");
mkdirSync(dirname(publicPath), { recursive: true });
mkdirSync(dirname(resultsPath), { recursive: true });
const serialized = `${JSON.stringify(output, null, 2)}\n`;
writeFileSync(publicPath, serialized, "utf8");
writeFileSync(resultsPath, serialized, "utf8");

console.log(
  `Built ${raw.modelId}: H=${computed.baseline.horizontalThrustMN.toFixed(2)} MN, ` +
    `V(each)=${computed.baseline.verticalReactionEachMN.toFixed(2)} MN`,
);
