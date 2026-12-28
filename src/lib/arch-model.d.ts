export const STANDARD_GRAVITY_M_S2: number;

export interface ArchModelInput {
  spanM: number;
  riseM: number;
  totalMassT: number;
}

export interface ArchModelResult {
  geometry: {
    riseSpanRatio: number;
    riseSpanOneIn: number;
    circularRadiusM: number;
    circularArcCentralAngleDeg: number;
    circularArcLengthM: number;
  };
  parser: ArchModelInput;
  baseline: {
    weightMN: number;
    uniformLoadKNPerM: number;
    horizontalThrustMN: number;
    verticalReactionEachMN: number;
    springingResultantMN: number;
    crownAxialForceMN: number;
    dimensionlessHOverWL: number;
    dimensionlessSpringingResultantOverWL: number;
    equilibriumResidualMN: number;
  };
  axisIdealization: {
    parabolaCircleMaxDeviationM: number;
    parabolaCircleMaxAbsoluteDeviationM: number;
    maxDeviationAtXFromLeftM: number;
    maxAbsoluteDeviationPercentOfRise: number;
  };
}

export function circularArcGeometry(spanM: number, riseM: number): ArchModelResult['geometry'];
export function threeHingedParabolicArch(input: ArchModelInput): ArchModelResult;
