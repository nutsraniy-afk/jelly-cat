// =============================================================================
// JELLY CATS 3D (v2.0) — Brand-New Cast of 10 Squishy Mochi & Gummy 3D Cats
// =============================================================================
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

export const CAT_DEX = [
  {
    id: 'strawberry',
    name: 'Strawberry Gummy Cat',
    signature: '1×1',
    shape: 'K1',
    material: 'Translucent Pink Jelly',
    accent: '#FF7FA8',
    bio: 'A wiggly berry gumdrop sprinkled with tiny white seeds and wide starry eyes. Smells like summer picnic jam.'
  },
  {
    id: 'matcha',
    name: 'Matcha Mochi Cat',
    signature: '1×2 / 1×3',
    shape: 'I3',
    material: 'Velvety Green Mochi',
    accent: '#82BF7B',
    bio: 'Soft, lightly dusted matcha mochi with folded ears and a fresh baby sprout. Always naps near a warm teacup.'
  },
  {
    id: 'boba',
    name: 'Boba Milk-Tea Cat',
    signature: 'L-Piece',
    shape: 'L4',
    material: 'Glossy Caramel Cream',
    accent: '#C99669',
    bio: 'Steeped in cozy afternoon brown sugar syrup with chewy tapioca pearl spots along its round tummy.'
  },
  {
    id: 'cloud',
    name: 'Cloud Marshmallow Cat',
    signature: '2×2 Cube',
    shape: 'O4',
    material: 'Fluffy Matte Plush',
    accent: '#FFD97D',
    bio: 'Lighter than air and twice as squishy. Wears a tiny golden star halo so it never drifts past bedtime.'
  },
  {
    id: 'yuzu',
    name: 'Yuzu Citrus Cat',
    signature: 'J-Piece',
    shape: 'J4',
    material: 'Sunny Citrus Jelly',
    accent: '#F7C948',
    bio: 'A zesty golden gummy cat balancing a fresh miniature yuzu on its head. Always winking like it knows a shortcut.'
  },
  {
    id: 'sakura',
    name: 'Sakura Pudding Cat',
    signature: 'T-Piece',
    shape: 'T4',
    material: 'Glazed Custard Cream',
    accent: '#F69AB8',
    bio: 'Wobbly vanilla purin topped with dripping strawberry-sakura glaze and a delicate spring petal.'
  },
  {
    id: 'galaxy',
    name: 'Midnight Galaxy Cat',
    signature: '1×4 Long I',
    shape: 'I4',
    material: 'Iridescent Stardust',
    accent: '#9B8CFF',
    bio: 'A sleek cosmic long-cat painted with twinkling stardust, lynx-tufted ears, and a glowing crescent moon.'
  },
  {
    id: 'toast',
    name: 'Honey Toast Cat',
    signature: 'S / Z-Piece',
    shape: 'Z4',
    material: 'Toasted Brioche',
    accent: '#D98E3E',
    bio: 'Fresh out of the toaster with golden-brown crust, soft butter-cube crown, and a permanent happy :3 smile.'
  },
  {
    id: 'lavender',
    name: 'Royal Lavender Velvet',
    signature: 'U-Pentomino',
    shape: 'U5',
    material: 'Lilac Velvet Sheen',
    accent: '#B494E8',
    bio: 'Regally curled in a plush ruffled collar and tilted gold crown. Expects the sunniest corner of every rug.'
  },
  {
    id: 'maneki',
    name: 'Maneki Lucky Gold Cat',
    signature: 'Plus (+) / T5',
    shape: 'X5',
    material: 'Glazed Gold Ceramic',
    accent: '#F2B844',
    bio: 'A gleaming lucky charm cat with a red silk collar, golden bell, and raised beckoning paw bringing good vibes.'
  }
];

export const CAT_DEX_MAP = Object.fromEntries(CAT_DEX.map((c) => [c.id, c]));

// Polyomino shapes (exact match to levels.js)
export const SHAPES = {
  K1: [[0, 0]],
  I2: [[0, 0], [1, 0]],
  I3: [[0, 0], [1, 0], [2, 0]],
  L3: [[0, 0], [0, 1], [1, 1]],
  I4: [[0, 0], [1, 0], [2, 0], [3, 0]],
  J4: [[1, 0], [1, 1], [1, 2], [0, 2]],
  L4: [[0, 0], [0, 1], [0, 2], [1, 2]],
  T4: [[0, 0], [1, 0], [2, 0], [1, 1]],
  Z4: [[0, 0], [1, 0], [1, 1], [2, 1]],
  S4: [[1, 0], [2, 0], [0, 1], [1, 1]],
  O4: [[0, 0], [1, 0], [0, 1], [1, 1]],
  U5: [[0, 0], [2, 0], [0, 1], [1, 1], [2, 1]],
  T5: [[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]],
  L5: [[0, 0], [0, 1], [0, 2], [0, 3], [1, 3]],
  J5: [[1, 0], [1, 1], [1, 2], [1, 3], [0, 3]],
  Z5: [[0, 0], [1, 0], [1, 1], [1, 2], [2, 2]],
  S5: [[1, 0], [2, 0], [1, 1], [0, 2], [1, 2]],
  X5: [[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]],
  P5: [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2]],
  Q5: [[0, 0], [1, 0], [0, 1], [1, 1], [1, 2]],
  V5: [[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]],
  W5: [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2]],
  F5: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]],
  Y5: [[0, 0], [0, 1], [1, 1], [0, 2], [0, 3]],
  N5: [[1, 0], [1, 1], [0, 1], [0, 2], [0, 3]]
};

const SHAPE_ALIASES = {
  U: 'U5', PLUS: 'X5', '+': 'X5', X: 'X5', P: 'P5', V: 'V5', W: 'W5',
  F: 'F5', Y: 'Y5', N: 'N5', I: 'I4', T: 'T4', L: 'L4', J: 'J4', Z: 'Z4', S: 'S4', O: 'O4'
};

export function resolveShapeKey(raw) {
  if (!raw) return 'K1';
  const s = String(raw).trim();
  if (SHAPES[s]) return s;
  const u = s.toUpperCase();
  if (SHAPES[u]) return u;
  return SHAPE_ALIASES[u] || 'K1';
}

export function normalizeCells(cells) {
  let minX = Infinity;
  let minY = Infinity;
  for (let i = 0; i < cells.length; i++) {
    if (cells[i][0] < minX) minX = cells[i][0];
    if (cells[i][1] < minY) minY = cells[i][1];
  }
  return cells.map(([x, y]) => [x - minX, y - minY]);
}

export function rotateCellsCW(cells, times) {
  let cur = cells.map(([x, y]) => [x, y]);
  const steps = ((times % 4) + 4) % 4;
  for (let s = 0; s < steps; s++) cur = cur.map(([x, y]) => [-y, x]);
  return normalizeCells(cur);
}

export function getCellBounds(cells) {
  let maxX = 0;
  let maxY = 0;
  for (let i = 0; i < cells.length; i++) {
    if (cells[i][0] > maxX) maxX = cells[i][0];
    if (cells[i][1] > maxY) maxY = cells[i][1];
  }
  return { w: maxX + 1, h: maxY + 1 };
}

// Head cell & tail anchor per shape (in rotation-0 cell coords)
function getAnatomy(shapeKey) {
  const map = {
    K1: { head: [0, 0], tail: [0.46, 0.20, 0.66, -0.08, 0.44, -0.34], headScale: 1.0 },
    I2: { head: [0, 0], tail: [1.46, 0.08, 1.72, -0.18, 1.48, -0.44], headScale: 1.0 },
    I3: { head: [0, 0], tail: [2.46, 0.08, 2.74, -0.22, 2.48, -0.48], headScale: 1.0 },
    I4: { head: [0, 0], tail: [3.46, 0.08, 3.78, -0.26, 3.52, -0.54], headScale: 1.0 },
    O4: { head: [0.5, 0.35], tail: [1.48, 1.15, 1.72, 0.85, 1.48, 0.52], headScale: 1.24 },
    L3: { head: [0, 0], tail: [1.44, 1.10, 1.72, 0.78, 1.48, 0.48], headScale: 1.0 },
    L4: { head: [0, 0], tail: [1.44, 2.08, 1.74, 1.74, 1.48, 1.42], headScale: 1.0 },
    J4: { head: [1, 0], tail: [-0.44, 2.08, -0.74, 1.74, -0.48, 1.42], headScale: 1.0 },
    T4: { head: [1, 0], tail: [1.14, 1.44, 1.56, 1.56, 1.62, 1.18], headScale: 1.02 },
    Z4: { head: [0, 0], tail: [2.44, 1.06, 2.72, 0.72, 2.44, 0.46], headScale: 1.0 },
    S4: { head: [2, 0], tail: [-0.44, 1.06, -0.72, 0.72, -0.44, 0.46], headScale: 1.0 },
    U5: { head: [0, 0], tail: [2.04, -0.42, 1.74, -0.70, 1.44, -0.40], headScale: 1.02 },
    T5: { head: [1, 0], tail: [1.14, 2.44, 1.58, 2.52, 1.64, 2.12], headScale: 1.02 },
    L5: { head: [0, 0], tail: [1.44, 3.06, 1.74, 2.72, 1.48, 2.40], headScale: 1.0 },
    J5: { head: [1, 0], tail: [-0.44, 3.06, -0.74, 2.72, -0.48, 2.40], headScale: 1.0 },
    Z5: { head: [0, 0], tail: [2.44, 2.06, 2.74, 1.72, 2.44, 1.46], headScale: 1.0 },
    S5: { head: [2, 0], tail: [-0.44, 2.06, -0.74, 1.72, -0.44, 1.46], headScale: 1.0 },
    X5: { head: [1, 0], tail: [1.14, 2.44, 1.58, 2.52, 1.64, 2.12], headScale: 1.04 },
    P5: { head: [0.5, 0.3], tail: [0.36, 2.42, 0.78, 2.46, 0.84, 2.06], headScale: 1.15 },
    Q5: { head: [0.5, 0.3], tail: [0.64, 2.42, 0.22, 2.46, 0.16, 2.06], headScale: 1.15 },
    V5: { head: [0, 0], tail: [2.44, 2.06, 2.74, 1.72, 2.44, 1.44], headScale: 1.0 },
    W5: { head: [0, 0], tail: [2.44, 2.06, 2.74, 1.72, 2.44, 1.44], headScale: 1.0 },
    F5: { head: [1, 0], tail: [1.14, 2.44, 1.58, 2.52, 1.64, 2.12], headScale: 1.0 },
    Y5: { head: [0, 0], tail: [0.16, 3.44, 0.58, 3.46, 0.62, 3.06], headScale: 1.0 },
    N5: { head: [1, 0], tail: [0.16, 3.44, 0.58, 3.46, 0.62, 3.06], headScale: 1.0 }
  };
  return map[shapeKey] || map.K1;
}

// Procedural texture cache (immutable shared maps — never disposed per level)
const textureCache = new Map();

function getGalaxyTexture() {
  if (textureCache.has('galaxy')) return textureCache.get('galaxy');
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 256, 256);
  g.addColorStop(0, '#251E54');
  g.addColorStop(0.5, '#3E2B7A');
  g.addColorStop(1, '#1E1A48');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Soft nebula clouds
  const neb = [
    [70, 80, 90, 'rgba(138, 102, 240, 0.28)'],
    [190, 170, 100, 'rgba(92, 198, 245, 0.22)'],
    [140, 40, 70, 'rgba(232, 118, 206, 0.20)']
  ];
  for (const [nx, ny, nr, col] of neb) {
    const ng = ctx.createRadialGradient(nx, ny, 4, nx, ny, nr);
    ng.addColorStop(0, col);
    ng.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = ng;
    ctx.fillRect(0, 0, 256, 256);
  }
  // Shimmering painted stardust speckles
  for (let i = 0; i < 110; i++) {
    const sx = (i * 73) % 256;
    const sy = (i * 139 + 17) % 256;
    const r = (i % 7 === 0) ? 2.2 : (i % 3 === 0 ? 1.3 : 0.8);
    ctx.fillStyle = i % 5 === 0 ? '#FFE89E' : i % 4 === 0 ? '#A8E6FF' : '#FFFFFF';
    ctx.globalAlpha = 0.55 + ((i * 29) % 45) / 100;
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  textureCache.set('galaxy', tex);
  return tex;
}

function getStrawberryTexture() {
  if (textureCache.has('strawberry')) return textureCache.get('strawberry');
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 256;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = '#FF7FA8';
  ctx.fillRect(0, 0, 256, 256);
  // Subtle berry sheen + tiny white seeds
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  for (let y = 16; y < 256; y += 34) {
    for (let x = 14; x < 256; x += 36) {
      const ox = (Math.floor(y / 34) % 2) * 18;
      ctx.beginPath();
      ctx.ellipse((x + ox) % 256, y, 2.2, 4.0, 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  textureCache.set('strawberry', tex);
  return tex;
}

function getToastTexture() {
  if (textureCache.has('toast')) return textureCache.get('toast');
  const cv = document.createElement('canvas');
  cv.width = 256;
  cv.height = 256;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 22, 128, 128, 165);
  g.addColorStop(0, '#F6C275');
  g.addColorStop(0.65, '#DA9344');
  g.addColorStop(1, '#B36B2A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  // Soft toasted crumb texture
  for (let i = 0; i < 80; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,232,188,0.18)' : 'rgba(130,68,22,0.14)';
    ctx.beginPath();
    ctx.arc((i * 59) % 256, (i * 97) % 256, 3 + (i % 6), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set('toast', tex);
  return tex;
}

function getZzzTexture() {function getAoTexture() {
  if (textureCache.has('ao')) return textureCache.get('ao');
  const cv = document.createElement('canvas');
  cv.width = 64;
  cv.height = 64;
  const ctx = cv.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 6, 32, 32, 30);
  g.addColorStop(0, 'rgba(38, 22, 14, 0.36)');
  g.addColorStop(1, 'rgba(38, 22, 14, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(cv);
  textureCache.set('ao', tex);
  return tex;
}
  if (textureCache.has('zzz')) return textureCache.get('zzz');
  const cv = document.createElement('canvas');
  cv.width = 128;
  cv.height = 128;
  const ctx = cv.getContext('2d');
  ctx.fillStyle = 'rgba(255, 251, 245, 0.92)';
  ctx.strokeStyle = 'rgba(116, 86, 118, 0.55)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(64, 64, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#5D4872';
  ctx.font = '900 58px "Nunito", "Segoe UI Rounded", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('z', 64, 64);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  textureCache.set('zzz', tex);
  return tex;
}

// Create per-breed PBR material
function createBodyMaterial(breed) {
  switch (breed) {
    case 'strawberry':
      return new THREE.MeshPhysicalMaterial({
        map: getStrawberryTexture(),
        color: 0xffffff,
        roughness: 0.16,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        transparent: true,
        opacity: 0.88,
        attenuationDistance: 1.4
      });
    case 'matcha':
      return new THREE.MeshPhysicalMaterial({
        color: 0x97cc8c,
        roughness: 0.78,
        metalness: 0.0,
        sheen: 0.85,
        sheenRoughness: 0.65,
        sheenColor: new THREE.Color('#E3F4D8')
      });
    case 'boba':
      return new THREE.MeshPhysicalMaterial({
        color: 0xdcb48a,
        roughness: 0.30,
        metalness: 0.0,
        clearcoat: 0.58,
        clearcoatRoughness: 0.22
      });
    case 'cloud':
      return new THREE.MeshPhysicalMaterial({
        color: 0xfffaf6,
        roughness: 0.82,
        metalness: 0.0,
        sheen: 1.0,
        sheenRoughness: 0.72,
        sheenColor: new THREE.Color('#FFF0F5')
      });
    case 'yuzu':
      return new THREE.MeshPhysicalMaterial({
        color: 0xffe066,
        roughness: 0.18,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.10,
        transmission: 0.22,
        thickness: 0.6,
        ior: 1.36,
        transparent: true,
        opacity: 0.96
      });
    case 'sakura':
      return new THREE.MeshPhysicalMaterial({
        color: 0xfff0df,
        roughness: 0.28,
        metalness: 0.0,
        clearcoat: 0.72,
        clearcoatRoughness: 0.16
      });
    case 'galaxy':
      return new THREE.MeshPhysicalMaterial({
        map: getGalaxyTexture(),
        color: 0xffffff,
        roughness: 0.22,
        metalness: 0.18,
        clearcoat: 0.95,
        clearcoatRoughness: 0.10,
        iridescence: 0.85,
        iridescenceIOR: 1.45
      });
    case 'toast':
      return new THREE.MeshPhysicalMaterial({
        map: getToastTexture(),
        color: 0xffffff,
        roughness: 0.66,
        metalness: 0.0,
        sheen: 0.35,
        sheenColor: new THREE.Color('#FFDEA8')
      });
    case 'lavender':
      return new THREE.MeshPhysicalMaterial({
        color: 0xc2a4e8,
        roughness: 0.68,
        metalness: 0.0,
        sheen: 0.95,
        sheenRoughness: 0.52,
        sheenColor: new THREE.Color('#F3E6FF')
      });
    case 'maneki':
    default:
      return new THREE.MeshPhysicalMaterial({
        color: 0xfff3dd,
        roughness: 0.18,
        metalness: 0.08,
        clearcoat: 0.92,
        clearcoatRoughness: 0.09
      });
  }
}

const BREED_ACCENT_COLOR = {
  strawberry: 0xffd1e0,
  matcha: 0xf4f3e4,
  boba: 0x3b2318,
  cloud: 0xffb7cc,
  yuzu: 0xfff4bd,
  sakura: 0xf78fb3,
  galaxy: 0xffe885,
  toast: 0xffea99,
  lavender: 0xf7cb4d,
  maneki: 0xe64a52
};

// Reusable helper for glossy plastic/jelly parts
function addPart(parent, geo, mat, x, y, z, rx = 0, ry = 0, rz = 0, castShadow = true) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  m.castShadow = castShadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

// Create expressive 3D face rig (blinking eyes, pupils that track, blush, nose, mouth!)
function buildFaceRig(breed, headScale, isSleeping) {
  const rig = new THREE.Group();
  const s = headScale;
  const eyeColor = breed === 'galaxy' ? 0xffe67a : 0x2a1d24;
  const eyeMat = new THREE.MeshPhysicalMaterial({
    color: eyeColor,
    roughness: 0.06,
    clearcoat: 1.0,
    emissive: breed === 'galaxy' ? 0xffcb45 : 0x000000,
    emissiveIntensity: breed === 'galaxy' ? 0.55 : 0
  });
  const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const cheekMat = new THREE.MeshBasicMaterial({
    color: breed === 'yuzu' ? 0xff9f68 : breed === 'matcha' ? 0xff9eb5 : 0xff99b8,
    transparent: true,
    opacity: 0.72
  });
  const noseMat = new THREE.MeshStandardMaterial({
    color: breed === 'galaxy' ? 0xff9ec2 : breed === 'boba' ? 0x5c3626 : 0xff7fa2,
    roughness: 0.4
  });
  const lineMat = new THREE.MeshBasicMaterial({
    color: breed === 'galaxy' ? 0xfff5c2 : 0x3b262c
  });

  const eyeSpread = 0.16 * s;
  const eyeY = 0.04 * s;
  const eyeR = (breed === 'strawberry' ? 0.062 : 0.052) * s;

  const openEyes = [];
  const closedEyes = [];
  const pupils = [];

  for (let i = 0; i < 2; i++) {
    const side = i === 0 ? -1 : 1;
    const isWinkRight = breed === 'yuzu' && side === 1;
    const isSleepy = isSleeping || breed === 'boba' || isWinkRight;

    // Open glossy eye dome + bright specular catchlights
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(side * eyeSpread, eyeY, 0);

    const ball = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 14, 10), eyeMat);
    ball.scale.set(1, 1.05, 0.48);
    eyeGroup.add(ball);

    const catch1 = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.34, 8, 8), shineMat);
    catch1.position.set(-eyeR * 0.28, eyeR * 0.32, eyeR * 0.36);
    ball.add(catch1);

    if (breed === 'strawberry' || breed === 'cloud' || breed === 'maneki') {
      const catch2 = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.18, 8, 8), shineMat);
      catch2.position.set(eyeR * 0.28, -eyeR * 0.22, eyeR * 0.36);
      ball.add(catch2);
    }

    // Star sparkle inside Strawberry Gummy Cat's eyes!
    if (breed === 'strawberry') {
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(eyeR * 0.24, 0), shineMat);
      star.position.set(eyeR * 0.25, eyeR * 0.25, eyeR * 0.36);
      ball.add(star);
    }

    eyeGroup.visible = !isSleepy;
    rig.add(eyeGroup);
    openEyes.push(eyeGroup);
    pupils.push(ball);

    // Closed sleepy/happy/wink arc
    const arcGeo = new THREE.TorusGeometry(eyeR * 0.85, eyeR * 0.18, 8, 12, Math.PI);
    const arc = new THREE.Mesh(arcGeo, lineMat);
    arc.position.set(side * eyeSpread, eyeY - (breed === 'boba' || isSleeping ? 0.008 : 0.015), 0.012);
    // Happy curved-up arch for Yuzu wink & sleeping cats!
    arc.rotation.z = isWinkRight ? 0 : (isSleeping ? Math.PI : 0);
    arc.visible = isSleepy;
    rig.add(arc);
    closedEyes.push(arc);

    // Rosy pastel blush cheek
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.052 * s, 10, 8), cheekMat);
    cheek.scale.set(1.25, 0.65, 0.32);
    cheek.position.set(side * (eyeSpread + 0.085 * s), eyeY - 0.068 * s, 0.008);
    rig.add(cheek);
  }

  // Smug Royal Lavender eyelids accent
  if (breed === 'lavender' && !isSleeping) {
    for (const side of [-1, 1]) {
      const lid = new THREE.Mesh(new THREE.BoxGeometry(eyeR * 2.2, eyeR * 0.55, eyeR * 0.7), createBodyMaterial('lavender'));
      lid.position.set(side * eyeSpread, eyeY + eyeR * 0.55, 0.016);
      lid.rotation.z = -side * 0.16;
      rig.add(lid);
    }
  }

  // Tiny button nose
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026 * s, 10, 8), noseMat);
  nose.scale.set(1.25, 0.85, 0.65);
  nose.position.set(0, eyeY - 0.052 * s, 0.022);
  rig.add(nose);

  // Cute ":3" mouth arcs
  for (const side of [-1, 1]) {
    const mArc = new THREE.Mesh(new THREE.TorusGeometry(0.028 * s, 0.0085 * s, 6, 10, Math.PI), lineMat);
    mArc.position.set(side * 0.026 * s, eyeY - 0.082 * s, 0.014);
    mArc.rotation.z = Math.PI;
    rig.add(mArc);
  }

  // Tiny delicate whiskers (left & right)
  const wGeo = new THREE.CylinderGeometry(0.005 * s, 0.004 * s, 0.12 * s, 6);
  for (const side of [-1, 1]) {
    for (let w = 0; w < 2; w++) {
      const wm = new THREE.Mesh(wGeo, lineMat);
      wm.position.set(side * (eyeSpread + 0.15 * s), eyeY - (0.045 + w * 0.035) * s, 0.01);
      wm.rotation.z = Math.PI / 2 + side * (w === 0 ? -0.14 : 0.12);
      rig.add(wm);
    }
  }

  return { rig, openEyes, closedEyes, pupils, alwaysSleepy: isSleeping || breed === 'boba' };
}

// Build breed-specific ears
function buildEars(parent, breed, bodyMat, earX, earY, earZ, headScale) {
  const s = headScale;
  const innerColor = breed === 'galaxy' ? 0x9b8cff : breed === 'matcha' ? 0xd9f2c7 : 0xffaec4;
  const innerMat = new THREE.MeshStandardMaterial({ color: innerColor, roughness: 0.55 });

  for (const side of [-1, 1]) {
    const earG = new THREE.Group();
    earG.position.set(side * 0.24 * s + earX, earY, earZ - 0.08 * s);

    if (breed === 'matcha') {
      // Cute folded Scottish ears!
      earG.rotation.set(0.32, 0, -side * 1.05);
      addPart(earG, new RoundedBoxGeometry(0.18 * s, 0.16 * s, 0.10 * s, 3, 0.045 * s), bodyMat, 0, 0.04 * s, 0);
      addPart(earG, new RoundedBoxGeometry(0.10 * s, 0.09 * s, 0.04 * s, 2, 0.02 * s), innerMat, 0, 0.03 * s, 0.042 * s, 0, 0, 0, false);
    } else if (breed === 'strawberry' || breed === 'cloud') {
      // Bouncy plump rounded mochi/gummy ears
      earG.rotation.set(0.05, 0, -side * 0.28);
      const outer = addPart(earG, new THREE.SphereGeometry(0.115 * s, 14, 12), bodyMat, 0, 0.07 * s, 0);
      outer.scale.set(0.95, 1.2, 0.65);
      const inner = addPart(earG, new THREE.SphereGeometry(0.068 * s, 10, 8), innerMat, 0, 0.06 * s, 0.042 * s, 0, 0, 0, false);
      inner.scale.set(0.9, 1.05, 0.35);
    } else if (breed === 'galaxy') {
      // Tall pointy lynx-tufted cosmic ears!
      earG.rotation.set(0.06, 0, -side * 0.22);
      const outer = addPart(earG, new THREE.ConeGeometry(0.125 * s, 0.30 * s, 4), bodyMat, 0, 0.12 * s, 0, 0, Math.PI / 4, 0);
      outer.scale.set(1.0, 1.0, 0.65);
      const inner = addPart(earG, new THREE.ConeGeometry(0.068 * s, 0.18 * s, 4), innerMat, 0, 0.10 * s, 0.04 * s, 0, Math.PI / 4, 0, false);
      inner.scale.set(1.0, 1.0, 0.4);
      // Golden lynx ear tuft tips
      const tuftMat = new THREE.MeshBasicMaterial({ color: 0xffe680 });
      addPart(earG, new THREE.OctahedronGeometry(0.036 * s, 0), tuftMat, 0, 0.27 * s, 0, 0, 0, 0, false);
    } else {
      // Rounded conical kawaii cat ears
      earG.rotation.set(0.10, 0, -side * 0.28);
      const outer = addPart(earG, new THREE.ConeGeometry(0.13 * s, 0.23 * s, 12), bodyMat, 0, 0.09 * s, 0);
      outer.scale.set(1.0, 1.0, 0.62);
      const inner = addPart(earG, new THREE.ConeGeometry(0.072 * s, 0.14 * s, 10), innerMat, 0, 0.075 * s, 0.044 * s, 0, 0, 0, false);
      inner.scale.set(1.0, 1.0, 0.32);
    }

    parent.add(earG);
  }
}

// Build breed-specific 3D accessories (every single cat gets its own signature prop!)
function buildAccessories(parent, breed, hx, topY, hz, headScale, cells, cx0, cz0) {
  const s = headScale;
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffcf4d, metalness: 0.72, roughness: 0.22 });

  if (breed === 'matcha') {
    // Tiny 3D green leaf sprout on head!
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x4c9e47, roughness: 0.6 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x72d15e, roughness: 0.45 });
    const sprout = new THREE.Group();
    sprout.position.set(hx, topY + 0.01, hz - 0.04);
    addPart(sprout, new THREE.CylinderGeometry(0.014, 0.018, 0.12, 8), stemMat, 0, 0.055, 0);
    for (const side of [-1, 1]) {
      const lf = addPart(sprout, new THREE.SphereGeometry(0.068, 10, 8), leafMat, side * 0.068, 0.12, 0, 0, 0, -side * 0.55);
      lf.scale.set(1.4, 0.35, 0.78);
    }
    parent.add(sprout);
  } else if (breed === 'boba') {
    // Glossy dark 3D tapioca pearl spots along body cells + tiny straw nub!
    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: 0x2a1810,
      roughness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    cells.forEach(([x, y], idx) => {
      const bx = x - cx0;
      const bz = y - cz0;
      const count = idx === 0 ? 1 : 2;
      for (let k = 0; k < count; k++) {
        const ang = idx * 2.1 + k * 2.5;
        const p = addPart(parent, new THREE.SphereGeometry(0.062, 12, 10), pearlMat, bx + Math.cos(ang) * 0.24, 0.26, bz + Math.sin(ang) * 0.22);
        p.scale.set(1.0, 0.62, 1.0);
      }
    });
  } else if (breed === 'cloud') {
    // Tiny floating golden star halo pin!
    const halo = new THREE.Group();
    halo.position.set(hx, topY + 0.16 * s, hz - 0.06);
    addPart(halo, new THREE.TorusGeometry(0.18 * s, 0.022, 10, 24), goldMat, 0, 0, 0, Math.PI / 2, 0, 0, false);
    const star = addPart(halo, new THREE.OctahedronGeometry(0.065 * s, 0), goldMat, 0.18 * s, 0.02, 0.06, 0, 0.4, 0.4, false);
    star.scale.set(1, 1, 0.5);
    parent.add(halo);
  } else if (breed === 'yuzu') {
    // Bright miniature 3D yuzu fruit balanced right on its head!
    const yuzuMat = new THREE.MeshPhysicalMaterial({ color: 0xffb824, roughness: 0.26, clearcoat: 0.75 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4ca64a, roughness: 0.5 });
    const yuzu = new THREE.Group();
    yuzu.position.set(hx, topY + 0.09, hz - 0.04);
    const fruit = addPart(yuzu, new THREE.SphereGeometry(0.115 * s, 14, 12), yuzuMat, 0, 0, 0);
    fruit.scale.set(1.06, 0.90, 1.06);
    const lf = addPart(yuzu, new THREE.SphereGeometry(0.055 * s, 8, 6), leafMat, 0.06 * s, 0.105 * s, 0, 0, 0.2, -0.5);
    lf.scale.set(1.5, 0.3, 0.8);
    parent.add(yuzu);
  } else if (breed === 'sakura') {
    // Glossy dripping pink caramel-glaze cap + tiny 3D cherry blossom petal!
    const glazeMat = new THREE.MeshPhysicalMaterial({
      color: 0xff8cb3,
      roughness: 0.10,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });
    const cap = addPart(parent, new RoundedBoxGeometry(0.76 * s, 0.15, 0.74 * s, 4, 0.07), glazeMat, hx, topY - 0.02, hz - 0.01);
    // Cute glaze drips over forehead & sides
    const drips = [[-0.22, 0.34, 0.07], [0.02, 0.36, 0.09], [0.24, 0.33, 0.065], [-0.36, 0.04, 0.06], [0.36, 0.06, 0.065]];
    for (const [dx, dz, dr] of drips) {
      const d = addPart(parent, new THREE.SphereGeometry(dr * s, 10, 8), glazeMat, hx + dx * s, topY - 0.09, hz + dz * s);
      d.scale.set(0.95, 1.35, 0.82);
    }
    // Tiny 5-petal sakura blossom behind ear
    const petalMat = new THREE.MeshStandardMaterial({ color: 0xffd1e2, roughness: 0.35 });
    const flower = new THREE.Group();
    flower.position.set(hx + 0.24 * s, topY + 0.08, hz + 0.12 * s);
    flower.rotation.set(0.35, 0.2, -0.3);
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      const pet = addPart(flower, new THREE.SphereGeometry(0.048 * s, 8, 6), petalMat, Math.cos(a) * 0.05 * s, 0, Math.sin(a) * 0.05 * s);
      pet.scale.set(1.2, 0.35, 0.9);
    }
    addPart(flower, new THREE.SphereGeometry(0.026 * s, 8, 6), goldMat, 0, 0.015, 0, 0, 0, 0, false);
    parent.add(flower);
    void cap;
  } else if (breed === 'galaxy') {
    // Glowing golden crescent-moon forehead emblem!
    const moonMat = new THREE.MeshStandardMaterial({
      color: 0xffe885,
      emissive: 0xffcb42,
      emissiveIntensity: 0.9,
      roughness: 0.2
    });
    const moon = addPart(parent, new THREE.TorusGeometry(0.072 * s, 0.022 * s, 8, 16, Math.PI * 1.45), moonMat, hx, topY + 0.012, hz + 0.04 * s, -Math.PI / 2, 0, Math.PI * 0.28, false);
    void moon;
  } else if (breed === 'toast') {
    // Cute melting pat of golden 3D butter on its head!
    const butterMat = new THREE.MeshPhysicalMaterial({ color: 0xfff08a, roughness: 0.20, clearcoat: 0.85 });
    const puddle = addPart(parent, new THREE.CylinderGeometry(0.18 * s, 0.20 * s, 0.035, 16), butterMat, hx + 0.02, topY + 0.005, hz - 0.03);
    puddle.scale.set(1.15, 1, 0.92);
    addPart(parent, new RoundedBoxGeometry(0.20 * s, 0.095, 0.20 * s, 3, 0.028), butterMat, hx, topY + 0.055, hz - 0.03, 0, 0.35, 0);
  } else if (breed === 'lavender') {
    // Tilted 3D golden royal crown + plush ruffled white collar!
    const crown = new THREE.Group();
    crown.position.set(hx - 0.08 * s, topY + 0.06, hz - 0.03);
    crown.rotation.set(0.12, 0.2, 0.26);
    addPart(crown, new THREE.CylinderGeometry(0.14 * s, 0.115 * s, 0.11 * s, 12), goldMat, 0, 0.04, 0);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      addPart(crown, new THREE.ConeGeometry(0.042 * s, 0.08 * s, 6), goldMat, Math.cos(a) * 0.12 * s, 0.12 * s, Math.sin(a) * 0.12 * s);
    }
    const gemMat = new THREE.MeshPhysicalMaterial({ color: 0xff6b9d, roughness: 0.08, clearcoat: 1.0 });
    addPart(crown, new THREE.SphereGeometry(0.032 * s, 8, 8), gemMat, 0, 0.05, 0.12 * s, 0, 0, 0, false);
    parent.add(crown);

    // Ruffled white royal collar
    const ruffMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.72, sheen: 0.8 });
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI * 0.2 + (i / 5) * Math.PI * 1.4;
      addPart(parent, new THREE.SphereGeometry(0.072 * s, 10, 8), ruffMat, hx + Math.cos(a) * 0.30 * s, 0.18, hz + Math.sin(a) * 0.26 * s + 0.12);
    }
  } else if (breed === 'maneki') {
    // Red silk collar + gleaming golden jingle bell + lucky raised beckoning front paw!
    const silkMat = new THREE.MeshPhysicalMaterial({ color: 0xd93d4c, roughness: 0.35, sheen: 0.8 });
    addPart(parent, new THREE.TorusGeometry(0.32 * s, 0.045 * s, 10, 20, Math.PI * 1.15), silkMat, hx, 0.24, hz + 0.12 * s, Math.PI * 0.42, 0, -Math.PI * 0.08);
    addPart(parent, new THREE.SphereGeometry(0.075 * s, 12, 10), goldMat, hx, 0.21, hz + 0.44 * s);
    // Raised lucky beckoning golden-tipped paw!
    const pawMat = new THREE.MeshPhysicalMaterial({ color: 0xfff8e8, roughness: 0.18, clearcoat: 0.9 });
    const luckyPaw = new THREE.Group();
    luckyPaw.position.set(hx + 0.40 * s, 0.32, hz + 0.34 * s);
    luckyPaw.rotation.set(-0.55, 0, -0.25);
    addPart(luckyPaw, new THREE.CapsuleGeometry(0.082 * s, 0.16 * s, 6, 10), pawMat, 0, 0.09 * s, 0);
    addPart(luckyPaw, new THREE.SphereGeometry(0.032 * s, 8, 6), new THREE.MeshStandardMaterial({ color: 0xff92ad, roughness: 0.5 }), 0, 0.17 * s, 0.065 * s, 0, 0, 0, false);
    parent.add(luckyPaw);
  }
}

// Create a complete sculpted 3D cat mesh for ANY (breed, shapeKey)
export function createCat3D(breed, rawShapeKey, options = {}) {
  const shapeKey = resolveShapeKey(rawShapeKey);
  const cells = SHAPES[shapeKey] || SHAPES.K1;
  const bounds = getCellBounds(cells);
  const cx0 = bounds.w * 0.5 - 0.5;
  const cz0 = bounds.h * 0.5 - 0.5;
  const anatomy = getAnatomy(shapeKey);

  const root = new THREE.Group();
  root.userData.breed = breed;
  root.userData.shapeKey = shapeKey;

  const bodyMat = createBodyMaterial(breed);
  const cellSet = new Set(cells.map(([x, y]) => `${x},${y}`));

  const bodyH = breed === 'cloud' ? 0.58 : breed === 'galaxy' ? 0.44 : 0.50;
  const cellW = 0.86;
  const bevel = Math.min(0.20, bodyH * 0.40);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // Sculpt seamless merged polyomino loaf using RoundedBox segments + connecting bridges!
  const cubeGeo = new RoundedBoxGeometry(cellW, bodyH, cellW, 4, bevel);
  for (let i = 0; i < cells.length; i++) {
    const [x, y] = cells[i];
    addPart(bodyGroup, cubeGeo, bodyMat, x - cx0, bodyH * 0.5, y - cz0);

    // Bridge seamlessly to right neighbor
    if (cellSet.has(`${x + 1},${y}`)) {
      addPart(bodyGroup, new RoundedBoxGeometry(0.46, bodyH * 0.96, cellW * 0.94, 3, bevel * 0.8), bodyMat, x + 0.5 - cx0, bodyH * 0.48, y - cz0);
    }
    // Bridge seamlessly to bottom neighbor
    if (cellSet.has(`${x},${y + 1}`)) {
      addPart(bodyGroup, new RoundedBoxGeometry(cellW * 0.94, bodyH * 0.96, 0.46, 3, bevel * 0.8), bodyMat, x - cx0, bodyH * 0.48, y + 0.5 - cz0);
    }
    // Fill 2x2 center quad smoothly
    if (cellSet.has(`${x + 1},${y}`) && cellSet.has(`${x},${y + 1}`) && cellSet.has(`${x + 1},${y + 1}`)) {
      addPart(bodyGroup, new RoundedBoxGeometry(0.6, bodyH * 0.97, 0.6, 3, bevel * 0.7), bodyMat, x + 0.5 - cx0, bodyH * 0.485, y + 0.5 - cz0);
    }
  }

  // Head coordinates
  const hx = anatomy.head[0] - cx0;
  const hz = anatomy.head[1] - cz0;
  const hs = anatomy.headScale;
  const topY = bodyH;

  // Slightly raised plump rounded crown on head cell for unmistakable silhouette
  const dome = addPart(bodyGroup, new THREE.SphereGeometry(0.36 * hs, 16, 12), bodyMat, hx, bodyH * 0.72, hz);
  dome.scale.set(1.06, 0.56, 1.0);

  // Sculpted ears
  buildEars(bodyGroup, breed, bodyMat, hx, topY * 0.86, hz, hs);

  // Cute front paws peeking on head cell edge (pink beans on bottom/front!)
  const beanMat = new THREE.MeshStandardMaterial({ color: 0xffa4be, roughness: 0.45 });
  const pawMat = breed === 'maneki'
    ? new THREE.MeshPhysicalMaterial({ color: 0xffcf4d, roughness: 0.25, metalness: 0.35 })
    : bodyMat;
  for (const side of [-1, 1]) {
    if (breed === 'maneki' && side === 1) continue; // Maneki raises right paw instead!
    const paw = addPart(bodyGroup, new THREE.SphereGeometry(0.088 * hs, 10, 8), pawMat, hx + side * 0.20 * hs, 0.08, hz + 0.40 * hs);
    paw.scale.set(1.05, 0.68, 1.15);
    addPart(bodyGroup, new THREE.SphereGeometry(0.032 * hs, 6, 6), beanMat, hx + side * 0.20 * hs, 0.055, hz + 0.48 * hs, 0, 0, 0, false);
  }

  // Face rig placed cleanly on the top-front angled slope so it reads from BOTH 3D diorama & Top-Down!
  const faceData = buildFaceRig(breed, hs, !!options.fixed);
  faceData.rig.position.set(hx, bodyH * 0.96, hz + 0.24 * hs);
  faceData.rig.rotation.x = -0.92; // Angled halfway between front (+Z) and top (+Y)!
  bodyGroup.add(faceData.rig);

  // Bespoke 3D accessories per breed
  buildAccessories(bodyGroup, breed, hx, topY + 0.04, hz, hs, cells, cx0, cz0);

  // Swaying curved 3D tail
  const [tx0, tz0, tcx, tcz, tx1, tz1] = anatomy.tail;
  const tailPivot = new THREE.Group();
  tailPivot.position.set(tx0 - cx0, 0.20, tz0 - cz0);
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(tcx - tx0, 0.16, tcz - tz0),
    new THREE.Vector3(tx1 - tx0, 0.30, tz1 - tz0)
  ]);
  const tailRadius = breed === 'cloud' ? 0.115 : breed === 'galaxy' ? 0.068 : 0.082;
  const tailMat = breed === 'boba'
    ? new THREE.MeshPhysicalMaterial({ color: 0x5c3626, roughness: 0.25, clearcoat: 0.6 })
    : bodyMat;

  if (breed === 'cloud') {
    // Fluffy marshmallow bobtail!
    addPart(tailPivot, new THREE.SphereGeometry(0.145, 14, 12), bodyMat, 0.03, 0.04, 0.0);
  } else {
    const tailGeo = new THREE.TubeGeometry(curve, 14, tailRadius, 10, false);
    addPart(tailPivot, tailGeo, tailMat, 0, 0, 0);
    // Cute rounded tail tip sphere
    addPart(tailPivot, new THREE.SphereGeometry(tailRadius * 1.05, 10, 8), breed === 'maneki' ? new THREE.MeshStandardMaterial({ color: 0xf2b844, metalness: 0.45, roughness: 0.25 }) : tailMat, tx1 - tx0, 0.30, tz1 - tz0);
  }
  bodyGroup.add(tailPivot);

  // Floating 3D Zzz sprites for fixed sleeping anchor cats
  const zzzSprites = [];
  if (options.fixed) {
    const zTex = getZzzTexture();
    for (let i = 0; i < 2; i++) {
      const sMat = new THREE.SpriteMaterial({ map: zTex, transparent: true, opacity: 0.9, depthWrite: false });
      const sp = new THREE.Sprite(sMat);
      sp.scale.set(0.28, 0.28, 1);
      sp.position.set(hx + 0.35, bodyH + 0.35 + i * 0.22, hz - 0.1);
      root.add(sp);
      zzzSprites.push(sp);
    }
  }

  // Subtle ambient occlusion contact shadow plane beneath resting cat
  const aoCanvas = document.createElement('canvas');
  aoCanvas.width = 64;
  aoCanvas.height = 64;
  const actx = aoCanvas.getContext('2d');
  const ag = actx.createRadialGradient(32, 32, 6, 32, 32, 30);
  ag.addColorStop(0, 'rgba(38, 22, 14, 0.36)');
  ag.addColorStop(1, 'rgba(38, 22, 14, 0)');
  actx.fillStyle = ag;
  actx.fillRect(0, 0, 64, 64);
  const aoTex = new THREE.CanvasTexture(aoCanvas);
  const aoMat = new THREE.MeshBasicMaterial({ map: aoTex, transparent: true, opacity: 0.65, depthWrite: false });
  const aoDisc = new THREE.Mesh(new THREE.PlaneGeometry(bounds.w * 0.98 + 0.28, bounds.h * 0.98 + 0.28), aoMat);
  aoDisc.rotation.x = -Math.PI / 2;
  aoDisc.position.y = 0.012;
  root.add(aoDisc);

  // Save subtle base metadata for animation & invalid-overlay tinting
  const bodyMeshes = [];
  bodyGroup.traverse((obj) => {
    if (obj.isMesh) {
      bodyMeshes.push(obj);
      obj.userData.origEmissive = obj.material.emissive ? obj.material.emissive.getHex() : 0;
      obj.userData.origEmissiveInt = obj.material.emissiveIntensity || 0;
    }
  });

  // Invalid-overlap warning overlay tint helper
  const setInvalidTint = (active) => {
    for (let i = 0; i < bodyMeshes.length; i++) {
      const m = bodyMeshes[i].material;
      if (m && m.emissive) {
        if (active) {
          m.emissive.setHex(0xe83b45);
          m.emissiveIntensity = 0.42;
        } else {
          m.emissive.setHex(bodyMeshes[i].userData.origEmissive || 0);
          m.emissiveIntensity = bodyMeshes[i].userData.origEmissiveInt || 0;
        }
      }
    }
  };

  return {
    root,
    bodyGroup,
    tailPivot,
    aoDisc,
    aoMat,
    faceData,
    zzzSprites,
    bodyMeshes,
    setInvalidTint,
    accentColor: BREED_ACCENT_COLOR[breed] || 0xffb7cc
  };
}

// Create a translucent holographic 3D ghost preview for hints & valid snapping
export function createGhostCat3D(rawShapeKey, colorHex = 0xfff3b0, opacity = 0.36) {
  const shapeKey = resolveShapeKey(rawShapeKey);
  const cells = SHAPES[shapeKey] || SHAPES.K1;
  const bounds = getCellBounds(cells);
  const cx0 = bounds.w * 0.5 - 0.5;
  const cz0 = bounds.h * 0.5 - 0.5;

  const group = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity,
    roughness: 0.25,
    depthWrite: false
  });
  const geo = new RoundedBoxGeometry(0.88, 0.46, 0.88, 3, 0.16);
  for (let i = 0; i < cells.length; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(cells[i][0] - cx0, 0.25, cells[i][1] - cz0);
    group.add(m);
  }
  return group;
}

// Clean disposal to guarantee zero GPU memory leaks across level switches!
export function disposeObject3D(obj) {
  if (!obj) return;
  const sharedTextures = new Set(textureCache.values());
  const disposedGeo = new Set();
  const disposedMat = new Set();
  const disposedTex = new Set();

  obj.traverse((child) => {
    if (child.geometry && !disposedGeo.has(child.geometry)) {
      disposedGeo.add(child.geometry);
      child.geometry.dispose();
    }
    if (child.material) {
      const mats = Array.isArray(child.material) ? child.material : [child.material];
      for (const m of mats) {
        if (disposedMat.has(m)) continue;
        disposedMat.add(m);
        for (const k of ['map', 'bumpMap', 'roughnessMap', 'normalMap']) {
          const tex = m[k];
          if (tex && !sharedTextures.has(tex) && !disposedTex.has(tex)) {
            disposedTex.add(tex);
            tex.dispose();
          }
        }
        m.dispose();
      }
    }
  });
}
