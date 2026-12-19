// =============================================================================
// JELLY CATS 3D (v2.0) — Main 3D Game Controller, Solver, UI & Cat-dex
// =============================================================================
import * as THREE from 'three';
import { SoundEngine } from './audio.js';
import {
  CAT_DEX,
  CAT_DEX_MAP,
  SHAPES,
  resolveShapeKey,
  rotateCellsCW,
  getCellBounds,
  createCat3D,
  createGhostCat3D,
  disposeObject3D
} from './cats3d.js';
import { Environment3D } from './environment3d.js';

// =============================================================================
// 1. CATALOGS, PERSISTENCE & PURE HELPERS
// =============================================================================
const CHAPTERS = Array.isArray(window.JELLY_CATS_CHAPTERS) && window.JELLY_CATS_CHAPTERS.length
  ? window.JELLY_CATS_CHAPTERS
  : [{ id: 1, name: 'Morning Café', subtitle: 'Cozy intros', mood: 'morning', accent: '#F28AA8', swatch: '#F0A9A3' }];

const LEVELS = Array.isArray(window.JELLY_CATS_LEVELS) && window.JELLY_CATS_LEVELS.length
  ? window.JELLY_CATS_LEVELS
  : [{
      id: 1, chapter: 1, name: 'Espresso Nap', cols: 3, rows: 3, obstacles: [], fixedCats: [],
      cats: [
        { breed: 'cloud', shape: 'O4', rot: 0 },
        { breed: 'yuzu', shape: 'J4', rot: 1 },
        { breed: 'strawberry', shape: 'K1', rot: 0 }
      ]
    }];

const SAVE_KEY = 'jellyCats3D_save_v2';
const HINT_RING_LEN = 97.4;
const HINT_UNLOCK_SEC = 20;

function loadSave() {
  const fallback = { stars: {}, lastLevel: 0, settings: { sfx: true, music: true, topDown: false } };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      stars: parsed && typeof parsed.stars === 'object' && parsed.stars ? parsed.stars : {},
      lastLevel: Number.isInteger(parsed?.lastLevel) ? Math.max(0, Math.min(LEVELS.length - 1, parsed.lastLevel)) : 0,
      settings: {
        sfx: parsed?.settings?.sfx !== false,
        music: parsed?.settings?.music !== false,
        topDown: !!parsed?.settings?.topDown
      }
    };
  } catch {
    return fallback;
  }
}

function writeSave(data) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  } catch {}
}

function normalizeObstacles(rawList) {
  if (!Array.isArray(rawList)) return [];
  return rawList.map((o) =>
    Array.isArray(o)
      ? { x: o[0], y: o[1], type: o[2] || 'yarn' }
      : { x: o.x, y: o.y, type: o.type || 'yarn' }
  );
}

function cellsSignature(cells) {
  return cells
    .slice()
    .sort((a, b) => (a[1] !== b[1] ? a[1] - b[1] : a[0] - b[0]))
    .map(([x, y]) => `${x},${y}`)
    .join(';');
}

// =============================================================================
// 2. FAST MRV EXACT-COVER BACKTRACKING SOLVER
// =============================================================================
function solveBoard(cols, rows, obstacles, pieces, keepPlacedMovable) {
  const totalCells = cols * rows;
  const filled = new Uint8Array(totalCells);

  for (let i = 0; i < obstacles.length; i++) {
    const { x, y } = obstacles[i];
    if (x < 0 || x >= cols || y < 0 || y >= rows) return null;
    const ci = y * cols + x;
    if (filled[ci]) return null;
    filled[ci] = 1;
  }

  const toPlace = [];
  let needed = 0;

  for (let i = 0; i < pieces.length; i++) {
    const p = pieces[i];
    const locked = p.fixed || (keepPlacedMovable && p.placed);
    if (locked) {
      const cells = rotateCellsCW(p.baseCells, p.rotation);
      for (let k = 0; k < cells.length; k++) {
        const gx = p.gridX + cells[k][0];
        const gy = p.gridY + cells[k][1];
        if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) return null;
        const ci = gy * cols + gx;
        if (filled[ci]) return null;
        filled[ci] = 1;
      }
    } else {
      toPlace.push(p);
      needed += p.baseCells.length;
    }
  }

  let emptyCount = 0;
  for (let ci = 0; ci < totalCells; ci++) if (!filled[ci]) emptyCount++;
  if (emptyCount !== needed) return null;
  if (toPlace.length === 0) return {};

  const mCount = toPlace.length;
  const piecePlacements = new Array(mCount);
  const cellToPlacements = Array.from({ length: totalCells }, () => []);

  for (let mi = 0; mi < mCount; mi++) {
    const p = toPlace[mi];
    const seen = new Set();
    const plist = [];

    for (let r = 0; r < 4; r++) {
      const cells = rotateCellsCW(p.baseCells, r);
      const sig = cellsSignature(cells);
      if (seen.has(sig)) continue;
      seen.add(sig);

      const { w, h } = getCellBounds(cells);
      for (let y = 0; y <= rows - h; y++) {
        for (let x = 0; x <= cols - w; x++) {
          let ok = true;
          const flat = new Int16Array(cells.length);
          for (let k = 0; k < cells.length; k++) {
            const ci = (y + cells[k][1]) * cols + (x + cells[k][0]);
            if (filled[ci]) {
              ok = false;
              break;
            }
            flat[k] = ci;
          }
          if (ok) {
            const plIdx = plist.length;
            plist.push({ gridX: x, gridY: y, rotation: r, cells, flat });
            for (let k = 0; k < flat.length; k++) {
              cellToPlacements[flat[k]].push(mi, plIdx);
            }
          }
        }
      }
    }
    if (plist.length === 0) return null;
    piecePlacements[mi] = plist;
  }

  const used = new Uint8Array(mCount);
  const chosen = new Array(mCount);

  function backtrack(placedSoFar) {
    if (placedSoFar === mCount) return true;
    let bestCell = -1;
    let bestOpts = 1e9;

    for (let ci = 0; ci < totalCells; ci++) {
      if (filled[ci]) continue;
      const list = cellToPlacements[ci];
      let opts = 0;
      for (let j = 0; j < list.length; j += 2) {
        const mi = list[j];
        if (used[mi]) continue;
        const flat = piecePlacements[mi][list[j + 1]].flat;
        let ok = true;
        for (let k = 0; k < flat.length; k++) {
          if (filled[flat[k]]) {
            ok = false;
            break;
          }
        }
        if (ok) {
          opts++;
          if (opts >= bestOpts) break;
        }
      }
      if (opts === 0) return false;
      if (opts < bestOpts) {
        bestOpts = opts;
        bestCell = ci;
        if (opts === 1) break;
      }
    }

    if (bestCell === -1) return placedSoFar === mCount;

    const list = cellToPlacements[bestCell];
    for (let j = 0; j < list.length; j += 2) {
      const mi = list[j];
      if (used[mi]) continue;
      const pl = piecePlacements[mi][list[j + 1]];
      const flat = pl.flat;
      let ok = true;
      for (let k = 0; k < flat.length; k++) {
        if (filled[flat[k]]) {
          ok = false;
          break;
        }
      }
      if (!ok) continue;

      used[mi] = 1;
      for (let k = 0; k < flat.length; k++) filled[flat[k]] = 1;
      chosen[mi] = pl;

      if (backtrack(placedSoFar + 1)) return true;

      for (let k = 0; k < flat.length; k++) filled[flat[k]] = 0;
      used[mi] = 0;
    }
    return false;
  }

  if (!backtrack(0)) return null;

  const result = {};
  for (let mi = 0; mi < mCount; mi++) {
    const pl = chosen[mi];
    result[toPlace[mi].id] = {
      gridX: pl.gridX,
      gridY: pl.gridY,
      rotation: pl.rotation,
      cells: pl.cells
    };
  }
  return result;
}

function validateAndSolveLevel(lvl, idx) {
  const t0 = performance.now();
  const id = lvl?.id ?? idx + 1;
  const cols = Number.isInteger(lvl?.cols) ? lvl.cols : 0;
  const rows = Number.isInteger(lvl?.rows) ? lvl.rows : 0;
  const fail = (reason) => ({
    ok: false, id, name: lvl?.name || `Level ${id}`, cols, rows,
    ms: +(performance.now() - t0).toFixed(2), reason
  });

  if (cols < 2 || rows < 2 || cols > 10 || rows > 10) return fail(`Bad size ${cols}x${rows}`);

  const occ = new Set();
  const obstacles = normalizeObstacles(lvl.obstacles);
  for (let i = 0; i < obstacles.length; i++) {
    const o = obstacles[i];
    if (!Number.isInteger(o.x) || !Number.isInteger(o.y) || o.x < 0 || o.x >= cols || o.y < 0 || o.y >= rows) {
      return fail(`Obstacle #${i + 1} out of bounds`);
    }
    const key = `${o.x},${o.y}`;
    if (occ.has(key)) return fail(`Duplicate obstacle [${o.x},${o.y}]`);
    occ.add(key);
  }

  const pieces = [];
  let area = obstacles.length;
  let pid = 0;

  for (const fc of lvl.fixedCats || []) {
    const sk = resolveShapeKey(fc.shape);
    if (!SHAPES[sk]) return fail(`Bad fixed shape ${fc.shape}`);
    const rot = (((fc.rot || 0) % 4) + 4) % 4;
    const cells = rotateCellsCW(SHAPES[sk], rot);
    for (const [dx, dy] of cells) {
      const gx = fc.x + dx;
      const gy = fc.y + dy;
      if (gx < 0 || gx >= cols || gy < 0 || gy >= rows) return fail(`Fixed ${sk} out of bounds`);
      const key = `${gx},${gy}`;
      if (occ.has(key)) return fail(`Fixed ${sk} overlap [${gx},${gy}]`);
      occ.add(key);
    }
    area += cells.length;
    pieces.push({ id: pid++, baseCells: SHAPES[sk], fixed: true, placed: true, gridX: fc.x, gridY: fc.y, rotation: rot });
  }

  for (const mc of lvl.cats || []) {
    const sk = resolveShapeKey(mc.shape);
    if (!SHAPES[sk]) return fail(`Bad cat shape ${mc.shape}`);
    area += SHAPES[sk].length;
    pieces.push({ id: pid++, baseCells: SHAPES[sk], fixed: false, placed: false, gridX: 0, gridY: 0, rotation: (((mc.rot || 0) % 4) + 4) % 4 });
  }

  if (area !== cols * rows) return fail(`Area ${area} vs ${cols * rows}`);

  const sol = solveBoard(cols, rows, obstacles, pieces, false);
  const ms = +(performance.now() - t0).toFixed(2);
  if (!sol) return { ok: false, id, name: lvl.name, cols, rows, ms, reason: 'UNSOLVABLE' };
  return { ok: true, id, name: lvl.name, cols, rows, ms, reason: 'OK' };
}

// =============================================================================
// 3. SPRING HELPER & 3D CAT PIECE ENTITY
// =============================================================================
class Spring {
  constructor(val, k = 220, d = 18) {
    this.x = val;
    this.v = 0;
    this.target = val;
    this.k = k;
    this.d = d;
  }
  step(dt) {
    const f = (this.target - this.x) * this.k - this.v * this.d;
    this.v += f * dt;
    this.x += this.v * dt;
    return this.x;
  }
  impulse(dv) { this.v += dv; }
  snap(val) { this.x = val; this.target = val; this.v = 0; }
}

class CatEntity {
  constructor(def, id) {
    this.id = id;
    this.breed = def.breed || 'strawberry';
    this.shapeKey = resolveShapeKey(def.shape);
    this.baseCells = SHAPES[this.shapeKey].map(([x, y]) => [x, y]);
    this.fixed = !!def.fixed;
    this.placed = !!def.fixed;
    this.rotation = (((def.rot || 0) % 4) + 4) % 4;
    this.gridX = this.fixed ? (def.x || 0) : 0;
    this.gridY = this.fixed ? (def.y || 0) : 0;

    this.prevPlaced = this.placed;
    this.prevGridX = this.gridX;
    this.prevGridY = this.gridY;
    this.prevRotation = this.rotation;

    this.homeX = 0;
    this.homeZ = 0;
    this.homeScale = 0.85;

    this.posX = new Spring(0, 260, 22);
    this.posZ = new Spring(0, 260, 22);
    this.liftY = new Spring(0, 240, 18);
    // 90° CW on XZ (+X right, +Z down) equals -PI/2 around +Y in Three.js
    this.rotY = new Spring(-this.rotation * (Math.PI / 2), 280, 20);
    this.scale = new Spring(1, 220, 16);
    this.squishY = new Spring(1, 280, 14);
    this.tiltX = new Spring(0, 180, 14);
    this.tiltZ = new Spring(0, 180, 14);

    this.meshObj = createCat3D(this.breed, this.shapeKey, { fixed: this.fixed });
    this.meshObj.root.traverse((o) => {
      if (o.isMesh) o.userData.pieceId = id;
    });

    this.isDragging = false;
    this.blinkTimer = 1.5 + Math.random() * 3.5;
    this.blinkElapsed = 0;
    this.wakeTimer = 0;
    this.phase = Math.random() * Math.PI * 2;
  }

  getCells(rot = this.rotation) {
    return rotateCellsCW(this.baseCells, rot);
  }

  getBounds(rot = this.rotation) {
    return getCellBounds(this.getCells(rot));
  }

  squish(dv = -3.4) {
    this.squishY.impulse(dv);
  }
}

// =============================================================================
// 4. DOM REFERENCES & AUDIO BRIDGE
// =============================================================================
const $ = (id) => document.getElementById(id);

const ui = {
  sceneCanvas: $('sceneCanvas'),
  titleScreen: $('titleScreen'),
  playBtn: $('playBtn'),
  playBtnLabel: $('playBtnLabel'),
  titleMapBtn: $('titleMapBtn'),
  titleDexBtn: $('titleDexBtn'),
  titleSettingsBtn: $('titleSettingsBtn'),
  gameHud: $('gameHud'),
  homeBtn: $('homeBtn'),
  prevLvBtn: $('prevLvBtn'),
  openMapBtn: $('openMapBtn'),
  hudLvText: $('hudLvText'),
  hudLvName: $('hudLvName'),
  nextLvBtn: $('nextLvBtn'),
  hudStarsText: $('hudStarsText'),
  camToggleBtn: $('camToggleBtn'),
  camLabel: $('camLabel'),
  hintBtn: $('hintBtn'),
  hintRingFill: $('hintRingFill'),
  hintLabel: $('hintLabel'),
  resetBtn: $('resetBtn'),
  audioBtn: $('audioBtn'),
  audioOnSvg: $('audioOnSvg'),
  audioOffSvg: $('audioOffSvg'),
  toast: $('toast'),
  rotateFloatBtn: $('rotateFloatBtn'),
  footerTip: $('footerTip'),
  worldMapModal: $('worldMapModal'),
  mapStarSummary: $('mapStarSummary'),
  closeMapBtn: $('closeMapBtn'),
  chapterTabs: $('chapterTabs'),
  chapterGridWrap: $('chapterGridWrap'),
  catDexModal: $('catDexModal'),
  closeDexBtn: $('closeDexBtn'),
  dexCanvas: $('dexCanvas'),
  dexBoopBtn: $('dexBoopBtn'),
  dexBadge: $('dexBadge'),
  dexMaterial: $('dexMaterial'),
  dexName: $('dexName'),
  dexBio: $('dexBio'),
  dexList: $('dexList'),
  settingsModal: $('settingsModal'),
  closeSettingsBtn: $('closeSettingsBtn'),
  toggleSfx: $('toggleSfx'),
  toggleMusic: $('toggleMusic'),
  toggleTopDown: $('toggleTopDown'),
  resetProgressBtn: $('resetProgressBtn'),
  solutionConfirmModal: $('solutionConfirmModal'),
  cancelSolBtn: $('cancelSolBtn'),
  cancelSolBtn2: $('cancelSolBtn2'),
  confirmSolBtn: $('confirmSolBtn'),
  winBanner: $('winBanner'),
  winTitle: $('winTitle'),
  winStars: $('winStars'),
  winSub: $('winSub'),
  winReplayBtn: $('winReplayBtn'),
  winNextBtn: $('winNextBtn'),
  devPanel: $('devPanel'),
  devStat: $('devStat'),
  devFoldBtn: $('devFoldBtn'),
  devBody: $('devBody'),
  devRunBtn: $('devRunBtn'),
  devCopyBtn: $('devCopyBtn'),
  devJsonBox: $('devJsonBox'),
  devTable: $('devTable')
};

const saveData = loadSave();
const sound = new SoundEngine();

function syncAudioState() {
  const anyOn = saveData.settings.sfx || saveData.settings.music;
  sound.setMuted(!anyOn);
  sound.setMusicEnabled(saveData.settings.music);
  if (sound.sfxGain && sound.ctx) {
    sound.sfxGain.gain.setTargetAtTime(saveData.settings.sfx ? 0.85 : 0, sound.ctx.currentTime, 0.04);
  }
  ui.audioOnSvg.classList.toggle('hidden', !anyOn);
  ui.audioOffSvg.classList.toggle('hidden', anyOn);
  ui.toggleSfx.checked = saveData.settings.sfx;
  ui.toggleMusic.checked = saveData.settings.music;
}

function playSfx(method) {
  if (!saveData.settings.sfx) return;
  sound.ensureContext();
  if (typeof sound[method] === 'function') sound[method]();
}

function unlockAudioOnGesture() {
  if (saveData.settings.sfx || saveData.settings.music) {
    sound.ensureContext();
    syncAudioState();
    if (saveData.settings.music) sound.startMusic();
  }
}

// =============================================================================
// 5. MAIN THREE.JS SCENE & GAME STATE
// =============================================================================
const renderer = new THREE.WebGLRenderer({
  canvas: ui
