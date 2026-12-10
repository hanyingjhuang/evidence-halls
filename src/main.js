/* 證據之廳 — game source. Bundled into ../game.js by build.sh (esbuild, IIFE, offline). */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { parse as parseFont } from 'opentype.js';
import { HALLS, PLANNED, QUESTS } from './quests/index.js';
window.__hallsBooted = true;

const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const rand = (a, b) => a + Math.random() * (b - a);
const esc = v => String(v).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));
const angleDamp = (a, b, k, dt) => a + wrapAngle(b - a) * (1 - Math.exp(-k * dt));
const wait = ms => new Promise(r => setTimeout(r, ms));
const IS_TOUCH = matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window && navigator.maxTouchPoints > 0);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const TEST = /[?&]test\b/.test(location.search);
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const FONT = '"MLSB Sans","PingFang TC","Microsoft JhengHei","Heiti TC",sans-serif';
const SERIF = '"MLSB Serif","Songti TC","PMingLiU",serif';
const MONO = 'ui-monospace,"SF Mono",Menlo,Consolas,monospace';

/* ════════════════════════════════════════════════════════════════════════
   2. SAVE STATE  (per-browser; every access wrapped so a blocked store never breaks play)
   ════════════════════════════════════════════════════════════════════════ */
const SAVE_KEY = 'evidence_halls_v1';
const DEFAULT_SETTINGS = { sound: true, music: true, voice: true, volume: 0.45, voiceName: '', quality: 'auto' };
function freshSave(settings) {
  return { v: 1, started: false, name: '偵探', look: { hair: 0, coat: 0 }, xp: 0,
    quests: {}, closed: [], awarded: {},
    settings: { ...DEFAULT_SETTINGS, ...(settings || {}) }, introSeen: false };
}
let S = freshSave();
function loadSave() {
  try {
    const x = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (x && x.v === 1) S = { ...freshSave(), ...x, settings: { ...DEFAULT_SETTINGS, ...(x.settings || {}) } };
  } catch (e) { /* storage unavailable */ }
}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } }
const Sound = (() => {
  let ctx = null, master, sfxBus, musicBus, ambBus, noiseBuf, delay, fb, rainGain = null, rainSrc = null;
  let mood = null, chordT = 0, arpT = 1, chordIdx = 0, current = [];
  const MOODS = {
    hub: { root: 146.83, chords: [[0, 3, 7, 10, 14], [-4, 0, 3, 7, 10], [-7, -4, 0, 3, 7], [-5, 0, 2, 5, 10]], wave: 'sawtooth', cutoff: 760 },
    0: { root: 110.0, chords: [[0, 3, 7, 10, 14], [-4, 0, 3, 7, 12], [-7, -4, 0, 3, 7], [-5, 0, 2, 5, 10]], wave: 'sawtooth', cutoff: 640, rain: true },
    1: { root: 130.81, chords: [[0, 4, 7, 11, 14], [-3, 0, 4, 7, 11], [-7, -3, 0, 4, 7], [-5, -1, 2, 4, 9]], wave: 'triangle', cutoff: 1500 },
    2: { root: 164.81, chords: [[0, 4, 7, 11, 14], [-3, 0, 4, 8, 11], [-7, -3, 0, 4, 7], [-5, 0, 2, 7, 11]], wave: 'triangle', cutoff: 1700 },
  };
  function ensure() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return true; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    try {
      ctx = new AC();
      master = ctx.createGain(); master.connect(ctx.destination);
      sfxBus = ctx.createGain(); sfxBus.connect(master);
      musicBus = ctx.createGain(); musicBus.connect(master);
      ambBus = ctx.createGain(); ambBus.connect(master);
      delay = ctx.createDelay(1.5); delay.delayTime.value = 0.38;
      fb = ctx.createGain(); fb.gain.value = 0.34;
      const dl = ctx.createBiquadFilter(); dl.type = 'lowpass'; dl.frequency.value = 2400;
      delay.connect(dl); dl.connect(fb); fb.connect(delay); dl.connect(musicBus);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      apply();
      return true;
    } catch (e) { ctx = null; return false; }
  }
  function apply() {
    if (!ctx) return;
    const t = ctx.currentTime, st = S.settings;
    master.gain.setTargetAtTime(st.volume, t, 0.05);
    sfxBus.gain.setTargetAtTime(st.sound ? 1 : 0, t, 0.05);
    musicBus.gain.setTargetAtTime(st.music ? 0.85 : 0, t, 0.3);
    ambBus.gain.setTargetAtTime(st.music ? 1 : 0, t, 0.3);
  }
  function tone(hz, t, dur, type = 'sine', vol = 0.18, dest = sfxBus) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(hz, t);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.05);
  }
  function noise(t, dur, f1, f2, vol, dest = sfxBus, rate = 1) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.playbackRate.value = rate;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(f1, t); f.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f); f.connect(g); g.connect(dest); s.start(t, Math.random()); s.stop(t + dur + 0.05);
  }
  const SEQ = { click: [[510, .12]], open: [[420, .14], [620, .18]], good: [[523, .16], [659, .16], [784, .26]], bad: [[285, .16], [245, .22]],
    win: [[392, .22], [494, .22], [587, .22], [784, .5]], pickup: [[880, .1], [1320, .22]], level: [[523, .12], [659, .12], [784, .12], [1047, .45]], clue: [[740, .12], [988, .14], [1480, .26]] };
  function sfx(kind) {
    if (!S.settings.sound || !ensure()) return;
    const now = ctx.currentTime;
    if (kind === 'step') { noise(now, 0.07, 900, 300, 0.05, sfxBus, rand(.8, 1.2)); return; }
    if (kind === 'door') { noise(now, 0.7, 2400, 200, 0.12); tone(110, now, 0.6, 'sine', 0.08); return; }
    if (kind === 'type') { tone(rand(1700, 1900), now, 0.03, 'square', 0.006); return; }
    (SEQ[kind] || SEQ.click).forEach(([hz, d], i) => tone(hz, now + i * 0.095, d, kind === 'bad' ? 'triangle' : 'sine', 0.17));
  }
  function setMood(m) {
    if (!ensure()) { mood = MOODS[m]; return; }
    mood = MOODS[m] || MOODS.hub; chordT = 0.3; arpT = 2;
    if (mood.rain && !rainSrc) {
      rainSrc = ctx.createBufferSource(); rainSrc.buffer = noiseBuf; rainSrc.loop = true;
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 500;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      rainGain = ctx.createGain(); rainGain.gain.value = 0.0001;
      rainSrc.connect(hp); hp.connect(lp); lp.connect(rainGain); rainGain.connect(ambBus); rainSrc.start();
      rainGain.gain.setTargetAtTime(0.055, ctx.currentTime, 1.2);
    } else if (!mood.rain && rainSrc) {
      const s = rainSrc, g = rainGain; rainSrc = null; rainGain = null;
      g.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4); setTimeout(() => { try { s.stop(); } catch (e) {} }, 2000);
    }
  }
  function thunder() {
    if (!ctx || !S.settings.music) return;
    const t = ctx.currentTime + 0.25; noise(t, 3.2, 220, 40, 0.32, ambBus, 0.5);
  }
  function chord() {
    const c = mood.chords[chordIdx++ % mood.chords.length], t = ctx.currentTime, dur = 8.2;
    current = c;
    const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = mood.cutoff; f.Q.value = 0.6;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1, t + 2.2); g.gain.setValueAtTime(1, t + dur - 2.6); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    f.connect(g); g.connect(musicBus);
    c.forEach(semi => {
      const hz = mood.root * Math.pow(2, semi / 12);
      [-6, 6].forEach(det => {
        const o = ctx.createOscillator(), og = ctx.createGain(); o.type = mood.wave; o.frequency.value = hz; o.detune.value = det;
        og.gain.value = mood.wave === 'sawtooth' ? 0.011 : 0.02; o.connect(og); og.connect(f); o.start(t); o.stop(t + dur + 0.1);
      });
    });
  }
  function pluck() {
    if (!current.length) return;
    const semi = current[Math.floor(Math.random() * current.length)] + (Math.random() < 0.5 ? 12 : 24);
    const hz = mood.root * Math.pow(2, semi / 12), t = ctx.currentTime;
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.05, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    o.connect(g); g.connect(musicBus); g.connect(delay); o.start(t); o.stop(t + 1.5);
  }
  function tick(dt) {
    if (!ctx || !mood || ctx.state !== 'running') return;
    chordT -= dt; arpT -= dt;
    if (chordT <= 0) { chord(); chordT = 7.4; }
    if (arpT <= 0) { pluck(); arpT = rand(0.55, 1.5); }
  }
  return { ensure, apply, sfx, setMood, tick, thunder };
})();

/* ════════════════════════════════════════════════════════════════════════
   4. VOICE NARRATION (browser speech, zh-TW) — same behavior as the web edition
   ════════════════════════════════════════════════════════════════════════ */
/* Every character has its own voice: a named macOS Taiwan-Mandarin voice where the device has it,
   otherwise a spread over the device's Chinese voices — always with its own pitch and pace. */
const VOICE_CAST = {
  guide: ['Meijia', 1.1, 1.0, 'f'], chief: ['Grandpa', 0.95, 0.92, 'm'], lina: ['Flo', 1.08, 1.0, 'f'], noah: ['Reed', 1.0, 1.0, 'm'],
  mira: ['Shelley', 1.15, 1.04, 'f'], tech1: ['Sandy', 1.0, 0.98, 'f'], collector: ['Rocko', 1.02, 1.05, 'm'],
  an: ['Eddy', 1.12, 1.05, 'm'], family: ['Grandma', 1.0, 0.95, 'f'], doctor2: ['Reed', 0.86, 0.94, 'm'], tech2: ['Shelley', 0.96, 1.0, 'f'],
  doctor3: ['Flo', 0.92, 0.95, 'f'], tech3: ['Rocko', 0.88, 0.98, 'm'], intern: ['Sandy', 1.22, 1.08, 'f'], examine: ['Tingting', 1.0, 0.98, 'n'],
};
const Voice = (() => {
  const ok = 'speechSynthesis' in window, ORDER = Object.keys(VOICE_CAST);
  const list = () => ok ? speechSynthesis.getVoices().filter(v => /^zh/i.test(v.lang)) : [];
  const FEM = /female|woman|Meijia|Flo|Sandy|Shelley|Grandma|Yating|Hanhan|HsiaoChen|HsiaoYu|Xiaoxiao|Tingting|曉|美|雅|婷/i, MAL = /\bmale\b|\bman\b|Zhiwei|Eddy|Reed|Rocko|Grandpa|YunJhe|Yunxi|志|雲/i;
  function pick(key) {
    const [name, pitch, rate, sex] = VOICE_CAST[key] || VOICE_CAST.guide, all = ok ? speechSynthesis.getVoices() : [];
    if (key === 'guide' && S.settings.voiceName) { const v = all.find(x => x.name === S.settings.voiceName); if (v) return { v, pitch, rate }; }
    const zh = all.filter(v => /^zh/i.test(v.lang) && !/HK|yue/i.test(v.lang)), tw = zh.filter(v => /TW|Hant/i.test(v.lang));
    let v = tw.find(x => x.name.startsWith(name)) || zh.find(x => x.name.startsWith(name));
    if (!v) {
      const pool = tw.length ? tw : zh, fem = pool.filter(x => FEM.test(x.name)), mal = pool.filter(x => MAL.test(x.name) && !fem.includes(x));
      const set = sex === 'm' && mal.length ? mal : sex === 'f' && fem.length ? fem : pool;
      if (set.length) v = set[ORDER.indexOf(key) % set.length];
    }
    return { v: v || null, pitch, rate };
  }
  function speak(text, key = 'guide') {
    if (!ok || !S.settings.voice) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(String(text).replace(/[「」]/g, '')), p = pick(key);
      u.lang = p.v ? p.v.lang : 'zh-TW'; if (p.v) u.voice = p.v; u.pitch = p.pitch; u.rate = p.rate;
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }
  const stop = () => { if (ok) try { speechSynthesis.cancel(); } catch (e) {} };
  return { ok, list, speak, stop, pick };
})();

/* ════════════════════════════════════════════════════════════════════════
   5. RENDERER, SCENE, POST-PROCESSING, QUALITY
   ════════════════════════════════════════════════════════════════════════ */
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  const f = $('#fatal'); f.hidden = false; $('#loading').classList.add('done');
  f.innerHTML = '<div><h1>這台裝置無法顯示 3D 畫面</h1><p>瀏覽器沒有啟用 WebGL。請改用最新版 Chrome、Edge 或 Safari，或開啟硬體加速後重新整理。</p></div>';
  throw e;
}
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
$('#stage').appendChild(renderer.domElement);
renderer.domElement.setAttribute('tabindex', '-1');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a1e20);
const camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 140);
camera.position.set(0, 8, 12);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.32;

const QUALITY = {
  high: { pr: 2, bloom: true, ao: true, shadow: 2048, msaa: 4, lights: 1 },
  medium: { pr: 1.5, bloom: true, ao: true, shadow: 1536, msaa: 4, lights: 1 },
  low: { pr: 1, bloom: false, ao: false, shadow: 0, msaa: 0, lights: 0.5 },
};
let Q = QUALITY.medium, qName = 'medium';
let composer = null, bloomPass = null, gradePass = null;
/* Final grade: soft vignette, a touch of warmth and fine film grain — the storybook finish. */
const GRADE = {
  uniforms: { tDiffuse: { value: null }, uTime: { value: 0 }, uVig: { value: 0.34 }, uGrain: { value: 0.022 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uTime, uVig, uGrain; varying vec2 vUv;
    float rnd(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec4 c = texture2D(tDiffuse, vUv); vec2 d = (vUv - 0.5) * vec2(1.0, 0.82);
      float v = smoothstep(0.78, 0.18, length(d)); c.rgb *= mix(1.0 - uVig, 1.0, v);
      float l = dot(c.rgb, vec3(0.299, 0.587, 0.114)); c.rgb = mix(c.rgb, c.rgb * vec3(1.03, 1.0, 0.96), 0.6 * (1.0 - l));
      c.rgb += (rnd(vUv * vec2(1931.0, 1373.0) + uTime) - 0.5) * uGrain; gl_FragColor = c; }`,
};
function pickAutoQuality() { return IS_TOUCH ? 'low' : (devicePixelRatio >= 2 ? 'medium' : 'high'); }
function applyQuality(name) {
  const resolved = name === 'auto' ? (applyQuality.auto || (applyQuality.auto = pickAutoQuality())) : name;
  const prevShadow = Q.shadow > 0;
  qName = resolved; Q = QUALITY[resolved];
  renderer.setPixelRatio(Math.min(devicePixelRatio, Q.pr));
  renderer.setSize(innerWidth, innerHeight);
  if (prevShadow !== Q.shadow > 0) {
    renderer.shadowMap.enabled = Q.shadow > 0;
    scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => m.needsUpdate = true); });
  }
  if (G.level) G.level.applyShadowQuality();
  if (composer) { composer.renderTarget1.dispose(); composer.renderTarget2.dispose(); composer = null; gradePass = null; }
  if (Q.bloom) {
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: Q.msaa });
    composer = new EffectComposer(renderer, rt);
    composer.setPixelRatio(Math.min(devicePixelRatio, Q.pr));
    composer.setSize(innerWidth, innerHeight);
    composer.addPass(new RenderPass(scene, camera));
    if (Q.ao) {
      const ao = new GTAOPass(scene, camera, innerWidth, innerHeight); ao.output = GTAOPass.OUTPUT.Default; ao.blendIntensity = 0.9;
      ao.updateGtaoMaterial({ radius: 0.5, distanceExponent: 1.6, thickness: 1.2, scale: 1.0, samples: 12 });
      ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 12 }); composer.addPass(ao);
    }
    bloomPass = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 0.42, 0.55, 0.9);
    composer.addPass(bloomPass);
    composer.addPass(new OutputPass());
    gradePass = new ShaderPass(GRADE); composer.addPass(gradePass);
  }
}
function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  if (composer) composer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', onResize);

/* ════════════════════════════════════════════════════════════════════════
   6. TEXTURES, MATERIALS, GEOMETRY HELPERS
   ════════════════════════════════════════════════════════════════════════ */
const MAXANISO = Math.min(8, renderer.capabilities.getMaxAnisotropy());
const SHARED = new Set();       // geometries/materials never disposed between levels
let BUILD = null;               // level currently being built (collects disposables)
const own = o => { if (BUILD) BUILD.own.push(o); return o; };

function makeCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function texFrom(c, { repeat, srgb = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = MAXANISO;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}
function canvasTex(w, h, draw, opts) {
  const c = makeCanvas(w, h), rec = [], prev = TEXTREC; TEXTREC = rec;
  try { draw(recCtx(c.getContext('2d')), w, h); } finally { TEXTREC = prev; }
  const t = own(texFrom(c, opts)); t.userData.texts = rec; return t;
}
function rr(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function speckle(g, w, h, n, colors, rmin = 0.5, rmax = 1.6) {
  for (let i = 0; i < n; i++) {
    g.fillStyle = colors[i % colors.length]; g.globalAlpha = rand(0.04, 0.16);
    g.beginPath(); g.arc(Math.random() * w, Math.random() * h, rand(rmin, rmax), 0, 7); g.fill();
  }
  g.globalAlpha = 1;
}
function fitText(g, text, x, y, maxW, size, weight = 700, family = FONT) {
  let s = size; do { g.font = `${weight} ${s}px ${family}`; s -= 2; } while (g.measureText(text).width > maxW && s > 10);
  g.fillText(text, x, y);
}
function hex(c) { return '#' + new THREE.Color(c).getHexString(); }
function shade(c, f) { const k = new THREE.Color(c); k.multiplyScalar(f); return '#' + k.getHexString(); }

const std = (color, o = {}) => { const m = new THREE.MeshStandardMaterial({ color, roughness: 0.6, metalness: 0, ...o }); SHARED.add(m); return m; };
const basic = (o) => { const m = new THREE.MeshBasicMaterial(o); SHARED.add(m); return m; };
const M = {
  woodDark: std(0x3a2417, { roughness: 0.52 }), woodMid: std(0x6a4128, { roughness: 0.5 }), woodLight: std(0xa97b4f, { roughness: 0.55 }),
  walnut: std(0x4b2c1b, { roughness: 0.42 }),
  brass: std(0xc9a35c, { metalness: 0.9, roughness: 0.3 }), gold: std(0xe7c26a, { metalness: 1, roughness: 0.22 }),
  steel: std(0xaeb8ba, { metalness: 0.85, roughness: 0.32 }), chrome: std(0xe2e8ea, { metalness: 1, roughness: 0.15 }),
  epoxy: std(0x1b2325, { roughness: 0.3 }), whiteTop: std(0xe7ebe7, { roughness: 0.38 }),
  cabTeal: std(0x1d4746, { roughness: 0.55 }), cabWhite: std(0xdfe4df, { roughness: 0.5 }), cabRose: std(0xe9dcd3, { roughness: 0.5 }),
  cabMint: std(0xcfe2da, { roughness: 0.5 }),
  plasticW: std(0xeef0ec, { roughness: 0.42 }), plasticG: std(0x98a4a4, { roughness: 0.5 }), plasticD: std(0x272e30, { roughness: 0.45 }),
  plasticBlue: std(0x3d7fb0, { roughness: 0.45 }), plasticRed: std(0xc0473b, { roughness: 0.45 }), plasticYel: std(0xe6c24a, { roughness: 0.45 }),
  plasticPurple: std(0x7c5bb5, { roughness: 0.45 }), plasticGreen: std(0x3f9a6a, { roughness: 0.45 }),
  leather: std(0x5b2d1e, { roughness: 0.42 }), leatherG: std(0x2b4a3d, { roughness: 0.48 }), fabric: std(0x355350, { roughness: 0.92 }),
  fabricRose: std(0x9a5f5c, { roughness: 0.92 }), fabricMint: std(0x5d8f80, { roughness: 0.92 }),
  paper: std(0xf2ead6, { roughness: 0.92 }), cork: std(0xb7895a, { roughness: 0.96 }), red: std(0xb63a2c, { roughness: 0.6 }),
  rubber: std(0x15191a, { roughness: 0.85 }), screenOff: std(0x0a1214, { roughness: 0.22, metalness: 0.3 }),
  leaf: std(0x2e6a45, { roughness: 0.72 }), leaf2: std(0x418f58, { roughness: 0.7 }), pot: std(0x8b5a3a, { roughness: 0.8 }), soil: std(0x2a1c12, { roughness: 1 }),
  glass: std(0xcfe6ee, { roughness: 0.06, metalness: 0.1, transparent: true, opacity: 0.22, depthWrite: false }),
  glassBlue: std(0x6fb6d6, { roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.38, depthWrite: false }),
  glassGreen: std(0x2f8a5a, { roughness: 0.15, emissive: 0x2f8a5a, emissiveIntensity: 0.35, transparent: true, opacity: 0.85 }),
  agar: std(0xc59a52, { roughness: 0.35, transparent: true, opacity: 0.92 }),
  agarRed: std(0x9c2c2c, { roughness: 0.35 }),
  bulb: std(0xfff2d0, { emissive: 0xffd28a, emissiveIntensity: 3.2 }),
  shade: std(0xf5e6c8, { emissive: 0xffc77a, emissiveIntensity: 1.25, side: THREE.DoubleSide }),
  ledGreen: std(0x0a2a1e, { emissive: 0x5cff9d, emissiveIntensity: 2.4 }), ledRed: std(0x2a0a0a, { emissive: 0xff5a4a, emissiveIntensity: 3 }),
  ledAmber: std(0x2a1c0a, { emissive: 0xffb347, emissiveIntensity: 3 }),
  black: std(0x0b0d0e, { roughness: 0.7 }), white: std(0xf4f4ef, { roughness: 0.6 }),
  bloodRed: std(0xa31f2a, { roughness: 0.35, emissive: 0x4a0a10, emissiveIntensity: 0.4 }),
  urine: std(0xe7c650, { roughness: 0.1, transparent: true, opacity: 0.75 }),
};
const BOXC = new Map(), CYLC = new Map(), SPHC = new Map();
function boxGeo(w, h, d) { const k = `${w.toFixed(3)}|${h.toFixed(3)}|${d.toFixed(3)}`; let g = BOXC.get(k); if (!g) { g = new THREE.BoxGeometry(w, h, d); BOXC.set(k, g); SHARED.add(g); } return g; }
function cylGeo(rt, rb, h, seg = 20, open = false) { const k = `${rt}|${rb}|${h}|${seg}|${open}`; let g = CYLC.get(k); if (!g) { g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open); CYLC.set(k, g); SHARED.add(g); } return g; }
function sphGeo(r, seg = 20) { const k = `${r}|${seg}`; let g = SPHC.get(k); if (!g) { g = new THREE.SphereGeometry(r, seg, Math.max(8, seg * 0.7 | 0)); SPHC.set(k, g); SHARED.add(g); } return g; }
function mesh(geo, mat, x = 0, y = 0, z = 0, parent, o = {}) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  if (o.rx || o.ry || o.rz) m.rotation.set(o.rx || 0, o.ry || 0, o.rz || 0);
  if (o.sx || o.sy || o.sz) m.scale.set(o.sx || 1, o.sy || 1, o.sz || 1);
  m.castShadow = o.cast !== undefined ? o.cast : true;
  m.receiveShadow = o.recv !== undefined ? o.recv : true;
  if (o.keep) m.userData.keep = true;
  if (parent) parent.add(m);
  return m;
}
const B = (w, h, d, mat, x, y, z, p, o) => mesh(boxGeo(w, h, d), mat, x, y, z, p, o);
const CY = (rt, rb, h, mat, x, y, z, p, o, seg = 20) => mesh(cylGeo(rt, rb, h, seg), mat, x, y, z, p, o);
const SP = (r, mat, x, y, z, p, o, seg = 18) => mesh(sphGeo(r, seg), mat, x, y, z, p, o);

/* Unlit plane carrying a canvas: screens, signs, labels. lit=true makes it paper (reacts to light). */
function canvasPlane(w, h, pw, ph, draw, { lit = false, glow = 1, transparent = false, side = THREE.FrontSide, mat } = {}) {
  const tex = canvasTex(pw, ph, draw);
  const m = mat || own(lit
    ? new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, transparent, side })
    : new THREE.MeshBasicMaterial({ map: tex, transparent, side, color: new THREE.Color(glow, glow, glow) }));
  const pl = new THREE.Mesh(own(new THREE.PlaneGeometry(w, h)), m);
  pl.castShadow = false; pl.receiveShadow = lit;
  pl.userData.tex = tex;
  addVectorText(pl, tex.userData.texts, pw, ph, w, h, { lit });
  return pl;
}

/* Soft round dot used by particles and glows. */
const DOT_TEX = (() => { const t = texFrom((() => { const c = makeCanvas(64, 64), g = c.getContext('2d'); const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c; })()); return t; })();
const BEAM_TEX = (() => { const c = makeCanvas(8, 128), g = c.getContext('2d'); const gr = g.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,.9)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 128); return texFrom(c); })();

/* Merge static meshes that share a material — cuts draw calls by roughly 10x. */
function mergeStatic(root) {
  root.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const buckets = new Map(), remove = [];
  root.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || o.userData.keep || Array.isArray(o.material)) return;
    const key = o.material.uuid + '|' + (o.castShadow ? 1 : 0) + (o.receiveShadow ? 1 : 0);
    let b = buckets.get(key);
    if (!b) { b = { mat: o.material, geos: [], cast: o.castShadow, recv: o.receiveShadow }; buckets.set(key, b); }
    let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    if (!g.attributes.normal) g.computeVertexNormals();
    g.morphAttributes = {};
    g.clearGroups();
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    b.geos.push(g); remove.push(o);
  });
  remove.forEach(o => { o.parent.remove(o); if (!SHARED.has(o.geometry)) o.geometry.dispose(); });
  for (const b of buckets.values()) {
    const merged = b.geos.length === 1 ? b.geos[0] : mergeGeometries(b.geos, false);
    if (!merged) continue;
    if (merged !== b.geos[0]) b.geos.forEach(g => g.dispose());
    const m = new THREE.Mesh(merged, b.mat); m.castShadow = b.cast; m.receiveShadow = b.recv; m.matrixAutoUpdate = false;
    root.add(m);
  }
}

/* ════════════════════════════════════════════════════════════════════════
   6b. VECTOR TEXT — every word drawn in the 3D world is built from the glyph
       outlines of the embedded fonts, so it stays sharp at any distance.
       Canvas artwork keeps its pictures; its fillText calls are recorded and
       re-created as geometry on top of the surface.
   ════════════════════════════════════════════════════════════════════════ */
const VFONT = {};
const FONT_FILES = [['sans4', 'MLSB Sans', '400'], ['sans7', 'MLSB Sans', '700'], ['sans9', 'MLSB Sans', '900'], ['serif9', 'MLSB Serif', '900']];
function b64ToBuf(b64) { const bin = atob(b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; }
async function initFonts() {
  const data = window.MLSB_FONTS || {}, loads = [];
  for (const [key, family, weight] of FONT_FILES) {
    if (!data[key]) continue;
    const buf = b64ToBuf(data[key]);
    try { VFONT[key] = parseFont(buf.slice(0)); } catch (e) { console.warn('font parse failed: ' + key); }
    try { const ff = new FontFace(family, buf, { weight, style: 'normal' }); document.fonts.add(ff); loads.push(ff.load()); } catch (e) { /* page keeps its fallback fonts */ }
  }
  try { delete window.MLSB_FONTS; } catch (e) { window.MLSB_FONTS = null; }
  await Promise.all(loads).catch(() => {});
}
let TEXTREC = null;
const EMOJI = /\p{Extended_Pictographic}/u;
function fontFor(css) {
  const size = parseFloat((css.match(/([\d.]+)px/) || [0, 16])[1]);
  const wm = css.match(/^\s*(?:(?:italic|normal|oblique)\s+)?(\d{3}|bold)\b/), weight = wm ? (wm[1] === 'bold' ? 700 : +wm[1]) : 400;
  const key = /Serif/i.test(css) ? 'serif9' : /mono|Menlo|Consolas/i.test(css) ? 'sans7' : weight >= 800 ? 'sans9' : weight >= 600 ? 'sans7' : 'sans4';
  const font = VFONT[key] || VFONT.sans7 || VFONT.sans4 || null;
  return { font, key: VFONT[key] ? key : 'fallback', size };
}
function covered(font, s) { for (const ch of s) { if (/\s/.test(ch)) continue; if (!font.charToGlyphIndex(ch)) return false; } return true; }
function recCtx(ctx) {
  return new Proxy(ctx, {
    get(t, p) { if (p === 'fillText') return (s, x, y) => recordText(t, s, x, y); const v = t[p]; return typeof v === 'function' ? v.bind(t) : v; },
    set(t, p, v) { t[p] = v; return true; },
  });
}
const STANDIN = { '✦': '◆', '☣': '⚠' };
function recordText(t, s, x, y) {
  s = String(s); const f = fontFor(t.font);
  if (f.font) s = s.replace(/[✦☣]/g, ch => f.font.charToGlyphIndex(ch) ? ch : STANDIN[ch]);
  if (!TEXTREC || !f.font || EMOJI.test(s) || !covered(f.font, s)) { if (TEST && TEXTREC) (window.__raster = window.__raster || new Set()).add(s); t.fillText(s, x, y); return; }
  const m = t.getTransform();
  TEXTREC.push({ s, x, y, f, fill: t.fillStyle, align: t.textAlign, base: t.textBaseline, alpha: t.globalAlpha, m: [m.a, m.b, m.c, m.d, m.e, m.f] });
}
const GLYPHS = new Map();
function glyphGeo(key, font, glyph) {
  const id = key + ':' + glyph.index; if (GLYPHS.has(id)) return GLYPHS.get(id);
  let geo = null; const cmds = glyph.getPath(0, 0, 100).commands;
  if (cmds.length) {
    const sp = new THREE.ShapePath(); sp.userData = { style: { fillRule: 'nonzero' } };
    for (const c of cmds) {
      if (c.type === 'M') sp.moveTo(c.x, -c.y); else if (c.type === 'L') sp.lineTo(c.x, -c.y);
      else if (c.type === 'Q') sp.quadraticCurveTo(c.x1, -c.y1, c.x, -c.y); else if (c.type === 'C') sp.bezierCurveTo(c.x1, -c.y1, c.x2, -c.y2, c.x, -c.y);
    }
    const shapes = SVGLoader.createShapes(sp);
    if (shapes.length) { geo = new THREE.ShapeGeometry(shapes, 3); SHARED.add(geo); }
  }
  GLYPHS.set(id, geo); return geo;
}
const TXTM = new Map();
function textMat(style, lit, alpha = 1) {
  const c = new THREE.Color(1, 1, 1); let a = alpha;
  if (typeof style === 'string') {
    const m = style.match(/rgba?\(([^)]+)\)/);
    if (m) { const p = m[1].split(',').map(Number); c.setRGB(p[0] / 255, p[1] / 255, p[2] / 255, THREE.SRGBColorSpace); if (p.length > 3) a *= p[3]; }
    else { try { c.setStyle(style); } catch (e) { /* keep white */ } }
  }
  const k = c.getHexString() + (lit ? 'L' : 'B') + a.toFixed(2); let mt = TXTM.get(k);
  if (!mt) {
    const o = { color: c, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, transparent: a < 0.99, opacity: a, depthWrite: a >= 0.99 };
    mt = lit ? new THREE.MeshStandardMaterial({ ...o, roughness: 0.75 }) : new THREE.MeshBasicMaterial(o); TXTM.set(k, mt); SHARED.add(mt);
  }
  return mt;
}
const _tm = new THREE.Matrix4();
function addVectorText(parent, texts, cw, ch, W, H, { lit = false, z = 0.002, keep = false } = {}) {
  if (!texts || !texts.length) return null;
  const sx = W / cw, sy = H / ch, buckets = new Map();
  for (const t of texts) {
    const font = t.f.font, S = t.f.size, k = S / 100, sc = S / font.unitsPerEm, glyphs = font.stringToGlyphs(t.s), xs = []; let w = 0;
    glyphs.forEach((g, i) => { xs.push(w); w += g.advanceWidth * sc; if (i < glyphs.length - 1) w += font.getKerningValue(g, glyphs[i + 1]) * sc; });
    const shift = t.align === 'center' ? -w / 2 : (t.align === 'right' || t.align === 'end') ? -w : 0;
    const yb = t.y + (t.base === 'middle' ? 0.38 * S : (t.base === 'top' || t.base === 'hanging') ? 0.88 * S : (t.base === 'bottom' || t.base === 'ideographic') ? -0.12 * S : 0);
    const [a, b, c, d, e, f] = t.m, mat = textMat(t.fill, lit, t.alpha);
    let list = buckets.get(mat); if (!list) buckets.set(mat, list = []);
    glyphs.forEach((g, i) => {
      const geo = glyphGeo(t.f.key, font, g); if (!geo) return; const tx = t.x + shift + xs[i], ty = yb;
      _tm.set(sx * a * k, -sx * c * k, 0, sx * (a * tx + c * ty + e) - W / 2, -sy * b * k, sy * d * k, 0, -sy * (b * tx + d * ty + f) + H / 2, 0, 0, 1, z, 0, 0, 0, 1);
      list.push(geo.clone().applyMatrix4(_tm));
    });
  }
  const grp = new THREE.Group(); grp.name = 'vtext';
  for (const [mat, geos] of buckets) {
    if (!geos.length) continue;
    const g = geos.length === 1 ? geos[0] : mergeGeometries(geos, false); if (geos.length > 1) geos.forEach(x => x.dispose());
    const m = new THREE.Mesh(g, mat); m.castShadow = false; m.receiveShadow = false; if (keep) m.userData.keep = true; grp.add(m);
  }
  parent.add(grp); return grp;
}

/* ════════════════════════════════════════════════════════════════════════
   7. CAST — appearance of every character (story roles come from CASES)
   ════════════════════════════════════════════════════════════════════════ */
/* Bodies, not characters. A quest names one in `cast[].body` and supplies the
   person's own name and role; the portrait and the figure come from here. */
const PEOPLE = {
  guide: { name: '小晴', role: '偵探嚮導', skin: 0xf6d3bd, hair: 0x2a1c17, hairStyle: 'bun', outfit: 'guide', pitch: 1.22, notebook: true },
  'work-man': { name: '師傅', role: '', skin: 0xe3b893, hair: 0x231a17, hairStyle: 'short', outfit: 'cardigan', top: 0x4a5c6a, inner: 0xe8e2d0, pitch: 0.86, scale: 1.05 },
  'clinic-woman': { name: '個案管理師', role: '', skin: 0xf2cdb4, hair: 0x2c1d1a, hairStyle: 'bob', outfit: 'scrubs', top: 0x3f88a8, pitch: 1.14 },
  'lab-man': { name: '醫檢師', role: '', skin: 0xe9c2a3, hair: 0x1d1a1a, hairStyle: 'short', outfit: 'labcoat', inner: 0x2f6f6a, glasses: true, gloves: true, pitch: 0.95 },
  'lab-woman': { name: '醫檢師', role: '', skin: 0xf4d0b8, hair: 0x4a2f22, hairStyle: 'ponytail', outfit: 'labcoat', inner: 0xd98c8c, gloves: true, pitch: 1.2 },
  'doctor-woman': { name: '醫師', role: '', skin: 0xf1cbb0, hair: 0x2a201c, hairStyle: 'long', outfit: 'doctor', inner: 0x3d6e8e, stethoscope: true, pitch: 1.12 },
  'doctor-man': { name: '醫師', role: '', skin: 0xe8bf9f, hair: 0x221c1a, hairStyle: 'short', outfit: 'doctor', inner: 0x5b86b0, stethoscope: true, pitch: 0.9, scale: 1.04 },
  'nurse-woman': { name: '護理師', role: '', skin: 0xf5d2bc, hair: 0x332420, hairStyle: 'bun', outfit: 'scrubs', top: 0x5aa08c, pitch: 1.18 },
  'scientist-woman': { name: '研究員', role: '', skin: 0xf3cfb6, hair: 0x6b4630, hairStyle: 'long', outfit: 'labcoat', inner: 0x7c5c9e, pitch: 1.25 },
  'scientist-man': { name: '研究員', role: '', skin: 0xe5bb9a, hair: 0x2a2320, hairStyle: 'short', outfit: 'labcoat', inner: 0x557d5d, glasses: true, pitch: 0.92, scale: 1.03 },
  'student-girl': { name: '學生', role: '', skin: 0xf6d6c2, hair: 0x3a261d, hairStyle: 'ponytail', outfit: 'uniform', top: 0xf4f4f0, pants: 0x24304a, tie: 0x24304a, pitch: 1.3, scale: 0.95 },
  'student-boy': { name: '學生', role: '', skin: 0xf2cdb2, hair: 0x1c1716, hairStyle: 'short', outfit: 'uniform', top: 0xf4f4f0, pants: 0x24304a, tie: 0x24304a, pitch: 1.16, scale: 0.95 },
  'elder-woman': { name: '長輩', role: '', skin: 0xeec6a8, hair: 0x9a9ca0, hairStyle: 'bob', outfit: 'cardigan', top: 0xc49a6c, inner: 0xf0e8da, glasses: true, pitch: 1.05 },
  'elder-man': { name: '長輩', role: '', skin: 0xe6c0a2, hair: 0x9fa2a6, hairStyle: 'short', outfit: 'suit', top: 0x4a4e58, tie: 0x8a7a5c, glasses: true, pitch: 0.8, scale: 1.02 },
  'parent-woman': { name: '家屬', role: '', skin: 0xf0c9ad, hair: 0x2b1f1b, hairStyle: 'long', outfit: 'cardigan', top: 0x8f6f7a, inner: 0xeee6d6, pitch: 1.1 },
  'pharmacist': { name: '藥師', role: '', skin: 0xf4d2ba, hair: 0x241b18, hairStyle: 'bob', outfit: 'labcoat', inner: 0x6f8ea8, pitch: 1.08 },
};
const HAIR_CHOICES = [{ id: 'short', name: '短髮' }, { id: 'bun', name: '髮髻' }, { id: 'ponytail', name: '馬尾' }, { id: 'long', name: '長髮' }];
const COAT_CHOICES = [{ c: 0x8ddacb, name: '青綠' }, { c: 0xf0b3aa, name: '玫瑰' }, { c: 0x9fe0c1, name: '薄荷' }, { c: 0xeed49a, name: '琥珀' }];
const RANKS = [[0, '見習偵探'], [150, '實習偵探'], [400, '初級醫檢偵探'], [800, '醫檢偵探'], [1300, '資深醫檢偵探'], [1900, '王牌醫檢偵探'], [2500, '首席醫檢偵探']];
function rankOf(xp) { let i = 0; RANKS.forEach((r, k) => { if (xp >= r[0]) i = k; }); return { lv: i + 1, title: RANKS[i][1], next: RANKS[i + 1] ? RANKS[i + 1][0] : null, base: RANKS[i][0] }; }
function playerSpec() {
  const look = S.look || { hair: 0, coat: 0 }, accent = COAT_CHOICES[look.coat % 4].c;
  return { name: S.name || '偵探', role: rankOf(S.xp).title, skin: 0xf2cbb0, hair: 0x241b17, hairStyle: HAIR_CHOICES[look.hair % 4].id,
    outfit: 'labcoat', inner: accent, hat: true, accent, scarf: accent, magnifier: true, pitch: 1.1 };
}

/* ════════════════════════════════════════════════════════════════════════
   8. CHARACTER BUILDER — stylized figures from primitives, animated by code
   ════════════════════════════════════════════════════════════════════════ */
const CMATS = new Map();
function cmat(color, rough = 0.62, double = false) {
  const k = color + '|' + rough + '|' + double; let m = CMATS.get(k);
  if (!m) { m = new THREE.MeshStandardMaterial({ color, roughness: rough, side: double ? THREE.DoubleSide : THREE.FrontSide }); CMATS.set(k, m); SHARED.add(m); }
  return m;
}
const CG = {
  head: new THREE.SphereGeometry(0.27, 32, 24), eye: new THREE.SphereGeometry(0.034, 14, 10), hi: new THREE.SphereGeometry(0.011, 8, 6),
  leg: new THREE.CapsuleGeometry(0.085, 0.25, 6, 12), arm: new THREE.CapsuleGeometry(0.066, 0.24, 6, 12), torso: new THREE.CapsuleGeometry(0.2, 0.26, 8, 20),
  hand: new THREE.SphereGeometry(0.066, 12, 10), shoe: new THREE.SphereGeometry(0.095, 14, 10),
  skirt: new THREE.CylinderGeometry(0.212, 0.3, 0.44, 24, 1, true), cape: new THREE.CylinderGeometry(0.205, 0.35, 0.25, 24, 1, true),
  neck: new THREE.CylinderGeometry(0.07, 0.075, 0.12, 12), cap: new THREE.SphereGeometry(0.292, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.56),
  capBig: new THREE.SphereGeometry(0.302, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), ball: new THREE.SphereGeometry(0.1, 16, 12),
  smile: new THREE.TorusGeometry(0.034, 0.009, 6, 14, Math.PI), blush: new THREE.CircleGeometry(0.038, 16), ring: new THREE.TorusGeometry(0.054, 0.008, 6, 18),
  tail: new THREE.CapsuleGeometry(0.07, 0.26, 6, 12), brim: new THREE.CylinderGeometry(0.37, 0.37, 0.022, 32),
  crown: new THREE.SphereGeometry(0.306, 28, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), band: new THREE.CylinderGeometry(0.309, 0.309, 0.055, 32, 1, true),
  scarf: new THREE.TorusGeometry(0.13, 0.045, 10, 22), steth: new THREE.TorusGeometry(0.15, 0.012, 6, 24, Math.PI * 1.15), box: new THREE.BoxGeometry(1, 1, 1),
  lens: new THREE.CircleGeometry(0.066, 20), loupe: new THREE.TorusGeometry(0.07, 0.012, 8, 24), stick: new THREE.CylinderGeometry(0.016, 0.02, 0.16, 8),
};
Object.values(CG).forEach(g => SHARED.add(g));
const EYE_M = cmat(0x1f1612, 0.3), WHITE_M = cmat(0xffffff, 0.2), MOUTH_M = cmat(0x7a3b2e, 0.6);
const BLUSH_M = new THREE.MeshBasicMaterial({ color: 0xff9b8f, transparent: true, opacity: 0.38, depthWrite: false }); SHARED.add(BLUSH_M);
const OUTLINE_M = new THREE.MeshBasicMaterial({ color: 0x24170f, side: THREE.BackSide }); SHARED.add(OUTLINE_M);
const LENS_M = new THREE.MeshStandardMaterial({ color: 0xcfeaf2, roughness: 0.05, metalness: 0.2, transparent: true, opacity: 0.35 }); SHARED.add(LENS_M);

function addHair(head, sp) {
  const hm = cmat(sp.hair, 0.5), st = sp.hairStyle;
  if (st === 'cap') { mesh(CG.capBig, cmat(sp.capColor || 0x3f88a8, 0.85), 0, 0.03, -0.01, head, { rx: -0.22 }); return; }
  mesh(CG.cap, hm, 0, 0.015, -0.012, head, { rx: -0.32 });
  [[-0.12, 0.1, 0.2, 0.9], [0, 0.125, 0.222, 1], [0.12, 0.1, 0.2, 0.9]].forEach(([x, y, z, s]) => mesh(CG.ball, hm, x, y, z, head, { sx: 1.05 * s, sy: 0.62 * s, sz: 0.55 * s }));
  if (st === 'bun') {
    mesh(CG.ball, hm, 0, 0.2, -0.2, head, { sx: 1.25, sy: 1.25, sz: 1.25 });
    mesh(CG.ball, M.gold, 0.085, 0.27, -0.12, head, { sx: 0.3, sy: 0.3, sz: 0.3 });
    mesh(CG.ball, cmat(0xf2e9d8, 0.4), -0.075, 0.27, -0.13, head, { sx: 0.24, sy: 0.24, sz: 0.24 });
  } else if (st === 'long') {
    mesh(CG.ball, hm, 0, -0.22, -0.13, head, { sx: 2.9, sy: 3.4, sz: 1.5 });
    [-1, 1].forEach(s => mesh(CG.tail, hm, s * 0.235, -0.17, 0.05, head, { sx: 0.9, sy: 0.9, sz: 0.8 }));
  } else if (st === 'ponytail') {
    mesh(CG.ball, hm, 0, 0.1, -0.27, head, { sx: 0.62, sy: 0.62, sz: 0.62 });
    mesh(CG.tail, hm, 0, -0.12, -0.33, head, { rx: 0.32 });
  } else if (st === 'bob') {
    [-1, 1].forEach(s => mesh(CG.ball, hm, s * 0.2, -0.07, -0.02, head, { sx: 0.85, sy: 1.5, sz: 1.6 }));
    mesh(CG.ball, hm, 0, -0.08, -0.17, head, { sx: 2.4, sy: 1.6, sz: 1.2 });
  } else {
    [-1, 1].forEach(s => mesh(CG.ball, hm, s * 0.245, -0.03, -0.02, head, { sx: 0.6, sy: 1.0, sz: 1.1 }));
  }
}

function buildCharacter(sp) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body); body.scale.setScalar(sp.scale || 1);
  const skin = cmat(sp.skin, 0.66), o = sp.outfit;
  const coated = ['labcoat', 'doctor', 'guide'].includes(o);
  const topColor = coated ? 0xf3f2ec : (sp.top ?? 0x777777);
  const top = cmat(topColor, 0.72);
  const pants = cmat(sp.pants ?? (o === 'scrubs' ? sp.top : o === 'guide' ? 0x5a4334 : o === 'suit' ? 0x1f2a3d : 0x2d3337), 0.78);
  const shoe = cmat(o === 'scrubs' ? 0xe7edf0 : o === 'uniform' ? 0x141414 : 0x3a271c, 0.45);
  const legL = new THREE.Group(), legR = new THREE.Group(); legL.position.set(-0.1, 0.5, 0); legR.position.set(0.1, 0.5, 0); body.add(legL, legR);
  [legL, legR].forEach(L => { mesh(CG.leg, pants, 0, -0.21, 0, L); mesh(CG.shoe, shoe, 0, -0.43, 0.035, L, { sx: 1, sy: 0.62, sz: 1.45 }); });
  mesh(CG.torso, top, 0, 0.8, 0, body, { sz: 0.8 });
  if (coated) {
    mesh(CG.skirt, cmat(topColor, 0.72, true), 0, 0.56, 0, body);
    mesh(CG.box, cmat(sp.inner ?? 0x6b8a86, 0.7), 0, 0.88, 0.152, body, { sx: 0.12, sy: 0.24, sz: 0.03 });
    [-1, 1].forEach(s => mesh(CG.box, cmat(0xdedcd4, 0.7), s * 0.12, 0.62, 0.2, body, { sx: 0.1, sy: 0.08, sz: 0.02, cast: false }));
  } else if (o === 'suit') {
    mesh(CG.box, cmat(0xf4f2ec, 0.6), 0, 0.9, 0.152, body, { sx: 0.1, sy: 0.22, sz: 0.03 });
    mesh(CG.box, cmat(sp.tie ?? 0x8ddacb, 0.5), 0, 0.88, 0.17, body, { sx: 0.035, sy: 0.2, sz: 0.012 });
  } else if (o === 'uniform') {
    mesh(CG.box, cmat(sp.tie ?? 0x24304a, 0.5), 0, 0.9, 0.162, body, { sx: 0.035, sy: 0.2, sz: 0.012 });
  } else if (o === 'cardigan') {
    mesh(CG.box, cmat(sp.inner ?? 0xeeeeee, 0.7), 0, 0.88, 0.152, body, { sx: 0.12, sy: 0.24, sz: 0.03 });
  } else if (o === 'scrubs') {
    mesh(CG.box, cmat(shade2(sp.top, 0.7), 0.8), 0, 0.98, 0.15, body, { sx: 0.12, sy: 0.07, sz: 0.03, rz: Math.PI / 4 });
  }
  if (o === 'guide') {
    mesh(CG.cape, cmat(0x6b4a32, 0.75, true), 0, 1.0, 0, body);
    mesh(CG.box, cmat(0x5a4334, 0.7), 0, 0.86, 0.153, body, { sx: 0.13, sy: 0.24, sz: 0.03 });
    [-1, 1].forEach(s => mesh(CG.ball, cmat(0x2f8a7e, 0.5), s * 0.045, 1.08, 0.175, body, { sx: 0.45, sy: 0.32, sz: 0.2 }));
    mesh(CG.ball, cmat(0x2f8a7e, 0.5), 0, 1.08, 0.18, body, { sx: 0.18, sy: 0.18, sz: 0.18 });
  }
  if (sp.scarf) { mesh(CG.scarf, cmat(sp.scarf, 0.8), 0, 1.1, 0, body, { rx: Math.PI / 2, sz: 0.85 }); mesh(CG.box, cmat(sp.scarf, 0.8), 0.07, 0.96, 0.16, body, { sx: 0.07, sy: 0.22, sz: 0.035, rz: 0.12 }); }
  if (sp.stethoscope) {
    const sm = cmat(0x22282a, 0.4); mesh(CG.steth, sm, 0, 1.07, 0.0, body, { rx: Math.PI / 2, rz: -Math.PI * 0.07 });
    [-1, 1].forEach(s => mesh(CG.box, sm, s * 0.09, 0.95, 0.16, body, { sx: 0.014, sy: 0.22, sz: 0.014, rz: s * 0.15 }));
    mesh(CG.ball, M.chrome, 0.08, 0.83, 0.17, body, { sx: 0.35, sy: 0.35, sz: 0.15 });
  }
  mesh(CG.neck, skin, 0, 1.12, 0, body);
  const sleeve = cmat(topColor, 0.72), handM = sp.gloves ? cmat(0x6aa0dc, 0.4) : skin;
  const armL = new THREE.Group(), armR = new THREE.Group(); armL.position.set(-0.255, 1.0, 0); armR.position.set(0.255, 1.0, 0);
  armL.rotation.z = -0.12; armR.rotation.z = 0.12; body.add(armL, armR);
  [armL, armR].forEach(A => { mesh(CG.arm, sleeve, 0, -0.18, 0, A); mesh(CG.hand, handM, 0, -0.37, 0, A); });
  if (sp.notebook) mesh(CG.box, cmat(0x6a3f22, 0.6), -0.02, -0.38, 0.09, armL, { sx: 0.03, sy: 0.17, sz: 0.13 });
  if (sp.magnifier) {
    const mg = new THREE.Group(); mg.position.set(0.02, -0.4, 0.06); mg.rotation.set(-0.5, 0, 0); armR.add(mg);
    mesh(CG.stick, cmat(0x6a3f22, 0.5), 0, -0.02, 0, mg); mesh(CG.loupe, M.brass, 0, 0.13, 0, mg); mesh(CG.lens, LENS_M, 0, 0.13, 0, mg, { cast: false });
  }
  const head = new THREE.Group(); head.position.set(0, 1.36, 0); body.add(head);
  mesh(CG.head, skin, 0, 0, 0, head);
  const eyes = [];
  [-1, 1].forEach(s => {
    eyes.push(mesh(CG.eye, EYE_M, s * 0.095, -0.02, 0.238, head, { sz: 0.55, cast: false }));
    eyes.push(mesh(CG.hi, WHITE_M, s * 0.095 + 0.012, -0.006, 0.256, head, { cast: false }));
    mesh(CG.blush, BLUSH_M, s * 0.155, -0.078, 0.214, head, { ry: s * 0.62, rx: -0.2, cast: false, recv: false });
  });
  mesh(CG.smile, MOUTH_M, 0, -0.105, 0.244, head, { rz: Math.PI, rx: 0.35, cast: false });
  addHair(head, sp);
  if (sp.glasses) {
    const gm = cmat(0x2b2b2b, 0.3);
    [-1, 1].forEach(s => mesh(CG.ring, gm, s * 0.095, -0.02, 0.262, head, { cast: false }));
    mesh(CG.box, gm, 0, -0.015, 0.266, head, { sx: 0.06, sy: 0.012, sz: 0.012, cast: false });
  }
  if (sp.hat) {
    const hatM = cmat(0x5b3f2a, 0.85);
    mesh(CG.crown, hatM, 0, 0.07, -0.01, head, { sy: 0.8, rx: -0.12 });
    mesh(CG.brim, hatM, 0, 0.085, 0, head, { rx: -0.12 });
    mesh(CG.band, cmat(sp.accent, 0.5, true), 0, 0.11, -0.004, head, { rx: -0.12 });
  }
  const OUTLINED = new Set([CG.head, CG.torso, CG.leg, CG.arm, CG.shoe, CG.skirt, CG.cape, CG.cap, CG.capBig, CG.ball, CG.tail, CG.crown, CG.brim, CG.hand]);
  const parts = []; root.traverse(o => { if (o.isMesh && OUTLINED.has(o.geometry)) parts.push(o); });
  parts.forEach(o => { const ol = new THREE.Mesh(o.geometry, OUTLINE_M); ol.scale.setScalar(o.geometry === CG.head ? 1.035 : 1.07); ol.castShadow = false; ol.receiveShadow = false; o.add(ol); });
  return { root, body, legL, legR, armL, armR, head, eyes };
}
function shade2(c, f) { const k = new THREE.Color(c); k.multiplyScalar(f); return k.getHex(); }

/* World labels: page text pinned to 3D points, so names and signs are always crisp. */
const _lv = new THREE.Vector3();
const Labels = {
  root: document.getElementById('labels'), list: [],
  add(cls, html, pos, o = {}) {
    const el = document.createElement('div'); el.className = 'lbl ' + cls; el.innerHTML = html; el.style.display = 'none'; this.root.appendChild(el);
    const l = { el, pos, alpha: o.alpha ?? 1, cur: 0, scale: o.scale || 9, min: o.min || 0.5, max: o.max || 1.1, range: o.range || 30, show: true };
    this.list.push(l); if (BUILD && !o.persist) BUILD.labels.push(l); return l;
  },
  set(l, cls, html) { l.el.className = 'lbl ' + cls; if (html !== undefined) l.el.innerHTML = html; },
  remove(l) { if (!l) return; l.el.remove(); const i = this.list.indexOf(l); if (i >= 0) this.list.splice(i, 1); },
  update(dt, visible) {
    const w = innerWidth, h = innerHeight;
    for (const l of this.list) {
      l.cur = damp(l.cur, visible && l.show ? l.alpha : 0, 9, dt);
      if (l.cur < 0.03) { if (l.el.style.display !== 'none') l.el.style.display = 'none'; continue; }
      _lv.copy(typeof l.pos === 'function' ? l.pos() : l.pos); const dist = _lv.distanceTo(camera.position); _lv.project(camera);
      if (_lv.z > 1 || dist > l.range || Math.abs(_lv.x) > 1.15 || _lv.y < -1.15 || _lv.y > 1.25) { l.el.style.display = 'none'; continue; }
      l.el.style.display = ''; const s = clamp(l.scale / dist, l.min, l.max);
      l.el.style.transform = `translate(${((_lv.x + 1) / 2 * w).toFixed(1)}px,${((1 - _lv.y) / 2 * h).toFixed(1)}px) translate(-50%,-100%) scale(${s.toFixed(3)})`;
      l.el.style.opacity = Math.min(1, l.cur).toFixed(2);
    }
  },
};
const tagHTML = (name, role) => `<b>${esc(name)}</b><small>${esc(role)}</small>`;

class Actor {
  constructor(key, spec) {
    this.key = key; this.spec = spec;
    Object.assign(this, buildCharacter(spec));
    this.pos = this.root.position; this.heading = 0; this.targetHeading = 0; this.speed = 0; this.phase = 0;
    this.blinkT = rand(1, 4); this.path = []; this.walkSpeed = 2.3; this.talking = false; this.seed = Math.random() * 10;
    this.restHeading = null; this.sit = false;
    const sc = spec.scale || 1, tp = new THREE.Vector3();
    this.tag = Labels.add('lbl-tag' + (key === 'player' ? ' me' : ''), tagHTML(spec.name, spec.role), () => tp.set(this.pos.x, 2.02 * sc, this.pos.z), { scale: 8, min: 0.55, max: 1, range: 16, alpha: 0, persist: key === 'player' || key === 'guide' });
  }
  place(x, z, h) { this.pos.set(x, 0, z); if (h !== undefined) { this.heading = this.targetHeading = h; this.root.rotation.y = h; } this.path = []; this.speed = 0; }
  face(x, z) { this.targetHeading = Math.atan2(x - this.pos.x, z - this.pos.z); }
  walkTo(points, cb) { this.path = points.map(p => new THREE.Vector2(p[0], p[1])); this.onArrive = cb || null; this.sit = false; }
  get busy() { return this.path.length > 0; }
  update(dt, t) {
    if (this.path.length) {
      const p = this.path[0], dx = p.x - this.pos.x, dz = p.y - this.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.06) { this.path.shift(); if (!this.path.length) { this.speed = 0; const cb = this.onArrive; this.onArrive = null; cb && cb(); } }
      else { const sp = Math.min(this.walkSpeed, d * 5 + 0.4); this.pos.x += dx / d * sp * dt; this.pos.z += dz / d * sp * dt; this.speed = sp; this.targetHeading = Math.atan2(dx, dz); }
    } else this.speed = damp(this.speed, 0, 12, dt);
    this.animate(dt, t);
  }
  animate(dt, t) {
    this.heading = angleDamp(this.heading, this.targetHeading, 9, dt); this.root.rotation.y = this.heading;
    const amp = clamp(this.speed / 4.2, 0, 1.15), moving = this.speed > 0.12;
    if (moving) this.phase += dt * (5.2 + this.speed * 1.9);
    const sw = moving ? Math.sin(this.phase) : 0;
    const legA = this.sit ? -1.45 : sw * 0.78 * amp, armA = this.sit ? -0.35 : -sw * 0.62 * amp;
    this.legL.rotation.x = damp(this.legL.rotation.x, legA, 16, dt); this.legR.rotation.x = damp(this.legR.rotation.x, this.sit ? -1.45 : -legA, 16, dt);
    this.armL.rotation.x = damp(this.armL.rotation.x, armA, 16, dt); this.armR.rotation.x = damp(this.armR.rotation.x, this.sit ? -0.35 : -armA, 16, dt);
    const bob = moving ? Math.abs(Math.sin(this.phase)) * 0.05 * amp : Math.sin(t * 2 + this.seed) * 0.006;
    this.body.position.y = (this.sit ? 0.06 : 0) + bob;
    this.body.rotation.x = damp(this.body.rotation.x, amp * 0.09, 8, dt);
    if (this.talking) { this.head.rotation.x = Math.sin(t * 8.5) * 0.045; this.head.rotation.y = damp(this.head.rotation.y, 0, 6, dt); }
    else { this.head.rotation.x = damp(this.head.rotation.x, 0, 6, dt); this.head.rotation.y = damp(this.head.rotation.y, moving ? 0 : Math.sin(t * 0.45 + this.seed) * 0.16, 3, dt); }
    this.blinkT -= dt; const closing = this.blinkT < 0.12; if (this.blinkT < 0) this.blinkT = rand(2.2, 5.2);
    const ey = closing ? 0.12 : 1; this.eyes.forEach(e => { e.scale.y = ey; });
  }
}

/* ════════════════════════════════════════════════════════════════════════
   9. LEVEL FRAMEWORK
   ════════════════════════════════════════════════════════════════════════ */
const HIT_M = new THREE.MeshBasicMaterial({ visible: false }); SHARED.add(HIT_M);
const SIDES = { N: { n: [0, 1] }, S: { n: [0, -1] }, W: { n: [1, 0] }, E: { n: [-1, 0] } };
class Level {
  constructor(id, W, D) {
    this.id = id; this.W = W; this.D = D; this.root = new THREE.Group(); this.static = new THREE.Group(); this.dyn = new THREE.Group();
    this.root.add(this.static, this.dyn);
    this.colliders = []; this.circles = []; this.inter = []; this.hits = []; this.sideMats = { N: [], S: [], E: [], W: [] }; this.sideAlpha = { N: 1, S: 1, E: 1, W: 1 };
    this.sideCache = new Map(); this.updaters = []; this.own = []; this.actors = {}; this.stations = []; this.pickups = []; this.pins = [];
    this.mapRects = []; this.spawn = { x: 0, z: 0, h: Math.PI }; this.exit = null; this.lights = []; this.sun = null; this.labels = [];
  }
  rect(minX, maxX, minZ, maxZ, map = true) { this.colliders.push({ minX, maxX, minZ, maxZ }); if (map) this.mapRects.push({ minX, maxX, minZ, maxZ }); }
  foot(x, z, w, d, ry = 0, map = true) {
    const c = Math.abs(Math.cos(ry)), s = Math.abs(Math.sin(ry)), hw = (w * c + d * s) / 2, hd = (w * s + d * c) / 2;
    this.rect(x - hw, x + hw, z - hd, z + hd, map);
  }
  circle(x, z, r) { this.circles.push({ x, z, r }); this.mapRects.push({ minX: x - r, maxX: x + r, minZ: z - r, maxZ: z + r, round: true }); }
  wallPose(side, t, y, off = 0) {
    const W = this.W / 2, D = this.D / 2;
    if (side === 'N') return { x: t, y, z: -D + off, ry: 0 };
    if (side === 'S') return { x: t, y, z: D - off, ry: Math.PI };
    if (side === 'W') return { x: -W + off, y, z: t, ry: Math.PI / 2 };
    return { x: W - off, y, z: t, ry: -Math.PI / 2 };
  }
  onWall(side, t, y, off, parent = this.static) {
    const p = this.wallPose(side, t, y, off), g = new THREE.Group(); g.position.set(p.x, p.y, p.z); g.rotation.y = p.ry; parent.add(g); g.userData.side = side; return g;
  }
  sideMat(side, base) {
    const k = side + base.uuid; let m = this.sideCache.get(k);
    if (!m) {
      m = base.clone(); m.userData = { baseOpacity: base.opacity, baseTransparent: base.transparent, baseDepthWrite: base.depthWrite };
      this.sideCache.set(k, m); this.sideMats[side].push(m); this.own.push(m);
    }
    return m;
  }
  wallify(group, side) { group.traverse(o => { if (o.isMesh || o.isInstancedMesh) o.material = this.sideMat(side, o.material); }); return group; }
  addInter(it) {
    it.r = it.r || 1.6; it.y = it.y ?? 1.6;
    const h = new THREE.Mesh(boxGeo(it.hw || 1.2, it.hh || 2, it.hd || 1.2), HIT_M); h.position.set(it.hx ?? it.x, (it.hh || 2) / 2, it.hz ?? it.z);
    h.updateMatrixWorld(); h.userData.inter = it; it._hit = h; this.hits.push(h); this.inter.push(it); return it;
  }
  examine(x, z, title, text, o = {}) {
    return this.addInter({ kind: 'examine', x, z, r: o.r || 1.6, y: o.y ?? 2.0, hx: o.hx, hz: o.hz, hw: o.hw || 1.2, hh: o.hh || 2, hd: o.hd || 1.2, ax: o.ax, az: o.az,
      verb: '查看', label: () => title, act: () => Game.examine(title, text), hidden: o.hidden });
  }
  examineWall(side, t, w, top, title, text, o = {}) {
    const p = this.wallPose(side, t, 0, 0.95), hp = this.wallPose(side, t, 0, 0.2), ns = side === 'N' || side === 'S';
    return this.examine(p.x, p.z, title, text, { r: o.r || 1.35, y: top + 0.25, hx: hp.x, hz: hp.z, hw: ns ? w : 0.5, hd: ns ? 0.5 : w, hh: top, ...o });
  }
  light(color, intensity, dist, x, y, z) {
    const l = new THREE.PointLight(color, intensity * Q.lights, dist, 2); l.position.set(x, y, z); this.root.add(l); this.lights.push(l); return l;
  }
  applyShadowQuality() {
    if (!this.sun) return;
    this.sun.castShadow = Q.shadow > 0;
    if (Q.shadow > 0 && this.sun.shadow.mapSize.x !== Q.shadow) { this.sun.shadow.mapSize.set(Q.shadow, Q.shadow); if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; } }
  }
  update(dt, t) { for (const f of this.updaters) f(dt, t); }
  dispose() {
    const mats = new Set(), geos = new Set(), texs = new Set();
    this.root.traverse(o => {
      if (o.geometry && !o.isSprite && !SHARED.has(o.geometry)) geos.add(o.geometry);
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach(m => { if (!SHARED.has(m)) { mats.add(m); if (m.map && m.map !== DOT_TEX && m.map !== BEAM_TEX) texs.add(m.map); } });
    });
    this.own.forEach(o => { if (o.isTexture) texs.add(o); else if (o.isMaterial) mats.add(o); else if (o.isBufferGeometry) geos.add(o); });
    geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); texs.forEach(t => t.dispose());
    this.lights.forEach(l => { if (l.shadow && l.shadow.map) l.shadow.map.dispose(); });
    this.labels.forEach(l => Labels.remove(l)); this.labels = [];
  }
}

/* ════════════════════════════════════════════════════════════════════════
   10. CANVAS ARTWORK — floors, walls, screens and paperwork (data-driven)
   ════════════════════════════════════════════════════════════════════════ */
function floorTex(kind) {
  return canvasTex(1024, 1024, (g, w, h) => {
    if (kind === 'parquet' || kind === 'hub') {
      const base = kind === 'hub' ? [58, 36, 24] : [74, 46, 29];
      g.fillStyle = `rgb(${base})`; g.fillRect(0, 0, w, h);
      const ph = 32;
      for (let y = 0; y < h; y += ph) {
        let x = -Math.random() * 300;
        while (x < w) {
          const len = rand(160, 340), f = rand(0.82, 1.14);
          g.fillStyle = `rgb(${base.map(v => Math.round(v * f)).join(',')})`; g.fillRect(x, y, len, ph);
          g.globalAlpha = 0.08; g.strokeStyle = '#000';
          for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(x, y + rand(4, ph - 4)); g.bezierCurveTo(x + len * 0.3, y + rand(2, ph - 2), x + len * 0.7, y + rand(2, ph - 2), x + len, y + rand(4, ph - 4)); g.stroke(); }
          g.globalAlpha = 1; g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(x, y, 2, ph); x += len;
        }
        g.fillStyle = 'rgba(0,0,0,.5)'; g.fillRect(0, y, w, 1.5);
      }
    } else if (kind === 'marble') {
      // pale stone in large slabs, with veins that cross the joints
      g.fillStyle = '#cdc6b8'; g.fillRect(0, 0, w, h);
      speckle(g, w, h, 2600, ['#bdb5a5', '#e2dccf', '#a9a091'], 0.5, 2.2);
      g.strokeStyle = 'rgba(120,112,100,.3)'; g.lineWidth = 2.5;
      for (let i = 0; i <= w; i += 256) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
      g.strokeStyle = 'rgba(108,100,88,.26)';
      for (let v = 0; v < 14; v++) {
        g.lineWidth = 1 + Math.random() * 2.4; g.beginPath();
        let x = Math.random() * w, y = -20; g.moveTo(x, y);
        while (y < h + 20) { x += (Math.random() - 0.5) * 120; y += 50 + Math.random() * 70; g.lineTo(x, y); }
        g.stroke();
      }
    } else if (kind === 'resin') {
      // a poured floor, seamless, with a faint flow left in it
      g.fillStyle = '#8f9aa0'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) {
        const gr = g.createRadialGradient(Math.random() * w, Math.random() * h, 4, Math.random() * w, Math.random() * h, 120 + Math.random() * 190);
        gr.addColorStop(0, 'rgba(176,189,195,.2)'); gr.addColorStop(1, 'rgba(176,189,195,0)');
        g.fillStyle = gr; g.fillRect(0, 0, w, h);
      }
      speckle(g, w, h, 3400, ['#7d888e', '#b7c3c8'], 0.4, 1.3);
    } else if (kind === 'clinic') {
      g.fillStyle = '#ad9683'; g.fillRect(0, 0, w, h); speckle(g, w, h, 5000, ['#7d6a58', '#e8ddd2', '#98826d'], 0.6, 1.8);
      g.strokeStyle = 'rgba(90,70,55,.22)'; g.lineWidth = 2; for (let i = 0; i <= w; i += 154) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    } else {
      g.fillStyle = '#7f988f'; g.fillRect(0, 0, w, h); speckle(g, w, h, 6000, ['#5f7a70', '#d0e2da', '#71918a'], 0.6, 1.6);
      g.strokeStyle = 'rgba(40,70,60,.2)'; g.lineWidth = 2; for (let i = 0; i <= w; i += 154) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, h); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(w, i); g.stroke(); }
    }
  }, { repeat: [1, 1] });
}
const WALLS = {
  hub: { upper: '#1d4a4a', pattern: 'damask', lower: '#3a2416', rail: '#c9a35c' },
  teal: { upper: '#1a4244', pattern: 'stripe', lower: '#38231a', rail: '#b08a4c' },
  rose: { upper: '#b99a88', pattern: 'dots', lower: '#7a4f47', rail: '#c9a35c' },
  mint: { upper: '#9fbab0', pattern: 'none', lower: 'tile', rail: '#6f988a' },
  stone: { upper: '#8f9a96', pattern: 'none', lower: '#5c615e', rail: '#9aa39c' },
  panel: { upper: '#3f5a5c', pattern: 'stripe', lower: '#43301f', rail: '#b08a4c' },
  clean: { upper: '#c3d2d2', pattern: 'none', lower: 'tile', rail: '#8aa5a2' },
};
function wallTex(kind, repeatX) {
  const s = WALLS[kind];
  return canvasTex(512, 448, (g, w, h) => {
    g.fillStyle = s.upper; g.fillRect(0, 0, w, h); speckle(g, w, h, 1800, ['#000', '#fff'], 0.5, 1.4);
    if (s.pattern === 'stripe') { for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(255,255,255,.035)'; g.fillRect(x, 0, 14, h); } }
    if (s.pattern === 'damask') {
      g.strokeStyle = 'rgba(238,212,154,.07)'; g.lineWidth = 2;
      for (let y = 30; y < h * 0.6; y += 64) for (let x = (y / 64 % 2) * 32; x < w; x += 64) { g.beginPath(); g.ellipse(x, y, 12, 20, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x, y - 26); g.lineTo(x, y + 26); g.stroke(); }
    }
    if (s.pattern === 'dots') { g.fillStyle = 'rgba(140,90,80,.10)'; for (let y = 20; y < h * 0.6; y += 40) for (let x = (y / 40 % 2) * 20; x < w; x += 40) { g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } }
    const top = Math.round(h * 0.62);
    if (s.lower === 'tile') {
      g.fillStyle = '#eef3f1'; g.fillRect(0, top, w, h - top); g.strokeStyle = 'rgba(80,110,100,.35)'; g.lineWidth = 1.5;
      for (let y = top; y < h; y += 26) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      for (let y = top, r = 0; y < h; y += 26, r++) for (let x = (r % 2) * 26; x < w; x += 52) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 26); g.stroke(); }
    } else {
      g.fillStyle = s.lower; g.fillRect(0, top, w, h - top);
      for (let x = 10; x < w; x += 128) { g.strokeStyle = 'rgba(0,0,0,.35)'; g.lineWidth = 3; g.strokeRect(x + 6, top + 18, 104, h - top - 40); g.strokeStyle = 'rgba(255,220,170,.12)'; g.lineWidth = 2; g.strokeRect(x + 12, top + 24, 92, h - top - 52); }
    }
    g.fillStyle = s.rail; g.fillRect(0, top - 7, w, 9); g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(0, top + 2, w, 3);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, h - 14, w, 14);
  }, { repeat: [repeatX, 1] });
}
function screenBase(g, w, h, title, accent = '#8ddacb') {
  g.fillStyle = '#061416'; g.fillRect(0, 0, w, h);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(141,218,203,.12)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = accent; g.fillRect(0, 0, w, h * 0.14);
  g.fillStyle = '#05191b'; g.textBaseline = 'middle'; fitText(g, title, w * 0.04, h * 0.072, w * 0.9, Math.round(h * 0.085), 900); g.textBaseline = 'alphabetic';
}
function table(g, x, y, colX, rows, rowH, size, hl = {}) {
  rows.forEach((r, i) => {
    const yy = y + i * rowH;
    if (i === 0) { g.fillStyle = '#8ddacb'; g.font = `700 ${size * 0.8}px ${FONT}`; }
    r.forEach((c, j) => { if (i) { g.fillStyle = (hl[i] && hl[i][j]) || '#e3efe9'; g.font = `${j ? 600 : 700} ${size}px ${j ? MONO : FONT}`; } g.fillText(c, colX[j], yy); });
    if (i) { g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(x, yy + rowH * 0.32, colX[colX.length - 1] + 140 - x, 1.5); }
  });
}
function paperBase(g, w, h, title) {
  g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h); speckle(g, w, h, 400, ['#b9a985'], 0.5, 1.2);
  g.strokeStyle = 'rgba(70,110,140,.18)'; g.lineWidth = 1; for (let y = h * 0.22; y < h; y += h * 0.085) { g.beginPath(); g.moveTo(w * 0.06, y); g.lineTo(w * 0.94, y); g.stroke(); }
  g.fillStyle = '#2b2a22'; fitText(g, title, w * 0.08, h * 0.13, w * 0.84, Math.round(h * 0.08), 900, SERIF);
}
function paperLines(g, w, h, lines, y0 = 0.3, step = 0.12, size = 0.06) {
  lines.forEach(([a, b, warn], i) => {
    const y = h * (y0 + i * step); g.fillStyle = '#3b382e'; g.font = `500 ${Math.round(h * size)}px ${FONT}`; g.fillText(a, w * 0.08, y);
    if (b !== undefined) { g.textAlign = 'right'; g.fillStyle = warn ? '#b8402c' : '#2b2a22'; g.font = `800 ${Math.round(h * size)}px ${warn ? FONT : MONO}`; g.fillText(b, w * 0.92, y);
      if (warn) { g.strokeStyle = '#b8402c'; g.lineWidth = 2; g.beginPath(); g.ellipse(w * 0.92 - g.measureText(b).width / 2, y - h * size * 0.35, g.measureText(b).width / 2 + 10, h * size * 0.75, 0, 0, 7); g.stroke(); } g.textAlign = 'left'; }
  });
}
const BENCH_STYLE = [
  { top: M.woodMid, body: M.woodDark, panel: M.walnut },
  { top: M.whiteTop, body: M.cabRose, panel: M.cabWhite },
  { top: M.epoxy, body: M.cabMint, panel: M.cabWhite },
];
function bench(g, ci, w = 2.6, d = 1.0, h = 0.92, splash = true) {
  const st = BENCH_STYLE[ci];
  B(w, 0.05, d, st.top, 0, h - 0.025, 0, g);
  B(w - 0.04, h - 0.12, d - 0.08, st.body, 0, (h - 0.12) / 2 + 0.07, -0.02, g);
  B(w - 0.06, 0.07, d - 0.16, M.rubber, 0, 0.035, -0.05, g, { cast: false });
  const n = Math.max(2, Math.round(w / 0.65)), dw = (w - 0.1) / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.05 + dw * (i + 0.5);
    B(dw - 0.03, h - 0.22, 0.02, st.panel, x, (h - 0.22) / 2 + 0.1, d / 2 - 0.06, g, { cast: false });
    B(0.12, 0.016, 0.026, M.brass, x, h - 0.2, d / 2 - 0.038, g, { cast: false });
  }
  if (splash) B(w, 0.3, 0.04, st.top, 0, h + 0.15, -d / 2 + 0.02, g);
}
function table4(g, w, d, h, top, legM, x = 0, z = 0) {
  B(w, 0.05, d, top, x, h - 0.025, z, g);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => B(0.06, h - 0.05, 0.06, legM, x + a * (w / 2 - 0.08), (h - 0.05) / 2, z + b * (d / 2 - 0.08), g));
}
function chair(g, x, z, ry, seatM = M.leather, frameM = M.woodDark) {
  const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c);
  B(0.46, 0.07, 0.44, seatM, 0, 0.47, 0, c); B(0.44, 0.48, 0.06, seatM, 0, 0.76, -0.2, c);
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => B(0.04, 0.45, 0.04, frameM, a * 0.19, 0.22, b * 0.18, c));
  return c;
}
function stool(g, x, z, m = M.plasticD) { CY(0.18, 0.18, 0.05, m, x, 0.62, z, g); CY(0.025, 0.025, 0.6, M.steel, x, 0.31, z, g); CY(0.2, 0.22, 0.03, M.steel, x, 0.02, z, g); }
function bankersLamp(g, x, z, y = 0.92) {
  CY(0.08, 0.09, 0.03, M.brass, x, y + 0.015, z, g); CY(0.01, 0.01, 0.3, M.brass, x, y + 0.17, z, g, { cast: false });
  CY(0.065, 0.065, 0.34, M.glassGreen, x, y + 0.34, z, g, { rz: Math.PI / 2 }); B(0.26, 0.02, 0.05, M.bulb, x, y + 0.305, z, g, { cast: false });
}
function monitor(g, x, y, z, w, h, draw, ry = 0, px = 768) {
  const m = new THREE.Group(); m.position.set(x, y, z); m.rotation.y = ry; g.add(m);
  B(w + 0.05, h + 0.05, 0.04, M.plasticD, 0, h / 2 + 0.14, 0, m);
  const sc = canvasPlane(w, h, px, Math.round(px * h / w), draw, { glow: 0.92 }); sc.position.set(0, h / 2 + 0.14, 0.021); m.add(sc);
  B(0.05, 0.14, 0.03, M.plasticD, 0, 0.07, -0.03, m); B(0.24, 0.015, 0.15, M.plasticD, 0, 0.008, -0.01, m);
  return m;
}
function keyboard(g, x, z, y = 0.92) { B(0.44, 0.022, 0.15, M.plasticD, x, y + 0.011, z, g); B(0.4, 0.006, 0.11, M.plasticG, x, y + 0.025, z, g, { cast: false }); SP(0.035, M.plasticD, x + 0.32, y + 0.012, z, g, { sx: 0.8, sy: 0.4, sz: 1.2 }); }
function paper(g, x, y, z, w, d, draw, ry = 0, px = 384) { const p = canvasPlane(w, d, px, Math.round(px * d / w), draw, { lit: true }); p.rotation.order = 'YXZ'; p.rotation.set(-Math.PI / 2, ry, 0); p.position.set(x, y, z); g.add(p); return p; }
function tubeRack(g, x, z, caps, liquid = M.bloodRed, y = 0.92) {
  B(0.06 + caps.length * 0.05, 0.05, 0.08, M.plasticW, x, y + 0.025, z, g);
  caps.forEach((cm, i) => { const tx = x - (caps.length - 1) * 0.025 + i * 0.05; CY(0.013, 0.013, 0.11, M.glass, tx, y + 0.085, z, g, { cast: false }); CY(0.011, 0.011, 0.05, liquid, tx, y + 0.055, z, g, { cast: false }); CY(0.015, 0.015, 0.025, cm, tx, y + 0.15, z, g, { cast: false }); });
}
function microscope(g, x, z, ry = 0, y = 0.92) {
  const m = new THREE.Group(); m.position.set(x, y, z); m.rotation.y = ry; g.add(m);
  B(0.26, 0.04, 0.32, M.plasticW, 0, 0.02, 0, m); B(0.07, 0.38, 0.08, M.plasticW, 0, 0.21, -0.11, m, { rx: 0.12 });
  B(0.2, 0.02, 0.17, M.plasticD, 0, 0.16, 0.03, m); CY(0.045, 0.05, 0.05, M.plasticD, 0, 0.3, 0.03, m);
  [-1, 0, 1].forEach(i => CY(0.012, 0.009, 0.07, M.chrome, i * 0.03, 0.245, 0.04, m, { cast: false }));
  B(0.1, 0.09, 0.13, M.plasticW, 0, 0.38, -0.03, m, { rx: -0.25 });
  [-1, 1].forEach(s => CY(0.017, 0.017, 0.11, M.plasticD, s * 0.03, 0.45, 0.03, m, { rx: -0.65, cast: false }));
  CY(0.025, 0.025, 0.012, M.bulb, 0, 0.05, 0.03, m, { cast: false }); B(0.06, 0.002, 0.024, M.glass, 0, 0.172, 0.03, m, { cast: false });
  [-1, 1].forEach(s => CY(0.03, 0.03, 0.03, M.plasticD, s * 0.13, 0.12, -0.05, m, { rz: Math.PI / 2, cast: false }));
}
function dish(g, x, y, z, r, agarM, colonies = []) {
  CY(r, r, 0.014, M.glass, x, y + 0.007, z, g, { cast: false }); CY(r - 0.004, r - 0.004, 0.009, agarM, x, y + 0.006, z, g, { cast: false });
  colonies.forEach(([cx, cz, cr, cm]) => SP(cr, cm, x + cx, y + 0.011, z + cz, g, { sy: 0.45, cast: false }, 10));
}
function plant(g, x, z, s = 1) {
  CY(0.2 * s, 0.15 * s, 0.38 * s, M.pot, x, 0.19 * s, z, g); CY(0.19 * s, 0.19 * s, 0.02, M.soil, x, 0.37 * s, z, g, { cast: false });
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, rr2 = 0.12 * s; SP(0.16 * s, i % 2 ? M.leaf : M.leaf2, x + Math.cos(a) * rr2, 0.62 * s + (i % 3) * 0.13 * s, z + Math.sin(a) * rr2, g, { sx: 0.7, sy: 1.5, sz: 0.5, rz: Math.cos(a) * 0.5, rx: Math.sin(a) * 0.5 }, 10); }
  SP(0.2 * s, M.leaf2, x, 0.95 * s, z, g, { sy: 1.2 }, 12);
}
function bookshelf(L, side, t, w = 2.2, h = 2.5) {
  const g = L.onWall(side, t, 0, 0.22);
  [-1, 1].forEach(sd => B(0.06, h, 0.42, M.woodDark, sd * (w / 2 - 0.03), h / 2, 0, g)); B(w, 0.07, 0.44, M.woodDark, 0, h - 0.035, 0.01, g); B(w + 0.06, 0.05, 0.46, M.brass, 0, h + 0.02, 0.01, g, { cast: false });
  B(w, 0.1, 0.42, M.woodDark, 0, 0.05, 0, g); B(w - 0.1, h - 0.12, 0.02, M.walnut, 0, h / 2, -0.19, g, { cast: false });
  const shelves = 5, sh = (h - 0.2) / shelves, cols = [0x7a2e2a, 0x2e4a6a, 0x3f6b4f, 0xa8823e, 0x5a3b6b, 0x8a5a3a, 0x2c5b5a, 0xc9b38a];
  const n = shelves * 44, im = new THREE.InstancedMesh(boxGeo(1, 1, 1), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }), n), mx = new THREE.Matrix4(), col = new THREE.Color();
  im.castShadow = true; im.receiveShadow = true; let k = 0;
  for (let s = 0; s < shelves; s++) {
    const y0 = 0.1 + s * sh; B(w - 0.06, 0.03, 0.36, M.woodMid, 0, y0, 0.01, g, { cast: false });
    let x = -w / 2 + 0.1;
    while (x < w / 2 - 0.15 && k < n) {
      const bw = rand(0.04, 0.08), bh = rand(sh * 0.62, sh * 0.86);
      if (Math.random() < 0.1) { x += 0.08; continue; }
      mx.compose(V3(x + bw / 2, y0 + 0.015 + bh / 2, 0.02), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, 0, Math.random() < 0.06 ? 0.25 : 0)), V3(bw, bh, rand(0.22, 0.28)));
      im.setMatrixAt(k, mx); im.setColorAt(k, col.setHex(cols[(Math.random() * cols.length) | 0]).multiplyScalar(rand(0.7, 1.1))); k++; x += bw + 0.004;
    }
  }
  im.count = k; g.add(im); own(im.material);
  L.wallify(g, side);
  const p = L.wallPose(side, t, 0, 0.22); L.foot(p.x, p.z, w, 0.45, p.ry);
  L.examineWall(side, t, w, h, '書架', '書架上是實驗手冊與參考文獻。推論之前，先找可靠的資料查證。');
  return g;
}
function sconce(L, side, t, y = 2.2, color = 0xffc77a, intensity = 4) {
  const g = L.onWall(side, t, y, 0.02); B(0.12, 0.2, 0.04, M.brass, 0, 0, 0.02, g); CY(0.012, 0.012, 0.2, M.brass, 0, 0.02, 0.12, g, { rx: Math.PI / 2, cast: false });
  SP(0.09, M.shade, 0, 0.06, 0.24, g, { cast: false }); L.wallify(g, side);
  const p = L.wallPose(side, t, y + 0.06, 0.32); if (intensity) L.light(color, intensity, 7, p.x, p.y, p.z);
  L.examineWall(side, t, 0.5, y + 0.2, '壁燈', '黃銅壁燈。柔和的燈光讓長時間的觀察不那麼吃力。', { r: 1.1 });
}
function poster(L, side, t, y, w, h, draw, title = '海報', text = '牆上的教學海報。') { const g = L.onWall(side, t, y, 0.01); B(w + 0.06, h + 0.06, 0.03, M.woodDark, 0, 0, 0.015, g, { cast: false }); const p = canvasPlane(w, h, 768, Math.round(768 * h / w), draw, { lit: true }); p.position.z = 0.032; g.add(p); L.wallify(g, side); L.examineWall(side, t, w, y + h / 2, title, text); return g; }
const ART = (() => { const a = window.MLSB_ART || {}; try { delete window.MLSB_ART; } catch (e) {} return a; })();
const ART_TEX = {};
function artTex(key) { if (ART_TEX[key]) return ART_TEX[key]; const src = ART[key] || (location.protocol === 'file:' ? null : `assets/art/${key}.jpg`); if (!src) return null; const t = new THREE.TextureLoader().load(src); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = MAXANISO; SHARED.add(t); return ART_TEX[key] = t; }
function painting(L, side, t, y, w, h, key, title, text) {
  const tex = artTex(key); if (!tex) return null;
  const g = L.onWall(side, t, y, 0.0);
  B(w + 0.26, h + 0.26, 0.07, M.gold, 0, 0, 0.035, g); B(w + 0.12, h + 0.12, 0.04, M.walnut, 0, 0, 0.06, g, { cast: false });
  const pm = own(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.55, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.22 }));
  const pl = new THREE.Mesh(own(new THREE.PlaneGeometry(w, h)), pm); pl.position.z = 0.082; pl.receiveShadow = true; g.add(pl);
  B(w * 0.42, 0.05, 0.08, M.brass, 0, h / 2 + 0.2, 0.12, g); CY(0.012, 0.012, 0.12, M.brass, 0, h / 2 + 0.17, 0.06, g, { rx: Math.PI / 2, cast: false });
  B(w * 0.38, 0.012, 0.03, M.bulb, 0, h / 2 + 0.175, 0.15, g, { cast: false });
  L.wallify(g, side); L.examineWall(side, t, w, y + h / 2, title, text);
  return g;
}
function decoPlant(L, x, z, s = 1) { plant(L.static, x, z, s); L.circle(x, z, 0.32 * s); L.examine(x, z, '盆栽', '綠色植物讓空間舒服一點。調查累了，也記得休息。', { r: 1.3, hw: 0.8, hd: 0.8, hh: 1.4 * s, y: 1.7 * s }); }
function windowPane(L, side, t, y, w, h, sky, rain = false, text = '窗外的景色。') {
  const g = L.onWall(side, t, y, 0.0);
  const glass = canvasPlane(w, h, 512, Math.round(512 * h / w), sky, { glow: 1 }); glass.position.z = 0.02; g.add(glass);
  const fm = M.woodDark;
  B(w + 0.16, 0.1, 0.12, fm, 0, -h / 2 - 0.03, 0.06, g); B(w + 0.16, 0.08, 0.08, fm, 0, h / 2 + 0.04, 0.04, g);
  [-1, 1].forEach(s => B(0.08, h + 0.1, 0.08, fm, s * (w / 2 + 0.04), 0, 0.04, g)); B(0.04, h, 0.05, fm, 0, 0, 0.04, g); B(w, 0.04, 0.05, fm, 0, h * 0.18, 0.04, g);
  if (rain) {
    const c = makeCanvas(256, 512), r = c.getContext('2d');
    for (let i = 0; i < 260; i++) { const x = Math.random() * 256, y = Math.random() * 512, l = rand(14, 40); r.strokeStyle = `rgba(190,215,235,${rand(0.15, 0.45)})`; r.lineWidth = rand(0.6, 1.6); r.beginPath(); r.moveTo(x, y); r.lineTo(x - 2, y + l); r.stroke(); }
    for (let i = 0; i < 40; i++) { r.fillStyle = `rgba(210,230,245,${rand(0.2, 0.5)})`; r.beginPath(); r.arc(Math.random() * 256, Math.random() * 512, rand(1, 2.6), 0, 7); r.fill(); }
    const tex = own(texFrom(c, { repeat: [w / 1.2, h / 2.4] }));
    const rm = own(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.85 }));
    const rp = new THREE.Mesh(own(new THREE.PlaneGeometry(w, h)), rm); rp.position.z = 0.03; rp.userData.keep = true; g.add(rp);
    L.updaters.push(dt => { tex.offset.y += dt * 1.6; tex.offset.x += dt * 0.05; });
  }
  L.wallify(g, side);
  if (rain) { L.rainMats = L.rainMats || []; L.rainMats.push(glass.material); }
  L.examineWall(side, t, w, y + h / 2, '窗戶', text);
  return g;
}
function skyNight(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1a2e'); gr.addColorStop(0.7, '#1b3346'); gr.addColorStop(1, '#2b4552'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 40; i++) g.fillRect(Math.random() * w, Math.random() * h * 0.5, 1.2, 1.2);
  const mg = g.createRadialGradient(w * 0.72, h * 0.22, 2, w * 0.72, h * 0.22, h * 0.2); mg.addColorStop(0, 'rgba(245,240,215,1)'); mg.addColorStop(0.18, 'rgba(245,240,215,.95)'); mg.addColorStop(0.22, 'rgba(200,215,230,.25)'); mg.addColorStop(1, 'rgba(200,215,230,0)');
  g.fillStyle = mg; g.fillRect(0, 0, w, h);
  skyline(g, w, h, '#0a1622', '#e8c77a', true);
}
function skyline(g, w, h, fill, lit, tower) {
  let x = 0; g.fillStyle = fill;
  while (x < w) { const bw = rand(w * 0.04, w * 0.1), bh = rand(h * 0.12, h * 0.38); g.fillRect(x, h - bh, bw, bh);
    g.fillStyle = lit; for (let wy = h - bh + 8; wy < h - 6; wy += 10) for (let wx = x + 5; wx < x + bw - 5; wx += 9) if (Math.random() < 0.28) { g.globalAlpha = rand(0.4, 0.9); g.fillRect(wx, wy, 4, 5); }
    g.globalAlpha = 1; g.fillStyle = fill; x += bw + rand(1, 6); }
  if (tower) { // Taipei 101 silhouette: stacked flared segments
    const cx = w * 0.3, base = h, sw = w * 0.07; g.fillStyle = fill;
    g.fillRect(cx - sw * 0.6, base - h * 0.32, sw * 1.2, h * 0.32);
    for (let i = 0; i < 8; i++) { const y = base - h * 0.32 - (i + 1) * h * 0.055; g.beginPath(); g.moveTo(cx - sw * 0.42, y + h * 0.055); g.lineTo(cx - sw * 0.55, y); g.lineTo(cx + sw * 0.55, y); g.lineTo(cx + sw * 0.42, y + h * 0.055); g.closePath(); g.fill(); }
    const top = base - h * 0.32 - 8 * h * 0.055; g.fillRect(cx - sw * 0.2, top - h * 0.06, sw * 0.4, h * 0.06); g.fillRect(cx - 2, top - h * 0.14, 4, h * 0.08);
    g.fillStyle = lit; for (let i = 0; i < 8; i++) { g.globalAlpha = 0.55; g.fillRect(cx - sw * 0.45, base - h * 0.32 - (i + 1) * h * 0.055 + 3, sw * 0.9, 2); } g.globalAlpha = 1;
  }
}
function skySunset(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#f6c08a'); gr.addColorStop(0.55, '#f3a073'); gr.addColorStop(1, '#e98a6c'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const sg = g.createRadialGradient(w * 0.35, h * 0.62, 4, w * 0.35, h * 0.62, h * 0.5); sg.addColorStop(0, 'rgba(255,245,215,1)'); sg.addColorStop(0.15, 'rgba(255,230,180,.8)'); sg.addColorStop(1, 'rgba(255,200,150,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.25)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rand(0, w), rand(h * 0.1, h * 0.4), rand(30, 80), rand(6, 12), 0, 0, 7); g.fill(); }
  skyline(g, w, h, '#a2645a', '#ffe0a8', false);
}
function skyDay(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#bfe3ea'); gr.addColorStop(1, '#e8f4f0'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 6; i++) { g.beginPath(); g.ellipse(rand(0, w), rand(h * 0.1, h * 0.45), rand(30, 70), rand(8, 14), 0, 0, 7); g.fill(); }
  skyline(g, w, h, '#8fb1aa', '#f4fbf8', false);
}

function skyMorning(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#cfe0ec'); gr.addColorStop(0.6, '#ecebe0'); gr.addColorStop(1, '#f6eedc'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  const sg = g.createRadialGradient(w * 0.7, h * 0.3, 3, w * 0.7, h * 0.3, h * 0.55); sg.addColorStop(0, 'rgba(255,252,236,1)'); sg.addColorStop(0.2, 'rgba(255,246,214,.55)'); sg.addColorStop(1, 'rgba(255,240,205,0)'); g.fillStyle = sg; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(rand(0, w), rand(h * 0.12, h * 0.42), rand(34, 76), rand(7, 13), 0, 0, 7); g.fill(); }
  skyline(g, w, h, '#9db3b8', '#fdf6e4', false);
}
function skyDusk(g, w, h) {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f6d8c'); gr.addColorStop(0.5, '#93829a'); gr.addColorStop(1, '#d09b86'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 5; i++) { g.beginPath(); g.ellipse(rand(0, w), rand(h * 0.1, h * 0.38), rand(40, 90), rand(6, 11), 0, 0, 7); g.fill(); }
  skyline(g, w, h, '#4a4154', '#ffd79a', true);
}

function holoMat(color, opacity = 0.9) { return own(new THREE.MeshStandardMaterial({ color: 0x0a1a1a, emissive: color, emissiveIntensity: 1.25, transparent: true, opacity, roughness: 0.3 })); }
function beamMat(color, opacity = 0.45) { return own(new THREE.MeshBasicMaterial({ color, map: BEAM_TEX, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); }
function pedestal(L, x, z, accent, r = 0.9) {
  const g = L.static;
  CY(r, r + 0.12, 0.26, M.walnut, x, 0.13, z, g); CY(r + 0.02, r + 0.02, 0.04, M.brass, x, 0.28, z, g, { cast: false });
  const disc = holoMat(accent, 1); disc.emissiveIntensity = 0.55; CY(r - 0.12, r - 0.12, 0.02, disc, x, 0.31, z, g, { cast: false });
  const beam = new THREE.Mesh(own(new THREE.CylinderGeometry(r * 0.55, r - 0.12, 2.6, 32, 1, true)), beamMat(accent, 0.12)); beam.position.set(x, 1.6, z); L.dyn.add(beam);
  L.circle(x, z, r + 0.15);
}
function dustMotes(L, color = 0xfff1d0, n = 260) {
  const W = L.W, D = L.D, pos = new Float32Array(n * 3), seeds = new Float32Array(n);
  for (let i = 0; i < n; i++) { pos[i * 3] = rand(-W / 2, W / 2); pos[i * 3 + 1] = rand(0.3, 3.4); pos[i * 3 + 2] = rand(-D / 2, D / 2); seeds[i] = Math.random() * 100; }
  const geo = own(new THREE.BufferGeometry()); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, own(new THREE.PointsMaterial({ color, size: 0.045, map: DOT_TEX, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending })));
  L.dyn.add(pts);
  L.updaters.push((dt, t) => { const a = geo.attributes.position.array; for (let i = 0; i < n; i++) { a[i * 3] += Math.sin(t * 0.3 + seeds[i]) * dt * 0.06; a[i * 3 + 1] += Math.cos(t * 0.23 + seeds[i]) * dt * 0.05; } geo.attributes.position.needsUpdate = true; });
}

/* ════════════════════════════════════════════════════════════════════════
   12. CASE WORLDS — room mood, cast, speaker names, clue spots
   ════════════════════════════════════════════════════════════════════════ */
const SIDE_F = { W: [1, 0], N: [0, 1], E: [-1, 0], S: [0, -1] };
const omat = (color, o = {}) => own(new THREE.MeshStandardMaterial({ color, roughness: 0.6, ...o }));
function rug(L, w, d, color, border, x = 0, z = 0) {
  const r = canvasPlane(w, d, 512, Math.round(512 * d / w), (g, cw, ch) => { g.fillStyle = color; g.fillRect(0, 0, cw, ch); speckle(g, cw, ch, 2500, ['#000', '#fff'], 0.5, 1.5);
    g.strokeStyle = border; g.lineWidth = 10; g.strokeRect(18, 18, cw - 36, ch - 36); g.lineWidth = 3; g.strokeRect(34, 34, cw - 68, ch - 68);
    g.globalAlpha = 0.2; g.fillStyle = border; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(cw / 2, ch / 2, 40 + i * 40, 0, 7); g.lineWidth = 2; g.strokeStyle = border; g.stroke(); } g.globalAlpha = 1; }, { lit: true });
  r.rotation.x = -Math.PI / 2; r.position.set(x, 0.006, z); L.static.add(r);
}

/* ════════════════════════════════════════════════════════════════════════
   15. HOLOGRAMS — the centerpiece of each room
   ════════════════════════════════════════════════════════════════════════ */
function lighting(L, cfg) {
  const hemi = new THREE.HemisphereLight(cfg.hemi[0], cfg.hemi[1], cfg.hemi[2]); L.root.add(hemi);
  const sun = new THREE.DirectionalLight(cfg.sun[0], cfg.sun[1]); sun.position.set(...cfg.sun[2]); L.root.add(sun, sun.target);
  const sc = sun.shadow.camera; sc.left = -15; sc.right = 15; sc.top = 15; sc.bottom = -15; sc.near = 1; sc.far = 70;
  sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.035; sun.shadow.radius = 3; L.sun = sun; L.applyShadowQuality();
  L.cfg = cfg;
}
function shell(L, floorKind, wallKind) {
  const W = L.W, D = L.D, H = 3.4, T = 0.3;
  const ft = floorTex(floorKind); ft.repeat.set(W / 4, D / 4);
  const wood = floorKind === 'parquet' || floorKind === 'hub';
  const fm = own(new THREE.MeshPhysicalMaterial({ map: ft, roughness: wood ? 0.42 : 0.55, clearcoat: wood ? 0.55 : 0.3, clearcoatRoughness: wood ? 0.28 : 0.4 }));
  const floor = new THREE.Mesh(own(new THREE.PlaneGeometry(W, D)), fm); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; L.static.add(floor);
  const ft2 = own(ft.clone()); ft2.repeat.set((W + 40) / 4, (D + 40) / 4); ft2.needsUpdate = true;
  const under = new THREE.Mesh(own(new THREE.PlaneGeometry(W + 40, D + 40)), own(new THREE.MeshStandardMaterial({ map: ft2, color: 0x4a4a4a, roughness: 0.8 }))); under.rotation.x = -Math.PI / 2; under.position.y = -0.015; under.receiveShadow = true; L.static.add(under);
  [['N', W + 2 * T, 0, -D / 2 - T / 2, false], ['S', W + 2 * T, 0, D / 2 + T / 2, false], ['W', D, -W / 2 - T / 2, 0, true], ['E', D, W / 2 + T / 2, 0, true]].forEach(([side, len, x, z, rot]) => {
    const base = own(new THREE.MeshStandardMaterial({ map: wallTex(wallKind, len / 4), roughness: 0.85 }));
    const m = new THREE.Mesh(boxGeo(rot ? T : len, H, rot ? len : T), L.sideMat(side, base)); m.position.set(x, H / 2, z); m.castShadow = false; m.receiveShadow = true; L.static.add(m);
    const trim = L.sideMat(side, wallKind === 'mint' ? M.cabWhite : M.woodDark), rail = L.sideMat(side, M.brass);
    const tb = new THREE.Mesh(boxGeo(rot ? 0.05 : len - 2 * T, 0.16, rot ? len - 2 * T : 0.05), trim); tb.position.set(x + (rot ? (x < 0 ? T / 2 + 0.02 : -T / 2 - 0.02) : 0), 0.08, z + (rot ? 0 : (z < 0 ? T / 2 + 0.02 : -T / 2 - 0.02))); tb.receiveShadow = true; L.static.add(tb);
    const cr = new THREE.Mesh(boxGeo(rot ? 0.08 : len, 0.08, rot ? len : 0.08), rail); cr.position.set(x, H + 0.04, z); L.static.add(cr);
    L.rect(x - (rot ? T / 2 : len / 2), x + (rot ? T / 2 : len / 2), z - (rot ? len / 2 : T / 2), z + (rot ? len / 2 : T / 2), false);
  });
}
function exitDoor(L, text) {
  const g = L.onWall('S', 0, 0, 0);
  [-1, 1].forEach(s => { B(0.2, 2.7, 0.2, M.walnut, s * 0.95, 1.35, 0.1, g); B(0.86, 2.5, 0.06, M.woodMid, s * 0.44, 1.25, 0.05, g); B(0.04, 0.3, 0.05, M.brass, s * 0.1, 1.1, 0.1, g); B(0.6, 0.8, 0.02, M.walnut, s * 0.44, 1.75, 0.085, g, { cast: false }); B(0.6, 0.9, 0.02, M.walnut, s * 0.44, 0.65, 0.085, g, { cast: false }); });
  B(2.1, 0.22, 0.24, M.walnut, 0, 2.78, 0.1, g);
  L.wallify(g, 'S');
  const mat = canvasPlane(2.2, 0.9, 440, 180, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(8,24,26,.75)'; rr(x, 6, 6, w - 12, h - 12, 22); x.fill(); x.strokeStyle = '#eed49a'; x.lineWidth = 4; x.stroke();
    x.fillStyle = '#eed49a'; x.font = `900 ${h * 0.3}px ${FONT}`; x.textAlign = 'center'; x.fillText(text, w / 2, h * 0.62); }, { transparent: true, glow: 0.9 });
  mat.rotation.x = -Math.PI / 2; mat.position.set(0, 0.012, L.D / 2 - 0.65); L.static.add(mat);
  L.rect(-1.1, 1.1, L.D / 2 - 0.2, L.D / 2, false);
  L.addInter({ id: 'exit', kind: 'door', x: 0, z: L.D / 2 - 1.3, r: 1.6, y: 2.6,
    hx: 0, hz: L.D / 2 - 0.2, hw: 2.2, hh: 2.7, hd: 0.6,
    verb: '離開', label: () => text, act: () => Game.leave() });
}
const G = { level: null, mode: 'boot', t: 0, frame: 0, player: null, guide: null, moveTarget: null, auto: null, prompt: null, cine: false, ps: null, stationK: -1 };
const PORTRAIT = {};
const FX = (() => {
  const MAX = 600, pos = new Float32Array(MAX * 3), col = new Float32Array(MAX * 3), base = new Float32Array(MAX * 3), vel = new Float32Array(MAX * 3), life = new Float32Array(MAX), span = new Float32Array(MAX);
  const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.13, map: DOT_TEX, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  pts.frustumCulled = false; scene.add(pts); let head = 0, alive = 0;
  function burst(x, y, z, n, color, speed = 2.6) {
    const c = new THREE.Color(color);
    for (let i = 0; i < n; i++) { const k = head; head = (head + 1) % MAX; pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z;
      const a = Math.random() * 6.283, u = rand(-0.2, 1), r = Math.sqrt(1 - u * u), s = speed * rand(0.4, 1);
      vel[k * 3] = Math.cos(a) * r * s; vel[k * 3 + 1] = u * s + 1.2; vel[k * 3 + 2] = Math.sin(a) * r * s;
      base[k * 3] = c.r; base[k * 3 + 1] = c.g; base[k * 3 + 2] = c.b; life[k] = span[k] = rand(0.7, 1.5); }
    alive = 2;
  }
  function update(dt) {
    if (alive <= 0) return; let any = false;
    for (let k = 0; k < MAX; k++) {
      if (life[k] <= 0) { col[k * 3] = col[k * 3 + 1] = col[k * 3 + 2] = 0; continue; }
      any = true; life[k] -= dt; vel[k * 3 + 1] -= dt * 3; const d = Math.exp(-1.6 * dt);
      for (let j = 0; j < 3; j++) { vel[k * 3 + j] *= d; pos[k * 3 + j] += vel[k * 3 + j] * dt; }
      const f = Math.max(0, life[k] / span[k]); col[k * 3] = base[k * 3] * f; col[k * 3 + 1] = base[k * 3 + 1] * f; col[k * 3 + 2] = base[k * 3 + 2] * f;
    }
    geo.attributes.position.needsUpdate = true; geo.attributes.color.needsUpdate = true; if (!any) alive--;
  }
  return { burst, update };
})();
const Confetti = (() => {
  const N = 220, im = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.07, 0.12), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }), N);
  im.frustumCulled = false; im.visible = false; scene.add(im);
  const P = [], cols = [0xeed49a, 0x8ddacb, 0xf0b3aa, 0x9fe0c1, 0xffffff], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), one = V3(1, 1, 1), p = V3(); let left = 0;
  for (let i = 0; i < N; i++) im.setColorAt(i, new THREE.Color(cols[i % cols.length]));
  function fire(c) { im.visible = true; left = 7; for (let i = 0; i < N; i++) P[i] = { x: c.x + rand(-4, 4), y: c.y + rand(3, 6.5), z: c.z + rand(-4, 4), vx: rand(-0.5, 0.5), vz: rand(-0.5, 0.5), vy: rand(-1.2, -0.4), r: rand(0, 6), s: rand(2, 7) }; }
  function update(dt) {
    if (!im.visible) return; left -= dt; if (left <= 0) { im.visible = false; return; }
    P.forEach((o, i) => { o.x += o.vx * dt; o.z += o.vz * dt; o.y += o.vy * dt; o.r += o.s * dt; if (o.y < 0.02) o.y = 0.02;
      e.set(o.r, o.r * 0.7, o.r * 0.3); q.setFromEuler(e); p.set(o.x + Math.sin(o.r) * 0.1, o.y, o.z); m.compose(p, q, one); im.setMatrixAt(i, m); });
    im.instanceMatrix.needsUpdate = true;
  }
  return { fire, update };
})();
const Beacon = (() => {
  const g = new THREE.Group(); scene.add(g); g.visible = false;
  const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.15, 0), new THREE.MeshStandardMaterial({ color: 0x3a2a0a, emissive: 0xeed49a, emissiveIntensity: 2.6 })); gem.scale.set(1, 1.5, 1); g.add(gem);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.16, 3, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xeed49a, map: BEAM_TEX, transparent: true, opacity: 0.32, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  beam.position.y = -1.6; g.add(beam);
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.42, 40), new THREE.MeshBasicMaterial({ color: 0xeed49a, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; scene.add(ring); ring.visible = false;
  const tgt = V3(); let has = false;
  function set(o) { if (!o) { g.visible = ring.visible = false; has = false; return; } if (!has) g.position.set(o.x, o.y, o.z); tgt.set(o.x, o.y, o.z); g.visible = ring.visible = true; has = true; beam.scale.y = o.y / 3; beam.position.y = -o.y / 2; }
  function update(dt, t) { if (!has) return; g.position.x = damp(g.position.x, tgt.x, 6, dt); g.position.z = damp(g.position.z, tgt.z, 6, dt); g.position.y = tgt.y + Math.sin(t * 2.4) * 0.08; gem.rotation.y += dt * 2;
    ring.position.set(g.position.x, 0.025, g.position.z); const s = 1 + (t * 0.8 % 1) * 0.7; ring.scale.set(s, s, s); ring.material.opacity = 0.75 * (1 - (t * 0.8 % 1)); }
  return { set, update };
})();

const Cam = { yaw: 0, pitch: 0.9, dist: 11.5, tYaw: 0, tPitch: 0.9, tDist: 11.5, target: V3(0, 1, 0), pos: V3(0, 8, 14), look: V3(0, 1, 0), shot: null, offset: 0, tOffset: 0 };
const _dp = V3(), _dl = V3();
function updateCamera(dt) {
  Cam.yaw = angleDamp(Cam.yaw, Cam.tYaw, 9, dt); Cam.pitch = damp(Cam.pitch, Cam.tPitch, 9, dt); Cam.dist = damp(Cam.dist, Cam.tDist, 7, dt);
  let k = 9;
  if (Cam.shot) { const s = typeof Cam.shot === 'function' ? Cam.shot(G.t) : Cam.shot; _dp.copy(s.pos); _dl.copy(s.look); k = s.k || 3; }
  else if (G.player) {
    const P = G.player.pos, la = 1.7; Cam.target.x = damp(Cam.target.x, P.x - Math.sin(Cam.yaw) * la, 8, dt); Cam.target.z = damp(Cam.target.z, P.z - Math.cos(Cam.yaw) * la, 8, dt); Cam.target.y = 1.0;
    const cp = Math.cos(Cam.pitch); _dp.set(Cam.target.x + Math.sin(Cam.yaw) * cp * Cam.dist, Cam.target.y + Math.sin(Cam.pitch) * Cam.dist, Cam.target.z + Math.cos(Cam.yaw) * cp * Cam.dist); _dl.copy(Cam.target);
  }
  const a = 1 - Math.exp(-k * dt); Cam.pos.lerp(_dp, a); Cam.look.lerp(_dl, a);
  camera.position.copy(Cam.pos); camera.lookAt(Cam.look);
  Cam.offset = damp(Cam.offset, Cam.tOffset, 5, dt);
  if (Math.abs(Cam.offset) > 0.5) camera.setViewOffset(innerWidth, innerHeight, Cam.offset, 0, innerWidth, innerHeight);
  else if (camera.view && camera.view.enabled) camera.clearViewOffset();
}
function snapCamera() { Cam.yaw = Cam.tYaw; Cam.pitch = Cam.tPitch; Cam.dist = Cam.tDist; if (G.player) Cam.target.set(G.player.pos.x - Math.sin(Cam.yaw) * 1.7, 1, G.player.pos.z - Math.cos(Cam.yaw) * 1.7); Cam.shot = null; for (let i = 0; i < 60; i++) updateCamera(0.05); }
function shotActor(a) {
  const sc = a.spec.scale || 1, hx = a.pos.x, hy = 1.3 * sc, hz = a.pos.z, o = G.player && G.player !== a ? G.player.pos : null;
  let dx = o ? o.x - hx : 0, dz = o ? o.z - hz : 0, d = Math.hypot(dx, dz);
  if (!o || d < 0.3 || d > 6) { const fx = Math.sin(a.heading), fz = Math.cos(a.heading); return { pos: V3(hx + fx * 3.4 + fz * 0.8, hy + 1.1, hz + fz * 3.4 - fx * 0.8), look: V3(hx, hy - 0.05, hz), k: 3 }; }
  dx /= d; dz /= d; const mx = hx + dx * d * 0.4, mz = hz + dz * d * 0.4, dist = 3.3 + d * 0.5;
  let nx = -dz, nz = dx; const c1 = (mx + nx * dist) ** 2 + (mz + nz * dist) ** 2, c2 = (mx - nx * dist) ** 2 + (mz - nz * dist) ** 2; if (c2 < c1) { nx = -nx; nz = -nz; }
  return { pos: V3(mx + nx * dist + dx * 1.3, hy + 1.15, mz + nz * dist + dz * 1.3), look: V3(mx, hy - 0.1, mz), k: 3 };
}
const orbitShot = (cx, cz, r, h, speed, t0 = G.t, a0 = 0.5) => t => { const a = a0 + (t - t0) * speed; return { pos: V3(cx + Math.sin(a) * r, h, cz + Math.cos(a) * r), look: V3(cx, 1.3, cz), k: 1.8 }; };
const baseDist = () => innerWidth / innerHeight < 0.8 ? 16 : innerWidth / innerHeight < 1.2 ? 13.5 : 11.5;
const sideOffset = () => innerWidth > 900 ? Math.min(innerWidth * 0.62, 940) / 2 : 0;
function updateWalls(dt) {
  const L = G.level; if (!L) return;
  const fx = Cam.look.x - Cam.pos.x, fz = Cam.look.z - Cam.pos.z, fl = Math.hypot(fx, fz) || 1;
  for (const side of ['N', 'S', 'E', 'W']) {
    const n = SIDES[side].n, dot = (n[0] * fx + n[1] * fz) / fl;
    const out = side === 'N' ? Cam.pos.z < -L.D / 2 : side === 'S' ? Cam.pos.z > L.D / 2 : side === 'W' ? Cam.pos.x < -L.W / 2 : Cam.pos.x > L.W / 2;
    const a = L.sideAlpha[side] = damp(L.sideAlpha[side], dot > 0.28 || out ? 0.08 : 1, 7, dt);
    for (const m of L.sideMats[side]) {
      const tr = m.userData.baseTransparent || a < 0.985;
      if (m.transparent !== tr) { m.transparent = tr; m.needsUpdate = true; }
      m.opacity = m.userData.baseOpacity * a; m.depthWrite = a > 0.6 ? m.userData.baseDepthWrite : false;
    }
  }
}

/* ════════════════════════════════════════════════════════════════════════
   18. INPUT — keyboard, mouse (drag to orbit, click to move), touch joystick
   ════════════════════════════════════════════════════════════════════════ */
const keys = new Set(), joy = { x: 0, y: 0, id: null, cx: 0, cy: 0 };
let drag = null, hoverT = 0;
const uiOpen = () => !$('#dialog').hidden || !$('#panel-wrap').hidden || !$('#title').hidden;
const canControl = () => G.mode === 'play' && !G.cine && !uiOpen();
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input,select,textarea')) return;
  const k = e.key.toLowerCase();
  if (!$('#dialog').hidden) { if ([' ', 'enter', 'e'].includes(k)) { e.preventDefault(); Dlg.advance(); } else if (k === 'escape') Dlg.skip(); return; }
  if (!$('#panel-wrap').hidden) { if (k === 'escape') { e.preventDefault(); if (Panel.kind !== 'create') closePanel(); } return; }
  if (G.mode !== 'play' || G.cine) return;
  if ([' ', 'enter', 'e'].includes(k)) { e.preventDefault(); if (G.prompt) interact(G.prompt); return; }
  if (k === 'j') return openNotes(); if (k === 'escape') return openSettings();
  if (k.startsWith('arrow')) e.preventDefault();
  keys.add(k);
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
addEventListener('blur', () => { keys.clear(); joy.id = null; joy.x = joy.y = 0; $('#joy').hidden = true; });
const cv = renderer.domElement;
cv.addEventListener('pointerdown', e => {
  Sound.ensure();
  if (G.mode !== 'play') return;
  if (e.pointerType === 'touch' && canControl() && e.clientX < innerWidth * 0.45 && e.clientY > innerHeight * 0.38 && joy.id === null) {
    joy.id = e.pointerId; joy.cx = e.clientX; joy.cy = e.clientY; const j = $('#joy'); j.hidden = false; j.style.left = e.clientX + 'px'; j.style.top = e.clientY + 'px'; j.firstChild.style.transform = '';
    try { cv.setPointerCapture(e.pointerId); } catch (_) {} return;
  }
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now(), moved: false };
  try { cv.setPointerCapture(e.pointerId); } catch (_) {}
});
cv.addEventListener('pointermove', e => {
  if (e.pointerId === joy.id) { let dx = e.clientX - joy.cx, dy = e.clientY - joy.cy; const d = Math.hypot(dx, dy), m = 52; if (d > m) { dx *= m / d; dy *= m / d; }
    joy.x = dx / m; joy.y = dy / m; $('#joy').firstChild.style.transform = `translate(${dx}px,${dy}px)`; return; }
  if (drag && e.pointerId === drag.id) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 7) drag.moved = true;
    if (drag.moved && !Cam.shot) { Cam.tYaw -= dx * 0.0062; Cam.tPitch = clamp(Cam.tPitch + dy * 0.0042, 0.42, 1.25); }
    drag.x = e.clientX; drag.y = e.clientY; return;
  }
  if (e.pointerType === 'mouse' && performance.now() - hoverT > 60) { hoverT = performance.now(); cv.style.cursor = canControl() && hitInter(e.clientX, e.clientY) ? 'pointer' : ''; }
});
const endPtr = e => {
  if (e.pointerId === joy.id) { joy.id = null; joy.x = joy.y = 0; $('#joy').hidden = true; return; }
  if (drag && e.pointerId === drag.id) { const click = !drag.moved && performance.now() - drag.t < 650; drag = null; if (click && e.type === 'pointerup') clickAt(e.clientX, e.clientY); }
};
cv.addEventListener('pointerup', endPtr); cv.addEventListener('pointercancel', endPtr);
cv.addEventListener('wheel', e => { e.preventDefault(); Cam.tDist = clamp(Cam.tDist * Math.exp(e.deltaY * 0.0012), 6, 19); }, { passive: false });
cv.addEventListener('contextmenu', e => e.preventDefault());
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), ground = new THREE.Plane(V3(0, 1, 0), 0);
function pick(x, y) { ndc.set(x / innerWidth * 2 - 1, -(y / innerHeight) * 2 + 1); ray.setFromCamera(ndc, camera); }
function hitInter(x, y) {
  const L = G.level; if (!L) return null; pick(x, y);
  for (const it of L.inter) if (it.dynamic && it._hit) { it._hit.position.set(it.x, (it.hh || 2) / 2, it.z); it._hit.updateMatrixWorld(); }
  const hit = ray.intersectObjects(L.hits, false).find(h => { const it = h.object.userData.inter; return !(it.hidden && it.hidden()); });
  return hit ? hit.object.userData.inter : null;
}
function clickAt(x, y) {
  if (!canControl()) return;
  const L = G.level, P = G.player, it = hitInter(x, y);
  if (it) { if (Math.hypot(it.x - P.pos.x, it.z - P.pos.z) <= it.r) { interact(it); return; } G.auto = it; G.moveTarget = approachPoint(it); return; }
  pick(x, y); const p = V3();
  if (ray.ray.intersectPlane(ground, p)) { G.auto = null; G.moveTarget = { x: clamp(p.x, -L.W / 2 + 0.4, L.W / 2 - 0.4), z: clamp(p.z, -L.D / 2 + 0.4, L.D / 2 - 0.4) }; FX.burst(G.moveTarget.x, 0.08, G.moveTarget.z, 10, 0xeed49a, 0.8); }
}
function approachPoint(it) {
  if (it.ax !== undefined) return { x: it.ax, z: it.az };
  const P = G.player.pos, dx = P.x - it.x, dz = P.z - it.z, d = Math.hypot(dx, dz) || 1, r = it.kind === 'station' ? 0 : Math.min(it.r * 0.55, 0.95);
  return { x: it.x + dx / d * r, z: it.z + dz / d * r };
}
function interact(it) { if (!it || (it.hidden && it.hidden())) return; G.moveTarget = null; G.auto = null; G.player.face(it.hx ?? it.x, it.hz ?? it.z); Sound.sfx('click'); it.act(); }

/* ════════════════════════════════════════════════════════════════════════
   19. MOVEMENT AND COLLISION
   ════════════════════════════════════════════════════════════════════════ */
function collide(x, z, r, L, actors = true) {
  for (let pass = 0; pass < 3; pass++) {
    for (const b of L.colliders) {
      const cx = clamp(x, b.minX, b.maxX), cz = clamp(z, b.minZ, b.maxZ), dx = x - cx, dz = z - cz, d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 > 1e-8) { const d = Math.sqrt(d2); x = cx + dx / d * r; z = cz + dz / d * r; }
      else { const pl = x - b.minX, pr = b.maxX - x, pt = z - b.minZ, pb = b.maxZ - z, m = Math.min(pl, pr, pt, pb);
        if (m === pl) x = b.minX - r; else if (m === pr) x = b.maxX + r; else if (m === pt) z = b.minZ - r; else z = b.maxZ + r; }
    }
    const circ = L.circles.concat(actors ? Object.values(L.actors).filter(a => !a.busy).map(a => ({ x: a.pos.x, z: a.pos.z, r: 0.3 })) : []);
    for (const c of circ) { const dx = x - c.x, dz = z - c.z, d = Math.hypot(dx, dz), R = r + c.r; if (d < R && d > 1e-6) { x = c.x + dx / d * R; z = c.z + dz / d * R; } }
  }
  return [x, z];
}
let stepAcc = 0, stuckT = 0;
function updatePlayer(dt) {
  const P = G.player, L = G.level; let ix = 0, iz = 0;
  if (canControl()) {
    if (keys.has('w') || keys.has('arrowup')) iz -= 1; if (keys.has('s') || keys.has('arrowdown')) iz += 1;
    if (keys.has('a') || keys.has('arrowleft')) ix -= 1; if (keys.has('d') || keys.has('arrowright')) ix += 1;
    ix += joy.x; iz += joy.y;
  }
  let len = Math.hypot(ix, iz), wx = 0, wz = 0, mag = 0;
  if (len > 0.12) {
    G.moveTarget = null; G.auto = null; if (len > 1) { ix /= len; iz /= len; len = 1; }
    const fx = -Math.sin(Cam.yaw), fz = -Math.cos(Cam.yaw), rx = Math.cos(Cam.yaw), rz = -Math.sin(Cam.yaw);
    wx = rx * ix - fx * iz; wz = rz * ix - fz * iz; const wl = Math.hypot(wx, wz) || 1; wx /= wl; wz /= wl; mag = len;
  } else if (G.moveTarget && canControl()) {
    if (G.auto && Math.hypot(G.auto.x - P.pos.x, G.auto.z - P.pos.z) < G.auto.r * 0.85) { const it = G.auto; G.auto = null; G.moveTarget = null; interact(it); }
    else { const dx = G.moveTarget.x - P.pos.x, dz = G.moveTarget.z - P.pos.z, d = Math.hypot(dx, dz);
      if (d < 0.12) { G.moveTarget = null; if (G.auto) { const it = G.auto; G.auto = null; interact(it); } } else { wx = dx / d; wz = dz / d; mag = Math.min(1, d / 0.6 + 0.35); } }
  }
  const run = keys.has('shift') ? 1.5 : 1, sp = 4.3 * run * mag;
  P.vx = damp(P.vx || 0, wx * sp, 12, dt); P.vz = damp(P.vz || 0, wz * sp, 12, dt);
  const ox = P.pos.x, oz = P.pos.z; const [nx, nz] = collide(ox + P.vx * dt, oz + P.vz * dt, 0.34, L);
  P.pos.x = nx; P.pos.z = nz;
  const moved = Math.hypot(nx - ox, nz - oz) / Math.max(dt, 1e-4);
  P.speed = moved; if (moved > 0.4) P.targetHeading = Math.atan2(nx - ox, nz - oz);
  if (G.moveTarget && mag > 0 && moved < 0.25) { stuckT += dt; if (stuckT > 0.6) { G.moveTarget = null; G.auto = null; stuckT = 0; } } else stuckT = 0;
  stepAcc += moved * dt; if (stepAcc > 0.62) { stepAcc = 0; Sound.sfx('step'); }
  P.animate(dt, G.t);
}
function updateGuide(dt) {
  const g = G.guide, P = G.player, L = G.level; if (!g) return;
  if (g.scripted || !P || G.mode !== 'play') { g.update(dt, G.t); return; }
  const tx = P.pos.x - Math.sin(P.heading) * 1.35 + Math.cos(P.heading) * 0.85, tz = P.pos.z - Math.cos(P.heading) * 1.35 - Math.sin(P.heading) * 0.85;
  const dx = tx - g.pos.x, dz = tz - g.pos.z, d = Math.hypot(dx, dz), pd = Math.hypot(P.pos.x - g.pos.x, P.pos.z - g.pos.z);
  if (pd > 9) { const [x, z] = collide(tx, tz, 0.3, L, false); g.place(x, z, P.heading); }
  else if (d > 0.45 && pd > 1.3) { const sp = Math.min(6.4, d * 2.4 + 0.6); const [x, z] = collide(g.pos.x + dx / d * sp * dt, g.pos.z + dz / d * sp * dt, 0.3, L, false); g.speed = Math.hypot(x - g.pos.x, z - g.pos.z) / dt; g.pos.x = x; g.pos.z = z; g.targetHeading = Math.atan2(dx, dz); }
  else { g.speed = damp(g.speed, 0, 10, dt); if (pd < 5) g.face(P.pos.x, P.pos.z); }
  g.animate(dt, G.t);
}
function updateNPCs(dt) {
  const L = G.level, P = G.player;
  for (const a of Object.values(L.actors)) {
    if (!a.busy && !a.sit && P) { const d = Math.hypot(P.pos.x - a.pos.x, P.pos.z - a.pos.z); if (d < 3.6 || a.talking) a.face(P.pos.x, P.pos.z); else if (a.restHeading !== null) a.targetHeading = a.restHeading; }
    a.update(dt, G.t);
    const d = P ? Math.hypot(P.pos.x - a.pos.x, P.pos.z - a.pos.z) : 99; a.tag.alpha = d < 6.5 ? 1 : 0;
  }
  if (G.guide && P) { const d = Math.hypot(P.pos.x - G.guide.pos.x, P.pos.z - G.guide.pos.z); G.guide.tag.alpha = d < 4 && G.guide.root.visible ? 0.95 : 0; }
  if (P) P.tag.alpha = 0;
}
function pathAround(from, to) {
  const [ax, az] = from, [bx, bz] = to, dx = bx - ax, dz = bz - az, len2 = dx * dx + dz * dz || 1, t = clamp(-(ax * dx + az * dz) / len2, 0, 1), cx = ax + dx * t, cz = az + dz * t, d = Math.hypot(cx, cz);
  if (d < 2.0 && t > 0.03 && t < 0.97) { const l = Math.sqrt(len2), nx = d > 0.05 ? cx / d : -dz / l, nz = d > 0.05 ? cz / d : dx / l; return [[nx * 2.5, nz * 2.5], [bx, bz]]; }
  return [[bx, bz]];
}

/* ════════════════════════════════════════════════════════════════════════
   20. HUD — player card, case header, quest, prompt, waypoint, minimap, toasts
   ════════════════════════════════════════════════════════════════════════ */
function toast(msg, kind = '') {
  const box = $('#toasts'), el = document.createElement('div'); el.className = 'toast ' + kind; el.textContent = msg; box.appendChild(el);
  while (box.children.length > 4) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 420); }, kind === 'level' ? 3400 : 2500);
}
function refreshPlayerTag() { if (G.player) Labels.set(G.player.tag, 'lbl-tag me', tagHTML(S.name, rankOf(S.xp).title)); }
function updateHUD() {
  const r = rankOf(S.xp);
  $('#hud-name').textContent = S.name; $('#hud-rank').textContent = `Lv.${r.lv}　${r.title}`;
  $('#hud-xp').style.width = (r.next ? (S.xp - r.base) / (r.next - r.base) * 100 : 100) + '%';
  $('#hud-xptext').textContent = r.next ? `${S.xp} / ${r.next} XP` : `${S.xp} XP · 最高階級`;
  if (PORTRAIT.player) $('#hud-avatar').src = PORTRAIT.player;
  const done = S.closed || [];
  $('#hud-medals').innerHTML = HALLS.map(H => {
    const n = H.doors.filter(q => QUESTS[q]).length, k = H.doors.filter(q => done.includes(q)).length;
    return `<span class="medal-chip ${n && k === n ? 'on' : ''}" title="${esc(H.name)}　${k} / ${n}">${k || '·'}</span>`;
  }).join('');
  const Q = G.level && G.level.quest, hc = $('#hud-case');
  if (Q) {
    const p = questProg(Q.id), slots = Q.board.slots, left = slots.filter(s => !p.slots[s.id]).length;
    hc.hidden = false;
    hc.innerHTML = `<small>${esc((HALLS.find(h => h.doors.includes(Q.id)) || {}).name || '')}　·　剩 ${purse(Q, p)} 點</small>` +
      `<b>${esc(Q.title)}</b><div class="pips">${slots.map(s => `<i class="${p.slots[s.id] ? 'done' : ''}"></i>`).join('')}</div>`;
    $('#notes-count').textContent = p.runs.length;
  } else { hc.hidden = true; $('#notes-count').textContent = done.length; }
  $('#btn-home').hidden = !(G.quest || G.hall != null);
  $('#quest').innerHTML = questHTML();
}
/* The line under the compass: what to do next, in the player's own terms. */
function questHTML() {
  const L = G.level; if (!L) return '';
  if (L.quest) {
    const Q = L.quest, p = questProg(Q.id);
    const slot = Q.board.slots.find(s => !p.slots[s.id]);
    if (!slot) return `<small>已交代</small><b>${esc(Q.client.name)}的問題都回答了</b>`;
    return `<small>${esc(Q.families[slot.family].ask)}</small>` +
      `<b>剩 ${purse(Q, p)} 點　·　跑過 ${p.runs.length} 張單子</b>`;
  }
  if (L.hi != null) {
    const H = HALLS[L.hi], done = S.closed || [];
    const left = H.doors.filter(q => QUESTS[q] && !done.includes(q));
    return `<small>${esc(H.name)}</small><b>${left.length ? `還有 ${left.length} 扇門沒交代` : '這個廳都交代完了'}</b>`;
  }
  const done = (S.closed || []).length, all = Object.keys(QUESTS).length;
  return `<small>證據之廳</small><b>${done} / ${all} 件已交代</b>`;
}
/* Where the gold marker points: the next thing actually worth doing. */
function objective() {
  const L = G.level; if (!L) return null;
  if (L.quest) {
    // Inside a room nothing is marked. Which thing to look at next is the
    // question the room is asking, so the game does not answer it.
    return null;
  }
  if (L.doors) {
    const done = S.closed || [];
    const k = L.doors.findIndex(d => d.ready && !done.includes(d.qid));
    if (k < 0) return null;
    const it = L.inter.find(x => x.id === 'door' + k);
    return it ? { x: it.x, y: 0.9, z: it.z + 0.5 } : null;
  }
  if (L.halls) {
    const done = S.closed || [];
    const k = L.halls.findIndex(h => h.H.doors.some(q => QUESTS[q] && !done.includes(q)));
    if (k < 0) return null;
    const it = L.inter.find(x => x.id === 'hall' + k);
    return it ? { x: it.x, y: 0.9, z: it.z * 0.86 } : null;
  }
  return null;
}
const _v = V3();
function project(x, y, z) { _v.set(x, y, z).project(camera); return { x: (_v.x + 1) / 2 * innerWidth, y: (1 - _v.y) / 2 * innerHeight, behind: _v.z > 1 }; }
function promptLabel(it) {
  if (it.kind === 'door' && it.shut) return { text: `${it.label()}　·　還在寫`, locked: true };
  return { text: `${it.verb}　${it.label()}`, locked: false };
}
let lastPrompt = null;
function updateInteract() {
  const P = G.player, L = G.level, el = $('#prompt'); let best = null, bd = 1e9;
  if (canControl() && P) for (const it of L.inter) { if (it.hidden && it.hidden()) continue; const d = Math.hypot(it.x - P.pos.x, it.z - P.pos.z) + (it.id === 'guide' ? 0.6 : 0); if (d < it.r && d < bd) { best = it; bd = d; } }
  G.prompt = best;
  const act = $('#act');
  if (!best) { el.hidden = true; lastPrompt = null; if (IS_TOUCH) { act.disabled = true; act.textContent = '調查'; } return; }
  if (lastPrompt !== best) { const lb = promptLabel(best); el.innerHTML = (IS_TOUCH ? '' : '<kbd>E</kbd> ') + esc(lb.text); el.classList.toggle('locked', lb.locked); lastPrompt = best; if (IS_TOUCH) { act.disabled = false; act.textContent = best.verb; } }
  const s = project(best.x, best.y, best.z);
  el.hidden = s.behind; el.style.left = clamp(s.x, 120, innerWidth - 120) + 'px'; el.style.top = clamp(s.y, 90, innerHeight - 20) + 'px';
}
$('#prompt').addEventListener('click', () => { if (G.prompt && canControl()) interact(G.prompt); });
$('#act').addEventListener('click', () => { if (G.prompt && canControl()) interact(G.prompt); });
function updateWaypoint() {
  const o = uiOpen() ? null : objective(), el = $('#waypoint'); Beacon.set(o);
  if (!o || !G.player || uiOpen()) { el.hidden = true; return; }
  const s = project(o.x, o.y, o.z), m = 60, on = !s.behind && s.x > m && s.x < innerWidth - m && s.y > m && s.y < innerHeight - m;
  if (on) { el.hidden = true; return; }
  let dx = s.x - innerWidth / 2, dy = s.y - innerHeight / 2; if (s.behind) { dx = -dx; dy = -dy; }
  const k = Math.min((innerWidth / 2 - m) / Math.abs(dx || 1e-3), (innerHeight / 2 - m) / Math.abs(dy || 1e-3));
  el.hidden = false; el.style.left = innerWidth / 2 + dx * k + 'px'; el.style.top = innerHeight / 2 + dy * k + 'px';
  el.firstChild.style.transform = `rotate(${Math.atan2(dy, dx)}rad)`;
  el.lastChild.textContent = `${Math.round(Math.hypot(o.x - G.player.pos.x, o.z - G.player.pos.z))} m`;
}
const mm = $('#minimap'), mx = mm.getContext('2d');
function drawMinimap() {
  const L = G.level; if (!L || !G.player) return;
  const w = mm.width, h = mm.height, s = Math.min((w - 36) / L.W, (h - 36) / L.D), X = x => w / 2 + x * s, Y = z => h / 2 + z * s;
  mx.clearRect(0, 0, w, h);
  mx.fillStyle = 'rgba(141,218,203,.06)'; mx.strokeStyle = 'rgba(175,196,189,.55)'; mx.lineWidth = 2;
  mx.fillRect(X(-L.W / 2), Y(-L.D / 2), L.W * s, L.D * s); mx.strokeRect(X(-L.W / 2), Y(-L.D / 2), L.W * s, L.D * s);
  mx.fillStyle = 'rgba(175,196,189,.22)';
  for (const r of L.mapRects) { if (r.round) { mx.beginPath(); mx.arc(X((r.minX + r.maxX) / 2), Y((r.minZ + r.maxZ) / 2), (r.maxX - r.minX) / 2 * s, 0, 7); mx.fill(); } else mx.fillRect(X(r.minX), Y(r.minZ), (r.maxX - r.minX) * s, (r.maxZ - r.minZ) * s); }
  const pulse = 0.5 + 0.5 * Math.sin(G.t * 4);
  if (L.case) {
    L.stations.forEach(st => { mx.beginPath(); mx.arc(X(st.front[0]), Y(st.front[1]), 7, 0, 7);
      mx.fillStyle = st.status === 'done' ? '#eed49a' : st.status === 'active' ? `rgba(141,218,203,${0.5 + pulse * 0.5})` : 'rgba(127,154,146,.5)'; mx.fill(); });
    L.pickups.forEach(p => { if (p.taken) return; mx.save(); mx.translate(X(p.x), Y(p.z - 0.6)); mx.rotate(Math.PI / 4); mx.fillStyle = L.world.css; mx.fillRect(-4, -4, 8, 8); mx.restore(); });
    L.pins.forEach(p => { mx.strokeStyle = p.found ? 'rgba(238,212,154,.4)' : `rgba(238,212,154,${0.55 + pulse * 0.45})`; mx.lineWidth = 3; mx.beginPath(); mx.arc(X(p.pin.x * 0.93), Y(p.pin.z * 0.93), 6, 0, 7); mx.stroke(); if (!p.found) { mx.fillStyle = mx.strokeStyle; mx.beginPath(); mx.arc(X(p.pin.x * 0.93), Y(p.pin.z * 0.93), 2.5, 0, 7); mx.fill(); } });
    for (const a of Object.values(L.actors)) { mx.fillStyle = '#d9cbb5'; mx.beginPath(); mx.arc(X(a.pos.x), Y(a.pos.z), 4, 0, 7); mx.fill(); }
  } else if (L.doors) {
    const done = S.closed || [];
    L.doors.forEach((d, i) => { const it = L.inter.find(x => x.id === 'door' + i); if (!it) return;
      const dx = X(it.x), ok = done.includes(d.qid);
      mx.fillStyle = !d.ready ? '#4a4a44' : ok ? '#eed49a' : HALLS[L.hi].css;
      mx.fillRect(dx - 1.1 * s, Y(-L.D / 2) + 1, 2.2 * s, 6);
      if (d.ready && !ok) { mx.strokeStyle = HALLS[L.hi].css; mx.lineWidth = 2.5;
        mx.beginPath(); mx.arc(dx, Y(-L.D / 2 + 1.35), 7 + pulse * 3, 0, 7); mx.stroke(); } });
  } else if (L.halls) {
    const done = S.closed || [];
    L.halls.forEach((h, i) => { const it = L.inter.find(x => x.id === 'hall' + i); if (!it) return;
      const n = h.H.doors.filter(q => QUESTS[q]).length, k = h.H.doors.filter(q => done.includes(q)).length;
      mx.fillStyle = n && k === n ? '#eed49a' : h.H.css;
      mx.fillRect(X(h.x != null ? h.x : it.x) - 1.3 * s, Y(it.z) - 3, 2.6 * s, 6); });
  } else if (L.things) {
    L.things.forEach(th => {
      mx.fillStyle = 'rgba(217,203,181,.75)';
      mx.beginPath(); mx.arc(X(th.lp.x), Y(th.lp.z), 3.2, 0, 7); mx.fill(); });
    for (const a of Object.values(L.actors)) { mx.fillStyle = '#d9cbb5'; mx.beginPath(); mx.arc(X(a.pos.x), Y(a.pos.z), 4, 0, 7); mx.fill(); }
  }
  mx.fillStyle = '#eed49a'; mx.fillRect(X(-1), Y(L.D / 2) - 5, 2 * s, 5);
  const o = objective(); if (o) { mx.strokeStyle = '#eed49a'; mx.lineWidth = 2.5; mx.beginPath(); mx.arc(X(o.x), Y(o.z), 9 + pulse * 3, 0, 7); mx.stroke(); }
  if (G.guide) { mx.fillStyle = '#8ddacb'; mx.beginPath(); mx.arc(X(G.guide.pos.x), Y(G.guide.pos.z), 4.5, 0, 7); mx.fill(); }
  const P = G.player.pos; mx.save(); mx.translate(X(P.x), Y(P.z));
  mx.rotate(-Cam.yaw); mx.fillStyle = 'rgba(238,212,154,.16)'; mx.beginPath(); mx.moveTo(0, 0); mx.arc(0, 0, 34, -Math.PI / 2 - 0.5, -Math.PI / 2 + 0.5); mx.closePath(); mx.fill(); mx.rotate(Cam.yaw);
  mx.rotate(Math.PI - G.player.heading); mx.fillStyle = '#ffffff'; mx.strokeStyle = '#0a1e20'; mx.lineWidth = 2; mx.beginPath(); mx.moveTo(0, -9); mx.lineTo(6.5, 7); mx.lineTo(-6.5, 7); mx.closePath(); mx.fill(); mx.stroke(); mx.restore();
}

/* ════════════════════════════════════════════════════════════════════════
   21. DIALOGUE
   ════════════════════════════════════════════════════════════════════════ */
const Dlg = { lines: [], i: 0, shown: 0, full: '', typing: false, resolve: null, opts: {}, actor: null,
  advance() { if (this.typing) { this.shown = this.full.length; this.typing = false; $('#dlg-text').textContent = this.full; return; } this.i++; if (this.i >= this.lines.length) this.end(); else this.show(); },
  skip() { Voice.stop(); this.i = this.lines.length; this.end(); },
  end() { Voice.stop(); $('#dialog').hidden = true; if (this.actor) this.actor.talking = false; this.actor = null; if (!this.opts.keepShot) Cam.shot = null; const r = this.resolve; this.resolve = null; r && r(); },
  show() {
    const ln = this.lines[this.i], sp = speakerInfo(ln.who); if (ln.who === 'examine') sp.name = ln.title;
    if (this.actor) this.actor.talking = false; this.actor = sp.actor; if (sp.actor) sp.actor.talking = true;
    const img = $('#dlg-img'); img.src = sp.img || ''; img.className = ln.who === 'guide' ? 'guide-crop' : ''; img.alt = sp.name;
    $('#dlg-name').textContent = sp.name; $('#dlg-role').textContent = sp.role;
    const pl = $('#dlg-place'); pl.hidden = !ln.place; pl.textContent = ln.place ? (ln.place.startsWith('✦') ? ln.place : '✦ ' + ln.place) : '';
    $('#dlg-count').textContent = this.lines.length > 1 ? `${this.i + 1} / ${this.lines.length}` : '';
    this.full = ln.text; this.shown = 0; this.typing = true; $('#dlg-text').textContent = '';
    if (ln.cam !== false && sp.actor && G.level) Cam.shot = shotActor(sp.actor);
    if (sp.actor && G.player && sp.actor !== G.player) sp.actor.face(G.player.pos.x, G.player.pos.z);
    Voice.speak(ln.text, ln.who === 'examine' ? 'examine' : ln.who);
  },
  tick(dt) { if (!this.typing) return; this.shown += dt * 40; const n = Math.min(this.full.length, Math.floor(this.shown)); $('#dlg-text').textContent = this.full.slice(0, n); if (n >= this.full.length) this.typing = false; },
};
$('#dialog').addEventListener('click', e => { if (e.target.closest('#dlg-skip')) { e.stopPropagation(); Dlg.skip(); return; } Dlg.advance(); });
function say(lines, opts = {}) {
  return new Promise(res => { if (!lines.length) return res(); Dlg.lines = lines; Dlg.i = 0; Dlg.opts = opts; Dlg.resolve = res; $('#dialog').hidden = false; G.moveTarget = null; G.auto = null; Dlg.show(); });
}
const MAG_ICON = 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" fill="#16393a"/><circle cx="42" cy="42" r="20" fill="none" stroke="#eed49a" stroke-width="7"/><path d="M57 57l17 17" stroke="#eed49a" stroke-width="9" stroke-linecap="round"/></svg>');
function speakerInfo(key) {
  if (key === 'guide') return { name: '小晴', role: '偵探嚮導', img: PORTRAIT.guide, actor: G.guide, pitch: 1.22 };
  if (key === 'examine') return { name: '', role: '查看', img: MAG_ICON, actor: null, pitch: 1.1 };
  const Q = G.level && G.level.quest;
  const c = Q && Q.cast.find(x => x.id === key);
  if (c) { const sp = PEOPLE[c.body] || {};
    return { name: c.name, role: c.role, img: PORTRAIT[c.body], actor: G.level.actors[key], pitch: sp.pitch || 1 }; }
  const sp = PEOPLE[key] || { name: key, role: '', pitch: 1 };
  return { name: sp.name, role: sp.role, img: PORTRAIT[key], actor: G.level && G.level.actors[key], pitch: sp.pitch };
}
const Panel = { wrap: $('#panel-wrap'), el: $('#panel'), on: {}, onClose: null, kind: null };
function openPanel(html, { cls = '', on = {}, onClose = null, kind = 'panel' } = {}) {
  Voice.stop();
  Panel.wrap.className = 'panel-wrap ' + cls; Panel.wrap.hidden = false; Panel.el.innerHTML = html; Panel.el.scrollTop = 0;
  Panel.on = { close: () => closePanel(), ...on }; Panel.onClose = onClose; Panel.kind = kind; G.moveTarget = null; G.auto = null;
  requestAnimationFrame(() => { const f = Panel.el.querySelector('[autofocus]') || Panel.el.querySelector('.btn.primary') || Panel.el.querySelector('button'); f && f.focus({ preventScroll: true }); });
}
function renderPanel(html) {
  const st = Panel.el.scrollTop, fk = document.activeElement && Panel.el.contains(document.activeElement) ? document.activeElement.dataset.fk : null;
  Panel.el.innerHTML = html; Panel.el.scrollTop = st;
  if (fk) { const el = Panel.el.querySelector(`[data-fk="${fk}"]`); el && el.focus({ preventScroll: true }); }
}
function closePanel() { if (Panel.wrap.hidden) return; Voice.stop(); Panel.wrap.hidden = true; Panel.el.innerHTML = ''; const f = Panel.onClose; Panel.onClose = null; Panel.kind = null; f && f(); }
Panel.el.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b || b.disabled) return; const fn = Panel.on[b.dataset.act]; if (fn) { e.preventDefault(); fn(b.dataset, b); } });
Panel.wrap.addEventListener('pointerdown', e => { if (e.target === Panel.wrap && !['ceremony', 'create', 'cert'].includes(Panel.kind)) closePanel(); });
Panel.el.addEventListener('input', e => {
  if (e.target.id === 'vol') { S.settings.volume = Number(e.target.value) / 100; persist(); Sound.apply(); }
});
Panel.el.addEventListener('change', e => { if (e.target.id === 'voice-pick') { const list = Voice.list(); S.settings.voiceName = e.target.value === '' ? '' : (list[Number(e.target.value)]?.name || ''); S.settings.voice = true; persist(); Voice.speak('你好，我是小晴，讓我們一起調查。', 'guide'); } });
const head = (label, title, x = true) => `<div class="panel-head"><div><span class="label">${label}</span><h2>${title}</h2></div>${x ? '<button class="x-btn" data-act="close" aria-label="關閉">×</button>' : ''}</div>`;
const guideImg = () => `<span class="pic"><img class="guide-crop" src="${PORTRAIT.guide}" alt="偵探嚮導小晴"></span>`;

/* ════════════════════════════════════════════════════════════════════════
   22b. THE GUIDEBOOK
   ════════════════════════════════════════════════════════════════════════ */
function helpHTML() {
  return `<p>四個廳，每個廳五扇門。門後各有一個人，帶著一個他自己答不出來的問題。</p>
    <div class="controls-grid"><div><b>移動</b><br>${IS_TOUCH ? '在畫面左下方拖曳；也可以點地面前往。' : 'WASD 或方向鍵，按住 Shift 加速；也可以點地面前往。'}</div><div><b>視角</b><br>${IS_TOUCH ? '在畫面右側拖曳旋轉視角。' : '拖曳畫面旋轉，滾輪縮放。'}</div>
    <div><b>調查</b><br>${IS_TOUCH ? '靠近發亮處按「調查」，或直接點物件。' : '靠近發亮處按 E、空白鍵或 Enter，也可以直接點物件。'}</div><div><b>手記與設定</b><br>${IS_TOUCH ? '右上角按鈕開啟手記與設定。' : 'J 開手記，Esc 開設定。'}</div></div>
    <h3>查案的方法</h3><ol class="notes">
    <li><b>看。</b>房間裡發亮的東西都可以查看。第一次看到的，是任何人都看得到的那一面。</li>
    <li><b>問。</b>房間裡的人會給你第一句話。有些人身上帶著驚嘆號，表示還有一句話等著你去問，而你問法不同，他講的也不同。</li>
    <li><b>再看一次。</b>這是最重要的一步。同一樣東西，在你知道得更多以後會說出不同的話。值得再看的東西，牌子會從勾變成驚嘆號。</li>
    <li><b>交代。</b>走到交代板前面，把你的判斷和支持它的證據一起交出去。只挑對選項不算過關，證據要撐得住那句話。</li>
    </ol>
    <h3>關於答錯</h3>
    <p>答錯不扣分，也不會把你擋在外面。委託人會把問題再問一次，問得更具體一點。那句話通常就是線索。</p>
    <p class="muted">每一個數字都出自案件所註明的那篇論文；人物、地點與病程是為教學而寫。結案以後才會看到論文出處，以及其他選項為什麼不成立。</p>`;
}
function openHelp() { openPanel(head('證據之廳', '查案的方法') + helpHTML() + `<div class="actions"><button class="btn primary" data-act="close">開始查案 →</button></div>`, { cls: 'narrow' }); }
function openSettings(confirmReset = false) {
  const st = S.settings, voices = Voice.list();
  const tg = (id, on, label, sub) => `<div class="set-row"><span><b>${label}</b><small>${sub}</small></span><button class="btn small toggle ${on ? 'on' : ''}" data-act="${id}" aria-pressed="${on}">${on ? '開' : '關'}</button></div>`;
  const qs = [['auto', '自動'], ['high', '高'], ['medium', '標準'], ['low', '省電']];
  const html = head('遊戲設定', '設定') + `<div class="settings">
    ${tg('sound', st.sound, '音效', '按鈕、腳步與判讀音效')}${tg('music', st.music, '背景音樂', '每個案件有不同氛圍')}${tg('voice', st.voice, '旁白語音', Voice.ok ? '用瀏覽器的中文語音朗讀對話' : '這個瀏覽器不支援語音朗讀')}
    ${Voice.ok && voices.length ? `<div class="set-row"><span><b>小晴的聲音</b><small>其他角色會自動使用各自不同的聲音</small></span><select id="voice-pick" aria-label="選擇旁白語音"><option value="">自動選中文語音</option>${voices.map((v, i) => `<option value="${i}" ${st.voiceName === v.name ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>` : ''}
    <div class="set-row"><span><b>音量</b><small>音效與音樂</small></span><input id="vol" type="range" min="0" max="100" value="${Math.round(st.volume * 100)}" aria-label="音量"></div>
    <div class="set-row"><span><b>畫質</b><small>目前：${({ high: '高', medium: '標準', low: '省電' })[qName]}</small></span><div class="seg3">${qs.map(([k, n]) => `<button class="${st.quality === k ? 'on' : ''}" data-act="q" data-q="${k}">${n}</button>`).join('')}</div></div>
    <div class="set-row"><span><b>全螢幕</b><small>展示時建議開啟</small></span><button class="btn small" data-act="fs">切換</button></div>
    <div class="set-row"><span><b>重新開始</b><small>清除名字、經驗值、勳章與所有進度</small></span>${confirmReset ? '<span class="row"><button class="btn small gold" data-act="reset">確定清除</button><button class="btn small ghost" data-act="noreset">取消</button></span>' : '<button class="btn small" data-act="askreset">交給下一組</button>'}</div>
  </div><h3>操作說明</h3>${helpHTML()}<div class="actions"><button class="btn primary" data-act="close">${G.mode === 'play' ? '回到遊戲' : '返回'} →</button></div>`;
  const on = {
    sound: () => { st.sound = !st.sound; persist(); Sound.apply(); if (st.sound) Sound.sfx('good'); openSettings(); },
    music: () => { st.music = !st.music; persist(); Sound.ensure(); Sound.apply(); openSettings(); },
    voice: () => { st.voice = !st.voice; persist(); if (st.voice) Voice.speak('旁白已開啟。'); else Voice.stop(); openSettings(); },
    q: d => { st.quality = d.q; persist(); applyQuality(d.q); openSettings(); },
    fs: () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => toast('這個環境無法切換全螢幕')); } catch (e) { toast('這個環境無法切換全螢幕'); } },
    askreset: () => openSettings(true), noreset: () => openSettings(false), reset: () => resetAll() };
  if (Panel.kind === 'settings' && !Panel.wrap.hidden) { renderPanel(html); Panel.on = { close: () => closePanel(), ...on }; }
  else openPanel(html, { cls: 'narrow', kind: 'settings', on });
}
function resetAll() { const keep = S.settings; S = freshSave(keep); persist(); location.reload(); }

/* ════════════════════════════════════════════════════════════════════════
   25. GAME FLOW
   ════════════════════════════════════════════════════════════════════════ */
function fade(on) { return new Promise(r => { $('#fade').classList.toggle('on', on); setTimeout(r, on ? 480 : 60); }); }
async function switchLevel(build, mood, place) {
  Voice.stop();
  G.cine = true; await fade(true); Voice.stop(); closePanel();
  if (G.level) { scene.remove(G.level.root); G.level.dispose(); }
  const L = build(); G.level = L; scene.add(L.root);
  scene.background = new THREE.Color(L.cfg.bg); scene.fog = new THREE.Fog(L.cfg.fog[0], L.cfg.fog[1], L.cfg.fog[2]); renderer.toneMappingExposure = L.cfg.exposure;
  Sound.setMood(mood); G.moveTarget = G.auto = null; keys.clear();
  place(L); snapCamera(); updateWalls(1);
  try { renderer.compile(scene, camera); } catch (e) {}
  await fade(false); G.cine = false; return L;
}
function placeGuideNear(L) { const P = G.player; const [x, z] = collide(P.pos.x + 1.0, P.pos.z + 0.9, 0.3, L, false); G.guide.place(x, z, P.heading); G.guide.scripted = false; }
function addGuideInter(L) { L.addInter({ id: 'guide', kind: 'npc', get x() { return G.guide.pos.x; }, get z() { return G.guide.pos.z; }, r: 1.15, y: 2.3, hw: 0.8, hh: 1.9, hd: 0.8, verb: '提示', label: () => '小晴', act: talkGuide, dynamic: true }); }
function npcInteract(key) {
  if (G.level.quest && G.level.quest.cast.some(c => c.id === key)) { talkTo(key); return; }
  const a = G.level.actors[key];
  if (a) a.face(G.player.pos.x, G.player.pos.z);
  const sp = PEOPLE[key] || {};
  say([{ who: key, text: sp.bio || sp.role || '', place: '人物檔案' }]);
}
function examine(title, text) { say([{ who: 'examine', title, text }]); }

/* What the guide says when asked for a hint: never the answer, only the next
   thing in the room the player has not yet used. */
function talkGuide() {
  const L = G.level;
  if (L.quest) {
    const Q = L.quest, p = questProg(Q.id);
    const slot = Q.board.slots.find(s => !p.slots[s.id]);
    if (!slot) { say([{ who: 'guide', text: '「都交代完了。從南邊的門可以回到廳裡。」' }]); return; }
    const fam = Q.families[slot.family];
    const members = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === slot.family);
    const ruled = new Set(p.runs.flatMap(r => r.rules));
    const left = members.filter(h => !ruled.has(h));
    const lines = [{ who: 'guide', text: `「現在要回答的是：${fam.ask}」` }];
    if (left.length > 1) {
      const a = Q.hypotheses[left[0]].text, b = Q.hypotheses[left[1]].text;
      lines.push({ who: 'guide', text: `「還有 ${left.length} 種講法都和你手上的單子相容。」` });
      lines.push({ who: 'guide', text: `「問你自己：如果「${a}」是真的，而「${b}」是假的，你會看到什麼不一樣的東西？去把那件事做出來。」` });
    } else {
      lines.push({ who: 'guide', text: '「剩下一種講法站著了。到桌子前面把那一行寫下來，連同撐住它的單子。」' });
    }
    say(lines); return;
  }
  if (L.hi != null) {
    const H = HALLS[L.hi], done = S.closed || [];
    const open = H.doors.filter(q => QUESTS[q]), left = open.filter(q => !done.includes(q));
    say([{ who: 'guide', text: left.length
      ? `「${H.name}這邊有 ${open.length} 扇門進得去，${left.length} 扇還沒交代。哪一扇都可以，沒有先後。」`
      : '「這個廳都交代完了。回大廳換一個廳吧。」' }]);
    return;
  }
  const done = (S.closed || []).length, all = Object.keys(QUESTS).length;
  say([{ who: 'guide', text: done >= all
    ? '「開放的案子都交代完了。你可以再進任何一間房間重看根據，或在設定裡按「交給下一組」重新開始。」'
    : '「走到發亮的廳門前按 E 就能進去。四個廳可以用任何順序走。」' }]);
}

const Game = { enterHall, openDoor, lookAt, talkTo, openBoard, openBench, openNotes, openLedger,
  npcInteract, examine, leave: leaveRoom, openHelp };
$('#btn-profile').onclick = () => { if (canControl()) openProfile(); };
document.addEventListener('dragover', e => e.preventDefault()); document.addEventListener('drop', e => e.preventDefault());
document.addEventListener('contextmenu', e => { if (!e.target.closest('input')) e.preventDefault(); });
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('a[href]'); if (a) e.preventDefault(); }, true);
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'o', 'p', 'u'].includes(e.key.toLowerCase())) e.preventDefault(); });
function openProfile() {
  const prevShot = Cam.shot, P = G.player, cx = P.pos.x + Math.sin(Cam.yaw) * 3.3, cz = P.pos.z + Math.cos(Cam.yaw) * 3.3;
  P.face(cx, cz); G.guide.root.visible = false;
  Cam.shot = { pos: V3(cx, 1.9, cz), look: V3(P.pos.x, 0.95, P.pos.z), k: 3 }; Cam.tOffset = sideOffset();
  const render = first => {
    const r = rankOf(S.xp), pct = r.next ? (S.xp - r.base) / (r.next - r.base) * 100 : 100, look = S.look;
    const html = head('偵探證', '個人檔案') + `<div class="profile"><div class="big-avatar"><img src="${PORTRAIT.player || ''}" alt="你的偵探"></div>
      <div><label class="label" for="pname2">偵探名字</label><input id="pname2" type="text" maxlength="8" value="${esc(S.name)}" autocomplete="off" style="width:100%;padding:.6em .9em;border-radius:12px;border:1px solid var(--line);background:#0b1c1d;font-size:1.05rem;margin-top:6px">
      <p class="muted" style="margin:.5em 0 .3em">Lv.${r.lv}　${esc(r.title)}　·　${S.xp}${r.next ? ' / ' + r.next : ''} XP</p><span class="xp" style="width:100%;display:block"><i style="width:${pct}%"></i></span></div></div>
      <h3>已交代的案子</h3><div class="case-rows">${HALLS.flatMap(H => H.doors.filter(q => QUESTS[q]).map(q => { const pq = questProg(q), nb = QUESTS[q].board.slots.length, nd = Object.keys(pq.slots).length; return `<div class="${pq.done ? 'done' : ''}"><span>${pq.done ? '✦' : '·'}</span><div><b>${esc(QUESTS[q].title)}</b><br><small>${esc(H.name)}　·　線索 ${pq.clues.length}</small></div><em>${pq.done ? '✦ 已交代' : pq.seen ? `已答 ${nd}/${nb}` : '未開始'}</em></div>`; })).join('')}</div>
      <h3>髮型</h3><div class="swatches">${HAIR_CHOICES.map((h, i) => `<button class="swatch ${look.hair === i ? 'on' : ''}" data-act="hair" data-i="${i}">${h.name}</button>`).join('')}</div>
      <h3>帽帶與領巾</h3><div class="swatches">${COAT_CHOICES.map((c, i) => `<button class="swatch ${look.coat === i ? 'on' : ''}" data-act="coat" data-i="${i}"><i style="background:${hex(c.c)}"></i>${c.name}</button>`).join('')}</div>
      <div class="actions"><button class="btn primary" data-act="save">完成 →</button></div>`;
    if (first) openPanel(html, { cls: 'side create-sheet', kind: 'profile', on, onClose: () => { Cam.shot = prevShot; Cam.tOffset = 0; G.guide.root.visible = true; } });
    else { renderPanel(html); Panel.on = { close: () => closePanel(), ...on }; }
  };
  const keepName = () => { const v = ($('#pname2') || {}).value; if (v !== undefined) S.name = (v.trim() || '偵探').slice(0, 8); };
  const restyle = () => { const pos = [P.pos.x, P.pos.z], h = G.player.heading; makePlayer(); G.player.place(pos[0], pos[1], h); G.player.face(cx, cz); persist(); refreshPlayerTag(); updateHUD(); render(false); };
  const on = {
    hair: d => { keepName(); S.look.hair = Number(d.i); restyle(); FX.burst(P.pos.x, 1.2, P.pos.z, 30, 0xeed49a, 1.5); },
    coat: d => { keepName(); S.look.coat = Number(d.i); restyle(); FX.burst(P.pos.x, 1.2, P.pos.z, 30, COAT_CHOICES[S.look.coat].c, 1.5); },
    save: () => { keepName(); persist(); refreshPlayerTag(); updateHUD(); closePanel(); toast('個人檔案已更新', 'good'); },
  };
  render(true);
}
$('#btn-notes').onclick = () => { if (canControl()) openNotes(); };
$('#btn-settings').onclick = () => { if (canControl()) openSettings(); };
$('#btn-home').onclick = () => { if (canControl() && (G.quest || G.hall != null)) leaveRoom(); };
$('#btn-menu').onclick = () => {
  if (!canControl()) return;
  const Q = G.level && G.level.quest, p = Q ? questProg(Q.id) : null;
  const where = Q ? Q.title : G.hall != null ? HALLS[G.hall].name : '證據之廳';
  openPanel(head('選單', esc(where)) +
    (Q ? `<p class="muted">單子 ${p.runs.length} 張　·　已交代 ${Object.keys(p.slots).length} / ${Q.board.slots.length}</p>` : '') +
    `<div class="menu-grid stack">
      <button class="btn" data-act="m-notes">調查手記</button>
      <button class="btn" data-act="m-led">結案登記簿</button>
      <button class="btn" data-act="m-set">設定與操作說明</button>
      ${G.quest || G.hall != null ? '<button class="btn" data-act="m-home">離開這個房間</button>' : ''}
      <button class="btn" data-act="close">回到遊戲</button></div>`,
    { cls: 'narrow', on: { 'm-notes': () => openNotes(), 'm-led': () => openLedger(),
      'm-set': () => openSettings(), 'm-home': () => { closePanel(); leaveRoom(); } } });
};

/* ════════════════════════════════════════════════════════════════════════
   26. TITLE, CHARACTER CREATION, PORTRAITS
   ════════════════════════════════════════════════════════════════════════ */
function makePlayer() {
  const old = G.player, spec = playerSpec();
  if (old) { scene.remove(old.root); Labels.remove(old.tag); }
  G.player = new Actor('player', spec); scene.add(G.player.root);
  if (old) { G.player.place(old.pos.x, old.pos.z, old.heading); }
  renderPortraits([['player', spec]]);
}
function renderPortraits(list) {
  let pr; try { pr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); } catch (e) { return; }
  pr.setPixelRatio(1); pr.setSize(192, 192, false); pr.toneMapping = THREE.ACESFilmicToneMapping; pr.setClearColor(0x16393a, 1);
  const sc = new THREE.Scene(); sc.add(new THREE.HemisphereLight(0xfff4e6, 0x2a3a3a, 2.4)); const d = new THREE.DirectionalLight(0xffffff, 2.6); d.position.set(1.5, 2.5, 3); sc.add(d);
  const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 20);
  list.forEach(([key, spec]) => { const ch = buildCharacter(spec), s = spec.scale || 1, hy = 1.38 * s + (spec.hat ? 0.05 : 0); ch.root.rotation.y = 0.32; sc.add(ch.root);
    cam.position.set(0.5, hy + 0.12, 1.75); cam.lookAt(0, hy - 0.02, 0); pr.render(sc, cam); PORTRAIT[key] = pr.domElement.toDataURL('image/png'); sc.remove(ch.root); });
  pr.dispose(); try { pr.forceContextLoss(); } catch (e) {}
}
function showTitle() {
  G.mode = 'title'; const t = $('#title'); t.hidden = false; document.body.className = '';
  const cont = S.started;
  t.innerHTML = `<div class="title-copy"><div class="eyebrow">THE HALLS OF EVIDENCE</div><h1>證據之廳<small>3D</small></h1>
    <p class="tagline">同一個數字，<em>不一定在回答你的問題。</em></p><p class="lede">四個廳，門後各有一個人在等一句他自己答不出來的話。看、問、再看一次，然後把判斷和證據一起交出去。</p>
    <div class="title-actions">${cont ? '<button class="btn primary" data-t="continue">繼續查案 →</button><button class="btn" data-t="new">重新開始</button>' : '<button class="btn primary" data-t="new">開始查案 →</button>'}<button class="btn ghost" data-t="settings">設定</button></div>
    <div id="title-confirm"></div>
    <div class="title-meta"><span>${Object.keys(QUESTS).length} 個案件</span><span>每案約 15–30 分鐘</span><span>建議 3–5 人一組</span></div></div>
    <div class="title-art"><img src="assets/guide.png" alt="偵探嚮導小晴" onerror="this.remove()"></div>
    <div class="title-foot"><span>臺北醫學大學 醫學檢驗暨生物技術學系</span><span>虛構故事與模擬結果供教學使用</span></div>`;
  setTimeout(() => { const b = t.querySelector('.btn.primary'); b && b.focus({ preventScroll: true }); }, 50);
}
$('#title').addEventListener('click', e => {
  const b = e.target.closest('[data-t]'); if (!b) return; Sound.ensure(); Sound.sfx('click'); const act = b.dataset.t;
  if (act === 'continue') { $('#title').hidden = true; Sound.setMood('hub'); G.mode = 'play'; goFoyer(-1); }
  else if (act === 'new') { if (S.started) { $('#title-confirm').innerHTML = '<div class="confirm-row">重新開始會清除目前的名字、經驗值與勳章。<button class="btn small gold" data-t="wipe">確定重新開始</button><button class="btn small ghost" data-t="cancel">取消</button></div>'; return; } startCreate(); }
  else if (act === 'wipe') { const keep = S.settings; S = freshSave(keep); persist(); makePlayer(); startCreate(); }
  else if (act === 'cancel') $('#title-confirm').innerHTML = '';
  else if (act === 'settings') { $('#title').hidden = true; openSettings(); Panel.onClose = () => showTitle(); }
});
function startCreate() {
  $('#title').hidden = true; G.mode = 'create'; Sound.setMood('hub');
  G.player.place(0, 3.4, 0); G.player.root.visible = true; G.guide.place(-1.5, 3.0, 0.3);
  const narrow = innerWidth <= 760; Cam.shot = narrow ? { pos: V3(0.2, 2.6, 11.4), look: V3(0, -0.4, 3.4), k: 2.5 } : { pos: V3(0.3, 1.9, 7.4), look: V3(0, 1.0, 3.4), k: 2.5 }; Cam.tOffset = sideOffset();
  const render = () => {
    const look = S.look;
    openPanel(`<span class="label">建立偵探檔案</span><h2>你的偵探名字是？</h2><div class="create">
      <input id="pname" type="text" maxlength="8" value="${esc(S.name)}" autocomplete="off" aria-label="偵探名字" autofocus>
      <div><h3>髮型</h3><div class="swatches">${HAIR_CHOICES.map((h, i) => `<button class="swatch ${look.hair === i ? 'on' : ''}" data-act="hair" data-i="${i}">${h.name}</button>`).join('')}</div></div>
      <div><h3>帽帶與領巾</h3><div class="swatches">${COAT_CHOICES.map((c, i) => `<button class="swatch ${look.coat === i ? 'on' : ''}" data-act="coat" data-i="${i}"><i style="background:${hex(c.c)}"></i>${c.name}</button>`).join('')}</div></div>
      <p class="muted">名字會顯示在偵探證和結業證書上。可以用小組名稱。</p>
      <div class="actions"><button class="btn primary" data-act="go">進入偵探局 →</button><button class="btn ghost" data-act="back">返回</button></div></div>`,
    { cls: 'side create-sheet', kind: 'create', on: {
      hair: d => { S.name = $('#pname').value.trim() || '偵探'; S.look.hair = Number(d.i); makePlayer(); G.player.place(0, 3.4, 0); FX.burst(0, 1.2, 3.4, 30, 0xeed49a, 1.5); render(); },
      coat: d => { S.name = $('#pname').value.trim() || '偵探'; S.look.coat = Number(d.i); makePlayer(); G.player.place(0, 3.4, 0); FX.burst(0, 1.2, 3.4, 30, COAT_CHOICES[S.look.coat].c, 1.5); render(); },
      go: () => { S.name = ($('#pname').value.trim() || '偵探').slice(0, 8); S.started = true; persist(); refreshPlayerTag(); renderPortraits([['player', playerSpec()]]); Panel.onClose = null; closePanel(); Cam.tOffset = 0; Cam.shot = null; G.mode = 'play'; goFoyer(-1); },
      back: () => { Panel.onClose = null; closePanel(); Cam.tOffset = 0; titleShot(); showTitle(); } } });
    const inp = $('#pname'); inp.addEventListener('keydown', e => { if (e.key === 'Enter') Panel.on.go(); });
  };
  render();
}
function titleShot() { Cam.shot = t => ({ pos: V3(Math.sin(t * 0.07) * 11.5, 6.4, Math.cos(t * 0.07) * 11.5 + 1), look: V3(0, 1.3, -1.2), k: 1.4 }); }

/* ════════════════════════════════════════════════════════════════════════
   27. MAIN LOOP AND BOOT
   ════════════════════════════════════════════════════════════════════════ */
const clock = new THREE.Clock(); let perfT = 0, perfN = 0, perfSum = 0;
function frame() {
  requestAnimationFrame(frame);
  const raw = clock.getDelta(), dt = Math.min(raw, 0.05); G.t += dt;
  const L = G.level;
  if (L) { L.update(dt, G.t); if (G.player && G.mode === 'play') updatePlayer(dt); else if (G.player) G.player.animate(dt, G.t); updateGuide(dt); updateNPCs(dt); }
  updateCamera(dt); updateWalls(dt); FX.update(dt); Confetti.update(dt); Beacon.update(dt, G.t); Sound.tick(dt); Dlg.tick(dt);
  const playing = G.mode === 'play' && !G.cine;
  Labels.update(dt, playing && $('#dialog').hidden && $('#panel-wrap').hidden);
  if (gradePass) gradePass.uniforms.uTime.value = G.t % 100;
  $('#hud').hidden = !playing;
  if (playing) { updateInteract(); updateWaypoint(); if ((G.frame++ & 1) === 0) drawMinimap(); } else { Beacon.set(null); }
  if (IS_TOUCH) $('#act').hidden = !playing;
  if (composer) composer.render(); else renderer.render(scene, camera);
  if (S.settings.quality === 'auto' && G.mode === 'play' && !document.hidden) {
    perfSum += raw; perfN++; perfT += raw;
    if (perfT > 4) { const fps = perfN / perfSum; perfT = perfSum = perfN = 0;
      if (fps < 32 && qName !== 'low') { applyQuality.auto = qName === 'high' ? 'medium' : 'low'; applyQuality('auto'); toast('已自動調整畫質，讓畫面更流暢'); } }
  }
}
async function boot() {
  loadSave(); S.look = S.look || { hair: 0, coat: 0 };
  applyQuality(S.settings.quality);
  await Promise.race([initFonts(), wait(6000)]);
  renderPortraits([...Object.entries(PEOPLE), ['player', playerSpec()]]);
  PORTRAIT.guide = 'assets/guide.png';
  G.guide = new Actor('guide', PEOPLE.guide); scene.add(G.guide.root);
  makePlayer(); G.player.place(0, 3.4, 0);
  const L = buildFoyer(); G.level = L; scene.add(L.root); scene.background = new THREE.Color(L.cfg.bg); scene.fog = new THREE.Fog(L.cfg.fog[0], L.cfg.fog[1], L.cfg.fog[2]); renderer.toneMappingExposure = L.cfg.exposure;
  refreshFoyer(); G.guide.place(-1.5, 3.0, 0.3);
  titleShot(); updateCamera(1); try { renderer.compile(scene, camera); } catch (e) {}
  updateHUD(); frame(); showTitle();
  setTimeout(() => $('#loading').classList.add('done'), 150);
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = () => {};
  if (TEST) window.__halls = { G, get S() { return S; }, HALLS, QUESTS, questProg,
    goFoyer, enterHall, openDoor, enterQuest, lookAt, talkTo, openBoard, openBench, questProg, purse,
    interact, closePanel, Panel, Dlg, Cam, applyQuality, qName,
    get info() { return { calls: renderer.info.render.calls, tris: renderer.info.render.triangles, geos: renderer.info.memory.geometries, tex: renderer.info.memory.textures }; },
    tp(x, z) { G.player.place(x, z, G.player.heading); G.moveTarget = null; },
    inter(id) { const it = G.level.inter.find(i => i.id === id); if (it) interact(it); return !!it; },
    ids() { return G.level.inter.map(i => i.id); } };
}
boot().catch(e => { console.error(e); const f = $('#fatal'); f.hidden = false; $('#loading').classList.add('done'); f.innerHTML = `<div><h1>啟動時發生問題</h1><p>${esc(e && e.message || e)}</p></div>`; });

/* ════════════════════════════════════════════════════════════════════════
   12. THE BUILDING — a foyer, four halls, and one room behind every door
   ════════════════════════════════════════════════════════════════════════ */

const FOYER_CFG = { bg: 0x07181a, fog: [0x07181a, 26, 64], hemi: [0x8fb8b4, 0x1c130c, 1.05], sun: [0xffe0b0, 1.25, [8, 18, 10]], exposure: 1.08 };
const HALL_CFG = h => ({ bg: 0x0a1d1f, fog: [0x0a1d1f, 24, 58], hemi: [0x9ec4c0, 0x1b140d, 1.0], sun: [0xffe6c0, 1.15, [6, 16, 9]], exposure: 1.06, accent: h.accent, css: h.css });

/* How a quest room is lit and floored. A quest names one of these in `room.shell`. */
const SHELL = {
  ward: { floor: 'clinic', wall: 'mint', bg: 0x101d22, hemi: [0xbcd4dc, 0x241a12, 1.1], sun: [0xffe2bc, 1.3, [7, 16, 8]], exposure: 1.1 },
  lab: { floor: 'resin', wall: 'clean', bg: 0x0d1a1c, hemi: [0xc6dde0, 0x1e1812, 1.15], sun: [0xfff0d8, 1.25, [5, 17, 9]], exposure: 1.08 },
  clinic: { floor: 'clinic', wall: 'rose', bg: 0x101c1e, hemi: [0xc0d6d4, 0x201a14, 1.08], sun: [0xffe8c4, 1.2, [8, 15, 7]], exposure: 1.06 },
  study: { floor: 'parquet', wall: 'teal', bg: 0x14100c, hemi: [0xcbb595, 0x1a120a, 1.0], sun: [0xffd9a0, 1.3, [6, 15, 10]], exposure: 1.1 }
};
const LIGHTMOOD = { morning: skyMorning, afternoon: skyDay, dusk: skyDusk, evening: skySunset, night: skyNight };

/* What the room is a room IN. The gate checks a quest's `dress` against these
   keys, so a name with no entry cannot quietly fall through to a bare room. */
const crate = (g, x, z, s = 1, m = M.woodMid) => B(0.66 * s, 0.44 * s, 0.5 * s, m, x, 0.22 * s, z, g);
const DRESS = {
  plain: { view: '窗外的光照進來。' },
  school: { view: '窗外是國小的操場，有人在跑步。',
    props: L => [[-2.0, -5.6], [1.4, -5.6]].forEach(([x, z]) => { stool(L.static, x, z); L.circle(x, z, 0.26); }) },
  station: { view: '窗外是客運月台，一班車正要進站。',
    props: L => { const g = L.static, x0 = -1.9, z0 = -5.5;   // a waiting bench, not a lab bench
      B(2.0, 0.06, 0.44, M.woodMid, x0, 0.44, z0, g);
      B(2.0, 0.34, 0.05, M.woodMid, x0, 0.66, z0 - 0.2, g);
      [-0.85, 0.85].forEach(dx => B(0.08, 0.42, 0.4, M.woodDark, x0 + dx, 0.21, z0, g));
      L.circle(x0, z0, 0.6);
      L.examine(x0, z0, '候車長椅', '木頭被坐得發亮。等車的人來來去去，椅子記得的比紀錄板多。', { r: 1.5, hw: 1.1, hd: 0.5, hh: 0.9, y: 0.6 }); } },
  market: { view: '窗外是早市，有人在收攤。',
    props: L => { [[-2.4, -5.5, 1], [-1.6, -5.5, 0.8], [-2.0, -5.5, 0.6]].forEach(([x, z, s], i) => crate(L.static, x, z + i * 0.04, s));
      L.circle(-2.0, -5.5, 0.5);
      L.examine(-2.0, -5.5, '疊起來的木箱', '箱子上還有攤商寫的斤兩。每一箱都秤過，可是沒有人記得秤本身多久沒校過。', { r: 1.4, hw: 0.9, hd: 0.7, hh: 0.8, y: 0.6 }); } },
  archive: { view: '窗外天色漸暗，樓下有人在跑步。',
    props: L => { bookshelf(L, 'W', -5.0, 1.8, 2.2);
      [[-2.3, -5.5, 0.9], [-1.5, -5.5, 0.9]].forEach(([x, z, s]) => crate(L.static, x, z, s, M.woodDark));
      L.circle(-1.9, -5.5, 0.5);
      L.examine(-1.9, -5.5, '封好的紙箱', '箱子外面寫著年份。裡面是歷年的報名表——完賽的和沒完賽的，本來都在同一箱。', { r: 1.4, hw: 0.9, hd: 0.6, hh: 0.8, y: 0.6 }); } },
  fairground: { view: '窗外是夜市，旋轉木馬的燈還亮著。',
    props: L => { sconce(L, 'W', -1.0, 2.3, 0xffb45a, 5); sconce(L, 'W', 3.0, 2.3, 0xffb45a, 5);
      [[-2.3, -5.5, 0.85], [-1.5, -5.5, 0.7]].forEach(([x, z, s]) => crate(L.static, x, z, s, M.plasticD));
      L.circle(-1.9, -5.5, 0.5);
      L.examine(-1.9, -5.5, '零件箱', '箱子裡是備用的馬達和幾顆燈泡。最上面一層放著一顆沒拆封的紅色按鈕。', { r: 1.4, hw: 0.9, hd: 0.6, hh: 0.8, y: 0.6 }); } }
};

/* ── What a quest's things look like ─────────────────────────────────────── */
/* Two data-driven halves. `is` picks the furniture that holds the thing and the
   size of its face; `art.kind` picks what is drawn on that face. A new quest
   combines the two it needs and draws nothing by hand. */

const INK = { paper: '#f7f2e4', line: '#cfc8b4', rule: '#ded7c4', text: '#2b2a22',
  soft: '#6b6559', faint: '#8a857a', red: '#b4382c', blue: '#2f6a8a', gold: '#c9a35c' };

/* Fit a run of text into a width, wrapping on characters (Chinese has no spaces). */
function wrapCJK(c, s, x, y, w, lh, lines = 99) {
  let line = '', n = 0;
  for (const ch of s) {
    if (c.measureText(line + ch).width > w && line) {
      c.fillText(line, x, y + n * lh); line = ch;
      if (++n >= lines) return n;
    } else line += ch;
  }
  if (line) { c.fillText(line, x, y + n * lh); n++; }
  return n;
}

const FACE = {
  /* One number the whole room is arguing about. */
  big(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    c.fillStyle = a.tone === 'cool' ? INK.blue : '#2f6a8a'; c.fillRect(0, 0, w, h * 0.13);
    c.fillStyle = '#fffdf6'; c.font = `700 ${h * 0.075}px ${FONT}`; c.fillText(a.eyebrow || '衛教', w * 0.045, h * 0.095);
    c.fillStyle = INK.red; c.font = `900 ${h * 0.3}px ${SERIF}`; c.fillText(a.big, w * 0.05, h * 0.46);
    const bw = c.measureText(a.big).width;
    c.fillStyle = INK.soft; c.font = `600 ${h * 0.065}px ${FONT}`; c.fillText(a.cap, w * 0.05 + bw + h * 0.05, h * 0.42);
    c.fillStyle = INK.faint; c.font = `500 ${h * 0.05}px ${FONT}`; c.fillText(a.fine, w * 0.05, h * 0.56);
    c.strokeStyle = INK.rule; c.lineWidth = 2;
    for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(w * 0.05, h * (0.66 + i * 0.062)); c.lineTo(w * 0.95, h * (0.66 + i * 0.062)); c.stroke(); }
  },

  /* A funnel: how many went in at the top, how many came out at the bottom. */
  funnel(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    const n = a.steps.length, top = h * 0.16, bot = h * 0.86, gap = (bot - top) / (n - 1 || 1);
    a.steps.forEach(([name, v], i) => {
      const y = top + i * gap, frac = v / a.steps[0][1], bw = w * (0.3 + 0.52 * frac);
      c.fillStyle = i === 0 ? INK.blue : '#5a8aa6';
      c.fillRect((w - bw) / 2, y - h * 0.055, bw, h * 0.11);
      c.fillStyle = '#fffdf6'; c.font = `700 ${h * 0.062}px ${FONT}`; c.textAlign = 'center';
      c.fillText(`${name} ${v}`, w / 2, y + h * 0.022);
    });
    c.textAlign = 'left';
    if (a.hidden) {
      // The middle rows are there, covered: a staple holds a folded flap.
      const y = top + gap * 0.5;
      c.fillStyle = '#e8e2d0'; c.fillRect(w * 0.18, y - h * 0.035, w * 0.64, gap * 0.78);
      c.strokeStyle = '#b9b2a2'; c.lineWidth = 2; c.strokeRect(w * 0.18, y - h * 0.035, w * 0.64, gap * 0.78);
      c.strokeStyle = '#7e8a92'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(w * 0.46, y - h * 0.02); c.lineTo(w * 0.54, y - h * 0.02); c.stroke();
    } else if (a.mid) {
      c.fillStyle = INK.soft; c.font = `600 ${h * 0.052}px ${FONT}`;
      a.mid.forEach(([k, v], i) => c.fillText(`${k} ${v}`, w * 0.2, top + gap * 0.42 + i * h * 0.07));
    }
  },

  /* A short table: a label and a value to a row. */
  rows(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    c.fillStyle = INK.text; c.font = `900 ${h * 0.1}px ${SERIF}`; c.fillText(a.title, w * 0.06, h * 0.17);
    c.strokeStyle = INK.gold; c.lineWidth = 3;
    c.beginPath(); c.moveTo(w * 0.06, h * 0.22); c.lineTo(w * 0.94, h * 0.22); c.stroke();
    const n = a.rows.length, lh = (h * 0.62) / n;
    a.rows.forEach(([k, v], i) => {
      const y = h * 0.34 + i * lh;
      c.fillStyle = INK.soft; c.font = `600 ${Math.min(lh * 0.46, h * 0.085)}px ${FONT}`; c.fillText(k, w * 0.06, y);
      c.fillStyle = INK.text; c.font = `700 ${Math.min(lh * 0.5, h * 0.095)}px ${MONO}`;
      c.textAlign = 'right'; c.fillText(String(v), w * 0.94, y); c.textAlign = 'left';
      c.strokeStyle = INK.rule; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(w * 0.06, y + lh * 0.28); c.lineTo(w * 0.94, y + lh * 0.28); c.stroke();
    });
  },

  /* A bracket on a line: what a confidence interval is. */
  bracket(c, w, h, a) {
    c.fillStyle = '#fffdf4'; c.fillRect(0, 0, w, h);
    c.fillStyle = INK.soft; c.font = `600 ${h * 0.11}px ${FONT}`; c.fillText(a.cap, w * 0.1, h * 0.22);
    c.strokeStyle = '#2f4a63'; c.lineWidth = Math.max(4, h * 0.028);
    c.beginPath(); c.moveTo(w * 0.14, h * 0.54); c.lineTo(w * 0.86, h * 0.54); c.stroke();
    [0.14, 0.86].forEach(x => { c.beginPath(); c.moveTo(w * x, h * 0.4); c.lineTo(w * x, h * 0.68); c.stroke(); });
    c.fillStyle = INK.red; c.beginPath(); c.arc(w * 0.5, h * 0.54, h * 0.05, 0, 7); c.fill();
    c.fillStyle = INK.faint; c.font = `500 ${h * 0.085}px ${FONT}`; c.textAlign = 'center';
    c.fillText(a.fine, w / 2, h * 0.88); c.textAlign = 'left';
  },

  /* A forest plot: one estimate and its interval to a row. */
  forest(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    const x0 = w * 0.34, x1 = w * 0.94, sx = v => x0 + (x1 - x0) * (v - 0.4) / 0.6;
    c.strokeStyle = INK.rule; c.lineWidth = 1.5;
    [0.5, 0.75, 1].forEach(v => { c.beginPath(); c.moveTo(sx(v), h * 0.12); c.lineTo(sx(v), h * 0.82); c.stroke();
      c.fillStyle = INK.faint; c.font = `500 ${h * 0.065}px ${MONO}`; c.textAlign = 'center';
      c.fillText(Math.round(v * 100) + '%', sx(v), h * 0.94); c.textAlign = 'left'; });
    const n = a.rows.length, lh = (h * 0.66) / n;
    a.rows.forEach(([name, est, lo, hi], i) => {
      const y = h * 0.2 + i * lh;
      c.fillStyle = INK.soft; c.font = `600 ${Math.min(lh * 0.44, h * 0.075)}px ${FONT}`; c.fillText(name, w * 0.04, y + lh * 0.1);
      c.strokeStyle = '#2f4a63'; c.lineWidth = Math.max(2.5, h * 0.016);
      c.beginPath(); c.moveTo(sx(lo), y); c.lineTo(sx(hi), y); c.stroke();
      [lo, hi].forEach(v => { c.beginPath(); c.moveTo(sx(v), y - lh * 0.16); c.lineTo(sx(v), y + lh * 0.16); c.stroke(); });
      c.fillStyle = INK.red; c.beginPath(); c.arc(sx(est), y, Math.max(3.5, h * 0.022), 0, 7); c.fill();
    });
  },

  /* A step curve, with the points the room talks about marked. */
  curve(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    c.fillStyle = INK.text; c.font = `800 ${h * 0.088}px ${SERIF}`; c.fillText(a.title, w * 0.08, h * 0.15);
    const x0 = w * 0.12, x1 = w * 0.92, y0 = h * 0.25, y1 = h * 0.82;
    const xm = Math.max(...a.pts.map(p => p[0])) * (a.open ? 1.45 : 1.1);
    const sx = v => x0 + (x1 - x0) * v / xm, sy = v => y1 - (y1 - y0) * v;
    c.strokeStyle = INK.line; c.lineWidth = 1.5;
    [0, 0.25, 0.5, 0.75, 1].forEach(v => { c.beginPath(); c.moveTo(x0, sy(v)); c.lineTo(x1, sy(v)); c.stroke();
      c.fillStyle = INK.faint; c.font = `500 ${h * 0.06}px ${MONO}`; c.fillText(Math.round(v * 100) + '', w * 0.02, sy(v) + h * 0.02); });
    c.strokeStyle = '#2f6a8a'; c.lineWidth = Math.max(3, h * 0.022); c.beginPath();
    c.moveTo(sx(a.pts[0][0]), sy(a.pts[0][1]));
    for (let i = 1; i < a.pts.length; i++) { c.lineTo(sx(a.pts[i][0]), sy(a.pts[i - 1][1])); c.lineTo(sx(a.pts[i][0]), sy(a.pts[i][1])); }
    c.stroke();
    if (a.open) { // the curve stops where follow-up stopped; the rest is blank on purpose
      c.setLineDash([h * 0.03, h * 0.03]); c.strokeStyle = '#9fb3b0'; c.lineWidth = 2;
      const last = a.pts[a.pts.length - 1];
      c.beginPath(); c.moveTo(sx(last[0]), sy(last[1])); c.lineTo(x1, sy(last[1])); c.stroke(); c.setLineDash([]);
    }
    a.pts.slice(1).forEach(([x, y]) => {
      c.fillStyle = INK.red; c.beginPath(); c.arc(sx(x), sy(y), Math.max(3.5, h * 0.025), 0, 7); c.fill();
      c.fillStyle = INK.text; c.font = `700 ${h * 0.065}px ${MONO}`; c.fillText(Math.round(y * 100) + '%', sx(x) + h * 0.03, sy(y) - h * 0.03);
      c.fillStyle = INK.faint; c.font = `500 ${h * 0.058}px ${MONO}`; c.fillText(x + (a.xlab || ''), sx(x) - h * 0.02, y1 + h * 0.1);
    });
  },

  /* A scatter with no line through it: the point is that there is no line. */
  scatter(c, w, h, a) {
    c.fillStyle = INK.paper; c.fillRect(0, 0, w, h);
    const x0 = w * 0.14, x1 = w * 0.93, y0 = h * 0.12, y1 = h * 0.8;
    c.strokeStyle = INK.line; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, y1); c.lineTo(x1, y1); c.stroke();
    let s = 1234567;
    const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 68; i++) {
      c.fillStyle = `rgba(47,106,138,${0.45 + rnd() * 0.45})`;
      c.beginPath(); c.arc(x0 + (x1 - x0) * (0.05 + rnd() * 0.9), y0 + (y1 - y0) * (0.05 + rnd() * 0.9), Math.max(2.5, h * 0.018), 0, 7); c.fill();
    }
    c.fillStyle = INK.faint; c.font = `500 ${h * 0.062}px ${FONT}`;
    c.fillText(a.xlab, x0 + h * 0.04, y1 + h * 0.12);
    c.save(); c.translate(w * 0.055, y1 - h * 0.04); c.rotate(-Math.PI / 2); c.fillText(a.ylab, 0, 0); c.restore();
    if (a.note) { c.fillStyle = INK.text; c.font = `700 ${h * 0.07}px ${MONO}`; c.textAlign = 'right'; c.fillText(a.note, x1, y0 + h * 0.09); c.textAlign = 'left'; }
  },

  /* A flow cytometry gate: the same window, with cells in it or without. */
  cyto(c, w, h, a) {
    c.fillStyle = '#0b1a1e'; c.fillRect(0, 0, w, h);
    const x0 = w * 0.14, x1 = w * 0.93, y0 = h * 0.1, y1 = h * 0.78;
    c.strokeStyle = '#2d4a52'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(x0, y0); c.lineTo(x0, y1); c.lineTo(x1, y1); c.stroke();
    let s = 8675309;
    const rnd = () => (s = (s * 48271) % 2147483647) / 2147483647;
    // the bulk population, always present
    for (let i = 0; i < 420; i++) {
      const u = rnd(), v = rnd();
      const x = x0 + (x1 - x0) * (0.08 + 0.34 * (u + v) / 2), y = y1 - (y1 - y0) * (0.06 + 0.3 * (rnd() + rnd()) / 2);
      c.fillStyle = `rgba(110,160,170,${0.2 + rnd() * 0.4})`; c.fillRect(x, y, 2, 2);
    }
    // the gate the room is asking about, drawn in the same place either way
    const gx = x0 + (x1 - x0) * 0.56, gy = y0 + (y1 - y0) * 0.08, gw = (x1 - x0) * 0.38, gh = (y1 - y0) * 0.42;
    const n = a.dense ? 300 : 9;
    for (let i = 0; i < n; i++) {
      c.fillStyle = `rgba(141,218,203,${0.35 + rnd() * 0.6})`;
      c.fillRect(gx + rnd() * gw, gy + rnd() * gh, a.dense ? 3 : 2, a.dense ? 3 : 2);
    }
    c.strokeStyle = '#eed49a'; c.lineWidth = 2; c.setLineDash([7, 6]); c.strokeRect(gx, gy, gw, gh); c.setLineDash([]);
    c.fillStyle = '#8ddacb'; c.font = `600 ${h * 0.075}px ${MONO}`; c.fillText(a.tag, gx + gw * 0.06, gy + gh + h * 0.1);
    if (a.axes) { c.fillStyle = '#6e8f96'; c.font = `500 ${h * 0.058}px ${MONO}`; c.fillText(a.axes[0], x0 + h * 0.04, y1 + h * 0.12); }
  },

  /* A quoted passage, as a photocopy with something ringed on it. */
  quote(c, w, h, a) {
    c.fillStyle = '#f2eee2'; c.fillRect(0, 0, w, h);
    c.fillStyle = INK.faint; c.font = `600 ${h * 0.075}px ${FONT}`; c.fillText(a.title, w * 0.07, h * 0.16);
    c.fillStyle = INK.text; c.font = `500 ${h * 0.082}px ${SERIF}`;
    a.lines.forEach((l, i) => c.fillText(l, w * 0.07, h * (0.34 + i * 0.13)));
    // the red ring somebody drew round the last line
    const y = h * (0.34 + (a.lines.length - 1) * 0.13);
    c.strokeStyle = 'rgba(180,56,44,.8)'; c.lineWidth = Math.max(3, h * 0.016);
    c.beginPath(); c.ellipse(w * 0.5, y - h * 0.025, w * 0.46, h * 0.075, 0, 0, 7); c.stroke();
    if (a.pencil) { c.fillStyle = '#5b574c'; c.font = `500 ${h * 0.07}px ${FONT}`; c.fillText(a.pencil, w * 0.07, h * 0.9); }
  },

  /* A cloth badge with its centre button gone. */
  badge(c, w, h, a) {
    c.clearRect(0, 0, w, h);
    const r = Math.min(w, h) * 0.44;
    c.fillStyle = a.ring; c.beginPath(); c.arc(w / 2, h / 2, r, 0, 7); c.fill();
    c.strokeStyle = '#eed49a'; c.lineWidth = r * 0.07; c.beginPath(); c.arc(w / 2, h / 2, r * 0.88, 0, 7); c.stroke();
    if (a.gone) { // only the thread is left where the button was
      c.strokeStyle = '#7e8a92'; c.lineWidth = r * 0.03; c.setLineDash([r * 0.08, r * 0.07]);
      c.beginPath(); c.arc(w / 2, h / 2, r * 0.34, 0, 7); c.stroke(); c.setLineDash([]);
      c.strokeStyle = '#cfd6da'; c.lineWidth = r * 0.025;
      for (let i = 0; i < 4; i++) { const a2 = i / 4 * Math.PI * 2 + 0.4;
        c.beginPath(); c.moveTo(w / 2 + Math.cos(a2) * r * 0.1, h / 2 + Math.sin(a2) * r * 0.1);
        c.lineTo(w / 2 + Math.cos(a2) * r * 0.33, h / 2 + Math.sin(a2) * r * 0.33); c.stroke(); }
    } else { c.fillStyle = '#5a8fc7'; c.beginPath(); c.arc(w / 2, h / 2, r * 0.3, 0, 7); c.fill(); }
  }
};

/* The furniture. Each returns the footprint, and where its face sits, so the
   room can place a label and block the floor. */
const HOLDER = {
  poster: { face: [1.38, 0.96], px: 1024, at: [0, 1.75, 0.028], fp: { w: 1.5, d: 0.12, y: 2.3 },
    build(g) { B(1.5, 1.08, 0.05, M.woodDark, 0, 1.75, 0, g); } },
  chart: { face: [1.3, 0.92], px: 1024, at: [0, 1.6, 0.03], fp: { w: 1.42, d: 0.5, y: 2.12 },
    build(g) { // a board on an easel, so it does not float
      B(1.42, 1.02, 0.04, M.plasticD, 0, 1.6, 0, g);
      [-1, 1].forEach(s => { const l = CY(0.024, 0.024, 1.75, M.steel, s * 0.52, 0.86, 0.16, g); l.rotation.x = 0.16; });
      CY(0.024, 0.024, 1.04, M.steel, 0, 0.52, -0.3, g).rotation.x = -0.4;
      B(1.1, 0.03, 0.03, M.steel, 0, 1.06, 0.1, g, { cast: false }); } },
  paper: { face: [0.56, 0.4], px: 768, at: [0, 0.775, 0.06], flat: true, fp: { w: 1.14, d: 0.68, y: 1.1 },
    build(g) {
      B(1.1, 0.74, 0.62, M.woodMid, 0, 0.37, 0, g); B(1.14, 0.05, 0.66, M.woodDark, 0, 0.76, 0, g);
      [-1, 1].forEach(s => B(0.06, 0.7, 0.06, M.woodDark, s * 0.5, 0.35, 0.27, g));
      B(0.3, 0.012, 0.22, M.paperW, -0.32, 0.785, -0.12, g, { ry: 0.12, cast: false }); } },
  screen: { face: [0.9, 0.52], px: 1024, at: [0, 1.08, 0.028], glow: 1.25, fp: { w: 1.0, d: 0.34, y: 1.5 },
    build(g) {
      CY(0.19, 0.22, 0.03, M.steel, 0, 0.015, 0, g); CY(0.028, 0.028, 0.72, M.steel, 0, 0.38, 0, g);
      B(1.0, 0.62, 0.05, M.plasticD, 0, 1.08, 0, g); B(0.26, 0.04, 0.2, M.steel, 0, 0.75, 0.04, g, { cast: false }); } },
  cloth: { face: [0.3, 0.3], px: 384, at: [0, 0.545, 0.02], flat: true, transparent: true, fp: { w: 0.7, d: 0.56, y: 0.8 },
    build(g) {
      B(0.66, 0.5, 0.5, M.woodMid, 0, 0.25, 0, g); B(0.7, 0.04, 0.54, M.woodDark, 0, 0.52, 0, g);
      B(0.34, 0.012, 0.34, M.leather, 0, 0.542, 0.02, g, { cast: false }); } },
  card: { face: [0.44, 0.28], px: 512, at: [0, 0.766, 0], flat: true, fp: { w: 0.96, d: 0.62, y: 1.0 },
    build(g) {
      B(0.9, 0.72, 0.56, M.steel, 0, 0.36, 0, g); B(0.96, 0.04, 0.6, M.glassC, 0, 0.74, 0, g, { cast: false });
      [-1, 1].forEach(s => B(0.04, 0.72, 0.04, M.steel, s * 0.44, 0.36, 0.27, g)); } }
};

/* Draw a thing's face. Called again when a second look changes what it shows:
   the staple comes off the flow chart, the pencil note is corrected. */
function thingFace(g, it, art) {
  const H = HOLDER[it.is] || HOLDER.paper, [fw, fh] = H.face;
  const draw = FACE[art.kind] || FACE.rows;
  const face = canvasPlane(fw, fh, H.px, Math.round(H.px * fh / fw), (c, w, h) => {
    c.clearRect(0, 0, w, h); draw(c, w, h, art);
  }, H.glow ? { glow: H.glow } : { lit: true, transparent: !!H.transparent });
  if (H.flat) face.rotation.x = -Math.PI / 2;
  face.position.set(H.at[0], H.at[1], H.at[2]);
  g.add(face);
  return face;
}

/* Build one of a quest's things into a group the room has already placed. */
function buildThing(g, it, revealed) {
  const H = HOLDER[it.is] || HOLDER.paper;
  H.build(g);
  const art = revealed && it.art.then ? { ...it.art, ...it.art.then } : it.art;
  return { fp: H.fp, face: thingFace(g, it, art), group: g };
}

/* Swap a thing's face for the one its second look reveals. */
function revealThing(th) {
  if (!th.it.art.then || th.shown) return;
  th.shown = true;
  th.group.remove(th.face);
  th.face.geometry.dispose();
  th.face = thingFace(th.group, th.it, { ...th.it.art, ...th.it.art.then });
}

/* ════════════════════════════════════════════════════════════════════════
   12b. SAVE — what the building remembers about each quest
   ════════════════════════════════════════════════════════════════════════ */
function questProg(id) {
  const base = { seen: false, looked: [], asked: [], have: [], can: [],
    runs: [], slots: {}, tries: 0, spent: 0, topups: 0, done: false };
  const p = S.quests[id];
  if (!p) return (S.quests[id] = base);
  for (const k of Object.keys(base)) if (p[k] === undefined) p[k] = base[k];  // older saves
  return p;
}
/* Credits left. Running out never shuts anyone out: the supervisor tops it up,
   and the record keeps the count. */
const purse = (Q, p) => Q.budget.credits + p.topups * Q.budget.topup - p.spent;
function unlock(Q, p, opens) {
  const fresh = [];
  for (const id of (opens || {}).samples || []) if (!p.can.includes(id)) { p.can.push(id); fresh.push(Q.samples.find(s => s.id === id)); }
  for (const id of (opens || {}).assays || []) if (!p.can.includes(id)) { p.can.push(id); fresh.push(Q.assays.find(a => a.id === id)); }
  if (fresh.length) persist();
  return fresh.filter(Boolean);
}

/* ════════════════════════════════════════════════════════════════════════
   16b. THE FOYER — four hall doors, and the ledger of what has been closed
   ════════════════════════════════════════════════════════════════════════ */
function doorFrame(g, w, h, m = M.walnut) {
  const hw = w / 2;
  [-1, 1].forEach(s => { B(0.3, h, 0.42, m, s * (hw - 0.15), h / 2, 0.21, g); B(0.38, 0.1, 0.48, M.brass, s * (hw - 0.15), h + 0.03, 0.21, g); });
  B(w, 0.28, 0.46, m, 0, h + 0.14, 0.21, g);
  B(w + 0.06, 0.05, 0.5, M.brass, 0, h - 0.02, 0.21, g, { cast: false });
}

function buildFoyer() {
  const L = new Level('foyer', 26, 19); BUILD = L; L.halls = [];
  lighting(L, FOYER_CFG); shell(L, 'hub', 'hub');

  const seal = canvasPlane(7.4, 7.4, 1024, 1024, (g, w) => {
    const c = w / 2; g.clearRect(0, 0, w, w);
    g.fillStyle = 'rgba(13,34,35,.86)'; g.beginPath(); g.arc(c, c, 498, 0, 7); g.fill();
    g.strokeStyle = '#c9a35c'; g.lineWidth = 10; g.beginPath(); g.arc(c, c, 490, 0, 7); g.stroke();
    g.lineWidth = 3; g.beginPath(); g.arc(c, c, 452, 0, 7); g.stroke(); g.beginPath(); g.arc(c, c, 296, 0, 7); g.stroke();
    for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2; g.save(); g.translate(c + Math.cos(a) * 471, c + Math.sin(a) * 471); g.rotate(a); g.fillStyle = '#c9a35c'; g.fillRect(-3, -9, 6, 18); g.restore(); }
    g.fillStyle = '#eed49a'; g.textAlign = 'center'; g.font = `900 66px ${SERIF}`;
    const txt = '證據之廳 ✦ THE HALLS OF EVIDENCE ✦ '; const ch = [...txt];
    ch.forEach((x, i) => { const a = -Math.PI / 2 + i / ch.length * Math.PI * 2; g.save(); g.translate(c + Math.cos(a) * 376, c + Math.sin(a) * 376); g.rotate(a + Math.PI / 2); g.fillText(x, 0, 0); g.restore(); });
    g.font = `900 120px ${SERIF}`; g.fillText('證', c, c - 10); g.font = `600 44px ${FONT}`; g.fillText('據', c, c + 70);
  }, { transparent: true, lit: true });
  seal.rotation.x = -Math.PI / 2; seal.position.set(0, 0.008, 0); L.static.add(seal);

  HALLS.forEach((H, i) => {
    const side = i < 2 ? 'N' : 'S', x = (i % 2 ? 1 : -1) * 6.2;
    const g = L.onWall(side, x, 0, 0);
    doorFrame(g, 3.4, 3.1);
    B(2.6, 2.95, 0.06, M.black, 0, 1.48, 0.04, g, { cast: false });
    const plate = canvasPlane(2.3, 0.56, 690, 168, (c, w, h) => {
      c.fillStyle = '#12282a'; c.fillRect(0, 0, w, h);
      c.strokeStyle = H.css; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = '#f4ecd8'; c.font = `900 60px ${SERIF}`; c.fillText(H.name, 28, 86);
      c.fillStyle = H.css; c.font = `600 22px ${MONO}`; c.fillText(H.en, 30, 128);
      c.fillStyle = '#b9b2a2'; c.font = `500 26px ${FONT}`; c.textAlign = 'right'; c.fillText(H.sub, w - 28, 122);
    }, { glow: 1.0 });
    plate.position.set(0, 2.46, 0.1); g.add(plate);
    L.wallify(g, side);

    const f = SIDE_F[side], dz = (side === 'N' ? -L.D / 2 : L.D / 2);
    L.light(H.accent, 7, 6.5, x, 2.1, dz + f[1] * 1.4);
    const glow = canvasPlane(2.8, 1.2, 560, 240, (c, w, h) => {
      c.clearRect(0, 0, w, h); const gr = c.createRadialGradient(w / 2, 0, 8, w / 2, 0, w * 0.6);
      gr.addColorStop(0, H.css); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
    });
    glow.material.blending = THREE.AdditiveBlending; glow.material.depthWrite = false;
    glow.rotation.x = -Math.PI / 2; glow.position.set(x, 0.01, dz + f[1] * 0.6); L.static.add(glow);

    const tally = Labels.add('lbl-sign', '', V3(x, 3.42, dz + f[1] * 0.25), { scale: 10, min: 0.45, max: 1, range: 30 });
    L.halls[i] = { H, tally };
    L.addInter({ id: 'hall' + i, kind: 'hall', x, z: dz + f[1] * 1.4, r: 1.9, y: 3.3,
      hx: x, hz: dz + f[1] * 0.3, hw: 3.0, hh: 3.1, hd: 0.8,
      verb: '進入', label: () => H.name, act: () => Game.enterHall(i) });
  });

  const bb = L.onWall('W', 0, 1.72, 0.02);
  B(2.8, 1.6, 0.06, M.woodDark, 0, 0, 0, bb); B(2.64, 1.46, 0.03, M.cork, 0, 0, 0.04, bb, { cast: false });
  const note = canvasPlane(2.46, 1.3, 738, 390, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    const cards = [['查案的方法', '看　問　對照　再看一次'], ['走動', 'WASD 或拖曳畫面'],
      ['調查', '靠近發亮處按 E'], ['交代', '湊齊證據才能回答']];
    cards.forEach(([t, s], i) => {
      const x0 = 22 + (i % 2) * 356, y0 = 18 + Math.floor(i / 2) * 186;
      g.fillStyle = i === 0 ? '#eed49a' : '#f4ecd8'; g.fillRect(x0, y0, 324, 166);
      g.fillStyle = '#2b2a22'; g.font = `900 40px ${SERIF}`; g.fillText(t, x0 + 20, y0 + 60);
      g.font = `600 26px ${FONT}`; fitText(g, s, x0 + 20, y0 + 120, 290, 26, 600);
      g.fillStyle = '#b63a2c'; g.beginPath(); g.arc(x0 + 300, y0 + 22, 9, 0, 7); g.fill();
    });
  });
  note.position.z = 0.075; bb.add(note); L.wallify(bb, 'W');
  L.addInter({ id: 'guidebook', kind: 'board', x: -L.W / 2 + 1.2, z: 0, r: 1.8, y: 2.8,
    hx: -L.W / 2 + 0.3, hz: 0, hw: 0.6, hh: 2.6, hd: 3.0, verb: '閱讀', label: () => '查案的方法', act: () => Game.openHelp() });

  const ledger = L.onWall('E', 0, 1.7, 0.02);
  B(2.6, 1.5, 0.06, M.walnut, 0, 0, 0, ledger);
  const lp = canvasPlane(2.42, 1.34, 726, 402, (g, w, h) => {
    g.fillStyle = '#1a2b2c'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#c9a35c'; g.lineWidth = 3; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#eed49a'; g.font = `900 44px ${SERIF}`; g.fillText('結案登記簿', 32, 70);
    g.fillStyle = '#9fb3b0'; g.font = `500 24px ${FONT}`;
    g.fillText('每一件交代清楚的案子，會寫在這裡。', 32, 116);
    g.strokeStyle = '#2f4a48'; g.lineWidth = 2;
    for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(32, 160 + i * 38); g.lineTo(w - 32, 160 + i * 38); g.stroke(); }
  }, { lit: true });
  lp.position.z = 0.062; ledger.add(lp); L.wallify(ledger, 'E');
  L.ledgerLabel = Labels.add('lbl-tool', '', V3(L.W / 2 - 0.35, 2.62, 0), { scale: 9, min: 0.45, max: 1, range: 22 });
  L.addInter({ id: 'ledger', kind: 'board', x: L.W / 2 - 1.2, z: 0, r: 1.8, y: 2.8,
    hx: L.W / 2 - 0.3, hz: 0, hw: 0.6, hh: 2.6, hd: 2.8, verb: '查看', label: () => '結案登記簿', act: () => Game.openLedger() });

  bookshelf(L, 'W', -7.4, 2.2, 2.6); bookshelf(L, 'W', 7.4, 2.2, 2.6);
  bookshelf(L, 'E', -7.4, 2.2, 2.6); bookshelf(L, 'E', 7.4, 2.2, 2.6);
  sconce(L, 'W', -4.0); sconce(L, 'W', 4.0); sconce(L, 'E', -4.0); sconce(L, 'E', 4.0);
  sconce(L, 'N', 0, 2.5, 0xffc77a, 4); sconce(L, 'S', 0, 2.5, 0xffc77a, 4);
  [[-11.8, -8.6], [11.8, -8.6], [-11.8, 8.6], [11.8, 8.6]].forEach(([x, z]) => decoPlant(L, x * 0.96, z * 0.96, 1.1));
  rug(L, 4.4, 2.4, '#3a1f1a', '#c9a35c', 0, 0);
  L.examine(0, 1.6, '地上的印記', '一枚嵌在地板上的銅印，中央刻著一個「證」字。外圈的字跑了一圈：證據之廳。',
    { r: 2.0, hx: 0, hz: 0, hw: 2.2, hd: 2.2, hh: 0.3 });
  L.light(0xffd9a0, 10, 10, 0, 3.2, 0);
  dustMotes(L, 0xfff1d0, 220);
  L.spawn = { x: 0, z: 0, h: 0 };
  mergeStatic(L.static); BUILD = null; return L;
}

/* ════════════════════════════════════════════════════════════════════════
   16c. A HALL — five doors, each one quest
   ════════════════════════════════════════════════════════════════════════ */
function buildHall(hi) {
  const H = HALLS[hi], L = new Level('hall' + hi, 28, 14); BUILD = L; L.hi = hi; L.doors = [];
  lighting(L, HALL_CFG(H)); shell(L, H.floor, H.wall);

  H.doors.forEach((qid, i) => {
    const x = -10.4 + i * 5.2, g = L.onWall('N', x, 0, 0);
    const Q = QUESTS[qid], ready = !!Q, p = ready ? questProg(qid) : null;
    doorFrame(g, 3.0, 2.9, ready ? M.walnut : M.woodDark);
    B(2.3, 2.75, 0.06, ready ? M.black : M.plasticD, 0, 1.38, 0.04, g, { cast: false });
    const title = Q ? Q.title : PLANNED[qid];
    const plate = canvasPlane(2.08, 0.5, 624, 150, (c, w, h) => {
      c.fillStyle = ready ? '#12282a' : '#20211e'; c.fillRect(0, 0, w, h);
      c.strokeStyle = ready ? H.css : '#4a4a44'; c.lineWidth = 3; c.strokeRect(6, 6, w - 12, h - 12);
      c.fillStyle = ready ? '#f4ecd8' : '#6b6a62'; c.font = `900 46px ${SERIF}`;
      fitText(c, title, 26, 74, w - 52, 46, 900, SERIF);
      c.fillStyle = ready ? H.css : '#4a4a44'; c.font = `600 20px ${MONO}`;
      c.textAlign = 'right'; c.fillText(qid.toUpperCase(), w - 26, 118);
      if (ready && p.done) { c.fillStyle = '#8ddacb'; c.textAlign = 'left'; c.font = `700 24px ${FONT}`; c.fillText('已交代', 26, 118); }
    }, { glow: ready ? 1.0 : 0.55 });
    plate.position.set(0, 2.3, 0.1); g.add(plate);
    L.wallify(g, 'N');

    const dz = -L.D / 2;
    if (ready) {
      L.light(H.accent, 5.5, 5.5, x, 2.0, dz + 1.3);
      const glow = canvasPlane(2.5, 1.1, 500, 220, (c, w, h) => {
        c.clearRect(0, 0, w, h); const gr = c.createRadialGradient(w / 2, 0, 8, w / 2, 0, w * 0.6);
        gr.addColorStop(0, p.done ? '#8ddacb' : H.css); gr.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = gr; c.fillRect(0, 0, w, h);
      });
      glow.material.blending = THREE.AdditiveBlending; glow.material.depthWrite = false;
      glow.rotation.x = -Math.PI / 2; glow.position.set(x, 0.01, dz + 0.58); L.static.add(glow);
    }
    L.doors.push({ qid, ready });
    L.addInter({ id: 'door' + i, kind: 'door', x, z: dz + 1.35, r: 1.8, y: 3.1,
      hx: x, hz: dz + 0.3, hw: 2.6, hh: 2.9, hd: 0.8,
      verb: ready ? '進入' : '查看', label: () => title, act: () => Game.openDoor(hi, i) });
  });

  const bb = L.onWall('S', -8.2, 1.7, 0.02);
  B(3.0, 1.5, 0.06, M.woodDark, 0, 0, 0, bb); B(2.84, 1.36, 0.03, M.cork, 0, 0, 0.04, bb, { cast: false });
  const hp = canvasPlane(2.68, 1.24, 804, 372, (g, w, h) => {
    g.fillStyle = '#f4ecd8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b2a22'; g.font = `900 52px ${SERIF}`; g.fillText(H.name, 30, 74);
    g.fillStyle = '#7a7466'; g.font = `600 27px ${FONT}`; g.fillText(H.sub, 30, 124);
    g.strokeStyle = '#c9a35c'; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 146); g.lineTo(w - 30, 146); g.stroke();
    g.fillStyle = '#5b574c'; g.font = `500 25px ${FONT}`;
    ['五扇門，五件沒有交代完的事。', '看過的東西，拿到新線索以後再看一次。',
      '回答之前，先把支持你的證據挑出來。'].forEach((t, i) => g.fillText('· ' + t, 30, 196 + i * 48));
  }, { lit: true });
  hp.position.z = 0.075; bb.add(hp); L.wallify(bb, 'S');
  L.examineWall('S', -8.2, 3.0, 2.5, '廳前的說明牌', H.name + '。' + H.sub + '。每一扇門後面，有一個人在等你把話講清楚。');

  [-12.0, 12.0].forEach(x => { bookshelf(L, 'S', x * 0.52, 2.2, 2.6); });
  sconce(L, 'W', 0, 2.4); sconce(L, 'E', 0, 2.4); sconce(L, 'S', -4.4); sconce(L, 'S', 7.6);
  [[-12.6, 5.2], [12.6, 5.2]].forEach(([x, z]) => decoPlant(L, x, z, 1.05));
  rug(L, 22, 2.2, '#2a1f1c', H.css, 0, 2.0);
  exitDoor(L, '回到證據之廳');
  L.light(0xffd9a0, 8, 12, 0, 3.2, 0);
  dustMotes(L, 0xfff1d0, 160);
  L.spawn = { x: 0, z: 2.8, h: Math.PI };
  mergeStatic(L.static); BUILD = null; return L;
}

/* ════════════════════════════════════════════════════════════════════════
   16d. A QUEST ROOM — the things named in the quest, and the people in it
   ════════════════════════════════════════════════════════════════════════ */
function buildQuest(qid) {
  const Q = QUESTS[qid], sh = SHELL[Q.room.shell] || SHELL.ward;
  const L = new Level('q' + qid, 16, 13); BUILD = L; L.quest = Q; L.things = [];
  lighting(L, { bg: sh.bg, fog: [sh.bg, 20, 48], hemi: sh.hemi, sun: sh.sun, exposure: sh.exposure });
  shell(L, sh.floor, sh.wall);

  const p = questProg(qid);
  Q.items.forEach(it => {
    const [x, z] = it.at;
    // Things near a wall face into the room; things in the middle face the door.
    const nearW = Math.abs(x) > L.W / 2 - 2.4, nearN = z < -L.D / 2 + 2.4, nearS = z > L.D / 2 - 2.4;
    const ry = nearW ? (x < 0 ? Math.PI / 2 : -Math.PI / 2) : nearN ? 0 : nearS ? Math.PI : Math.atan2(-x, -z);
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; L.static.add(g);
    const built = buildThing(g, it, p.looked.includes(it.id + '+'));
    const fp = built.fp;
    L.foot(x, z, fp.w, fp.d, ry);
    const fv = [Math.sin(ry), Math.cos(ry)];
    const fx = x + fv[0] * (fp.d / 2 + 0.78), fz = z + fv[1] * (fp.d / 2 + 0.78);
    const lp = V3(x, fp.y + 0.28, z);
    L.things.push({ it, lp, y0: fp.y + 0.28, group: built.group, face: built.face });
    const bench = !!it.bench;
    L.addInter({ id: 'it' + it.id, kind: 'thing', x: fx, z: fz, r: 1.5, y: fp.y + 0.4,
      hx: x, hz: z, hw: fp.w, hh: fp.y, hd: fp.d,
      verb: bench ? '填單' : '查看', label: () => it.name,
      act: () => bench ? Game.openBench() : Game.lookAt(it.id) });
  });
  L.updaters.push((dt, t) => L.things.forEach((th, i) => { th.lp.y = th.y0 + Math.sin(t * 2.0 + i * 1.7) * 0.035; }));

  // The people. Each stands where the quest puts them and turns to face the room.
  Q.cast.forEach(c => {
    const spec = { ...(PEOPLE[c.body] || PEOPLE.guide || {}), name: c.name, role: c.role };
    const a = new Actor(c.id, spec);
    L.dyn.add(a.root); L.actors[c.id] = a;
    a.place(c.at[0], c.at[1], Math.atan2(-c.at[0], -c.at[1]));
    a.restHeading = a.heading;
    L.circle(c.at[0], c.at[1], 0.4);
    const ap = V3(c.at[0], 2.16, c.at[1]);
    a.qmark = Labels.add('lbl-pin', '·', () => ap, { scale: 9, min: 0.5, max: 1.1, range: 22 });
    L.addInter({ id: 'np' + c.id, kind: 'npc', key: c.id, x: c.at[0], z: c.at[1] + 0.9, r: 1.5, y: 2.0,
      hx: c.at[0], hz: c.at[1], hw: 0.9, hh: 1.9, hd: 0.9,
      verb: '交談', label: () => c.name, act: () => Game.talkTo(c.id) });
  });

  // The board: where the investigator has to say what they think. It faces the
  // door, so it is the first and the last thing seen.
  const bz = -L.D / 2 + 0.45;
  const bg = L.onWall('N', 0, 1.6, 0.04);
  B(3.0, 1.7, 0.08, M.woodDark, 0, 0, 0, bg);
  B(2.82, 1.52, 0.03, M.cork, 0, 0, 0.055, bg, { cast: false });
  const bp = canvasPlane(2.66, 1.4, 798, 420, (g, w, h) => {
    g.fillStyle = '#f7f2e4'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b2a22'; g.font = `900 50px ${SERIF}`; g.fillText('交代板', 30, 72);
    g.strokeStyle = '#c9a35c'; g.lineWidth = 3; g.beginPath(); g.moveTo(30, 96); g.lineTo(w - 30, 96); g.stroke();
    g.fillStyle = '#6b6559'; g.font = `600 27px ${FONT}`;
    fitText(g, Q.client.asks, 30, 156, w - 60, 27, 600);
    g.fillStyle = '#8a857a'; g.font = `500 23px ${FONT}`; g.fillText('—— ' + Q.client.name, 30, h - 40);
    g.strokeStyle = '#ded7c4'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(30, 200 + i * 42); g.lineTo(w - 30, 200 + i * 42); g.stroke(); }
  }, { glow: 0.95 });
  bp.position.z = 0.09; bg.add(bp); L.wallify(bg, 'N');
  L.boardLabel = Labels.add('lbl-sign active', `<b>${esc(Q.board.title)}</b><small>寫三行，每一行附上你的單子</small>`,
    V3(0, 2.72, bz), { scale: 10, min: 0.45, max: 1, range: 24 });
  L.addInter({ id: 'board', kind: 'board', x: 0, z: bz + 1.3, r: 1.7, y: 2.6,
    hx: 0, hz: bz, hw: 3.0, hh: 2.5, hd: 0.5, verb: '交代', label: () => Q.board.title, act: () => Game.openBoard() });

  // Dressing: the room should feel like a place, not a test sheet. Each entry
  // gets the window's view line and whatever few props make it that place.
  const dress = DRESS[Q.room.dress] || DRESS.plain;
  [4.6, 1.2, -2.4].forEach(t => windowPane(L, 'W', t, 2.2, 1.7, 1.3, LIGHTMOOD[Q.room.light] || skyDay, false, dress.view));
  dress.props && dress.props(L);
  bookshelf(L, 'E', -4.2, 2.2, 2.5);
  sconce(L, 'E', 2.6); sconce(L, 'N', -4.5, 2.4, 0xffc77a, 3); sconce(L, 'N', 4.5, 2.4, 0xffc77a, 3);
  decoPlant(L, -6.6, -5.9, 1.0); decoPlant(L, 6.6, 5.0, 1.0);
  rug(L, 5.2, 3.6, '#24302e', '#c9a35c', 0, 0.6);
  exitDoor(L, '離開這個房間');
  L.light(0xffe3b8, 8, 11, 0, 3.0, 0);
  dustMotes(L, 0xfff1d0, 140);
  L.spawn = { x: 0, z: 3.4, h: Math.PI };
  mergeStatic(L.static); BUILD = null; return L;
}

/* ════════════════════════════════════════════════════════════════════════
   23. LOOKING, ASKING, AND RUNNING THE LAB
   ════════════════════════════════════════════════════════════════════════ */

/* Nothing in a room hands over evidence. Things give you somewhere to look and
   people give you somewhere to ask; the evidence only comes out of experiments
   the investigator designs, and most designs settle nothing. */

const sampleOf = (Q, id) => Q.samples.find(s => s.id === id);
const assayOf = (Q, id) => Q.assays.find(a => a.id === id);
const armOf = (Q, id) => Q.arms.find(c => c.id === id);
const runKey = r => `${r.sample}|${r.assay}|${r.arm}`;

function gained(list) {
  if (!list.length) return '';
  return `<p class="gained">用得上了：${list.map(x => esc(x.name)).join('、')}</p>`;
}

function lookAt(id) {
  const L = G.level, Q = L.quest, p = questProg(Q.id);
  const it = Q.items.find(x => x.id === id); if (!it) return;
  const first = !p.looked.includes(id);
  if (first) { p.looked.push(id); persist(); }
  const fresh = unlock(Q, p, it.opens);
  openPanel(
    `<div class="look"><div class="panel-head"><span class="label">${esc(it.name)}</span></div>` +
    `<p>${esc(it.look)}</p>${gained(fresh)}</div>`,
    { kind: 'look' });
  Voice.speak(it.look, 'guide');
}

/* ── people ─────────────────────────────────────────────────────────────── */

function talkTo(who) {
  const L = G.level, Q = L.quest, p = questProg(Q.id);
  const c = Q.cast.find(x => x.id === who); if (!c) return;
  const line = p.done ? c.says.done : p.asked.length ? c.says.mid : c.says.open;
  say([{ who: c.id, text: line }], { keepShot: true }).then(() => askMenu(c));
}

function askMenu(c) {
  const L = G.level, Q = L.quest, p = questProg(Q.id);
  const draw = () => {
    const open = (c.asks || []).filter(a =>
      (!a.needs || p.looked.includes(a.needs)) && (!a.topup || purse(Q, p) < 6));
    const rows = open.map(a => {
      const asked = p.asked.includes(a.id) && !a.repeat, poor = !asked && a.cost > purse(Q, p);
      return `<button class="opt ask${asked ? ' used' : ''}" data-act="ask" data-id="${a.id}"${poor ? ' disabled' : ''}>` +
        `<span>${esc(a.q)}</span><em>${a.topup ? '＋' + Q.budget.topup + ' 點' : a.cost ? a.cost + ' 點' : '免費'}</em></button>`;
    }).join('');
    openPanel(
      `<div class="ask-sheet"><div class="panel-head"><span class="label">${esc(c.name)}</span>` +
      `<span class="purse">剩 ${purse(Q, p)} 點</span></div>` +
      `<p class="aside">${esc(c.role)}</p><div class="opts">${rows}</div>` +
      (p.asked.length ? '' : '<p class="aside">問話也要扣額度。先想清楚你要分開的是哪兩種可能。</p>'),
      { kind: 'ask', on: { ask: d => {
        const a = (c.asks || []).find(x => x.id === d.id); if (!a) return;
        const again = p.asked.includes(a.id);
        if (a.topup) { p.topups++; if (!again) p.asked.push(a.id); persist(); updateHUD(); }
        else if (!again) { p.spent += a.cost; p.asked.push(a.id); persist(); updateHUD(); }
        const fresh = again ? [] : unlock(Q, p, a.opens);
        closePanel();
        say([{ who: c.id, text: a.a }], { keepShot: true }).then(() => {
          if (fresh.length) toast(`用得上了：${fresh.map(x => x.name).join('、')}`);
          draw();
        });
      } } });
  };
  draw();
}

/* ── the bench ──────────────────────────────────────────────────────────── */

/* The result of a design the quest did not author. It is never a number: an
   honest non-result says what the design cannot separate, and nothing more. */
function blankRun(Q, s, a, c) {
  if (!a.needs.includes(s.what))
    return { shows: `${a.blank}你給的是「${s.name}」，做不出來。`, rules: [], supports: [], refused: true };
  if (c.id === 'c_none')
    return { shows: `做出來了，可是沒有另一組數字站在旁邊，這個結果分不開任何一種可能。`, rules: [], supports: [] };
  return { shows: `做出來了，可是「${s.name}」這份資料裡分不出「${c.name}」這兩邊，所以這個比較做不成。`, rules: [], supports: [] };
}

function findRun(Q, s, a, c) {
  return Q.runs.find(r => r.sample === s.id && r.assay === a.id && r.arm === c.id) || null;
}

function openBench() {
  const L = G.level, Q = L.quest, p = questProg(Q.id);
  let sel = { sample: null, assay: null, arm: null }, note = '';
  const draw = () => {
    const owned = id => p.have.includes(id);
    const avail = id => p.can.includes(id);
    const cell = (kind, x, extra) => {
      const on = sel[kind] === x.id;
      const cost = kind === 'sample' && !owned(x.id) ? x.cost : kind === 'assay' ? x.cost : 0;
      return `<button class="chip${on ? ' on' : ''}" data-act="pick" data-kind="${kind}" data-id="${x.id}">` +
        `<b>${esc(x.name)}</b><span>${esc(x.note)}</span>` +
        (cost ? `<em>${cost} 點</em>` : extra ? `<em>${extra}</em>` : '') + `</button>`;
    };
    const samples = Q.samples.filter(s => avail(s.id)).map(s => cell('sample', s, owned(s.id) ? '已調閱' : '')).join('');
    const assays = Q.assays.filter(a => avail(a.id)).map(a => cell('assay', a)).join('');
    const arms = Q.arms.map(c => cell('arm', c, '')).join('');
    const s = sel.sample && sampleOf(Q, sel.sample), a = sel.assay && assayOf(Q, sel.assay), c = sel.arm && armOf(Q, sel.arm);
    const cost = (s && !owned(s.id) ? s.cost : 0) + (a ? a.cost : 0);
    const ready = s && a && c, poor = ready && cost > purse(Q, p);
    openPanel(
      `<div class="bench"><div class="panel-head"><span class="label">檢驗申請單</span>` +
      `<span class="purse">剩 ${purse(Q, p)} 點</span></div>` +
      `<div class="col"><h4>檢體</h4><div class="chips">${samples || '<p class="aside">還沒有可以調閱的東西。去房間裡看看，或者問人。</p>'}</div></div>` +
      `<div class="col"><h4>方法</h4><div class="chips">${assays || '<p class="aside">還沒有可以做的檢驗。</p>'}</div></div>` +
      `<div class="col"><h4>跟什麼比</h4><div class="chips">${arms}</div></div>` +
      `<div class="run-bar">` +
      `<p class="note">${note ? esc(note) : ready ? `要花 ${cost} 點。` : '三欄都要填。第三欄最多人空著。'}</p>` +
      `<button class="go" data-act="go"${ready && !poor ? '' : ' disabled'}>送單</button>` +
      `</div>` +
      (p.runs.length ? `<p class="aside">已經跑過 ${p.runs.length} 張單子，手記裡看得到。</p>` : '') +
      `</div>`,
      { kind: 'bench', on: {
        pick: d => { sel[d.kind] = sel[d.kind] === d.id ? null : d.id; note = ''; draw(); },
        go: () => {
          const s = sampleOf(Q, sel.sample), a = assayOf(Q, sel.assay), c = armOf(Q, sel.arm);
          const paid = (p.have.includes(s.id) ? 0 : s.cost) + a.cost;
          const found = findRun(Q, s, a, c), res = found || blankRun(Q, s, a, c);
          // a refused design costs only the sample you pulled, not the assay
          p.spent += res.refused ? (p.have.includes(s.id) ? 0 : s.cost) : paid;
          if (!p.have.includes(s.id)) p.have.push(s.id);
          const rec = { sample: s.id, assay: a.id, arm: c.id, shows: res.shows,
            rules: res.rules || [], supports: res.supports || [], why: res.why || '',
            where: res.where || '', src: res.src || '', at: p.runs.length + 1 };
          if (!p.runs.some(r => runKey(r) === runKey(rec))) p.runs.push(rec);
          persist(); updateHUD();
          showResult(Q, rec, () => { sel = { sample: null, assay: null, arm: null }; note = ''; draw(); });
        }
      } });
  };
  draw();
}

/* A case draws on several papers; every written result says which one it came from. */
function papersOf(Q) { return Q.papers || (Q.paper ? [Object.assign({ key: 'A' }, Q.paper)] : []); }
function paperOf(Q, key) { return papersOf(Q).find(x => x.key === key) || null; }
function shortCite(x) { return x.short || ((x.authors || '').split(/[,， ]/)[0] + ' ' + x.year); }
function sourceLine(Q, rec) {
  const x = rec.src && paperOf(Q, rec.src);
  return x ? `${shortCite(x)}　${rec.where}` : rec.where;
}

function showResult(Q, rec, back) {
  const s = sampleOf(Q, rec.sample), a = assayOf(Q, rec.assay), c = armOf(Q, rec.arm);
  const idle = !rec.rules.length && !rec.supports.length;
  openPanel(
    `<div class="result"><div class="panel-head"><span class="label">第 ${rec.at} 張單子</span></div>` +
    `<p class="design">${esc(s.name)} ／ ${esc(a.name)} ／ ${esc(c.name)}</p>` +
    `<p class="shows">${esc(rec.shows)}</p>` +
    (rec.where ? `<p class="where">出處　${esc(sourceLine(Q, rec))}</p>` : '') +
    (idle ? `<p class="idle">這一張分不開任何一種可能。</p>` : '') +
    `<div class="run-bar"><p class="note"></p><button class="go" data-act="back">再填一張</button></div></div>`,
    { kind: 'result', on: { back: () => back() } });
  Voice.speak(rec.shows, 'guide');
}

/* ── the briefing sheet ─────────────────────────────────────────────────── */

function openBoard() {
  const L = G.level, Q = L.quest, p = questProg(Q.id);
  if (p.done) return showPaper(Q, p);
  boardPanel(Q, p);
}

function boardPanel(Q, p) {
  let open = Q.board.slots.find(s => !p.slots[s.id]) || Q.board.slots[0];
  let pick = null, cite = [], note = '';
  const draw = () => {
    const slot = open, settled = !!p.slots[slot.id];
    const tabs = Q.board.slots.map(s =>
      `<button class="tab${s.id === slot.id ? ' on' : ''}${p.slots[s.id] ? ' ok' : ''}" data-act="tab" data-id="${s.id}">${esc(s.label)}</button>`).join('');
    const opts = slot.options.map(o =>
      `<button class="opt${pick === o.id ? ' on' : ''}" data-act="pick" data-id="${o.id}"${settled ? ' disabled' : ''}>${esc(o.text)}</button>`).join('');
    const runs = p.runs.map(r => {
      const on = cite.includes(runKey(r));
      return `<button class="run-card${on ? ' sel' : ''}" data-act="cite" data-k="${runKey(r)}"${settled ? ' disabled' : ''}>` +
        `<b>第 ${r.at} 張</b><span>${esc(r.shows)}</span></button>`;
    }).join('');
    openPanel(
      `<div class="sheet"><div class="panel-head"><span class="label">${esc(Q.board.title)}</span>` +
      `<span class="purse">剩 ${purse(Q, p)} 點</span></div>` +
      `<p class="aside">${esc(Q.board.intro)}</p><div class="tabs">${tabs}</div>` +
      `<h4>${esc(Q.families[slot.family].ask)}</h4><div class="opts">${opts}</div>` +
      `<h4>你要拿哪幾張單子來撐這句話</h4>` +
      `<div class="runs">${runs || '<p class="aside">你還沒有跑過任何單子。</p>'}</div>` +
      `<div class="run-bar"><p class="note">${esc(note)}</p>` +
      `<button class="go" data-act="hand"${pick && cite.length && !settled ? '' : ' disabled'}>交出這一行</button></div></div>`,
      { kind: 'board', on: {
        tab: d => { open = Q.board.slots.find(s => s.id === d.id); pick = null; cite = []; note = ''; draw(); },
        pick: d => { pick = pick === d.id ? null : d.id; note = ''; draw(); },
        cite: d => { cite = cite.includes(d.k) ? cite.filter(x => x !== d.k) : [...cite, d.k]; note = ''; draw(); },
        hand: () => judge(Q, p, open, pick, cite, draw, n => { note = n; })
      } });
  };
  draw();
}

/* The verdict is right when the cited runs leave exactly one possibility
   standing: every rival contradicted, and the answer itself supported by
   something the investigator actually ran. */
function judge(Q, p, slot, pickId, cite, draw, setNote) {
  const fam = Q.families[slot.family];
  const mentor = Q.board.mentor || Q.cast[0].id, voice = Q.board.voice || Q.cast[0].id;
  const chosen = p.runs.filter(r => cite.includes(runKey(r)));
  const members = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === slot.family);
  const truthIdx = members.indexOf(fam.truth);
  const right = slot.options[truthIdx];
  const ruled = new Set(chosen.flatMap(r => r.rules));
  const rivals = members.filter(h => h !== fam.truth);
  const missing = rivals.filter(h => !ruled.has(h));
  const supported = chosen.some(r => (r.supports || []).includes(fam.truth));
  p.tries++;

  if (pickId !== right.id) {
    // the answer is wrong: say which of the student's own runs contradicts it
    const picked = members[slot.options.findIndex(o => o.id === pickId)];
    const against = p.runs.find(r => r.rules.includes(picked));
    persist();
    return say([{ who: mentor, text: against
      ? `你自己第 ${against.at} 張單子就和這句話對不起來了。再看一次那張。`
      : '這句話你還沒有單子撐得住。先想：如果它是真的，你會看到什麼？去把那件事做出來。' }],
      { keepShot: true }).then(draw);
  }
  if (missing.length) {
    persist();
    return say([{ who: mentor, text:
      `這句話我同意，可是你交的單子還留著 ${missing.length} 種別的講法沒有擋掉。` +
      `其中一種是「${Q.hypotheses[missing[0]].text}」。你要怎麼把它排除？` }],
      { keepShot: true }).then(draw);
  }
  if (!supported) {
    persist();
    return say([{ who: mentor, text:
      '你把別的可能都擋掉了，可是沒有一張單子正面撐住你這句話。排除不等於證明。' }],
      { keepShot: true }).then(draw);
  }

  p.slots[slot.id] = { pick: pickId, cite: [...cite], tries: p.tries };
  if (!S.awarded[Q.id + ':' + slot.id]) {
    S.awarded[Q.id + ':' + slot.id] = true;
    // 60 for the line, up to 20 more for reaching it without wasted credits
    S.xp += 60 + Math.max(0, 20 - Math.max(0, p.spent - 23) * 2);
    persist(); updateHUD();
  }
  const all = Q.board.slots.every(s => p.slots[s.id]);
  if (all && !p.done) { p.done = true; if (!S.closed.includes(Q.id)) S.closed.push(Q.id); }
  persist(); Sound.sfx('good'); updateHUD();
  say([{ who: voice, text: Q.board.reply[slot.id] }], { keepShot: true })
    .then(() => { if (p.done) showPaper(Q, p); else draw(); });
}

function showPaper(Q, p) {
  const lines = Q.board.slots.map(slot => {
    const fam = Q.families[slot.family];
    const members = Object.keys(Q.hypotheses).filter(h => Q.hypotheses[h].family === slot.family);
    const given = p.slots[slot.id];
    const cited = p.runs.filter(r => (given.cite || []).includes(runKey(r)));
    const whys = members.map((h, i) => h === fam.truth
      ? `<li class="ok"><b>為什麼這樣說得通</b>${esc(slot.options[i].text)}——` +
        `${cited.filter(r => (r.supports || []).includes(h)).map(r => esc(r.shows)).join(' ') || ''}</li>`
      : `<li><b>「${esc(slot.options[i].text)}」為什麼不行</b>` +
        `${esc((p.runs.find(r => r.rules.includes(h)) || {}).shows || '這一條你沒有自己擋掉，是被別的單子連帶排除的。')}</li>`).join('');
    return `<div class="whyblock"><h4>${esc(fam.ask)}</h4>` +
      `<p class="said">${esc(slot.options.find(o => o.id === given.pick).text)}</p>` +
      `<p class="support">${cited.map(r => '第 ' + r.at + ' 張').join(' · ')}</p>` +
      `<ul class="whys">${whys}</ul></div>`;
  }).join('');
  const waste = p.spent - 23;
  openPanel(
    `<div class="paper"><div class="panel-head"><span class="label">這件事的根據</span></div>` +
    `<h2>${esc(Q.title)}</h2>${lines}` +
    `<p class="led">你一共跑了 ${p.runs.length} 張單子，用掉 ${p.spent} 點` +
    (p.topups ? `（中間追加過 ${p.topups} 次）` : '') + '。' +
    (p.runs.filter(r => !r.rules.length && !r.supports.length).length
      ? `其中 ${p.runs.filter(r => !r.rules.length && !r.supports.length).length} 張分不開任何東西——真的做研究就是這樣。` : '') + '</p>' +
    `<div class="cites"><h4>這個案子是從這幾篇論文拼起來的</h4>` +
    papersOf(Q).map(x =>
      `<p class="cite">${x.role ? `<b>${esc(x.role)}</b><br>` : ''}` +
      `${esc(x.authors)} ${esc(x.title)}. <i>${esc(x.journal)}</i> ${x.year};${esc(x.vol)}:${esc(x.pages)}. PubMed ${esc(x.pmid)}</p>`
    ).join('') + '</div>' +
    `<p class="aside">${esc(Q.note || (Q.paper && Q.paper.note) || '')}</p></div>`,
    { kind: 'paper' });
}

function openNotes() {
  const L = G.level, Q = L && L.quest;
  if (!Q) { say([{ who: 'guide', text: '「手記在房間裡才翻得開。先進一扇門吧。」' }]); return; }
  const p = questProg(Q.id);
  const left = Q.board.slots.filter(s => !p.slots[s.id]);
  const rows = p.runs.map(r => {
    const idle = !r.rules.length && !r.supports.length;
    return `<div class="run-row${idle ? ' idle' : ''}"><b>第 ${r.at} 張</b>` +
      `<small>${esc(sampleOf(Q, r.sample).name)} ／ ${esc(assayOf(Q, r.assay).name)} ／ ${esc(armOf(Q, r.arm).name)}</small>` +
      `<p>${esc(r.shows)}</p>` + (idle && r.why ? `<em>${esc(r.why)}</em>` : '') + '</div>';
  }).join('');
  openPanel(
    head('調查手記', Q.title) +
    `<p class="aside">${esc(Q.client.name)}問的是：${esc(Q.client.asks)}</p>` +
    (left.length ? `<p class="look">還要回答：${esc(Q.families[left[0].family].ask)}</p>`
      : '<p class="look">三行都交代完了。</p>') +
    `<p class="aside">額度剩 ${purse(Q, p)} 點，跑過 ${p.runs.length} 張單子。</p>` +
    (rows ? `<div class="runs read">${rows}</div>`
      : '<p class="look">還沒有跑過任何單子。房間裡走一圈，然後到工作檯填一張。</p>') +
    '<div class="row"><button class="btn primary" data-act="close">闔上</button></div>',
    { kind: 'notes' });
}

function openLedger() {
  const done = S.closed || [];
  const rows = HALLS.flatMap(H => H.doors.filter(q => QUESTS[q]).map(q =>
    `<div class="led ${done.includes(q) ? 'ok' : ''}"><b>${esc(QUESTS[q].title)}</b>
      <span>${esc(H.name)}</span><em>${done.includes(q) ? '已交代' : '還沒'}</em></div>`)).join('');
  openPanel(
    head('結案登記簿', `已經交代 ${done.length} 件`) +
    (rows || '<p class="look">還沒有可以查的案子。</p>') +
    '<div class="row"><button class="btn primary" data-act="close">闔上</button></div>', { kind: 'notes' });
}

/* ════════════════════════════════════════════════════════════════════════
   25. GAME FLOW — foyer, hall, room
   ════════════════════════════════════════════════════════════════════════ */
function refreshFoyer() {
  const L = G.level; if (!L || !L.halls) return;
  const done = S.closed || [];
  for (const h of L.halls) {
    const n = h.H.doors.filter(q => QUESTS[q]).length, k = h.H.doors.filter(q => done.includes(q)).length;
    Labels.set(h.tally, 'lbl-sign ' + (n && k === n ? 'done' : 'active'),
      `<b>${esc(h.H.name)}</b><small>${n ? `${k} / ${n} 已交代` : '尚未開放'}</small>`);
  }
  if (L.ledgerLabel) Labels.set(L.ledgerLabel, 'lbl-tool', `<b>登記簿</b><small>${done.length} 件</small>`);
  updateHUD();
}

async function goFoyer(fromHall = -1) {
  G.hall = null; G.quest = null;
  await switchLevel(buildFoyer, 'hub', L => {
    refreshFoyer(); addGuideInter(L);
    if (fromHall >= 0) {
      const x = (fromHall % 2 ? 1 : -1) * 6.2, s = fromHall < 2 ? -1 : 1;
      G.player.place(x, s * (L.D / 2 - 2.6), s < 0 ? 0 : Math.PI);
    } else G.player.place(L.spawn.x, L.spawn.z, L.spawn.h);
    placeGuideNear(L); Cam.tYaw = 0; Cam.tPitch = 0.52; Cam.tDist = baseDist(); snapCamera();
  });
  document.body.className = ''; G.mode = 'play'; updateHUD();
  if (!S.introSeen) { S.introSeen = true; persist(); await foyerIntro(); }
}

async function foyerIntro() {
  await say([
    { who: 'guide', text: '「你來了。我是小晴，今天陪你走這一趟。」' },
    { who: 'guide', text: `「${S.name}，這裡是證據之廳。四個廳，每個廳五扇門，門後各有一個人在等一句話。」` },
    { who: 'guide', text: IS_TOUCH ? '「左下角拖曳走路，也可以直接點地面或物件；右邊拖曳轉視角。」'
      : '「WASD 或方向鍵走路，按住 Shift 快一點；拖曳畫面轉視角，點地面或物件也可以。」' },
    { who: 'guide', text: '「房間裡發亮的地方都可以看。看過的東西，拿到新線索以後值得再回去看一次——牌子會從勾變成驚嘆號。」' },
    { who: 'guide', text: '「最後走到交代板前面，把你的判斷和支持它的證據一起交出去。猜是過不了的。」' }
  ]);
  if (IS_TOUCH) { const h = $('#touch-hint'); h.hidden = false; setTimeout(() => h.hidden = true, 9000); }
}

async function enterHall(i) {
  Sound.sfx('door'); G.quest = null;
  await switchLevel(() => buildHall(i), 'hall', L => {
    addGuideInter(L); G.player.place(L.spawn.x, L.spawn.z, L.spawn.h);
    placeGuideNear(L); Cam.tYaw = 0; Cam.tPitch = 0.52; Cam.tDist = baseDist(); snapCamera();
  });
  G.hall = i; document.body.className = 'in-hall in-hall-' + i; G.mode = 'play'; updateHUD();
  const H = HALLS[i], n = H.doors.filter(q => QUESTS[q]).length;
  toast(n ? `${H.name}　${H.sub}` : `${H.name}　這個廳還在整理`, n ? 'good' : '');
}

function openDoor(hi, di) {
  const H = HALLS[hi], qid = H.doors[di], Q = QUESTS[qid];
  if (!Q) {
    say([{ who: 'guide', text: `「〈${PLANNED[qid]}〉這一間還在寫，裡面是空的。沒有鎖著的門——寫好的隨時可以進，順序你自己決定。」` }]);
    return;
  }
  const p = questProg(qid);
  openPanel(
    head(H.name, Q.title) + `<p class="sub">${esc(Q.subtitle)}</p>` +
    `<div class="client"><span class="label">委託人</span><b>${esc(Q.client.name)}</b>
      <small>${esc(Q.client.is)}</small><p>「${esc(Q.client.asks)}」</p></div>` +
    (p.done ? '<p class="aside">這件事你已經交代過了。再進去可以重看房間和根據。</p>'
      : p.seen ? `<p class="aside">上次跑過 ${p.runs.length} 張單子，額度還剩 ${purse(Q, p)} 點。</p>` : '') +
    `<div class="row"><button class="btn primary" data-act="go">${p.done ? '再進去' : p.seen ? '繼續查' : '進去'}</button>
      <button class="btn" data-act="close">先不要</button></div>`,
    { kind: 'door', on: { go: () => { closePanel(); enterQuest(qid); } } });
}

async function enterQuest(qid) {
  const Q = QUESTS[qid], p = questProg(qid);
  Sound.sfx('door');
  await switchLevel(() => buildQuest(qid), 'quest', L => {
    G.player.place(L.spawn.x, L.spawn.z, L.spawn.h);
    placeGuideNear(L); addGuideInter(L);
    Cam.tYaw = 0; Cam.tPitch = 0.52; Cam.tDist = baseDist(); snapCamera();
  });
  G.quest = qid; document.body.className = 'in-room'; G.mode = 'play';
  if (!p.seen) {
    p.seen = true; persist();
    const c = Q.cast.find(x => x.role === '委託人') || Q.cast[0];
    G.cine = true;
    const el = $('#cine');
    el.innerHTML = `<div><div class="eyebrow">${esc((HALLS.find(h => h.doors.includes(qid)) || {}).name || '')}</div>
      <h1>${esc(Q.title)}</h1><p>${esc(Q.subtitle)}</p></div>`;
    el.hidden = false; document.body.classList.add('cine-bars');
    await wait(REDUCED ? 1100 : 3000);
    el.hidden = true; document.body.classList.remove('cine-bars'); G.cine = false;
    await say([
      { who: c.id, text: '「' + c.says.open + '」' },
      { who: 'guide', text: '「房間裡的東西只會給你方向。證據要自己做出來——工作檯上那張申請單，三欄都要填。」' },
      { who: 'guide', text: `「額度 ${purse(Q, p)} 點。問一句、調一份、做一次檢驗，都要扣。想清楚再送單。」` }
    ]);
  } else toast(p.done ? '這件事已經交代過了' : `繼續查　額度剩 ${purse(Q, p)} 點`, p.done ? 'good' : '');
}

/* The way out of whichever room the player is in. */
function leaveRoom() {
  if (G.quest) { enterQuest.hall = null; enterHall(G.hall || 0); return; }
  if (G.hall !== null && G.hall !== undefined) { goFoyer(G.hall); return; }
}
