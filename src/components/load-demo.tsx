'use client';

import { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';

// 力箭头
function ForceArrow({ origin, direction, color, label, visible }: {
  origin: [number, number, number];
  direction: [number, number, number];
  color: string;
  label: string;
  visible: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const [progress, setProgress] = useState(0);

  useFrame((_, delta) => {
    if (visible && groupRef.current) {
      setProgress(p => Math.min(p + delta * 0.5, 1));
    }
  });

  if (!visible) return null;

  const len = 1.5 * progress;
  const dir = new THREE.Vector3(direction[0], direction[1], direction[2]).normalize();
  const originVec = new THREE.Vector3(origin[0], origin[1], origin[2]);
  const end = originVec.clone().add(dir.clone().multiplyScalar(len));

  return (
    <group ref={groupRef}>
      {/* 箭头杆 */}
      <mesh position={[
        (origin[0] + end.x) / 2,
        (origin[1] + end.y) / 2,
        (origin[2] + end.z) / 2
      ]} quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        dir
      )}>
        <cylinderGeometry args={[0.04, 0.04, len, 8]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
      {/* 箭头头 */}
      <mesh position={[end.x, end.y, end.z]} quaternion={new THREE.Quaternion().setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        dir
      )}>
        <coneGeometry args={[0.12, 0.2, 8]} />
        <meshStandardMaterial color={color} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

// 斗拱简化模型
function DougongModel({ loadLevel }: { loadLevel: number }) {
  return (
    <group>
      {/* 柱子 */}
      <mesh position={[0, -0.5, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.5, 8]} />
        <meshStandardMaterial color="#8b7355" roughness={0.8} />
      </mesh>
      {/* 大斗 */}
      <mesh position={[0, 0.3, 0]} castShadow>
        <boxGeometry args={[0.6, 0.15, 0.6]} />
        <meshStandardMaterial color="#8b7355" roughness={0.7} />
      </mesh>
      {/* 拱 */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[0.8, 0.1, 0.3]} />
        <meshStandardMaterial color="#9a8060" roughness={0.7} />
      </mesh>
      {/* 泥道拱 */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <boxGeometry args={[0.6, 0.1, 0.4]} />
        <meshStandardMaterial color="#a89070" roughness={0.7} />
      </mesh>
      {/* 屋顶 */}
      <mesh position={[0, 1.0 + loadLevel * 0.02, 0]} rotation={[0, 0, 0]} castShadow>
        <coneGeometry args={[0.8, 0.3, 4]} />
        <meshStandardMaterial color="#6a5a4a" roughness={0.9} />
      </mesh>
      {/* 荷载指示 */}
      <mesh position={[0, 1.3 + loadLevel * 0.02, 0]}>
        <boxGeometry args={[0.5, 0.05 + loadLevel * 0.1, 0.5]} />
        <meshStandardMaterial
          color={loadLevel > 0.6 ? '#ff6b6b' : '#ffd700'}
          transparent
          opacity={0.6}
        />
      </mesh>
    </group>
  );
}

export default function LoadDemo() {
  const [loadLevel, setLoadLevel] = useState(0);
  const [showArrows, setShowArrows] = useState(false);

  return (
    <div className="relative w-full h-full">
      <Canvas shadows camera={{ position: [3, 2, 4], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={0.6} castShadow />
        <DougongModel loadLevel={loadLevel} />
        {/* 力箭头 */}
        <ForceArrow
          origin={[0, 1.2 + loadLevel * 0.02, 0.5]}
          direction={[0, -0.5, 0.1]}
          color="#ff6b6b"
          label="屋顶荷载"
          visible={showArrows && loadLevel > 0}
        />
        <ForceArrow
          origin={[0.3, 0.5, 0]}
          direction={[0.2, -0.5, 0]}
          color="#ffd700"
          label="分叉传力"
          visible={showArrows && loadLevel > 0.3}
        />
        <ForceArrow
          origin={[-0.3, 0.5, 0]}
          direction={[-0.2, -0.5, 0]}
          color="#ffd700"
          label="分叉传力"
          visible={showArrows && loadLevel > 0.3}
        />
        <ForceArrow
          origin={[0, 0.3, 0.3]}
          direction={[0, -0.5, 0.1]}
          color="#4a9a4a"
          label="传到柱子"
          visible={showArrows && loadLevel > 0.5}
        />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>

      {/* 控制面板 */}
      <div className="absolute bottom-4 left-0 right-0 px-4 z-10">
        <div className="max-w-sm mx-auto bg-black/70 backdrop-blur-sm rounded-lg p-4">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-white/70 text-xs whitespace-nowrap">荷载</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={loadLevel}
              onChange={(e) => {
                setLoadLevel(parseFloat(e.target.value));
                setShowArrows(true);
              }}
              className="flex-1 h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, #ffd700 ${loadLevel * 100}%, #333 ${loadLevel * 100}%)`,
              }}
            />
            <span className="text-white/70 text-xs w-8 text-right">{Math.round(loadLevel * 100)}%</span>
          </div>
          <div className="flex gap-2 text-xs text-white/60">
            <span>🏗️ 屋顶重量</span>
            <span className="text-red-400">→</span>
            <span className="text-yellow-400">斗拱分叉</span>
            <span className="text-red-400">→</span>
            <span className="text-green-400">柱子承重</span>
          </div>
          <p className="text-white/50 text-xs mt-2">
            拖动滑块增加荷载，观察斗拱如何将屋顶重量层层传递到柱子
          </p>
        </div>
      </div>
    </div>
  );
}