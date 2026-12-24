import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ThemeMode } from '../../hooks/useTheme';
import {
  CHAPTER_IDS,
  type ScrollState,
} from '../../hooks/useScrollProgress';
import {
  KEYCAP_SPECS,
  THEME_PALETTES,
  type KeycapSpec,
} from './SceneConfig';

interface KeycapSystemProps {
  theme: ThemeMode;
  scrollRef: React.MutableRefObject<ScrollState>;
  activeChapter: number;
  reducedMotion: boolean;
  isMobile: boolean;
}

function createRoundedRectShape(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.quadraticCurveTo(hw, -hh, hw, -hh + r);
  s.lineTo(hw, hh - r);
  s.quadraticCurveTo(hw, hh, hw - r, hh);
  s.lineTo(-hw + r, hh);
  s.quadraticCurveTo(-hw, hh, -hw, hh - r);
  s.lineTo(-hw, -hh + r);
  s.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return s;
}

function createLegendTexture(
  label: string,
  bgColor: string,
  fgColor: string,
  wide: boolean
) {
  const canvas = document.createElement('canvas');
  canvas.width = wide ? 512 : 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle matte dish shading for physical PBT keycap feel
    const grad = ctx.createRadialGradient(
      canvas.width * 0.5,
      canvas.height * 0.48,
      canvas.width * 0.08,
      canvas.width * 0.5,
      canvas.height * 0.5,
      canvas.width * 0.6
    );
    grad.addColorStop(0, 'rgba(255,255,255,0.06)');
    grad.addColorStop(1, 'rgba(0,0,0,0.09)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = fgColor;
    const fontSize = label.length >= 4 ? 78 : label.length === 3 ? 88 : 112;
    ctx.font = `700 ${fontSize}px "JetBrains Mono", "Inter", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, canvas.width / 2, canvas.height / 2 + 4);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

interface TargetPose {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
}

/**
 * Computes scroll-linked 3D target positions for each keycap in every chapter.
 * Formations carefully avoid obscuring left-side editorial typography.
 */
function getFormationPose(
  specIdx: number,
  chapterIdx: number,
  isMobile: boolean
): TargetPose {
  // Ch 00 — Intro: graceful compact halo around Pavin (never clips edge!)
  if (chapterIdx === 0) {
    if (isMobile) {
      const a = (specIdx / KEYCAP_SPECS.length) * Math.PI * 2;
      return {
        pos: [Math.cos(a) * 1.56, 1.65 + Math.sin(a) * 0.98, -1.85],
        rot: [0.22, -Math.cos(a) * 0.28, Math.sin(a) * 0.12],
        scale: 0.38,
      };
    }
    const spots: [number, number, number, number, number, number][] = [
      [0.14, 0.92, -0.92, 0.22, -0.34, -0.1],    // P
      [3.78, 1.05, -0.85, 0.18, -0.42, 0.12],    // A
      [4.02, -0.06, -1.1, 0.1, -0.38, -0.1],     // V
      [0.54, -0.94, -0.85, -0.15, 0.35, 0.16],   // I (clear of centered SCROLL label!)
      [3.58, -1.26, -0.68, -0.22, -0.35, 0.08],  // N
      [0.52, 1.56, -1.75, 0.3, 0.22, 0.12],      // JS (left of open bubble sky)
      [3.68, 1.72, -1.72, 0.28, -0.28, -0.14],   // PY (right of open bubble sky)
      [4.18, 0.62, -0.55, 0.14, -0.45, -0.05],   // AI
      [0.02, 0.18, -1.65, 0.12, 0.42, 0.1],      // ML
      [3.92, -0.74, -1.5, -0.15, -0.28, 0.18],   // { }
      [0.88, -1.58, -1.42, -0.24, 0.2, -0.12],   // </>
      [2.15, -1.94, -1.28, -0.28, -0.14, 0.04],  // ENTER (cleanly below sneakers)
    ];
    const s = spots[specIdx];
    return {
      pos: [s[0], s[1], s[2]],
      rot: [s[3], s[4], s[5]],
      scale: 0.66,
    };
  }

  // Ch 01 — About: sweeping diagonal ribbon behind right side
  if (chapterIdx === 1) {
    const col = specIdx % 4;
    const row = Math.floor(specIdx / 4);
    return {
      pos: [
        (isMobile ? -0.95 + col * 0.65 : 1.0 + col * 0.78) - row * 0.16,
        isMobile ? 1.85 - row * 0.8 : 1.15 - row * 0.88,
        -1.3 - col * 0.2,
      ],
      rot: [0.35, -0.35 + col * 0.08, -0.12 + (specIdx % 2) * 0.06],
      scale: isMobile ? 0.38 : 0.62,
    };
  }

  // Ch 02 — Craft: crisp tilted mechanical keyboard matrix clearly LEFT of Pavin!
  if (chapterIdx === 2) {
    const row = specIdx < 5 ? 0 : specIdx < 9 ? 1 : 2;
    const rowItems = row === 0 ? 5 : row === 1 ? 4 : 3;
    const col = row === 0 ? specIdx : row === 1 ? specIdx - 5 : specIdx - 9;
    const spacing = 0.72;
    const xBase = -(rowItems - 1) * spacing * 0.5;
    const cx = isMobile ? 0 : 1.48;
    return {
      pos: [
        cx + (xBase + col * spacing) * (isMobile ? 0.68 : 0.8),
        isMobile ? 2.1 - row * 0.62 : 0.78 - row * 0.7,
        -0.85 - row * 0.12,
      ],
      rot: [0.38, isMobile ? 0 : -0.22, 0],
      scale: isMobile ? 0.4 : 0.63,
    };
  }

  // Ch 03 — AI Lab: orbital ring shifted left so Pavin stands completely clear on the right!
  if (chapterIdx === 3) {
    const angle = (specIdx / KEYCAP_SPECS.length) * Math.PI * 2;
    const rx = isMobile ? 1.35 : 1.72;
    const ry = isMobile ? 0.95 : 1.36;
    return {
      pos: [
        (isMobile ? 0 : 1.56) + Math.cos(angle) * rx,
        (isMobile ? 1.75 : 0.05) + Math.sin(angle) * ry,
        -1.35 + Math.sin(angle * 2) * 0.3,
      ],
      rot: [0.22, -angle * 0.18, Math.cos(angle) * 0.16],
      scale: isMobile ? 0.34 : 0.48,
    };
  }

  // Ch 04 — Selected Work: wide subtle margin framing
  if (chapterIdx === 4) {
    const side = specIdx % 2 === 0 ? -1 : 1;
    const slot = Math.floor(specIdx / 2);
    return {
      pos: [
        side * (isMobile ? 1.8 : 4.25),
        1.75 - slot * 0.68,
        -2.2 - (slot % 2) * 0.35,
      ],
      rot: [0.2, -side * 0.42, side * 0.08],
      scale: isMobile ? 0.34 : 0.52,
    };
  }

  // Ch 05 — Journey: curved diagonal stepping-stone timeline
  if (chapterIdx === 5) {
    const t = specIdx / (KEYCAP_SPECS.length - 1);
    return {
      pos: [
        isMobile ? -1.1 + t * 2.2 : 0.95 + t * 3.0,
        (isMobile ? 2.0 : 0) + Math.sin(t * Math.PI * 1.4 - 0.3) * 0.95,
        -1.3 - Math.cos(t * Math.PI) * 0.45,
      ],
      rot: [0.28, -0.32 + t * 0.3, -0.06],
      scale: isMobile ? 0.35 : 0.56,
    };
  }

  // Ch 06 — Contact: clean branded PAVIN row + ENTER cleanly ABOVE Pavin!
  const isBrand = specIdx < 5;
  if (isBrand) {
    const bx = isMobile ? 0 : 2.15;
    return {
      pos: [
        bx + (specIdx - 2) * (isMobile ? 0.54 : 0.72),
        isMobile ? 2.15 : 1.56,
        -0.55,
      ],
      rot: [0.22, -0.14, 0],
      scale: isMobile ? 0.44 : 0.68,
    };
  }
  if (specIdx === KEYCAP_SPECS.length - 1) {
    return {
      pos: [isMobile ? 0 : 2.15, isMobile ? 1.55 : 0.86, -0.45],
      rot: [0.24, -0.14, 0],
      scale: isMobile ? 0.5 : 0.78,
    };
  }
  const restIdx = specIdx - 5;
  return {
    pos: [
      (isMobile ? -1.25 : 0.65) + restIdx * (isMobile ? 0.5 : 0.66),
      isMobile ? -2.2 : -1.45,
      -1.8,
    ],
    rot: [0.22, -0.25, (restIdx % 2 === 0 ? 1 : -1) * 0.08],
    scale: isMobile ? 0.34 : 0.48,
  };
}

function PhysicalKeycap({
  spec,
  index,
  theme,
  scrollRef,
  isChapterActive,
  reducedMotion,
  isMobile,
  baseGeo,
  wideBaseGeo,
}: {
  spec: KeycapSpec;
  index: number;
  theme: ThemeMode;
  scrollRef: React.MutableRefObject<ScrollState>;
  isChapterActive: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  baseGeo: THREE.ExtrudeGeometry;
  wideBaseGeo: THREE.ExtrudeGeometry;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pressRef = useRef(0);
  const [hovered, setHovered] = useState(false);

  const palette = THEME_PALETTES[theme];
  const isHighlighted = spec.accent || isChapterActive;
  const topColor = isHighlighted ? palette.keycapAccent : palette.keycapTop;
  const legendColor = isHighlighted
    ? palette.keycapAccentLegend
    : palette.keycapLegend;

  const texture = useMemo(
    () => createLegendTexture(spec.label, topColor, legendColor, Boolean(spec.wide)),
    [spec.label, topColor, legendColor, spec.wide]
  );

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const g = groupRef.current;
    if (!g) return;

    const ch = scrollRef.current.chapterIndex;
    const target = getFormationPose(index, ch, isMobile);
    const t = state.clock.elapsedTime;
    const bob = reducedMotion ? 0 : Math.sin(t * 1.15 + index * 0.85) * 0.065;
    const rotWobble = reducedMotion ? 0 : Math.cos(t * 0.8 + index * 0.7) * 0.04;

    const lerpRate = reducedMotion ? 10 : 4.2;
    pressRef.current = THREE.MathUtils.lerp(
      pressRef.current,
      hovered ? -0.1 : 0,
      1 - Math.exp(-14 * dt)
    );

    g.position.x = THREE.MathUtils.lerp(g.position.x, target.pos[0], 1 - Math.exp(-lerpRate * dt));
    g.position.y = THREE.MathUtils.lerp(g.position.y, target.pos[1] + bob, 1 - Math.exp(-lerpRate * dt));
    g.position.z = THREE.MathUtils.lerp(
      g.position.z,
      target.pos[2] + pressRef.current,
      1 - Math.exp(-lerpRate * dt)
    );

    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, target.rot[0] + rotWobble, 1 - Math.exp(-lerpRate * dt));
    g.rotation.y = THREE.MathUtils.lerp(g.rotation.y, target.rot[1] + rotWobble * 0.6, 1 - Math.exp(-lerpRate * dt));
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, target.rot[2], 1 - Math.exp(-lerpRate * dt));

    const targetScale = target.scale * (hovered ? 1.09 : 1);
    const s = THREE.MathUtils.lerp(g.scale.x, targetScale, 1 - Math.exp(-8 * dt));
    g.scale.setScalar(s);
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const id = CHAPTER_IDS[spec.targetChapter];
    if (id) {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const w = spec.wide ? 1.48 : 0.74;
  const h = 0.74;

  return (
    <group
      ref={groupRef}
      position={[2.4, 0.2, -1.2]}
      scale={0.65}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = '';
      }}
      onClick={handleClick}
    >
      {/* Sculpted PBT Keycap Body */}
      <mesh
        geometry={spec.wide ? wideBaseGeo : baseGeo}
        position={[0, 0, -0.14]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={isHighlighted ? palette.keycapAccent : palette.keycapBase}
          roughness={0.44}
          metalness={0.05}
        />
      </mesh>

      {/* Recessed matte top plate with crisp printed legend */}
      <mesh position={[0, 0, 0.142]}>
        <planeGeometry args={[w * 0.8, h * 0.8]} />
        <meshStandardMaterial
          map={texture}
          roughness={0.4}
          metalness={0.04}
        />
      </mesh>
    </group>
  );
}

export function KeycapSystem({
  theme,
  scrollRef,
  activeChapter,
  reducedMotion,
  isMobile,
}: KeycapSystemProps) {
  const { baseGeo, wideBaseGeo } = useMemo(() => {
    const stdShape = createRoundedRectShape(0.76, 0.76, 0.14);
    const wideShape = createRoundedRectShape(1.52, 0.76, 0.14);
    const extrudeOpts: THREE.ExtrudeGeometryOptions = {
      depth: 0.22,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.06,
      curveSegments: 8,
    };
    return {
      baseGeo: new THREE.ExtrudeGeometry(stdShape, extrudeOpts),
      wideBaseGeo: new THREE.ExtrudeGeometry(wideShape, extrudeOpts),
    };
  }, []);

  useEffect(() => {
    return () => {
      baseGeo.dispose();
      wideBaseGeo.dispose();
    };
  }, [baseGeo, wideBaseGeo]);

  return (
    <group>
      {KEYCAP_SPECS.map((spec, idx) => (
        <PhysicalKeycap
          key={spec.id}
          spec={spec}
          index={idx}
          theme={theme}
          scrollRef={scrollRef}
          isChapterActive={spec.targetChapter === activeChapter}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
          baseGeo={baseGeo}
          wideBaseGeo={wideBaseGeo}
        />
      ))}
    </group>
  );
}
