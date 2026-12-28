export const STANDARD_GRAVITY_M_S2 = 9.80665;

function assertPositive(name, value) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
}

/**
 * Geometry of a circular arc defined by its chord (clear span) and sagitta (rise).
 * These are geometric identities, not a fit to survey measurements.
 */
export function circularArcGeometry(spanM, riseM) {
  assertPositive("spanM", spanM);
  assertPositive("riseM", riseM);
  if (riseM >= spanM / 2) {
    throw new RangeError("riseM must be less than half the span for a minor circular arc");
  }

  const riseSpanRatio = riseM / spanM;
  const radiusM = (spanM * spanM / 4 + riseM * riseM) / (2 * riseM);
  const halfAngleRad = Math.asin(spanM / (2 * radiusM));

  return {
    riseSpanRatio,
    riseSpanOneIn: 1 / riseSpanRatio,
    circularRadiusM: radiusM,
    circularArcCentralAngleDeg: (2 * halfAngleRad * 180) / Math.PI,
    circularArcLengthM: 2 * radiusM * halfAngleRad,
  };
}

/**
 * Maximum vertical offset of the equivalent parabola from the circular arc.
 * x is measured from the left springing; positive means parabola above circle.
 */
export function parabolaCircleDeviation(spanM, riseM, segments = 4000) {
  const radiusM = (spanM * spanM / 4 + riseM * riseM) / (2 * riseM);
  const centerY = riseM - radiusM;
  let maxAbs = -1;
  let signed = 0;
  let atX = 0;

  for (let i = 0; i <= segments; i += 1) {
    const x = (spanM * i) / segments;
    const dx = x - spanM / 2;
    const yCircle = centerY + Math.sqrt(Math.max(0, radiusM * radiusM - dx * dx));
    const yParabola = (4 * riseM * x * (spanM - x)) / (spanM * spanM);
    const diff = yParabola - yCircle;
    if (Math.abs(diff) > maxAbs) {
      maxAbs = Math.abs(diff);
      signed = diff;
      atX = x;
    }
  }

  return { signedM: signed, absM: maxAbs, atXFromLeftM: atX };
}

/**
 * Symmetric three-hinged parabolic arch under a uniform vertical load per
 * horizontal metre. All force outputs are in MN unless named otherwise.
 */
export function threeHingedParabolicArch({ spanM, riseM, totalMassT }) {
  assertPositive("totalMassT", totalMassT);
  const geometry = circularArcGeometry(spanM, riseM);
  const weightN = totalMassT * 1000 * STANDARD_GRAVITY_M_S2;
  const uniformLoadNPerM = weightN / spanM;
  const horizontalThrustN = (uniformLoadNPerM * spanM * spanM) / (8 * riseM);
  const verticalReactionEachN = (uniformLoadNPerM * spanM) / 2;
  const springingResultantN = Math.hypot(horizontalThrustN, verticalReactionEachN);
  const deviation = parabolaCircleDeviation(spanM, riseM);

  return {
    geometry,
    parser: { spanM, riseM, totalMassT },
    baseline: {
      weightMN: weightN / 1e6,
      uniformLoadKNPerM: uniformLoadNPerM / 1e3,
      horizontalThrustMN: horizontalThrustN / 1e6,
      verticalReactionEachMN: verticalReactionEachN / 1e6,
      springingResultantMN: springingResultantN / 1e6,
      crownAxialForceMN: horizontalThrustN / 1e6,
      dimensionlessHOverWL: horizontalThrustN / (uniformLoadNPerM * spanM),
      dimensionlessSpringingResultantOverWL:
        springingResultantN / (uniformLoadNPerM * spanM),
      equilibriumResidualMN:
        (2 * verticalReactionEachN - weightN) / 1e6,
    },
    axisIdealization: {
      parabolaCircleMaxDeviationM: deviation.signedM,
      parabolaCircleMaxAbsoluteDeviationM: deviation.absM,
      maxDeviationAtXFromLeftM: deviation.atXFromLeftM,
      maxAbsoluteDeviationPercentOfRise: (deviation.absM / riseM) * 100,
    },
  };
}

export function sensitivity({ spanM, riseM, totalMassT, massPercents = [-10, 0, 10], risePercents = [-20, 0, 20] }) {
  const mass = massPercents.map((percent) => {
    const result = threeHingedParabolicArch({
      spanM,
      riseM,
      totalMassT: totalMassT * (1 + percent / 100),
    });
    return {
      percent,
      totalMassT: totalMassT * (1 + percent / 100),
      horizontalThrustMN: result.baseline.horizontalThrustMN,
      verticalReactionEachMN: result.baseline.verticalReactionEachMN,
      springingResultantMN: result.baseline.springingResultantMN,
    };
  });

  const rise = risePercents.map((percent) => {
    const variedRise = riseM * (1 + percent / 100);
    const result = threeHingedParabolicArch({ spanM, riseM: variedRise, totalMassT });
    return {
      percent,
      riseM: variedRise,
      horizontalThrustMN: result.baseline.horizontalThrustMN,
      dimensionlessHOverWL: result.baseline.dimensionlessHOverWL,
    };
  });

  return { mass, rise };
}
