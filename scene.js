import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { EXRLoader } from 'three/addons/loaders/EXRLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
const NB = {"B":[[[-39.74,9.0],[-38.5,8.98],[-38.42,13.98],[-40.71,14.02],[-39.74,9.0]],[[-38.5,8.98],[-29.93,8.84],[-29.79,18.09],[-38.36,18.22],[-38.42,13.98],[-38.5,8.98]],[[-38.45,27.58],[-38.46,26.22],[-29.8,26.2],[-29.78,29.26],[-38.45,27.58]],[[-28.4,19.48],[-28.34,22.39],[-30.68,22.44],[-30.75,19.52],[-28.4,19.48]],[[-15.08,26.51],[-6.67,26.39],[-6.63,29.2],[-15.05,29.31],[-15.08,26.51]],[[3.56,11.06],[3.73,20.23],[-5.43,20.4],[-5.59,11.23],[3.56,11.06]],[[-5.59,33.94],[-5.57,28.77],[3.75,28.81],[3.72,35.74],[-5.59,33.94]],[[-29.36,-44.65],[-25.35,-43.87],[-25.94,-41.67],[-29.74,-42.69],[-29.36,-44.65]],[[-12.18,-38.2],[-14.68,-28.37],[-17.99,-29.21],[-18.83,-25.94],[-20.98,-26.49],[-21.28,-25.32],[-24.12,-26.05],[-23.83,-27.21],[-22.98,-30.52],[-26.16,-31.34],[-23.67,-41.14],[-12.18,-38.2]],[[-18.69,-42.59],[-18.73,-42.47],[-20.34,-42.91],[-18.69,-42.59]],[[-26.33,-26.74],[-26.48,-23.99],[-32.29,-24.29],[-32.16,-27.04],[-26.33,-26.74]],[[-36.8,-6.18],[-29.92,-6.23],[-29.85,3.15],[-38.45,3.21],[-38.45,2.55],[-38.49,2.55],[-36.8,-6.18]],[[-8.0,-40.52],[-8.16,-39.85],[-13.29,-41.12],[-13.19,-41.52],[-8.0,-40.52]],[[-14.42,-6.32],[-11.37,-6.34],[-11.38,-8.75],[-7.15,-8.78],[-7.14,-6.27],[-6.47,-6.28],[-6.43,-0.33],[-14.39,-0.29],[-14.42,-6.32]],[[-5.66,4.33],[-5.58,-4.33],[-3.51,-4.32],[-3.49,-6.17],[0.9,-6.13],[0.89,-4.27],[6.66,-4.23],[6.61,0.56],[5.65,0.55],[5.62,3.87],[3.62,3.85],[3.6,4.33],[-5.66,4.33]],[[15.54,-35.97],[14.72,-32.69],[15.91,-32.4],[15.3,-29.96],[14.1,-30.27],[12.48,-23.8],[7.24,-25.13],[7.7,-26.92],[3.81,-27.9],[6.3,-37.75],[15.54,-35.97]],[[12.54,4.66],[17.81,4.75],[17.74,8.37],[12.49,8.28],[12.54,4.66]],[[18.28,38.36],[17.74,38.34],[17.74,38.45],[14.65,37.85],[14.71,35.67],[17.82,35.75],[17.8,35.97],[18.53,35.99],[18.49,37.27],[18.28,38.36]]],"H":[[[-42.53,23.41],[-25.45,23.87],[-25.54,9.48]],[[-18.73,-42.47],[-13.29,-41.12]],[[-33.5,-23.24],[-15.62,-22.41],[-11.91,-25.31],[-11.23,-27.74]],[[-33.96,-10.26],[-28.16,-9.98],[-25.37,-6.85],[-25.43,-2.63]],[[-25.56,-1.35],[-25.41,6.16],[-31.24,6.23]],[[-25.4,29.73],[-25.39,30.11]],[[-15.07,5.74],[-15.08,9.05]],[[-11.23,-27.74],[-9.06,-36.14]],[[-15.08,9.05],[-15.22,23.5]],[[-15.08,9.05],[6.77,9.15]],[[19.48,27.12],[-6.67,26.39]],[[18.59,-7.99],[-2.09,-8.71],[-11.07,-9.39],[-11.86,-9.05],[-14.61,-6.45],[-15.03,-5.66],[-15.04,-3.46]],[[11.25,-21.3],[1.91,-21.43],[-0.39,-25.42],[2.71,-38.45]],[[23.25,12.66],[19.18,12.68]],[[19.45,32.32],[19.41,32.32]],[[18.59,-7.99],[27.19,-7.69]],[[31.97,-32.79],[28.55,-20.45],[12.8,-21.22]],[[19.17,9.2],[18.59,-7.99]],[[6.77,9.15],[19.17,9.2]],[[19.18,12.68],[19.17,9.2]],[[19.41,32.32],[19.48,27.12],[19.18,12.68]],[[19.41,32.32],[19.4,32.56]]],"K":[[[0.12,-38.95],[-3.38,-25.37],[-3.55,-24.22],[-3.43,-23.51],[-3.13,-22.6],[-2.78,-21.74],[-2.16,-20.92],[-1.57,-20.25],[-0.65,-19.58],[0.33,-19.18],[1.35,-18.97],[3.16,-18.9],[22.06,-18.02],[29.13,-17.7]],[[27.68,-10.25],[21.71,-10.52],[2.81,-11.4],[-10.75,-12.1],[-11.9,-12.04],[-12.84,-11.81],[-13.68,-11.55],[-14.74,-11.03],[-15.82,-10.13],[-16.39,-9.59],[-16.89,-8.68],[-17.01,-7.94],[-17.03,-6.52],[-17.21,19.87],[-17.17,31.7]],[[-23.81,30.42],[-23.83,19.86],[-23.66,-6.56],[-23.9,-8.64],[-24.38,-9.95],[-24.99,-10.78],[-25.62,-11.42],[-26.45,-12.07],[-27.4,-12.49],[-28.2,-12.71],[-29.62,-12.86],[-32.79,-13.05],[-35.45,-13.17]],[[-34.01,-20.64],[-32.44,-20.57],[-19.12,-19.89],[-15.22,-19.66],[-13.84,-19.78],[-12.86,-20.16],[-12.07,-20.69],[-11.35,-21.39],[-10.78,-22.26],[-10.4,-23.34],[-9.49,-26.95],[-6.08,-40.15]]]};

const SITE = {"roads":[{"w":6.7,"p":[[-19.97,86.97],[-19.97,-16.33]]},{"w":7.4,"p":[[-19.97,-16.33],[-8.67,-15.53],[20.13,-14.03],[92.0,-11.61]]},{"w":6.2,"p":[[-8.67,-15.53],[6.76,-75.13]]},{"w":7.0,"p":[[-84.72,-19.03],[-19.97,-16.33]]}],"kerbs":[[[-3.17,-26.21],[-3.38,-25.37],[-3.55,-24.22],[-3.43,-23.51],[-3.13,-22.6],[-2.78,-21.74],[-2.16,-20.92],[-1.57,-20.25],[-0.65,-19.58],[0.33,-19.18],[1.35,-18.97],[3.16,-18.9],[22.06,-18.02],[32.76,-17.53]],[[31.32,-10.08],[21.71,-10.52],[2.81,-11.4],[-10.75,-12.1],[-11.9,-12.04],[-12.84,-11.81],[-13.68,-11.55],[-14.74,-11.03],[-15.82,-10.13],[-16.39,-9.59],[-16.89,-8.68],[-17.01,-7.94],[-17.03,-6.52],[-17.19,17.51]],[[-23.81,16.23],[-23.66,-6.56],[-23.9,-8.64],[-24.38,-9.95],[-24.99,-10.78],[-25.62,-11.42],[-25.72,-11.5]],[[-24.05,-20.14],[-19.12,-19.89],[-15.22,-19.66],[-13.84,-19.78],[-12.86,-20.16],[-12.07,-20.69],[-11.35,-21.39],[-10.78,-22.26],[-10.4,-23.34],[-9.49,-26.95],[-9.37,-27.41]]],"hegn":[[[-25.5,15.9],[-25.54,9.48]],[[-23.54,-22.78],[-15.62,-22.41],[-11.91,-25.31],[-11.23,-27.74]],[[6.77,9.15],[19.17,9.2]],[[18.59,-7.99],[-2.09,-8.71],[-11.07,-9.39],[-11.86,-9.05],[-14.61,-6.45],[-15.03,-5.66]],[[-15.04,-4.15],[-15.04,-3.46]],[[19.42,24.59],[19.18,12.68]],[[-15.08,9.05],[-15.17,17.9]],[[11.25,-21.3],[1.91,-21.43],[-0.39,-25.42]],[[25.95,-20.58],[12.8,-21.22]],[[-15.08,9.05],[6.77,9.15]],[[19.18,12.68],[19.17,9.2]],[[19.17,9.2],[18.59,-7.99]],[[18.59,-7.99],[30.83,-7.57]],[[26.92,12.64],[19.18,12.68]],[[-25.56,-1.35],[-25.41,6.16],[-29.15,6.2]],[[-26.4,-8.0],[-25.37,-6.85],[-25.43,-2.63]],[[-15.07,5.74],[-15.08,9.05]]],"bld":{"B3":[[-5.44,19.78],[-5.59,11.23],[3.56,11.06],[3.73,20.23],[-2.53,20.34],[-5.44,19.78]],"B4":[[12.54,4.66],[17.81,4.75],[17.74,8.37],[12.49,8.28],[12.54,4.66]],"B0":[[-22.17,-29.89],[-18.02,-29.08],[-18.83,-25.94],[-20.98,-26.49],[-21.28,-25.32],[-22.97,-25.75],[-22.17,-29.89]]},"mast":[[-11.31,-27.23],[1.48,-21.26],[-24.9,-6.62]],"man":[[-20.16,-16.73],[29.88,-13.4],[-9.08,-15.87]],"drain":[[20.99,-17.98],[20.49,-10.77],[2.28,-18.76],[-17.58,-5.0],[-10.3,-12.08],[-23.08,-4.68]]};

const $ = id => document.getElementById(id);
const canvas = $('cv');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- renderer / scene ----------
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.6;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.localClippingEnabled = true;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xc9d3d8, 110, 330);
const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 600);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true; controls.enableZoom = false; canvas.addEventListener('pointerdown', () => { controls.enableZoom = true; }); canvas.addEventListener('pointerleave', () => { controls.enableZoom = false; }); controls.maxPolarAngle = 1.48; controls.minDistance = 8; controls.maxDistance = 90;
controls.target.set(0, 3, 0);

// sky + sun
const sky = new Sky(); sky.scale.setScalar(2000); scene.add(sky);
const su = sky.material.uniforms;
su.turbidity.value = 4; su.rayleigh.value = 1.1; su.mieCoefficient.value = 0.004; su.mieDirectionalG.value = 0.85;
const sunDir = new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(57), THREE.MathUtils.degToRad(300));
su.sunPosition.value.copy(sunDir);
const pmrem = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene(); const sky2 = new Sky(); sky2.scale.setScalar(1000);
Object.assign(sky2.material.uniforms.sunPosition.value, sunDir);
['turbidity','rayleigh','mieCoefficient','mieDirectionalG'].forEach(k => sky2.material.uniforms[k].value = su[k].value);
envScene.add(sky2);
scene.environment = pmrem.fromScene(envScene, 0.02).texture;

const sun = new THREE.DirectionalLight(0xfff1dc, 3.2);
sun.position.copy(sunDir).multiplyScalar(60);
sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096);
const sc = sun.shadow.camera; sc.left = -34; sc.right = 34; sc.top = 34; sc.bottom = -34; sc.near = 1; sc.far = 160;
sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
scene.add(sun, sun.target);
scene.add(new THREE.HemisphereLight(0xcfe0ee, 0x5a6b45, 0.55));

// ---------- procedural textures ----------
const rnd = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
function ctex(w, h, draw, tile = 1, color = true) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / tile, 1 / tile);
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function speckle(g, w, h, base, cols, n, size = 2, a = 0.5) {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { g.globalAlpha = a * rnd(); g.fillStyle = cols[(rnd() * cols.length) | 0]; const s = size * (0.5 + rnd()); g.fillRect(rnd() * w, rnd() * h, s, s); }
  g.globalAlpha = 1;
}
function blotch(g, w, h, cols, n, r, a) {
  for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, rr = r * (0.4 + rnd());
    const gr = g.createRadialGradient(x, y, 0, x, y, rr); const c = cols[(rnd() * cols.length) | 0];
    gr.addColorStop(0, c); gr.addColorStop(1, 'transparent'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - rr, y - rr, rr * 2, rr * 2);
    for (const dx of [-w, w]) g.fillRect(x - rr + dx, y - rr, rr * 2, rr * 2);
    for (const dy of [-h, h]) g.fillRect(x - rr, y - rr + dy, rr * 2, rr * 2); }
  g.globalAlpha = 1;
}
const T = {};
T.grass = ctex(1024, 1024, (g, w, h) => { speckle(g, w, h, '#617543', ['#6e8250', '#536739', '#7b8a57', '#4a5c33', '#869163', '#8d8a5c'], 30000, 2.2, 0.7); blotch(g, w, h, ['#7b8350', '#475a34', '#8f8f5c'], 24, 90, 0.2); }, 4);
T.grassBig = ctex(256, 256, (g, w, h) => { g.fillStyle = '#808080'; g.fillRect(0, 0, w, h); blotch(g, w, h, ['#9a9a9a', '#6a6a6a', '#b0b0b0', '#5a5a5a'], 60, 50, 0.35); }, 60, false);
T.asphalt = ctex(512, 512, (g, w, h) => { speckle(g, w, h, '#4a4b4c', ['#5d5e5f', '#3a3b3c', '#6e6c69', '#2f3031'], 40000, 1.6, 0.8); blotch(g, w, h, ['#3d3e3f', '#56585a'], 20, 80, 0.25); }, 5);
T.tiles = ctex(512, 512, (g, w, h) => { speckle(g, w, h, '#a8a59d', ['#b8b4ab', '#9b978f', '#c2beb4'], 9000, 1.5, 0.5); g.strokeStyle = '#7f7b73'; g.lineWidth = 3; for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * w / 4, 0); g.lineTo(i * w / 4, h); g.moveTo(0, i * h / 4); g.lineTo(w, i * h / 4); g.stroke(); } }, 1.2);
T.kerb = ctex(256, 64, (g, w, h) => speckle(g, w, h, '#9c9a95', ['#b9b6b0', '#7c7a76', '#d0cdc6'], 5000, 1.5, 0.7), 1);
T.oldRender = ctex(512, 512, (g, w, h) => { speckle(g, w, h, '#d8ad5c', ['#c99d4f', '#e2bb6b', '#cfa557', '#b98f45'], 30000, 1.6, 0.6); blotch(g, w, h, ['#b28a4a', '#e5c27a', '#a8844a'], 18, 120, 0.12); }, 3);
T.newRender = ctex(512, 512, (g, w, h) => { speckle(g, w, h, '#efede7', ['#f7f6f2', '#e3e1da', '#fbfaf7', '#dcdad2'], 30000, 1.4, 0.55); blotch(g, w, h, ['#e6e4dc', '#fbfaf6'], 14, 120, 0.12); }, 3);
T.renderBump = ctex(256, 256, (g, w, h) => speckle(g, w, h, '#808080', ['#ffffff', '#000000', '#a0a0a0', '#606060'], 18000, 1.3, 0.6), 0.8, false);
T.insul = ctex(512, 512, (g, w, h) => { speckle(g, w, h, '#cfc8a6', ['#d9d3b4', '#bfb792', '#e2dcc0'], 20000, 1.6, 0.6); g.strokeStyle = '#a89f78'; g.lineWidth = 4; g.strokeRect(2, 2, w - 4, h / 2 - 4); g.strokeRect(2, h / 2, w - 4, h / 2 - 4); }, 1.2);
T.brick = ctex(1024, 1024, (g, w, h) => { g.fillStyle = '#c9c3b6'; g.fillRect(0, 0, w, h); const bw = w / 4, bh = h / 8;
  for (let r = 0; r < 8; r++) for (let c = -1; c < 5; c++) { const x = c * bw + (r % 2 ? bw / 2 : 0); const v = rnd(); g.fillStyle = `hsl(${12 + v * 10},${48 + v * 14}%,${33 + v * 12}%)`; g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6); }
  speckle(g, w, h, 'transparent', ['#00000030', '#ffffff20'], 8000, 1.5, 0.5); }, 0.92);
T.leca = ctex(512, 512, (g, w, h) => { g.fillStyle = '#6f716e'; g.fillRect(0, 0, w, h); const bw = w / 2, bh = h / 3;
  for (let r = 0; r < 3; r++) for (let c = -1; c < 3; c++) { const x = c * bw + (r % 2 ? bw / 2 : 0); g.fillStyle = '#8f918d'; g.fillRect(x + 3, r * bh + 3, bw - 6, bh - 6); }
  speckle(g, w, h, 'transparent', ['#5f615e', '#a2a49f', '#7a7c78'], 24000, 2, 0.8); }, 1.2);
T.sokkel = ctex(256, 256, (g, w, h) => speckle(g, w, h, '#454644', ['#3a3b39', '#575856', '#4e4f4c'], 12000, 1.5, 0.7), 2);
T.oldRoof = ctex(512, 512, (g, w, h) => { g.fillStyle = '#26282b'; g.fillRect(0, 0, w, h); const rows = 12, cols = 8;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const v = rnd(); const x = c * w / cols + (r % 2 ? w / cols / 2 : 0), y = r * h / rows;
    const gr = g.createLinearGradient(0, y, 0, y + h / rows); gr.addColorStop(0, `hsl(210,4%,${22 + v * 7}%)`); gr.addColorStop(1, `hsl(210,4%,${13 + v * 5}%)`);
    g.fillStyle = gr; g.fillRect(x + 1, y + 1, w / cols - 2, h / rows - 1); if (x + w / cols > w) g.fillRect(x - w + 1, y + 1, w / cols - 2, h / rows - 1); }
  speckle(g, w, h, 'transparent', ['#5a6a4a40', '#ffffff18'], 6000, 2, 0.6); }, 2.4);
T.oldRoofBump = ctex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const rows = 12; for (let r = 0; r < rows; r++) { const gr = g.createLinearGradient(0, r * h / rows, 0, (r + 1) * h / rows); gr.addColorStop(0, '#fff'); gr.addColorStop(1, '#222'); g.fillStyle = gr; g.fillRect(0, r * h / rows, w, h / rows); } }, 2.4, false);
T.sedum = ctex(1024, 1024, (g, w, h) => { speckle(g, w, h, '#4d6b2e', ['#5f8038', '#6f8f3c', '#3e5a24', '#86a04a', '#9aa652', '#7a5a3a', '#a0563e', '#b8b45a'], 160000, 2.6, 0.75);
  blotch(g, w, h, ['#7d9440', '#40602a', '#8c7a3e', '#9b5a40', '#6e8a35'], 90, 70, 0.28); }, 2.2);
T.sedumBump = ctex(512, 512, (g, w, h) => speckle(g, w, h, '#707070', ['#ffffff', '#000000', '#b0b0b0'], 60000, 2.4, 0.7), 2.2, false);
T.hunton = ctex(256, 256, (g, w, h) => { speckle(g, w, h, '#6d5136', ['#7d5f40', '#5e452d', '#866747'], 14000, 1.6, 0.7); g.strokeStyle = '#4b3724'; g.lineWidth = 2; g.strokeRect(1, 1, w - 2, h - 2); }, 1.2);
T.wood = ctex(256, 512, (g, w, h) => { g.fillStyle = '#c49a62'; g.fillRect(0, 0, w, h); for (let i = 0; i < 160; i++) { g.strokeStyle = `rgba(110,70,30,${0.08 + rnd() * 0.15})`; g.lineWidth = 1 + rnd() * 2; const x = rnd() * w; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + 8, h / 3, x - 8, h * 2 / 3, x, h); g.stroke(); } }, 1);
T.deck = ctex(1024, 512, (g, w, h) => { const n = 8; for (let i = 0; i < n; i++) { const v = rnd(); g.fillStyle = `hsl(28,${30 + v * 10}%,${30 + v * 10}%)`; g.fillRect(0, i * h / n, w, h / n - 3); for (let k = 0; k < 40; k++) { g.fillStyle = 'rgba(40,20,10,.12)'; g.fillRect(rnd() * w, i * h / n + rnd() * h / n, 30 + rnd() * 60, 1); } } }, 1.2);
function leaves(g, w, h, n, wrap) { for (let i = 0; i < n; i++) { const x = rnd() * w, y = rnd() * h, L = 7 + rnd() * 9, a = rnd() * 6.28; const hue = 85 + rnd() * 30, l = 16 + rnd() * 26;
  for (const [ox, oy] of wrap ? [[0, 0], [-w, 0], [w, 0], [0, -h], [0, h]] : [[0, 0]]) { g.save(); g.translate(x + ox, y + oy); g.rotate(a); g.fillStyle = `hsl(${hue},${30 + rnd() * 18}%,${l}%)`; g.beginPath(); g.ellipse(0, 0, L, L * 0.42, 0, 0, 6.28); g.fill(); g.fillStyle = `hsla(${hue},30%,${l + 14}%,.5)`; g.beginPath(); g.ellipse(-L * 0.25, -L * 0.1, L * 0.45, L * 0.14, 0, 0, 6.28); g.fill(); g.restore(); } } }
T.leaf = ctex(512, 512, (g, w, h) => { g.fillStyle = '#1b2614'; g.fillRect(0, 0, w, h); leaves(g, w, h, 5200, true); }, 1.3);
T.leafCard = ctex(256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const r = Math.sqrt(rnd()) * 112, a = rnd() * 6.28; const x = 128 + Math.cos(a) * r, y = 128 + Math.sin(a) * r, L = 9 + rnd() * 8, ang = rnd() * 6.28, hue = 82 + rnd() * 32, l = 18 + rnd() * 26 + (1 - r / 112) * 6;
  g.save(); g.translate(x, y); g.rotate(ang); g.fillStyle = `hsl(${hue},${30 + rnd() * 20}%,${l}%)`; g.beginPath(); g.ellipse(0, 0, L, L * 0.45, 0, 0, 6.28); g.fill(); g.restore(); } }, 1);
T.leafCard.wrapS = T.leafCard.wrapT = THREE.ClampToEdgeWrapping; T.leafCard.repeat.set(1, 1);
T.leafBump = ctex(256, 256, (g, w, h) => speckle(g, w, h, '#606060', ['#ffffff', '#000000'], 20000, 3, 0.9), 1.6, false);
T.darkRoof = ctex(256, 256, (g, w, h) => { g.fillStyle = '#2b2d30'; g.fillRect(0, 0, w, h); for (let r = 0; r < 10; r++) { g.fillStyle = r % 2 ? '#24262a' : '#33363a'; g.fillRect(0, r * h / 10, w, h / 10 - 2); } speckle(g, w, h, 'transparent', ['#ffffff14', '#00000030'], 3000, 2, 0.6); }, 2.2);
T.redRoof = ctex(256, 256, (g, w, h) => { g.fillStyle = '#7c3524'; g.fillRect(0, 0, w, h); for (let r = 0; r < 10; r++) { g.fillStyle = r % 2 ? '#6e2d1f' : '#8a3e2a'; g.fillRect(0, r * h / 10, w, h / 10 - 2); } }, 2.2);
T.soil = ctex(256, 256, (g, w, h) => speckle(g, w, h, '#5a4430', ['#6d533a', '#4a3726', '#7b6347', '#3e2e20'], 16000, 2.4, 0.8), 2);
T.fence = ctex(128, 128, (g, w, h) => { g.clearRect(0, 0, w, h); g.strokeStyle = '#c9ccce'; g.lineWidth = 3; for (let i = 0; i <= 8; i++) { g.beginPath(); g.moveTo(i * w / 8, 0); g.lineTo(i * w / 8, h); g.moveTo(0, i * h / 8); g.lineTo(w, i * h / 8); g.stroke(); } }, 1);

// photo textures (grass: opengameart.org, CC BY 3.0) redrawn into the procedural canvases
function photo(url, t, draw) { const im = new Image(); im.onload = () => { const c = t.image, g = c.getContext('2d'); draw(g, c.width, c.height, im); t.needsUpdate = true; }; im.src = url; }
photo('tex/grass.jpg', T.grass, (g, w, h, im) => { g.filter = 'saturate(0.62) brightness(0.86) hue-rotate(-6deg)'; g.drawImage(im, 0, 0, w, h); g.filter = 'none'; });
photo('tex/grass.jpg', T.sedum, (g, w, h, im) => { g.filter = 'saturate(0.5) brightness(0.78) hue-rotate(-14deg) contrast(1.15)'; g.drawImage(im, 0, 0, w, h); g.drawImage(im, w / 3, h / 2, w, h, 0, 0, w, h); g.filter = 'none';
  g.globalCompositeOperation = 'soft-light'; blotch(g, w, h, ['#b4573c', '#c7b24c', '#8a5a3a', '#9fb050', '#6d3a2a'], 160, 40, 0.55); g.globalCompositeOperation = 'source-over'; speckle(g, w, h, 'transparent', ['#a8513a', '#c9b956', '#7f9440'], 9000, 3, 0.55); });
photo('tex/brick.jpg', T.brick, (g, w, h, im) => g.drawImage(im, 0, 0, w, h));
photo('tex/wood.jpg', T.deck, (g, w, h, im) => { g.filter = 'sepia(0.5) saturate(0.7) brightness(0.55) contrast(1.1)'; g.drawImage(im, 0, 0, w, h); g.filter = 'none'; });
T.grassN = new THREE.TextureLoader().load('tex/grass_n.jpg', t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / 4, 1 / 4); });
import('./env/sky.js').then(m => { const bin = atob(m.default), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); const d = new EXRLoader().parse(u8.buffer); const t = new THREE.DataTexture(d.data, d.width, d.height, d.format, d.type); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = !!d.flipY; t.needsUpdate = true; t.mapping = THREE.EquirectangularReflectionMapping; scene.environment = pmrem.fromEquirectangular(t).texture; scene.environmentIntensity = 1; t.dispose(); });

// ---------- materials ----------
const M = (o) => new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.9, metalness: 0 }, o));
const mat = {
  grass: M({ map: T.grass, roughness: 1 }),
  asphalt: M({ map: T.asphalt, roughness: 0.95 }),
  tiles: M({ map: T.tiles, roughness: 0.9 }),
  kerb: M({ map: T.kerb, roughness: 0.85 }),
  oldRender: M({ map: T.oldRender, bumpMap: T.renderBump, bumpScale: 0.6 }),
  newRender: M({ map: T.newRender, bumpMap: T.renderBump, bumpScale: 0.5, roughness: 0.85 }),
  insul: M({ map: T.insul }),
  brick: M({ map: T.brick, roughness: 0.92 }),
  leca: M({ map: T.leca }),
  sokkel: M({ map: T.sokkel }),
  oldRoof: M({ map: T.oldRoof, bumpMap: T.oldRoofBump, bumpScale: 2, roughness: 0.75 }),
  sedum: M({ map: T.sedum, bumpMap: T.sedumBump, bumpScale: 3, roughness: 1 }),
  hunton: M({ map: T.hunton }),
  timber: M({ map: T.wood, roughness: 0.8 }),
  deck: M({ map: T.deck, roughness: 0.8 }),
  fasciaNew: M({ color: 0x2c3033, roughness: 0.55, metalness: 0.3 }),
  fasciaOld: M({ color: 0x4a2f1f, roughness: 0.8 }),
  frameNew: M({ color: 0x2a2e31, roughness: 0.45, metalness: 0.35 }),
  frameOld: M({ color: 0x5a3622, roughness: 0.7 }),
  glass: new THREE.MeshPhysicalMaterial({ color: 0x1d2a31, metalness: 0.1, roughness: 0.04, envMapIntensity: 1.6, clearcoat: 1, clearcoatRoughness: 0.02 }),
  alu: M({ color: 0x9aa0a4, roughness: 0.4, metalness: 0.7 }),
  gutter: M({ color: 0x3a3f43, roughness: 0.4, metalness: 0.6 }),
  leaf: M({ map: T.leaf, bumpMap: T.leafBump, bumpScale: 4, roughness: 1 }),
  bark: M({ color: 0x4f4338, roughness: 1 }),
  darkRoof: M({ map: T.darkRoof, roughness: 0.8 }),
  redRoof: M({ map: T.redRoof, roughness: 0.85 }),
  yellow: M({ map: T.oldRender, bumpMap: T.renderBump, bumpScale: 0.6 }),
  white: M({ map: T.newRender, roughness: 0.9 }),
  soil: M({ map: T.soil, roughness: 1 }),
  steel: M({ color: 0x8c949a, roughness: 0.35, metalness: 0.8 }),
  shed: M({ color: 0x6b3a2a, roughness: 0.85 }),
  fence: M({ map: T.fence, transparent: true, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.5, metalness: 0.6 }),
  plank: M({ color: 0xb48b55, roughness: 0.9 }),
  railing: M({ color: 0xd0d4d6, roughness: 0.35, metalness: 0.8 }),
};

// meter-based UVs for boxes
function box(w, h, d, m, x = 0, y = 0, z = 0, cast = true) {
  const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv; const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) { const k = f * 4 + i; uv.setXY(k, uv.getX(k) * dims[f][0], uv.getY(k) * dims[f][1]); }
  const mesh = new THREE.Mesh(g, m); mesh.position.set(x, y, z); mesh.castShadow = cast; mesh.receiveShadow = true; return mesh;
}
const aoTex = ctex(128, 128, (g, w, h) => { g.filter = 'blur(14px)'; g.fillStyle = '#000'; g.fillRect(26, 26, w - 52, h - 52); }, 1, false); aoTex.wrapS = aoTex.wrapT = THREE.ClampToEdgeWrapping; aoTex.repeat.set(1, 1);
function aoDecal(cx, cz, w, d, o = 0.5) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: aoTex, transparent: true, opacity: o, depthWrite: false })); m.rotation.x = -Math.PI / 2; m.position.set(cx, 0.05, cz); world.add(m); return m; }
// gable triangle in z/y plane, extruded along x
function gable(halfW, baseY, rise, thick, m, x) {
  const s = new THREE.Shape(); s.moveTo(-halfW, 0); s.lineTo(halfW, 0); s.lineTo(0, rise); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false });
  const mesh = new THREE.Mesh(g, m); mesh.rotation.y = Math.PI / 2; mesh.position.set(x - thick / 2, baseY, 0);
  mesh.castShadow = mesh.receiveShadow = true; return mesh;
}
const clipMat = (m) => { const c = m.clone(); c.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, -1, 0), 1e3)]; c.clipShadows = true; return c; };
const setClip = (m, h) => { m.clippingPlanes[0].constant = h; };

const world = new THREE.Group(); scene.add(world);
const ease = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const seg = (t, a, b) => ease((t - a) / (b - a));
const show = (o, v) => { o.visible = v; };

// ---------- ground, roads ----------
const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 500), mat.grass.clone());

ground.material.color = new THREE.Color(1, 1, 1); ground.material.map = T.grass; ground.material.normalMap = T.grassN; ground.material.normalScale = new THREE.Vector2(0.6, 0.6);
ground.material.onBeforeCompile = sh => { sh.uniforms.bigMap = { value: T.grassBig };
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWxz=(modelMatrix*vec4(transformed,1.)).xz;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz;uniform sampler2D bigMap;').replace('#include <map_fragment>', '#include <map_fragment>\nfloat bv=texture2D(bigMap,vWxz/60.).r;diffuseColor.rgb*=mix(.78,1.2,bv);'); };
const uvG = ground.geometry.attributes.uv; for (let i = 0; i < uvG.count; i++) uvG.setXY(i, uvG.getX(i) * 500, uvG.getY(i) * 500);

ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; world.add(ground);

function strip(pts, w, m, y) {
  const g = new THREE.Group();
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0);
    const b = box(L + (i < pts.length - 2 ? w * 0.5 : 0), 0.02, w, m, (x0 + x1) / 2, y, (z0 + z1) / 2, false);
    b.rotation.y = -Math.atan2(z1 - z0, x1 - x0); g.add(b);
  }
  for (const [x, z] of pts.slice(1, -1)) { const c = new THREE.Mesh(new THREE.CircleGeometry(w / 2, 32), m); c.rotation.x = -Math.PI / 2; c.position.set(x, y + 0.011, z); c.receiveShadow = true; g.add(c); }
  return g;
}
const [K1, K2, K3, K4] = SITE.kerbs; const rev = a => a.slice().reverse();
const EK = [[[-17.2, 90], ...rev(K2), [92, -7.3]], [[92, -14.8], ...rev(K1), [9.0, -75]], [[2.5, -75], ...rev(K4), [-85, -23.2]], [[-85, -14.0], ...rev(K3), [-23.81, 90]]];
const roadPoly = EK.flat();
const inRoad = (x, z) => { let c = false; for (let i = 0, j = roadPoly.length - 1; i < roadPoly.length; j = i++) { const [xi, zi] = roadPoly[i], [xj, zj] = roadPoly[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) c = !c; } return c; };
{ const sh = new THREE.Shape(roadPoly.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ShapeGeometry(sh); g.rotateX(-Math.PI / 2);
  const m = new THREE.Mesh(g, mat.asphalt); m.position.y = 0.035; m.receiveShadow = true; world.add(m); }
for (const k of EK) for (let i = 0; i < k.length - 1; i++) {
  const [x0, z0] = k[i], [x1, z1] = k[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); if (L < 0.01) continue; const ang = -Math.atan2(z1 - z0, x1 - x0);
  let nx = -(z1 - z0) / L, nz = (x1 - x0) / L; const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2; if (inRoad(mx + nx * 0.6, mz + nz * 0.6)) { nx = -nx; nz = -nz; }
  const kb = box(L + 0.05, 0.12, 0.16, mat.kerb, mx, 0.06, mz, false); kb.rotation.y = ang; world.add(kb);
  const sw = box(L + 0.9, 0.02, 1.6, mat.tiles, mx + nx * 0.88, 0.02, mz + nz * 0.88, false); sw.rotation.y = ang; world.add(sw);
}
// lamp posts, drains, manholes
for (const [x, z] of SITE.mast) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 5, 10), mat.steel); p.position.set(x, 2.5, z); p.castShadow = true; world.add(p); const hd = box(0.5, 0.12, 0.22, mat.steel, x, 5, z); world.add(hd); }
for (const [x, z] of SITE.drain) world.add(box(0.5, 0.01, 0.35, M({ color: 0x1d1e1f, metalness: 0.6, roughness: 0.6 }), x, 0.045, z, false));
for (const [x, z] of SITE.man) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.33, 20), M({ color: 0x2a2b2c, metalness: 0.5, roughness: 0.5 })); c.rotation.x = -Math.PI / 2; c.position.set(x, 0.046, z); world.add(c); }


// ---------- hedges, trees ----------
function hedge(pts, h = 1.35, w = 0.7) {
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, z0] = pts[i], [x1, z1] = pts[i + 1]; const L = Math.hypot(x1 - x0, z1 - z0); if (L < 0.3) continue;
    const g = new RoundedBoxGeometry(L + 0.3, h, w, 3, 0.25); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * L, uv.getY(k) * h);
    const m = new THREE.Mesh(g, mat.leaf); m.position.set((x0 + x1) / 2, h / 2, (z0 + z1) / 2); m.rotation.y = -Math.atan2(z1 - z0, x1 - x0); m.castShadow = m.receiveShadow = true; world.add(m);
  }
}
for (const l of SITE.hegn) hedge(l);

const blobGeo = new THREE.IcosahedronGeometry(1, 3);
{ const p = blobGeo.attributes.position; const v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = 1 + 0.18 * Math.sin(v.x * 5.1 + v.y * 3.3) * Math.cos(v.z * 4.7 - v.y * 2.1) + 0.08 * Math.sin(v.x * 13 + v.z * 11); v.multiplyScalar(n); p.setXYZ(i, v.x, v.y, v.z); } blobGeo.computeVertexNormals();
  const uv = blobGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 6, uv.getY(i) * 3); }
const trunks = [], blobs = [];
function tree(x, z, s = 1, kind = 0) {
  const h = (kind === 1 ? 2 : 3.2) * s; trunks.push([x, h / 2, z, 0.24 * s, h]);
  if (kind === 1) { for (let i = 0; i < 6; i++) blobs.push([x, h + i * 1.2 * s, z, (2.2 - i * 0.33) * s, 1.25 * s, (2.2 - i * 0.33) * s]); return; }
  const n = 46 + ((rnd() * 20) | 0), cy = h + 1.9 * s;
  for (let i = 0; i < n; i++) { const a = rnd() * 6.28, u = rnd() * 2 - 1, rr = Math.cbrt(rnd()); const sx = Math.sqrt(1 - u * u);
    const r = (0.42 + rnd() * 0.42) * s; blobs.push([x + Math.cos(a) * sx * rr * 2.0 * s, cy + u * rr * 1.7 * s, z + Math.sin(a) * sx * rr * 2.0 * s, r, r * 0.85, r]); }
}

// ---------- neighbour houses ----------
function simpleHouse(poly, eave, pitchDeg, wallMat, roofMat, flat = false) {
  const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  const w = x1 - x0, d = z1 - z0, alongX = w >= d, len = alongX ? w : d, span = alongX ? d : w, inset = 0.4;
  const g = new THREE.Group(); g.position.set((x0 + x1) / 2, 0, (z0 + z1) / 2); if (!alongX) g.rotation.y = Math.PI / 2;
  const hw = span / 2 - inset, L = len - 2 * inset;
  g.add(box(L, eave, 2 * hw, wallMat, 0, eave / 2, 0), box(L + 0.03, 0.5, 2 * hw + 0.03, mat.sokkel, 0, 0.25, 0));
  if (flat) { g.add(box(len, 0.2, span, mat.darkRoof, 0, eave + 0.1, 0)); world.add(g); return g; }
  const p = THREE.MathUtils.degToRad(pitchDeg), rise = Math.tan(p) * hw, over = 0.4, sl = (hw + over) / Math.cos(p);
  for (const s of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, eave + rise + 0.14, 0); piv.rotation.x = s * p; const r = box(L + 0.6, 0.2, sl, roofMat); r.position.z = s * sl / 2; piv.add(r); g.add(piv); }
  for (const s of [-1, 1]) g.add(gable(hw, eave, rise, 0.3, wallMat, s * (L / 2 - 0.15)));
  const n = Math.max(1, Math.floor(L / 2.6));
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const wb = box(1.1, 1.2, 0.05, mat.glass); wb.castShadow = false; wb.position.set(-L / 2 + L / n * (i + 0.5), 1.9, s * (hw + 0.02)); g.add(wb); }
  world.add(g); return g;
}
// real neighbourhood: GeoDanmark building footprints (Klimadatastyrelsen), roofs estimated
const yb = ctex(1024, 1024, (g, w, h) => { g.fillStyle = '#c9a868'; g.fillRect(0, 0, w, h); }, 0.92); photo('tex/brick.jpg', yb, (g, w, h, im) => { g.filter = 'hue-rotate(28deg) saturate(0.55) brightness(1.35)'; g.drawImage(im, 0, 0, w, h); g.filter = 'none'; });
const wallMats = [M({ map: yb, roughness: 0.92 }), mat.brick, mat.white, mat.yellow, M({ map: yb, roughness: 0.92 })];
const roofMats = [mat.darkRoof, mat.redRoof, mat.darkRoof, M({ map: T.darkRoof, color: 0x6d6a66 })];
function polyHouse(poly, i) {
  const pts = poly.slice(0, poly.length - (poly[0][0] === poly.at(-1)[0] && poly[0][1] === poly.at(-1)[1] ? 1 : 0));
  let A = 0; for (let k = 0; k < pts.length; k++) { const [x0, z0] = pts[k], [x1, z1] = pts[(k + 1) % pts.length]; A += x0 * z1 - x1 * z0; } A = Math.abs(A / 2);
  if (A < 4) return;
  const small = A < 26, eave = small ? 2.3 : 3.1 + (i % 3) * 0.2;
  const shp = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))); const g = new THREE.ExtrudeGeometry(shp, { depth: eave, bevelEnabled: false }); g.rotateX(-Math.PI / 2);
  const wm = small ? mat.shed : wallMats[i % wallMats.length];
  const walls = new THREE.Mesh(g, [M({ map: T.darkRoof }), wm]); walls.castShadow = walls.receiveShadow = true; world.add(walls);
  const sk = new THREE.Mesh(g.clone().scale(1.002, 0.5 / eave, 1.002), mat.sokkel); world.add(sk);
  aoDecal(pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length, Math.sqrt(A) * 1.6, Math.sqrt(A) * 1.6, 0.35);
  if (small) { world.add(box(Math.sqrt(A) + 0.4, 0.12, Math.sqrt(A) + 0.4, mat.darkRoof, pts.reduce((s, p) => s + p[0], 0) / pts.length, eave + 0.06, pts.reduce((s, p) => s + p[1], 0) / pts.length)); return; }
  let best = 0, th = 0; for (let k = 0; k < pts.length; k++) { const [x0, z0] = pts[k], [x1, z1] = pts[(k + 1) % pts.length]; const L = Math.hypot(x1 - x0, z1 - z0); if (L > best) { best = L; th = Math.atan2(z1 - z0, x1 - x0); } }
  const box2 = t => { const c = Math.cos(t), s2 = Math.sin(t); let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (const [x, z] of pts) { const lx = x * c + z * s2, lz = -x * s2 + z * c; a0 = Math.min(a0, lx); a1 = Math.max(a1, lx); b0 = Math.min(b0, lz); b1 = Math.max(b1, lz); } return [a0, a1, b0, b1]; };
  let [a0, a1, b0, b1] = box2(th); if (b1 - b0 > a1 - a0) { th += Math.PI / 2; [a0, a1, b0, b1] = box2(th); }
  if (i === 5) { th = Math.round(th / (Math.PI / 2)) * (Math.PI / 2); if (Math.abs(Math.sin(th)) > 0.5) th -= Math.PI / 2; [a0, a1, b0, b1] = box2(th); } // red neighbour: ridge parallel to Platanvej 16 (along x)
  const lcx = (a0 + a1) / 2, lcz = (b0 + b1) / 2, c = Math.cos(th), s2 = Math.sin(th);
  const grp = new THREE.Group(); grp.position.set(lcx * c - lcz * s2, 0, lcx * s2 + lcz * c); grp.rotation.y = -th; world.add(grp);
  const L = a1 - a0, hw = (b1 - b0) / 2, p = THREE.MathUtils.degToRad(i % 3 === 0 ? 45 : 38), rise = Math.tan(p) * hw, over = 0.35, sl = (hw + over) / Math.cos(p), rm = roofMats[i % roofMats.length];
  for (const sg of [-1, 1]) { const piv = new THREE.Group(); piv.position.set(0, eave + rise + 0.12, 0); piv.rotation.x = sg * p; const r = box(L + 0.5, 0.18, sl, rm); r.position.z = sg * sl / 2; piv.add(r); grp.add(piv); }
  for (const sg of [-1, 1]) grp.add(gable(hw, eave, rise, 0.25, wm, sg * (L / 2 - 0.13)));
  if (pts.length <= 5) { const n = Math.max(1, Math.floor(L / 2.4)); for (let k = 0; k < n; k++) for (const sg of [-1, 1]) { const wb = window2(1.1, 1.2, mat.frameNew, { mull: true }); wb.position.set(-L / 2 + L / n * (k + 0.5), 1.9, sg * (hw + 0.05)); if (sg < 0) wb.rotation.y = Math.PI; grp.add(wb); } }
}
NB.B.forEach((b, i) => { const xs = b.map(p => p[0]), zs = b.map(p => p[1]); const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  if (Math.abs(cx - 0.7) < 2 && Math.abs(cz + 0.6) < 2) return; if (Math.abs(cx + 10.4) < 2 && Math.abs(cz + 5.5) < 2) return; polyHouse(b, i); });
for (const h of NB.H) { const mx = h.reduce((s, p) => s + p[0], 0) / h.length, mz = h.reduce((s, p) => s + p[1], 0) / h.length; if (mx < -31 || mx > 33 || mz < -29 || mz > 26) hedge(h); }
// filler streets beyond the mapped area (illustrative)
const fill = []; for (let z = 46; z < 130; z += 15) fill.push([-37, z, 9, 8], [-3, z, 9, 8]);
for (let x = 32; x < 120; x += 15) fill.push([x, -31, 9, 8], [x, 2, 9, 8]);
for (let z = -52; z > -130; z -= 15) fill.push([-24, z, 8, 9], [16, z - 4, 8, 9]);
for (let x = -50; x > -130; x -= 15) fill.push([x, -34, 9, 8], [x, -2, 9, 8]);
fill.forEach(([x, z, w, d], i) => { x += Math.sin(i * 12.9) * 3; z += Math.cos(i * 7.3) * 2.5; } ); fill.forEach((f, i) => { f[0] += Math.sin(i * 12.9) * 3.5; f[1] += Math.cos(i * 7.3) * 2.5; }); fill.forEach(([x, z, w, d], i) => polyHouse([[x - w / 2, z - d / 2], [x + w / 2, z - d / 2], [x + w / 2, z + d / 2], [x - w / 2, z + d / 2]], i + 3));
// trees only in gardens: never on roofs, roads or our own lot
{ const obst = [...NB.B, ...fill.map(([x, z, w, d]) => [[x - w / 2, z - d / 2], [x + w / 2, z + d / 2]])].map(b => { const xs = b.map(p => p[0]), zs = b.map(p => p[1]); return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)]; });
  const ok = (x, z, r) => { if (x > -17 && x < 14 && z > -9 && z < 11) return false; for (const [a, b, c, d] of obst) if (x > a - r && x < b + r && z > c - r && z < d + r) return false;
    for (let k = 0; k < 8; k++) { const a = k / 8 * 6.28; if (inRoad(x + Math.cos(a) * (r + 1.5), z + Math.sin(a) * (r + 1.5))) return false; } return true; };
  let n = 0; for (let tries = 0; tries < 4000 && n < 55; tries++) { const x = (rnd() - 0.5) * 150, z = (rnd() - 0.5) * 150, s = 0.9 + rnd() * 0.6; if (ok(x, z, 2.8 * s)) { tree(x, z, s, rnd() < 0.2 ? 1 : 0); n++; } } }
{
  const tm = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.7, 1, 1, 7), mat.bark, trunks.length);
  const cardMat = new THREE.MeshStandardMaterial({ map: T.leafCard, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.85 });
  const bm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), cardMat, blobs.length * 3); const o = new THREE.Object3D();
  bm.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: T.leafCard, alphaTest: 0.45 });
  const core = new THREE.InstancedMesh(blobGeo, M({ color: 0x1c2716, roughness: 1 }), blobs.length); core.castShadow = true;
  trunks.forEach((t, i) => { o.position.set(t[0], t[1], t[2]); o.scale.set(t[3], t[4], t[3]); o.rotation.set(0, 0, 0); o.updateMatrix(); tm.setMatrixAt(i, o.matrix); });
  const cl = new THREE.Color();
  blobs.forEach((b, i) => { for (let k = 0; k < 3; k++) { o.position.set(b[0] + (rnd() - 0.5) * b[3], b[1] + (rnd() - 0.5) * b[4], b[2] + (rnd() - 0.5) * b[5]); const sz = b[3] * 2.6; o.scale.set(sz, sz, sz); o.rotation.set(rnd() * 6, rnd() * 6, rnd() * 6); o.updateMatrix(); bm.setMatrixAt(i * 3 + k, o.matrix);
      cl.setHSL(0.19 + rnd() * 0.08, 0.15 + rnd() * 0.2, 0.62 + rnd() * 0.3); bm.setColorAt(i * 3 + k, cl); }
    o.position.set(b[0], b[1], b[2]); o.scale.set(b[3] * 0.55, b[4] * 0.55, b[5] * 0.55); o.rotation.set(0, 0, 0); o.updateMatrix(); core.setMatrixAt(i, o.matrix); });
  tm.castShadow = bm.castShadow = true; bm.receiveShadow = true; world.add(tm, bm, core);
}

// small sheds like in the photo


// ================= THE HOUSE =================
// house X (0 = west face, 11.323 = east face) -> world x = X - 5.66 ; Z north negative
const X = v => v - 5.66;
const LN = 11.323, HW = 4.027, OLDX = 8.58, EAVE = 3.7, FLOOR = 1.3;
const old = new THREE.Group(), neu = new THREE.Group(), site = new THREE.Group(); world.add(old, neu, site);

// --- OLD HOUSE ---
const ohw = HW - 0.25; // old outer face
const oldWalls = box(OLDX - 0.25, EAVE - 0.55, ohw * 2, mat.oldRender, X((0.25 + OLDX) / 2), 0.55 + (EAVE - 0.55) / 2, 0); old.add(oldWalls);
const oldSok = box(OLDX - 0.25 + 0.04, 0.6, ohw * 2 + 0.04, mat.sokkel, X((0.25 + OLDX) / 2), 0.3, 0); old.add(oldSok);
const oldPitch = THREE.MathUtils.degToRad(40);
const oldRise = Math.tan(oldPitch) * ohw;
const oldGW = gable(ohw, EAVE, oldRise, 0.3, mat.oldRender, X(0.25 + 0.15));
const oldGE = gable(ohw, EAVE, oldRise, 0.3, mat.oldRender, X(OLDX - 0.15));
old.add(oldGW, oldGE);
// old roof: strips per side (removed one by one)
const oldStrips = []; const oRoofLen = OLDX - 0.25 + 0.7; const oOver = 0.45; const oSlope = (ohw + oOver) / Math.cos(oldPitch); const NS = 9;
for (const s of [-1, 1]) for (let i = 0; i < NS; i++) {
  const sl = oSlope / NS; const b = box(oRoofLen, 0.16, sl + 0.02, mat.oldRoof, 0, 0, 0);
  const piv = new THREE.Group(); piv.position.set(X((0.25 + OLDX) / 2), EAVE + oldRise + 0.2, 0); piv.rotation.x = s * oldPitch;
  b.position.set(0, 0, s * (sl * (i + 0.5))); piv.add(b); old.add(piv); oldStrips.push({ b, s, i });
}
const oldRidge = box(oRoofLen, 0.18, 0.3, mat.oldRoof, X((0.25 + OLDX) / 2), EAVE + oldRise + 0.28, 0); old.add(oldRidge);
const oldFascia = new THREE.Group(); old.add(oldFascia);
for (const s of [-1, 1]) { const f = box(oRoofLen, 0.2, 0.04, mat.fasciaOld); f.position.set(X((0.25 + OLDX) / 2), EAVE - oOver * Math.tan(oldPitch) + 0.08, s * (ohw + oOver)); oldFascia.add(f); }
for (const xe of [0.25 - 0.35, OLDX + 0.35]) for (const s of [-1, 1]) { const f = box(0.04, 0.2, oSlope, mat.fasciaOld); f.rotation.x = s * oldPitch; f.position.set(X(xe), EAVE + oldRise / 2 + 0.05, s * (ohw / 2 + 0.2)); oldFascia.add(f); }
const chimney = box(0.6, 1.6, 0.6, mat.oldRender, X(4.3), EAVE + oldRise, -0.6); old.add(chimney);
chimney.add(box(0.7, 0.1, 0.7, mat.sokkel, 0, 0.82, 0));
// old annex (east), entrance porch (north)
const annex = new THREE.Group(); old.add(annex);
annex.add(box(3.4, 2.5, 7.6, mat.shed, X(OLDX + 1.75), 1.25, -0.1));
annex.add(box(3.8, 0.18, 8.0, mat.darkRoof, X(OLDX + 1.75), 2.58, -0.1));
annex.add(box(0.9, 2.0, 0.06, mat.frameOld, X(OLDX + 2.2), 1.0, -3.92));
const porch = new THREE.Group(); old.add(porch);
porch.add(box(2.2, 2.6, 1.6, mat.oldRender, X(3.4), 1.3, -ohw - 0.8));
porch.add(box(2.6, 0.14, 2.0, mat.darkRoof, X(3.4), 2.66, -ohw - 0.9));
porch.add(box(0.85, 2.0, 0.06, mat.frameOld, X(3.4), 1.3, -ohw - 1.62));
porch.add(box(1.4, 0.18, 0.9, mat.tiles, X(3.4), 0.09, -ohw - 2.0));
// old windows
const oldWins = new THREE.Group(); old.add(oldWins);
function window2(w, h, frame, opts = {}) {
  const g = new THREE.Group(); const t = 0.07, d = 0.09;
  g.add(box(w, t, d, frame, 0, h / 2 - t / 2, 0), box(w, t, d, frame, 0, -h / 2 + t / 2, 0), box(t, h, d, frame, -w / 2 + t / 2, 0, 0), box(t, h, d, frame, w / 2 - t / 2, 0, 0));
  if (opts.mull) g.add(box(0.06, h, d * 0.8, frame, 0, 0, 0));
  if (opts.tran) g.add(box(w, 0.06, d * 0.8, frame, 0, h * 0.18, 0));
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(w - t, h - t), mat.glass); gl.position.z = -0.01; g.add(gl);
  if (opts.sill) g.add(box(w + 0.1, 0.03, 0.16, mat.alu, 0, -h / 2 - 0.015, 0.05));
  if (opts.reveal) { const r = opts.reveal; g.add(box(w + 0.16, 0.08, 0.1, r, 0, h / 2 + 0.04, 0.02), box(0.08, h + 0.16, 0.1, r, -w / 2 - 0.04, 0, 0.02), box(0.08, h + 0.16, 0.1, r, w / 2 + 0.04, 0, 0.02)); }
  g.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return g;
}
// face: 'N','S','E','W'; a = position along facade (X for N/S, Z for E/W), face coordinate f
function place(o, face, a, y, f) {
  if (face === 'N') { o.position.set(X(a), y, -f); o.rotation.y = Math.PI; }
  if (face === 'S') { o.position.set(X(a), y, f); }
  if (face === 'E') { o.position.set(X(f), y, a); o.rotation.y = Math.PI / 2; }
  if (face === 'W') { o.position.set(X(f), y, a); o.rotation.y = -Math.PI / 2; }
  return o;
}
[['N', 6.3, 2.75, 1.4, 1.2], ['S', 6.4, 2.75, 1.6, 1.25], ['S', 2.4, 2.75, 1.2, 1.2], ['W', -0.6, 2.75, 1.2, 1.1], ['W', 0, 5.2, 0.9, 1.0], ['E', 0, 5.0, 0.9, 1.0], ['N', 1.4, 2.75, 0.7, 0.9]].forEach(([f, a, y, w, h]) => {
  const ff = (f === 'N' || f === 'S') ? ohw + 0.045 : (f === 'W' ? 0.25 - 0.045 : OLDX + 0.045);
  oldWins.add(place(window2(w, h, mat.frameOld, { mull: true, tran: true }), f, a, y, ff));
});
for (const [f, a] of [['S', 3.0], ['S', 6.6], ['N', 4.8], ['W', 1.2]]) { const ff = (f === 'N' || f === 'S') ? ohw + 0.045 : 0.25 - 0.045; oldWins.add(place(window2(0.8, 0.45, mat.frameOld), f, a, 0.35, ff)); }
// old rafters (exposed during demolition)
const oldRafters = new THREE.Group(); old.add(oldRafters); oldRafters.visible = false;
for (let x = 0.4; x < OLDX; x += 0.9) for (const s of [-1, 1]) { const r = box(0.05, 0.12, oSlope, mat.timber); const piv = new THREE.Group(); piv.position.set(X(x), EAVE + oldRise + 0.05, 0); piv.rotation.x = s * oldPitch; r.position.z = s * oSlope / 2; piv.add(r); oldRafters.add(piv); }

// --- NEW HOUSE ---
const pitch = Math.PI / 4; const rise = HW; // 45°
// basement Leca for extension
const lecaMat = clipMat(mat.leca);
const lecaW = box(LN - OLDX, FLOOR + 0.3, HW * 2, lecaMat, X((OLDX + LN) / 2), (FLOOR - 0.3) / 2, 0); neu.add(lecaW);
// brick walls extension + new gables (brick), rising
const brickMat = clipMat(mat.brick);
neu.add(box(LN - OLDX, EAVE - FLOOR + 0.2, HW * 2 - 0.02, brickMat, X((OLDX + LN) / 2), FLOOR - 0.2 + (EAVE - FLOOR + 0.2) / 2, 0));
const gBrE = gable(HW - 0.01, EAVE, rise - 0.01, 0.36, brickMat, X(LN - 0.18));
const gBrW = gable(HW - 0.26, EAVE, rise - 0.26, 0.36, brickMat, X(0.25 + 0.18));
neu.add(gBrE, gBrW);
// insulation shell (old part + gables), then render shell over all
const insMat = clipMat(mat.insul);
neu.add(box(OLDX, EAVE - 0.45, HW * 2 - 0.01, insMat, X(OLDX / 2) + 0.002, 0.45 + (EAVE - 0.45) / 2, 0));
neu.add(gable(HW - 0.005, EAVE, rise - 0.005, 0.25, insMat, X(0.125)));
const renMat = clipMat(mat.newRender);
const renderShell = box(LN + 0.01, EAVE - 0.5, HW * 2 + 0.01, renMat, 0, 0.5 + (EAVE - 0.5) / 2, 0); neu.add(renderShell);
neu.add(gable(HW + 0.005, EAVE, rise + 0.005, 0.27, renMat, X(0.13)), gable(HW + 0.005, EAVE, rise + 0.005, 0.27, renMat, X(LN - 0.13)));
const sokMat = clipMat(mat.sokkel);
neu.add(box(LN + 0.04, 0.55, HW * 2 + 0.04, sokMat, 0, 0.27, 0));

// rafters 45° (pairs) + collar ties, appear one by one
const rafters = []; const rafterLen = (HW + 0.5) / Math.cos(pitch);
for (let x = 0.1; x <= LN + 0.01; x += 1.0) {
  const g = new THREE.Group(); g.position.set(X(x), 0, 0);
  for (const s of [-1, 1]) { const r = box(0.045, 0.145, rafterLen, mat.timber); const piv = new THREE.Group(); piv.position.set(0, EAVE + rise + 0.1, 0); piv.rotation.x = s * pitch; r.position.z = s * rafterLen / 2; piv.add(r); g.add(piv); }
  g.add(box(0.045, 0.145, 2 * (rise - 2.3) + 0.2, mat.timber, 0, EAVE + 2.3, 0));
  neu.add(g); rafters.push(g);
}
// roof layers
const roofLen = LN + 0.6, over = 0.5, slope = (HW + over) / Math.cos(pitch);
const undMat = clipMat(mat.hunton), sedMat = clipMat(mat.sedum);
const roofParts = new THREE.Group(); neu.add(roofParts);
for (const s of [-1, 1]) {
  const piv = new THREE.Group(); piv.position.set(0, EAVE + rise + 0.22, 0); piv.rotation.x = s * pitch; roofParts.add(piv);
  const u = box(roofLen - 0.16, 0.05, slope - 0.08, undMat); u.position.set(0, 0.0, s * slope / 2); piv.add(u);
  const sd = box(roofLen, 0.16, slope, [mat.fasciaNew, mat.fasciaNew, sedMat, mat.fasciaNew, mat.fasciaNew, mat.fasciaNew]); sd.position.set(0, 0.12, s * slope / 2); piv.add(sd);
}
const ridgeCap = box(roofLen, 0.08, 0.32, mat.fasciaNew, 0, EAVE + rise + 0.42, 0); neu.add(ridgeCap);
// fascia, gutters, downpipes, velux = final details
const details = new THREE.Group(); neu.add(details);
const eaveY = EAVE + rise + 0.22 - (HW + over) - 0.0;
for (const s of [-1, 1]) {
  details.add(box(roofLen, 0.22, 0.05, mat.fasciaNew, 0, eaveY + 0.05, s * (HW + over + 0.12)));
  const gt = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, roofLen, 14, 1, true, 0, Math.PI), mat.gutter); gt.rotation.z = Math.PI / 2; gt.rotation.x = Math.PI; gt.position.set(0, eaveY - 0.02, s * (HW + over + 0.2)); details.add(gt);
  for (const xe of [0.3, LN - 0.3]) { const dp = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, eaveY, 10), mat.gutter); dp.position.set(X(xe), eaveY / 2, s * (HW + 0.12)); dp.castShadow = true; details.add(dp); }
}
for (const xe of [-0.3, LN + 0.3]) for (const s of [-1, 1]) { const f = box(0.05, 0.3, slope, mat.fasciaNew); f.rotation.x = s * pitch; f.position.set(X(xe), EAVE + rise / 2 + 0.02, s * (HW + over) / 2); details.add(f); }
// VELUX on north slope (stair) and south (bath)
function velux(a, up, side, w = 0.78, h = 1.18) {
  const g = window2(w, h, mat.frameNew); const piv = new THREE.Group(); piv.position.set(X(a), EAVE + rise + 0.22, 0);
  piv.rotation.x = side * pitch; g.rotation.x = -Math.PI / 2; g.position.set(0, 0.22, side * up); if (side < 0) g.rotation.z = Math.PI;
  piv.add(g); details.add(piv);
}
velux(4.8, 2.0, -1); velux(4.8, 3.3, -1, 0.78, 0.92); velux(3.6, 2.0, -1); velux(3.6, 3.3, -1, 0.78, 0.92); velux(4.2, 2.6, 1, 0.4, 0.46);

// new windows & doors on facade (face = HW + small)
const newWins = new THREE.Group(); neu.add(newWins);
const F = HW + 0.03, rv = mat.newRender;
const NW = [
  ['N', 6.544, 2.76, 1.78, 1.4], ['S', 9.837, 2.76, 1.78, 1.4], ['S', 6.544, 2.76, 1.78, 1.4], ['S', 2.326, 2.76, 1.215, 1.4], ['W', -0.66, 1.8, 0.61, 1.0],
  ['E', -1.86, 2.76, 1.32, 1.4], ['E', 0, 5.56, 1.6, 1.4], ['W', 0, 5.56, 1.6, 1.4]];
for (const [f, a, y, w, h] of NW) { const ff = (f === 'N' || f === 'S') ? F : (f === 'W' ? -0.03 : LN + 0.03); newWins.add(place(window2(w, h, mat.frameNew, { mull: w > 1.5, sill: true, reveal: rv }), f, a, y, ff)); }
// terrace door D4 (east) + entrance D1 (north)
newWins.add(place(window2(1.4, 2.148, mat.frameNew, { mull: true, reveal: rv }), 'E', 1.255, FLOOR + 1.074, LN + 0.03));
newWins.add(place(window2(0.948, 2.174, mat.frameNew, { reveal: rv }), 'N', 2.41, FLOOR + 1.087, F));
// basement windows
for (const [f, a] of [['N', 8.0], ['W', 2.4]]) newWins.add(place(window2(0.9, 0.5, mat.frameNew), f, a, 0.32, (f === 'N' || f === 'S') ? F + 0.02 : LN + 0.05));
// entrance stair (north) per N005: landing 1743 x 1516 at D1, stair 1750 running west along the facade
function rod(a, b, r, m) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b); const L = A.distanceTo(B); const c = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 8), m); c.position.copy(A).add(B).multiplyScalar(0.5); c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); c.castShadow = true; return c; }
const stair = new THREE.Group(); newWins.add(stair);
const lx0 = 1.68, lx1 = 3.42, ld = 1.516, sw_ = 1.2, sz = -HW - ld + sw_ / 2, stepTop = [mat.sokkel, mat.sokkel, mat.tiles, mat.sokkel, mat.sokkel, mat.sokkel];
stair.add(box(lx1 - lx0, FLOOR, ld, stepTop, X((lx0 + lx1) / 2), FLOOR / 2, -HW - ld / 2));
for (let i = 0; i < 6; i++) { const top = FLOOR - (i + 1) * 0.186; stair.add(box(0.25, top, sw_, stepTop, X(lx0 - (i + 0.5) * 0.25), top / 2, sz)); }
const ry = 1.0, rz = -HW - ld + 0.04;
for (const x of [lx1, (lx0 + lx1) / 2, lx0]) stair.add(rod([X(x), FLOOR, rz], [X(x), FLOOR + ry, rz], 0.02, mat.railing));
stair.add(rod([X(lx1), FLOOR + ry, rz], [X(lx0), FLOOR + ry, rz], 0.025, mat.railing));
stair.add(rod([X(lx1), FLOOR + ry, rz], [X(lx1), FLOOR + ry, -HW - 0.05], 0.025, mat.railing), rod([X(lx1), FLOOR, -HW - 0.05], [X(lx1), FLOOR + ry, -HW - 0.05], 0.02, mat.railing));
stair.add(rod([X(lx0), FLOOR + ry, rz], [X(lx0 - 1.5), 0.186 + ry, rz], 0.025, mat.railing), rod([X(lx0 - 1.5), 0.186, rz], [X(lx0 - 1.5), 0.186 + ry, rz], 0.02, mat.railing));
// paved path (fliser 50 x 50) from the foot of the stair out to Platanvej
const flise = M({ map: ctex(256, 256, (g, w, h) => { speckle(g, w, h, '#a19d95', ['#b3afa6', '#8f8b84', '#c1bdb4'], 12000, 1.5, 0.6); g.strokeStyle = '#6f6c66'; g.lineWidth = 3; g.strokeRect(1, 1, w - 2, h - 2); }, 0.5), roughness: 0.9 });
const pathX0 = X(lx0 - 1.5) - 0.05, pathX1 = -15.3;
stair.add(box(pathX0 - pathX1, 0.04, sw_, flise, (pathX0 + pathX1) / 2, 0.025, sz, false));
// driveway (gravel with granite edging) in the front garden towards Platanvej, with two parked cars
const drive = new THREE.Group(); newWins.add(drive);
const grus = M({ map: ctex(512, 512, (g, w, h) => speckle(g, w, h, '#9d988e', ['#b9b4a9', '#86817a', '#cfcac0', '#6f6b64', '#a8a091'], 90000, 2.4, 0.9), 1.2), roughness: 1 });
const dx0 = -15.2, dx1 = -6.6, dz0 = -4.15, dz1 = 5.6;
drive.add(box(dx1 - dx0, 0.04, dz1 - dz0, grus, (dx0 + dx1) / 2, 0.022, (dz0 + dz1) / 2, false));
for (const z of [dz0, dz1]) drive.add(box(dx1 - dx0, 0.08, 0.12, mat.kerb, (dx0 + dx1) / 2, 0.04, z, false));
drive.add(box(0.12, 0.08, dz1 - dz0, mat.kerb, dx1, 0.04, (dz0 + dz1) / 2, false));
drive.add(box(1.7, 0.045, dz1 - dz0, mat.tiles, -16.3, 0.03, (dz0 + dz1) / 2, false));
function car(color, x, z, rotY) {
  const g = new THREE.Group(); const paint = new THREE.MeshPhysicalMaterial({ color, metalness: 0.6, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
  const dark = M({ color: 0x111214, roughness: 0.6 }), tyre = M({ color: 0x151515, roughness: 0.9 }), rim = M({ color: 0xb7bcc0, metalness: 0.9, roughness: 0.3 });
  const add = (geo, m, px, py, pz) => { const o = new THREE.Mesh(geo, m); o.position.set(px, py, pz); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
  add(new RoundedBoxGeometry(4.3, 0.72, 1.8, 4, 0.18), paint, 0, 0.62, 0);
  add(new RoundedBoxGeometry(2.5, 0.62, 1.66, 4, 0.22), mat.glass, -0.25, 1.18, 0);
  add(new RoundedBoxGeometry(2.1, 0.1, 1.56, 3, 0.04), paint, -0.3, 1.5, 0);
  add(new THREE.BoxGeometry(0.06, 0.62, 1.62), paint, 0.42, 1.15, 0);
  add(new THREE.BoxGeometry(4.32, 0.16, 1.82), dark, 0, 0.32, 0);
  for (const sx of [-1.38, 1.38]) for (const sz of [-0.8, 0.8]) { const w = add(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 20), tyre, sx, 0.33, sz); w.rotation.x = Math.PI / 2; const r = add(new THREE.CylinderGeometry(0.2, 0.2, 0.25, 12), rim, sx, 0.33, sz); r.rotation.x = Math.PI / 2; }
  for (const sz of [-0.6, 0.6]) { add(new THREE.BoxGeometry(0.05, 0.12, 0.36), M({ color: 0xf3f1e6, emissive: 0x777766 }), 2.15, 0.78, sz); add(new THREE.BoxGeometry(0.05, 0.12, 0.34), M({ color: 0x8a1010, emissive: 0x330000 }), -2.15, 0.82, sz); }
  g.position.set(x, 0.04, z); g.rotation.y = rotY; drive.add(g); return g;
}
car(0x2f3438, -11.6, -1.7, 0.03);
car(0xd9dcdf, -11.2, 2.4, -0.04);
// terrace (east) per N001/N003: wooden deck 1.76 m across the full gable at floor level, clad skirt, stair at the north side
const deck = new THREE.Group(); newWins.add(deck);
const clad = M({ map: ctex(256, 256, (g, w, h) => { for (let i = 0; i < 8; i++) { const v = rnd(); g.fillStyle = `hsl(30,${18 + v * 10}%,${30 + v * 8}%)`; g.fillRect(0, i * h / 8, w, h / 8 - 3); } }, 0.6), roughness: 0.85 });
const DD = 1.76, dTop = FLOOR - 0.05;
deck.add(box(DD, 0.06, HW * 2 + 0.1, mat.deck, X(LN + DD / 2), dTop - 0.03, 0));
deck.add(box(DD - 0.04, dTop - 0.06, HW * 2 + 0.06, clad, X(LN + DD / 2), (dTop - 0.06) / 2, 0));
// terrace continues along the long garden-side facade (south) to the west corner
deck.add(box(LN + DD, 0.06, DD, mat.deck, X((LN + DD) / 2), dTop - 0.03, HW + DD / 2));
deck.add(box(LN + DD - 0.04, dTop - 0.06, DD - 0.04, clad, X((LN + DD) / 2), (dTop - 0.06) / 2, HW + DD / 2));
const dsz = -HW + 1.4;
for (let i = 0; i < 6; i++) { const top = dTop - (i + 1) * 0.177; deck.add(box(0.28, top, 1.2, [clad, clad, mat.deck, clad, clad, clad], X(LN + DD + (i + 0.5) * 0.28), top / 2, dsz)); }
deck.add(box(1.6, 0.04, 1.2, flise, X(LN + DD + 1.68 + 0.8), 0.025, dsz, false));
// stair at the west end of the garden-side terrace
const wsz = HW + DD / 2;
for (let i = 0; i < 6; i++) { const top = dTop - (i + 1) * 0.177; deck.add(box(0.28, top, 1.4, [clad, clad, mat.deck, clad, clad, clad], X(-(i + 0.5) * 0.28), top / 2, wsz)); }

const gravel = M({ map: ctex(256, 256, (g, w, h) => speckle(g, w, h, '#a9a69e', ['#c8c4ba', '#8b877f', '#d6d2c8', '#77736c'], 30000, 2.2, 0.9), 0.8), roughness: 1 });
aoDecal(0, 0, LN + 3, HW * 2 + 3, 0.45);
// ---------- construction site props ----------
const scaffold = new THREE.Group(); site.add(scaffold);
{ const pole = new THREE.CylinderGeometry(0.03, 0.03, 1, 6); const pts = [];
  const xs = [-1.1, LN + 1.1], zs = [-HW - 1.1, HW + 1.1];
  for (let x = -1.1; x <= LN + 1.2; x += 2.5) for (const z of zs) pts.push([x, z]);
  for (let z = -HW - 1.1; z <= HW + 1.2; z += 2.6) for (const x of xs) pts.push([x, z]);
  const im = new THREE.InstancedMesh(pole, mat.steel, pts.length); const o = new THREE.Object3D();
  pts.forEach(([x, z], i) => { o.position.set(X(x), 3.1, z); o.scale.set(1, 6.2, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }); im.castShadow = true; scaffold.add(im);
  for (const y of [2.0, 3.9]) { for (const z of zs) scaffold.add(box(LN + 2.4, 0.05, 0.7, mat.plank, 0, y, z - Math.sign(z) * 0.35)); for (const x of xs) scaffold.add(box(0.7, 0.05, HW * 2 + 2.2, mat.plank, X(x) - Math.sign(x - 5) * 0.35, y, 0)); }
}
const pit = box(4.6, 0.03, 9.6, mat.soil, X((OLDX + LN) / 2 + 0.1), 0.02, 0, false); site.add(pit);
const pile = new THREE.Mesh(blobGeo, mat.soil); pile.scale.set(2.2, 1.1, 1.6); pile.position.set(X(LN + 3.2), 0, 5.6); pile.castShadow = pile.receiveShadow = true; site.add(pile);
const fence = new THREE.Group(); site.add(fence);
for (let i = 0; i < 7; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2), mat.fence); p.position.set(-14.2 + i * 3.45, 1.0, -7.6); fence.add(p); fence.add(box(0.5, 0.12, 0.25, M({ color: 0x8b8f8a }), -14.2 + i * 3.45 - 1.7, 0.06, -7.6)); }
const skip = box(3.8, 1.2, 1.8, M({ color: 0x2f5b8a, roughness: 0.6, metalness: 0.3 }), -11.8, 0.6, -3.2); site.add(skip);

// ================= TIMELINE =================
const PH = [
  { t: 0, n: 'Før renoveringen', d: 'Huset fra 1945 på hjørnegrunden ved Platanvej og Hedegade: gul puds, mørkt tag med ca. 40° hældning og et lille tilbyggeri mod haven.' },
  { t: 3, n: 'Taget tages ned', d: 'Stilladset rejses, og tagsten, skorsten og de gamle vinduer fjernes. Det gamle tag erstattes af én samlet ny tagkonstruktion.' },
  { t: 7, n: 'Gamle spær og tilbyggeri fjernes', d: 'De gamle spær og gavltrekanter rives ned, og det lave tilbyggeri mod haven fjernes for at gøre plads til tilbygningen.' },
  { t: 9.5, n: 'Udgravning og Leca-fundament', d: 'Der graves ud til kælder, og tilbygningen får eget armeret fundament med kældervæg af Leca termblokke og rilleblokke.' },
  { t: 12.5, n: 'Murværk og nye gavle', d: 'Hulmuren mures op i tegl, 508 mm med 2 × 125 mm Murbatts. Begge gavle mures op til den nye 45° taghældning.' },
  { t: 16.5, n: 'Efterisolering og facadepuds', d: 'De gamle facader efterisoleres udvendigt med 250 mm i et Skalflex-system, og hele huset pudses hvidt.' },
  { t: 19.5, n: 'Nye hanebåndsspær, 45°', d: 'Spær 45 × 145 mm sættes med c/c 1.000 mm. Hanebåndene giver fri plads til værelser på 1. sal.' },
  { t: 23.5, n: 'Undertag', d: 'Diffusionsåbent Hunton-undertag lukker taget, med ventileret hulrum over.' },
  { t: 25.5, n: 'Sedumtag', d: 'Rodfast tagpap, substrat med substratholder og sedummåtte. Taget forsinker regnvandet og giver plads til biodiversitet.' },
  { t: 28.5, n: 'Vinduer, døre og terrasse', d: '3-lags Rationel-vinduer, dobbelt terrassedør mod haven, VELUX ved trappen, tagrender og ny indgang med trappe.' },
  { t: 31.5, n: 'Det færdige hus', d: 'Platanvej 16 efter renovering: 131,37 m² etageareal, bebyggelsesprocent 29,1 % og en ydervæg med U = 0,14.' }];
const TOTAL = 35;
const ttl = document.querySelector('.ttl3') || document.querySelector('.ttl');

function setTime(t) {
  // old roof strips: top first
  oldStrips.forEach(({ b, i }) => { const k = seg(t, 3.2 + (NS - 1 - i) * 0.35, 3.9 + (NS - 1 - i) * 0.35); b.position.y = k * 1.4; b.scale.setScalar(Math.max(1 - k, 0.001)); b.visible = k < 0.999; });
  show(oldRidge, t < 3.4); show(chimney, t < 4); chimney.position.y = EAVE + oldRise - seg(t, 3.3, 4) * 2;
  show(oldFascia, t < 6.6); show(oldWins, t < 6.2); oldWins.children.forEach((w, i) => w.visible = t < 4.6 + i * 0.12);
  oldRafters.visible = t > 3.4 && t < 8.6; oldRafters.children.forEach((r, i) => { const k = seg(t, 7.0 + (i % 20) * 0.05, 8.4); r.scale.set(1, 1, 1 - k + 0.001); });
  const gk = seg(t, 7.2, 8.6); for (const gb of [oldGW, oldGE]) { gb.scale.set(1, Math.max(1 - gk, 0.001), 1); gb.visible = gk < 0.999; }
  const ak = seg(t, 7.4, 9.2); annex.position.y = -ak * 2.7; annex.visible = ak < 0.999;
  const pk = seg(t, 7.0, 8.5); porch.position.y = -pk * 2.8; porch.visible = pk < 0.999;
  // old walls/sokkel hidden once render shell fully covers
  oldWalls.visible = oldSok.visible = t < 19.4;
  // site props
  const sk = seg(t, 3, 4) * (1 - seg(t, 29, 30.5)); scaffold.visible = sk > 0.001; scaffold.scale.set(1, Math.max(sk, 0.001), 1);
  pit.visible = t > 9 && t < 12.6; pile.visible = t > 9.3 && t < 30; pile.scale.y = 1.1 * seg(t, 9.3, 11);
  fence.visible = skip.visible = t > 2.6 && t < 30.5;
  // leca
  setClip(lecaMat, -0.3 + seg(t, 10, 12.4) * (FLOOR + 0.6));
  lecaW.visible = t > 10;
  // brick
  setClip(brickMat, FLOOR - 0.2 + seg(t, 12.6, 16.2) * (EAVE + rise - FLOOR + 0.5));
  for (const m of [brickMat]) m.visible = t > 12.6;
  // insulation then render
  setClip(insMat, 0.4 + seg(t, 16.5, 17.9) * (rise + EAVE)); insMat.visible = t > 16.5 && t < 19.6;
  setClip(renMat, 0.45 + seg(t, 17.6, 19.4) * (rise + EAVE + 0.2)); renMat.visible = t > 17.6;
  setClip(sokMat, seg(t, 18.8, 19.4) * 0.6); sokMat.visible = t > 18.8;
  // rafters
  rafters.forEach((g, i) => { const k = seg(t, 19.6 + i * 0.28, 20.2 + i * 0.28); g.visible = k > 0.001; g.scale.set(1, Math.max(k, 0.001), 1); });
  // roof
  const top = EAVE + rise + 0.6;
  setClip(undMat, eaveY - 0.3 + seg(t, 23.5, 25.3) * (top - eaveY + 0.3)); undMat.visible = t > 23.5 && t < 28.4;
  setClip(sedMat, eaveY - 0.3 + seg(t, 25.6, 28.3) * (top - eaveY + 0.3)); sedMat.visible = t > 25.6;
  roofParts.visible = t > 23.5; ridgeCap.visible = t > 28.2;
  details.visible = t > 28.4; newWins.visible = t > 28.6;
  newWins.children.forEach((w, i) => { const k = seg(t, 28.6 + i * 0.12, 29.2 + i * 0.12); w.visible = k > 0.01; w.scale.setScalar(0.6 + 0.4 * k); });
  details.children.forEach((d, i) => { d.visible = t > 28.4 + (i % 10) * 0.08; });
  ttl.style.opacity = t < 2 ? 1 : t >= TOTAL - 0.5 ? 1 : Math.max(0, 1 - (t - 2) / 1.2);
  // caption
  let p = PH[0]; for (const q of PH) if (t >= q.t) p = q;
  if ($('ph').textContent !== p.n) { $('ph').textContent = p.n; $('pd').textContent = p.d; }
  const f = t / TOTAL * 100; $('fill').style.width = f + '%'; $('knob').style.left = f + '%';
  if (!scrubbing) $('scrub').value = Math.round(t / TOTAL * 1000);
}
// timeline ticks
$('ticks').innerHTML = PH.map(p => `<div class="tick" style="left:${p.t / TOTAL * 100}%" title="${p.n}"></div>`).join('');

// camera path
const CK = [
  [0, [-34, 20, -30], [0, 2, 0]], [5, [-27, 24, -9], [0, 3, 0]], [9.5, [-2, 25, -33], [1, 2, 0]], [13, [29, 20, -20], [2, 2, 0]],
  [17, [31, 15, 11], [1, 3, 0]], [21, [17, 26, 25], [0, 4, 0]], [26, [-8, 28, 27], [0, 4, 0]], [30, [27, 13, 18], [1, 3, 0]], [35, [-31, 17, 23], [0, 3, 0]]];
const vA = new THREE.Vector3(), vB = new THREE.Vector3();
function camAt(t) {
  if (t >= TOTAL) { const a = 2.47 + (performance.now() / 1000 - idleStart) * 0.05; camera.position.set(Math.cos(a) * 36, 18 + Math.sin(a * 0.7) * 2, Math.sin(a) * 36); controls.target.set(0, 3, 0); return; }
  let i = 0; while (i < CK.length - 2 && t > CK[i + 1][0]) i++;
  const [t0, p0, l0] = CK[i], [t1, p1, l1] = CK[i + 1]; const k = ease((t - t0) / (t1 - t0));
  camera.position.copy(vA.fromArray(p0).lerp(vB.fromArray(p1), k)); controls.target.copy(vA.fromArray(l0).lerp(vB.fromArray(l1), k));
  const n = performance.now() / 1000; camera.position.x += Math.sin(n * 0.53) * 0.12 + Math.sin(n * 1.7) * 0.03; camera.position.y += Math.sin(n * 0.41 + 1) * 0.1; camera.position.z += Math.sin(n * 0.37 + 2) * 0.12 + Math.sin(n * 1.3) * 0.03;
}

// ---------- UI ----------
let time = 0, playing = !reduce, follow = true, scrubbing = false, idleStart = 0;
if (reduce) time = TOTAL;
const playBtn = $('play'), camBtn = $('cam');
const setPlay = v => { playing = v; playBtn.textContent = v ? 'Pause' : (time >= TOTAL ? 'Afspil igen' : 'Afspil'); };
const setFollow = v => { follow = v; camBtn.classList.toggle('on', v); };
playBtn.onclick = () => { if (time >= TOTAL) time = 0; setPlay(!playing); };
$('before').onclick = () => { time = 0; setPlay(false); setFollow(true); };
$('after').onclick = () => { time = TOTAL; idleStart = performance.now() / 1000; setPlay(false); setFollow(true); };
camBtn.onclick = () => setFollow(!follow);
const sc_ = $('scrub');
sc_.addEventListener('input', () => { scrubbing = true; time = sc_.value / 1000 * TOTAL; setPlay(false); });
sc_.addEventListener('change', () => { scrubbing = false; });
controls.addEventListener('start', () => setFollow(false));
setPlay(playing);

// ---------- loop ----------
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 }));
composer.addPass(new RenderPass(scene, camera));
const gtao = new GTAOPass(scene, camera, 4, 4); gtao.updateGtaoMaterial({ radius: 0.9, distanceFallOff: 1, thickness: 1.5, scale: 1 }); gtao.blendIntensity = 0.9; composer.addPass(gtao);
composer.addPass(new OutputPass());
const grade = new ShaderPass({ uniforms: { tDiffuse: { value: null }, t: { value: 0 } }, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: 'uniform sampler2D tDiffuse;uniform float t;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}void main(){vec2 dc=(vUv-.5)*.0016;vec3 c=vec3(texture2D(tDiffuse,vUv+dc).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-dc).b);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,.9);c=(c-.5)*1.07+.5;c*=vec3(1.01,1.,.97);float v=smoothstep(.95,.3,length(vUv-.5));c*=mix(.8,1.,v);c+=(h(vUv*913.+t)-.5)*.022;gl_FragColor=vec4(c,1.);}' });
composer.addPass(grade);
function resize() { const r = canvas.parentElement.getBoundingClientRect(); renderer.setSize(r.width, r.height, false); composer.setPixelRatio(Math.min(devicePixelRatio, 1.5)); composer.setSize(r.width, r.height); camera.aspect = r.width / r.height; camera.fov = r.width < 640 ? 58 : 48; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();
let last = performance.now(), visible = true;
new IntersectionObserver(e => { visible = e[0].isIntersecting; }).observe(canvas);
function frame(now) {
  requestAnimationFrame(frame);
  const dt = Math.min((now - last) / 1000, 0.1); last = now;
  if (!visible) return;
  if (playing) { time += dt; if (time >= TOTAL) { time = TOTAL; idleStart = now / 1000; setPlay(false); } }
  setTime(time);
  if (follow) camAt(time);
  controls.update();
  gtao.enabled = !(time > 9.9 && time < 28.5); grade.uniforms.t.value = (now % 1000) / 10; composer.render();
}
setTime(time); camAt(time);
renderer.compile(scene, camera);
requestAnimationFrame(frame);
setTimeout(() => $('load').classList.add('gone'), 150);
