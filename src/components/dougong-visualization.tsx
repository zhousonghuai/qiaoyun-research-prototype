'use client';

/**
 * 斗拱3D可视化组件
 * DouGong 3D Visualization Component
 * 性能优化版本
 */

import React, { useRef, useMemo, useState, Suspense, useCallback, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Grid, Html } from '@react-three/drei';
import * as THREE from 'three';
import { DougongInfo } from '@/types/dougong';
import { seededRandom } from '@/lib/deterministic';

// 导入UI组件
import { Button } from '@/components/ui/button';
import { RotateCcw, Info } from 'lucide-react';
import { SceneErrorBoundary } from '@/components/error-boundary';

interface DougongVisualizationProps {
  dougong: DougongInfo;
}

interface DougongComponentProps {
  hovered: string | null;
  onHover: (component: string | null) => void;
}

// 木材质颜色
const WOOD_COLORS = {
  huamu: {
    main: '#8b7355',
    dark: '#6b5545',
    light: '#ab8d75',
  },
  songmu: {
    main: '#a08868',
    dark: '#806848',
    light: '#c0a888',
  },
};

function createWoodGrainTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const random = seededRandom(319);
  ctx.fillStyle = '#888';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 46; i++) {
    const y = random() * 256;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(64, y + (random() - 0.5) * 18, 180, y + (random() - 0.5) * 18, 256, y + (random() - 0.5) * 8);
    ctx.strokeStyle = `rgba(40,40,40,${0.10 + random() * 0.18})`;
    ctx.lineWidth = 0.8 + random() * 1.8;
    ctx.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(3, 3);
  return texture;
}

// 构件名称映射（用于悬停提示）
const COMPONENT_NAMES: Record<string, string> = {
  // 佛光寺
  'fc-dou': '栌斗',
  'fc-gong1': '泥道拱',
  'fc-qiao1': '华拱（第一杪）',
  'fc-gong2': '慢拱',
  'fc-qiao2': '华拱（第二杪）',
  'fc-tuofu': '扶壁栱',
  // 独乐寺
  'dl-dou': '栌斗',
  'dl-gong1': '泥道拱',
  'dl-qiao1': '华拱（第一杪）',
  'dl-gong2': '慢拱',
  'dl-qiao2': '华拱（第二杪）',
  'dl-ang1': '下昂（第一昂）',
  'dl-ang2': '下昂（第二昂）',
  'dl-shuai': '耍头',
  // 应县木塔
  'yx-dou': '栌斗',
  'yx-qiao1': '华拱（第一杪）',
  'yx-qiao2': '华拱（第二杪）',
  'yx-ang1': '下昂（第一昂）',
  'yx-ang2': '下昂（第二昂）',
  'yx-shuai': '耍头',
  'yx-timugong': '替木拱',
  'yx-gong1': '泥道拱',
  'yx-gong2': '瓜子拱',
  // 保国寺
  'bg-dou': '栌斗',
  'bg-nidao1': '泥道栱（第一层）',
  'bg-nidao2': '泥道栱（第二层）',
  'bg-man': '慢栱',
  'bg-gua': '瓜子栱',
  'bg-ling': '令栱',
  'bg-yaotou': '要头',
  'bg-sandou1': '散斗（左）',
  'bg-sandou2': '散斗（右）',
  'bg-sandou3': '散斗（中）',
  'bg-sandou4': '散斗（左上）',
  'bg-sandou5': '散斗（右上）',
  // 善化寺
  'sh-dou': '栌斗',
  'sh-zheng': '正栱',
  'sh-xie1': '斜栱（左）',
  'sh-xie2': '斜栱（右）',
  'sh-heng': '横栱',
  'sh-gua1': '瓜子栱（中）',
  'sh-gua2': '瓜子栱（左）',
  'sh-gua3': '瓜子栱（右）',
  'sh-ang': '昂',
  'sh-sandou1': '散斗（左上）',
  'sh-sandou2': '散斗（右上）',
  'sh-sandou3': '散斗（左下）',
  'sh-sandou4': '散斗（右下）',
  // 孔庙
  'km-dou': '栌斗',
  'km-qiao1': '翘（第一翘）',
  'km-qiao2': '瓜栱（第二翘）',
  'km-qiao3': '万栱（第三翘）',
  'km-qiao4': '厢栱（第四翘）',
  'km-chengtou': '撑头木',
  'km-zhengguagong': '正心瓜栱',
  'km-zhengwagong': '正心万栱',
  'km-shibadou1': '十八斗（左）',
  'km-shibadou2': '十八斗（右）',
  'km-shibadou3': '十八斗（中）',
  'km-shibadou4': '十八斗（左上）',
  'km-shibadou5': '十八斗（右上）',
};

// 斗拱模型组件
function DougongModel({ 
  dougong, 
  showAnnotations = false,
  annotationPositions,
}: { 
  dougong: DougongInfo; 
  showAnnotations?: boolean;
  annotationPositions: Record<string, [number, number, number]>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [hoveredComponent, setHoveredComponent] = useState<string | null>(null);
  const { invalidate } = useThree();
  const woodGrain = useMemo(() => createWoodGrainTexture(), []);

  useEffect(() => {
    const group = groupRef.current;
    if (!group) return;
    group.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      materials.forEach((material) => {
        const standard = material as THREE.MeshStandardMaterial;
        if (!standard.isMeshStandardMaterial || standard.userData.dougongPolished) return;
        standard.bumpMap = woodGrain;
        standard.bumpScale = 0.018;
        standard.roughness = 0.72;
        standard.metalness = 0.055;
        standard.userData.dougongPolished = true;
        standard.needsUpdate = true;
      });
    });
    invalidate();
  }, [dougong.id, invalidate, woodGrain]);

  // 使用 useMemo 缓存组件选择
  const DougongComponent = useMemo(() => {
    switch (dougong.id) {
      case 'foguangsi':
        return <FoguangsiDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      case 'dulesi':
        return <DulesiDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      case 'yingxian':
        return <YingxianDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      case 'baoguosi':
        return <BaoguosiDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      case 'shanhuasi':
        return <ShanhuasiDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      case 'kongmiao':
        return <KongmiaoDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
      default:
        return <FoguangsiDouGong hovered={hoveredComponent} onHover={setHoveredComponent} />;
    }
  }, [dougong.id, hoveredComponent]);

  return (
    <group ref={groupRef} rotation={[0, -Math.PI / 4, 0]}>
      {DougongComponent}

      {/* 标注 */}
      {showAnnotations && dougong.components.map((component) => {
        const pos = annotationPositions[component.id];
        if (!pos) return null;

        const isHovered = hoveredComponent === component.id;

        return (
          <Html key={component.id} position={pos}>
            <div
              className={`
                px-3 py-2 rounded-lg shadow-lg transition-all duration-200
                ${isHovered ? 'bg-primary text-primary-foreground scale-110' : 'bg-card text-foreground'}
              `}
              onMouseEnter={() => setHoveredComponent(component.id)}
              onMouseLeave={() => setHoveredComponent(null)}
            >
              <div className="font-bold text-sm">{component.name}</div>
              <div className="text-xs mt-1">{component.type}</div>
            </div>
          </Html>
        );
      })}

      {/* 悬停名称提示 - 鼠标悬停时在构件旁显示名称 */}
      {hoveredComponent && COMPONENT_NAMES[hoveredComponent] && (
        <Html
          position={annotationPositions[hoveredComponent] || [0, 0, 0]}
          center
          distanceFactor={8}
          style={{ pointerEvents: 'none' }}
        >
          <div className="px-3 py-1.5 bg-amber-800/90 text-amber-50 text-sm font-bold rounded-lg shadow-xl backdrop-blur-sm border border-amber-600/30 whitespace-nowrap animate-in fade-in zoom-in duration-150">
            {COMPONENT_NAMES[hoveredComponent]}
          </div>
        </Html>
      )}
    </group>
  );
}

// 佛光寺斗拱 - 五铺作
function FoguangsiDouGong({ hovered, onHover }: { hovered: string | null; onHover: (id: string | null) => void }) {
  return (
    <group>
      {/* 栌斗 */}
      <mesh
        position={[0, 0.25, 0]}
        castShadow
        onPointerOver={() => onHover('fc-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[0.8, 0.5, 0.8]} />
        <meshStandardMaterial 
          color={hovered === 'fc-dou' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 泥道拱 */}
      <mesh
        position={[0.6, 0.5, 0]}
        castShadow
        onPointerOver={() => onHover('fc-gong1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.2, 0.2, 0.15]} />
        <meshStandardMaterial 
          color={hovered === 'fc-gong1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第一杪）*/}
      <mesh
        position={[0, 0.5, 0.5]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('fc-qiao1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.22, 0.18]} />
        <meshStandardMaterial 
          color={hovered === 'fc-qiao1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 小斗 */}
      <mesh position={[0.6, 0.6, 0]} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.4]} />
        <meshStandardMaterial color={WOOD_COLORS.songmu.main} roughness={0.8} metalness={0.1} />
      </mesh>

      {/* 慢拱 */}
      <mesh
        position={[0.8, 0.7, 0]}
        castShadow
        onPointerOver={() => onHover('fc-gong2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.8, 0.2, 0.15]} />
        <meshStandardMaterial 
          color={hovered === 'fc-gong2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第二杪）*/}
      <mesh
        position={[0, 0.7, 1.0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('fc-qiao2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[2.0, 0.22, 0.18]} />
        <meshStandardMaterial 
          color={hovered === 'fc-qiao2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 扶壁栱 */}
      <mesh
        position={[-0.32, 0.46, 0]}
        rotation={[0, Math.PI / 2, 0]}
        castShadow
        onPointerOver={() => onHover('fc-tuofu')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.18, 0.12]} />
        <meshStandardMaterial 
          color={hovered === 'fc-tuofu' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 柱子 */}
      <mesh position={[0, -1.5, 0]} castShadow>
        <cylinderGeometry args={[0.3, 0.35, 3, 16]} />
        <meshStandardMaterial color={WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 独乐寺斗拱 - 七铺作
function DulesiDouGong({ hovered, onHover }: { hovered: string | null; onHover: (id: string | null) => void }) {
  return (
    <group>
      {/* 栌斗 */}
      <mesh
        position={[0, 0.225, 0]}
        castShadow
        onPointerOver={() => onHover('dl-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[0.7, 0.45, 0.7]} />
        <meshStandardMaterial 
          color={hovered === 'dl-dou' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 泥道拱 */}
      <mesh
        position={[0.5, 0.45, 0]}
        castShadow
        onPointerOver={() => onHover('dl-gong1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.0, 0.18, 0.14]} />
        <meshStandardMaterial 
          color={hovered === 'dl-gong1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第一杪）*/}
      <mesh
        position={[0, 0.45, 0.45]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('dl-qiao1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.2, 0.16]} />
        <meshStandardMaterial 
          color={hovered === 'dl-qiao1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 小斗 */}
      <mesh position={[0.5, 0.54, 0]} castShadow>
        <boxGeometry args={[0.35, 0.18, 0.35]} />
        <meshStandardMaterial color={WOOD_COLORS.songmu.main} roughness={0.8} metalness={0.1} />
      </mesh>

      {/* 慢拱 */}
      <mesh
        position={[0.65, 0.63, 0]}
        castShadow
        onPointerOver={() => onHover('dl-gong2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.18, 0.14]} />
        <meshStandardMaterial 
          color={hovered === 'dl-gong2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第二杪）*/}
      <mesh
        position={[0, 0.63, 0.8]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('dl-qiao2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.7, 0.2, 0.16]} />
        <meshStandardMaterial 
          color={hovered === 'dl-qiao2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 下昂（第一昂）*/}
      <mesh
        position={[0, 0.63, 1.2]}
        rotation={[Math.PI / 3, 0, 0]}
        castShadow
        onPointerOver={() => onHover('dl-ang1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[2.0, 0.19, 0.15]} />
        <meshStandardMaterial 
          color={hovered === 'dl-ang1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 下昂（第二昂）*/}
      <mesh
        position={[0, 0.75, 1.6]}
        rotation={[Math.PI / 3, 0, 0]}
        castShadow
        onPointerOver={() => onHover('dl-ang2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[2.2, 0.19, 0.15]} />
        <meshStandardMaterial 
          color={hovered === 'dl-ang2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 耍头 */}
      <mesh
        position={[0, 0.85, 1.9]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('dl-shuai')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.8, 0.17, 0.14]} />
        <meshStandardMaterial 
          color={hovered === 'dl-shuai' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 柱子 */}
      <mesh position={[0, -1.3, 0]} castShadow>
        <cylinderGeometry args={[0.28, 0.32, 2.7, 16]} />
        <meshStandardMaterial color={WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 应县木塔斗拱 - 九铺作
function YingxianDouGong({ hovered, onHover }: { hovered: string | null; onHover: (id: string | null) => void }) {
  return (
    <group>
      {/* 栌斗 */}
      <mesh
        position={[0, 0.2, 0]}
        castShadow
        onPointerOver={() => onHover('yx-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[0.6, 0.4, 0.6]} />
        <meshStandardMaterial 
          color={hovered === 'yx-dou' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 泥道拱 */}
      <mesh
        position={[0.45, 0.4, 0]}
        castShadow
        onPointerOver={() => onHover('yx-gong1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[0.9, 0.16, 0.12]} />
        <meshStandardMaterial 
          color={hovered === 'yx-gong1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第一杪）*/}
      <mesh
        position={[0, 0.4, 0.4]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('yx-qiao1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.2, 0.18, 0.14]} />
        <meshStandardMaterial 
          color={hovered === 'yx-qiao1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 小斗 */}
      <mesh position={[0.45, 0.48, 0]} castShadow>
        <boxGeometry args={[0.3, 0.16, 0.3]} />
        <meshStandardMaterial color={WOOD_COLORS.songmu.main} roughness={0.8} metalness={0.1} />
      </mesh>

      {/* 瓜子拱 */}
      <mesh
        position={[0.6, 0.56, 0]}
        castShadow
        onPointerOver={() => onHover('yx-gong2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.16, 0.12]} />
        <meshStandardMaterial 
          color={hovered === 'yx-gong2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 华拱（第二杪）*/}
      <mesh
        position={[0, 0.56, 0.7]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('yx-qiao2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.18, 0.14]} />
        <meshStandardMaterial 
          color={hovered === 'yx-qiao2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 下昂（第一昂）*/}
      <mesh
        position={[0, 0.56, 1.05]}
        rotation={[Math.PI / 3, 0, 0]}
        castShadow
        onPointerOver={() => onHover('yx-ang1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.8, 0.17, 0.13]} />
        <meshStandardMaterial 
          color={hovered === 'yx-ang1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 下昂（第二昂）*/}
      <mesh
        position={[0, 0.66, 1.4]}
        rotation={[Math.PI / 3, 0, 0]}
        castShadow
        onPointerOver={() => onHover('yx-ang2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[2.0, 0.17, 0.13]} />
        <meshStandardMaterial 
          color={hovered === 'yx-ang2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 耍头 */}
      <mesh
        position={[0, 0.75, 1.7]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('yx-shuai')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.6, 0.15, 0.12]} />
        <meshStandardMaterial 
          color={hovered === 'yx-shuai' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 柱子 */}
      <mesh position={[0, -1.2, 0]} castShadow>
        <cylinderGeometry args={[0.25, 0.3, 2.5, 16]} />
        <meshStandardMaterial color={WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 保国寺斗拱（北宋早期）- 复杂的七铺作
function BaoguosiDouGong({ hovered, onHover }: DougongComponentProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.3) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 栌斗（大斗）- 宽大稳重 */}
      <mesh
        position={[0, 0.15, 0]}
        castShadow
        onPointerOver={() => onHover('bg-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.2, 0.3, 1.2]} />
        <meshStandardMaterial
          color={hovered === 'bg-dou' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 泥道栱（第一层）- 双层栱 */}
      <mesh
        position={[0, 0.32, 0.2]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-nidao1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.6, 0.16, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'bg-nidao1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      <mesh
        position={[0, 0.36, 0.2]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-nidao2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.6, 0.16, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'bg-nidao2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 慢栱（第二层）- 长栱 */}
      <mesh
        position={[0, 0.45, 0.4]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-man')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.9, 0.17, 0.13]} />
        <meshStandardMaterial
          color={hovered === 'bg-man' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 瓜子栱（第三层）- 短栱 */}
      <mesh
        position={[0, 0.54, 0.6]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-gua')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.4, 0.16, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'bg-gua' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 令栱（第四层）- 最上层栱 */}
      <mesh
        position={[0, 0.63, 0.8]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-ling')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.16, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'bg-ling' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 要头（梁头）- 凸出部分 */}
      <mesh
        position={[0, 0.72, 1.0]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('bg-yaotou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.18, 0.14]} />
        <meshStandardMaterial
          color={hovered === 'bg-yaotou' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 散斗（小斗）分布在各层栱上 */}
      <mesh position={[0.6, 0.4, 0.2]} castShadow onPointerOver={() => onHover('bg-sandou1')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.18, 0.15, 0.18]} />
        <meshStandardMaterial color={hovered === 'bg-sandou1' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.6, 0.4, 0.2]} castShadow onPointerOver={() => onHover('bg-sandou2')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.18, 0.15, 0.18]} />
        <meshStandardMaterial color={hovered === 'bg-sandou2' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.5, 0.4]} castShadow onPointerOver={() => onHover('bg-sandou3')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.16, 0.14, 0.16]} />
        <meshStandardMaterial color={hovered === 'bg-sandou3' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0.7, 0.59, 0.6]} castShadow onPointerOver={() => onHover('bg-sandou4')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.16, 0.14, 0.16]} />
        <meshStandardMaterial color={hovered === 'bg-sandou4' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.7, 0.59, 0.6]} castShadow onPointerOver={() => onHover('bg-sandou5')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.16, 0.14, 0.16]} />
        <meshStandardMaterial color={hovered === 'bg-sandou5' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 善化寺斗拱（辽金时期）- 壮硕华丽的斜栱
function ShanhuasiDouGong({ hovered, onHover }: DougongComponentProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.4) * 0.12;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 栌斗（大斗）- 特大号 */}
      <mesh
        position={[0, 0.16, 0]}
        castShadow
        onPointerOver={() => onHover('sh-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.32, 1.3]} />
        <meshStandardMaterial
          color={hovered === 'sh-dou' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 正栱（主栱）- 正向华栱 */}
      <mesh
        position={[0, 0.34, 0.25]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('sh-zheng')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.8, 0.19, 0.14]} />
        <meshStandardMaterial
          color={hovered === 'sh-zheng' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 斜栱（45度方向）- 辽金特征 */}
      <mesh
        position={[0.3, 0.4, 0.45]}
        rotation={[Math.PI / 2, 0, Math.PI / 4]}
        castShadow
        onPointerOver={() => onHover('sh-xie1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.6, 0.18, 0.13]} />
        <meshStandardMaterial
          color={hovered === 'sh-xie1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      <mesh
        position={[-0.3, 0.4, 0.45]}
        rotation={[Math.PI / 2, 0, -Math.PI / 4]}
        castShadow
        onPointerOver={() => onHover('sh-xie2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.6, 0.18, 0.13]} />
        <meshStandardMaterial
          color={hovered === 'sh-xie2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 横栱（第二层）- 与正栱垂直 */}
      <mesh
        position={[0, 0.49, 0.5]}
        rotation={[Math.PI / 2, 0, Math.PI / 2]}
        castShadow
        onPointerOver={() => onHover('sh-heng')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.7, 0.17, 0.13]} />
        <meshStandardMaterial
          color={hovered === 'sh-heng' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 瓜子栱（第三层）- 三方向延伸 */}
      <mesh
        position={[0, 0.58, 0.7]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('sh-gua1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.16, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'sh-gua1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      <mesh
        position={[0.35, 0.62, 0.7]}
        rotation={[Math.PI / 2, 0, Math.PI / 4]}
        castShadow
        onPointerOver={() => onHover('sh-gua2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.4, 0.15, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'sh-gua2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      <mesh
        position={[-0.35, 0.62, 0.7]}
        rotation={[Math.PI / 2, 0, -Math.PI / 4]}
        castShadow
        onPointerOver={() => onHover('sh-gua3')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.4, 0.15, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'sh-gua3' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 昂（斜向伸出）- 华丽昂头 */}
      <mesh
        position={[0, 0.67, 0.9]}
        rotation={[Math.PI / 3.5, 0, 0]}
        castShadow
        onPointerOver={() => onHover('sh-ang')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.9, 0.17, 0.13]} />
        <meshStandardMaterial
          color={hovered === 'sh-ang' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 散斗（小斗）- 斜栱上更多小斗 */}
      <mesh position={[0.7, 0.45, 0.45]} castShadow onPointerOver={() => onHover('sh-sandou1')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.17, 0.15, 0.17]} />
        <meshStandardMaterial color={hovered === 'sh-sandou1' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.7, 0.45, 0.45]} castShadow onPointerOver={() => onHover('sh-sandou2')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.17, 0.15, 0.17]} />
        <meshStandardMaterial color={hovered === 'sh-sandou2' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0.9, 0.63, 0.7]} castShadow onPointerOver={() => onHover('sh-sandou3')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.15, 0.13, 0.15]} />
        <meshStandardMaterial color={hovered === 'sh-sandou3' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.9, 0.63, 0.7]} castShadow onPointerOver={() => onHover('sh-sandou4')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.15, 0.13, 0.15]} />
        <meshStandardMaterial color={hovered === 'sh-sandou4' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 孔庙大成殿斗拱（明清）- 精美复杂的装饰性斗拱
function KongmiaoDouGong({ hovered, onHover }: DougongComponentProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.25) * 0.08;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 栌斗（大斗）- 精细雕刻 */}
      <mesh
        position={[0, 0.14, 0]}
        castShadow
        onPointerOver={() => onHover('km-dou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.1, 0.28, 1.1]} />
        <meshStandardMaterial
          color={hovered === 'km-dou' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 翘（外伸栱）- 明清特征 */}
      <mesh
        position={[0, 0.3, 0.22]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('km-qiao1')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.4, 0.14, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-qiao1' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 瓜栱（第二翘）*/}
      <mesh
        position={[0, 0.36, 0.38]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('km-qiao2')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.5, 0.14, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-qiao2' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 万栱（第三翘）- 命名来源于万字 */}
      <mesh
        position={[0, 0.42, 0.54]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('km-qiao3')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.4, 0.14, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-qiao3' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 厢栱（第四翘）- 横向栱 */}
      <mesh
        position={[0, 0.48, 0.7]}
        rotation={[Math.PI / 2, 0, Math.PI / 2]}
        castShadow
        onPointerOver={() => onHover('km-qiao4')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.14, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-qiao4' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 撑头木（顶端支撑）*/}
      <mesh
        position={[0, 0.54, 0.82]}
        rotation={[Math.PI / 2, 0, 0]}
        castShadow
        onPointerOver={() => onHover('km-chengtou')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.1, 0.15, 0.12]} />
        <meshStandardMaterial
          color={hovered === 'km-chengtou' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 正心瓜栱（中央短栱）- 明清特有 */}
      <mesh
        position={[0, 0.32, 0]}
        rotation={[Math.PI / 2, 0, Math.PI / 2]}
        castShadow
        onPointerOver={() => onHover('km-zhengguagong')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.2, 0.13, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-zhengguagong' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 正心万栱（中央长栱）*/}
      <mesh
        position={[0, 0.38, 0]}
        rotation={[Math.PI / 2, 0, Math.PI / 2]}
        castShadow
        onPointerOver={() => onHover('km-zhengwagong')}
        onPointerOut={() => onHover(null)}
      >
        <boxGeometry args={[1.3, 0.13, 0.11]} />
        <meshStandardMaterial
          color={hovered === 'km-zhengwagong' ? WOOD_COLORS.songmu.light : WOOD_COLORS.songmu.main}
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      {/* 交互斗（十八斗）- 明清特有小斗 */}
      <mesh position={[0.65, 0.34, 0.22]} castShadow onPointerOver={() => onHover('km-shibadou1')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.15, 0.12, 0.15]} />
        <meshStandardMaterial color={hovered === 'km-shibadou1' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.65, 0.34, 0.22]} castShadow onPointerOver={() => onHover('km-shibadou2')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.15, 0.12, 0.15]} />
        <meshStandardMaterial color={hovered === 'km-shibadou2' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0.4, 0.38]} castShadow onPointerOver={() => onHover('km-shibadou3')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.13, 0.11, 0.13]} />
        <meshStandardMaterial color={hovered === 'km-shibadou3' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0.7, 0.46, 0.54]} castShadow onPointerOver={() => onHover('km-shibadou4')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.13, 0.11, 0.13]} />
        <meshStandardMaterial color={hovered === 'km-shibadou4' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[-0.7, 0.46, 0.54]} castShadow onPointerOver={() => onHover('km-shibadou5')} onPointerOut={() => onHover(null)}>
        <boxGeometry args={[0.13, 0.11, 0.13]} />
        <meshStandardMaterial color={hovered === 'km-shibadou5' ? WOOD_COLORS.huamu.light : WOOD_COLORS.huamu.main} roughness={0.8} metalness={0.1} />
      </mesh>
    </group>
  );
}

// 力传递可视化组件
function LoadPathVisualization({ dougong }: { dougong: DougongInfo }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {dougong.mechanics.loadPath.map((step, index) => {
        const angle = (index / (dougong.mechanics.loadPath.length - 1)) * Math.PI;
        const radius = 2.5;
        const y = 2.5 - (index * 0.35);
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;

        return (
          <React.Fragment key={step}>
            {/* 箭头 */}
            <mesh position={[x, y, z]}>
              <coneGeometry args={[0.1, 0.3, 8]} />
              <meshStandardMaterial 
                color="#ef4444"
                emissive="#ef4444"
                emissiveIntensity={0.3}
              />
            </mesh>
            {/* 标签 */}
            <Html position={[x, y + 0.4, z]}>
              <div className="px-2 py-1 bg-red-500 text-white text-xs rounded">
                {step}
              </div>
            </Html>
          </React.Fragment>
        );
      })}
    </group>
  );
}

// 主组件
export function DougongVisualization({ dougong }: DougongVisualizationProps) {
  const [showAnnotations, setShowAnnotations] = useState(false);
  const [showLoadPath, setShowLoadPath] = useState(false);
  const hasSupportingColumn = ['foguangsi', 'dulesi', 'yingxian'].includes(dougong.id);

  // 使用 useCallback 稳定函数引用
  const toggleAnnotations = useCallback(() => {
    setShowAnnotations(prev => !prev);
  }, []);

  const toggleLoadPath = useCallback(() => {
    setShowLoadPath(prev => !prev);
  }, []);

  const resetView = useCallback(() => {
    // 通过重新渲染来重置视图
    setShowAnnotations(true);
    setShowLoadPath(false);
  }, []);

  // 使用 useMemo 缓存标注位置
  const annotationPositions = useMemo((): Record<string, [number, number, number]> => {
    return {
      'fc-dou': [0, 0.3, 0],
      'fc-gong1': [0.5, 0.5, 0],
      'fc-qiao1': [0, 0.6, 0.5],
      'fc-gong2': [0.7, 0.7, 0],
      'fc-qiao2': [0, 0.8, 0.7],
      'fc-tuofu': [-0.3, 0.5, 0],
      'dl-dou': [0, 0.3, 0],
      'dl-gong1': [0.4, 0.5, 0.2],
      'dl-qiao1': [0, 0.55, 0.4],
      'dl-gong2': [0.6, 0.7, 0.3],
      'dl-ang1': [0, 0.7, 0.8],
      'dl-ang2': [0, 0.85, 1.2],
      'dl-shuai': [0, 0.9, 1.5],
      'yx-dou': [0, 0.35, 0],
      'yx-qiao1': [0, 0.5, 0.5],
      'yx-qiao2': [0, 0.7, 0.9],
      'yx-ang1': [0, 0.75, 1.3],
      'yx-ang2': [0, 0.85, 1.6],
      'yx-shuai': [0, 0.9, 1.9],
      'yx-timugong': [0, 0.55, 0.7],
      'bg-dou': [0, 0.3, 0],
      'bg-nidao1': [0, 0.4, 0.3],
      'bg-nidao2': [0, 0.44, 0.3],
      'bg-man': [0, 0.55, 0.5],
      'bg-gua': [0, 0.65, 0.7],
      'bg-ling': [0, 0.75, 0.9],
      'bg-yaotou': [0, 0.85, 1.1],
      'bg-sandou1': [0.7, 0.45, 0.3],
      'bg-sandou2': [-0.7, 0.45, 0.3],
      'bg-sandou3': [0, 0.55, 0.5],
      'bg-sandou4': [0.8, 0.65, 0.7],
      'bg-sandou5': [-0.8, 0.65, 0.7],
      'sh-dou': [0, 0.3, 0],
      'sh-zheng': [0, 0.45, 0.3],
      'sh-xie1': [0.4, 0.5, 0.5],
      'sh-xie2': [-0.4, 0.5, 0.5],
      'sh-heng': [0, 0.6, 0.6],
      'sh-gua1': [0, 0.7, 0.8],
      'sh-gua2': [0.4, 0.75, 0.8],
      'sh-gua3': [-0.4, 0.75, 0.8],
      'sh-ang': [0, 0.8, 1.0],
      'sh-sandou1': [0.8, 0.55, 0.5],
      'sh-sandou2': [-0.8, 0.55, 0.5],
      'sh-sandou3': [1.0, 0.73, 0.8],
      'sh-sandou4': [-1.0, 0.73, 0.8],
      'km-dou': [0, 0.28, 0],
      'km-qiao1': [0, 0.38, 0.3],
      'km-qiao2': [0, 0.45, 0.45],
      'km-qiao3': [0, 0.52, 0.6],
      'km-qiao4': [0, 0.58, 0.75],
      'km-chengtou': [0, 0.64, 0.9],
      'km-zhengguagong': [0.8, 0.4, 0],
      'km-zhengwagong': [0.9, 0.48, 0],
      'km-shibadou1': [0.75, 0.4, 0.3],
      'km-shibadou2': [-0.75, 0.4, 0.3],
      'km-shibadou3': [0, 0.48, 0.45],
      'km-shibadou4': [0.85, 0.54, 0.6],
      'km-shibadou5': [-0.85, 0.54, 0.6],
    };
  }, []);

  return (
    <div className="w-full h-[600px] relative">
      <Canvas
        camera={{ position: hasSupportingColumn ? [3.5, 2.4, 4.3] : [3.2, 2.35, 3.9], fov: 42 }}
        shadows
        dpr={[1, 1.5]}
        frameloop="demand"
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.08,
        }}
      >
        <SceneErrorBoundary>
          <Suspense fallback={null}>
            {/* 灯光 */}
            <hemisphereLight args={['#fff1da', '#4b3728', 0.72]} />
            <ambientLight intensity={0.34} color="#f5eee5" />
            <directionalLight
              position={[6, 11, 7]}
              intensity={2.15}
              castShadow
              shadow-mapSize-width={2048}
              shadow-mapSize-height={2048}
              shadow-camera-near={0.5}
              shadow-camera-far={50}
              shadow-camera-left={-7}
              shadow-camera-right={7}
              shadow-camera-top={7}
              shadow-camera-bottom={-7}
              shadow-bias={-0.0002}
              shadow-normalBias={0.025}
              shadow-radius={2.5}
              color="#fff3e2"
            />
            <pointLight position={[-5, 4.5, -5]} intensity={18} distance={16} decay={2} color="#bcd4ee" />
            <pointLight position={[2.5, 2.2, -4]} intensity={7} distance={12} decay={2} color="#ffca93" />

            {/* 网格 */}
            <Grid
              args={[10, 10]}
              cellSize={1}
              cellThickness={0.5}
              cellColor="#444444"
              sectionSize={2}
              sectionThickness={1}
              sectionColor="#666666"
              fadeDistance={25}
              fadeStrength={1}
              followCamera={false}
              infiniteGrid={true}
              position={[0, hasSupportingColumn ? -3.02 : -0.02, 0]}
            />

            {/* 斗拱模型 */}
            <DougongModel 
              dougong={dougong} 
              showAnnotations={showAnnotations}
              annotationPositions={annotationPositions}
            />

            {/* 力传递路径 */}
            {showLoadPath && <LoadPathVisualization dougong={dougong} />}

            {/* 控制器 */}
            <OrbitControls
              enablePan={true}
              enableZoom={true}
              enableRotate={true}
              minDistance={2}
              maxDistance={10}
              maxPolarAngle={Math.PI / 2.05}
              target={[0, hasSupportingColumn ? -0.45 : 0.55, 0]}
              enableDamping
              dampingFactor={0.07}
              rotateSpeed={0.55}
              zoomSpeed={0.75}
            />
          </Suspense>
        </SceneErrorBoundary>
      </Canvas>

      {/* 控制面板 */}
      <div className="absolute top-4 left-4 space-y-2">
        <Button
          size="sm"
          variant={showAnnotations ? "default" : "outline"}
          onClick={() => setShowAnnotations(!showAnnotations)}
        >
          <Info className="w-4 h-4 mr-2" />
          构件标注
        </Button>
        <Button
          size="sm"
          variant={showLoadPath ? "default" : "outline"}
          onClick={() => setShowLoadPath(!showLoadPath)}
        >
          <RotateCcw className="w-4 h-4 mr-2" />
          力传递路径
        </Button>
      </div>
    </div>
  );
}
