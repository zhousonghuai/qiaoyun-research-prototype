// 中国古代桥梁数据类型定义

export interface BridgeInfo {
  id: string;
  name: string;
  dynasty: string;
  year: string;
  location: string;
  description: string;
  structure: BridgeStructure;
  mechanics: MechanicsData;
  images: {
    main: string;
    structure?: string;
    details?: string[];
  };
  features: string[];
  culturalValue: string;
  coldKnowledge: string; // 冷知识
  selectionReason?: string; // 选桥标准
  mortiseTenon?: MortiseTenonInfo; // 榫卯结构信息
}

export interface BridgeStructure {
  type: 'arch' | 'beam' | 'suspension' | 'combination';
  material: 'stone' | 'wood' | 'brick' | 'iron' | 'mixed';
  length: number; // 米
  width: number;
  height: number;
  spanCount: number;
  spanLength: number;
  components: BridgeComponent[];
}

export interface BridgeComponent {
  id: string;
  name: string;
  type: 'arch' | 'pier' | 'deck' | 'railing' | 'foundation' | 'other' | 'beam' | 'suspension';
  description: string;
  material: string;
  dimensions: {
    length?: number;
    width?: number;
    height?: number;
    diameter?: number;
  };
}

export interface MechanicsData {
  loadBearing: LoadBearingAnalysis;
  stress: StressDistribution;
  stability: StabilityAnalysis;
  materials: MaterialProperties[];
}

export interface LoadBearingAnalysis {
  maxLoad: number; // 最大承载力（吨）
  distributedLoad: number; // 均布荷载
  pointLoad: number; // 集中荷载
  safetyFactor: number; // 安全系数
  forceFlow: ForceVector[];
}

export interface ForceVector {
  id: string;
  type: 'compression' | 'tension' | 'shear' | 'bending';
  magnitude: number; // 力的大小（kN）
  direction: {
    x: number;
    y: number;
    z: number;
  };
  position: {
    x: number;
    y: number;
    z: number;
  };
  description: string;
}

export interface StressDistribution {
  maxStress: number; // 最大应力（MPa）
  criticalPoints: CriticalPoint[];
  stressFlow: StressFlowLine[];
}

export interface CriticalPoint {
  id: string;
  name: string;
  position: {
    x: number;
    y: number;
    z: number;
  };
  stressValue: number;
  stressType: 'compressive' | 'tensile' | 'shear';
  safetyMargin: number; // 安全裕度
}

export interface StressFlowLine {
  id: string;
  points: Array<{ x: number; y: number; z: number }>;
  intensity: number; // 0-1 强度
}

export interface StabilityAnalysis {
  overallStability: number; // 0-1 稳定性系数
  antiOverturning: number; // 抗倾覆系数
  antiSliding: number; // 抗滑移系数
  settlement: number; // 沉降量（mm）
  deformation: DeformationData;
}

export interface DeformationData {
  maxDeflection: number; // 最大挠度（mm）
  deflectionPoints: Array<{
    position: { x: number; y: number; z: number };
    value: number;
  }>;
}

export interface MaterialProperties {
  material: string;
  compressiveStrength: number; // 抗压强度（MPa）
  tensileStrength: number; // 抗拉强度（MPa）
  elasticModulus: number; // 弹性模量（GPa）
  density: number; // 密度（kg/m³）
  poissonRatio: number; // 泊松比
}

export interface VisualizationConfig {
  showForces: boolean;
  showStress: boolean;
  showDeformation: boolean;
  showComponents: boolean;
  forceScale: number;
  stressScale: number;
  deformationScale: number;
  animationSpeed: number;
}

export interface InteractionState {
  selectedComponent: string | null;
  highlightedForce: string | null;
  viewMode: 'overview' | 'structure' | 'mechanics' | 'analysis';
  showLabels: boolean;
  showGrid: boolean;
  autoRotate: boolean;
}

// 榫卯结构信息
export interface MortiseTenonInfo {
  type: MortiseTenonType;
  description: string;
  applications: MortiseTenonApplication[];
  features: string[];
}

// 榫卯类型
export type MortiseTenonType = 'straight' | 'dovetail' | 'scarf' | 'through' | 'lap' | 'mixed';

// 榫卯应用部位
export interface MortiseTenonApplication {
  location: string; // 应用位置
  description: string; // 详细说明
  purpose: string; // 作用
}
