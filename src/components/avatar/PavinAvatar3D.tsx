import { Component, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

export type AvatarAnimationState = 'entrance' | 'wave' | 'idle';

interface PavinAvatar3DProps {
  waveTrigger: number;
  onPhaseChange?: (phase: AvatarAnimationState) => void;
  reducedMotion?: boolean;
  /** Optional static pose override for clean studio captures */
  staticPose?: 'idle' | 'wave' | 'logo';
}

/* -------------------------------------------------------------------------- */
/*  Refined Palette — Deep black hair & beard, ZERO glasses, pale-blue shirt  */
/* -------------------------------------------------------------------------- */
const COLORS = {
  skin: '#EDBF9E',
  skinWarm: '#DFA986',
  skinShadow: '#D49A79',
  hair: '#14161D',
  hairHighlight: '#242936',
  beard: '#16181F',
  brow: '#15171D',
  eyeWhite: '#FAFBFD',
  iris: '#3D2314',
  pupil: '#0B0C10',
  lip: '#9E5449',
  teeth: '#FFFFFF',
  shirt: '#B8D9F6',
  shirtShade: '#96C1E8',
  shirtCollar: '#C8E3FA',
  button: '#365573',
} as const;

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

/* -------------------------------------------------------------------------- */
/*  Sleek Sculpted Swept-Up Black Hair Locks (reference silhouette!)          */
/*  Tucked neatly along sides; thick layered textured volume on top           */
/* -------------------------------------------------------------------------- */
const HAIR_LOCKS: {
  pos: [number, number, number];
  rot: [number, number, number];
  scale: [number, number, number];
  alt?: boolean;
}[] = [
  // Smooth swept-up front quiff blending cleanly into the base cap
  { pos: [-0.08, 0.36, 0.12], rot: [0.35, -0.15, -0.35], scale: [0.14, 0.14, 0.16] },
  { pos: [0.04, 0.4, 0.1], rot: [0.32, 0.05, -0.45], scale: [0.15, 0.16, 0.16], alt: true },
  { pos: [0.15, 0.37, 0.07], rot: [0.28, 0.16, -0.58], scale: [0.13, 0.14, 0.15] },
  // Full crown volume (wide, rounded, cohesive silhouette)
  { pos: [-0.12, 0.35, -0.02], rot: [-0.12, -0.15, 0.12], scale: [0.19, 0.15, 0.2] },
  { pos: [0.02, 0.38, -0.03], rot: [-0.15, 0.04, -0.2], scale: [0.21, 0.15, 0.21], alt: true },
  { pos: [0.16, 0.34, -0.04], rot: [-0.18, 0.18, -0.36], scale: [0.17, 0.14, 0.18] },
  // Soft front swept edge
  { pos: [-0.02, 0.34, 0.2], rot: [0.68, 0.05, -0.28], scale: [0.13, 0.11, 0.13], alt: true },
  { pos: [0.1, 0.33, 0.17], rot: [0.62, 0.2, -0.46], scale: [0.12, 0.1, 0.12] },
  // Smooth rounded back volume
  { pos: [0.0, 0.2, -0.2], rot: [-0.32, 0, 0], scale: [0.31, 0.24, 0.16] },
];

/* -------------------------------------------------------------------------- */
/*  Articulated 3D Character Rig (Real Three.js Hierarchy)                    */
/* -------------------------------------------------------------------------- */
function PavinCharacterRig({
  waveTrigger,
  onPhaseChange,
  reducedMotion,
  staticPose,
}: PavinAvatar3DProps) {
  const rootRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeLidRef = useRef<THREE.Mesh>(null);
  const rightEyeLidRef = useRef<THREE.Mesh>(null);
  const leftBrowRef = useRef<THREE.Mesh>(null);
  const rightBrowRef = useRef<THREE.Mesh>(null);
  const leftShoulderRef = useRef<THREE.Group>(null);
  const leftElbowRef = useRef<THREE.Group>(null);
  const rightShoulderRef = useRef<THREE.Group>(null);
  const rightElbowRef = useRef<THREE.Group>(null);
  const rightWristRef = useRef<THREE.Group>(null);

  const animRef = useRef<{
    state: AvatarAnimationState;
    clock: number;
    stateTime: number;
    nextBlink: number;
    blinkPhase: number;
    lastTrigger: number;
  }>({
    state: staticPose === 'wave' ? 'wave' : reducedMotion || staticPose ? 'idle' : 'entrance',
    clock: 0,
    stateTime: 0,
    nextBlink: 2.4,
    blinkPhase: 0,
    lastTrigger: 0,
  });

  const setPhase = (next: AvatarAnimationState) => {
    if (animRef.current.state !== next) {
      animRef.current.state = next;
      animRef.current.stateTime = 0;
      onPhaseChange?.(next);
    }
  };

  useEffect(() => {
    if (waveTrigger > animRef.current.lastTrigger) {
      animRef.current.lastTrigger = waveTrigger;
      if (animRef.current.state === 'idle' && !reducedMotion && !staticPose) {
        setPhase('wave');
      }
    }
  }, [waveTrigger, reducedMotion, staticPose]);

  useEffect(() => {
    onPhaseChange?.(
      staticPose === 'wave' ? 'wave' : reducedMotion || staticPose ? 'idle' : 'entrance'
    );
  }, [reducedMotion, staticPose]);

  // Smooth sculpted curves memoized once
  const { smileGeo, moustacheGeo } = useMemo(() => {
    const sCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.082, 0.018, 0.012),
      new THREE.Vector3(0, -0.032, 0.032),
      new THREE.Vector3(0.082, 0.018, 0.012)
    );
    const mCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(-0.095, -0.012, 0.002),
      new THREE.Vector3(0, 0.018, 0.024),
      new THREE.Vector3(0.095, -0.012, 0.002)
    );
    return {
      smileGeo: new THREE.TubeGeometry(sCurve, 24, 0.011, 12, false),
      moustacheGeo: new THREE.TubeGeometry(mCurve, 24, 0.02, 12, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      smileGeo.dispose();
      moustacheGeo.dispose();
    };
  }, [smileGeo, moustacheGeo]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const a = animRef.current;
    a.clock += dt;
    a.stateTime += dt;

    if (!reducedMotion && !staticPose) {
      if (a.state === 'entrance' && a.stateTime > 0.6) {
        setPhase('wave');
      } else if (a.state === 'wave' && a.stateTime > 2.7) {
        setPhase('idle');
      }
    }

    const root = rootRef.current;
    const torso = torsoRef.current;
    const head = headRef.current;
    const lShoulder = leftShoulderRef.current;
    const lElbow = leftElbowRef.current;
    const rShoulder = rightShoulderRef.current;
    const rElbow = rightElbowRef.current;
    const rWrist = rightWristRef.current;

    if (!root || !torso || !head || !lShoulder || !lElbow || !rShoulder || !rElbow || !rWrist) {
      return;
    }

    const pointerX = reducedMotion || staticPose ? 0 : THREE.MathUtils.clamp(state.pointer.x, -1, 1);
    const pointerY = reducedMotion || staticPose ? 0 : THREE.MathUtils.clamp(state.pointer.y, -1, 1);

    // 1. Root entrance + subtle floating bob (centered nicely inside frame)
    const floatY = reducedMotion || staticPose ? 0 : Math.sin(a.clock * 1.45) * 0.025;
    root.position.x = damp(root.position.x, -0.06, 6.5, dt);
    root.position.y = damp(root.position.y, -0.52 + floatY, 6.5, dt);
    const targetScale = damp(root.scale.x, 1, 6.5, dt);
    root.scale.setScalar(targetScale);

    // 2. Gentle breathing on torso
    const breath = reducedMotion || staticPose ? 0 : Math.sin(a.clock * 2.0);
    torso.scale.set(1 + breath * 0.008, 1 + breath * 0.012, 1 + breath * 0.008);
    torso.rotation.y = damp(
      torso.rotation.y,
      (a.state === 'wave' ? -0.08 : 0) + pointerX * 0.07,
      5,
      dt
    );

    // 3. Head movement — friendly tilt during wave + gentle pointer tracking
    const headTiltZ =
      a.state === 'wave'
        ? -0.09
        : reducedMotion || staticPose
          ? 0
          : Math.sin(a.clock * 0.85) * 0.02;
    const headYaw =
      staticPose === 'logo'
        ? 0.04
        : pointerX * 0.2 + (a.state === 'wave' ? 0.05 : Math.sin(a.clock * 0.65) * 0.035);
    const headPitch =
      staticPose === 'logo'
        ? 0.02
        : -pointerY * 0.09 + (a.state === 'wave' ? -0.03 : 0);
    head.rotation.z = damp(head.rotation.z, headTiltZ, 6, dt);
    head.rotation.y = damp(head.rotation.y, headYaw, 6, dt);
    head.rotation.x = damp(head.rotation.x, headPitch, 6, dt);

    // 4. LEFT arm (viewer's left at -X): negative Z swings slightly OUT away from body!
    lShoulder.rotation.z = damp(lShoulder.rotation.z, -0.18 - breath * 0.015, 6, dt);
    lShoulder.rotation.x = damp(lShoulder.rotation.x, 0.04, 6, dt);
    lElbow.rotation.z = damp(lElbow.rotation.z, 0.14, 6, dt);
    lElbow.rotation.x = damp(lElbow.rotation.x, -0.16, 6, dt);

    // 5. RIGHT arm (viewer's right at +X): POSITIVE Z swings UP and OUT cleanly!
    if (a.state === 'wave' && !reducedMotion) {
      const waveOsc = staticPose === 'wave' ? 0.55 : Math.sin(a.stateTime * 9.0);
      // Raise upper arm OUT and UP toward viewer's right side
      rShoulder.rotation.z = damp(rShoulder.rotation.z, 2.08, 7.5, dt);
      rShoulder.rotation.x = damp(rShoulder.rotation.x, -0.18, 7.5, dt);
      // Bend elbow upward and wave cheerfully side-to-side!
      rElbow.rotation.z = damp(rElbow.rotation.z, 0.62 + waveOsc * 0.28, 12, dt);
      rElbow.rotation.x = damp(rElbow.rotation.x, -0.15, 8, dt);
      // Subtle wrist flick + palm facing forward
      rWrist.rotation.z = damp(rWrist.rotation.z, waveOsc * 0.22, 14, dt);
      rWrist.rotation.y = damp(rWrist.rotation.y, 0.12, 8, dt);
    } else {
      // Natural relaxed resting arm angled slightly outward beside torso
      rShoulder.rotation.z = damp(rShoulder.rotation.z, 0.18 + breath * 0.015, 5.5, dt);
      rShoulder.rotation.x = damp(rShoulder.rotation.x, 0.04, 5.5, dt);
      rElbow.rotation.z = damp(rElbow.rotation.z, -0.14, 5.5, dt);
      rElbow.rotation.x = damp(rElbow.rotation.x, -0.16, 5.5, dt);
      rWrist.rotation.z = damp(rWrist.rotation.z, 0, 6, dt);
      rWrist.rotation.y = damp(rWrist.rotation.y, 0, 6, dt);
    }

    // 6. Eyebrow expressiveness
    const browLift = a.state === 'wave' ? 0.016 : 0;
    if (leftBrowRef.current) {
      leftBrowRef.current.position.y = damp(leftBrowRef.current.position.y, 0.155 + browLift, 8, dt);
    }
    if (rightBrowRef.current) {
      rightBrowRef.current.position.y = damp(rightBrowRef.current.position.y, 0.155 + browLift, 8, dt);
    }

    // 7. Natural periodic blinking
    if (!reducedMotion && !staticPose && a.clock >= a.nextBlink) {
      a.blinkPhase = 1;
      a.nextBlink = a.clock + 2.6 + Math.random() * 2.4;
    }
    if (a.blinkPhase > 0) {
      a.blinkPhase = Math.max(0, a.blinkPhase - dt * 6.5);
    }
    const blinkScale = a.blinkPhase > 0 ? Math.sin(a.blinkPhase * Math.PI) : 0;
    if (leftEyeLidRef.current && rightEyeLidRef.current) {
      leftEyeLidRef.current.scale.y = Math.max(0.01, blinkScale);
      rightEyeLidRef.current.scale.y = Math.max(0.01, blinkScale);
      leftEyeLidRef.current.visible = blinkScale > 0.04;
      rightEyeLidRef.current.visible = blinkScale > 0.04;
    }
  });

  return (
    <group
      ref={rootRef}
      position={[reducedMotion || staticPose ? -0.05 : 1.15, -0.45, 0]}
      scale={reducedMotion || staticPose ? 1 : 0.86}
    >
      {/* ============================ TORSO GROUP ============================ */}
      <group ref={torsoRef} position={[0, 0.18, 0]}>
        {/* Main sculpted pale-blue shirt torso */}
        <mesh position={[0, -0.26, 0]} scale={[1.06, 1.0, 0.72]} castShadow receiveShadow>
          <capsuleGeometry args={[0.37, 0.5, 20, 32]} />
          <meshStandardMaterial color={COLORS.shirt} roughness={0.68} metalness={0.02} />
        </mesh>

        {/* Smooth unified shoulder yoke blending cleanly into sleeves */}
        <mesh position={[0, 0.14, 0]} scale={[1.38, 0.56, 0.72]} castShadow>
          <sphereGeometry args={[0.36, 36, 24]} />
          <meshStandardMaterial color={COLORS.shirt} roughness={0.68} metalness={0.02} />
        </mesh>

        {/* Vertical button placket */}
        <mesh position={[0, -0.08, 0.275]}>
          <boxGeometry args={[0.075, 0.64, 0.036]} />
          <meshStandardMaterial color={COLORS.shirtShade} roughness={0.64} />
        </mesh>

        {/* Shirt buttons */}
        {[0.1, -0.06, -0.22].map((by) => (
          <mesh key={by} position={[0, by, 0.296]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.017, 0.017, 0.01, 16]} />
            <meshStandardMaterial color={COLORS.button} roughness={0.42} metalness={0.12} />
          </mesh>
        ))}

        {/* Crisp shirt collar stand */}
        <mesh position={[0, 0.34, 0.01]} rotation={[0.12, 0, 0]}>
          <cylinderGeometry args={[0.165, 0.225, 0.12, 28]} />
          <meshStandardMaterial color={COLORS.shirtShade} roughness={0.64} />
        </mesh>

        {/* Folded collar wings */}
        <mesh position={[-0.135, 0.31, 0.175]} rotation={[0.45, 0.45, -0.78]}>
          <boxGeometry args={[0.145, 0.18, 0.028]} />
          <meshStandardMaterial color={COLORS.shirtCollar} roughness={0.62} />
        </mesh>
        <mesh position={[0.135, 0.31, 0.175]} rotation={[0.45, -0.45, 0.78]}>
          <boxGeometry args={[0.145, 0.18, 0.028]} />
          <meshStandardMaterial color={COLORS.shirtCollar} roughness={0.62} />
        </mesh>

        {/* ============================== NECK ============================== */}
        <mesh position={[0, 0.46, 0]} castShadow>
          <cylinderGeometry args={[0.125, 0.15, 0.28, 28]} />
          <meshStandardMaterial color={COLORS.skinWarm} roughness={0.58} />
        </mesh>

        {/* ============================ HEAD GROUP =========================== */}
        <group ref={headRef} position={[0, 0.87, 0.02]}>
          {/* Smooth rounded Pixar-style head */}
          <mesh scale={[0.92, 1.09, 0.9]} castShadow receiveShadow>
            <sphereGeometry args={[0.35, 44, 38]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.54} metalness={0.01} />
          </mesh>

          {/* Subtle tapered chin */}
          <mesh position={[0, -0.155, 0.055]} scale={[0.74, 0.72, 0.76]}>
            <sphereGeometry args={[0.24, 32, 24]} />
            <meshStandardMaterial color={COLORS.skin} roughness={0.55} />
          </mesh>

          {/* Ears */}
          {[-1, 1].map((dir) => (
            <group key={dir} position={[dir * 0.325, -0.02, -0.025]}>
              <mesh scale={[0.52, 0.9, 0.62]}>
                <sphereGeometry args={[0.095, 20, 18]} />
                <meshStandardMaterial color={COLORS.skinShadow} roughness={0.58} />
              </mesh>
              <mesh position={[dir * 0.008, 0, 0.02]} scale={[0.3, 0.52, 0.32]}>
                <sphereGeometry args={[0.064, 14, 12]} />
                <meshStandardMaterial color="#C88F71" roughness={0.62} />
              </mesh>
            </group>
          ))}

          {/* Friendly sculpted nose */}
          <mesh position={[0, -0.035, 0.322]} scale={[0.85, 1.05, 1.15]}>
            <sphereGeometry args={[0.056, 24, 20]} />
            <meshStandardMaterial color={COLORS.skinWarm} roughness={0.5} />
          </mesh>

          {/* Soft warm cheeks */}
          {[-1, 1].map((dir) => (
            <mesh
              key={dir}
              position={[dir * 0.175, -0.075, 0.25]}
              scale={[1.15, 0.72, 0.35]}
            >
              <sphereGeometry args={[0.06, 14, 12]} />
              <meshStandardMaterial
                color="#E58F82"
                transparent
                opacity={0.22}
                roughness={0.9}
              />
            </mesh>
          ))}

          {/* ======== EYES (NO GLASSES — crisp, warm, expressive!) ======== */}
          {[-1, 1].map((dir) => (
            <group
              key={dir}
              position={[dir * 0.118, 0.052, 0.278]}
              rotation={[0, dir * 0.14, 0]}
            >
              <mesh scale={[1, 1.06, 0.6]}>
                <sphereGeometry args={[0.066, 24, 20]} />
                <meshStandardMaterial color={COLORS.eyeWhite} roughness={0.14} />
              </mesh>
              <mesh position={[0, 0, 0.033]} scale={[1, 1, 0.42]}>
                <sphereGeometry args={[0.042, 20, 16]} />
                <meshStandardMaterial color={COLORS.iris} roughness={0.18} />
              </mesh>
              <mesh position={[0, 0, 0.046]} scale={[1, 1, 0.28]}>
                <sphereGeometry args={[0.023, 16, 12]} />
                <meshStandardMaterial color={COLORS.pupil} roughness={0.1} />
              </mesh>
              {/* Dual glossy studio catchlights */}
              <mesh position={[0.016, 0.018, 0.054]}>
                <sphereGeometry args={[0.0095, 10, 10]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              <mesh position={[-0.012, -0.013, 0.053]}>
                <sphereGeometry args={[0.0045, 8, 8]} />
                <meshBasicMaterial color="#FFFFFF" />
              </mesh>
              {/* Animated Blinking Eyelid */}
              <mesh
                ref={dir === -1 ? leftEyeLidRef : rightEyeLidRef}
                visible={false}
                position={[0, 0.004, 0.015]}
                scale={[1.05, 0.01, 0.85]}
              >
                <sphereGeometry args={[0.068, 20, 16]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.56} />
              </mesh>
            </group>
          ))}

          {/* Natural Deep Black Eyebrows */}
          <mesh
            ref={leftBrowRef}
            position={[-0.12, 0.148, 0.285]}
            rotation={[0.06, -0.18, 0.1]}
            scale={[1.22, 0.28, 0.36]}
          >
            <capsuleGeometry args={[0.032, 0.072, 8, 16]} />
            <meshStandardMaterial color={COLORS.brow} roughness={0.5} />
          </mesh>
          <mesh
            ref={rightBrowRef}
            position={[0.12, 0.148, 0.285]}
            rotation={[0.06, 0.18, -0.1]}
            scale={[1.22, 0.28, 0.36]}
          >
            <capsuleGeometry args={[0.032, 0.072, 8, 16]} />
            <meshStandardMaterial color={COLORS.brow} roughness={0.5} />
          </mesh>

          {/* Warm Friendly Closed Smile */}
          <group position={[0, -0.162, 0.294]}>
            <mesh geometry={smileGeo}>
              <meshStandardMaterial color={COLORS.lip} roughness={0.44} />
            </mesh>
          </group>

          {/* ==== SLEEK TRIMMED DARK BLACK BEARD & MOUSTACHE ==== */}
          <group>
            {/* Tightly contoured jaw beard wrap — zero detached side spikes! */}
            <mesh position={[0, -0.168, 0.025]} scale={[0.925, 0.88, 0.91]}>
              <sphereGeometry args={[0.312, 36, 28, 0, Math.PI * 2, Math.PI * 0.56, Math.PI * 0.44]} />
              <meshStandardMaterial color={COLORS.beard} roughness={0.62} metalness={0.04} />
            </mesh>
            {/* Soft rounded chin */}
            <mesh position={[0, -0.328, 0.12]} scale={[1.05, 0.46, 0.56]}>
              <sphereGeometry args={[0.14, 24, 18]} />
              <meshStandardMaterial color={COLORS.beard} roughness={0.62} metalness={0.04} />
            </mesh>
            {/* Clean connected sculpted moustache resting gently above smile */}
            <mesh position={[0, -0.118, 0.3]} geometry={moustacheGeo}>
              <meshStandardMaterial color={COLORS.beard} roughness={0.56} metalness={0.04} />
            </mesh>
            {/* Subtle chin-lip soul patch */}
            <mesh position={[0, -0.228, 0.286]} scale={[0.72, 0.7, 0.34]}>
              <sphereGeometry args={[0.04, 14, 12]} />
              <meshStandardMaterial color={COLORS.beard} roughness={0.62} />
            </mesh>
          </group>

          {/* ==== DEEP BLACK STYLISH VOLUMINOUS HAIRSTYLE ==== */}
          <group>
            {/* Smooth base hair cap */}
            <mesh position={[0, 0.14, -0.04]} scale={[0.94, 0.96, 0.93]} castShadow>
              <sphereGeometry args={[0.348, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.52]} />
              <meshStandardMaterial
                color={COLORS.hair}
                roughness={0.38}
                metalness={0.1}
              />
            </mesh>

            {/* Layered swept-up sculpted locks */}
            {HAIR_LOCKS.map((lock, idx) => (
              <mesh
                key={idx}
                position={lock.pos}
                rotation={lock.rot}
                scale={lock.scale}
                castShadow
              >
                <sphereGeometry args={[1, 22, 18]} />
                <meshStandardMaterial
                  color={lock.alt ? COLORS.hairHighlight : COLORS.hair}
                  roughness={0.36}
                  metalness={0.11}
                />
              </mesh>
            ))}
          </group>
        </group>

        {/* ============================ LEFT ARM ============================= */}
        <group ref={leftShoulderRef} position={[-0.45, 0.12, 0]}>
          <mesh scale={[0.96, 0.96, 0.9]}>
            <sphereGeometry args={[0.145, 22, 18]} />
            <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
          </mesh>
          <mesh position={[-0.02, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.34, 14, 22]} />
            <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
          </mesh>
          <group ref={leftElbowRef} position={[-0.02, -0.46, 0]}>
            <mesh position={[0, -0.2, 0.03]} castShadow>
              <capsuleGeometry args={[0.095, 0.28, 14, 20]} />
              <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.35, 0.04]}>
              <cylinderGeometry args={[0.102, 0.096, 0.075, 20]} />
              <meshStandardMaterial color={COLORS.shirtShade} roughness={0.64} />
            </mesh>
            <mesh position={[0, -0.45, 0.05]} scale={[0.8, 1.0, 0.54]}>
              <sphereGeometry args={[0.09, 18, 16]} />
              <meshStandardMaterial color={COLORS.skin} roughness={0.55} />
            </mesh>
          </group>
        </group>

        {/* ==================== RIGHT ARM (RIGGED TO WAVE!) ================== */}
        <group ref={rightShoulderRef} position={[0.45, 0.12, 0]}>
          <mesh scale={[0.96, 0.96, 0.9]}>
            <sphereGeometry args={[0.145, 22, 18]} />
            <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
          </mesh>
          <mesh position={[0.02, -0.24, 0]} castShadow>
            <capsuleGeometry args={[0.11, 0.34, 14, 22]} />
            <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
          </mesh>

          <group ref={rightElbowRef} position={[0.02, -0.46, 0]}>
            <mesh position={[0, -0.2, 0.03]} castShadow>
              <capsuleGeometry args={[0.095, 0.28, 14, 20]} />
              <meshStandardMaterial color={COLORS.shirt} roughness={0.68} />
            </mesh>
            <mesh position={[0, -0.35, 0.04]}>
              <cylinderGeometry args={[0.102, 0.096, 0.075, 20]} />
              <meshStandardMaterial color={COLORS.shirtShade} roughness={0.64} />
            </mesh>

            {/* Right wrist + sculpted waving palm & fingers */}
            <group ref={rightWristRef} position={[0, -0.42, 0.04]}>
              <mesh position={[0, -0.055, 0.01]} scale={[0.9, 0.96, 0.46]}>
                <sphereGeometry args={[0.088, 20, 16]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.55} />
              </mesh>
              <mesh position={[-0.078, -0.038, 0.014]} rotation={[0, 0, 0.72]}>
                <capsuleGeometry args={[0.02, 0.056, 8, 12]} />
                <meshStandardMaterial color={COLORS.skin} roughness={0.55} />
              </mesh>
              {[
                { x: -0.048, y: -0.132, len: 0.066, rz: 0.14 },
                { x: -0.014, y: -0.146, len: 0.078, rz: 0.04 },
                { x: 0.02, y: -0.142, len: 0.074, rz: -0.05 },
                { x: 0.052, y: -0.128, len: 0.058, rz: -0.16 },
              ].map((f, i) => (
                <mesh key={i} position={[f.x, f.y, 0.012]} rotation={[0, 0, f.rz]}>
                  <capsuleGeometry args={[0.017, f.len, 8, 12]} />
                  <meshStandardMaterial color={COLORS.skin} roughness={0.55} />
                </mesh>
              ))}
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}

class CanvasErrorBoundary extends Component<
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

export default function PavinAvatar3D({
  waveTrigger,
  onPhaseChange,
  reducedMotion = false,
  staticPose,
}: PavinAvatar3DProps) {
  const isLogo = staticPose === 'logo';
  const cameraPos: [number, number, number] = isLogo
    ? [-0.04, 1.05, 1.95]
    : [0.06, 0.35, 4.95];

  const fallbackUI = (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EFF6FF] text-xl font-bold text-[#2563EB] ring-2 ring-[#BFDBFE]">
        PM
      </div>
    </div>
  );

  return (
    <CanvasErrorBoundary fallback={fallbackUI}>
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: cameraPos, fov: isLogo ? 38 : 34 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
          preserveDrawingBuffer: true,
        }}
        className="h-full w-full"
        aria-label="Interactive 3D avatar of Pavin M"
      >
        <ambientLight intensity={0.82} />
        <hemisphereLight args={['#FFFFFF', '#DCEAFE', 0.72]} />
        <directionalLight
          position={[3.0, 4.4, 4.2]}
          intensity={1.38}
          color="#FFF7ED"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        {/* Crisp cool-blue studio rim light framing deep black hair */}
        <directionalLight position={[-3.2, 3.0, -2.2]} intensity={1.15} color="#93C5FD" />
        <directionalLight position={[2.6, 1.8, -2.2]} intensity={0.62} color="#BFDBFE" />

        <Environment preset="studio" environmentIntensity={0.45} />

        <PavinCharacterRig
          waveTrigger={waveTrigger}
          onPhaseChange={onPhaseChange}
          reducedMotion={reducedMotion}
          staticPose={staticPose}
        />

        {!isLogo && (
          <ContactShadows
            position={[-0.05, -1.04, 0]}
            opacity={0.24}
            scale={3.6}
            blur={2.4}
            far={2.6}
            color="#1E3A8A"
          />
        )}
      </Canvas>
    </CanvasErrorBoundary>
  );
}
