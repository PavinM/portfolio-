import { Component, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import type { ThemeMode } from '../../hooks/useTheme';
import type { ScrollState } from '../../hooks/useScrollProgress';
import { AvatarRig3D, type AvatarAnimPhase } from './AvatarRig3D';
import { ChapterProps3D } from './ChapterProps3D';
import {
  ExternalAvatarLoader,
  probeExternalAvatar,
  type ExternalAvatarAssets,
} from './ExternalAvatarLoader';
import { KeycapSystem } from './KeycapSystem';
import { THEME_PALETTES } from './SceneConfig';

interface PortfolioSceneProps {
  theme: ThemeMode;
  scrollRef: React.MutableRefObject<ScrollState>;
  activeChapter: number;
  waveTrigger: number;
  introReady: boolean;
  reducedMotion: boolean;
  onAvatarPhase?: (phase: AvatarAnimPhase) => void;
}

function SceneAtmosphere({
  theme,
  scrollRef,
  reducedMotion,
  isMobile,
}: {
  theme: ThemeMode;
  scrollRef: React.MutableRefObject<ScrollState>;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const { scene, camera } = useThree();
  const bgRef = useRef(new THREE.Color(THEME_PALETTES[theme].bg));
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const keyRef = useRef<THREE.DirectionalLight>(null);
  const rimRef = useRef<THREE.DirectionalLight>(null);
  const targetBg = useRef(new THREE.Color());
  const targetKey = useRef(new THREE.Color());
  const targetRim = useRef(new THREE.Color());
  const targetHemiSky = useRef(new THREE.Color());
  const targetHemiGround = useRef(new THREE.Color());

  useEffect(() => {
    scene.background = bgRef.current;
    scene.fog = new THREE.Fog(bgRef.current.getHex(), 12, 26);
  }, [scene]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const p = THEME_PALETTES[theme];
    const rate = 1 - Math.exp(-5 * dt);

    targetBg.current.set(p.bg);
    bgRef.current.lerp(targetBg.current, rate);
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(bgRef.current);
    }

    if (ambientRef.current) {
      ambientRef.current.intensity = THREE.MathUtils.lerp(
        ambientRef.current.intensity,
        p.ambientIntensity,
        rate
      );
    }
    if (hemiRef.current) {
      hemiRef.current.intensity = THREE.MathUtils.lerp(
        hemiRef.current.intensity,
        p.hemiIntensity,
        rate
      );
      targetHemiSky.current.set(p.hemiSky);
      targetHemiGround.current.set(p.hemiGround);
      hemiRef.current.color.lerp(targetHemiSky.current, rate);
      hemiRef.current.groundColor.lerp(targetHemiGround.current, rate);
    }
    if (keyRef.current) {
      keyRef.current.intensity = THREE.MathUtils.lerp(
        keyRef.current.intensity,
        p.keyIntensity,
        rate
      );
      targetKey.current.set(p.keyColor);
      keyRef.current.color.lerp(targetKey.current, rate);
      keyRef.current.position.lerp(new THREE.Vector3(...p.keyPos), rate);
    }
    if (rimRef.current) {
      rimRef.current.intensity = THREE.MathUtils.lerp(
        rimRef.current.intensity,
        p.rimIntensity,
        rate
      );
      targetRim.current.set(p.rimColor);
      rimRef.current.color.lerp(targetRim.current, rate);
    }

    // Wide, balanced continuous camera framing across every chapter
    const prog = scrollRef.current.progress;
    const pointerX = reducedMotion ? 0 : state.pointer.x * 0.18;
    const pointerY = reducedMotion ? 0 : state.pointer.y * 0.1;
    const targetCamX = pointerX + Math.sin(prog * Math.PI * 2) * 0.18;
    const targetCamY = 0.2 + pointerY + Math.cos(prog * Math.PI * 2) * 0.1;
    const targetCamZ = (isMobile ? 9.4 : 8.6) - Math.sin(prog * Math.PI) * 0.25;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, targetCamX, rate);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, targetCamY, rate);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, targetCamZ, rate);
    camera.lookAt(0, 0.05, 0);
  });

  const p = THEME_PALETTES[theme];
  return (
    <>
      <ambientLight ref={ambientRef} intensity={p.ambientIntensity} />
      <hemisphereLight
        ref={hemiRef}
        args={[p.hemiSky, p.hemiGround, p.hemiIntensity]}
      />
      <directionalLight
        ref={keyRef}
        position={p.keyPos}
        intensity={p.keyIntensity}
        color={p.keyColor}
      />
      <directionalLight
        ref={rimRef}
        position={[-4.5, 3.2, -3.5]}
        intensity={p.rimIntensity}
        color={p.rimColor}
      />
      <Environment
        preset={theme === 'night' ? 'night' : 'studio'}
        environmentIntensity={theme === 'night' ? 0.35 : 0.45}
      />
    </>
  );
}

class SceneErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default function PortfolioScene({
  theme,
  scrollRef,
  activeChapter,
  waveTrigger,
  introReady,
  reducedMotion,
  onAvatarPhase,
}: PortfolioSceneProps) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 1024
  );
  const [externalAssets, setExternalAssets] = useState<ExternalAvatarAssets | null>(null);
  const [externalFailed, setExternalFailed] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    let active = true;
    probeExternalAvatar().then((found) => {
      if (active && found) setExternalAssets(found);
    });
    return () => {
      active = false;
    };
  }, []);

  const palette = THEME_PALETTES[theme];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    >
      <SceneErrorBoundary
        fallback={
          <div className="h-full w-full" style={{ backgroundColor: palette.bg }} />
        }
      >
        <Canvas
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 0.2, isMobile ? 9.4 : 8.6], fov: isMobile ? 42 : 38 }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
          }}
          className="pointer-events-auto h-full w-full"
        >
          <SceneAtmosphere
            theme={theme}
            scrollRef={scrollRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />

          {externalAssets && !externalFailed ? (
            <ExternalAvatarLoader
              assets={externalAssets}
              scrollRef={scrollRef}
              waveTrigger={waveTrigger}
              introReady={introReady}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onPhaseChange={onAvatarPhase}
              onError={() => setExternalFailed(true)}
            />
          ) : (
            <AvatarRig3D
              scrollRef={scrollRef}
              waveTrigger={waveTrigger}
              introReady={introReady}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onPhaseChange={onAvatarPhase}
            />
          )}

          <KeycapSystem
            theme={theme}
            scrollRef={scrollRef}
            activeChapter={activeChapter}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />

          <ChapterProps3D
            theme={theme}
            scrollRef={scrollRef}
            reducedMotion={reducedMotion}
            isMobile={isMobile}
          />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
