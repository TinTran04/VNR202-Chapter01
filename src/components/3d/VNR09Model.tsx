import { useRef } from 'react';
import { Float } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import type { GroupProps } from '@react-three/fiber';
import * as THREE from 'three';

type VNR09ModelProps = GroupProps & {
  alert?: boolean;
  stabilized?: boolean;
};

function emissiveGold(stabilized?: boolean, alert?: boolean) {
  if (alert) return '#fb5b45';
  return stabilized ? '#ffe8a3' : '#f6c453';
}

export function VNR09Model({ alert = false, stabilized = false, ...props }: VNR09ModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.MeshStandardMaterial>(null);
  const gloveRef = useRef<THREE.Group>(null);
  const baseY = Array.isArray(props.position) ? Number(props.position[1] || 0) : 0;
  const glow = emissiveGold(stabilized, alert);

  useFrame((state) => {
    const elapsed = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.y = baseY + Math.sin(elapsed * 1.6) * 0.025;
      groupRef.current.rotation.z = Math.sin(elapsed * 0.9) * (alert ? 0.018 : 0.006);
    }

    if (gloveRef.current) {
      gloveRef.current.rotation.y = elapsed * 0.8;
      gloveRef.current.position.y = 0.72 + Math.sin(elapsed * 2.2) * 0.035;
    }

    if (coreRef.current) {
      coreRef.current.emissiveIntensity = (stabilized ? 1.25 : alert ? 0.55 : 0.82) + Math.sin(elapsed * 3.1) * 0.12;
    }
  });

  return (
    <group ref={groupRef} {...props}>
      <Float speed={1.1} rotationIntensity={0.018} floatIntensity={0.035}>
        <group scale={[0.92, 1.05, 0.92]}>
          <mesh position={[0, 1.83, 0]} castShadow>
            <sphereGeometry args={[0.28, 48, 48]} />
            <meshPhysicalMaterial color="#d7b18d" roughness={0.5} clearcoat={0.15} />
          </mesh>

          <mesh position={[0, 1.9, 0.16]} castShadow>
            <boxGeometry args={[0.46, 0.08, 0.045]} />
            <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={1.2} roughness={0.28} />
          </mesh>
          <mesh position={[0, 2.03, -0.02]} castShadow>
            <sphereGeometry args={[0.31, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.72]} />
            <meshPhysicalMaterial color="#090b12" roughness={0.78} />
          </mesh>

          <mesh position={[0, 1.18, 0]} castShadow>
            <capsuleGeometry args={[0.26, 0.78, 20, 32]} />
            <meshPhysicalMaterial color="#151b27" roughness={0.62} clearcoat={0.08} />
          </mesh>
          <mesh position={[0, 1.3, 0.24]} castShadow>
            <boxGeometry args={[0.52, 0.34, 0.07]} />
            <meshPhysicalMaterial color="#f2f3ef" roughness={0.54} metalness={0.06} />
          </mesh>
          <mesh position={[0, 1.34, 0.29]} castShadow>
            <octahedronGeometry args={[0.12, 0]} />
            <meshStandardMaterial ref={coreRef} color={glow} emissive={glow} emissiveIntensity={0.9} roughness={0.25} />
          </mesh>

          <mesh position={[-0.22, 1.04, 0.18]} rotation={[0.05, 0, 0.08]} castShadow>
            <boxGeometry args={[0.14, 0.92, 0.045]} />
            <meshPhysicalMaterial color="#0c1018" roughness={0.7} />
          </mesh>
          <mesh position={[0.22, 1.04, 0.18]} rotation={[0.05, 0, -0.08]} castShadow>
            <boxGeometry args={[0.14, 0.92, 0.045]} />
            <meshPhysicalMaterial color="#0c1018" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.76, -0.08]} castShadow>
            <boxGeometry args={[0.64, 0.72, 0.065]} />
            <meshPhysicalMaterial color="#101622" roughness={0.76} />
          </mesh>

          <mesh position={[-0.38, 1.5, 0.01]} rotation={[0, 0, 0.16]} castShadow>
            <boxGeometry args={[0.28, 0.16, 0.36]} />
            <meshPhysicalMaterial color="#222b3a" roughness={0.58} metalness={0.1} />
          </mesh>
          <mesh position={[0.38, 1.5, 0.01]} rotation={[0, 0, -0.16]} castShadow>
            <boxGeometry args={[0.28, 0.16, 0.36]} />
            <meshPhysicalMaterial color="#222b3a" roughness={0.58} metalness={0.1} />
          </mesh>

          <group position={[-0.54, 1.03, 0.02]} rotation={[0, 0, 0.2]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.55, 14, 18]} />
              <meshPhysicalMaterial color="#151b27" roughness={0.68} />
            </mesh>
            <mesh position={[-0.05, -0.38, 0.06]} castShadow>
              <sphereGeometry args={[0.08, 20, 20]} />
              <meshStandardMaterial color={glow} emissive={glow} emissiveIntensity={0.7} roughness={0.32} />
            </mesh>
          </group>

          <group position={[0.56, 1.04, 0.02]} rotation={[0, 0, -0.3]}>
            <mesh castShadow>
              <capsuleGeometry args={[0.07, 0.5, 14, 18]} />
              <meshPhysicalMaterial color="#151b27" roughness={0.68} />
            </mesh>
            <group ref={gloveRef} position={[0.02, -0.36, 0.18]}>
              <mesh>
                <torusGeometry args={[0.2, 0.009, 12, 64]} />
                <meshBasicMaterial color={glow} transparent opacity={0.88} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <circleGeometry args={[0.16, 48]} />
                <meshBasicMaterial color={glow} transparent opacity={0.16} side={THREE.DoubleSide} />
              </mesh>
            </group>
          </group>

          <mesh position={[-0.13, 0.33, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.56, 14, 18]} />
            <meshPhysicalMaterial color="#111827" roughness={0.82} />
          </mesh>
          <mesh position={[0.13, 0.33, 0]} castShadow>
            <capsuleGeometry args={[0.085, 0.56, 14, 18]} />
            <meshPhysicalMaterial color="#111827" roughness={0.82} />
          </mesh>
          <mesh position={[-0.13, -0.02, 0.08]} castShadow>
            <boxGeometry args={[0.18, 0.1, 0.32]} />
            <meshPhysicalMaterial color="#06080d" roughness={0.42} clearcoat={0.35} />
          </mesh>
          <mesh position={[0.13, -0.02, 0.08]} castShadow>
            <boxGeometry args={[0.18, 0.1, 0.32]} />
            <meshPhysicalMaterial color="#06080d" roughness={0.42} clearcoat={0.35} />
          </mesh>

          <mesh position={[0.38, 0.78, -0.07]} rotation={[0, 0, -0.08]} castShadow>
            <boxGeometry args={[0.16, 0.42, 0.12]} />
            <meshPhysicalMaterial color="#2a1f10" roughness={0.72} />
          </mesh>
        </group>
      </Float>
    </group>
  );
}
