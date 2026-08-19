import { AnimatePresence, motion } from 'framer-motion';
import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { TimeGateScene } from './components/3d/TimeGateScene';
import { DialogueSystem } from './ui/DialogueSystem';
import { GameGuide } from './ui/GameGuide';
import { HUD } from './ui/HUD';
import { MainMenu } from './ui/MainMenu';
import { ResultScreen } from './ui/ResultScreen';
import { useGameStore } from './stores/useGameStore';
import { useDialogueStore } from './stores/useDialogueStore';

export default function App() {
  const isStarted = useGameStore((state) => state.isStarted);
  const endGameStatus = useGameStore((state) => state.endGameStatus);

  const handleRestart = () => {
    useGameStore.setState({
      isStarted: false,
      chapter: 1,
      timelineStability: 50,
      evidence: 1000,
      choiceSeed: 'menu',
      endGameStatus: null,
    });
    useDialogueStore.setState({ currentNode: null, nodesMap: {} });
  };

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#05070d] text-white">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_25%,rgba(246,196,83,0.2),transparent_32%),linear-gradient(180deg,#08111f,#05070d_55%,#020308)]" />
      <div className="absolute inset-0 z-0 opacity-30 [background-image:linear-gradient(rgba(246,196,83,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(102,217,255,0.06)_1px,transparent_1px)] [background-size:52px_52px]" />

      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 3.4, 7.8], fov: 43 }} shadows dpr={[1, 1.5]} gl={{ antialias: false }}>
          <Suspense fallback={null}>
            <TimeGateScene />
            <EffectComposer multisampling={0}>
              <Bloom luminanceThreshold={0.45} luminanceSmoothing={0.85} height={320} opacity={0.75} />
              <Vignette eskil={false} offset={0.18} darkness={1.1} />
            </EffectComposer>
          </Suspense>
          <OrbitControls
            enablePan={false}
            enableZoom={true}
            autoRotate={!isStarted}
            autoRotateSpeed={0.35}
            minDistance={5.8}
            maxDistance={10}
            minPolarAngle={Math.PI / 4}
            maxPolarAngle={Math.PI / 2.05}
          />
        </Canvas>
      </div>

      <AnimatePresence mode="wait">
        {!isStarted && !endGameStatus && <MainMenu key="menu" />}

        {isStarted && !endGameStatus && (
          <>
            <HUD />
            <DialogueSystem />
          </>
        )}

        {endGameStatus && (
          <motion.div
            key="result"
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 px-4 backdrop-blur-md"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.04 }}
          >
            <ResultScreen onRestart={handleRestart} />
          </motion.div>
        )}
      </AnimatePresence>

      {!endGameStatus && <GameGuide />}
    </main>
  );
}
