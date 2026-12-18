import { Canvas, useFrame } from '@react-three/fiber';
import { Float, ContactShadows, Environment } from '@react-three/drei';
import { useRef } from 'react';

function Vessel() {
  const mesh = useRef();
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    mesh.current.rotation.y = Math.sin(t * 0.6) * 0.4;
    mesh.current.position.y = Math.sin(t * 1.2) * 0.08;
  });

  return (
    <group ref={mesh} position={[0, -0.2, 0]}>
      <mesh castShadow>
        <capsuleGeometry args={[0.72, 1.3, 16, 32]} />
        <meshPhysicalMaterial
          color="#3B241B"
          roughness={0.25}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.15}
        />
      </mesh>
      <mesh position={[0, 1.12, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.38, 0.28, 32]} />
        <meshStandardMaterial color="#8EC5FF" roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.16, 0.22, 0.34, 24]} />
        <meshStandardMaterial color="#3B241B" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.05, 0.72]}>
        <boxGeometry args={[0.52, 0.72, 0.03]} />
        <meshStandardMaterial color="#F2E8DA" roughness={0.8} />
      </mesh>
    </group>
  );
}

export default function Product3D() {
  return (
    <Canvas camera={{ position: [0, 0.6, 4.6], fov: 38 }} shadows>
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 4]} intensity={1.6} castShadow />
      <pointLight position={[-4, 2, -2]} color="#8EC5FF" intensity={2.2} />
      <Float speed={1.5} rotationIntensity={0.25} floatIntensity={0.4}>
        <Vessel />
      </Float>
      <ContactShadows position={[0, -1.65, 0]} opacity={0.35} scale={7} blur={2.4} color="#3B241B" />
      <Environment preset="studio" />
    </Canvas>
  );
}