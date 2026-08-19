import { useRef } from 'react';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { gatePresets } from './GateEffects';
import { chapterSceneProfiles } from './chapterSceneProfiles';
import type { ChapterNumber } from '../../stores/useGameStore';
import type { Vec3 } from './chapterSceneProfiles';

type GateChamberProps = {
  chapter: ChapterNumber;
  alert: boolean;
  stabilized: boolean;
};

type SceneProps = {
  chapter: ChapterNumber;
  color: string;
  secondary: string;
  alert: boolean;
  ringRef: React.RefObject<THREE.Group | null>;
};

function Beam({ from, to, color, width = 0.018, opacity = 0.58 }: { from: Vec3; to: Vec3; color: string; width?: number; opacity?: number }) {
  const start = new THREE.Vector3(...from);
  const end = new THREE.Vector3(...to);
  const direction = new THREE.Vector3().subVectors(end, start);
  const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  const quaternion = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.clone().normalize());

  return (
    <mesh position={midpoint.toArray()} quaternion={quaternion}>
      <cylinderGeometry args={[width, width, direction.length(), 12]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function PortalRing({ ringRef, color, secondary, position, rotation = [0, 0, 0], scale = 1 }: {
  ringRef: React.RefObject<THREE.Group | null>;
  color: string;
  secondary: string;
  position: Vec3;
  rotation?: Vec3;
  scale?: number;
}) {
  return (
    <group ref={ringRef} position={position} rotation={rotation} scale={scale}>
      <mesh>
        <torusGeometry args={[1.42, 0.04, 20, 128]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.9} roughness={0.25} metalness={0.32} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.014, 12, 96]} />
        <meshBasicMaterial color={secondary} transparent opacity={0.36} />
      </mesh>
      <mesh>
        <circleGeometry args={[1.14, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.13} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function SceneTitle({ chapter, color }: { chapter: ChapterNumber; color: string }) {
  const preset = gatePresets[chapter];
  const position = chapterSceneProfiles[chapter].titlePosition;

  return (
    <>
      <Text position={position} fontSize={0.22} maxWidth={3.8} textAlign="center" color={color} anchorX="center" anchorY="middle" outlineWidth={0.014} outlineColor="#020308">
        {preset.title}
      </Text>
      <Text position={[position[0], position[1] - 0.34, position[2]]} fontSize={0.105} maxWidth={3.6} textAlign="center" color="#dbeafe" anchorX="center" anchorY="middle" outlineWidth={0.008} outlineColor="#020308">
        {preset.subtitle}
      </Text>
    </>
  );
}

function GroundPlane({ color, size = [10, 8], position = [0, -0.2, 0], opacity = 1 }: { color: string; size?: [number, number]; position?: Vec3; opacity?: number }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={position} receiveShadow>
      <planeGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.86} metalness={0.08} transparent={opacity < 1} opacity={opacity} />
    </mesh>
  );
}

function PortalForChapter({ chapter, ringRef, color, secondary, rotation = [0, 0, 0], scale = 1 }: {
  chapter: ChapterNumber;
  ringRef: React.RefObject<THREE.Group | null>;
  color: string;
  secondary: string;
  rotation?: Vec3;
  scale?: number;
}) {
  return (
    <>
      <PortalRing ringRef={ringRef} color={color} secondary={secondary} position={chapterSceneProfiles[chapter].portalPosition} rotation={rotation} scale={scale} />
      <SceneTitle chapter={chapter} color={color} />
    </>
  );
}

function ColonialArchiveVault({ chapter, color, secondary, alert, ringRef }: SceneProps) {
  const shelves: Vec3[] = [[-3.7, 1.2, -0.65], [-3.7, 1.2, -2.55], [3.7, 1.2, -0.65], [3.7, 1.2, -2.55]];
  const mapCracks: Array<[Vec3, Vec3]> = [
    [[-1.65, 1.9, -3.08], [-0.4, 1.15, -3.02]],
    [[-0.4, 1.15, -3.02], [0.72, 2.1, -3.03]],
    [[0.72, 2.1, -3.03], [1.55, 1.24, -3.02]],
  ];

  return (
    <group>
      <GroundPlane color="#0a0b10" size={[8.2, 7.2]} position={[0, -0.2, -0.8]} />
      <mesh position={[0, 1.42, -3.2]} receiveShadow>
        <boxGeometry args={[7.9, 3.25, 0.25]} />
        <meshStandardMaterial color="#17120e" roughness={0.72} metalness={0.12} />
      </mesh>
      <mesh position={[0, 1.52, -3.02]}>
        <planeGeometry args={[3.9, 2.2]} />
        <meshStandardMaterial color="#3a2e1d" emissive={alert ? '#51140c' : '#21190f'} emissiveIntensity={0.54} roughness={0.6} />
      </mesh>
      {mapCracks.map(([from, to], index) => (
        <Beam key={index} from={from} to={to} color={alert ? '#fb5b45' : secondary} width={0.012} opacity={0.72} />
      ))}
      {[-3.95, 3.95].map((x) => (
        <mesh key={x} position={[x, 1.35, -1.65]} castShadow>
          <boxGeometry args={[0.42, 3.1, 3.9]} />
          <meshStandardMaterial color="#26201c" roughness={0.66} />
        </mesh>
      ))}
      {shelves.map((position, index) => (
        <group key={index} position={position} rotation={[0, position[0] > 0 ? -0.1 : 0.1, 0]}>
          <mesh castShadow>
            <boxGeometry args={[0.42, 1.85, 1.45]} />
            <meshStandardMaterial color="#332820" roughness={0.68} />
          </mesh>
          {[0, 1, 2].map((row) => (
            <mesh key={row} position={[0, -0.54 + row * 0.52, 0.02]}>
              <boxGeometry args={[0.48, 0.05, 1.36]} />
              <meshBasicMaterial color={row === 1 ? color : '#6b5b45'} transparent opacity={0.75} />
            </mesh>
          ))}
        </group>
      ))}
      {[-2.1, -1.25, 1.38, 2.16].map((x, index) => (
        <mesh key={x} position={[x, 0.95 + index * 0.16, -1.45]} rotation={[0.18, 0.05 * index, index * 0.5]} castShadow>
          <boxGeometry args={[0.72, 0.5, 0.04]} />
          <meshStandardMaterial color={index % 2 ? '#d7dce4' : color} emissive={index % 2 ? '#000000' : color} emissiveIntensity={0.2} roughness={0.56} />
        </mesh>
      ))}
      <PortalForChapter chapter={chapter} ringRef={ringRef} color={color} secondary={secondary} scale={0.94} />
    </group>
  );
}

function OceanVoyageDeck({ chapter, color, secondary, alert, ringRef }: SceneProps) {
  const route: Vec3[] = [[-3.8, 0.18, 1.1], [-2.65, 0.34, -0.2], [-1.12, 0.22, -1.1], [0.3, 0.48, -1.85], [1.42, 0.34, -2.42], [2.65, 0.72, -2.92]];

  return (
    <group>
      <GroundPlane color="#03131d" size={[10, 9]} position={[0, -0.24, -0.75]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.16, -0.4]}>
        <planeGeometry args={[10, 8]} />
        <meshStandardMaterial color="#06344a" emissive="#0b5d78" emissiveIntensity={0.18} roughness={0.38} transparent opacity={0.78} />
      </mesh>
      <group position={[-2.45, 0.05, 0.9]} rotation={[0, -0.5, 0]}>
        <mesh castShadow>
          <boxGeometry args={[2.7, 0.22, 1.15]} />
          <meshStandardMaterial color="#31241a" roughness={0.62} metalness={0.08} />
        </mesh>
        <mesh position={[1.48, 0.1, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
          <coneGeometry args={[0.62, 1.2, 4]} />
          <meshStandardMaterial color="#42301e" roughness={0.58} />
        </mesh>
        <mesh position={[-0.35, 0.82, 0]}>
          <cylinderGeometry args={[0.035, 0.04, 1.5, 12]} />
          <meshStandardMaterial color="#e5e7eb" emissive="#e5e7eb" emissiveIntensity={0.1} />
        </mesh>
        <mesh position={[-0.08, 0.92, 0.18]} rotation={[0, 0.45, 0]}>
          <planeGeometry args={[0.72, 0.86]} />
          <meshBasicMaterial color={color} transparent opacity={0.42} side={THREE.DoubleSide} />
        </mesh>
      </group>
      {route.slice(0, -1).map((point, index) => (
        <Beam key={index} from={point} to={route[index + 1]} color={alert ? '#fb5b45' : secondary} width={0.02} opacity={0.76} />
      ))}
      {route.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[index === 0 || index === route.length - 1 ? 0.14 : 0.075, 24, 24]} />
          <meshBasicMaterial color={index === route.length - 1 ? color : secondary} />
        </mesh>
      ))}
      {[[-4.2, 1.3, -2.2], [-3.4, 0.9, -3.15], [3.6, 1.1, -1.5], [4.25, 0.75, -2.8]].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[0, x > 0 ? -0.5 : 0.5, 0]}>
          <planeGeometry args={[1.15, 2.35]} />
          <meshBasicMaterial color={index % 2 ? secondary : color} transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <PortalForChapter chapter={chapter} ringRef={ringRef} color={color} secondary={secondary} rotation={[0, -0.24, 0]} scale={0.9} />
    </group>
  );
}

function DataPressCity({ chapter, color, secondary, alert, ringRef }: SceneProps) {
  const towers: Array<[number, number, number, number]> = [
    [-4.1, 0.9, -2.9, 1.8],
    [-2.85, 1.35, -3.2, 2.7],
    [-1.75, 0.8, -3.35, 1.6],
    [1.35, 1.15, -3.15, 2.3],
    [2.62, 0.92, -3.35, 1.84],
    [3.7, 1.45, -2.9, 2.9],
  ];
  const nodes: Vec3[] = [[-3.6, 2.35, -2.9], [-2.05, 1.62, -2.2], [-0.72, 2.2, -2.55], [0.9, 1.55, -2.1], [2.6, 2.22, -2.65], [3.5, 1.28, -2.1]];

  return (
    <group>
      <GroundPlane color="#0e0718" size={[9.8, 8.4]} position={[0, -0.22, -0.75]} />
      {[-2.2, 0, 2.2].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, -0.14, -0.65]}>
          <planeGeometry args={[0.08, 7]} />
          <meshBasicMaterial color={secondary} transparent opacity={0.24} />
        </mesh>
      ))}
      {towers.map(([x, y, z, height], index) => (
        <group key={index} position={[x, y, z]}>
          <mesh castShadow>
            <boxGeometry args={[0.72, height, 0.38]} />
            <meshStandardMaterial color="#20142f" emissive={index % 2 ? secondary : '#3b1b5a'} emissiveIntensity={0.22} roughness={0.5} />
          </mesh>
          {[0, 1, 2].map((row) => (
            <mesh key={row} position={[0.01, -height / 3 + row * 0.45, 0.2]}>
              <planeGeometry args={[0.45, 0.08]} />
              <meshBasicMaterial color={row === 1 ? color : '#e5e7eb'} transparent opacity={0.55} />
            </mesh>
          ))}
        </group>
      ))}
      <group position={[-2.25, 0.25, 0.55]} rotation={[0, 0.38, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.45, 0.42, 1.0]} />
          <meshStandardMaterial color="#2b2730" roughness={0.52} />
        </mesh>
        {[0, 1, 2, 3].map((index) => (
          <mesh key={index} position={[-0.52 + index * 0.35, 0.38, -0.52]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.07, 0.07, 0.78, 20]} />
            <meshStandardMaterial color={index === 2 ? color : '#e5e7eb'} emissive={index === 2 ? color : '#000000'} emissiveIntensity={0.28} />
          </mesh>
        ))}
      </group>
      {nodes.slice(0, -1).map((node, index) => (
        <Beam key={index} from={node} to={nodes[index + 1]} color={alert ? '#fb5b45' : secondary} width={0.012} opacity={0.62} />
      ))}
      {nodes.map((node, index) => (
        <mesh key={index} position={node}>
          <icosahedronGeometry args={[index % 2 ? 0.1 : 0.15, 1]} />
          <meshStandardMaterial color={index % 2 ? secondary : color} emissive={index % 2 ? secondary : color} emissiveIntensity={0.72} roughness={0.24} />
        </mesh>
      ))}
      <PortalForChapter chapter={chapter} ringRef={ringRef} color={color} secondary={secondary} rotation={[0, 0.14, 0]} scale={0.96} />
    </group>
  );
}

function TriadCommandRoom({ chapter, color, secondary, alert, ringRef }: SceneProps) {
  const streams: Vec3[] = [[-3.55, 1.4, -1.55], [0, 1.88, -3.45], [3.55, 1.4, -1.55]];

  return (
    <group>
      <GroundPlane color="#150708" size={[9.2, 8]} position={[0, -0.22, -0.7]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -0.85]}>
        <ringGeometry args={[1.35, 4.2, 3]} />
        <meshStandardMaterial color="#2d0f12" emissive={alert ? '#5c120c' : '#3d1318'} emissiveIntensity={0.42} roughness={0.54} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.3, -0.55]} rotation={[0, Math.PI / 3, 0]} castShadow>
        <cylinderGeometry args={[1.75, 1.95, 0.32, 3]} />
        <meshStandardMaterial color="#241216" roughness={0.44} metalness={0.2} />
      </mesh>
      {streams.map((stream, index) => (
        <group key={index}>
          <Beam from={stream} to={[0, 0.92, -0.62]} color={index === 1 ? color : secondary} width={0.032} opacity={0.78} />
          <mesh position={stream}>
            <octahedronGeometry args={[0.28, 1]} />
            <meshStandardMaterial color={index === 1 ? color : secondary} emissive={index === 1 ? color : secondary} emissiveIntensity={0.86} roughness={0.22} />
          </mesh>
          <mesh position={[stream[0], 0.65, stream[2]]} castShadow>
            <cylinderGeometry args={[0.28, 0.34, 1.2, 8]} />
            <meshStandardMaterial color="#321419" emissive={index === 1 ? color : secondary} emissiveIntensity={0.16} roughness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.98, -0.62]}>
        <octahedronGeometry args={[0.42, 1]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.15} roughness={0.18} metalness={0.22} />
      </mesh>
      {[[-4.2, 1.05, -0.1], [4.2, 1.05, -0.1], [-2.8, 1.3, -3.2], [2.8, 1.3, -3.2]].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[0, x > 0 ? -0.8 : 0.8, 0]} castShadow>
          <boxGeometry args={[0.2, 2.1, 1.25]} />
          <meshStandardMaterial color="#311216" emissive={index % 2 ? secondary : color} emissiveIntensity={0.13} roughness={0.5} />
        </mesh>
      ))}
      <PortalForChapter chapter={chapter} ringRef={ringRef} color={color} secondary={secondary} scale={0.98} />
    </group>
  );
}

function AugustUprisingMap({ chapter, color, secondary, alert, ringRef }: SceneProps) {
  const mapPoints: Vec3[] = [[-0.58, 2.56, -2.14], [-0.26, 2.2, -2.12], [0.04, 1.86, -2.12], [0.3, 1.52, -2.12], [0.58, 1.08, -2.12], [0.2, 0.82, -2.12], [-0.12, 1.18, -2.12], [-0.38, 1.62, -2.12]];
  const uprisingColumns: Vec3[] = [[-3.6, 0.62, -1.1], [-2.75, 0.95, -2.75], [-1.45, 0.76, -3.28], [1.85, 0.9, -3.1], [2.85, 0.72, -2.35], [3.72, 1.12, -1.12]];

  return (
    <group>
      <GroundPlane color="#101207" size={[10, 8.6]} position={[0, -0.22, -0.65]} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, -0.2]}>
        <ringGeometry args={[2.0, 6.7, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.13} />
      </mesh>
      <mesh position={[0, 1.7, -2.22]}>
        <planeGeometry args={[2.45, 3.45]} />
        <meshBasicMaterial color="#182411" transparent opacity={0.68} side={THREE.DoubleSide} />
      </mesh>
      {mapPoints.slice(0, -1).map((point, index) => (
        <Beam key={index} from={point} to={mapPoints[index + 1]} color={alert ? '#fb5b45' : color} width={0.012} opacity={0.72} />
      ))}
      {mapPoints.map((point, index) => (
        <mesh key={index} position={point}>
          <sphereGeometry args={[index < 3 ? 0.085 : 0.064, 24, 24]} />
          <meshBasicMaterial color={index < 3 ? secondary : color} />
        </mesh>
      ))}
      {uprisingColumns.map((position, index) => (
        <group key={index} position={position}>
          <mesh castShadow>
            <cylinderGeometry args={[0.16, 0.22, position[1] * 1.8, 12]} />
            <meshStandardMaterial color="#29240d" emissive={color} emissiveIntensity={0.18 + index * 0.035} roughness={0.46} />
          </mesh>
          <mesh position={[0, position[1] * 0.95, 0]}>
            <sphereGeometry args={[0.09, 18, 18]} />
            <meshBasicMaterial color={index % 2 ? secondary : color} />
          </mesh>
        </group>
      ))}
      {[[-4.4, 1.8, -3.35], [4.4, 1.8, -3.35]].map(([x, y, z], index) => (
        <mesh key={index} position={[x, y, z]} rotation={[0, x > 0 ? -0.42 : 0.42, 0]}>
          <planeGeometry args={[1.8, 3.2]} />
          <meshBasicMaterial color={color} transparent opacity={0.08} side={THREE.DoubleSide} />
        </mesh>
      ))}
      <PortalForChapter chapter={chapter} ringRef={ringRef} color={color} secondary={secondary} scale={1.18} />
    </group>
  );
}

function ChapterScene(props: SceneProps) {
  if (props.chapter === 1) return <ColonialArchiveVault {...props} />;
  if (props.chapter === 2) return <OceanVoyageDeck {...props} />;
  if (props.chapter === 3) return <DataPressCity {...props} />;
  if (props.chapter === 4) return <TriadCommandRoom {...props} />;
  return <AugustUprisingMap {...props} />;
}

export function GateChamber({ chapter, alert, stabilized }: GateChamberProps) {
  const ringRef = useRef<THREE.Group>(null);
  const preset = gatePresets[chapter];
  const color = alert ? preset.danger : stabilized ? '#ffe8a3' : preset.primary;

  useFrame((state, delta) => {
    if (!ringRef.current) return;
    ringRef.current.rotation.z += delta * (stabilized ? 0.32 : alert ? -0.2 : 0.2);
    ringRef.current.position.y += Math.sin(state.clock.elapsedTime * 1.1) * 0.0009;
  });

  return (
    <group>
      <fog attach="fog" args={[alert ? '#210b08' : preset.fog, 6, 24]} />
      <ambientLight intensity={alert ? 0.34 : 0.46} color={alert ? '#ffb199' : '#dbeafe'} />
      <directionalLight position={[4.5, 7, 5]} intensity={alert ? 1.6 : 2.35} color={alert ? '#fb5b45' : '#fff3c4'} castShadow />
      <pointLight position={[0, 2.8, -0.4]} intensity={stabilized ? 54 : alert ? 38 : 42} color={color} distance={9} />
      <pointLight position={[-3.2, 1.4, 0.4]} intensity={14} color={preset.secondary} distance={6} />

      <ChapterScene chapter={chapter} color={color} secondary={preset.secondary} alert={alert} ringRef={ringRef} />
    </group>
  );
}
