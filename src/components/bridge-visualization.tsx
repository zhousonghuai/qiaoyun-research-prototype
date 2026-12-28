'use client';

import React, { useState, Suspense, useRef, useMemo, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useThree, type ThreeEvent } from '@react-three/fiber';
import { 
  OrbitControls, 
  Grid,
  Line,
  Html,
  useProgress,
  ContactShadows,
  Sparkles,
} from '@react-three/drei';
import * as THREE from 'three';
import { BridgeInfo, VisualizationConfig, InteractionState } from '@/types/bridge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  RotateCcw, 
  Layers,
  Eye,
  EyeOff,
  Loader2,
  Sun,
  Sparkles as SparklesIcon,
  Play,
  Pause,
  Info,
} from 'lucide-react';
import { SceneErrorBoundary } from '@/components/error-boundary';
import { hashUnit, seededRandom } from '@/lib/deterministic';

interface BridgeVisualizationProps {
  bridge: BridgeInfo;
}

// WebGL 支持检测
function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch (e) {
    return false;
  }
}

// 悬停显示部件名称组件
function HoverablePart({ 
  name, 
  position,
  children 
}: { 
  name: string; 
  position?: [number, number, number];
  children: React.ReactNode 
}) {
  const [hovered, setHovered] = useState(false);
  const [worldPos, setWorldPos] = useState<[number, number, number]>(position || [0, 0, 0]);
  const meshRef = useRef<THREE.Group>(null);

  const handlePointerOver = useCallback((e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    setHovered(true);
    if (meshRef.current) {
      const pos = new THREE.Vector3();
      meshRef.current.getWorldPosition(pos);
      setWorldPos([pos.x, pos.y + 1.5, pos.z]);
    }
  }, []);

  const handlePointerOut = useCallback(() => {
    setHovered(false);
  }, []);

  return (
    <group>
      <group
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        {children}
      </group>
      {hovered && (
        <Html position={worldPos} center distanceFactor={12} style={{ pointerEvents: 'none' }}>
          <div className="px-2.5 py-1 bg-amber-900/85 text-amber-50 text-xs font-bold rounded-lg shadow-lg backdrop-blur-sm border border-amber-500/40 whitespace-nowrap select-none">
            {name}
          </div>
        </Html>
      )}
    </group>
  );
}

// 加载组件
function LoadingFallback() {
  const { progress } = useProgress();
  return (
    <div className="flex flex-col items-center justify-center h-full bg-gradient-to-b from-muted/50 to-muted/30">
      <div className="relative">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-bold text-primary">{Math.round(progress)}%</span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mt-4">正在加载三维模型...</p>
      <p className="text-xs text-muted-foreground/60 mt-1">首次加载可能需要几秒钟</p>
    </div>
  );
}

// 动态光源组件 - 模拟日光变化
function DynamicLights({ animate }: { animate: boolean }) {
  const lightRef1 = useRef<THREE.DirectionalLight>(null);
  const lightRef2 = useRef<THREE.PointLight>(null);
  
  useFrame(({ clock }) => {
    if (animate && lightRef1.current && lightRef2.current) {
      const t = clock.getElapsedTime();
      lightRef1.current.position.x = Math.sin(t * 0.15) * 35;
      lightRef1.current.position.z = Math.cos(t * 0.15) * 35;
      lightRef2.current.intensity = 0.5 + Math.sin(t * 0.25) * 0.15;
    }
  });
  
  return (
    <>
      {/* 主光源 - 模拟阳光 */}
      <directionalLight
        ref={lightRef1}
        position={[35, 55, 35]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={200}
        shadow-camera-left={-70}
        shadow-camera-right={70}
        shadow-camera-top={70}
        shadow-camera-bottom={-70}
        shadow-bias={-0.00005}
        shadow-radius={2}
        color="#fff8f0"
      />
      
      {/* 环境光 - 模拟天光散射 */}
      <ambientLight intensity={0.5} color="#e8f4fc" />
      
      {/* 半球光 - 天空与地面反射 */}
      <hemisphereLight
        color="#b8d4e8"
        groundColor="#9a8b7a"
        intensity={0.6}
      />
      
      {/* 补光 - 暖色调填充 */}
      <pointLight
        ref={lightRef2}
        position={[0, 35, -25]}
        intensity={0.5}
        color="#ffe4c4"
        distance={120}
        decay={2}
      />
      
      {/* 背光 - 增加立体感 */}
      <pointLight
        position={[-25, 25, -25]}
        intensity={0.3}
        color="#c8d8f0"
        distance={100}
        decay={2}
      />
      
      {/* 底部补光 - 减少阴影过黑 */}
      <pointLight
        position={[0, -10, 0]}
        intensity={0.15}
        color="#f0e8e0"
        distance={80}
        decay={2}
      />
    </>
  );
}

// 程序化石材纹理生成
function createStoneTexture(baseColor: string, variation: number = 0.15): THREE.MeshStandardMaterial {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  
  // 基础颜色
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);
  
  // 添加石材纹理噪点
  const imageData = ctx.getImageData(0, 0, 512, 512);
  const data = imageData.data;
  const random = seededRandom(baseColor.length * 97 + variation * 1000);
  
  for (let i = 0; i < data.length; i += 4) {
    const noise = (random() - 0.5) * variation * 255;
    data[i] = Math.max(0, Math.min(255, data[i] + noise));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
  }
  
  // 添加石裂纹效果
  ctx.putImageData(imageData, 0, 0);
  ctx.strokeStyle = 'rgba(60, 50, 40, 0.3)';
  ctx.lineWidth = 1;
  
  for (let i = 0; i < 20; i++) {
    ctx.beginPath();
    const startX = random() * 512;
    const startY = random() * 512;
    ctx.moveTo(startX, startY);
    
    let x = startX;
    let y = startY;
    for (let j = 0; j < 5; j++) {
      x += (random() - 0.5) * 50;
      y += (random() - 0.5) * 50;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2, 2);
  
  return new THREE.MeshStandardMaterial({
    map: texture,
    roughness: 0.72,
    metalness: 0.10,
    bumpScale: 0.025,
    bumpMap: texture,
  });
}

// 石材颜色配置
const STONE_COLORS = {
  // 青石 - 赵州桥主要石材
  qingshi: {
    main: '#9a9488',
    dark: '#7a756a',
    light: '#b8b4a8',
    accent: '#8a857a',
  },
  // 花岗岩 - 基础石材
  huagangyan: {
    main: '#a8a092',
    dark: '#787268',
    light: '#c8c0b2',
    accent: '#989082',
  },
  // 汉白玉 - 栏杆装饰
  hanbaiyu: {
    main: '#f0ece8',
    dark: '#d0ccc8',
    light: '#fefcf9',
    accent: '#e0dcd8',
  },
  // 砂岩 - 历史沧桑感
  shayan: {
    main: '#a08060',
    dark: '#706048',
    light: '#c0a080',
    accent: '#907858',
  },
};

// 单个石块组件 - 带风化效果
function StoneBlock({ 
  position, 
  size, 
  color,
  weathering = 0.5,
  rotation = [0, 0, 0],
}: { 
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  weathering?: number;
  rotation?: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const seed = hashUnit(position[0], position[1], position[2], size[0]);
  
  // 创建带纹理的材质
  const material = useMemo(() => {
    const tone = 0.94 + seed * 0.12;
    const tintedColor = new THREE.Color(color).multiplyScalar(tone);
    const mat = new THREE.MeshStandardMaterial({
      color: tintedColor,
      roughness: Math.min(0.92, 0.78 + weathering * 0.12),
      metalness: 0.015,
      flatShading: false,
    });
    return mat;
  }, [color, seed, weathering]);
  
  // 风化变形
  const geometry = useMemo(() => {
    const geo = new THREE.BoxGeometry(size[0], size[1], size[2], 2, 2, 2);
    const positions = geo.attributes.position;
    
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const z = positions.getZ(i);
      
      // 边缘风化磨损
      const edgeFactor = Math.abs(x) / (size[0] / 2);
      const weatherAmount = edgeFactor * weathering * 0.05;
      
      positions.setX(i, x + (hashUnit(seed, i, 1) - 0.5) * weatherAmount);
      positions.setY(i, y + (hashUnit(seed, i, 2) - 0.5) * weatherAmount * 0.5);
      positions.setZ(i, z + (hashUnit(seed, i, 3) - 0.5) * weatherAmount);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, [seed, size, weathering]);

  return (
    <mesh
      ref={meshRef}
      position={position}
      rotation={rotation}
      geometry={geometry}
      material={material}
      castShadow
      receiveShadow
    />
  );
}

// 拱圈石块组 - 模拟真实砌筑方式
function ArchRing({
  center,
  radiusX,
  radiusY,
  thickness,
  width,
  startAngle,
  endAngle,
  stoneCount,
  color,
  weathering = 0.6,
}: {
  center: [number, number, number];
  radiusX: number;
  radiusY: number;
  thickness: number;
  width: number;
  startAngle: number;
  endAngle: number;
  stoneCount: number;
  color: string;
  weathering?: number;
}) {
  const stones = useMemo(() => {
    const result: React.ReactNode[] = [];
    const angleRange = endAngle - startAngle;
    const angleStep = angleRange / stoneCount;
    
    for (let i = 0; i < stoneCount; i++) {
      const angle = startAngle + angleStep * (i + 0.5);
      const x = center[0] + Math.cos(angle) * radiusX;
      const y = center[1] + Math.sin(angle) * radiusY;
      
      // 石块尺寸根据位置调整
      const arcLength = (angleStep * radiusX);
      const stoneWidth = arcLength * 0.95;
      const stoneHeight = thickness * 0.9;
      const stoneDepth = width;
      
      result.push(
        <StoneBlock
          key={`arch-stone-${i}`}
          position={[x, y, center[2]]}
          size={[stoneWidth, stoneHeight, stoneDepth]}
          color={color}
          weathering={weathering * (0.8 + hashUnit(center[0], center[1], center[2], i) * 0.4)}
          rotation={[0, 0, angle + Math.PI / 2]}
        />
      );
    }
    
    return result;
  }, [center, radiusX, radiusY, thickness, width, startAngle, endAngle, stoneCount, color, weathering]);

  return <group>{stones}</group>;
}

// 多层拱圈 - 真实拱桥结构
function MultiLayerArch({
  center,
  radiusX,
  radiusY,
  width,
  layers = 3,
  startAngle = Math.PI,
  endAngle = 2 * Math.PI,
  baseColor,
}: {
  center: [number, number, number];
  radiusX: number;
  radiusY: number;
  width: number;
  layers?: number;
  startAngle?: number;
  endAngle?: number;
  baseColor: string;
}) {
  const arches = useMemo(() => {
    const result: React.ReactNode[] = [];
    const layerThickness = width / layers;
    
    for (let layer = 0; layer < layers; layer++) {
      const layerOffset = (layer - (layers - 1) / 2) * layerThickness;
      const layerRadiusX = radiusX + layer * 0.05;
      const layerRadiusY = radiusY + layer * 0.03;
      
      // 每层颜色略有差异，模拟不同石料
      const colorVariation = layer * 0.05;
      const color = new THREE.Color(baseColor);
      color.offsetHSL(0, 0, colorVariation - 0.025);
      
      result.push(
        <ArchRing
          key={`layer-${layer}`}
          center={[center[0], center[1], center[2] + layerOffset]}
          radiusX={layerRadiusX}
          radiusY={layerRadiusY}
          thickness={width / layers * 0.85}
          width={layerThickness * 0.9}
          startAngle={startAngle}
          endAngle={endAngle}
          stoneCount={28}
          color={`#${color.getHexString()}`}
          weathering={0.5 + layer * 0.1}
        />
      );
    }
    
    return result;
  }, [center, radiusX, radiusY, width, layers, startAngle, endAngle, baseColor]);

  return <group>{arches}</group>;
}

// 拱顶石（龙口石）- 装饰性构件
function Keystone({
  position,
  size,
  hasDecoration = true,
}: {
  position: [number, number, number];
  size: [number, number, number];
  hasDecoration?: boolean;
}) {
  return (
    <group position={position}>
      {/* 主体石块 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={size} />
        <meshStandardMaterial 
          color={STONE_COLORS.hanbaiyu.main}
          roughness={0.6}
          metalness={0.1}
        />
      </mesh>
      
      {/* 装饰纹样 */}
      {hasDecoration && (
        <mesh position={[0, size[1] / 2 + 0.02, 0]}>
          <boxGeometry args={[size[0] * 0.7, 0.04, size[2] * 0.5]} />
          <meshStandardMaterial 
            color={STONE_COLORS.qingshi.dark}
            roughness={0.5}
            metalness={0.2}
          />
        </mesh>
      )}
    </group>
  );
}

// 桥墩 - 带分水尖
function BridgePier({
  position,
  width,
  height,
  depth,
  hasCutwater = true,
  cutwaterDirection = 1,
}: {
  position: [number, number, number];
  width: number;
  height: number;
  depth: number;
  hasCutwater?: boolean;
  cutwaterDirection?: number;
}) {
  return (
    <group position={position}>
      {/* 桥墩主体 */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, depth]} />
        <meshStandardMaterial 
          color={STONE_COLORS.huagangyan.main}
          roughness={0.9}
          metalness={0.05}
        />
      </mesh>
      
      {/* 基座 */}
      <mesh position={[0, -height / 2 - 0.15, 0]} receiveShadow>
        <boxGeometry args={[width * 1.2, 0.3, depth * 1.15]} />
        <meshStandardMaterial 
          color={STONE_COLORS.huagangyan.dark}
          roughness={0.95}
          metalness={0}
        />
      </mesh>
      
      {/* 分水尖（船头形） */}
      {hasCutwater && (
        <group position={[cutwaterDirection * (width / 2 + width * 0.3), 0.1, 0]} rotation={[0, 0, 0]}>
          {/* 分水尖主体 */}
          <mesh position={[0, 0, 0]} castShadow receiveShadow>
            <coneGeometry args={[depth * 0.4, width * 0.6, 4]} />
            <meshStandardMaterial 
              color={STONE_COLORS.huagangyan.dark}
              roughness={0.85}
              metalness={0.05}
            />
          </mesh>
          {/* 分水尖底座 */}
          <mesh position={[0, -height / 2 - 0.1, 0]} receiveShadow>
            <boxGeometry args={[width * 0.3, 0.2, depth * 0.8]} />
            <meshStandardMaterial 
              color={STONE_COLORS.huagangyan.dark}
              roughness={0.9}
              metalness={0}
            />
          </mesh>
        </group>
      )}
      
      {/* 苔藓效果 - 水位线附近 */}
      <mesh position={[0, -height * 0.3, depth / 2 + 0.01]}>
        <planeGeometry args={[width * 0.8, height * 0.3]} />
        <meshStandardMaterial 
          color="#4a5a3a"
          roughness={1}
          metalness={0}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  );
}

// 栏杆柱 - 带装饰柱头
function RailingPost({
  position,
  height,
  hasLion = false,
}: {
  position: [number, number, number];
  height: number;
  hasLion?: boolean;
}) {
  return (
    <group position={position}>
      {/* 柱身 */}
      <mesh position={[0, height / 2, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.15, height, 8]} />
        <meshStandardMaterial 
          color={STONE_COLORS.hanbaiyu.main}
          roughness={0.5}
          metalness={0.15}
        />
      </mesh>
      
      {/* 柱头 */}
      <mesh position={[0, height + 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.14, 0.16, 8]} />
        <meshStandardMaterial 
          color={STONE_COLORS.hanbaiyu.light}
          roughness={0.4}
          metalness={0.2}
        />
      </mesh>
      
      {/* 石狮子（简化） */}
      {hasLion && (
        <group position={[0, height + 0.35, 0]}>
          {/* 身体 */}
          <mesh castShadow>
            <sphereGeometry args={[0.18, 12, 12]} />
            <meshStandardMaterial 
              color={STONE_COLORS.hanbaiyu.main}
              roughness={0.45}
              metalness={0.2}
            />
          </mesh>
          {/* 头部 */}
          <mesh position={[0, 0.15, 0.08]} castShadow>
            <sphereGeometry args={[0.12, 12, 12]} />
            <meshStandardMaterial 
              color={STONE_COLORS.hanbaiyu.main}
              roughness={0.4}
              metalness={0.2}
            />
          </mesh>
          {/* 底座 */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.2, 0.22, 0.1, 8]} />
            <meshStandardMaterial 
              color={STONE_COLORS.hanbaiyu.dark}
              roughness={0.5}
              metalness={0.15}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

// 栏杆横梁
function RailingBeam({
  start,
  end,
  height,
}: {
  start: [number, number, number];
  end: [number, number, number];
  height: number;
}) {
  const length = Math.sqrt(
    Math.pow(end[0] - start[0], 2) + 
    Math.pow(end[2] - start[2], 2)
  );
  const angle = Math.atan2(end[0] - start[0], end[2] - start[2]);
  
  const centerX = (start[0] + end[0]) / 2;
  const centerZ = (start[2] + end[2]) / 2;
  
  return (
    <mesh 
      position={[centerX, height, centerZ]} 
      rotation={[0, angle, 0]}
      castShadow
    >
      <boxGeometry args={[0.1, 0.12, length]} />
      <meshStandardMaterial 
        color={STONE_COLORS.hanbaiyu.main}
        roughness={0.5}
        metalness={0.15}
      />
    </mesh>
  );
}

// 桥面石板 - 使用完整平面 + 纹理模拟石板效果
function BridgeDeck({
  position,
  length,
  width,
  stoneRows = 8,
}: {
  position: [number, number, number];
  length: number;
  width: number;
  stoneRows?: number;
}) {
  // 创建石板纹理
  const stoneTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    
    // 基础颜色 - 木板棕色
    ctx.fillStyle = '#b8956a';
    ctx.fillRect(0, 0, 512, 512);
    
    // 绘制石板网格 - 更明显的缝隙
    const cols = 6;
    const rows = stoneRows;
    const cellWidth = 512 / cols;
    const cellHeight = 512 / rows;
    
    // 石板之间的深色缝隙
    ctx.strokeStyle = '#8a7050';
    ctx.lineWidth = 3;
    
    for (let row = 0; row <= rows; row++) {
      ctx.beginPath();
      ctx.moveTo(0, row * cellHeight);
      ctx.lineTo(512, row * cellHeight);
      ctx.stroke();
    }
    
    for (let col = 0; col <= cols; col++) {
      ctx.beginPath();
      ctx.moveTo(col * cellWidth, 0);
      ctx.lineTo(col * cellWidth, 512);
      ctx.stroke();
    }
    
    // 添加随机颜色变化，模拟不同石板
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const brightness = 0.85 + hashUnit(row, col, 31) * 0.3;
        const r = Math.floor(184 * brightness);
        const g = Math.floor(149 * brightness);
        const b = Math.floor(106 * brightness);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.4)`;
        ctx.fillRect(col * cellWidth + 2, row * cellHeight + 2, cellWidth - 4, cellHeight - 4);
      }
    }
    
    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(3, 3);
    
    return texture;
  }, [stoneRows]);

  return (
    <group position={position}>
      {/* 完整的桥面平面 */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[length * 0.99, 0.15, width * 0.99]} />
        <meshStandardMaterial 
          map={stoneTexture}
          roughness={0.75}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

// 水面效果组件 - 增强版
function WaterSurface({ bridge }: { bridge: BridgeInfo }) {
  const waterRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  useFrame(({ clock }) => {
    if (waterRef.current) {
      const t = clock.getElapsedTime();
      // 更自然的水面波动
      waterRef.current.position.y = -0.8 + Math.sin(t * 0.4) * 0.03;
    }
  });

  // 为拱桥显示水面
  if (bridge.structure.type === 'arch') {
    return (
      <group>
        {/* 主水面 */}
        <mesh 
          ref={waterRef}
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[0, -0.8, 0]}
        >
          <planeGeometry args={[200, 100, 50, 50]} />
          <meshStandardMaterial 
            ref={materialRef}
            color="#2d4a5e"
            roughness={0.1}
            metalness={0.4}
            transparent
            opacity={0.75}
            side={THREE.DoubleSide}
          />
        </mesh>
        
        {/* 倒影区域 - 桥下方 */}
        <mesh 
          rotation={[-Math.PI / 2, 0, 0]} 
          position={[0, -0.85, 0]}
        >
          <planeGeometry args={[60, 30]} />
          <meshStandardMaterial 
            color="#1a3040"
            roughness={0.2}
            metalness={0.3}
            transparent
            opacity={0.5}
          />
        </mesh>
      </group>
    );
  }
  
  return null;
}

// 地面组件 - 增强版
function EnhancedGround() {
  return (
    <group>
      {/* 主地面 */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -1.2, 0]}
        receiveShadow
      >
        <planeGeometry args={[300, 300]} />
        <meshStandardMaterial 
          color="#c8c0b8"
          roughness={0.88}
          metalness={0.05}
          transparent
          opacity={0.7}
        />
      </mesh>
      
      {/* 河岸 */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.9, 55]}
        receiveShadow
      >
        <planeGeometry args={[200, 20]} />
        <meshStandardMaterial 
          color="#a8a090"
          roughness={0.85}
          metalness={0.05}
        />
      </mesh>
      
      {/* 远景山丘 */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -1.1, -60]}
        receiveShadow
      >
        <planeGeometry args={[150, 30]} />
        <meshStandardMaterial 
          color="#b8b8a8"
          roughness={0.9}
          metalness={0.03}
        />
      </mesh>
      
      {/* 远岸 */}
      <mesh 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, -0.9, -55]}
        receiveShadow
      >
        <planeGeometry args={[200, 20]} />
        <meshStandardMaterial 
          color="#a0a098"
          roughness={0.87}
          metalness={0.04}
        />
      </mesh>
    </group>
  );
}

// ===== 桥梁模型生成 =====

// 赵州桥 - 重新建模（优化结构，消除穿模）
export function ZhaozhouBridge({ scale = 0.45 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // 桥梁参数
  const spanLength = 37.02 * scale;
  const height = 7.23 * scale;
  const bridgeWidth = 9.6 * scale;
  
  // 主拱参数（圆弧拱，矢跨比约 1:5）
  const archRadiusX = spanLength * 0.55;
  const archRadiusY = height * 0.55;
  const archCenter: [number, number, number] = [0, height * 0.25, 0];
  const archTop = archCenter[1] + archRadiusY; // 拱圈顶部高度
  
  // 桥面高度（在拱圈顶部之上）
  const deckHeight = archTop + height * 0.12;
  // 桥面宽度（覆盖整个拱圈和基础）
  const deckWidth = bridgeWidth * 1.3;
  // 桥面长度（从一端到另一端）
  const deckLength = spanLength * 1.35;
  
  // 微妙的呼吸动画
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.2) * 0.015;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 主拱 - 28道并列拱圈 */}
      <HoverablePart name="主拱圈">
        <MultiLayerArch
          center={archCenter}
          radiusX={archRadiusX}
          radiusY={archRadiusY}
          width={bridgeWidth}
          layers={7}
          startAngle={Math.PI * 0.05}
          endAngle={Math.PI * 0.95}
          baseColor={STONE_COLORS.qingshi.main}
        />
      </HoverablePart>
      
      {/* 拱顶石（龙口石）- 位于拱圈顶部 */}
      <HoverablePart name="拱顶石">
        <Keystone
          position={[0, archTop, 0]}
          size={[spanLength * 0.06, height * 0.1, bridgeWidth * 0.4]}
          hasDecoration={true}
        />
      </HoverablePart>
      
      {/* 敞肩拱（四个小拱） */}
      <HoverablePart name="敞肩拱">
        <>
          {[
            { x: -spanLength * 0.30, z: 0, rx: height * 0.18, ry: height * 0.22 },
            { x: spanLength * 0.30, z: 0, rx: height * 0.18, ry: height * 0.22 },
          ].map((smallArch, i) => {
            const smallArchCenterY = archCenter[1] + archRadiusY * 0.45;
            return (
              <MultiLayerArch
                key={`small-arch-${i}`}
                center={[smallArch.x, smallArchCenterY, 0]}
                radiusX={smallArch.rx}
                radiusY={smallArch.ry}
                width={bridgeWidth * 0.85}
                layers={3}
                startAngle={Math.PI * 0.1}
                endAngle={Math.PI * 0.9}
                baseColor={STONE_COLORS.qingshi.accent}
              />
            );
          })}
          
          {/* 小敞肩拱 - 左右各一 */}
          {[
            { x: -spanLength * 0.17, z: 0, rx: height * 0.10, ry: height * 0.13 },
            { x: spanLength * 0.17, z: 0, rx: height * 0.10, ry: height * 0.13 },
          ].map((smallArch, i) => {
            const smallArchCenterY = archCenter[1] + archRadiusY * 0.65;
            return (
              <MultiLayerArch
                key={`tiny-arch-${i}`}
                center={[smallArch.x, smallArchCenterY, 0]}
                radiusX={smallArch.rx}
                radiusY={smallArch.ry}
                width={bridgeWidth * 0.75}
                layers={2}
                startAngle={Math.PI * 0.1}
                endAngle={Math.PI * 0.9}
                baseColor={STONE_COLORS.qingshi.light}
              />
            );
          })}
        </>
      </HoverablePart>
      
      {/* 拱脚基础 */}
      <HoverablePart name="拱脚基础">
        <group>
          {[-1, 1].map((side) => (
            <group key={`foundation-${side}`}>
              <mesh 
                position={[side * spanLength * 0.48, height * 0.12, 0]} 
                castShadow 
                receiveShadow
              >
                <boxGeometry args={[spanLength * 0.14, height * 0.25, deckWidth]} />
                <meshStandardMaterial 
                  color={STONE_COLORS.huagangyan.main}
                  roughness={0.9}
                  metalness={0.03}
                />
              </mesh>
              
              <mesh 
                position={[side * spanLength * 0.48, -0.05, 0]} 
                receiveShadow
              >
                <boxGeometry args={[spanLength * 0.18, 0.15, deckWidth]} />
                <meshStandardMaterial 
                  color={STONE_COLORS.huagangyan.dark}
                  roughness={0.95}
                  metalness={0}
                />
              </mesh>
            </group>
          ))}
        </group>
      </HoverablePart>
      
      {/* 桥面 */}
      <HoverablePart name="桥面">
        <group>
          <mesh position={[0, deckHeight, 0]} castShadow receiveShadow>
            <boxGeometry args={[deckLength, height * 0.08, deckWidth]} />
            <meshStandardMaterial 
              color="#b8956a"
              roughness={0.85}
              metalness={0.02}
            />
          </mesh>
          
          <DeckTexture 
            position={[0, deckHeight + height * 0.045, 0]} 
            length={deckLength} 
            width={deckWidth}
          />
        </group>
      </HoverablePart>
      
      {/* 栏杆 */}
      <HoverablePart name="栏杆">
        <group>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = (i - 8 + 0.5) * (deckLength * 0.92) / 16;
            const postHeight = height * 0.14;
            const postY = deckHeight + height * 0.08 + postHeight / 2;
            
            return (
              <React.Fragment key={`railing-${i}`}>
                <mesh position={[x, postY, -deckWidth / 2 + 0.25]} castShadow>
                  <boxGeometry args={[0.08, postHeight, 0.08]} />
                  <meshStandardMaterial color="#8a7a6a" roughness={0.8} />
                </mesh>
                <mesh position={[x, postY, deckWidth / 2 - 0.25]} castShadow>
                  <boxGeometry args={[0.08, postHeight, 0.08]} />
                  <meshStandardMaterial color="#8a7a6a" roughness={0.8} />
                </mesh>
              </React.Fragment>
            );
          })}
          
          <mesh position={[0, deckHeight + height * 0.16, -deckWidth / 2 + 0.25]} castShadow>
            <boxGeometry args={[deckLength * 0.92, 0.06, 0.06]} />
            <meshStandardMaterial color="#8a7a6a" roughness={0.8} />
          </mesh>
          <mesh position={[0, deckHeight + height * 0.16, deckWidth / 2 - 0.25]} castShadow>
            <boxGeometry args={[deckLength * 0.92, 0.06, 0.06]} />
            <meshStandardMaterial color="#8a7a6a" roughness={0.8} />
          </mesh>
        </group>
      </HoverablePart>
    </group>
  );
}

// 石板纹理组件
function DeckTexture({ position, length, width }: { position: [number, number, number]; length: number; width: number }) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;
    
    // 背景色 - 木板色
    ctx.fillStyle = '#b8956a';
    ctx.fillRect(0, 0, 512, 512);
    
    // 绘制石板网格
    const cols = 12;
    const rows = 12;
    const cellW = 512 / cols;
    const cellH = 512 / rows;
    const gap = 1.5;
    
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const x = c * cellW;
        const y = r * cellH;
        // 石板底色（轻微随机变化）
        const variation = 0.92 + hashUnit(r, c, 47) * 0.16;
        const r2 = Math.round(184 * variation);
        const g2 = Math.round(149 * variation);
        const b2 = Math.round(106 * variation);
        ctx.fillStyle = `rgb(${r2},${g2},${b2})`;
        ctx.fillRect(x + gap, y + gap, cellW - gap * 2, cellH - gap * 2);
      }
    }
    
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(4, 4);
    tex.anisotropy = 4;
    return tex;
  }, []);

  return (
    <mesh position={position} receiveShadow>
      <boxGeometry args={[length * 0.98, 0.01, width * 0.98]} />
      <meshStandardMaterial 
        map={texture}
        roughness={0.9}
        metalness={0}
      />
    </mesh>
  );
}

// 卢沟桥 - 精细化模型
function LugouBridge({ scale = 0.28 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // 桥梁参数
  const totalLength = 266.5 * scale;
  const height = 10 * scale;
  const width = 7.5 * scale;
  const numArches = 11;
  const archSpan = totalLength / numArches;
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.15) * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 十一孔联拱 */}
      <HoverablePart name="联拱">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - 5) * archSpan;
            const archRadiusX = archSpan / 2;
            const archRadiusY = height * 0.4;
            const archCenter: [number, number, number] = [centerX, height * 0.35, 0];
            
            return (
              <React.Fragment key={`arch-group-${i}`}>
                <MultiLayerArch
                  center={archCenter}
                  radiusX={archRadiusX}
                  radiusY={archRadiusY}
                  width={width}
                  layers={5}
                  startAngle={Math.PI}
                  endAngle={2 * Math.PI}
                  baseColor={STONE_COLORS.qingshi.main}
                />
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 拱顶石 */}
      <HoverablePart name="拱顶石">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - 5) * archSpan;
            return (
              <Keystone
                key={`keystone-${i}`}
                position={[centerX, height * 0.72, 0]}
                size={[archSpan * 0.05, height * 0.06, width * 1.01]}
                hasDecoration={false}
              />
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 桥墩 */}
      <HoverablePart name="桥墩">
        <group>
          {Array.from({ length: numArches - 1 }).map((_, i) => {
            const pierX = (i - 5) * archSpan + archSpan / 2;
            
            return (
              <BridgePier
                key={`pier-${i}`}
                position={[pierX, height * 0.2, 0]}
                width={archSpan * 0.3}
                height={height * 0.4}
                depth={width * 1.3}
                hasCutwater={true}
                cutwaterDirection={-1}
              />
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.78, 0]}
          length={totalLength * 1.02}
          width={width * 0.95}
          stoneRows={16}
        />
      </HoverablePart>
      
      {/* 栏杆与石狮子 */}
      <HoverablePart name="望柱石狮">
        <group>
          {Array.from({ length: 20 }).map((_, i) => {
            const x = (i - 10 + 0.5) * (totalLength * 0.98) / 20;
            const hasLion = hashUnit(i, 19, 3) > 0.3;
            
            return (
              <React.Fragment key={`lugou-railing-${i}`}>
                <RailingPost
                  position={[x, height * 0.85, -width / 2 - 0.15]}
                  height={height * 0.1}
                  hasLion={hasLion}
                />
                <RailingPost
                  position={[x, height * 0.85, width / 2 + 0.15]}
                  height={height * 0.1}
                  hasLion={hasLion}
                />
              </React.Fragment>
            );
          })}
          
          <RailingBeam
            start={[-totalLength * 0.48, height * 0.92, -width / 2 - 0.15]}
            end={[totalLength * 0.48, height * 0.92, -width / 2 - 0.15]}
            height={height * 0.92}
          />
          <RailingBeam
            start={[-totalLength * 0.48, height * 0.92, width / 2 + 0.15]}
            end={[totalLength * 0.48, height * 0.92, width / 2 + 0.15]}
            height={height * 0.92}
          />
        </group>
      </HoverablePart>
    </group>
  );
}

// 洛阳桥 - 梁式石桥
function LuoyangBridge({ scale = 0.25 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const length = 731 * scale;
  const height = 7 * scale;
  const width = 5 * scale;
  const numPiers = 44;
  const pierSpacing = length / numPiers;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.18) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 筏型基础 */}
      <HoverablePart name="筏型基础">
        <mesh position={[0, -height * 0.15, 0]} receiveShadow>
          <boxGeometry args={[length * 1.1, height * 0.2, width * 3]} />
          <meshStandardMaterial 
            color="#3a4a3a"
            roughness={0.95}
            metalness={0}
            transparent
            opacity={0.6}
          />
        </mesh>
      </HoverablePart>
      
      {/* 桥墩 - 养殖牡蛎固基 */}
      <HoverablePart name="牡蛎固基桥墩">
        <group>
          {Array.from({ length: numPiers - 1 }).map((_, i) => {
            const x = (i - (numPiers - 2) / 2) * pierSpacing;
            
            return (
              <BridgePier
                key={`luoyang-pier-${i}`}
                position={[x, height * 0.25, 0]}
                width={pierSpacing * 0.25}
                height={height * 0.5}
                depth={width * 1.8}
                hasCutwater={false}
              />
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 石梁桥面 */}
      <HoverablePart name="石梁桥面">
        <BridgeDeck
          position={[0, height * 0.65, 0]}
          length={length * 0.98}
          width={width}
          stoneRows={20}
        />
      </HoverablePart>
      
      {/* 栏杆 */}
      <HoverablePart name="栏杆">
        <group>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = (i - 8 + 0.5) * (length * 0.95) / 16;
            
            return (
              <React.Fragment key={`luoyang-rail-${i}`}>
                <RailingPost
                  position={[x, height * 0.72, -width / 2 - 0.1]}
                  height={height * 0.08}
                  hasLion={false}
                />
                <RailingPost
                  position={[x, height * 0.72, width / 2 + 0.1]}
                  height={height * 0.08}
                  hasLion={false}
                />
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
    </group>
  );
}

// 安平桥 - 长梁式石桥
function AnpingBridge({ scale = 0.2 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const length = 2070 * scale;
  const height = 5.5 * scale;
  const width = 3.8 * scale;
  const spanCount = 50; // 简化为50个桥墩显示
  const pierSpacing = length / spanCount;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.18) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 海水基础 */}
      <HoverablePart name="海水基础">
        <mesh position={[0, -height * 0.2, 0]} receiveShadow>
          <boxGeometry args={[length * 1.15, height * 0.35, width * 3.5]} />
          <meshStandardMaterial 
            color="#2a4a5e"
            roughness={0.95}
            metalness={0}
            transparent
            opacity={0.6}
          />
        </mesh>
      </HoverablePart>

      {/* 桥墩 */}
      <HoverablePart name="桥墩">
        <group>
          {Array.from({ length: spanCount - 1 }).map((_, i) => {
            const x = (i - (spanCount - 2) / 2) * pierSpacing + pierSpacing / 2;
            
            return (
              <BridgePier
                key={`anping-pier-${i}`}
                position={[x, height * 0.25, 0]}
                width={pierSpacing * 0.35}
                height={height * 0.5}
                depth={width * 2}
                hasCutwater={true}
                cutwaterDirection={-1}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 石梁 */}
      <HoverablePart name="石梁">
        <group>
          {Array.from({ length: spanCount }).map((_, i) => {
            const x = (i - spanCount / 2 + 0.5) * pierSpacing;
            
            return (
              <mesh 
                position={[x, height * 0.75, 0]} 
                key={`anping-beam-${i}`}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[pierSpacing * 0.9, height * 0.08, width]} />
                <meshStandardMaterial 
                  color={STONE_COLORS.shayan.main}
                  roughness={0.8}
                  metalness={0.05}
                />
              </mesh>
            );
          })}
        </group>
      </HoverablePart>

      {/* 亭台（5座，均匀分布） */}
      <HoverablePart name="憩亭">
        <group>
          {[0, 0.25, 0.5, 0.75, 1].map((pos, i) => {
            const x = (pos - 0.5) * length * 0.9;
            
            return (
              <group key={`pavilion-${i}`} position={[x, height * 0.82, 0]}>
                {[[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([zx, zy], colIndex) => (
                  <mesh key={`pillar-${colIndex}`} position={[zx * width * 0.7, height * 0.25, zy * width * 0.7]} castShadow>
                    <cylinderGeometry args={[0.12, 0.14, height * 0.5, 8]} />
                    <meshStandardMaterial 
                      color="#8b4513"
                      roughness={0.7}
                      metalness={0.1}
                    />
                  </mesh>
                ))}
                <mesh position={[0, height * 0.52, 0]} castShadow>
                  <coneGeometry args={[width * 1.3, height * 0.3, 4]} />
                  <meshStandardMaterial 
                    color="#2f4f2f"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      </HoverablePart>

      {/* 栏杆 */}
      <HoverablePart name="栏杆">
        <group>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = (i - 6 + 0.5) * (length * 0.9) / 12;
            
            return (
              <React.Fragment key={`rail-${i}`}>
                <mesh position={[x, height * 0.82, -width / 2 - 0.15]} castShadow>
                  <cylinderGeometry args={[0.08, 0.1, height * 0.14, 6]} />
                  <meshStandardMaterial color={STONE_COLORS.qingshi.light} roughness={0.6} metalness={0.15} />
                </mesh>
                <mesh position={[x, height * 0.82, width / 2 + 0.15]} castShadow>
                  <cylinderGeometry args={[0.08, 0.1, height * 0.14, 6]} />
                  <meshStandardMaterial color={STONE_COLORS.qingshi.light} roughness={0.6} metalness={0.15} />
                </mesh>
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
    </group>
  );
}

// 广济桥 - 启闭式组合桥
function GuangjiBridge({ scale = 0.18 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const totalLength = 518 * scale;
  const height = 12 * scale;
  const width = 11 * scale;
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.2) * 0.01;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 东段拱桥 */}
      <HoverablePart name="东段拱桥">
        <group position={[-totalLength * 0.35, 0, 0]}>
          <mesh position={[0, height * 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[totalLength * 0.4, height * 0.5, width * 1.2]} />
            <meshStandardMaterial color={STONE_COLORS.huagangyan.dark} roughness={0.9} metalness={0.05} />
          </mesh>
          <mesh position={[0, height * 0.6, 0]} castShadow receiveShadow>
            <boxGeometry args={[totalLength * 0.38, height * 0.15, width]} />
            <meshStandardMaterial color={STONE_COLORS.qingshi.main} roughness={0.7} metalness={0.1} />
          </mesh>
        </group>
      </HoverablePart>

      {/* 西段梁桥 */}
      <HoverablePart name="西段梁桥">
        <group position={[totalLength * 0.3, 0, 0]}>
          <mesh position={[0, height * 0.15, 0]} castShadow receiveShadow>
            <boxGeometry args={[totalLength * 0.3, height * 0.3, width * 1.2]} />
            <meshStandardMaterial color={STONE_COLORS.huagangyan.dark} roughness={0.9} metalness={0.05} />
          </mesh>
          <mesh position={[0, height * 0.35, 0]} castShadow receiveShadow>
            <boxGeometry args={[totalLength * 0.28, height * 0.1, width]} />
            <meshStandardMaterial color={STONE_COLORS.qingshi.main} roughness={0.7} metalness={0.1} />
          </mesh>
        </group>
      </HoverablePart>

      {/* 中间浮桥 */}
      <HoverablePart name="浮桥">
        <group position={[0, 0, 0]}>
          {/* 浮桥船 */}
          {Array.from({ length: 6 }).map((_, i) => {
            const x = (i - 2.5) * width * 1.2;
            return (
              <mesh key={`boat-${i}`} position={[x, height * 0.15, 0]} castShadow>
                <boxGeometry args={[width * 0.8, height * 0.2, width * 0.9]} />
                <meshStandardMaterial 
                  color="#8b4513"
                  roughness={0.7}
                  metalness={0.1}
                />
              </mesh>
            );
          })}
          
          {/* 浮桥桥面 */}
          <mesh position={[0, height * 0.27, 0]} castShadow receiveShadow>
            <boxGeometry args={[width * 7, height * 0.04, width]} />
            <meshStandardMaterial color="#a0522d" roughness={0.8} metalness={0.1} />
          </mesh>
        </group>
      </HoverablePart>

      {/* 桥上亭台 */}
      <HoverablePart name="亭台">
        <group>
          {[
            { x: -totalLength * 0.45, z: width * 0.6 },
            { x: totalLength * 0.4, z: -width * 0.6 },
          ].map((pos, i) => (
            <group key={`pavilion-${i}`} position={[pos.x, height * 0.7, pos.z]}>
              <mesh position={[0, height * 0.15, 0]} castShadow>
                <boxGeometry args={[width * 0.8, height * 0.3, width * 0.6]} />
                <meshStandardMaterial color="#8b4513" roughness={0.7} metalness={0.1} />
              </mesh>
              <mesh position={[0, height * 0.3, 0]} castShadow>
                <coneGeometry args={[width * 0.5, height * 0.15, 4]} />
                <meshStandardMaterial color="#2f4f2f" roughness={0.6} metalness={0.1} />
              </mesh>
            </group>
          ))}
        </group>
      </HoverablePart>
    </group>
  );
}

// 十七孔桥 - 园林桥
function SeventeenArchBridge({ scale = 0.25 }: { scale?: number }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const length = 150 * scale;
  const height = 10 * scale;
  const width = 8 * scale;
  const numArches = 9; // 简化显示

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.25) * 0.006;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 多孔拱桥 */}
      <HoverablePart name="拱圈">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const archRadiusY = height * 0.5;
            const archCenter: [number, number, number] = [centerX, height * 0.4, 0];
            
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const sizeFactor = 1 - distanceFromCenter * 0.15;
            
            return (
              <React.Fragment key={`arch-${i}`}>
                <MultiLayerArch
                  center={archCenter}
                  radiusX={archRadiusX * sizeFactor}
                  radiusY={archRadiusY * sizeFactor}
                  width={width}
                  layers={4}
                  startAngle={Math.PI}
                  endAngle={2 * Math.PI}
                  baseColor={STONE_COLORS.hanbaiyu.main}
                />
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 拱顶石 */}
      <HoverablePart name="拱顶石">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const sizeFactor = 1 - distanceFromCenter * 0.15;
            
            return (
              <Keystone
                key={`keystone-${i}`}
                position={[centerX, height * 0.90, 0]}
                size={[archRadiusX * 0.08 * sizeFactor, height * 0.08, width * 0.3]}
                hasDecoration={false}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥墩 */}
      <HoverablePart name="桥墩">
        <group>
          {Array.from({ length: numArches - 1 }).map((_, i) => {
            const pierX = (i - (numArches - 2) / 2) * (length / numArches) + (length / numArches) / 2;
            
            return (
              <BridgePier
                key={`pier-${i}`}
                position={[pierX, height * 0.2, 0]}
                width={(length / numArches) * 0.3}
                height={height * 0.4}
                depth={width * 1.3}
                hasCutwater={false}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.93, 0]}
          length={length * 0.95}
          width={width * 0.9}
          stoneRows={12}
        />
      </HoverablePart>

      {/* 栏杆 */}
      <HoverablePart name="石狮栏杆">
        <group>
          {Array.from({ length: 16 }).map((_, i) => {
            const x = (i - 8 + 0.5) * (length * 0.9) / 16;
            const hasLion = hashUnit(i, 23, 7) > 0.4;
            
            return (
              <React.Fragment key={`rail-${i}`}>
                <RailingPost
                  position={[x, height * 1.0, -width / 2 - 0.15]}
                  height={height * 0.12}
                  hasLion={hasLion}
                />
                <RailingPost
                  position={[x, height * 1.0, width / 2 + 0.15]}
                  height={height * 0.12}
                  hasLion={hasLion}
                />
              </React.Fragment>
            );
          })}

          <RailingBeam
            start={[-length * 0.43, height * 1.06, -width / 2 - 0.15]}
            end={[length * 0.43, height * 1.06, -width / 2 - 0.15]}
            height={height * 1.06}
          />
          <RailingBeam
            start={[-length * 0.43, height * 1.06, width / 2 + 0.15]}
            end={[length * 0.43, height * 1.06, width / 2 + 0.15]}
            height={height * 1.06}
          />
        </group>
      </HoverablePart>
    </group>
  );
}

// 飞虹桥 - 木拱廊桥
function FeihongBridge({ scale = 0.35, showMortiseTenon = false }: { scale?: number; showMortiseTenon?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const length = 82 * scale;
  const height = 9 * scale;
  const width = 6 * scale;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.position.y = Math.sin(t * 0.22) * 0.008;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 石桥台 */}
      <HoverablePart name="石桥台">
        <group>
          {[-1, 1].map((side) => (
            <group key={`abutment-${side}`}>
              <mesh 
                position={[side * (length / 2 + 1), height * 0.15, 0]} 
                castShadow 
                receiveShadow
              >
                <boxGeometry args={[3, height * 0.3, width * 1.5]} />
                <meshStandardMaterial 
                  color={STONE_COLORS.huagangyan.dark}
                  roughness={0.9}
                  metalness={0.05}
                />
              </mesh>
            </group>
          ))}
        </group>
      </HoverablePart>

      {/* 编梁木拱结构 */}
      <HoverablePart name="编梁木拱">
        <group position={[0, height * 0.45, 0]}>
          {[-1, 0, 1].map((layer) => {
            const layerY = layer * height * 0.15;
            const layerWidth = (Math.abs(layer) + 1) * width * 0.8;
            
            return (
              <group key={`layer-${layer}`} position={[0, layerY, 0]}>
                <mesh position={[0, 0, 0]} castShadow>
                  <boxGeometry args={[length * 0.85, height * 0.08, layerWidth]} />
                  <meshStandardMaterial 
                    color="#8b4513"
                    roughness={0.7}
                    metalness={0.1}
                  />
                </mesh>
                
                {Array.from({ length: 8 }).map((_, i) => {
                  const x = (i - 3.5) * (length * 0.85) / 8;
                  const z = layer * width * 0.25;
                  
                  return (
                    <group key={`brace-${i}`}>
                      <mesh 
                        position={[x, height * 0.05, z]} 
                        rotation={[0, 0, 0.3]}
                        castShadow
                      >
                        <boxGeometry args={[length * 0.1, height * 0.08, 0.15]} />
                        <meshStandardMaterial 
                          color="#a0522d"
                          roughness={0.7}
                          metalness={0.1}
                        />
                      </mesh>

                      {showMortiseTenon && (
                        <group position={[x, 0, 0]}>
                          <mesh position={[0, 0, -z * 0.8]} castShadow>
                            <boxGeometry args={[0.15, height * 0.06, 0.2]} />
                            <meshStandardMaterial 
                              color="#cd853f"
                              roughness={0.6}
                              metalness={0.15}
                              emissive="#cd853f"
                              emissiveIntensity={0.2}
                            />
                          </mesh>
                          <mesh position={[0, height * 0.08, -z * 0.7]}>
                            <cylinderGeometry args={[0.08, 0.08, 0.1, 8]} />
                            <meshStandardMaterial 
                              color="#5c3317"
                              roughness={0.8}
                              metalness={0.05}
                            />
                          </mesh>
                        </group>
                      )}
                    </group>
                  );
                })}
              </group>
            );
          })}

          {showMortiseTenon && (
            <>
              <mesh position={[0, 0, width * 0.3]} castShadow>
                <boxGeometry args={[0.2, height * 0.1, 0.25]} />
                <meshStandardMaterial 
                  color="#8b4513"
                  roughness={0.6}
                  metalness={0.15}
                  emissive="#ff6b4a"
                  emissiveIntensity={0.3}
                />
              </mesh>
              <mesh position={[0, 0, -width * 0.3]} castShadow>
                <boxGeometry args={[0.2, height * 0.1, 0.25]} />
                <meshStandardMaterial 
                  color="#8b4513"
                  roughness={0.6}
                  metalness={0.15}
                  emissive="#ff6b4a"
                  emissiveIntensity={0.3}
                />
              </mesh>
            </>
          )}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <mesh position={[0, height * 0.70, 0]} castShadow receiveShadow>
          <boxGeometry args={[length * 0.88, height * 0.08, width * 0.9]} />
          <meshStandardMaterial 
            color="#cd853f"
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
      </HoverablePart>

      {/* 廊屋 */}
      <HoverablePart name="廊屋">
        <group position={[0, height * 0.80, 0]}>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = (i - 5.5) * (length * 0.8) / 12;
            
            return (
              <React.Fragment key={`corridor-pillar-${i}`}>
                <mesh position={[x, height * 0.12, -width / 2 + 0.3]} castShadow>
                  <cylinderGeometry args={[0.1, 0.12, height * 0.25, 8]} />
                  <meshStandardMaterial color="#8b4513" roughness={0.7} metalness={0.1} />
                </mesh>
                <mesh position={[x, height * 0.12, width / 2 - 0.3]} castShadow>
                  <cylinderGeometry args={[0.1, 0.12, height * 0.25, 8]} />
                  <meshStandardMaterial color="#8b4513" roughness={0.7} metalness={0.1} />
                </mesh>
              </React.Fragment>
            );
          })}

          <mesh position={[0, height * 0.25, 0]} castShadow receiveShadow>
            <boxGeometry args={[length * 0.92, height * 0.05, width * 1.1]} />
            <meshStandardMaterial 
              color="#2f4f2f"
              roughness={0.6}
              metalness={0.1}
            />
          </mesh>

          <mesh position={[0, height * 0.28, 0]} castShadow>
            <boxGeometry args={[length * 0.9, height * 0.03, width * 0.15]} />
            <meshStandardMaterial 
              color="#3a5a2a"
              roughness={0.5}
              metalness={0.15}
            />
          </mesh>
        </group>
      </HoverablePart>
    </group>
  );
}

// 宝带桥 - 53孔连拱石桥
function BaodaiBridge() {
  const length = 60;
  const width = 10;
  const height = 12;
  const numArches = 53;

  return (
    <group position={[0, 0, 0]}>
      {/* 53孔连拱 */}
      <HoverablePart name="连拱">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const archRadiusY = height * 0.5;
            const archCenter: [number, number, number] = [centerX, height * 0.3, 0];
            
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const isCenterArch = distanceFromCenter <= 1;
            const sizeFactor = isCenterArch ? 1.15 : 1 - distanceFromCenter * 0.01;
            
            return (
              <React.Fragment key={`arch-${i}`}>
                <MultiLayerArch
                  center={archCenter}
                  radiusX={archRadiusX * sizeFactor}
                  radiusY={archRadiusY * sizeFactor}
                  width={width}
                  layers={3}
                  startAngle={Math.PI}
                  endAngle={2 * Math.PI}
                  baseColor={STONE_COLORS.huagangyan.main}
                />
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 拱顶石 */}
      <HoverablePart name="拱顶石">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const isCenterArch = distanceFromCenter <= 1;
            const sizeFactor = isCenterArch ? 1.15 : 1 - distanceFromCenter * 0.01;
            
            return (
              <Keystone
                key={`keystone-${i}`}
                position={[centerX, height * 0.80, 0]}
                size={[archRadiusX * 0.08 * sizeFactor, height * 0.08, width * 0.3]}
                hasDecoration={false}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥墩 */}
      <HoverablePart name="桥墩">
        <group>
          {Array.from({ length: numArches - 1 }).map((_, i) => {
            const pierX = (i - (numArches - 2) / 2) * (length / numArches) + (length / numArches) / 2;
            
            return (
              <BridgePier
                key={`pier-${i}`}
                position={[pierX, height * 0.15, 0]}
                width={(length / numArches) * 0.25}
                height={height * 0.35}
                depth={width * 1.3}
                hasCutwater={true}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.83, 0]}
          length={length * 0.96}
          width={width * 0.88}
          stoneRows={10}
        />
      </HoverablePart>

      {/* 石栏杆 */}
      <HoverablePart name="石栏杆">
        <group>
          {Array.from({ length: 20 }).map((_, i) => {
            const x = (i - 10 + 0.5) * (length * 0.9) / 20;
            
            return (
              <React.Fragment key={`rail-${i}`}>
                <RailingPost
                  position={[x, height * 0.90, -width / 2 - 0.1]}
                  height={height * 0.1}
                  hasLion={false}
                />
                <RailingPost
                  position={[x, height * 0.90, width / 2 + 0.1]}
                  height={height * 0.1}
                  hasLion={false}
                />
              </React.Fragment>
            );
          })}

          <RailingBeam
            start={[-length * 0.45, height * 0.96, -width / 2 - 0.1]}
            end={[length * 0.45, height * 0.96, -width / 2 - 0.1]}
            height={height * 0.96}
          />
          <RailingBeam
            start={[-length * 0.45, height * 0.96, width / 2 + 0.1]}
            end={[length * 0.45, height * 0.96, width / 2 + 0.1]}
            height={height * 0.96}
          />
        </group>
      </HoverablePart>
    </group>
  );
}

// 断桥 - 西湖断桥（单孔拱桥）
function DuanqiaoBridge() {
  const length = 25;
  const width = 12;
  const height = 10;

  return (
    <group position={[0, 0, 0]}>
      {/* 主拱 */}
      <HoverablePart name="主拱圈">
        <MultiLayerArch
          center={[0, height * 0.3, 0]}
          radiusX={length * 0.3}
          radiusY={height * 0.55}
          width={width}
          layers={4}
          startAngle={Math.PI}
          endAngle={2 * Math.PI}
          baseColor={STONE_COLORS.hanbaiyu.main}
        />
      </HoverablePart>
      
      {/* 拱顶石 */}
      <HoverablePart name="拱顶石">
        <Keystone
          position={[0, height * 0.85, 0]}
          size={[length * 0.08, height * 0.1, width * 0.3]}
          hasDecoration={true}
        />
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.88, 0]}
          length={length * 0.9}
          width={width * 0.85}
          stoneRows={8}
        />
      </HoverablePart>

      {/* 栏杆 */}
      <HoverablePart name="石栏杆">
        <group>
          {Array.from({ length: 12 }).map((_, i) => {
            const x = (i - 6 + 0.5) * (length * 0.85) / 12;
            
            return (
              <React.Fragment key={`rail-${i}`}>
                <RailingPost
                  position={[x, height * 0.95, -width / 2 - 0.12]}
                  height={height * 0.12}
                  hasLion={false}
                />
                <RailingPost
                  position={[x, height * 0.95, width / 2 + 0.12]}
                  height={height * 0.12}
                  hasLion={false}
                />
              </React.Fragment>
            );
          })}

          <RailingBeam
            start={[-length * 0.4, height * 1.02, -width / 2 - 0.12]}
            end={[length * 0.4, height * 1.02, -width / 2 - 0.12]}
            height={height * 1.02}
          />
          <RailingBeam
            start={[-length * 0.4, height * 1.02, width / 2 + 0.12]}
            end={[length * 0.4, height * 1.02, width / 2 + 0.12]}
            height={height * 1.02}
          />
        </group>
      </HoverablePart>

      {/* 桥头亭阁 */}
      <HoverablePart name="桥头亭">
        <group position={[length * 0.48, height * 0.6, 0]}>
          <mesh position={[0, height * 0.25, 0]} castShadow>
            <boxGeometry args={[width * 0.6, height * 0.5, width * 0.4]} />
            <meshStandardMaterial 
              color="#8b7355"
              roughness={0.6}
              metalness={0.1}
            />
          </mesh>
          <mesh position={[0, height * 0.55, 0]} castShadow>
            <coneGeometry args={[width * 0.7, height * 0.25, 4]} />
            <meshStandardMaterial 
              color="#3a5a2a"
              roughness={0.5}
              metalness={0.15}
            />
            <mesh rotation={[0, Math.PI / 4, 0]} />
          </mesh>
        </group>
      </HoverablePart>
    </group>
  );
}

// 金水桥 - 故宫金水桥（5孔并列拱桥）
function JinshuiBridge() {
  const length = 35;
  const width = 30;
  const height = 10;
  const numArches = 5;

  return (
    <group position={[0, 0, 0]}>
      {/* 5孔并列拱 */}
      <HoverablePart name="并列拱">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const archRadiusY = height * 0.5;
            const archCenter: [number, number, number] = [centerX, height * 0.3, 0];
            
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const sizeFactor = 1 - distanceFromCenter * 0.2;
            
            return (
              <React.Fragment key={`arch-${i}`}>
                <MultiLayerArch
                  center={archCenter}
                  radiusX={archRadiusX * sizeFactor}
                  radiusY={archRadiusY * sizeFactor}
                  width={width}
                  layers={4}
                  startAngle={Math.PI}
                  endAngle={2 * Math.PI}
                  baseColor={STONE_COLORS.hanbaiyu.main}
                />
              </React.Fragment>
            );
          })}
        </group>
      </HoverablePart>
      
      {/* 拱顶石 */}
      <HoverablePart name="拱顶石">
        <group>
          {Array.from({ length: numArches }).map((_, i) => {
            const centerX = (i - (numArches - 1) / 2) * (length / numArches);
            const archRadiusX = (length / numArches) / 2;
            const centerIndex = Math.floor(numArches / 2);
            const distanceFromCenter = Math.abs(i - centerIndex);
            const sizeFactor = 1 - distanceFromCenter * 0.2;
            
            return (
              <Keystone
                key={`keystone-${i}`}
                position={[centerX, height * 0.80, 0]}
                size={[archRadiusX * 0.1 * sizeFactor, height * 0.1, width * 0.3]}
                hasDecoration={i === centerIndex}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥墩 */}
      <HoverablePart name="桥墩">
        <group>
          {Array.from({ length: numArches - 1 }).map((_, i) => {
            const pierX = (i - (numArches - 2) / 2) * (length / numArches) + (length / numArches) / 2;
            
            return (
              <BridgePier
                key={`pier-${i}`}
                position={[pierX, height * 0.15, 0]}
                width={(length / numArches) * 0.3}
                height={height * 0.35}
                depth={width * 1.2}
                hasCutwater={false}
              />
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.83, 0]}
          length={length * 0.95}
          width={width * 0.92}
          stoneRows={15}
        />
      </HoverablePart>

      {/* 龙纹栏杆 */}
      <HoverablePart name="龙纹栏杆">
        <group>
          {Array.from({ length: 18 }).map((_, i) => {
            const x = (i - 9 + 0.5) * (length * 0.9) / 18;
            
            return (
              <React.Fragment key={`rail-${i}`}>
                <RailingPost
                  position={[x, height * 0.90, -width / 2 - 0.12]}
                  height={height * 0.12}
                  hasLion={false}
                />
                <RailingPost
                  position={[x, height * 0.90, width / 2 + 0.12]}
                  height={height * 0.12}
                  hasLion={false}
                />
              </React.Fragment>
            );
          })}

          <RailingBeam
            start={[-length * 0.42, height * 0.96, -width / 2 - 0.12]}
            end={[length * 0.42, height * 0.96, -width / 2 - 0.12]}
            height={height * 0.96}
          />
          <RailingBeam
            start={[-length * 0.42, height * 0.96, width / 2 + 0.12]}
            end={[length * 0.42, height * 0.96, width / 2 + 0.12]}
            height={height * 0.96}
          />
        </group>
      </HoverablePart>
    </group>
  );
}

// 程阳风雨桥 - 木结构廊桥
function ChengyangBridge() {
  const length = 40;
  const width = 8;
  const height = 10;

  return (
    <group position={[0, 0, 0]}>
      {/* 双层木拱结构 */}
      <HoverablePart name="木拱结构">
        <group position={[0, height * 0.3, 0]}>
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 7) * Math.PI;
            const x = Math.cos(angle) * length * 0.3;
            const y = Math.sin(angle) * height * 0.25;
            
            return (
              <group key={`beam-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[x, y, 0]} castShadow>
                  <boxGeometry args={[length * 0.7, height * 0.08, width * 0.15]} />
                  <meshStandardMaterial 
                    color="#8b7355"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}
          
          {/* 第二层拱 */}
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 5) * Math.PI + Math.PI / 6;
            const x = Math.cos(angle) * length * 0.25;
            const y = Math.sin(angle) * height * 0.2 + height * 0.05;
            
            return (
              <group key={`beam2-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[x, y, 0]} castShadow>
                  <boxGeometry args={[length * 0.6, height * 0.06, width * 0.12]} />
                  <meshStandardMaterial 
                    color="#a08868"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.45, 0]}
          length={length * 0.9}
          width={width * 0.8}
          stoneRows={12}
        />
      </HoverablePart>

      {/* 五座塔楼 */}
      <HoverablePart name="塔楼">
        <group>
          {Array.from({ length: 5 }).map((_, i) => {
            const x = (i - 2) * (length * 0.8) / 4;
            
            return (
              <group key={`pavilion-${i}`} position={[x, height * 0.6, 0]}>
                {/* 塔楼柱 */}
                {Array.from({ length: 4 }).map((_, j) => {
                  const px = (j % 2) * width * 0.4 - width * 0.2;
                  const pz = Math.floor(j / 2) * width * 0.4 - width * 0.2;
                  
                  return (
                    <mesh key={`pillar-${j}`} position={[px, height * 0.15, pz]} castShadow>
                      <cylinderGeometry args={[height * 0.03, height * 0.03, height * 0.3, 8]} />
                      <meshStandardMaterial 
                        color="#8b7355"
                        roughness={0.6}
                        metalness={0.1}
                      />
                    </mesh>
                  );
                })}
                
                {/* 塔楼主体 */}
                <mesh position={[0, height * 0.35, 0]} castShadow>
                  <boxGeometry args={[width * 0.5, height * 0.4, width * 0.5]} />
                  <meshStandardMaterial 
                    color="#8b7355"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
                
                {/* 屋顶 */}
                <mesh position={[0, height * 0.65, 0]} castShadow>
                  <coneGeometry args={[width * 0.7, height * 0.35, 4]} />
                  <meshStandardMaterial 
                    color="#3a5a2a"
                    roughness={0.5}
                    metalness={0.15}
                  />
                  <mesh rotation={[0, Math.PI / 4, 0]} />
                </mesh>
              </group>
            );
          })}
        </group>
      </HoverablePart>

      {/* 廊屋 */}
      <HoverablePart name="廊屋">
        <group>
          <mesh position={[0, height * 0.7, 0]} castShadow>
            <boxGeometry args={[length * 0.88, height * 0.35, width * 0.7]} />
            <meshStandardMaterial 
              color="#8b7355"
              roughness={0.6}
              metalness={0.1}
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh position={[0, height * 0.9, 0]} castShadow>
            <boxGeometry args={[length * 0.95, height * 0.1, width * 0.8]} />
            <meshStandardMaterial 
              color="#3a5a2a"
              roughness={0.5}
              metalness={0.15}
            />
          </mesh>
        </group>
      </HoverablePart>
    </group>
  );
}

// 镇国寺桥 - 木拱廊桥
function ZhenguosiBridge() {
  const length = 35;
  const width = 7;
  const height = 9;

  return (
    <group position={[0, 0, 0]}>
      {/* 三层编梁木拱结构 */}
      <HoverablePart name="编梁木拱">
        <group position={[0, height * 0.3, 0]}>
          {/* 第一层 */}
          {Array.from({ length: 10 }).map((_, i) => {
            const angle = (i / 9) * Math.PI;
            const x = Math.cos(angle) * length * 0.28;
            const y = Math.sin(angle) * height * 0.23;
            
            return (
              <group key={`beam1-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[x, y, 0]} castShadow>
                  <boxGeometry args={[length * 0.65, height * 0.07, width * 0.12]} />
                  <meshStandardMaterial 
                    color="#8b7355"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}
          
          {/* 第二层 */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 7) * Math.PI + Math.PI / 8;
            const x = Math.cos(angle) * length * 0.22;
            const y = Math.sin(angle) * height * 0.18 + height * 0.04;
            
            return (
              <group key={`beam2-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[x, y, 0]} castShadow>
                  <boxGeometry args={[length * 0.55, height * 0.05, width * 0.1]} />
                  <meshStandardMaterial 
                    color="#a08868"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}

          {/* 第三层 */}
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i / 5) * Math.PI + Math.PI / 4;
            const x = Math.cos(angle) * length * 0.16;
            const y = Math.sin(angle) * height * 0.13 + height * 0.08;
            
            return (
              <group key={`beam3-${i}`} rotation={[0, 0, angle]}>
                <mesh position={[x, y, 0]} castShadow>
                  <boxGeometry args={[length * 0.45, height * 0.04, width * 0.08]} />
                  <meshStandardMaterial 
                    color="#b89a78"
                    roughness={0.6}
                    metalness={0.1}
                  />
                </mesh>
              </group>
            );
          })}
        </group>
      </HoverablePart>

      {/* 桥面 */}
      <HoverablePart name="桥面">
        <BridgeDeck
          position={[0, height * 0.42, 0]}
          length={length * 0.88}
          width={width * 0.78}
          stoneRows={10}
        />
      </HoverablePart>

      {/* 廊屋 */}
      <HoverablePart name="廊屋">
        <group>
          <mesh position={[0, height * 0.65, 0]} castShadow>
            <boxGeometry args={[length * 0.85, height * 0.4, width * 0.65]} />
            <meshStandardMaterial 
              color="#8b7355"
              roughness={0.6}
              metalness={0.1}
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh position={[0, height * 0.88, 0]} castShadow>
            <boxGeometry args={[length * 0.92, height * 0.12, width * 0.75]} />
            <meshStandardMaterial 
              color="#3a5a2a"
              roughness={0.5}
              metalness={0.15}
            />
          </mesh>
          <mesh position={[0, height * 0.95, 0]} castShadow>
            <boxGeometry args={[length * 0.88, height * 0.03, width * 0.12]} />
            <meshStandardMaterial 
              color="#3a5a2a"
              roughness={0.5}
              metalness={0.15}
            />
          </mesh>
        </group>
      </HoverablePart>
    </group>
  );
}

// 主桥梁模型组件
function BridgeModel({ 
  bridge, 
  config,
  interaction,
}: { 
  bridge: BridgeInfo;
  config: VisualizationConfig;
  interaction: InteractionState;
}) {
  // 根据桥梁ID选择对应的模型
  const BridgeComponent = useMemo(() => {
    switch (bridge.id) {
      case 'zhaozhou':
        return <ZhaozhouBridge />;
      case 'lugou':
        return <LugouBridge />;
      case 'luoyang':
        return <LuoyangBridge />;
      case 'anping':
        return <AnpingBridge />;
      case 'guangji':
        return <GuangjiBridge />;
      case 'shiqikong':
        return <SeventeenArchBridge />;
      case 'feihong':
        return <FeihongBridge />;
      case 'baodai':
        return <BaodaiBridge />;
      case 'duanqiao':
        return <DuanqiaoBridge />;
      case 'jinshui':
        return <JinshuiBridge />;
      case 'chengyang':
        return <ChengyangBridge />;
      case 'zhenguosi':
        return <ZhenguosiBridge />;
      default:
        // 默认拱桥
        return <ZhaozhouBridge />;
    }
  }, [bridge.id]);

  return BridgeComponent;
}

// 力传递可视化
function ForceVisualization({ 
  bridge,
  config,
  interaction,
}: {
  bridge: BridgeInfo;
  config: VisualizationConfig;
  interaction: InteractionState;
}) {
  const scale = 0.5;
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.children.forEach((child, index) => {
        if (child instanceof THREE.Line) {
          const material = child.material as THREE.LineBasicMaterial;
          material.opacity = 0.5 + Math.sin(t * 2 + index) * 0.2;
        }
      });
    }
  });

  const forceElements = useMemo(() => {
    return bridge.mechanics.loadBearing.forceFlow.map((force) => {
      const length = force.magnitude * config.forceScale;
      const start = new THREE.Vector3(
        force.position.x * scale,
        force.position.y * scale,
        force.position.z * scale
      );
      const end = new THREE.Vector3(
        start.x + force.direction.x * length,
        start.y + force.direction.y * length,
        start.z + force.direction.z * length
      );

      const color = force.type === 'compression' ? '#c94a3a' : '#3a7ac9';

      return { start, end, color, magnitude: force.magnitude };
    });
  }, [bridge, config.forceScale, scale]);

  return (
    <group ref={groupRef}>
      {forceElements.map((force, index) => (
        <group key={`force-${index}`}>
          <Line
            points={[force.start, force.end]}
            color={force.color}
            lineWidth={3}
            transparent
            opacity={0.7}
          />
          <mesh position={force.end.toArray()}>
            <coneGeometry args={[0.25, 0.5, 8]} />
            <meshStandardMaterial 
              color={force.color}
              emissive={force.color}
              emissiveIntensity={0.4}
            />
          </mesh>
          {interaction.showLabels && (
            <Html
              position={force.start.toArray()}
              center
              style={{
                pointerEvents: 'none',
                userSelect: 'none',
              }}
            >
              <div className="bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs border border-border/50 whitespace-nowrap shadow-md">
                <div className="font-medium text-primary">{force.magnitude} kN</div>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

// 应力分布可视化
function StressVisualization({
  bridge,
  config,
  interaction,
}: {
  bridge: BridgeInfo;
  config: VisualizationConfig;
  interaction: InteractionState;
}) {
  const scale = 0.5;
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      const t = clock.getElapsedTime();
      groupRef.current.children.forEach((child, index) => {
        if (child instanceof THREE.Mesh && child.geometry instanceof THREE.SphereGeometry) {
          const s = 1 + Math.sin(t * 2.5 + index * 0.5) * 0.08;
          child.scale.setScalar(s);
        }
      });
    }
  });

  const stressFlowElements = useMemo(() => {
    return bridge.mechanics.stress.stressFlow.map((flow) => {
      const points = flow.points.map(p => 
        new THREE.Vector3(p.x * scale, p.y * scale, p.z * scale)
      );

      const intensity = flow.intensity;
      const color = intensity > 0.7 ? '#c94a3a' : 
                    intensity > 0.4 ? '#c99a3a' : 
                    '#3a8a4a';

      return { points, color, intensity };
    });
  }, [bridge, scale]);

  const criticalPointElements = useMemo(() => {
    return bridge.mechanics.stress.criticalPoints.map((point) => {
      const position = new THREE.Vector3(
        point.position.x * scale,
        point.position.y * scale,
        point.position.z * scale
      );

      const stressRatio = point.stressValue / bridge.mechanics.stress.maxStress;
      const color = stressRatio > 0.8 ? '#c94a3a' : 
                    stressRatio > 0.5 ? '#c99a3a' : 
                    '#3a8a4a';

      return { position, color, name: point.name, stressValue: point.stressValue };
    });
  }, [bridge, scale]);

  return (
    <group ref={groupRef}>
      {/* 应力流线 */}
      {stressFlowElements.map((flow, index) => (
        <Line
          key={`stress-flow-${index}`}
          points={flow.points}
          color={flow.color}
          lineWidth={2}
          transparent
          opacity={0.6}
        />
      ))}
      
      {/* 关键应力点 */}
      {criticalPointElements.map((point, index) => (
        <group key={`critical-point-${index}`}>
          <mesh position={point.position.toArray()}>
            <sphereGeometry args={[0.35, 16, 16]} />
            <meshStandardMaterial 
              color={point.color}
              transparent
              opacity={0.7}
              emissive={point.color}
              emissiveIntensity={0.3}
            />
          </mesh>
          {interaction.showLabels && (
            <Html
              position={point.position.toArray()}
              center
              style={{
                pointerEvents: 'none',
                userSelect: 'none',
                transform: 'translateY(-20px)',
              }}
            >
              <div className="bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs border border-border/50 whitespace-nowrap shadow-md">
                <div className="font-medium">{point.name}</div>
                <div className="text-muted-foreground">{point.stressValue} MPa</div>
              </div>
            </Html>
          )}
        </group>
      ))}
    </group>
  );
}

// 桥梁场景组件
// 按桥体包围盒自动取景：无论哪座桥，初始机位都能完整呈现整桥。
// bridgeRef 指向仅包含桥体模型的 group（不含地面/水面），测量结果准确。
function AutoFitCamera({
  bridgeRef,
  controlsRef,
  fitNonce,
  onFitDone,
}: {
  bridgeRef: React.RefObject<THREE.Group | null>;
  controlsRef: React.RefObject<React.ElementRef<typeof OrbitControls> | null>;
  fitNonce: number;
  onFitDone?: () => void;
}) {
  const { camera, scene, invalidate } = useThree();
  const fitted = useRef(false);

  useEffect(() => {
    // 等桥体挂载后再测量
    const measure = () => {
      const root = bridgeRef.current;
      if (!root) return false;

      const box = new THREE.Box3().setFromObject(root);
      if (box.isEmpty()) return false;

      const size = box.getSize(new THREE.Vector3());
      const center = box.getCenter(new THREE.Vector3());

      const fov = (camera as THREE.PerspectiveCamera).fov ?? 45;
      const fovRad = (fov * Math.PI) / 180;

      // 取桥体最大尺度，用水平/垂直两个方向计算所需距离，保证完整入画
      const maxDim = Math.max(size.x, size.z, size.y);
      const distVertical = size.y / 2 / Math.tan(fovRad / 2);
      const distHorizontal = (maxDim / 2) / Math.tan(fovRad / 2);
      // 留 35% 边距，避免桥体贴边；乘一个方向系数适配透视
      let distance = Math.max(distVertical, distHorizontal) * 1.35;
      distance = THREE.MathUtils.clamp(distance, 18, 220);

      // 经典 3/4 俯视机位
      const dir = new THREE.Vector3(1, 0.62, 1).normalize();
      const target = new THREE.Vector3(center.x, center.y + size.y * 0.05, center.z);

      camera.position.copy(target.clone().add(dir.multiplyScalar(distance)));
      camera.near = Math.max(0.1, distance / 100);
      camera.far = distance * 8;
      (camera as THREE.PerspectiveCamera).updateProjectionMatrix();

      // 推远场景雾，避免长焦机位下整桥被雾吞没
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.near = distance * 1.4;
        scene.fog.far = distance * 4;
      }

      if (controlsRef.current) {
        controlsRef.current.target.copy(target);
        controlsRef.current.minDistance = distance * 0.35;
        controlsRef.current.maxDistance = distance * 3.2;
        controlsRef.current.update();
        // 把“自动取景机位”存为重置视角，避免 reset() 回到固定默认机位
        controlsRef.current.saveState?.();
      }
      return true;
    };

    // 可能需要等下一帧几何体才进入场景
    let tries = 0;
    const tryFit = () => {
      if (measure()) {
        fitted.current = true;
        invalidate();
        onFitDone?.();
        return;
      }
      if (tries < 6) {
        tries += 1;
        setTimeout(tryFit, 60);
      }
    };
    tryFit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitNonce]);

  return null;
}

function BridgeScene({ 
  bridge, 
  config,
  interaction,
  animateLights,
  showParticles,
  fitNonce,
  onFitDone,
}: { 
  bridge: BridgeInfo;
  config: VisualizationConfig;
  interaction: InteractionState;
  animateLights: boolean;
  showParticles: boolean;
  fitNonce: number;
  onFitDone?: () => void;
}) {
  const controlsRef = useRef<React.ElementRef<typeof OrbitControls>>(null);
  const bridgeGroupRef = useRef<THREE.Group>(null);

  useEffect(() => {
    if (interaction.viewMode === 'overview' && controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [interaction.viewMode]);

  return (
    <>
      <AutoFitCamera
        bridgeRef={bridgeGroupRef}
        controlsRef={controlsRef}
        fitNonce={fitNonce}
        onFitDone={onFitDone}
      />
      <OrbitControls 
        ref={controlsRef}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        autoRotate={interaction.autoRotate}
        autoRotateSpeed={0.4}
        minDistance={20}
        maxDistance={220}
        maxPolarAngle={Math.PI / 2.05}
        dampingFactor={0.05}
        enableDamping={true}
      />
      
      <DynamicLights animate={animateLights} />
      <EnhancedGround />
      <WaterSurface bridge={bridge} />

      {interaction.showGrid && (
        <Grid
          args={[300, 300]}
          cellSize={5}
          cellThickness={0.25}
          cellColor="#5a6a5a"
          sectionSize={25}
          sectionThickness={0.5}
          sectionColor="#3a4a3a"
          fadeDistance={180}
          fadeStrength={1}
          followCamera={false}
          position={[0, -0.9, 0]}
        />
      )}

      <ContactShadows
        position={[0, -0.9, 0]}
        opacity={0.35}
        scale={150}
        blur={2.5}
        far={60}
      />

      {showParticles && (
        <Sparkles
          count={80}
          scale={100}
          size={2}
          speed={0.2}
          color="#ffd4a3"
          opacity={0.6}
        />
      )}

      <group ref={bridgeGroupRef}>
        <BridgeModel 
          bridge={bridge}
          config={config}
          interaction={interaction}
        />
      </group>

      {config.showForces && (
        <ForceVisualization 
          bridge={bridge}
          config={config}
          interaction={interaction}
        />
      )}

      {config.showStress && (
        <StressVisualization 
          bridge={bridge}
          config={config}
          interaction={interaction}
        />
      )}
    </>
  );
}

// 主组件
export default function BridgeVisualization({ bridge }: BridgeVisualizationProps) {
  const [isWebGLSupported, setIsWebGLSupported] = useState<boolean | null>(null);
  const [config, setConfig] = useState<VisualizationConfig>({
    showForces: false,
    showStress: false,
    showDeformation: false,
    showComponents: true,
    forceScale: 0.005,
    stressScale: 1,
    deformationScale: 10,
    animationSpeed: 1,
  });

  const [interaction, setInteraction] = useState<InteractionState>({
    selectedComponent: null,
    highlightedForce: null,
    viewMode: 'overview',
    showLabels: true,
    showGrid: false,
    autoRotate: false,
  });

  const [animateLights, setAnimateLights] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  // 自动取景计数：初始挂载与点击“重置视角”时按桥体包围盒重新取景
  const [fitNonce, setFitNonce] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsWebGLSupported(isWebGLAvailable()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  const toggleLabels = useCallback(() => {
    setInteraction(prev => ({ ...prev, showLabels: !prev.showLabels }));
  }, []);

  const toggleGrid = useCallback(() => {
    setInteraction(prev => ({ ...prev, showGrid: !prev.showGrid }));
  }, []);

  const toggleAutoRotate = useCallback(() => {
    setInteraction(prev => ({ ...prev, autoRotate: !prev.autoRotate }));
  }, []);

  const toggleLightAnimation = useCallback(() => {
    setAnimateLights(prev => !prev);
  }, []);

  const toggleParticles = useCallback(() => {
    setShowParticles(prev => !prev);
  }, []);

  const resetView = useCallback(() => {
    setInteraction(prev => ({
      ...prev,
      viewMode: 'overview',
      autoRotate: false,
    }));
    // 重新触发按包围盒取景，确保完整呈现整桥
    setFitNonce(n => n + 1);
  }, []);

  if (isWebGLSupported === false) {
    return (
      <div className="flex items-center justify-center h-[600px] bg-muted/30">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <EyeOff className="h-12 w-12 text-muted-foreground" />
              <div>
                <h3 className="text-lg font-semibold mb-2">3D 渲染不可用</h3>
                <p className="text-sm text-muted-foreground">
                  您的浏览器不支持 WebGL，请使用现代浏览器（如 Chrome、Firefox、Safari）访问
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="relative w-full" style={{ height: '650px' }}>
      {/* 控制面板 */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <Card className="bg-card/95 backdrop-blur-md border-border/50 shadow-lg">
          <CardContent className="p-3 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">显示控制</span>
            </div>
            
            <Button
              variant={interaction.showLabels ? "default" : "outline"}
              size="sm"
              onClick={toggleLabels}
              className="w-full justify-start gap-2"
            >
              {interaction.showLabels ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              标注文字
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/95 backdrop-blur-md border-border/50 shadow-lg">
          <CardContent className="p-3 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <Sun className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">视觉效果</span>
            </div>
            
            <Button
              variant={animateLights ? "default" : "outline"}
              size="sm"
              onClick={toggleLightAnimation}
              className="w-full justify-start gap-2"
            >
              {animateLights ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              光影动画
            </Button>

            <Button
              variant={showParticles ? "default" : "outline"}
              size="sm"
              onClick={toggleParticles}
              className="w-full justify-start gap-2"
            >
              <SparklesIcon className="h-4 w-4" />
              粒子效果
            </Button>

            <Button
              variant={interaction.showGrid ? "default" : "outline"}
              size="sm"
              onClick={toggleGrid}
              className="w-full justify-start gap-2"
            >
              <Layers className="h-4 w-4" />
              显示网格
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-card/95 backdrop-blur-md border-border/50 shadow-lg">
          <CardContent className="p-3 space-y-2">
            <div className="flex items-center gap-2 mb-3">
              <RotateCcw className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">视角控制</span>
            </div>
            
            <Button
              variant={interaction.autoRotate ? "default" : "outline"}
              size="sm"
              onClick={toggleAutoRotate}
              className="w-full justify-start gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              自动旋转
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={resetView}
              className="w-full justify-start gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              重置视角
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 图例 */}
      <div className="absolute bottom-4 right-4 z-10">
        <Card className="bg-card/95 backdrop-blur-md border-border/50 shadow-lg">
          <CardContent className="p-3">
            <div className="space-y-2 text-xs">
              <div className="font-medium mb-2 text-muted-foreground">图例说明</div>
              <div className="flex max-w-44 items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>仅作结构外观示意；量化结果见“力学模型”页</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 桥梁名称标签 */}
      <div className="absolute top-4 right-4 z-10">
        <Card className="bg-card/95 backdrop-blur-md border-border/50 shadow-lg">
          <CardContent className="p-3">
            <div className="text-lg font-bold text-primary">{bridge.name}</div>
            <div className="text-xs text-muted-foreground">{bridge.dynasty} · {bridge.location}</div>
          </CardContent>
        </Card>
      </div>

      {/* 提示信息 */}
      <div className="absolute bottom-4 left-4 z-10">
        <Card className="bg-card/80 backdrop-blur-sm border-border/30 shadow">
          <CardContent className="p-2">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Info className="h-3 w-3" />
              <span>拖动旋转 · 滚轮缩放 · 右键平移</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 3D 场景 */}
      <SceneErrorBoundary>
        <Suspense fallback={<LoadingFallback />}>
          <Canvas 
            shadows
            camera={{ position: [28, 18, 28], fov: 42 }}
            dpr={[1, 1.5]}
            frameloop="demand"
            gl={{ 
              antialias: true,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.1,
            }}
            onCreated={({ gl }) => {
              gl.setClearColor(0x000000, 0);
            }}
          >
            <color attach="background" args={['#f8f6f2']} />
            <fog attach="fog" args={['#1a1a28', 100, 250]} />
            
            <BridgeScene 
              bridge={bridge} 
              config={config}
              interaction={interaction}
              animateLights={animateLights}
              showParticles={showParticles}
              fitNonce={fitNonce}
            />
          </Canvas>
        </Suspense>
      </SceneErrorBoundary>
    </div>
  );
}
