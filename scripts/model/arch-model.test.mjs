import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  circularArcGeometry,
  parabolaCircleDeviation,
  threeHingedParabolicArch,
} from "../../src/lib/arch-model.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(here, "../..");
const published = JSON.parse(
  readFileSync(resolve(projectRoot, "src/data/verified-models.json"), "utf8"),
);

const input = { spanM: 37.02, riseM: 7.23, totalMassT: 2800 };
const result = threeHingedParabolicArch(input);

test("published geometry reproduces the reported rise-to-span ratio", () => {
  const g = circularArcGeometry(input.spanM, input.riseM);
  assert.ok(Math.abs(g.riseSpanRatio - 0.1953) < 0.0001);
  assert.ok(Math.abs(g.circularRadiusM - 27.3093) < 0.001);
  assert.ok(Math.abs(g.circularArcLengthM - 40.6774) < 0.01);
});

test("vertical reactions balance the applied total weight", () => {
  assert.ok(Math.abs(result.baseline.equilibriumResidualMN) < 1e-12);
  assert.ok(
    Math.abs(
      2 * result.baseline.verticalReactionEachMN -
        result.baseline.weightMN,
    ) < 1e-12,
  );
});

test("horizontal thrust follows H/(qL) = L/(8f)", () => {
  assert.ok(
    Math.abs(
      result.baseline.dimensionlessHOverWL -
        input.spanM / (8 * input.riseM),
    ) < 1e-12,
  );
  assert.ok(Math.abs(result.baseline.dimensionlessHOverWL - 0.64004) < 0.00001);
});

test("springing resultant combines horizontal and vertical reactions", () => {
  const expected = Math.hypot(
    result.baseline.horizontalThrustMN,
    result.baseline.verticalReactionEachMN,
  );
  assert.ok(Math.abs(result.baseline.springingResultantMN - expected) < 1e-12);
});

test("force outputs scale linearly with total mass", () => {
  const doubled = threeHingedParabolicArch({ ...input, totalMassT: input.totalMassT * 2 });
  assert.ok(
    Math.abs(
      doubled.baseline.horizontalThrustMN / result.baseline.horizontalThrustMN - 2,
    ) < 1e-12,
  );
  assert.ok(
    Math.abs(
      doubled.baseline.springingResultantMN / result.baseline.springingResultantMN - 2,
    ) < 1e-12,
  );
});

test("equivalent parabola and reported circular arc differ by less than 4% of rise", () => {
  const d = parabolaCircleDeviation(input.spanM, input.riseM);
  assert.ok(d.absM > 0.27 && d.absM < 0.28);
  assert.ok((d.absM / input.riseM) * 100 < 4);
  assert.ok(Math.abs(result.axisIdealization.parabolaCircleMaxAbsoluteDeviationM - d.absM) < 1e-12);
});

test("committed model output is reproducible from source parameters", () => {
  assert.ok(Math.abs(published.results.baseline.horizontalThrustMN - result.baseline.horizontalThrustMN) < 1e-12);
  assert.ok(Math.abs(published.results.baseline.verticalReactionEachMN - result.baseline.verticalReactionEachMN) < 1e-12);
  assert.equal(published.inputs.find((item) => item.id === "span").sourceId, "zhaoxian-2024");
});
