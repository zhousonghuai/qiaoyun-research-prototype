// Three.js JSX types for @react-three/fiber
// This file extends the JSX namespace to include Three.js elements
/* eslint-disable @typescript-eslint/no-explicit-any */

export {};

declare global {
  namespace JSX {
    interface IntrinsicElements {
      // Three.js primitives
      mesh: any;
      group: any;
      // Lights
      ambientLight: any;
      directionalLight: any;
      pointLight: any;
      hemisphereLight: any;
      spotLight: any;
      // Geometries
      boxGeometry: any;
      sphereGeometry: any;
      cylinderGeometry: any;
      planeGeometry: any;
      coneGeometry: any;
      octahedronGeometry: any;
      torusGeometry: any;
      edgesGeometry: any;
      // Materials
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      meshPhongMaterial: any;
      meshLambertMaterial: any;
      lineBasicMaterial: any;
      // Controls
      orbitControls: any;
      // Instanced
      instancedMesh: any;
    }
  }
}
