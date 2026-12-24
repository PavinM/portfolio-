import * as THREE from 'three';

function createCanvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  return { c, ctx };
}

function hash(n: number) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

/** Brushed matte black hair strand color + bump maps */
export function createHairTextures() {
  const { c: colorC, ctx: cCtx } = createCanvas(512, 512);
  const { c: bumpC, ctx: bCtx } = createCanvas(512, 512);

  cCtx.fillStyle = '#15171d';
  cCtx.fillRect(0, 0, 512, 512);
  bCtx.fillStyle = '#606060';
  bCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 950; i++) {
    const x = hash(i * 1.3) * 512;
    const width = 0.8 + hash(i * 2.7) * 2.2;
    const shade = Math.floor(14 + hash(i * 4.1) * 24);
    cCtx.strokeStyle = `rgb(${shade}, ${shade + 2}, ${shade + 6})`;
    cCtx.lineWidth = width;
    cCtx.beginPath();
    cCtx.moveTo(x, 0);
    cCtx.bezierCurveTo(
      x + (hash(i * 5.2) - 0.5) * 24,
      170,
      x + (hash(i * 6.8) - 0.5) * 24,
      340,
      x + (hash(i * 7.4) - 0.5) * 12,
      512
    );
    cCtx.stroke();

    const bv = Math.floor(90 + hash(i * 9.1) * 150);
    bCtx.strokeStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.lineWidth = width;
    bCtx.beginPath();
    bCtx.moveTo(x, 0);
    bCtx.bezierCurveTo(
      x + (hash(i * 5.2) - 0.5) * 24,
      170,
      x + (hash(i * 6.8) - 0.5) * 24,
      340,
      x + (hash(i * 7.4) - 0.5) * 12,
      512
    );
    bCtx.stroke();
  }

  const map = new THREE.CanvasTexture(colorC);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(bumpC);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  return { map, bumpMap };
}

/** Subtle matte charcoal cotton knit texture for the fitted developer T-shirt */
export function createTeeTexture() {
  const { c, ctx } = createCanvas(256, 256);
  ctx.fillStyle = '#252a35';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = 'rgba(255,255,255,0.042)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 256; i += 4) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(0,0,0,0.1)';
  for (let j = 0; j < 256; j += 4) {
    ctx.beginPath();
    ctx.moveTo(0, j);
    ctx.lineTo(256, j);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Rich warm dark-brown human iris texture with limbal ring & radial fibers */
export function createIrisTexture() {
  const { c, ctx } = createCanvas(256, 256);
  const g = ctx.createRadialGradient(128, 128, 28, 128, 128, 124);
  g.addColorStop(0.0, '#1e120a');
  g.addColorStop(0.32, '#54321c');
  g.addColorStop(0.68, '#3f2312');
  g.addColorStop(0.9, '#1c1009');
  g.addColorStop(1.0, '#110905');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 90; i++) {
    const a = (i / 90) * Math.PI * 2;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(138,85,48,0.42)' : 'rgba(26,14,8,0.42)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * 38, 128 + Math.sin(a) * 38);
    ctx.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
