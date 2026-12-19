// =============================================================================
// JELLY CATS 3D (v2.0) — Full 3D Diorama, Real-Time Shadows & 6 3D Obstacles
// =============================================================================
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { disposeObject3D } from './cats3d.js';

export const MOOD_CONFIGS = {
  morning: {
    bg: 0xf6e6d0,
    wood: ['#efd5b3', '#e6c69e', '#f3dfc1'],
    rug: '#ee9a96', rugPattern: 'chevron', rugAccent: '#fff4ec', tassel: '#fcf0e6',
    sunColor: 0xfff0cc, sunInt: 2.05, sunPos: [8, 12, 7],
    hemiSky: 0xfff7e8, hemiGround: 0xd9a87e, hemiInt: 1.05,
    rimColor: 0xffd7c2, rimInt: 0.65,
    beamColor: 0xfff0c0, beamAlpha: 0.085,
    lampOn: false, petals: false, rain: false
  },
  matcha: {
    bg: 0xe6eedb,
    wood: ['#e5d0b1', '#dbc29d', '#ebdac0'],
    rug: '#9ac297', rugPattern: 'argyle', rugAccent: '#f4fae8', tassel: '#f5f2e4',
    sunColor: 0xf6ffe4, sunInt: 1.95, sunPos: [9, 11, 6],
    hemiSky: 0xf2f9ea, hemiGround: 0xaab896, hemiInt: 1.1,
    rimColor: 0xd8f5cc, rimInt: 0.6,
    beamColor: 0xf4ffd4, beamAlpha: 0.08,
    lampOn: false, petals: false, rain: false
  },
  bakery: {
    bg: 0xf9ebd8,
    wood: ['#ecc9a0', '#e3bc8d', '#f1d6b5'],
    rug: '#f4cba3', rugPattern: 'floral', rugAccent: '#fffaf0', tassel: '#fff3e2',
    sunColor: 0xffecd0, sunInt: 2.0, sunPos: [7, 11, 8],
    hemiSky: 0xfff6ea, hemiGround: 0xdca77c, hemiInt: 1.08,
    rimColor: 0xffd8be, rimInt: 0.68,
    beamColor: 0xffe8ba, beamAlpha: 0.09,
    lampOn: false, petals: false, rain: false
  },
  sakura: {
    bg: 0xf9e7ed,
    wood: ['#efd5c3', '#e6c5b0', '#f5dfd1'],
    rug: '#f1b2c7', rugPattern: 'floral', rugAccent: '#fff6fa', tassel: '#fff0f6',
    sunColor: 0xffeef4, sunInt: 1.95, sunPos: [8, 10, 7],
    hemiSky: 0xfff4f8, hemiGround: 0xdcb2ba, hemiInt: 1.12,
    rimColor: 0xffc8dc, rimInt: 0.72,
    beamColor: 0xffe4ee, beamAlpha: 0.085,
    lampOn: false, petals: true, rain: false
  },
  rainy: {
    bg: 0xd2e0ea,
    wood: ['#cbbca8', '#bfb09c', '#d5c7b5'],
    rug: '#8eb1c7', rugPattern: 'gingham', rugAccent: '#eef7fc', tassel: '#e8f1f6',
    sunColor: 0xd9ecff, sunInt: 1.35, sunPos: [6, 13, 5],
    hemiSky: 0xd8e8f5, hemiGround: 0x8fa3ad, hemiInt: 1.22,
    rimColor: 0xb8dcfa, rimInt: 0.75,
    beamColor: 0xd8edff, beamAlpha: 0.045,
    lampOn: false, petals: false, rain: true
  },
  sunset: {
    bg: 0xf5d4b6,
    wood: ['#d9a67c', '#ce9568', '#e3b58e'],
    rug: '#e59b72', rugPattern: 'chevron', rugAccent: '#fff0d6', tassel: '#fce6c7',
    sunColor: 0xffc688, sunInt: 2.3, sunPos: [14, 6.8, 5.5], // Long warm sunset shadows!
    hemiSky: 0xffdfb8, hemiGround: 0xb8764e, hemiInt: 0.92,
    rimColor: 0xffb380, rimInt: 0.85,
    beamColor: 0xffcf88, beamAlpha: 0.115,
    lampOn: false, petals: false, rain: false
  },
  lavender: {
    bg: 0xeae1f2,
    wood: ['#d9c7ba', '#cebbb0', '#e3d3c8'],
    rug: '#b9a2dc', rugPattern: 'gingham', rugAccent: '#f9f4ff', tassel: '#f2ebfa',
    sunColor: 0xf5ebff, sunInt: 1.85, sunPos: [8, 10, 8],
    hemiSky: 0xf2ebff, hemiGround: 0xb59ec4, hemiInt: 1.12,
    rimColor: 0xdec8ff, rimInt: 0.74,
    beamColor: 0xf2e4ff, beamAlpha: 0.075,
    lampOn: false, petals: false, rain: false
  },
  night: {
    bg: 0x202742,
    wood: ['#5d4c49', '#52413e', '#695652'],
    rug: '#4e598c', rugPattern: 'starry', rugAccent: '#f6e2a0', tassel: '#d4cde8',
    sunColor: 0x99b3ff, sunInt: 0.95, sunPos: [-8, 11, -5], // Cool moonlight
    hemiSky: 0x45588c, hemiGround: 0x2b2636, hemiInt: 0.78,
    rimColor: 0x9ab0ff, rimInt: 0.85,
    beamColor: 0xb8ccff, beamAlpha: 0.04,
    lampOn: true, petals: false, rain: false
  },
  velvet: {
    bg: 0x2d1f2e,
    wood: ['#634346', '#56383b', '#704d50'],
    rug: '#8e4562', rugPattern: 'boho', rugAccent: '#f8d27d', tassel: '#f2d4a0',
    sunColor: 0xffd8e4, sunInt: 0.98, sunPos: [8, 10, 6],
    hemiSky: 0x734a62, hemiGround: 0x38242e, hemiInt: 0.82,
    rimColor: 0xf5b4cc, rimInt: 0.88,
    beamColor: 0xffe0b0, beamAlpha: 0.045,
    lampOn: true, petals: false, rain: false
  },
  sanctuary: {
    bg: 0xf3dfd0,
    wood: ['#d9b08c', '#cd9e78', '#e3bf9e'],
    rug: '#c97658', rugPattern: 'boho', rugAccent: '#fce199', tassel: '#fcebc7',
    sunColor: 0xffe8ba, sunInt: 2.2, sunPos: [10, 10.5, 6],
    hemiSky: 0xfff0da, hemiGround: 0xc28a62, hemiInt: 1.05,
    rimColor: 0xffd788, rimInt: 0.82,
    beamColor: 0xffe3a0, beamAlpha: 0.095,
    lampOn: false, petals: true, rain: false
  }
};

// Procedural wood albedo + bump canvas textures
function buildWoodTextures(colors) {
  const w = 512;
  const h = 512;
  const cv = document.createElement('canvas');
  cv.width = w;
  cv.height = h;
  const ctx = cv.getContext('2d');

  const bcv = document.createElement('canvas');
  bcv.width = w;
  bcv.height = h;
  const bctx = bcv.getContext('2d');

  ctx.fillStyle = colors[0];
  ctx.fillRect(0, 0, w, h);
  bctx.fillStyle = '#c8c8c8';
  bctx.fillRect(0, 0, w, h);

  const plankCount = 6;
  const ph = h / plankCount;
  for (let r = 0; r < plankCount; r++) {
    const py = r * ph;
    const baseCol = colors[r % colors.length];
    ctx.fillStyle = baseCol;
    ctx.fillRect(0, py, w, ph);

    // Subtle wood grain waves
    ctx.strokeStyle = 'rgba(110, 72, 42, 0.11)';
    ctx.lineWidth = 1.6;
    bctx.strokeStyle = 'rgba(140,140,140,0.4)';
    bctx.lineWidth = 1.4;
    for (let g = 0; g < 7; g++) {
      const gy = py + 6 + g * ((ph - 12) / 6);
      const amp = ((r * 7 + g * 13) % 7) - 3;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(w * 0.33, gy + amp * 2, w * 0.66, gy - amp * 2, w, gy);
      ctx.stroke();

      bctx.beginPath();
      bctx.moveTo(0, gy);
      bctx.bezierCurveTo(w * 0.33, gy + amp * 2, w * 0.66, gy - amp * 2, w, gy);
      bctx.stroke();
    }

    // Plank seam groove
    ctx.fillStyle = 'rgba(72, 44, 24, 0.25)';
    ctx.fillRect(0, py, w, 2.5);
    ctx.fillStyle = 'rgba(255, 246, 232, 0.16)';
    ctx.fillRect(0, py + 2.5, w, 1.5);

    bctx.fillStyle = '#404040';
    bctx.fillRect(0, py, w, 3);

    // Vertical staggered joint
    const jx = ((r * 173 + 90) % (w - 80)) + 40;
    ctx.fillStyle = 'rgba(72, 44, 24, 0.22)';
    ctx.fillRect(jx, py, 2.2, ph);
    bctx.fillStyle = '#454545';
    bctx.fillRect(jx, py, 2.5, ph);
  }

  const albedo = new THREE.CanvasTexture(cv);
  albedo.colorSpace = THREE.SRGBColorSpace;
  albedo.wrapS = albedo.wrapT = THREE.RepeatWrapping;
  albedo.repeat.set(3, 2.2);

  const bump = new THREE.CanvasTexture(bcv);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  bump.repeat.set(3, 2.2);

  return { albedo, bump };
}

// Procedural woven rug pattern texture per chapter mood
function buildRugTexture(cfg) {
  const cv = document.createElement('canvas');
  cv.width = 512;
  cv.height = 512;
  const ctx = cv.getContext('2d');

  ctx.fillStyle = cfg.rug;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle woven linen cross-hatch
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 512; i += 6) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke();
  }

  ctx.strokeStyle = cfg.rugAccent;
  ctx.fillStyle = cfg.rugAccent;
  ctx.globalAlpha = 0.28;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const pat = cfg.rugPattern;
  if (pat === 'chevron') {
    ctx.lineWidth = 5;
    for (let y = 16; y < 528; y += 36) {
      ctx.beginPath();
      for (let x = -16; x <= 528; x += 24) {
        const yy = (Math.round(x / 24) % 2 === 0) ? y : y + 16;
        if (x === -16) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  } else if (pat === 'argyle') {
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 6]);
    for (let d = -512; d < 1024; d += 44) {
      ctx.beginPath(); ctx.moveTo(d, 0); ctx.lineTo(d + 512, 512); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(d, 512); ctx.lineTo(d + 512, 0); ctx.stroke();
    }
    ctx.setLineDash([]);
  } else if (pat === 'floral') {
    for (let row = 0; row < 10; row++) {
      for (let col = 0; col < 10; col++) {
        const fx = col * 52 + (row % 2) * 26;
        const fy = row * 52 + 12;
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(fx + Math.cos(a) * 6.5, fy + Math.sin(a) * 6.5, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  } else if (pat === 'gingham') {
    for (let i = 0; i < 512; i += 64) {
      ctx.fillRect(i, 0, 32, 512);
      ctx.fillRect(0, i, 512, 32);
    }
  } else if (pat === 'starry') {
    ctx.globalAlpha = 0.52;
    for (let i = 0; i < 48; i++) {
      const sx = (i * 89 + 23) % 490 + 11;
      const sy = (i * 137 + 41) % 490 + 11;
      const r = i % 5 === 0 ? 7 : 3.5;
      ctx.beginPath();
      ctx.arc(sx, sy, r * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {    
    // Boho diamond chain
    ctx.lineWidth = 3.5;
    for (let y = 26; y < 512; y += 54) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
      for (let x = 22; x < 512; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, y + 10);
        ctx.lineTo(x + 14, y + 27);
        ctx.lineTo(x, y + 44);
        ctx.lineTo(x - 14, y + 27);
        ctx.closePath();
        ctx.stroke();
      }
    }
  }
  ctx.globalAlpha = 1;

  // Stitched outer rug frame border
  ctx.strokeStyle = cfg.rugAccent;
  ctx.lineWidth = 6;
  ctx.setLineDash([12, 10]);
  ctx.strokeRect(18, 18, 476, 476);
  ctx.setLineDash([]);

  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// -----------------------------------------------------------------------------
// 6 Brand-New Sculpted 3D Obstacles (Blocked Grid Cells)
// -----------------------------------------------------------------------------
export function createObstacle3D(type) {
  const g = new THREE.Group();
  g.userData.obstacleType = type;

  const cast = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };

  if (type === 'teacup') {
    // Glazed ceramic teacup on saucer with glowing matcha tea!
    const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, roughness: 0.14, clearcoat: 1.0 });
    const trim = new THREE.MeshStandardMaterial({ color: 0x7cb8e0, roughness: 0.25 });
    const tea = new THREE.MeshPhysicalMaterial({ color: 0x82b86d, roughness: 0.12, clearcoat: 1.0 });
    cast(new THREE.CylinderGeometry(0.42, 0.30, 0.06, 22), ceramic, 0, 0.03, 0);
    cast(new THREE.TorusGeometry(0.40, 0.016, 8, 24), trim, 0, 0.06, 0, Math.PI / 2, 0, 0);
    cast(new THREE.CylinderGeometry(0.28, 0.20, 0.34, 20), ceramic, 0, 0.22, 0);
    cast(new THREE.CylinderGeometry(0.24, 0.24, 0.03, 18), tea, 0, 0.37, 0);
    cast(new THREE.TorusGeometry(0.11, 0.028, 8, 16, Math.PI * 1.4), ceramic, 0.27, 0.23, 0, 0, 0, -Math.PI * 0.7);
  } else if (type === 'macaron') {
    // Stack of 3 plump pastel macarons (strawberry, mint, vanilla!)
    const stacks = [
      { y: 0.10, shell: 0xf7a4bc, cream: 0xfff6f8, r: 0.32, rot: 0.1 },
      { y: 0.29, shell: 0x9cd9a8, cream: 0xf5fff6, r: 0.29, rot: -0.2 },
      { y: 0.46, shell: 0xffe494, cream: 0xfffdf2, r: 0.25, rot: 0.35 }
    ];
    for (const s of stacks) {
      const shMat = new THREE.MeshPhysicalMaterial({ color: s.shell, roughness: 0.42, sheen: 0.4 });
      const crMat = new THREE.MeshStandardMaterial({ color: s.cream, roughness: 0.65 });
      const b1 = cast(new THREE.SphereGeometry(s.r, 16, 10), shMat, 0, s.y - 0.04, 0);
      b1.scale.set(1, 0.36, 1);
      cast(new THREE.CylinderGeometry(s.r * 0.94, s.r * 0.94, 0.055, 16), crMat, 0, s.y, 0);
      const b2 = cast(new THREE.SphereGeometry(s.r, 16, 10), shMat, 0, s.y + 0.04, 0);
      b2.scale.set(1, 0.36, 1);
    }
  } else if (type === 'bonsai') {
    // Mini potted bonsai with twisted trunk & layered cloud foliage!
    const potMat = new THREE.MeshPhysicalMaterial({ color: 0xb86d4b, roughness: 0.55 });
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x5c3e2e, roughness: 0.95 });
    const barkMat = new THREE.MeshStandardMaterial({ color: 0x734a31, roughness: 0.85 });
    const leafA = new THREE.MeshPhysicalMaterial({ color: 0x62aa68, roughness: 0.72, sheen: 0.4 });
    const leafB = new THREE.MeshPhysicalMaterial({ color: 0x87cc7a, roughness: 0.70, sheen: 0.4 });
    cast(new THREE.CylinderGeometry(0.35, 0.25, 0.24, 16), potMat, 0, 0.12, 0);
    cast(new THREE.TorusGeometry(0.34, 0.032, 8, 20), potMat, 0, 0.24, 0, Math.PI / 2, 0, 0);
    cast(new THREE.CylinderGeometry(0.30, 0.30, 0.04, 16), soilMat, 0, 0.22, 0);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.22, 0),
      new THREE.Vector3(-0.08, 0.38, 0.04),
      new THREE.Vector3(0.06, 0.56, -0.02),
      new THREE.Vector3(0.02, 0.68, 0.02)
    ]);
    cast(new THREE.TubeGeometry(trunkCurve, 12, 0.06, 8, false), barkMat, 0, 0, 0);
    const p1 = cast(new THREE.SphereGeometry(0.24, 14, 10), leafA, -0.14, 0.58, 0.06); p1.scale.set(1.25, 0.65, 1.0);
    const p2 = cast(new THREE.SphereGeometry(0.20, 14, 10), leafB, 0.16, 0.66, -0.06); p2.scale.set(1.2, 0.62, 1.05);
    const p3 = cast(new THREE.SphereGeometry(0.18, 12, 10), leafB, 0.0, 0.78, 0.0); p3.scale.set(1.15, 0.65, 1.0);
  } else if (type === 'yarn') {
    // Fluffy layered yarn ball with loose trailing wool strand!
    const yarnMat = new THREE.MeshPhysicalMaterial({ color: 0xc882d0, roughness: 0.85, sheen: 0.9, sheenColor: new THREE.Color('#f7dcfa') });
    const yarnDark = new THREE.MeshPhysicalMaterial({ color: 0xa45cb0, roughness: 0.88, sheen: 0.6 });
    cast(new THREE.SphereGeometry(0.32, 18, 14), yarnMat, 0, 0.32, 0);
    for (let i = 0; i < 4; i++) {
      cast(new THREE.TorusGeometry(0.315, 0.036, 8, 22), i % 2 === 0 ? yarnDark : yarnMat, 0, 0.32, 0, i * 0.72, i * 0.55, 0.25);
    }
    const thread = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.26, 0.12, 0.14),
      new THREE.Vector3(0.42, 0.05, 0.26),
      new THREE.Vector3(0.34, 0.04, 0.42)
    ]);
    cast(new THREE.TubeGeometry(thread, 10, 0.024, 6, false), yarnDark, 0, 0, 0);
  } else if (type === 'cushion') {
    // Cozy plush tufted velvet cushion with button & corner tassels!
    const velvet = new THREE.MeshPhysicalMaterial({ color: 0xec9ca8, roughness: 0.82, sheen: 1.0, sheenColor: new THREE.Color('#ffe0e6') });
    const btn = new THREE.MeshStandardMaterial({ color: 0xf7cf65, metalness: 0.45, roughness: 0.28 });
    cast(new RoundedBoxGeometry(0.76, 0.24, 0.76, 4, 0.11), velvet, 0, 0.12, 0);
    cast(new THREE.SphereGeometry(0.068, 10, 8), btn, 0, 0.24, 0).scale.set(1, 0.55, 1);
    for (const [sx, sz] of [[-1,-1],[1,-1],[-1,1],[1,1]]) {
      cast(new THREE.SphereGeometry(0.055, 8, 8), btn, sx * 0.36, 0.10, sz * 0.36);
    }
  } else {
    // 'fish' — Cute carved wooden fish toy!
    const wood = new THREE.MeshPhysicalMaterial({ color: 0x6baad6, roughness: 0.36, clearcoat: 0.45 });
    const belly = new THREE.MeshStandardMaterial({ color: 0xfce7c8, roughness: 0.45 });
    const body = cast(new THREE.SphereGeometry(0.28, 16, 12), wood, -0.05, 0.17, 0);
    body.scale.set(1.25, 0.58, 0.72);
    const tail = cast(new THREE.ConeGeometry(0.18, 0.26, 4), wood, 0.30, 0.17, 0, 0, 0, Math.PI / 2);
    tail.scale.set(0.45, 1, 0.85);
    const fin = cast(new THREE.SphereGeometry(0.10, 8, 8), belly, -0.04, 0.18, 0.18);
    fin.scale.set(1.1, 0.4, 0.6);
    cast(new THREE.SphereGeometry(0.042, 8, 8), new THREE.MeshBasicMaterial({ color: 0x26202b }), -0.22, 0.22, 0.14);
  }

  return g;
}

// -----------------------------------------------------------------------------
// Main 3D Diorama Environment Controller
// -----------------------------------------------------------------------------
export class Environment3D {
  constructor(scene) {
    this.scene = scene;
    this.mood = MOOD_CONFIGS.morning;
this.confGeo = new THREE.BoxGeometry(0.18, 0.03, 0.11);
this.heartGeo = new THREE.OctahedronGeometry(0.13, 1);
    // Lights
    this.hemi = new THREE.HemisphereLight(0xfff7e8, 0xd9a87e, 1.05);
    scene.add(this.hemi);

    this.sun = new THREE.DirectionalLight(0xfff0cc, 2.05);
    this.sun.position.set(8, 12, 7);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.camera.near = 1;
    this.sun.shadow.camera.far = 36;
    const d = 10.5;
    this.sun.shadow.camera.left = -d;
    this.sun.shadow.camera.right = d;
    this.sun.shadow.camera.top = d;
    this.sun.shadow.camera.bottom = -d;
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.radius = 3.2;
    scene.add(this.sun);

    this.rim = new THREE.DirectionalLight(0xffd7c2, 0.65);
    this.rim.position.set(-9, 7, -8);
    scene.add(this.rim);

    // Warm 3D desk lamp spotlight (activated in Night/Velvet chapters!)
    this.deskSpot = new THREE.SpotLight(0xffc97a, 0, 22, Math.PI / 3.3, 0.62, 1.2);
    this.deskSpot.position.set(5.4, 4.4, -3.2);
    this.deskSpot.castShadow = false;
    scene.add(this.deskSpot);
    scene.add(this.deskSpot.target);

    // Win celebration spotlight
    this.winSpot = new THREE.PointLight(0xffe7a8, 0, 18, 1.5);
    this.winSpot.position.set(0, 4.6, 0);
    scene.add(this.winSpot);

    // Floor plane with procedural wood planks
    this.floorGroup = new THREE.Group();
    scene.add(this.floorGroup);
    const wood = buildWoodTextures(this.mood.wood);
    this.floorMat = new THREE.MeshStandardMaterial({
      map: wood.albedo,
      bumpMap: wood.bump,
      bumpScale: 0.03,
      roughness: 0.72,
      metalness: 0.02
    });
    this.floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(42, 34), this.floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = -0.14;
    this.floorMesh.receiveShadow = true;
    this.floorGroup.add(this.floorMesh);

    // Dynamic board container (rug + recessed grid slots + obstacles)
    this.boardGroup = new THREE.Group();
    scene.add(this.boardGroup);
    this.slotMeshes = new Map();
    this.obstacleMeshes = [];

    // Diagonal translucent sunbeam light shafts
    this.beamGroup = new THREE.Group();
    scene.add(this.beamGroup);
    this.beamMat = new THREE.MeshBasicMaterial({
      color: 0xfff0c0,
      transparent: true,
      opacity: 0.08,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending
    });
    for (let i = 0; i < 3; i++) {
      const bm = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 22), this.beamMat);
      bm.position.set(-4.5 + i * 4.5, 1.6, -1.2 + i * 0.6);
      bm.rotation.set(-Math.PI / 2 + 0.01, 0, -0.58);
      this.beamGroup.add(bm);
    }

    // Cozy background 3D props outside the staging area
    this.propsGroup = new THREE.Group();
    scene.add(this.propsGroup);
    this.steamPuffs = [];
    this.lampBulbMat = null;
    this.lampConeMat = null;
    this.buildBackgroundProps();

    // Ambient particles: dust motes + sakura petals + rain streaks
    this.dustGroup = new THREE.Group();
    scene.add(this.dustGroup);
    this.dustData = [];
    this.petalGroup = new THREE.Group();
    scene.add(this.petalGroup);
    this.petalData = [];
    this.rainGroup = new THREE.Group();
    scene.add(this.rainGroup);
    this.rainData = [];
    this.initAmbientParticles();

    // 3D Win confetti & heart particles
    this.fxGroup = new THREE.Group();
    scene.add(this.fxGroup);
    this.fxParticles = [];

    this.curWoodTex = wood;
    this.curRugTex = null;
  }

  buildBackgroundProps() {
    // 1. Steaming Ceramic Mug on Wooden Coaster (far top-left outside cat wing!)
    const mugArea = new THREE.Group();
    mugArea.position.set(-7.6, -0.14, -4.4);
    const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.96, 0.08, 24), new THREE.MeshStandardMaterial({ color: 0xb07c4f, roughness: 0.78 }));
    coaster.position.y = 0.04;
    coaster.receiveShadow = true;
    coaster.castShadow = true;
    mugArea.add(coaster);

    const mugMat = new THREE.MeshPhysicalMaterial({ color: 0xfff8ee, roughness: 0.16, clearcoat: 1.0 });
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.52, 0.95, 22), mugMat);
    mug.position.y = 0.55;
    mug.castShadow = true;
    mug.receiveShadow = true;
    mugArea.add(mug);

    const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.51, 0.06, 20), new THREE.MeshStandardMaterial({ color: 0x5c3622, roughness: 0.2 }));
    coffee.position.y = 0.97;
    mugArea.add(coffee);

    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.07, 8, 16, Math.PI * 1.25), mugMat);
    handle.position.set(0.56, 0.56, 0);
    handle.rotation.z = -Math.PI * 0.6;
    handle.castShadow = true;
    mugArea.add(handle);

    const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.32, depthWrite: false });
    for (let i = 0; i < 4; i++) {
      const sp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), steamMat.clone());
      sp.position.set(0, 1.1 + i * 0.35, 0);
      mugArea.add(sp);
      this.steamPuffs.push({ mesh: sp, phase: i * 0.25 });
    }
    this.propsGroup.add(mugArea);

    // 2. Potted 3D Monstera / Bonsai Plant (top-right corner casting leafy shadows!)
    const plant = new THREE.Group();
    plant.position.set(7.8, -0.14, -4.2);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.64, 0.98, 20), new THREE.MeshStandardMaterial({ color: 0xc97b55, roughness: 0.68 }));
    pot.position.y = 0.49;
    pot.castShadow = true;
    pot.receiveShadow = true;
    plant.add(pot);

    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.08, 18), new THREE.MeshStandardMaterial({ color: 0x4d3426, roughness: 0.95 }));
    soil.position.y = 0.95;
    plant.add(soil);

    const leafMatA = new THREE.MeshStandardMaterial({ color: 0x5c9e5d, roughness: 0.55 });
    const leafMatB = new THREE.MeshStandardMaterial({ color: 0x76b86f, roughness: 0.52 });
    for (let i = 0; i < 7; i++) {
      const ang = (i / 7) * Math.PI * 2;
      const lg = new THREE.Group();
      lg.position.set(0, 0.96, 0);
      lg.rotation.set(0.45 + (i % 2) * 0.22, ang, 0);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 1.25, 6), leafMatA);
      stem.position.y = 0.62;
      stem.castShadow = true;
      lg.add(stem);
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.48, 12, 10), i % 2 === 0 ? leafMatA : leafMatB);
      leaf.scale.set(0.88, 0.14, 1.25);
      leaf.position.set(0, 1.25, 0.12);
      leaf.castShadow = true;
      lg.add(leaf);
      plant.add(lg);
    }
    this.propsGroup.add(plant);

    // 3. Miniature Cozy Brass Desk Lamp (glows warmly in Starry Night & Velvet Lounge!)
    const lamp = new THREE.Group();
    lamp.position.set(7.4, -0.14, 2.2);
    const brass = new THREE.MeshStandardMaterial({ color: 0xd9b05b, metalness: 0.72, roughness: 0.28 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.14, 20), brass);
    base.position.y = 0.07;
    base.castShadow = true;
    lamp.add(base);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 2.4, 8), brass);
    arm.position.set(0.18, 1.22, -0.1);
    arm.rotation.z = 0.18;
    arm.castShadow = true;
    lamp.add(arm);
    const shadeMat = new THREE.MeshPhysicalMaterial({ color: 0xfff0d4, roughness: 0.45, sheen: 0.4 });
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.66, 0.72, 20, 1, true), shadeMat);
    shade.material.side = THREE.DoubleSide;
    shade.position.set(-0.22, 2.38, -0.18);
    shade.rotation.z = -0.35;
    shade.castShadow = true;
    lamp.add(shade);

    this.lampBulbMat = new THREE.MeshBasicMaterial({ color: 0xffe4a0 });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), this.lampBulbMat);
    bulb.position.set(-0.28, 2.2, -0.18);
    lamp.add(bulb);

    this.lampConeMat = new THREE.MeshBasicMaterial({
      color: 0xffd082,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.6, 3.8, 20, 1, true), this.lampConeMat);
    cone.position.set(-1.1, 1.1, -0.4);
    cone.rotation.z = -0.35;
    lamp.add(cone);

    this.propsGroup.add(lamp);
  }

  initAmbientParticles() {
    // 1. Drifting golden dust motes
    const dGeo = new THREE.SphereGeometry(0.048, 6, 6);
    const dMat = new THREE.MeshBasicMaterial({ color: 0xfff4c4, transparent: true, opacity: 0.55 });
    for (let i = 0; i < 28; i++) {
      const m = new THREE.Mesh(dGeo, dMat);
      const x = (Math.random() - 0.5) * 14;
      const y = 0.4 + Math.random() * 3.8;
      const z = (Math.random() - 0.5) * 10;
      m.position.set(x, y, z);
      this.dustGroup.add(m);
      this.dustData.push({ m, baseY: y, phase: Math.random() * Math.PI * 2, speed: 0.4 + Math.random() * 0.5 });
    }

    // 2. Drifting 3D sakura petals (shown in Sakura & Sanctuary chapters!)
    const pGeo = new THREE.SphereGeometry(0.095, 6, 6);
    const pMat = new THREE.MeshBasicMaterial({ color: 0xffbfd4, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 22; i++) {
      const m = new THREE.Mesh(pGeo, pMat);
      m.scale.set(1.25, 0.16, 0.72);
      m.position.set((Math.random() - 0.5) * 15, 0.6 + Math.random() * 5, (Math.random() - 0.5) * 10);
      this.petalGroup.add(m);
      this.petalData.push({ m, speed: 0.45 + Math.random() * 0.4, phase: Math.random() * 6.28 });
    }
    this.petalGroup.visible = false;

    // 3. Soft rain streaks (Rainy Conservatory chapter!)
    const rGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.55, 4);
    const rMat = new THREE.MeshBasicMaterial({ color: 0xd0e8ff, transparent: true, opacity: 0.42 });
    for (let i = 0; i < 26; i++) {
      const m = new THREE.Mesh(rGeo, rMat);
      m.position.set((Math.random() - 0.5) * 16, Math.random() * 6, (Math.random() - 0.5) * 11);
      m.rotation.z = 0.2;
      this.rainGroup.add(m);
      this.rainData.push({ m, speed: 5.5 + Math.random() * 2.5 });
    }
    this.rainGroup.visible = false;
  }

  applyChapterMood(chapter) {
    const moodKey = (chapter && chapter.mood) || 'morning';
    const cfg = MOOD_CONFIGS[moodKey] || MOOD_CONFIGS.morning;
    this.mood = cfg;

    this.scene.background = new THREE.Color(cfg.bg);
    this.scene.fog = new THREE.Fog(cfg.bg, 18, 36);

    // Swap procedural wood floor texture safely
    const newWood = buildWoodTextures(cfg.wood);
    this.floorMat.map = newWood.albedo;
    this.floorMat.bumpMap = newWood.bump;
    this.floorMat.needsUpdate = true;
    if (this.curWoodTex) {
      this.curWoodTex.albedo.dispose();
      this.curWoodTex.bump.dispose();
    }
    this.curWoodTex = newWood;

    // Lighting & shadows
    this.sun.color.setHex(cfg.sunColor);
    this.sun.intensity = cfg.sunInt;
    this.sun.position.set(...cfg.sunPos);
    this.hemi.color.setHex(cfg.hemiSky);
    this.hemi.groundColor.setHex(cfg.hemiGround);
    this.hemi.intensity = cfg.hemiInt;
    this.rim.color.setHex(cfg.rimColor);
    this.rim.intensity = cfg.rimInt;

    // Sunbeam shafts
    this.beamMat.color.setHex(cfg.beamColor);
    this.beamMat.opacity = cfg.beamAlpha;

    // Warm 3D desk lamp spotlight for Night/Velvet chapters
    this.deskSpot.intensity = cfg.lampOn ? 18 : 0;
    if (this.lampConeMat) this.lampConeMat.opacity = cfg.lampOn ? 0.085 : 0;
    if (this.lampBulbMat) this.lampBulbMat.color.setHex(cfg.lampOn ? 0xffe4a0 : 0xdcd3c2);

    // Atmospheric chapter particles
    this.petalGroup.visible = !!cfg.petals;
    this.rainGroup.visible = !!cfg.rain;
  }

  buildBoard(cols, rows, obstacles, chapter) {
    // Dispose previous board meshes cleanly (zero GPU leaks!)
    while (this.boardGroup.children.length > 0) {
      const ch = this.boardGroup.children.pop();
      disposeObject3D(ch);
    }
    this.slotMeshes.clear();
    this.obstacleMeshes = [];

    if (this.curRugTex) {
      this.curRugTex.dispose();
      this.curRugTex = null;
    }

    const cfg = MOOD_CONFIGS[(chapter && chapter.mood) || 'morning'] || this.mood;
    const rugW = cols + 1.1;
    const rugH = rows + 1.1;

    // Thick raised 3D woven rug with stitched pattern
    const rugTex = buildRugTexture(cfg);
    this.curRugTex = rugTex;
    const rugMat = new THREE.MeshStandardMaterial({
      map: rugTex,
      roughness: 0.90,
      metalness: 0.0
    });
    const rugMesh = new THREE.Mesh(new RoundedBoxGeometry(rugW, 0.14, rugH, 4, 0.065), rugMat);
    rugMesh.position.y = -0.07;
    rugMesh.receiveShadow = true;
    rugMesh.castShadow = true;
    this.boardGroup.add(rugMesh);

    // Corner braided tassels along left & right edges of the 3D rug
    const tasMat = new THREE.MeshStandardMaterial({ color: cfg.tassel, roughness: 0.9 });
    const tCount = Math.max(5, Math.round(rugH * 1.6));
    for (let i = 0; i < tCount; i++) {
      const tz = -rugH * 0.42 + (rugH * 0.84 * i) / Math.max(1, tCount - 1);
      for (const side of [-1, 1]) {
        const tas = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.16, 4, 6), tasMat);
        tas.rotation.z = Math.PI / 2;
        tas.position.set(side * (rugW * 0.5 + 0.11), -0.10, tz);
        tas.castShadow = true;
        tas.receiveShadow = true;
        this.boardGroup.add(tas);
      }
    }

    // Recessed glowing 3D grid slots!
    const obsSet = new Set(obstacles.map((o) => `${o.x},${o.y}`));
    const slotGeo = new RoundedBoxGeometry(0.92, 0.035, 0.92, 2, 0.015);
    const frameGeo = new RoundedBoxGeometry(cols + 0.18, 0.03, rows + 0.18, 2, 0.01);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.65, transparent: true, opacity: 0.5 });
    const frame = new THREE.Mesh(frameGeo, frameMat);
    frame.position.y = -0.008;
    frame.receiveShadow = true;
    this.boardGroup.add(frame);

    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const isObs = obsSet.has(`${x},${y}`);
        const baseColor = isObs ? 0x6b4f4a : 0xfff8f0;
        const sMat = new THREE.MeshStandardMaterial({
          color: baseColor,
          roughness: 0.72,
          transparent: true,
          opacity: isObs ? 0.34 : 0.28,
          emissive: 0x000000,
          emissiveIntensity: 0
        });
        const slot = new THREE.Mesh(slotGeo, sMat);
        slot.position.set(x - cols * 0.5 + 0.5, 0.004, y - rows * 0.5 + 0.5);
        slot.receiveShadow = true;
        slot.userData.baseColor = baseColor;
        slot.userData.baseOpacity = isObs ? 0.34 : 0.28;
        this.boardGroup.add(slot);
        this.slotMeshes.set(`${x},${y}`, slot);
      }
    }

    // Place sculpted 3D obstacles!
    for (const obs of obstacles) {
      const om = createObstacle3D(obs.type);
      om.position.set(obs.x - cols * 0.5 + 0.5, 0, obs.y - rows * 0.5 + 0.5);
      om.userData.baseY = 0;
      om.userData.gridX = obs.x;
      om.userData.gridY = obs.y;
      om.userData.bounceV = 0;
      om.userData.bounceS = 1;
      this.boardGroup.add(om);
      this.obstacleMeshes.push(om);
    }
  }

  // Highlight grid slots for valid preview / invalid red pulse / hint glow
  highlightSlots(previewList, hintList, time) {
    for (const slot of this.slotMeshes.values()) {
      const m = slot.material;
      m.color.setHex(slot.userData.baseColor);
      m.opacity = slot.userData.baseOpacity;
      m.emissive.setHex(0x000000);
      m.emissiveIntensity = 0;
    }

    if (hintList) {
      const pulse = 0.55 + 0.45 * Math.sin(time * 5.2);
      for (const [cx, cy] of hintList) {
        const slot = this.slotMeshes.get(`${cx},${cy}`);
        if (!slot) continue;
        slot.material.color.setHex(0xffe694);
        slot.material.opacity = 0.62 + pulse * 0.25;
        slot.material.emissive.setHex(0xffcb45);
        slot.material.emissiveIntensity = 0.4 + pulse * 0.35;
      }
    }

    if (previewList && previewList.cells) {
      const isOk = previewList.valid;
      const pulse = isOk ? 0.5 : 0.45 + 0.45 * Math.sin(time * 12);
      for (const [cx, cy] of previewList.cells) {
        const slot = this.slotMeshes.get(`${cx},${cy}`);
        if (!slot) continue;
        if (isOk) {
          slot.material.color.setHex(0xfff7dc);
          slot.material.opacity = 0.72;
          slot.material.emissive.setHex(0xffe8a0);
          slot.material.emissiveIntensity = 0.48;
        } else {
          slot.material.color.setHex(0xff6b75);
          slot.material.opacity = 0.55 + pulse * 0.30;
          slot.material.emissive.setHex(0xe83b45);
          slot.material.emissiveIntensity = 0.5 + pulse * 0.4;
        }
      }
    }
  }

  // Explosive 3D pastel confetti & 3D heart win celebration burst!
  spawnWinBurst(cols, rows) {
    const colors = [0xff8eb0, 0xffd166, 0x8ad8f8, 0xa8e09e, 0xcab0ff, 0xffb380, 0xfff8e6];
    for (let i = 0; i < 64; i++) {
      const isHeart = i % 3 === 0;
      const mat = new THREE.MeshStandardMaterial({
        color: colors[i % colors.length],
        roughness: 0.35,
        emissive: colors[i % colors.length],
        emissiveIntensity: 0.22
      });
      const m = new THREE.Mesh(isHeart ? this.heartGeo : this.confGeo, mat);
      if (isHeart) m.scale.set(1.1, 1.0, 0.55);
      m.position.set(
        (Math.random() - 0.5) * cols * 0.9,
        0.5 + Math.random() * 0.6,
        (Math.random() - 0.5) * rows * 0.9
      );
      this.fxGroup.add(m);
      this.fxParticles.push({
        mesh: m,
        vx: (Math.random() - 0.5) * 4.2,
        vy: 3.8 + Math.random() * 4.0,
        vz: (Math.random() - 0.5) * 4.2,
        rx: (Math.random() - 0.5) * 8,
        ry: (Math.random() - 0.5) * 8,
        rz: (Math.random() - 0.5) * 8,
        life: 0,
        maxLife: 2.2 + Math.random() * 1.4,
        isHeart
      });
    }
  }

  clearFx() {
    while (this.fxGroup.children.length > 0) {
const ch = this.fxGroup.children[0];
this.fxGroup.remove(ch);
ch.material?.dispose();
    }
    this.fxParticles = [];
  }

  update(dt, time, won) {
    // Win spotlight glow
    const targetWinInt = won ? 14 + Math.sin(time * 4.2) * 3 : 0;
    this.winSpot.intensity += (targetWinInt - this.winSpot.intensity) * Math.min(1, dt * 6);

    // Subtle steaming mug puffs
    for (const sp of this.steamPuffs) {
      const c = (time * 0.36 + sp.phase) % 1;
      sp.mesh.position.y = 1.05 + c * 1.25;
      sp.mesh.position.x = Math.sin(c * 6 + sp.phase * 10) * 0.14;
      const sc = 0.65 + c * 0.9;
      sp.mesh.scale.set(sc, sc, sc);
      sp.mesh.material.opacity = Math.sin(c * Math.PI) * 0.28;
    }

    // Gentle drifting dust motes
    for (const d of this.dustData) {
      d.m.position.y = d.baseY + Math.sin(time * d.speed + d.phase) * 0.28;
      d.m.position.x += Math.sin(time * 0.3 + d.phase) * dt * 0.12;
    }

    // Falling 3D sakura petals
    if (this.petalGroup.visible) {
      for (const p of this.petalData) {
        p.m.position.y -= p.speed * dt;
        p.m.position.x += Math.sin(time * 1.4 + p.phase) * dt * 0.65;
        p.m.rotation.x += dt * 1.6;
        p.m.rotation.z += dt * 1.1;
        if (p.m.position.y < -0.1) {
          p.m.position.y = 4.6 + Math.random() * 1.5;
          p.m.position.x = (Math.random() - 0.5) * 15;
        }
      }
    }

    // Rainy Conservatory rain streaks
    if (this.rainGroup.visible) {
      for (const r of this.rainData) {
        r.m.position.y -= r.speed * dt;
        r.m.position.x -= r.speed * 0.18 * dt;
        if (r.m.position.y < -0.2) {
          r.m.position.y = 5.8 + Math.random() * 1.8;
          r.m.position.x = (Math.random() - 0.5) * 16 + 1;
        }
      }
    }

    // Obstacle micro-bounce spring recovery
    for (const om of this.obstacleMeshes) {
      const f = (1 - om.userData.bounceS) * 240 - om.userData.bounceV * 14;
      om.userData.bounceV += f * dt;
      om.userData.bounceS += om.userData.bounceV * dt;
      const s = Math.max(0.7, Math.min(1.3, om.userData.bounceS));
      om.scale.set(s, 1 / s, s);
    }

    // 3D Win confetti & heart particles
    for (let i = this.fxParticles.length - 1; i >= 0; i--) {
      const p = this.fxParticles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.fxGroup.remove(p.mesh);
       if (p.life >= p.maxLife)
        this.fxParticles.splice(i, 1);
        continue;
      }
      p.vy -= (p.isHeart ? 3.2 : 6.4) * dt;
      p.vx *= 0.99;
      p.vz *= 0.99;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      p.mesh.position.z += p.vz * dt;
      p.mesh.rotation.x += p.rx * dt;
      p.mesh.rotation.y += p.ry * dt;
      p.mesh.rotation.z += p.rz * dt;
      const fade = 1 - Math.max(0, (p.life - p.maxLife * 0.65) / (p.maxLife * 0.35));
      p.mesh.scale.setScalar(fade * (p.isHeart ? 1.15 : 1));
    }
  }
}
