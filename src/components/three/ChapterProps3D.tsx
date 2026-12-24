import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeMode } from '../../hooks/useTheme';
import type { ScrollState } from '../../hooks/useScrollProgress';
import { THEME_PALETTES } from './SceneConfig';

interface ChapterProps3DProps {
  theme: ThemeMode;
  scrollRef: React.MutableRefObject<ScrollState>;
  reducedMotion: boolean;
  isMobile: boolean;
}

/* -------------------------------------------------------------------------- */
/*  Ch 04 — Neural Constellation (nodes + edges + subtle moving pulses)       */
/* -------------------------------------------------------------------------- */
function NeuralConstellation({
  theme,
  scrollRef,
  reducedMotion,
  isMobile,
}: ChapterProps3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const palette = THEME_PALETTES[theme];

  const { nodes, lineGeo } = useMemo(() => {
    const pts: THREE.Vector3[] = [
      new THREE.Vector3(-1.35, 0.75, 0),
      new THREE.Vector3(-1.35, 0.0, 0.25),
      new THREE.Vector3(-1.35, -0.75, -0.1),
      new THREE.Vector3(-0.1, 0.95, 0.2),
      new THREE.Vector3(-0.05, 0.25, -0.3),
      new THREE.Vector3(-0.1, -0.35, 0.35),
      new THREE.Vector3(0.0, -0.95, -0.15),
      new THREE.Vector3(1.2, 0.52, -0.15),
      new THREE.Vector3(1.2, -0.45, 0.2),
      new THREE.Vector3(2.05, 0.04, 0),
    ];

    const pairs = [
      [0, 3], [0, 4], [1, 3], [1, 4], [1, 5], [2, 5], [2, 6],
      [3, 7], [4, 7], [4, 8], [5, 7], [5, 8], [6, 8],
      [7, 9], [8, 9],
    ];
    const vertices: number[] = [];
    for (const [a, b] of pairs) {
      vertices.push(
        pts[a].x, pts[a].y, pts[a].z,
        pts[b].x, pts[b].y, pts[b].z
      );
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    return { nodes: pts, lineGeo: geo };
  }, []);

  useEffect(() => () => lineGeo.dispose(), [lineGeo]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const g = groupRef.current;
    if (!g) return;
    const ch = scrollRef.current.chapterIndex;
    const visible = ch === 3 ? 1 : 0;
    const targetScale = visible ? (isMobile ? 0.56 : 0.8) : 0.001;
    const s = THREE.MathUtils.lerp(g.scale.x, targetScale, 1 - Math.exp(-4.5 * dt));
    g.scale.setScalar(s);
    g.visible = s > 0.02;

    if (!reducedMotion && g.visible) {
      g.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.26 - 0.15;
      g.rotation.x = Math.cos(state.clock.elapsedTime * 0.28) * 0.08;
      if (orbRef.current) {
        const t = (state.clock.elapsedTime * 0.6) % 1;
        orbRef.current.position.set(
          THREE.MathUtils.lerp(-1.35, 2.05, t),
          Math.sin(t * Math.PI * 2) * 0.4,
          Math.cos(t * Math.PI * 2) * 0.2
        );
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={[isMobile ? 0 : 1.52, 0.05, -0.8]}
      scale={0.001}
      visible={false}
    >
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color={palette.accentHex} transparent opacity={0.45} />
      </lineSegments>
      {nodes.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[i === 9 ? 0.14 : 0.09, 20, 16]} />
          <meshStandardMaterial
            color={i >= 7 ? palette.secondaryHex : palette.accentHex}
            roughness={0.32}
            metalness={0.18}
          />
        </mesh>
      ))}
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.065, 16, 12]} />
        <meshBasicMaterial color={palette.secondaryHex} />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Ch 01 — Subtle Orbital Guide Rings behind Hero                            */
/* -------------------------------------------------------------------------- */
function OrbitalAccents({
  theme,
  scrollRef,
  reducedMotion,
  isMobile,
}: ChapterProps3DProps) {
  const ringRef = useRef<THREE.Group>(null);
  const palette = THEME_PALETTES[theme];

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const g = ringRef.current;
    if (!g) return;
    const ch = scrollRef.current.chapterIndex;
    const show = ch === 0 || ch === 1 || ch === 6 ? 1 : 0.35;
    const targetScale = (isMobile ? 0.65 : 1) * show;
    const s = THREE.MathUtils.lerp(g.scale.x, targetScale, 1 - Math.exp(-3.5 * dt));
    g.scale.setScalar(s);

    if (!reducedMotion) {
      g.rotation.z += dt * 0.08;
      g.rotation.x = 0.55 + Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
    }
  });

  return (
    <group ref={ringRef} position={[isMobile ? 0 : 2.25, 0.05, -1.65]}>
      <mesh>
        <torusGeometry args={[2.05, 0.012, 12, 96]} />
        <meshStandardMaterial
          color={palette.accentHex}
          transparent
          opacity={theme === 'night' ? 0.4 : 0.25}
          roughness={0.4}
        />
      </mesh>
      <mesh rotation={[0.45, 0.6, 0]}>
        <torusGeometry args={[2.45, 0.008, 12, 96]} />
        <meshStandardMaterial
          color={palette.secondaryHex}
          transparent
          opacity={theme === 'night' ? 0.34 : 0.2}
          roughness={0.4}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Ch 06 — Curved Milestone Path with Traveling Guide Orb                    */
/* -------------------------------------------------------------------------- */
function JourneySpline({
  theme,
  scrollRef,
  reducedMotion,
  isMobile,
}: ChapterProps3DProps) {
  const groupRef = useRef<THREE.Group>(null);
  const orbRef = useRef<THREE.Mesh>(null);
  const palette = THEME_PALETTES[theme];

  const { curve, tubeGeo } = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.8, -1.25, -0.3),
      new THREE.Vector3(-0.7, -0.3, 0.2),
      new THREE.Vector3(0.5, 0.25, -0.15),
      new THREE.Vector3(1.85, 1.05, 0.15),
    ]);
    return { curve: c, tubeGeo: new THREE.TubeGeometry(c, 48, 0.024, 12, false) };
  }, []);

  useEffect(() => () => tubeGeo.dispose(), [tubeGeo]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const g = groupRef.current;
    if (!g) return;
    const active = scrollRef.current.chapterIndex === 5;
    const targetScale = active ? (isMobile ? 0.55 : 1) : 0.001;
    const s = THREE.MathUtils.lerp(g.scale.x, targetScale, 1 - Math.exp(-4.5 * dt));
    g.scale.setScalar(s);
    g.visible = s > 0.02;

    if (orbRef.current && g.visible) {
      const t = reducedMotion
        ? 0.6
        : Math.min(0.98, Math.max(0.02, scrollRef.current.chapterProgress * 0.8 + (Math.sin(state.clock.elapsedTime) * 0.04 + 0.1)));
      const p = curve.getPointAt(t);
      orbRef.current.position.copy(p);
    }
  });

  return (
    <group
      ref={groupRef}
      position={[isMobile ? 0 : 2.15, 0, -1.35]}
      scale={0.001}
      visible={false}
    >
      <mesh geometry={tubeGeo}>
        <meshStandardMaterial color={palette.accentHex} transparent opacity={0.55} roughness={0.3} />
      </mesh>
      {[0.08, 0.36, 0.64, 0.92].map((t) => {
        const pt = curve.getPointAt(t);
        return (
          <mesh key={t} position={pt}>
            <sphereGeometry args={[0.075, 16, 12]} />
            <meshStandardMaterial color={palette.secondaryHex} roughness={0.3} />
          </mesh>
        );
      })}
      <mesh ref={orbRef}>
        <sphereGeometry args={[0.11, 20, 16]} />
        <meshStandardMaterial
          color={palette.accentHex}
          emissive={palette.accentHex}
          emissiveIntensity={theme === 'night' ? 0.8 : 0.3}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

/* -------------------------------------------------------------------------- */
/*  Subtle Ambient Data Particles (reduced automatically on mobile)           */
/* -------------------------------------------------------------------------- */
function AmbientParticles({
  theme,
  reducedMotion,
  isMobile,
}: {
  theme: ThemeMode;
  reducedMotion: boolean;
  isMobile: boolean;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const palette = THEME_PALETTES[theme];
  const count = isMobile ? 28 : 64;

  const geo = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic pseudo-random spread
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 43758.5453;
      const s3 = Math.sin(i * 39.425) * 43758.5453;
      arr[i * 3] = ((s1 - Math.floor(s1)) - 0.5) * 14;
      arr[i * 3 + 1] = ((s2 - Math.floor(s2)) - 0.5) * 7;
      arr[i * 3 + 2] = -2 - (s3 - Math.floor(s3)) * 5;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(arr, 3));
    return g;
  }, [count]);

  useEffect(() => () => geo.dispose(), [geo]);

  useFrame((_, rawDelta) => {
    if (reducedMotion || !pointsRef.current) return;
    pointsRef.current.rotation.y += Math.min(rawDelta, 0.05) * 0.015;
  });

  return (
    <points ref={pointsRef} geometry={geo}>
      <pointsMaterial
        color={palette.accentHex}
        size={0.045}
        transparent
        opacity={theme === 'night' ? 0.52 : 0.28}
        sizeAttenuation
      />
    </points>
  );
}

export function ChapterProps3D(props: ChapterProps3DProps) {
  return (
    <>
      <OrbitalAccents {...props} />
      <NeuralConstellation {...props} />
      <JourneySpline {...props} />
      <AmbientParticles
        theme={props.theme}
        reducedMotion={props.reducedMotion}
        isMobile={props.isMobile}
      />
    </>
  );
}
