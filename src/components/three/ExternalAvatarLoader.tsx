import { useEffect, useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as THREE from 'three';
import type { ScrollState } from '../../hooks/useScrollProgress';
import type { AvatarAnimPhase } from './AvatarRig3D';

export type ExternalClipKey =
  | 'idle'
  | 'wave'
  | 'greeting'
  | 'pointing'
  | 'presenting';

export interface ExternalAvatarAssets {
  type: 'glb' | 'fbx';
  baseUrl: string;
  fbxClips?: Partial<Record<ExternalClipKey, string>>;
}

interface ExternalAvatarLoaderProps {
  assets: ExternalAvatarAssets;
  scrollRef: React.MutableRefObject<ScrollState>;
  waveTrigger: number;
  introReady: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  onPhaseChange?: (phase: AvatarAnimPhase) => void;
  onError?: () => void;
}

const TARGET_HEIGHT = 2.15;

function damp(current: number, target: number, lambda: number, dt: number) {
  return THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
}

function getChapterPlacement(chapterIndex: number, isMobile: boolean) {
  if (isMobile) {
    switch (chapterIndex) {
      case 0:
        return { x: 0, y: 0.72, z: -0.6, rotY: 0.04, scale: 0.76, clip: 'idle' as ExternalClipKey };
      case 6:
        return { x: 0.95, y: 0.55, z: -1.4, rotY: -0.22, scale: 0.56, clip: 'idle' as ExternalClipKey };
      default:
        return { x: 1.35, y: 0.95, z: -3.2, rotY: -0.3, scale: 0.42, clip: 'idle' as ExternalClipKey };
    }
  }

  switch (chapterIndex) {
    case 0: // Introduction — standing & waving
      return { x: 2.15, y: -1.02, z: 0.1, rotY: -0.2, scale: 1.0, clip: 'wave' as ExternalClipKey };
    case 1: // About — relaxed standing
      return { x: 2.65, y: -1.02, z: -0.4, rotY: -0.34, scale: 0.96, clip: 'idle' as ExternalClipKey };
    case 2: // Craft — presenting floating tech keycaps
      return { x: 4.05, y: -1.02, z: -1.5, rotY: -0.48, scale: 0.78, clip: 'presenting' as ExternalClipKey };
    case 3: // AI Lab — pointing / observing neural constellation
      return { x: 4.35, y: -1.08, z: -2.2, rotY: -0.52, scale: 0.62, clip: 'pointing' as ExternalClipKey };
    case 4: // Selected Work — beside project visuals, pointing
      return { x: 4.65, y: -1.05, z: -2.6, rotY: -0.48, scale: 0.56, clip: 'pointing' as ExternalClipKey };
    case 5: // Journey — relaxed standing
      return { x: 4.2, y: -1.02, z: -1.6, rotY: -0.4, scale: 0.72, clip: 'idle' as ExternalClipKey };
    case 6: // Contact — friendly relaxed standing
      return { x: 2.15, y: -1.45, z: 0.0, rotY: -0.14, scale: 0.92, clip: 'idle' as ExternalClipKey };
    default:
      return { x: 2.15, y: -1.02, z: 0.1, rotY: -0.2, scale: 1.0, clip: 'idle' as ExternalClipKey };
  }
}

/**
 * Checks whether a real binary asset exists (ignoring Vite's HTML SPA fallback).
 */
export async function probeExternalAvatar(): Promise<ExternalAvatarAssets | null> {
  const isRealAsset = async (url: string) => {
    try {
      const res = await fetch(url, { method: 'HEAD', cache: 'no-store' });
      const ct = (res.headers.get('content-type') ?? '').toLowerCase();
      return res.ok && !ct.includes('text/html');
    } catch {
      return false;
    }
  };

  if (await isRealAsset('/avatar/pavin.glb')) {
    return { type: 'glb', baseUrl: '/avatar/pavin.glb' };
  }

  if (await isRealAsset('/avatar/idle.fbx')) {
    const optional: ExternalClipKey[] = ['wave', 'greeting', 'pointing', 'presenting'];
    const fbxClips: Partial<Record<ExternalClipKey, string>> = {
      idle: '/avatar/idle.fbx',
    };
    await Promise.all(
      optional.map(async (key) => {
        const url = `/avatar/${key}.fbx`;
        if (await isRealAsset(url)) {
          fbxClips[key] = url;
        }
      })
    );
    return { type: 'fbx', baseUrl: '/avatar/idle.fbx', fbxClips };
  }

  return null;
}

/** Strips root position keys for clean in-place playback across chapters */
function normalizeClipName(name: string): ExternalClipKey | null {
  const lower = name.toLowerCase();
  if (lower.includes('greet')) return 'greeting';
  if (lower.includes('wave')) return 'wave';
  if (lower.includes('point')) return 'pointing';
  if (lower.includes('present') || lower.includes('talk')) return 'presenting';
  if (lower.includes('idle') || lower.includes('stand') || lower.includes('breath')) return 'idle';
  return null;
}

export function ExternalAvatarLoader({
  assets,
  scrollRef,
  waveTrigger,
  introReady,
  reducedMotion,
  isMobile,
  onPhaseChange,
  onError,
}: ExternalAvatarLoaderProps) {
  const rootRef = useRef<THREE.Group>(null);
  const mixerRef = useRef<THREE.AnimationMixer | null>(null);
  const actionsRef = useRef<Partial<Record<ExternalClipKey, THREE.AnimationAction>>>({});
  const currentClipRef = useRef<ExternalClipKey | null>(null);
  const lastTriggerRef = useRef(0);
  const waveDoneRef = useRef(false);
  const waveTimerRef = useRef(0);
  const [modelRoot, setModelRoot] = useState<THREE.Object3D | null>(null);

  const playClip = (key: ExternalClipKey, once = false) => {
    const next = actionsRef.current[key] ?? actionsRef.current.idle;
    if (!next) return;
    if (currentClipRef.current === key && !once) return;

    const prevKey = currentClipRef.current;
    const prev = prevKey ? actionsRef.current[prevKey] : undefined;

    next.reset();
    next.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, once ? 1 : Infinity);
    next.clampWhenFinished = once;
    next.fadeIn(0.32).play();

    if (prev && prev !== next) {
      prev.fadeOut(0.32);
    }
    currentClipRef.current = key;
    if (key === 'wave' || key === 'greeting') {
      onPhaseChange?.('wave');
      waveTimerRef.current = 0;
    } else {
      onPhaseChange?.('idle');
    }
  };

  useEffect(() => {
    let cancelled = false;

    const finalizeObject = (obj: THREE.Object3D) => {
      // Auto-scale to consistent portfolio human height & ground feet at y = 0
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3();
      box.getSize(size);
      const scaleFactor = size.y > 0.001 ? TARGET_HEIGHT / size.y : 1;
      obj.scale.setScalar(scaleFactor);
      obj.updateMatrixWorld(true);

      const scaledBox = new THREE.Box3().setFromObject(obj);
      const center = new THREE.Vector3();
      scaledBox.getCenter(center);
      obj.position.x -= center.x;
      obj.position.z -= center.z;
      obj.position.y -= scaledBox.min.y;

      obj.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.castShadow = true;
          mesh.receiveShadow = true;
        }
      });
      return obj;
    };

    const loadAll = async () => {
      try {
        if (assets.type === 'glb') {
          const loader = new GLTFLoader();
          const gltf = await loader.loadAsync(assets.baseUrl);
          if (cancelled) return;
          const sceneObj = finalizeObject(gltf.scene);
          const mixer = new THREE.AnimationMixer(sceneObj);
          mixerRef.current = mixer;

          const actions: Partial<Record<ExternalClipKey, THREE.AnimationAction>> = {};
          for (const clip of gltf.animations) {
            const key = normalizeClipName(clip.name);
            if (key && !actions[key]) {
              actions[key] = mixer.clipAction(clip);
            }
          }
          if (!actions.idle && gltf.animations[0]) {
            actions.idle = mixer.clipAction(gltf.animations[0]);
          }
          actionsRef.current = actions;
          setModelRoot(sceneObj);
          playClip('idle');
        } else {
          const loader = new FBXLoader();
          const baseFbx = await loader.loadAsync(assets.baseUrl);
          if (cancelled) return;
          const sceneObj = finalizeObject(baseFbx);
          const mixer = new THREE.AnimationMixer(sceneObj);
          mixerRef.current = mixer;

          const actions: Partial<Record<ExternalClipKey, THREE.AnimationAction>> = {};
          if (baseFbx.animations[0]) {
            actions.idle = mixer.clipAction(baseFbx.animations[0]);
          }

          // Load extra Mixamo animation FBX files (same rig bone names!)
          const entries = Object.entries(assets.fbxClips ?? {}) as [ExternalClipKey, string][];
          for (const [key, url] of entries) {
            if (key === 'idle') continue;
            try {
              const animFbx = await loader.loadAsync(url);
              if (cancelled) return;
              const clip = animFbx.animations[0];
              if (clip) {
                actions[key] = mixer.clipAction(clip);
              }
            } catch {
              // Optional clip failed; keep idle working safely
            }
          }
          actionsRef.current = actions;
          setModelRoot(sceneObj);
          playClip('idle');
        }
      } catch {
        if (!cancelled) onError?.();
      }
    };

    loadAll();
    return () => {
      cancelled = true;
      mixerRef.current?.stopAllAction();
      mixerRef.current = null;
    };
  }, [assets]);

  // Interactive manual wave trigger
  useEffect(() => {
    if (waveTrigger > lastTriggerRef.current && modelRoot && !reducedMotion) {
      lastTriggerRef.current = waveTrigger;
      const key: ExternalClipKey = actionsRef.current.wave
        ? 'wave'
        : actionsRef.current.greeting
          ? 'greeting'
          : 'idle';
      if (key !== 'idle') playClip(key, true);
    }
  }, [waveTrigger, modelRoot, reducedMotion]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    if (!reducedMotion) {
      mixerRef.current?.update(dt);
    }

    const root = rootRef.current;
    if (!root) return;

    const ch = scrollRef.current.chapterIndex;
    const target = getChapterPlacement(ch, isMobile);
    const rate = reducedMotion ? 10 : 3.8;

    root.position.x = damp(root.position.x, target.x, rate, dt);
    root.position.y = damp(root.position.y, target.y, rate, dt);
    root.position.z = damp(root.position.z, target.z, rate, dt);
    root.rotation.y = damp(root.rotation.y, target.rotY, rate, dt);
    const sc = damp(root.scale.x, target.scale, rate, dt);
    root.scale.setScalar(sc);

    // One-time entrance greeting wave
    if (introReady && !waveDoneRef.current && modelRoot && !reducedMotion && ch === 0) {
      waveDoneRef.current = true;
      if (actionsRef.current.greeting) playClip('greeting', true);
      else if (actionsRef.current.wave) playClip('wave', true);
    }

    // Return smoothly from wave/greeting back to chapter clip
    if (currentClipRef.current === 'wave' || currentClipRef.current === 'greeting') {
      waveTimerRef.current += dt;
      const activeAction = actionsRef.current[currentClipRef.current];
      const clipDur = activeAction?.getClip().duration ?? 2.8;
      if (waveTimerRef.current >= clipDur - 0.15) {
        playClip(ch === 0 ? 'idle' : target.clip);
      }
    } else if (modelRoot && ch !== 0) {
      const desired = actionsRef.current[target.clip] ? target.clip : 'idle';
      if (currentClipRef.current !== desired) playClip(desired);
    }
  });

  if (!modelRoot) return null;

  return (
    <group ref={rootRef} position={[2.15, -1.02, 0.1]}>
      <primitive object={modelRoot} />
    </group>
  );
}
