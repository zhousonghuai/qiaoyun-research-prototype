'use client';

/**
 * 斗拱榫卯3D可视化组件
 * DouGong Mortise Tenon 3D Visualization
 */

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { DougongInfo } from '@/types/dougong';

interface DougongMortiseTenonVisualizationProps {
  dougong: DougongInfo;
  showExploded?: boolean;
}

// 木材质颜色
const WOOD_COLORS = {
  huamu: '#8b7355',
  songmu: '#a08868',
  dark: '#6b5545',
  light: '#c0a888',
};

// 简单的榫卯3D模型
function MortiseTenonModel({ showExploded }: { showExploded: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const explodeDistance = showExploded ? 0.5 : 0;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 构件A - 带榫头 */}
      <group position={[0.5 + explodeDistance * 0.8, 0, 0]}>
        {/* 主体 */}
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.songmu}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        {/* 榫头（燕尾形）*/}
        <mesh position={[0.8, 0, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.25, 0.6, 4]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.huamu}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* 构件B - 带榫眼 */}
      <group position={[-0.5 - explodeDistance * 0.8, 0, 0]}>
        {/* 主体 */}
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.huamu}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        {/* 榫眼（燕尾形）- 用半透明材质表示 */}
        <mesh position={[-0.6, 0, 0]}>
          <cylinderGeometry args={[0.18, 0.28, 0.65, 4]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            transparent
            opacity={0.4}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* 连接示意线 */}
      {showExploded && (
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 1.5, 8]} />
          <meshStandardMaterial 
            color="#ef4444"
            emissive="#ef4444"
            emissiveIntensity={0.3}
          />
        </mesh>
      )}
    </group>
  );
}

// 直榫模型
function StraightTenonModel({ showExploded }: { showExploded: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const explodeDistance = showExploded ? 0.5 : 0;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 构件A - 带直榫 */}
      <group position={[0.5 + explodeDistance * 0.8, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial color={WOOD_COLORS.songmu} roughness={0.8} metalness={0.1} />
        </mesh>
        {/* 直榫 */}
        <mesh position={[0.8, 0, 0]} castShadow>
          <boxGeometry args={[0.6, 0.4, 0.4]} />
          <meshStandardMaterial color={WOOD_COLORS.huamu} roughness={0.8} metalness={0.1} />
        </mesh>
      </group>

      {/* 构件B - 带直眼 */}
      <group position={[-0.5 - explodeDistance * 0.8, 0, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial color={WOOD_COLORS.huamu} roughness={0.8} metalness={0.1} />
        </mesh>
        {/* 直眼 */}
        <mesh position={[-0.6, 0, 0]}>
          <boxGeometry args={[0.65, 0.45, 0.45]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            transparent
            opacity={0.4}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
}

// 斜榫模型
function AngledTenonModel({ showExploded }: { showExploded: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const explodeDistance = showExploded ? 0.5 : 0;

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 构件A - 带斜榫 */}
      <group position={[0.3 + explodeDistance * 0.6, 0.3 + explodeDistance * 0.6, 0]} rotation={[0, 0, Math.PI / 6]}>
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial color={WOOD_COLORS.songmu} roughness={0.8} metalness={0.1} />
        </mesh>
        {/* 斜榫 */}
        <mesh position={[0.8, 0, 0]} rotation={[0, 0, -Math.PI / 6]} castShadow>
          <boxGeometry args={[0.6, 0.4, 0.4]} />
          <meshStandardMaterial color={WOOD_COLORS.huamu} roughness={0.8} metalness={0.1} />
        </mesh>
      </group>

      {/* 构件B - 带斜眼 */}
      <group position={[-0.3 - explodeDistance * 0.6, -0.3 - explodeDistance * 0.6, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.5, 0.8, 0.8]} />
          <meshStandardMaterial color={WOOD_COLORS.huamu} roughness={0.8} metalness={0.1} />
        </mesh>
        {/* 斜眼 */}
        <mesh position={[-0.6, 0, 0]} rotation={[0, 0, Math.PI / 6]}>
          <boxGeometry args={[0.65, 0.45, 0.45]} />
          <meshStandardMaterial 
            color={WOOD_COLORS.dark}
            transparent
            opacity={0.4}
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
      </group>
    </group>
  );
}

export function DougongMortiseTenonVisualization({ 
  dougong, 
  showExploded = false 
}: DougongMortiseTenonVisualizationProps) {
  const mortiseTypes = dougong.mortiseTenon.types;

  // 根据榫卯类型选择模型
  const getModel = () => {
    if (mortiseTypes.includes('斜榫')) {
      return <AngledTenonModel showExploded={showExploded} />;
    } else if (mortiseTypes.includes('直榫')) {
      return <StraightTenonModel showExploded={showExploded} />;
    } else {
      return <MortiseTenonModel showExploded={showExploded} />;
    }
  };

  return (
    <div className="w-full h-[400px] relative">
      <Canvas
        camera={{ position: [3, 2, 4], fov: 50 }}
        shadows
        gl={{ antialias: true }}
      >
        {/* 灯光 */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[5, 10, 5]}
          intensity={0.8}
          castShadow
          shadow-mapSize-width={1024}
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, 5, -5]} intensity={0.3} />

        {/* 榫卯模型 */}
        {getModel()}

        {/* 控制器 */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2}
          maxDistance={8}
        />
      </Canvas>

      {/* 标签 */}
      <div className="absolute bottom-4 left-4 right-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 text-sm">
        <div className="font-bold mb-2">榫卯连接方式</div>
        <div className="text-muted-foreground">
          {mortiseTypes.join('、')}
        </div>
        {showExploded && (
          <div className="text-primary mt-2 text-xs">
            榫头（红色）与榫眼（透明）分离展示
          </div>
        )}
      </div>
    </div>
  );
}
