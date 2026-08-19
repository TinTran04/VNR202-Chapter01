import { ContactShadows, Environment } from '@react-three/drei';
import { GateChamber } from './GateChamber';
import { VNR09Model } from './VNR09Model';
import { useDialogueStore } from '../../stores/useDialogueStore';
import { useGameStore } from '../../stores/useGameStore';

export function TimeGateScene() {
  const chapter = useGameStore((state) => state.chapter);
  const currentNode = useDialogueStore((state) => state.currentNode);
  const nodeId = currentNode?.id || '';
  const alert = nodeId.includes('_wrong_feedback');
  const stabilized = nodeId.includes('_best_feedback') || nodeId.includes('summary');

  return (
    <>
      <GateChamber chapter={chapter} alert={alert} stabilized={stabilized} />
      <VNR09Model position={[0, 0, 2.45]} rotation={[0, Math.PI, 0]} alert={alert} stabilized={stabilized} />
      <ContactShadows position={[0, -0.16, 0]} opacity={0.58} scale={12} blur={2.4} far={5} color="#020308" />
      <Environment preset="city" />
    </>
  );
}
