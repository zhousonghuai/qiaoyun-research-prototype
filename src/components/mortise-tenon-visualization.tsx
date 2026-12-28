'use client';

import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { seededRandom } from '@/lib/deterministic';

// 榫卯类型定义
export type MortiseTenonType =
  | 'straight'      // 直榫
  | 'dovetail'      // 燕尾榫
  | 'scarf'         // 斜榫
  | 'through'       // 贯通榫
  | 'lap'           // 搭接榫
  | 'mixed';        // 混合榫卯

interface MortiseTenonProps {
  type: MortiseTenonType;
  scale?: number;
  exploded?: boolean;
  showLabels?: boolean;
}

// 木材颜色配置
const WOOD_COLORS = {
  light: '#d48c4f',
  medium: '#9b5623',
  dark: '#6b3d17',
  grain: '#b0623d',
};

// 木纹纹理生成
const woodMaterialCache = new Map<string, THREE.MeshStandardMaterial>();

function createWoodTexture(color: string): THREE.MeshStandardMaterial {
  const cached = woodMaterialCache.get(color);
  if (cached) return cached;

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(color.length * 131 + color.charCodeAt(1) * 17);
  
  // 基础颜色
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1024, 1024);
  
  // 木纹线条 - 主纹理（增加对比度）
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
  ctx.lineWidth = 3;
  
  for (let i = 0; i < 60; i++) {
    ctx.beginPath();
    const startX = random() * 1024;
    const startY = random() * 1024;
    ctx.moveTo(startX, startY);
    
    let x = startX;
    let y = startY;
    for (let j = 0; j < 15; j++) {
      x += (random() - 0.5) * 80;
      y += (random() - 0.5) * 35;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  
  // 年轮效果（增强对比度）
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.10)';
  ctx.lineWidth = 5;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.arc(512, 512, 60 + i * 50, 0, Math.PI * 2);
    ctx.stroke();
  }
  
  // 添加纹理细节
  const imageData = ctx.getImageData(0, 0, 1024, 1024);
  const data = imageData.data;
  
  // 使用更细致的噪声
  for (let i = 0; i < data.length; i += 4) {
    const x = (i / 4) % 1024;
    const y = Math.floor((i / 4) / 1024);
    
    // 多层噪声
    const noise1 = Math.sin(x * 0.01) * Math.cos(y * 0.01) * 15;
    const noise2 = (random() - 0.5) * 20;
    
    const noise = noise1 + noise2;
    
    data[i] = Math.max(0, Math.min(255, data[i] + noise));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + noise));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + noise));
  }
  
  ctx.putImageData(imageData, 0, 0);
  
  // 添加边缘高光
  const gradient = ctx.createLinearGradient(0, 0, 1024, 1024);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
  gradient.addColorStop(0.5, 'rgba(0, 0, 0, 0.02)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1024, 1024);
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 16; // 提高各向异性过滤，增加锐度
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    color: color,
    roughness: 0.72,
    metalness: 0.06,
    bumpMap: texture,
    bumpScale: 0.022,
  });
  woodMaterialCache.set(color, material);
  return material;
}

// 直榫组件
function StraightMortiseTenon({ 
  scale = 1, 
  exploded = false,
  showLabels = true 
}: { scale?: number; exploded?: boolean; showLabels?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const woodMat = createWoodTexture(WOOD_COLORS.medium);
  const woodMatDark = createWoodTexture(WOOD_COLORS.dark);
  
  // 拆解动画
  useFrame(({ clock }) => {
    if (groupRef.current && exploded) {
      const t = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
      groupRef.current.children.forEach((child, i) => {
        if (i === 0) { // 榫头
          child.position.x = -t * 0.3;
        } else if (i === 1) { // 卯眼
          child.position.x = t * 0.3;
        }
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* 榫头 - 横向木梁 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 榫头突出部分 */}
        <mesh position={[1.3, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.6, 0.7, 0.7, 4, 4, 4]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">榫头</div>
              <div className="text-xs text-muted-foreground">突出木梁一端</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* 卯眼 - 纵向木梁 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.8, 2.5, 4, 4, 8]} />
        <meshStandardMaterial {...woodMat} />
        {/* 卯眼凹槽 */}
        <mesh position={[0, 0, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[0.75, 0.75, 0.5, 4, 4, 4]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">卯眼</div>
              <div className="text-xs text-muted-foreground">木梁开凿的孔洞</div>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

// 燕尾榫组件
function DovetailMortiseTenon({ 
  scale = 1, 
  exploded = false,
  showLabels = true 
}: { scale?: number; exploded?: boolean; showLabels?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const woodMat = createWoodTexture(WOOD_COLORS.medium);
  const woodMatDark = createWoodTexture(WOOD_COLORS.dark);
  
  useFrame(({ clock }) => {
    if (groupRef.current && exploded) {
      const t = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
      groupRef.current.children.forEach((child, i) => {
        if (i === 0) {
          child.position.x = -t * 0.3;
        } else if (i === 1) {
          child.position.x = t * 0.3;
        }
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* 榫头 - 燕尾形 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">燕尾榫</div>
              <div className="text-xs text-muted-foreground">上宽下窄，防脱</div>
            </div>
          </Html>
        )}
      </mesh>
      {/* 燕尾形榫头 */}
      <group position={[1.3, 0, 0]}>
        {/* 上宽下窄的燕尾 */}
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.35, 0.25, 0.7, 4]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.35, 0.25, 0.7, 4]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
      </group>

      {/* 卯眼 - 燕尾形凹槽 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.8, 0.8, 2.5, 4, 4, 8]} />
        <meshStandardMaterial {...woodMat} />
        {/* 燕尾形卯眼 */}
        <mesh position={[0, 0, -0.3]} rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.36, 0.26, 0.5, 4]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">燕尾卯</div>
              <div className="text-xs text-muted-foreground">上宽下窄凹槽</div>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

// 斜榫组件
function ScarfMortiseTenon({ 
  scale = 1, 
  exploded = false,
  showLabels = true 
}: { scale?: number; exploded?: boolean; showLabels?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const woodMat = createWoodTexture(WOOD_COLORS.medium);
  const woodMatDark = createWoodTexture(WOOD_COLORS.dark);
  
  useFrame(({ clock }) => {
    if (groupRef.current && exploded) {
      const t = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
      groupRef.current.children.forEach((child, i) => {
        if (i === 0) {
          child.position.x = -t * 0.3;
          child.rotation.z = -t * 0.2;
        } else if (i === 1) {
          child.position.x = t * 0.3;
          child.rotation.z = t * 0.2;
        }
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* 第一根木梁 - 斜切 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 斜切面 */}
        <mesh position={[1.2, 0, 0]} rotation={[0, 0, 0.3]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 0.9, 0.9, 2, 4, 4]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">斜榫</div>
              <div className="text-xs text-muted-foreground">斜切延伸长度</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* 第二根木梁 - 对应斜切 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 斜切面 */}
        <mesh position={[-1.2, 0, 0]} rotation={[0, 0, -0.3]} castShadow receiveShadow>
          <boxGeometry args={[0.1, 0.9, 0.9, 2, 4, 4]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">斜卯</div>
              <div className="text-xs text-muted-foreground">对应斜切凹槽</div>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

// 贯通榫组件
function ThroughMortiseTenon({ 
  scale = 1, 
  exploded = false,
  showLabels = true 
}: { scale?: number; exploded?: boolean; showLabels?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const woodMat = createWoodTexture(WOOD_COLORS.medium);
  const woodMatDark = createWoodTexture(WOOD_COLORS.dark);
  
  useFrame(({ clock }) => {
    if (groupRef.current && exploded) {
      const t = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
      groupRef.current.children.forEach((child, i) => {
        if (i === 0) { // 竖向立柱
          child.position.y = t * 0.3;
        } else if (i === 1) { // 横向横梁
          child.position.y = -t * 0.3;
        }
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* 竖向立柱 */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.4, 0.45, 3, 8]} />
        <meshStandardMaterial {...woodMat} />
        {/* 贯通孔 */}
        <mesh position={[0, 0.8, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.25, 0.25, 1, 8]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, 1.8, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">立柱</div>
              <div className="text-xs text-muted-foreground">开凿贯通孔</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* 横向横梁 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3, 0.8, 0.8, 10, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 贯通榫头 */}
        <mesh position={[0, 0, 0]} rotation={[0, Math.PI / 2, 0]} castShadow>
          <cylinderGeometry args={[0.23, 0.23, 1.2, 8]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">贯通榫</div>
              <div className="text-xs text-muted-foreground">贯穿立柱的榫头</div>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

// 搭接榫组件
function LapMortiseTenon({ 
  scale = 1, 
  exploded = false,
  showLabels = true 
}: { scale?: number; exploded?: boolean; showLabels?: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const woodMat = createWoodTexture(WOOD_COLORS.medium);
  const woodMatDark = createWoodTexture(WOOD_COLORS.dark);
  
  useFrame(({ clock }) => {
    if (groupRef.current && exploded) {
      const t = Math.sin(clock.getElapsedTime() * 0.5) * 0.5 + 0.5;
      groupRef.current.children.forEach((child, i) => {
        if (i === 0) {
          child.position.x = -t * 0.25;
          child.position.y = -t * 0.25;
        } else if (i === 1) {
          child.position.x = t * 0.25;
          child.position.y = t * 0.25;
        }
      });
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      {/* 第一根木梁 - 凹槽 */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 搭接凹槽 */}
        <mesh position={[0.8, 0, 0.35]} castShadow receiveShadow>
          <boxGeometry args={[0.8, 0.75, 0.25, 4, 4, 2]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            roughness={0.8}
            metalness={0.05}
          />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">搭接卯</div>
              <div className="text-xs text-muted-foreground">侧面开槽</div>
            </div>
          </Html>
        )}
      </mesh>

      {/* 第二根木梁 - 搭接 */}
      <mesh position={[0.5, 0, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.8, 0.8, 8, 4, 4]} />
        <meshStandardMaterial {...woodMat} />
        {/* 搭接凸出 */}
        <mesh position={[-0.3, 0, 0]} castShadow>
          <boxGeometry args={[0.4, 0.75, 0.2, 2, 4, 2]} />
          <meshStandardMaterial {...woodMatDark} />
        </mesh>
        {showLabels && (
          <Html position={[0, 0.6, 0]} center distanceFactor={8}>
            <div className="bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border/50 shadow-lg">
              <div className="text-sm font-bold text-primary">搭接榫</div>
              <div className="text-xs text-muted-foreground">侧面凸出</div>
            </div>
          </Html>
        )}
      </mesh>
    </group>
  );
}

// 榫卯结构主组件
export function MortiseTenonVisualization({
  type,
  scale = 1.5,
  exploded = false,
  showLabels = true,
}: MortiseTenonProps) {
  const MortiseComponent = {
    straight: StraightMortiseTenon,
    dovetail: DovetailMortiseTenon,
    scarf: ScarfMortiseTenon,
    through: ThroughMortiseTenon,
    lap: LapMortiseTenon,
    mixed: StraightMortiseTenon, // 混合榫卯默认显示直榫
  }[type];

  return <MortiseComponent scale={scale} exploded={exploded} showLabels={showLabels} />;
}

// 榫卯展示场景（带背景和控制）
export function MortiseTenonScene({ 
  type = 'straight',
  onTypeChange,
}: { 
  type?: MortiseTenonType;
  onTypeChange?: (type: MortiseTenonType) => void;
}) {
  const [exploded, setExploded] = useState(false);
  const [showLabels, setShowLabels] = useState(true);

  return (
    <div className="relative w-full" style={{ height: '400px' }}>
      {/* 控制面板 */}
      <div className="absolute top-4 left-4 z-10 space-y-2">
        <div className="bg-card/95 backdrop-blur-md border-border/50 rounded-lg p-3 shadow-lg">
          <h3 className="text-sm font-medium mb-2">榫卯类型</h3>
          <div className="flex flex-wrap gap-2">
            {(['straight', 'dovetail', 'scarf', 'through', 'lap', 'mixed'] as MortiseTenonType[]).map((t) => (
              <button
                key={t}
                onClick={() => onTypeChange?.(t)}
                className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                  type === t 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                {t === 'straight' && '直榫'}
                {t === 'dovetail' && '燕尾榫'}
                {t === 'scarf' && '斜榫'}
                {t === 'through' && '贯通榫'}
                {t === 'lap' && '搭接榫'}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-card/95 backdrop-blur-md border-border/50 rounded-lg p-3 shadow-lg">
          <h3 className="text-sm font-medium mb-2">显示控制</h3>
          <div className="space-y-2">
            <button
              onClick={() => setExploded(!exploded)}
              className={`w-full px-3 py-1.5 text-xs rounded-md transition-colors ${
                exploded 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              {exploded ? '组合状态' : '拆解状态'}
            </button>
            <button
              onClick={() => setShowLabels(!showLabels)}
              className={`w-full px-3 py-1.5 text-xs rounded-md transition-colors ${
                showLabels 
                  ? 'bg-primary text-primary-foreground' 
                  : 'bg-muted hover:bg-muted/80'
              }`}
            >
              {showLabels ? '隐藏标注' : '显示标注'}
            </button>
          </div>
        </div>
      </div>

      {/* 榫卯说明 */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-card/95 backdrop-blur-md border-border/50 rounded-lg p-3 shadow-lg max-w-xs">
          <h3 className="text-sm font-medium mb-2">
            {type === 'straight' && '直榫'}
            {type === 'dovetail' && '燕尾榫'}
            {type === 'scarf' && '斜榫'}
            {type === 'through' && '贯通榫'}
            {type === 'lap' && '搭接榫'}
          </h3>
          <p className="text-xs text-muted-foreground">
            {type === 'straight' && '最基础的榫卯形式，榫头插入卯眼，结构简单，连接牢固。'}
            {type === 'dovetail' && '榫头呈燕尾形，上宽下窄，能有效防止脱落，抗拉能力强。'}
            {type === 'scarf' && '木梁端部斜切，通过斜面相互咬合，延伸连接长度。'}
            {type === 'through' && '榫头贯穿立柱，多用于框架结构，稳定性好。'}
            {type === 'lap' && '两木梁相互搭接，通过侧面凹凸咬合，简单实用。'}
          </p>
        </div>
      </div>

      {/* 3D 场景 */}
      <Canvas
        shadows
        camera={{ position: [6, 5, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ 
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
          stencil: true,
          depth: true,
          logarithmicDepthBuffer: true,
        }}
        frameloop="always"
      >
        <color attach="background" args={['#f8f6f2']} />
        <fog attach="fog" args={['#f8f6f2', 8, 25]} />

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2.5}
          maxDistance={12}
          enableDamping={true}
          dampingFactor={0.08}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
          panSpeed={0.5}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 6}
        />

        {/* 光源 */}
        <ambientLight intensity={0.6} color="#f0f4f8" />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.8}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-far={15}
          shadow-camera-left={-6}
          shadow-camera-right={6}
          shadow-camera-top={6}
          shadow-camera-bottom={-6}
          color="#fff8f0"
          shadow-bias={-0.00005}
          shadow-radius={2}
        />
        <pointLight
          position={[-3, 4, -3]}
          intensity={0.5}
          color="#ffe8d0"
          distance={10}
        />
        <hemisphereLight
          color="#d8e8f8"
          groundColor="#9a8a7a"
          intensity={0.4}
        />

        {/* 地面 */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#d8d0c8" roughness={0.85} metalness={0.05} />
        </mesh>

        {/* 榫卯模型 */}
        <group>
          <MortiseTenonVisualization 
            type={type}
            scale={1.5}
            exploded={exploded}
            showLabels={showLabels}
          />
        </group>
        <ContactShadows position={[0, -1.49, 0]} opacity={0.32} scale={8} blur={2.3} far={4.5} />
      </Canvas>
    </div>
  );
}

// 榫卯类型信息
export const MORTISE_TENON_INFO: Record<MortiseTenonType, {
  name: string;
  description: string;
  features: string[];
  application: string;
}> = {
  straight: {
    name: '直榫',
    description: '最基础的榫卯形式，榫头为矩形或方形，插入卯眼中。',
    features: ['结构简单', '加工方便', '连接牢固'],
    application: '广泛用于梁柱连接、框架结构',
  },
  dovetail: {
    name: '燕尾榫',
    description: '榫头呈燕尾形，上宽下窄，能有效防止脱落。',
    features: ['抗拉能力强', '防止脱落', '受力均匀'],
    application: '需要承受拉力的连接部位',
  },
  scarf: {
    name: '斜榫',
    description: '木梁端部斜切，通过斜面相互咬合，延伸连接长度。',
    features: ['延长长度', '增加受力面积', '美观大方'],
    application: '木梁延伸连接、门窗框架',
  },
  through: {
    name: '贯通榫',
    description: '榫头贯穿立柱，从另一端穿出，增强连接稳定性。',
    features: ['稳定性好', '抗震性能强', '便于安装'],
    application: '框架结构、立柱横梁连接',
  },
  lap: {
    name: '搭接榫',
    description: '两木梁相互搭接，通过侧面凹凸咬合。',
    features: ['结构简单', '节省材料', '易于施工'],
    application: '木屋架、框架结构',
  },
  mixed: {
    name: '混合榫卯',
    description: '多种榫卯形式组合使用，适应复杂结构的连接需求。',
    features: ['灵活多变', '适应性强', '结构稳固'],
    application: '复杂木结构、重要建筑节点',
  },
};
