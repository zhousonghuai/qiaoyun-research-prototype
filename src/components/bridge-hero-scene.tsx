'use client';

import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';

import { ZhaozhouBridge } from '@/components/bridge-visualization';
import { SceneErrorBoundary } from '@/components/error-boundary';

interface BridgeHeroSceneProps {
  autoRotate: boolean;
  frameloop: 'always' | 'demand';
}

export default function BridgeHeroScene({
  autoRotate,
  frameloop,
}: BridgeHeroSceneProps) {
  return (
    <SceneErrorBoundary>
      <Suspense fallback={<div className="h-full bg-slate-900" aria-hidden="true" />}>
        <Canvas
          shadows
          frameloop={frameloop}
          camera={{ position: [19.5, 11.5, 21.5], fov: 38 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, powerPreference: 'high-performance' }}
        >
          <color attach="background" args={['#101a24']} />
          <fog attach="fog" args={['#101a24', 26, 52]} />
          <hemisphereLight args={['#d7e8f7', '#4a3b2f', 0.75]} />
          <ambientLight intensity={0.3} />
          <directionalLight
            position={[12, 16, 10]}
            intensity={2.2}
            color="#fff3df"
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
            shadow-camera-left={-16}
            shadow-camera-right={16}
            shadow-camera-top={12}
            shadow-camera-bottom={-12}
            shadow-bias={-0.0004}
          />
          <pointLight
            position={[-8, 5, -8]}
            intensity={24}
            distance={26}
            decay={2}
            color="#91bfe9"
          />
          <group position={[0, 0.5, 0]}>
            <ZhaozhouBridge />
          </group>
          <ContactShadows
            position={[0, -0.25, 0]}
            opacity={0.44}
            scale={38}
            blur={2.6}
            far={10}
          />
          <OrbitControls
            makeDefault
            target={[0, 1.4, 0]}
            enablePan={false}
            enableDamping
            dampingFactor={0.06}
            minDistance={16}
            maxDistance={36}
            minPolarAngle={0.62}
            maxPolarAngle={1.42}
            autoRotate={autoRotate}
            autoRotateSpeed={0.48}
          />
        </Canvas>
      </Suspense>
    </SceneErrorBoundary>
  );
}
