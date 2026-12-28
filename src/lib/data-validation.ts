import { BridgeInfo, BridgeStructure, MechanicsData } from '@/types/bridge';
import { detectMaliciousInput, validateString, validateNumber } from './security';

// 数据校验结果
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

// 校验桥梁数据完整性
export function validateBridgeData(bridge: unknown): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!bridge || typeof bridge !== 'object') {
    return { isValid: false, errors: ['Invalid bridge data: not an object'], warnings };
  }

  const data = bridge as Record<string, unknown>;

  // 必填字段检查
  const requiredFields = ['id', 'name', 'dynasty', 'year', 'location', 'description', 'structure', 'mechanics'];
  for (const field of requiredFields) {
    if (!data[field]) {
      errors.push(`Missing required field: ${field}`);
    }
  }

  // ID 格式检查
  if (typeof data.id !== 'string' || data.id.trim() === '') {
    errors.push('Invalid bridge id: must be a non-empty string');
  }

  // 名称检查
  if (typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('Invalid bridge name: must be a non-empty string');
  }

  // 结构数据检查
  if (data.structure && typeof data.structure === 'object') {
    const structureErrors = validateStructureData(data.structure as BridgeStructure);
    errors.push(...structureErrors.errors);
    warnings.push(...structureErrors.warnings);
  }

  // 力学数据检查
  if (data.mechanics && typeof data.mechanics === 'object') {
    const mechanicsErrors = validateMechanicsData(data.mechanics as MechanicsData);
    errors.push(...mechanicsErrors.errors);
    warnings.push(...mechanicsErrors.warnings);
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

// 校验结构数据
function validateStructureData(structure: BridgeStructure): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!structure) {
    errors.push('Structure data is missing');
    return { isValid: false, errors, warnings };
  }

  // 检查数值范围
  if (typeof structure.length !== 'number' || structure.length <= 0) {
    errors.push('Invalid structure length: must be a positive number');
  }

  if (typeof structure.width !== 'number' || structure.width <= 0) {
    errors.push('Invalid structure width: must be a positive number');
  }

  if (typeof structure.height !== 'number' || structure.height <= 0) {
    errors.push('Invalid structure height: must be a positive number');
  }

  if (typeof structure.spanCount !== 'number' || structure.spanCount < 1) {
    errors.push('Invalid span count: must be at least 1');
  }

  // 检查结构类型
  const validTypes = ['arch', 'beam', 'suspension', 'combination'];
  if (!validTypes.includes(structure.type)) {
    errors.push(`Invalid structure type: ${structure.type}. Must be one of: ${validTypes.join(', ')}`);
  }

  // 检查材料类型
  const validMaterials = ['stone', 'wood', 'brick', 'iron', 'mixed'];
  if (!validMaterials.includes(structure.material)) {
    warnings.push(`Unusual material type: ${structure.material}`);
  }

  // 检查构件数组
  if (!Array.isArray(structure.components)) {
    warnings.push('Components data is not an array');
  } else {
    structure.components.forEach((component, index) => {
      if (!component.id) {
        warnings.push(`Component at index ${index} is missing id`);
      }
      if (!component.name) {
        warnings.push(`Component at index ${index} is missing name`);
      }
    });
  }

  return { isValid: errors.length === 0, errors, warnings };
}

// 校验力学数据
function validateMechanicsData(mechanics: MechanicsData): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!mechanics) {
    errors.push('Mechanics data is missing');
    return { isValid: false, errors, warnings };
  }

  // 检查承载力数据
  if (mechanics.loadBearing) {
    const { loadBearing } = mechanics;
    
    if (typeof loadBearing.maxLoad !== 'number' || loadBearing.maxLoad <= 0) {
      warnings.push('Invalid max load value');
    }

    if (typeof loadBearing.safetyFactor !== 'number' || loadBearing.safetyFactor <= 0) {
      warnings.push('Invalid safety factor');
    }

    // 检查安全系数范围
    if (loadBearing.safetyFactor < 1) {
      warnings.push('Safety factor is less than 1, indicating potential structural issues');
    }

    // 检查力流数组
    if (!Array.isArray(loadBearing.forceFlow)) {
      warnings.push('Force flow data is not an array');
    }
  }

  // 检查应力数据
  if (mechanics.stress) {
    const { stress } = mechanics;

    if (typeof stress.maxStress !== 'number' || stress.maxStress <= 0) {
      warnings.push('Invalid max stress value');
    }

    if (!Array.isArray(stress.criticalPoints)) {
      warnings.push('Critical points data is not an array');
    }

    if (!Array.isArray(stress.stressFlow)) {
      warnings.push('Stress flow data is not an array');
    }
  }

  // 检查稳定性数据
  if (mechanics.stability) {
    const { stability } = mechanics;

    if (typeof stability.overallStability !== 'number' || 
        stability.overallStability < 0 || 
        stability.overallStability > 1) {
      warnings.push('Overall stability should be between 0 and 1');
    }

    if (stability.overallStability < 0.5) {
      warnings.push('Overall stability is below 0.5, indicating potential structural concerns');
    }
  }

  // 检查材料数据
  if (!Array.isArray(mechanics.materials)) {
    warnings.push('Materials data is not an array');
  }

  return { isValid: errors.length === 0, errors, warnings };
}

// 安全获取桥梁数据，带有默认值
export function safeGetBridgeData(bridge: BridgeInfo): {
  structure: BridgeStructure;
  mechanics: MechanicsData;
} {
  const defaultStructure: BridgeStructure = {
    type: 'arch',
    material: 'stone',
    length: 50,
    width: 5,
    height: 5,
    spanCount: 1,
    spanLength: 30,
    components: [],
  };

  const defaultMechanics: MechanicsData = {
    loadBearing: {
      maxLoad: 500,
      distributedLoad: 4,
      pointLoad: 40,
      safetyFactor: 2.5,
      forceFlow: [],
    },
    stress: {
      maxStress: 5,
      criticalPoints: [],
      stressFlow: [],
    },
    stability: {
      overallStability: 0.9,
      antiOverturning: 3,
      antiSliding: 3,
      settlement: 10,
      deformation: {
        maxDeflection: 3,
        deflectionPoints: [],
      },
    },
    materials: [],
  };

  return {
    structure: bridge.structure || defaultStructure,
    mechanics: bridge.mechanics || defaultMechanics,
  };
}

// 安全获取数值，带范围限制
export function safeGetNumber(
  value: unknown, 
  defaultValue: number, 
  min?: number, 
  max?: number
): number {
  if (typeof value !== 'number' || isNaN(value)) {
    return defaultValue;
  }

  let result = value;

  if (typeof min === 'number' && result < min) {
    result = min;
  }

  if (typeof max === 'number' && result > max) {
    result = max;
  }

  return result;
}

// 安全获取字符串
export function safeGetString(value: unknown, defaultValue: string): string {
  if (typeof value !== 'string' || value.trim() === '') {
    return defaultValue;
  }
  return value;
}

// 安全获取数组
export function safeGetArray<T>(value: unknown, defaultValue: T[]): T[] {
  if (!Array.isArray(value)) {
    return defaultValue;
  }
  return value;
}
