import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { ScrollState } from '../../hooks/useScrollProgress';
import {
  createHairTextures,
  createIrisTexture,
  createTeeTexture,
} from './AvatarTextures';

export type AvatarAnimPhase = 'entrance' | 'wave' | 'idle';

interface AvatarRig3DProps {
  scrollRef: React.MutableRefObject<ScrollState>;
  waveTrigger: number;
  introReady: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  onPhaseChange?: (phase: AvatarAnimPhase) => void;
}

const COLORS = {
  skin: '#ecc0a2',
  skinWarm: '#dda684',
  skinDeep: '#cf9572',
  cheekTint: '#e39588',
  hairBase: '#1c1f27',
  hairHighlight: '#242936',
  lash: '#171920',
  eyeWhite: '#f8f9fb',
  pupil: '#0c0d11',
  lip: '#b0675a',
  tee: '#252a35',
  teeTrim: '#2f3644',
  teeInner: '#13161d',
  trousers: '#1f293d',
  trousersCuff: '#182132',
  shoeUpper: '#f7f8fa',
  shoeSole: '#dfe3ea',
  shoeLace: '#252a35',
  shoeAccent: '#2563eb',
} as const;

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function getAvatarChapterTarget(chapterIndex: number, isMobile: boolean) {
  if (isMobile) {
    switch (chapterIndex) {
      case 0:
        return { x: 0, y: 1.72, z: -0.55, rotY: 0.04, scale: 0.56 };
      case 6:
        return { x: 1.05, y: 1.4, z: -1.6, rotY: -0.22, scale: 0.46 };
      default:
        return { x: 1.35, y: 1.9, z: -3.2, rotY: -0.3, scale: 0.34 };
    }
  }

  switch (chapterIndex) {
    case 0: // Intro — grounded cleanly below open speech-bubble sky & above ENTER keycap
      return { x: 2.15, y: -0.22, z: 0.08, rotY: -0.18, scale: 0.84 };
    case 1:
      return { x: 2.65, y: -0.12, z: -0.5, rotY: -0.34, scale: 0.8 };
    case 2: // Craft — cleanly clear to the right of the keyboard matrix
      return { x: 4.18, y: -0.18, z: -0.5, rotY: -0.34, scale: 0.56 };
    case 3: // AI Lab — cleanly clear to the right of neural constellation & orbit
      return { x: 4.22, y: -0.22, z: -0.35, rotY: -0.36, scale: 0.54 };
    case 4:
      return { x: 4.9, y: -0.3, z: -3.2, rotY: -0.45, scale: 0.4 };
    case 5:
      return { x: 4.3, y: -0.16, z: -1.6, rotY: -0.42, scale: 0.54 };
    case 6:
      return { x: 2.15, y: -0.44, z: -0.08, rotY: -0.14, scale: 0.72 };
    default:
      return { x: 2.15, y: -0.22, z: 0.08, rotY: -0.18, scale: 0.84 };
  }
}

interface HandRefs {
  thumb: THREE.Group | null;
  fingers: (THREE.Group | null)[];
  fingerMids: (THREE.Group | null)[];
}

function AnatomicalHand({
  side,
  skinMat,
  handRef,
}: {
  side: 'left' | 'right';
  skinMat: THREE.MeshStandardMaterial;
  handRef: React.MutableRefObject<HandRefs>;
}) {
  const s = side === 'right' ? 1 : -1;
  const fingers = [
    { x: -0.042 * s, y: -0.092, l1: 0.042, l2: 0.028, l3: 0.022, r: 0.0118, splay: -0.1 * s },
    { x: -0.013 * s, y: -0.098, l1: 0.048, l2: 0.032, l3: 0.024, r: 0.0124, splay: -0.02 * s },
    { x: 0.017 * s, y: -0.094, l1: 0.044, l2: 0.029, l3: 0.022, r: 0.0116, splay: 0.05 * s },
    { x: 0.043 * s, y: -0.085, l1: 0.035, l2: 0.023, l3: 0.019, r: 0.0098, splay: 0.14 * s },
  ];

  return (
    <group>
      {/* Seamless tapered wrist ball blending forearm into palm */}
      <mesh position={[0, -0.006, 0]} scale={[1.0, 0.85, 0.72]} material={skinMat} castShadow>
        <sphereGeometry args={[0.045, 16, 14]} />
      </mesh>
      {/* Rounded stylized palm */}
      <mesh position={[0, -0.052, 0.004]} scale={[1.04, 1.0, 0.5]} material={skinMat} castShadow>
        <capsuleGeometry args={[0.048, 0.042, 10, 16]} />
      </mesh>
      <mesh position={[0, -0.092, 0.005]} rotation={[0, 0, Math.PI / 2]} scale={[0.52, 1.0, 0.88]} material={skinMat}>
        <capsuleGeometry args={[0.022, 0.068, 10, 14]} />
      </mesh>
      <mesh position={[-0.032 * s, -0.052, 0.015]} scale={[0.9, 1.12, 0.62]} material={skinMat}>
        <sphereGeometry args={[0.03, 14, 12]} />
      </mesh>

      {/* Opposable Thumb */}
      <group
        ref={(el) => { handRef.current.thumb = el; }}
        position={[-0.05 * s, -0.05, 0.018]}
        rotation={[0.28, -0.35 * s, 0.72 * s]}
      >
        <mesh position={[0, -0.024, 0]} material={skinMat} castShadow>
          <capsuleGeometry args={[0.014, 0.035, 8, 12]} />
        </mesh>
        <group position={[0, -0.048, 0]} rotation={[0.15, 0, -0.18 * s]}>
          <mesh position={[0, -0.02, 0]} material={skinMat} castShadow>
            <capsuleGeometry args={[0.012, 0.026, 8, 12]} />
          </mesh>
        </group>
      </group>

      {/* 4 Multi-Joint Fingers */}
      {fingers.map((f, idx) => (
        <group
          key={idx}
          ref={(el) => { handRef.current.fingers[idx] = el; }}
          position={[f.x, f.y, 0.007]}
          rotation={[0.06, 0, f.splay]}
        >
          <mesh material={skinMat}>
            <sphereGeometry args={[f.r * 1.05, 10, 10]} />
          </mesh>
          <mesh position={[0, -f.l1 * 0.5, 0]} material={skinMat} castShadow>
            <capsuleGeometry args={[f.r, f.l1 * 0.72, 8, 12]} />
          </mesh>
          <group
            ref={(el) => { handRef.current.fingerMids[idx] = el; }}
            position={[0, -f.l1, 0]}
            rotation={[0.18, 0, 0]}
          >
            <mesh material={skinMat}>
              <sphereGeometry args={[f.r * 0.94, 10, 10]} />
            </mesh>
            <mesh position={[0, -f.l2 * 0.5, 0]} material={skinMat} castShadow>
              <capsuleGeometry args={[f.r * 0.9, f.l2 * 0.7, 8, 12]} />
            </mesh>
            <group position={[0, -f.l2, 0]} rotation={[0.14, 0, 0]}>
              <mesh position={[0, -f.l3 * 0.5, 0]} material={skinMat} castShadow>
                <capsuleGeometry args={[f.r * 0.8, f.l3 * 0.65, 8, 12]} />
              </mesh>
            </group>
          </group>
        </group>
      ))}
    </group>
  );
}

/**
 * Clean, sculptural, zero-z-fighting modern hairstyle.
 * Every volume sits cleanly outside headGeo (max r=0.258) so zero skin speckles peek through.
 */
function SculptedHair({
  hairMat,
  hairHighlightMat,
}: {
  hairMat: THREE.MeshStandardMaterial;
  hairHighlightMat: THREE.MeshStandardMaterial;
}) {
  return (
    <group>
      {/* Main smooth skull cap tilted BACK cleanly behind forehead & eyebrows — zero bandit mask! */}
      <mesh
        position={[0, 0.115, -0.05]}
        rotation={[-0.52, 0, 0]}
        scale={[1.03, 0.96, 0.98]}
        material={hairMat}
        castShadow
      >
        <sphereGeometry args={[0.272, 40, 28, 0, Math.PI * 2, 0, Math.PI * 0.54]} />
      </mesh>

      {/* Solid full back/nape coverage so side & 3/4 views are completely seamless */}
      <mesh position={[0, 0.02, -0.155]} scale={[0.96, 1.05, 0.66]} material={hairMat} castShadow>
        <sphereGeometry args={[0.236, 28, 22]} />
      </mesh>

      {/* Neat rounded side walls strictly BEHIND eye/brow plane (z <= -0.02) */}
      {[-1, 1].map((dir) => (
        <group key={dir}>
          <mesh
            position={[dir * 0.224, 0.14, -0.055]}
            rotation={[0.08, 0, dir * -0.12]}
            scale={[0.4, 0.88, 0.78]}
            material={hairMat}
            castShadow
          >
            <sphereGeometry args={[0.128, 22, 18]} />
          </mesh>
          <mesh
            position={[dir * 0.238, 0.045, -0.045]}
            rotation={[0.12, 0, dir * 0.04]}
            scale={[0.22, 0.58, 0.44]}
            material={hairMat}
          >
            <sphereGeometry args={[0.088, 16, 14]} />
          </mesh>
        </group>
      ))}

      {/* Sculpted voluminous modern swept-up crest sitting gracefully ABOVE the forehead */}
      <mesh
        position={[-0.085, 0.305, 0.075]}
        rotation={[0.22, -0.15, 0.32]}
        scale={[1.06, 0.64, 0.86]}
        material={hairMat}
        castShadow
      >
        <sphereGeometry args={[0.142, 24, 18]} />
      </mesh>
      <mesh
        position={[0.025, 0.345, 0.052]}
        rotation={[0.16, 0.08, -0.12]}
        scale={[1.2, 0.66, 0.94]}
        material={hairHighlightMat}
        castShadow
      >
        <sphereGeometry args={[0.148, 26, 20]} />
      </mesh>
      <mesh
        position={[0.14, 0.3, 0.04]}
        rotation={[0.2, 0.18, -0.35]}
        scale={[0.98, 0.6, 0.82]}
        material={hairMat}
        castShadow
      >
        <sphereGeometry args={[0.13, 24, 18]} />
      </mesh>

      {/* Clean swept front hairline wave tucked safely above eyebrows (y >= 0.235) */}
      <mesh
        position={[0.08, 0.275, 0.165]}
        rotation={[0.52, 0.25, -0.38]}
        scale={[1.38, 0.46, 0.5]}
        material={hairHighlightMat}
        castShadow
      >
        <capsuleGeometry args={[0.062, 0.14, 10, 18]} />
      </mesh>
      <mesh
        position={[-0.125, 0.258, 0.15]}
        rotation={[0.45, -0.22, 0.34]}
        scale={[1.08, 0.44, 0.46]}
        material={hairMat}
        castShadow
      >
        <capsuleGeometry args={[0.054, 0.11, 10, 16]} />
      </mesh>

      {/* Rear crown wave blending quiff naturally into back head */}
      <mesh
        position={[0, 0.305, -0.1]}
        rotation={[-0.25, 0, 0]}
        scale={[1.35, 0.64, 0.95]}
        material={hairMat}
        castShadow
      >
        <sphereGeometry args={[0.16, 24, 18]} />
      </mesh>
    </group>
  );
}

export function AvatarRig3D({
  scrollRef,
  waveTrigger,
  introReady,
  reducedMotion,
  isMobile,
  onPhaseChange,
}: AvatarRig3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const pelvisRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeLidRef = useRef<THREE.Mesh>(null);
  const rightEyeLidRef = useRef<THREE.Mesh>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const leftWristRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const rightWristRef = useRef<THREE.Group>(null);

  const leftHandRef = useRef<HandRefs>({ thumb: null, fingers: [], fingerMids: [] });
  const rightHandRef = useRef<HandRefs>({ thumb: null, fingers: [], fingerMids: [] });

  const animRef = useRef<{
    state: AvatarAnimPhase;
    clock: number;
    stateTime: number;
    nextBlink: number;
    blinkPhase: number;
    lastTrigger: number;
    startedGreeting: boolean;
  }>({
    state: reducedMotion ? 'idle' : 'entrance',
    clock: 0,
    stateTime: 0,
    nextBlink: 2.2,
    blinkPhase: 0,
    lastTrigger: 0,
    startedGreeting: false,
  });

  const setPhase = (next: AvatarAnimPhase) => {
    if (animRef.current.state !== next) {
      animRef.current.state = next;
      animRef.current.stateTime = 0;
      onPhaseChange?.(next);
    }
  };

  useEffect(() => {
    if (waveTrigger > animRef.current.lastTrigger) {
      animRef.current.lastTrigger = waveTrigger;
      if (animRef.current.state === 'idle' && !reducedMotion) {
        setPhase('wave');
      }
    }
  }, [waveTrigger, reducedMotion]);

  const resources = useMemo(() => {
    const hairTex = createHairTextures();
    const teeMap = createTeeTexture();
    const irisMap = createIrisTexture();

    const skinMat = new THREE.MeshStandardMaterial({
      color: COLORS.skin,
      roughness: 0.56,
      metalness: 0.01,
    });
    const hairMat = new THREE.MeshStandardMaterial({
      color: COLORS.hairBase,
      map: hairTex.map,
      bumpMap: hairTex.bumpMap,
      bumpScale: 0.012,
      roughness: 0.66,
      metalness: 0.04,
    });
    const hairHighlightMat = new THREE.MeshStandardMaterial({
      color: COLORS.hairHighlight,
      map: hairTex.map,
      bumpMap: hairTex.bumpMap,
      bumpScale: 0.014,
      roughness: 0.58,
      metalness: 0.06,
    });
    const irisMat = new THREE.MeshBasicMaterial({ map: irisMap });
    const teeMat = new THREE.MeshStandardMaterial({
      color: '#dde2ea',
      map: teeMap,
      roughness: 0.85,
      metalness: 0.03,
    });
    const trousersMat = new THREE.MeshStandardMaterial({
      color: COLORS.trousers,
      roughness: 0.88,
      metalness: 0.02,
    });

    // Clean athletic-stylized torso with flat straight shirt hem overlapping the waist
    const torsoPts = [
      new THREE.Vector2(0.0, -0.44),
      new THREE.Vector2(0.242, -0.43),
      new THREE.Vector2(0.236, -0.25),
      new THREE.Vector2(0.278, -0.02),
      new THREE.Vector2(0.332, 0.2),
      new THREE.Vector2(0.305, 0.34),
      new THREE.Vector2(0.14, 0.415),
      new THREE.Vector2(0.0, 0.42),
    ];
    const torsoGeo = new THREE.LatheGeometry(torsoPts, 36);

    // Smooth handsome stylized head — slightly sculpted jawline
    const headPts = [
      new THREE.Vector2(0.0, -0.305),
      new THREE.Vector2(0.098, -0.285),
      new THREE.Vector2(0.195, -0.2),
      new THREE.Vector2(0.25, -0.04),
      new THREE.Vector2(0.258, 0.1),
      new THREE.Vector2(0.242, 0.22),
      new THREE.Vector2(0.155, 0.305),
      new THREE.Vector2(0.0, 0.32),
    ];
    const headGeo = new THREE.LatheGeometry(headPts, 44);

    // Tailored short sleeve with gentle outward cuff flare (bottom -> top winding for outward normals!)
    const sleevePts = [
      new THREE.Vector2(0.0, 0.08),
      new THREE.Vector2(0.086, 0.068),
      new THREE.Vector2(0.094, -0.02),
      new THREE.Vector2(0.084, -0.17),
      new THREE.Vector2(0.087, -0.2),
      new THREE.Vector2(0.068, -0.2),
      new THREE.Vector2(0.0, -0.19),
    ].reverse();
    const sleeveGeo = new THREE.LatheGeometry(sleevePts, 28);

    // Smooth tapered upper arm (bottom -> top winding for lush outward 3D shading!)
    const upperArmPts = [
      new THREE.Vector2(0.0, -0.08),
      new THREE.Vector2(0.067, -0.08),
      new THREE.Vector2(0.064, -0.24),
      new THREE.Vector2(0.059, -0.384),
      new THREE.Vector2(0.0, -0.39),
    ].reverse();
    const upperArmGeo = new THREE.LatheGeometry(upperArmPts, 24);

    // Smooth tapered forearm (bottom -> top winding for outward normals!)
    const forearmPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.059, 0.0),
      new THREE.Vector2(0.056, -0.12),
      new THREE.Vector2(0.046, -0.26),
      new THREE.Vector2(0.042, -0.335),
      new THREE.Vector2(0.0, -0.34),
    ].reverse();
    const forearmGeo = new THREE.LatheGeometry(forearmPts, 24);

    // Tailored straight-tapered navy joggers/chinos (bottom -> top winding for outward normals!)
    const legPts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.126, 0.0),
      new THREE.Vector2(0.118, -0.34),
      new THREE.Vector2(0.094, -0.58),
      new THREE.Vector2(0.096, -0.78),
      new THREE.Vector2(0.068, -1.04),
      new THREE.Vector2(0.0, -1.06),
    ].reverse();
    const legGeo = new THREE.LatheGeometry(legPts, 28);

    // Warm confident natural smile
    const smileGeo = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.072, 0.019, 0.012),
        new THREE.Vector3(0, -0.026, 0.032),
        new THREE.Vector3(0.072, 0.019, 0.012)
      ),
      26,
      0.0105,
      10,
      false
    );
    // Subtle friendly upper lash arcs (adds huge character warmth & polish)
    const lashL = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.044, 0.024, 0.026),
        new THREE.Vector3(0, 0.044, 0.032),
        new THREE.Vector3(0.044, 0.02, 0.026)
      ),
      14,
      0.0055,
      8,
      false
    );
    const browL = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(-0.142, 0.126, 0.214),
        new THREE.Vector3(-0.092, 0.152, 0.244),
        new THREE.Vector3(-0.046, 0.132, 0.244)
      ),
      14,
      0.0115,
      8,
      false
    );
    const browR = new THREE.TubeGeometry(
      new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(0.046, 0.132, 0.244),
        new THREE.Vector3(0.092, 0.152, 0.244),
        new THREE.Vector3(0.142, 0.126, 0.214)
      ),
      14,
      0.0115,
      8,
      false
    );

    return {
      hairTex,
      teeMap,
      irisMap,
      skinMat,
      hairMat,
      hairHighlightMat,
      irisMat,
      teeMat,
      trousersMat,
      torsoGeo,
      headGeo,
      sleeveGeo,
      upperArmGeo,
      forearmGeo,
      legGeo,
      smileGeo,
      lashL,
      browL,
      browR,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.hairTex.map.dispose();
      resources.hairTex.bumpMap.dispose();
      resources.teeMap.dispose();
      resources.irisMap.dispose();
      resources.skinMat.dispose();
      resources.hairMat.dispose();
      resources.hairHighlightMat.dispose();
      resources.irisMat.dispose();
      resources.teeMat.dispose();
      resources.trousersMat.dispose();
      resources.torsoGeo.dispose();
      resources.headGeo.dispose();
      resources.sleeveGeo.dispose();
      resources.upperArmGeo.dispose();
      resources.forearmGeo.dispose();
      resources.legGeo.dispose();
      resources.smileGeo.dispose();
      resources.lashL.dispose();
      resources.browL.dispose();
      resources.browR.dispose();
    };
  }, [resources]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const a = animRef.current;
    a.clock += dt;
    if (introReady) a.stateTime += dt;

    if (introReady && !reducedMotion && !a.startedGreeting) {
      if (a.state === 'entrance' && a.stateTime > 0.55) {
        a.startedGreeting = true;
        setPhase('wave');
      }
    } else if (a.state === 'wave' && a.stateTime > 2.75) {
      setPhase('idle');
    }

    const root = rootRef.current;
    const pelvis = pelvisRef.current;
    const torso = torsoRef.current;
    const head = headRef.current;
    const lShoulder = leftShoulderRef.current;
    const lElbow = leftElbowRef.current;
    const lWrist = leftWristRef.current;
    const rShoulder = rightShoulderRef.current;
    const rElbow = rightElbowRef.current;
    const rWrist = rightWristRef.current;

    if (!root || !pelvis || !torso || !head || !lShoulder || !lElbow || !lWrist || !rShoulder || !rElbow || !rWrist) {
      return;
    }

    const ch = scrollRef.current.chapterIndex;
    const target = getAvatarChapterTarget(ch, isMobile);
    const pointerX = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const pointerY = reducedMotion ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);

    const bob = reducedMotion ? 0 : Math.sin(a.clock * 1.45) * 0.016;
    const rate = reducedMotion ? 8 : 3.8;
    root.position.x = damp(root.position.x, target.x, rate, dt);
    root.position.y = damp(root.position.y, target.y + bob, rate, dt);
    root.position.z = damp(root.position.z, target.z, rate, dt);
    root.rotation.y = damp(root.rotation.y, target.rotY, rate, dt);
    const sc = damp(root.scale.x, target.scale, rate, dt);
    root.scale.setScalar(sc);

    const breath = reducedMotion ? 0 : Math.sin(a.clock * 2.0);
    torso.scale.set(1 + breath * 0.007, 1 + breath * 0.009, 1 + breath * 0.007);
    torso.rotation.y = damp(torso.rotation.y, (a.state === 'wave' ? -0.06 : 0) + pointerX * 0.06, 5, dt);

    head.rotation.z = damp(
      head.rotation.z,
      reducedMotion ? 0 : a.state === 'wave' ? -0.075 : Math.sin(a.clock * 0.85) * 0.016,
      6,
      dt
    );
    head.rotation.y = damp(head.rotation.y, pointerX * 0.2 + (a.state === 'wave' ? 0.06 : 0), 6, dt);
    head.rotation.x = damp(head.rotation.x, -pointerY * 0.08 + (a.state === 'wave' ? -0.025 : 0), 6, dt);

    // Relaxed left arm
    lShoulder.rotation.z = damp(lShoulder.rotation.z, -0.14 - breath * 0.01, 6, dt);
    lShoulder.rotation.x = damp(lShoulder.rotation.x, 0.04, 6, dt);
    lElbow.rotation.z = damp(lElbow.rotation.z, 0.07, 6, dt);
    lElbow.rotation.x = damp(lElbow.rotation.x, -0.16, 6, dt);
    lWrist.rotation.y = damp(lWrist.rotation.y, 0.35, 6, dt);
    leftHandRef.current.fingers.forEach((fg, i) => {
      if (!fg) return;
      fg.rotation.x = damp(fg.rotation.x, 0.3 + i * 0.05, 6, dt);
      const mid = leftHandRef.current.fingerMids[i];
      if (mid) mid.rotation.x = damp(mid.rotation.x, 0.28 + i * 0.04, 6, dt);
    });

    // Right arm — waving with articulated 5 fingers!
    if (a.state === 'wave' && !reducedMotion) {
      const waveOsc = Math.sin(a.stateTime * 8.8);
      rShoulder.rotation.z = damp(rShoulder.rotation.z, 2.02, 7.2, dt);
      rShoulder.rotation.x = damp(rShoulder.rotation.x, -0.16, 7.2, dt);
      rElbow.rotation.z = damp(rElbow.rotation.z, 0.64 + waveOsc * 0.26, 12, dt);
      rElbow.rotation.x = damp(rElbow.rotation.x, -0.14, 8, dt);
      rWrist.rotation.z = damp(rWrist.rotation.z, waveOsc * 0.22, 14, dt);
      rWrist.rotation.y = damp(rWrist.rotation.y, 0.12, 8, dt);
      rightHandRef.current.fingers.forEach((fg, i) => {
        if (!fg) return;
        const ripple = Math.sin(a.stateTime * 8.8 - i * 0.35) * 0.08;
        fg.rotation.x = damp(fg.rotation.x, 0.04 + ripple, 10, dt);
        const mid = rightHandRef.current.fingerMids[i];
        if (mid) mid.rotation.x = damp(mid.rotation.x, 0.06 + ripple * 0.6, 10, dt);
      });
      if (rightHandRef.current.thumb) {
        rightHandRef.current.thumb.rotation.z = damp(rightHandRef.current.thumb.rotation.z, 0.86 + waveOsc * 0.06, 10, dt);
      }
    } else {
      rShoulder.rotation.z = damp(rShoulder.rotation.z, 0.14 + breath * 0.01, 5.5, dt);
      rShoulder.rotation.x = damp(rShoulder.rotation.x, 0.04, 5.5, dt);
      rElbow.rotation.z = damp(rElbow.rotation.z, -0.07, 5.5, dt);
      rElbow.rotation.x = damp(rElbow.rotation.x, -0.16, 5.5, dt);
      rWrist.rotation.z = damp(rWrist.rotation.z, 0, 6, dt);
      rWrist.rotation.y = damp(rWrist.rotation.y, -0.35, 6, dt);
      rightHandRef.current.fingers.forEach((fg, i) => {
        if (!fg) return;
        fg.rotation.x = damp(fg.rotation.x, 0.3 + i * 0.05, 6, dt);
        const mid = rightHandRef.current.fingerMids[i];
        if (mid) mid.rotation.x = damp(mid.rotation.x, 0.28 + i * 0.04, 6, dt);
      });
      if (rightHandRef.current.thumb) {
        rightHandRef.current.thumb.rotation.z = damp(rightHandRef.current.thumb.rotation.z, 0.62, 6, dt);
      }
    }

    const browLift = a.state === 'wave' ? 0.012 : 0;
    if (leftBrowRef.current) leftBrowRef.current.position.y = damp(leftBrowRef.current.position.y, browLift, 8, dt);
    if (rightBrowRef.current) rightBrowRef.current.position.y = damp(rightBrowRef.current.position.y, browLift, 8, dt);

    if (!reducedMotion && a.clock >= a.nextBlink) {
      a.blinkPhase = 1;
      a.nextBlink = a.clock + 2.6 + Math.random() * 2.5;
    }
    if (a.blinkPhase > 0) a.blinkPhase = Math.max(0, a.blinkPhase - dt * 6.5);
    const blinkScale = a.blinkPhase > 0 ? Math.sin(a.blinkPhase * Math.PI) : 0;
    if (leftEyeLidRef.current && rightEyeLidRef.current) {
      leftEyeLidRef.current.scale.y = Math.max(0.01, blinkScale);
      rightEyeLidRef.current.scale.y = Math.max(0.01, blinkScale);
      leftEyeLidRef.current.visible = blinkScale > 0.04;
      rightEyeLidRef.current.visible = blinkScale > 0.04;
    }
  });

  return (
    <group ref={rootRef} position={[isMobile ? 1.4 : 4.2, -0.22, -0.5]} scale={0.82}>
      {/* PELVIS / WAIST — rounded clean trouser waist joining hips smoothly with zero lip */}
      <group ref={pelvisRef} position={[0, -0.06, 0]}>
        <mesh position={[0, 0.02, 0]} scale={[1.05, 1.0, 0.67]} material={resources.trousersMat} castShadow>
          <cylinderGeometry args={[0.23, 0.228, 0.2, 28]} />
        </mesh>

        {/* LEGS — Dark Navy Tapered Chinos + Crisp White/Cobalt Sneakers */}
        {[-1, 1].map((dir) => (
          <group key={dir} position={[dir * 0.132, -0.08, 0]} rotation={[0, dir * 0.075, dir * 0.018]}>
            <mesh geometry={resources.legGeo} material={resources.trousersMat} castShadow receiveShadow />
            {/* Ribbed cuff */}
            <mesh position={[0, -1.02, 0]}>
              <cylinderGeometry args={[0.074, 0.067, 0.075, 20]} />
              <meshStandardMaterial color={COLORS.trousersCuff} roughness={0.9} />
            </mesh>
            {/* Minimalist low-top white sneakers */}
            <group position={[0, -1.12, 0.068]}>
              <mesh position={[0, -0.036, 0]} scale={[1.02, 0.54, 1.98]} castShadow>
                <capsuleGeometry args={[0.08, 0.062, 8, 16]} />
                <meshStandardMaterial color={COLORS.shoeSole} roughness={0.76} />
              </mesh>
              <mesh position={[0, 0.014, -0.016]} scale={[0.92, 0.78, 1.65]} castShadow>
                <sphereGeometry args={[0.086, 22, 16]} />
                <meshStandardMaterial color={COLORS.shoeUpper} roughness={0.54} />
              </mesh>
              {/* Subtle dark tongue/lace detail */}
              <mesh position={[0, 0.056, 0.025]} rotation={[0.45, 0, 0]} scale={[0.68, 0.3, 0.7]}>
                <sphereGeometry args={[0.052, 12, 10]} />
                <meshStandardMaterial color={COLORS.shoeLace} roughness={0.8} />
              </mesh>
              {/* Restrained cobalt-blue heel accent */}
              <mesh position={[0, 0.022, -0.13]} scale={[0.94, 0.68, 0.42]}>
                <sphereGeometry args={[0.066, 16, 12]} />
                <meshStandardMaterial color={COLORS.shoeAccent} roughness={0.42} />
              </mesh>
            </group>
          </group>
        ))}

        {/* TORSO — Clean Fitted Matte-Charcoal Crew-Neck T-Shirt */}
        <group ref={torsoRef} position={[0, 0.42, 0]}>
          <mesh
            geometry={resources.torsoGeo}
            scale={[1.06, 1.0, 0.66]}
            material={resources.teeMat}
            castShadow
            receiveShadow
          />

          {/* Crisp overlapping bottom shirt hem hiding waistband cleanly */}
          <mesh position={[0, -0.435, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1.06, 0.69, 1.0]}>
            <torusGeometry args={[0.238, 0.025, 12, 36]} />
            <meshStandardMaterial color={COLORS.teeTrim} roughness={0.88} />
          </mesh>

          {/* Clean crew-neck collar rib trim */}
          <mesh position={[0, 0.398, 0.012]} rotation={[Math.PI / 2 + 0.16, 0, 0]}>
            <torusGeometry args={[0.128, 0.02, 12, 32]} />
            <meshStandardMaterial color={COLORS.teeTrim} roughness={0.86} />
          </mesh>

          {/* Natural Neck */}
          <mesh position={[0, 0.495, 0]} material={resources.skinMat} castShadow>
            <cylinderGeometry args={[0.088, 0.106, 0.24, 24]} />
          </mesh>

          {/* HEAD — Clean-Shaven, Friendly, Polished Stylized Developer Face */}
          <group ref={headRef} position={[0, 0.835, 0.01]}>
            <mesh
              geometry={resources.headGeo}
              scale={[0.98, 1.02, 0.94]}
              material={resources.skinMat}
              castShadow
              receiveShadow
            />

            {/* Ears */}
            {[-1, 1].map((dir) => (
              <group key={dir} position={[dir * 0.25, -0.008, -0.024]}>
                <mesh scale={[0.44, 0.84, 0.56]} material={resources.skinMat}>
                  <sphereGeometry args={[0.076, 18, 16]} />
                </mesh>
                <mesh position={[dir * 0.008, 0, 0.016]} scale={[0.26, 0.48, 0.26]}>
                  <sphereGeometry args={[0.05, 12, 10]} />
                  <meshStandardMaterial color={COLORS.skinDeep} roughness={0.62} />
                </mesh>
              </group>
            ))}

            {/* Soft warm cheek blush */}
            {[-1, 1].map((dir) => (
              <mesh key={dir} position={[dir * 0.14, -0.064, 0.214]} scale={[1.2, 0.62, 0.28]}>
                <sphereGeometry args={[0.048, 14, 10]} />
                <meshStandardMaterial color={COLORS.cheekTint} transparent opacity={0.18} roughness={0.95} />
              </mesh>
            ))}

            {/* Sculpted friendly nose */}
            <mesh position={[0, -0.004, 0.242]} rotation={[-0.22, 0, 0]} material={resources.skinMat}>
              <capsuleGeometry args={[0.022, 0.072, 8, 12]} />
            </mesh>
            <mesh position={[0, -0.052, 0.265]} scale={[1.08, 0.88, 1.0]}>
              <sphereGeometry args={[0.034, 18, 14]} />
              <meshStandardMaterial color={COLORS.skinWarm} roughness={0.52} />
            </mesh>

            {/* Symmetrical Expressive Dark-Brown Eyes — crisp lashline, dual catchlights, NO glasses */}
            {[-1, 1].map((dir) => (
              <group key={dir} position={[dir * 0.088, 0.045, 0.23]} rotation={[0, dir * 0.08, 0]}>
                <mesh scale={[1.0, 0.88, 0.52]}>
                  <sphereGeometry args={[0.05, 24, 18]} />
                  <meshStandardMaterial color={COLORS.eyeWhite} roughness={0.32} />
                </mesh>
                <mesh geometry={resources.lashL} rotation={[0, dir === 1 ? 0 : 0, 0]}>
                  <meshBasicMaterial color={COLORS.lash} />
                </mesh>
                <mesh position={[0, 0, 0.028]} material={resources.irisMat}>
                  <circleGeometry args={[0.0265, 28]} />
                </mesh>
                <mesh position={[0, 0, 0.0295]}>
                  <circleGeometry args={[0.012, 20]} />
                  <meshBasicMaterial color={COLORS.pupil} />
                </mesh>
                <mesh position={[0.009, 0.009, 0.0315]}>
                  <sphereGeometry args={[0.0055, 8, 8]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
                <mesh position={[-0.007, -0.006, 0.031]}>
                  <sphereGeometry args={[0.0028, 8, 8]} />
                  <meshBasicMaterial color="#FFFFFF" />
                </mesh>
                <mesh
                  ref={dir === -1 ? leftEyeLidRef : rightEyeLidRef}
                  visible={false}
                  position={[0, 0.002, 0.012]}
                  scale={[1.05, 0.01, 0.85]}
                  material={resources.skinMat}
                >
                  <sphereGeometry args={[0.052, 18, 14]} />
                </mesh>
              </group>
            ))}

            {/* Clean natural dark eyebrows */}
            <mesh ref={leftBrowRef} geometry={resources.browL} material={resources.hairMat} />
            <mesh ref={rightBrowRef} geometry={resources.browR} material={resources.hairMat} />

            {/* Warm confident smile */}
            <group position={[0, -0.138, 0.232]}>
              <mesh geometry={resources.smileGeo}>
                <meshStandardMaterial color={COLORS.lip} roughness={0.44} />
              </mesh>
            </group>

            {/* Clean, glitch-free, voluminous modern black hair */}
            <SculptedHair hairMat={resources.hairMat} hairHighlightMat={resources.hairHighlightMat} />
          </group>

          {/* LEFT ARM — Tailored flared sleeve + smooth seamless tapered arm + elbow joint + 5-finger hand */}
          <group ref={leftShoulderRef} position={[-0.33, 0.245, 0]}>
            <mesh scale={[0.96, 0.96, 0.88]} material={resources.teeMat} castShadow>
              <sphereGeometry args={[0.098, 20, 16]} />
            </mesh>
            <mesh position={[-0.01, -0.02, 0]} rotation={[0, 0, -0.04]} geometry={resources.sleeveGeo} material={resources.teeMat} castShadow />
            <mesh position={[-0.018, 0, 0]} geometry={resources.upperArmGeo} material={resources.skinMat} castShadow />
            <group ref={leftElbowRef} position={[-0.018, -0.382, 0]}>
              <mesh material={resources.skinMat} castShadow>
                <sphereGeometry args={[0.06, 18, 16]} />
              </mesh>
              <mesh geometry={resources.forearmGeo} material={resources.skinMat} castShadow />
              <group ref={leftWristRef} position={[0, -0.33, 0]}>
                <AnatomicalHand side="left" skinMat={resources.skinMat} handRef={leftHandRef} />
              </group>
            </group>
          </group>

          {/* RIGHT ARM — Tailored flared sleeve + smooth seamless tapered arm + elbow joint + 5-finger waving hand */}
          <group ref={rightShoulderRef} position={[0.33, 0.245, 0]}>
            <mesh scale={[0.96, 0.96, 0.88]} material={resources.teeMat} castShadow>
              <sphereGeometry args={[0.098, 20, 16]} />
            </mesh>
            <mesh position={[0.01, -0.02, 0]} rotation={[0, 0, 0.04]} geometry={resources.sleeveGeo} material={resources.teeMat} castShadow />
            <mesh position={[0.018, 0, 0]} geometry={resources.upperArmGeo} material={resources.skinMat} castShadow />
            <group ref={rightElbowRef} position={[0.018, -0.382, 0]}>
              <mesh material={resources.skinMat} castShadow>
                <sphereGeometry args={[0.06, 18, 16]} />
              </mesh>
              <mesh geometry={resources.forearmGeo} material={resources.skinMat} castShadow />
              <group ref={rightWristRef} position={[0, -0.33, 0]}>
                <AnatomicalHand side="right" skinMat={resources.skinMat} handRef={rightHandRef} />
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
