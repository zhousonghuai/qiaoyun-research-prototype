/**
 * Three.js 几何体缓存工具
 * 用于复用几何体以减少内存占用和提升性能
 */

import * as THREE from 'three';

// 几何体缓存
const geometryCache = new Map<string, THREE.BufferGeometry>();

/**
 * 获取缓存的几何体
 */
export function getCachedGeometry(
  key: string,
  factory: () => THREE.BufferGeometry
): THREE.BufferGeometry {
  if (!geometryCache.has(key)) {
    geometryCache.set(key, factory());
  }
  return geometryCache.get(key)!;
}

/**
 * 清除几何体缓存
 */
export function clearGeometryCache(): void {
  geometryCache.forEach((geometry) => {
    geometry.dispose();
  });
  geometryCache.clear();
}

/**
 * 材质缓存
 */
const materialCache = new Map<string, THREE.Material>();

/**
 * 获取缓存的材质
 */
export function getCachedMaterial(
  key: string,
  factory: () => THREE.Material
): THREE.Material {
  if (!materialCache.has(key)) {
    materialCache.set(key, factory());
  }
  return materialCache.get(key)!;
}

/**
 * 清除材质缓存
 */
export function clearMaterialCache(): void {
  materialCache.forEach((material) => {
    material.dispose();
  });
  materialCache.clear();
}

/**
 * 清除所有缓存
 */
export function clearAllCache(): void {
  clearGeometryCache();
  clearMaterialCache();
}

// 常用几何体键名
export const GEOMETRY_KEYS = {
  // 斗拱组件
  DOU_BOX: 'dou_box',
  GONG_SHORT: 'gong_short',
  GONG_MEDIUM: 'gong_medium',
  GONG_LONG: 'gong_long',
  SANDOU: 'sandou',
  
  // 桥梁组件
  ARCH_STONE: 'arch_stone',
  BEAM_STONE: 'beam_stone',
  PILLAR: 'pillar',
  RAILING: 'railing',
  
  // 榫卯组件
  MORTISE: 'mortise',
  TENON_STRAIGHT: 'tenon_straight',
  TENON_DOVETAIL: 'tenon_dovetail',
} as const;

// 预创建常用几何体
export function initializeCommonGeometries(): void {
  // 斗拱栌斗
  getCachedGeometry(GEOMETRY_KEYS.DOU_BOX, () => new THREE.BoxGeometry(1, 0.3, 1));
  
  // 短拱
  getCachedGeometry(GEOMETRY_KEYS.GONG_SHORT, () => new THREE.BoxGeometry(1, 0.15, 0.12));
  
  // 中拱
  getCachedGeometry(GEOMETRY_KEYS.GONG_MEDIUM, () => new THREE.BoxGeometry(1.5, 0.15, 0.12));
  
  // 长拱
  getCachedGeometry(GEOMETRY_KEYS.GONG_LONG, () => new THREE.BoxGeometry(2, 0.15, 0.12));
  
  // 散斗
  getCachedGeometry(GEOMETRY_KEYS.SANDOU, () => new THREE.BoxGeometry(0.18, 0.15, 0.18));
}
