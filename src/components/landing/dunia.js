// Peta LinuxQuest: sebelas pulau yang disambung batu loncatan, dan penguin yang melewatinya mengikuti gulir.
// Semua bentuk dibuat dari kode. Bagian yang diam digabung jadi satu benda per pulau supaya ringan di ponsel.
import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const acak = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
const halus = (x) => ((x = Math.min(1, Math.max(0, x))), x * x * (3 - 2 * x));
const PI = Math.PI;

const bahan = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.72 });
const nyala = new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

/** Kumpulkan bentuk berwarna, lalu gabung. */
class Rakit {
  a = []; b = [];
  tambah(geo, warna, [x = 0, y = 0, z = 0] = [], [rx = 0, ry = 0, rz = 0] = [], s = 1, terang = false) {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    g.deleteAttribute("uv"); g.deleteAttribute("uv1");
    const m = new T.Matrix4().compose(new T.Vector3(x, y, z), new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz)), Array.isArray(s) ? new T.Vector3(...s) : new T.Vector3(s, s, s));
    g.applyMatrix4(m);
    const c = new T.Color(warna), n = g.attributes.position.count, w = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) w.set([c.r, c.g, c.b], i * 3);
    g.setAttribute("color", new T.BufferAttribute(w, 3));
    (terang ? this.b : this.a).push(g);
    return this;
  }
  kotak(w, h, d, warna, p, r, sudut = 0.08, terang) { return this.tambah(new RoundedBoxGeometry(w, h, d, 2, Math.min(sudut, w / 2.1, h / 2.1, d / 2.1)), warna, p, r, 1, terang); }
  tabung(r1, r2, h, warna, p, r, sisi = 20, terang) { return this.tambah(new T.CylinderGeometry(r1, r2, h, sisi), warna, p, r, 1, terang); }
  bola(r, warna, p, s = 1, terang) { return this.tambah(new T.SphereGeometry(r, 20, 14), warna, p, [], s, terang); }
  kerucut(r, h, warna, p, r2, sisi = 20) { return this.tambah(new T.ConeGeometry(r, h, sisi), warna, p, r2); }
  donat(r, t, warna, p, rot, busur = PI * 2, terang) { return this.tambah(new T.TorusGeometry(r, t, 10, 36, busur), warna, p, rot, 1, terang); }
  pipa(titik, r, warna, terang) { return this.tambah(new T.TubeGeometry(new T.CatmullRomCurve3(titik.map((t) => new T.Vector3(...t))), 24, r, 8), warna, [], [], 1, terang); }
  jadi() {
    const g = new T.Group();
    if (this.a.length) { const m = new T.Mesh(mergeGeometries(this.a), bahan); m.castShadow = m.receiveShadow = true; g.add(m); }
    if (this.b.length) g.add(new T.Mesh(mergeGeometries(this.b), nyala));
    return g;
  }
}

/** Tanah pulau: piringan tak rata dan batu yang mengerucut ke bawah. */
function tanah(k, rumput, batu, bibit, R = 5.4) {
  const s = new T.Shape(), n = 26, jari = (i) => R * (0.9 + 0.16 * acak((i % n) + bibit * 40));
  const titik = Array.from({ length: n }, (_, i) => { const a = (i / n) * PI * 2, r = jari(i); return new T.Vector2(Math.cos(a) * r, Math.sin(a) * r * 0.84); });
  s.setFromPoints(new T.SplineCurve([...titik, titik[0]]).getPoints(90));
  k.tambah(new T.ExtrudeGeometry(s, { depth: 0.55, bevelEnabled: true, bevelSize: 0.22, bevelThickness: 0.2, bevelSegments: 3, curveSegments: 1 }), rumput, [0, -0.2, 0], [PI / 2, 0, 0]);
  const g = new T.CylinderGeometry(R * 0.86, 0.5, 5.2, 14, 5), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i), q = 0.82 + 0.34 * acak(Math.round(Math.atan2(p.getZ(i), p.getX(i)) * 8) + Math.round(y * 3) * 17 + bibit); p.setXYZ(i, p.getX(i) * q, y, p.getZ(i) * q * 0.84); }
  const f = g.toNonIndexed(); f.computeVertexNormals();
  k.tambah(f, batu, [0, -3.35, 0]);
}
const pohon = (k, x, z, s = 1, daun = "#2fae66") => k.tabung(0.13 * s, 0.17 * s, 0.9 * s, "#8a5a3b", [x, 0.4 * s, z], [], 8).bola(0.72 * s, daun, [x, 1.35 * s, z], [1, 1.05, 1]).bola(0.5 * s, daun, [x + 0.35 * s, 1.85 * s, z - 0.1 * s]);
const cemara = (k, x, z, s = 1, w = "#1f9d63") => k.tabung(0.12 * s, 0.14 * s, 0.6 * s, "#8a5a3b", [x, 0.3 * s, z], [], 8).kerucut(0.8 * s, 1.2 * s, w, [x, 1.1 * s, z], [], 12).kerucut(0.6 * s, 1 * s, w, [x, 1.75 * s, z], [], 12);

function layar(baris, w = 640, h = 420) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d");
  x.fillStyle = "#0c1a2b"; x.fillRect(0, 0, w, h); x.font = "600 46px ui-monospace, Consolas, monospace";
  baris.forEach(([warna, s], i) => { x.fillStyle = warna; x.fillText(s, 40, 86 + i * 66); });
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return t;
}

/** Setiap pulau mengembalikan { diam: Rakit, hidup?: (grup) => (t) => void }. */
const PULAU = [
  function terminal(k) { // Tanah Terminal
    tanah(k, "#5cc977", "#a9744f", 1);
    k.kotak(4.6, 3.2, 0.5, "#1c2f4a", [0, 2.35, -1.2], [], 0.22).kotak(1.1, 0.7, 0.5, "#1c2f4a", [0, 0.5, -1.2]).kotak(2.4, 0.22, 1.1, "#2a4366", [0, 0.16, -1.2]);
    cemara(k, -3.6, -1.6, 1.15); cemara(k, -4.1, 0.4, 0.8); cemara(k, 3.5, -2, 1.25); pohon(k, 4, 0.5, 0.85);
    k.kotak(1.5, 0.8, 1, "#b9783f", [2.3, 0.4, 1.4], [0, -0.4, 0], 0.1).tabung(0.5, 0.5, 1.5, "#a4662f", [2.3, 0.82, 1.4], [0, -0.4, PI / 2], 18).kotak(0.26, 0.4, 0.1, "#ffc53d", [2.5, 0.72, 1.98], [0, -0.4, 0], 0.04);
    return (g) => { const m = new T.Mesh(new T.PlaneGeometry(4.2, 2.76), new T.MeshBasicMaterial({ map: layar([["#6ee7a8", "$ whoami"], ["#ffffff", "petualang"], ["#6ee7a8", "$ ls"], ["#8fd0ff", "peta.txt  hutan/"], ["#6ee7a8", "$ "]]), toneMapped: false })); m.position.set(0, 2.35, -0.94); g.add(m); const kursor = new Rakit().kotak(0.2, 0.34, 0.02, "#6ee7a8", [0, 0, 0], [], 0.01, true).jadi(); kursor.position.set(-1.42, 1.32, -0.92); g.add(kursor); return (t) => { kursor.visible = t % 1.1 < 0.6; }; };
  },
  function kuil(k) { // Kuil Kecepatan
    tanah(k, "#8fd6e8", "#8f9bb3", 2);
    for (let i = 0; i < 3; i++) k.kotak(5.6 - i * 0.7, 0.32, 3.6 - i * 0.5, "#f3ead8", [0, 0.16 + i * 0.32, -0.8], [], 0.05);
    for (const x of [-1.7, -0.6, 0.6, 1.7]) for (const z of [-1.7, 0.1]) k.tabung(0.2, 0.24, 2.3, "#fff8ea", [x, 2.1, z], [], 14).kotak(0.6, 0.16, 0.6, "#efe0c2", [x, 3.3, z], [], 0.04);
    k.kotak(4.7, 0.34, 2.8, "#efe0c2", [0, 3.55, -0.8], [], 0.06); const s = new T.Shape(); s.moveTo(-2.4, 0); s.lineTo(2.4, 0); s.lineTo(0, 1.35); k.tambah(new T.ExtrudeGeometry(s, { depth: 2.5, bevelEnabled: false }), "#38a9e0", [0, 3.72, -2.05]);
    pohon(k, -4, 0.6, 0.8, "#4cc38a"); pohon(k, 4.1, -0.8, 1, "#4cc38a");
    return (g) => { const p = new T.Shape(); [[0.25, 1.1], [-0.55, -0.1], [-0.05, -0.1], [-0.3, -1.1], [0.6, 0.25], [0.08, 0.25]].forEach(([x, y], i) => p[i ? "lineTo" : "moveTo"](x, y)); const kilat = new Rakit().tambah(new T.ExtrudeGeometry(p, { depth: 0.22, bevelSize: 0.04, bevelThickness: 0.04 }), "#ffc53d", [0, 0, -0.11]).jadi(); g.add(kilat); return (t) => { kilat.position.set(0, 6.6 + Math.sin(t * 1.8) * 0.18, -0.8); kilat.rotation.y = t * 1.1; }; };
  },
  function kastil(k) { // Kastil Server: menaranya rak server
    tanah(k, "#77c48a", "#7d7a99", 3);
    const menara = (x, z, h, w = 1.3) => { k.kotak(w, h, w, "#3f3a63", [x, h / 2, z], [], 0.08); for (let y = 0.5; y < h - 0.3; y += 0.46) { k.kotak(w * 0.84, 0.3, 0.08, "#cfcbe6", [x, y, z + w / 2], [], 0.04); k.bola(0.05, "#4ade80", [x - w * 0.28, y, z + w / 2 + 0.06], 1, true).bola(0.05, "#ffc53d", [x - w * 0.16, y, z + w / 2 + 0.06], 1, true); } for (const a of [-1, 0, 1]) for (const b of [-1, 1]) k.kotak(0.3, 0.34, 0.3, "#3f3a63", [x + a * w * 0.38, h + 0.12, z + b * w * 0.38], [], 0.05); };
    menara(-2.6, -0.4, 3.5); menara(2.6, -0.4, 3.5); menara(0, -2, 5, 1.7); k.kotak(4, 1.9, 0.7, "#5a5487", [0, 0.95, -0.5], [], 0.08).kotak(1.3, 1.35, 0.8, "#241f3d", [0, 0.68, -0.44], [], 0.2);
    k.tabung(0.05, 0.05, 1.8, "#cfcbe6", [0, 6.1, -2], [], 8); pohon(k, -4.2, 1, 0.7); cemara(k, 4.2, 0.9, 0.8);
    return (g) => { const b = new Rakit().kotak(1.3, 0.75, 0.05, "#a855f7", [0.68, 0, 0], [], 0.03).jadi(); b.position.set(0, 6.55, -2); g.add(b); return (t) => { b.rotation.y = Math.sin(t * 1.6) * 0.35; }; };
  },
  function git(k) { // Perpustakaan Git: pohon bercabang di atas buku
    tanah(k, "#e9b872", "#9a6a4b", 4);
    [["#e4572e", 4.4, 0], ["#2f6fdb", 3.9, 0.12], ["#fff3df", 4.1, -0.1], ["#1fae7a", 3.4, 0.18]].forEach(([w, l, r], i) => { k.kotak(l, 0.56, 2.7, w, [0, 0.3 + i * 0.6, -0.9], [0, r, 0], 0.1).kotak(l - 0.25, 0.4, 2.62, "#fffaf0", [0.1, 0.3 + i * 0.6, -0.82], [0, r, 0], 0.05); });
    const n = [[0, 2.7, -0.9], [0, 3.7, -0.9], [0, 4.8, -0.9], [0, 6, -0.9], [-1.5, 4.7, -0.8], [-1.9, 5.8, -0.8], [1.5, 5.6, -1], [2, 6.6, -1]];
    k.pipa([n[0], n[1], n[2], n[3]], 0.13, "#7a4a2b").pipa([n[1], [-0.9, 4.1, -0.85], n[4], n[5]], 0.11, "#7a4a2b").pipa([n[2], [0.9, 5, -0.95], n[6], n[7]], 0.11, "#7a4a2b");
    n.slice(1).forEach((p, i) => k.bola(0.36, ["#f97316", "#f97316", "#f97316", "#2f6fdb", "#2f6fdb", "#1fae7a", "#1fae7a"][i], p));
    pohon(k, -4.1, 0.2, 0.9, "#ef8f3c"); pohon(k, 4.1, -0.6, 1.05, "#f2a34a"); pohon(k, 3.7, 1.4, 0.6, "#e4732e");
  },
  function bengkel(k) { // Bengkel Automasi: roda gigi dan lengan robot
    tanah(k, "#c9cf7a", "#8d7a5c", 5);
    k.kotak(3.4, 2.2, 2.4, "#f4e3bd", [-1.5, 1.1, -1.5], [], 0.1).kotak(3.8, 0.3, 2.9, "#d98324", [-1.5, 2.35, -1.5], [0, 0, 0.06], 0.08).kotak(0.95, 1.5, 0.1, "#7a4a2b", [-1.9, 0.76, -0.28], [], 0.08).kotak(0.8, 0.7, 0.1, "#8fd0ff", [-0.65, 1.2, -0.28], [], 0.08);
    k.tabung(0.8, 0.95, 0.5, "#46536b", [2.4, 0.25, -0.4]); cemara(k, -4.3, 0.5, 0.8, "#6bab4b"); pohon(k, 4.4, -1.8, 0.8, "#9cbf4a");
    const gigi = (r, w, n) => { const a = new Rakit().donat(r, r * 0.24, w).tabung(r * 0.24, r * 0.24, 0.4, w, [0, 0, 0], [PI / 2, 0, 0]); for (let i = 0; i < 3; i++) a.kotak(r * 1.9, r * 0.2, 0.22, w, [0, 0, 0], [0, 0, (i * PI) / 3], 0.05); for (let i = 0; i < n; i++) { const q = (i / n) * PI * 2; a.kotak(r * 0.36, r * 0.34, 0.36, w, [Math.cos(q) * r * 1.26, Math.sin(q) * r * 1.26, 0], [0, 0, q], 0.05); } return a.jadi(); };
    return (g) => { const a = gigi(1.05, "#eab308", 10), b = gigi(0.68, "#e4572e", 8); a.position.set(-2.3, 4.05, -1.4); b.position.set(-0.32, 3.72, -1.4); g.add(a, b); const l1 = new T.Group(), l2 = new T.Group(); l1.position.set(2.4, 0.6, -0.4); l1.add(new Rakit().bola(0.42, "#ff8a3d").kotak(0.44, 2.1, 0.44, "#ff8a3d", [0, 1.05, 0], [], 0.14).jadi()); l2.position.y = 2.1; l2.add(new Rakit().bola(0.36, "#46536b").kotak(0.36, 1.7, 0.36, "#ff8a3d", [0, 0.85, 0], [], 0.12).kotak(0.8, 0.18, 0.3, "#46536b", [0, 1.75, 0]).kotak(0.14, 0.5, 0.3, "#46536b", [-0.3, 2, 0]).kotak(0.14, 0.5, 0.3, "#46536b", [0.3, 2, 0]).jadi()); l1.add(l2); g.add(l1); return (t) => { a.rotation.z = t * 0.7; b.rotation.z = -t * 1.1 + 0.2; l1.rotation.set(0, Math.sin(t * 0.8) * 0.8, 0.25 + Math.sin(t * 1.1) * 0.15); l2.rotation.z = -1.5 + Math.sin(t * 1.1 + 1) * 0.35; }; };
  },
  function pelabuhan(k) { // Pelabuhan Container
    tanah(k, "#e8d9b0", "#6f8fa6", 6);
    const peti = (x, y, z, w, l = 2.5, r = 0) => { k.kotak(l, 1.1, 1.15, w, [x, y, z], [0, r, 0], 0.05); for (let i = -3; i <= 3; i++) k.kotak(0.07, 0.95, 1.21, w, [x + Math.cos(r) * i * l * 0.13, y, z - Math.sin(r) * i * l * 0.13], [0, r, 0], 0.02); };
    peti(-2.3, 0.58, -1.6, "#06a5c4"); peti(-2.1, 1.72, -1.6, "#ff7a45"); peti(-2.4, 2.86, -1.55, "#ffc53d"); peti(0.5, 0.58, -1.9, "#e4572e"); peti(0.6, 1.72, -1.9, "#2f6fdb"); peti(-3.1, 0.58, 0.6, "#1fae7a", 2, 0.5);
    for (const x of [2.5, 4]) k.tabung(0.12, 0.12, 5.2, "#ffb020", [x, 2.6, -0.8], [], 10).pipa([[x, 0.2, -0.8], [x === 2.5 ? 4 : 2.5, 2.6, -0.8], [x, 5, -0.8]], 0.05, "#ffb020"); k.kotak(6.6, 0.3, 0.5, "#ffb020", [1.4, 5.3, -0.8], [], 0.08).kotak(1, 0.9, 0.9, "#1c2f4a", [3.3, 4.7, -0.8]);
    k.kotak(1.5, 0.14, 3.4, "#b9783f", [2.6, -0.05, 3.2], [], 0.04);
    return (g) => { const b = new T.Group(); b.add(new Rakit().tabung(0.03, 0.03, 2, "#1c2f4a", [0, 1, 0], [], 6).kotak(1.8, 0.8, 0.9, "#06a5c4", [0, -0.4, 0], [], 0.05).jadi()); g.add(b); return (t) => { b.position.set(-0.6 + Math.sin(t * 0.6) * 1.3, 3.25 + Math.sin(t * 1.2) * 0.3, -0.8); b.rotation.z = Math.cos(t * 0.6) * 0.06; }; };
  },
  function armada(k) { // Armada Kubernetes: kemudi berjari tujuh dan tiga kapal
    tanah(k, "#6ec6d8", "#5d7fb5", 7, 4.6);
    k.kotak(1.6, 0.4, 1.4, "#f3ead8", [0, 0.2, -1.2]).kotak(0.5, 2, 0.5, "#8a5a3b", [0, 1.2, -1.3], [], 0.1); pohon(k, -3.3, -0.4, 0.8); cemara(k, 3.2, -0.9, 0.9);
    return (g) => { const r = new Rakit().donat(1.6, 0.2, "#3b6fe0").bola(0.42, "#ffc53d"); for (let i = 0; i < 7; i++) { const a = (i / 7) * PI * 2; r.tabung(0.09, 0.09, 2.4, "#3b6fe0", [Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0], [0, 0, a + PI / 2], 8).bola(0.17, "#ffc53d", [Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0]); } const kemudi = r.jadi(); kemudi.position.set(0, 3.6, -0.95); g.add(kemudi);
      const kapal = (w) => { const s = new T.Shape(); s.moveTo(-1, 0.5); s.lineTo(1.25, 0.5); s.quadraticCurveTo(0.9, -0.3, 0.4, -0.35); s.lineTo(-0.7, -0.35); s.closePath(); const l = new T.Shape(); l.moveTo(0, 0); l.quadraticCurveTo(1.2, 0.6, 0, 1.9); l.closePath(); return new Rakit().tambah(new T.ExtrudeGeometry(s, { depth: 0.7, bevelSize: 0.08, bevelThickness: 0.08 }), "#b9783f", [0, 0, -0.35]).tabung(0.05, 0.05, 2.4, "#7a4a2b", [0, 1.5, 0], [], 8).tambah(new T.ExtrudeGeometry(l, { depth: 0.05, bevelEnabled: false }), w, [0.06, 0.7, 0]).jadi(); }, K = [kapal("#ffffff"), kapal("#ffc53d"), kapal("#ff7a45")]; K.forEach((x) => g.add(x));
      return (t) => { kemudi.rotation.z = Math.sin(t * 0.5) * 1.2; K.forEach((x, i) => { const a = t * 0.28 + (i * PI * 2) / 3; x.position.set(Math.cos(a) * 6.3, -0.9 + Math.sin(t * 1.4 + i) * 0.16, Math.sin(a) * 4.9); x.rotation.set(0, -a - PI / 2, Math.sin(t * 1.2 + i) * 0.06); }); }; };
  },
  function pabrik(k) { // Pabrik Pipeline: ban berjalan melewati gerbang
    tanah(k, "#f2b8cd", "#8a6f8f", 8);
    k.kotak(4.4, 2.1, 2, "#fff0f5", [-0.4, 1.05, -2.1], [], 0.08); for (let i = 0; i < 3; i++) { const s = new T.Shape(); s.moveTo(0, 0); s.lineTo(1.45, 0); s.lineTo(0, 0.95); k.tambah(new T.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false }), "#e0578f", [-2.6 + i * 1.47, 2.1, -3.1]); } k.tabung(0.32, 0.42, 3, "#b9477a", [2.7, 1.5, -2.2]).tabung(0.36, 0.36, 0.3, "#ffffff", [2.7, 2.6, -2.2]);
    k.kotak(8.2, 0.36, 1.1, "#3a3350", [0, 0.72, 0.2], [], 0.16); for (let x = -3.6; x <= 3.7; x += 1.2) k.tabung(0.09, 0.09, 0.6, "#3a3350", [x, 0.3, 0.2], [], 8);
    for (const x of [-1.9, 0.5, 2.9]) k.kotak(0.24, 1.9, 0.24, "#e0578f", [x, 1.3, -0.5]).kotak(0.24, 1.9, 0.24, "#e0578f", [x, 1.3, 0.95]).kotak(0.36, 0.36, 1.7, "#e0578f", [x, 2.3, 0.2]).bola(0.17, "#4ade80", [x, 2.62, 0.2], 1, true);
    return (g) => { const P = ["#ffc53d", "#38a9e0", "#ffffff", "#1fae7a"].map((w) => new Rakit().kotak(0.72, 0.62, 0.7, w).kotak(0.74, 0.1, 0.72, "#3a3350", [0, 0.05, 0], [], 0.02).jadi()), A = [0, 1, 2].map((i) => new Rakit().bola(0.4 + i * 0.12, "#ffffff").jadi()); g.add(...P, ...A); return (t) => { P.forEach((p, i) => { const q = (t * 0.13 + i / 4) % 1; p.position.set(-3.9 + q * 7.8, 1.22, 0.2); p.scale.setScalar(Math.min(1, q * 14, (1 - q) * 14)); }); A.forEach((a, i) => { const q = (t * 0.22 + i / 3) % 1; a.position.set(2.7 + q * 0.9, 3.4 + q * 2.6, -2.2); a.scale.setScalar(Math.sin(q * PI) * 1.05); }); }; };
  },
  function arsitek(k) { // Arsitek Dunia: dunia yang sedang disusun dari balok
    tanah(k, "#7fd8c6", "#4d8f8a", 9);
    k.tabung(1.9, 2.1, 0.3, "#f3ead8", [0, 0.15, -1]); for (const [x, z] of [[-2.6, -2.6], [2.6, -2.6], [-2.6, 0.6], [2.6, 0.6]]) k.tabung(0.09, 0.09, 6, "#ffb020", [x, 3, z], [], 8); for (const y of [1.9, 3.9, 5.9]) { for (const z of [-2.6, 0.6]) k.tabung(0.07, 0.07, 5.2, "#ffb020", [0, y, z], [0, 0, PI / 2], 8); for (const x of [-2.6, 2.6]) k.tabung(0.07, 0.07, 3.2, "#ffb020", [x, y, -1], [PI / 2, 0, 0], 8); }
    pohon(k, -4.3, 0.2, 0.7); pohon(k, 4.3, -0.4, 0.8);
    return (g) => { const isi = []; for (let x = -3; x <= 3; x++) for (let y = -3; y <= 3; y++) for (let z = -3; z <= 3; z++) { const d = Math.hypot(x, y, z); if (d < 3.45 && d > 2.45) isi.push([x, y, z]); } const m = new T.InstancedMesh(new RoundedBoxGeometry(0.54, 0.54, 0.54, 2, 0.07), new T.MeshStandardMaterial({ roughness: 0.6 }), isi.length); m.castShadow = true; const c = new T.Color(); isi.forEach(([x, y, z], i) => m.setColorAt(i, c.set(acak(Math.floor((x + 9) / 2) + Math.floor((y + 9) / 2) * 7 + Math.floor((z + 9) / 2) * 31) > 0.52 ? "#3fbf74" : "#2f8fe0"))); g.add(m); m.position.set(0, 3.5, -1); const o = new T.Object3D(); return (t) => { m.rotation.y = t * 0.25; const l = (t * 0.085 + 0.45) % 1, q = l < 0.32 ? l / 0.32 : l < 0.88 ? 1 : 1 - (l - 0.88) / 0.12; // disusun, diam sebentar, dibongkar lagi
      isi.forEach(([x, y, z], i) => { const u = halus((q * 1.5 - ((y + 3) / 6) * 0.5) / 1), f = 1 + (1 - u) * (0.9 + acak(i) * 1.4); o.position.set(x * 0.55 * f, y * 0.55 * f + (1 - u) * 1.2, z * 0.55 * f); o.rotation.set((1 - u) * acak(i) * 4, (1 - u) * 3, 0); o.scale.setScalar(0.55 + 0.45 * u); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true; }; };
  },
  function dapur(k) { // Dapur Awan: panci besar di atas awan
    for (const [x, y, z, r] of [[0, -0.9, 0, 3.1], [-3, -1, 0.3, 2.1], [3, -1, 0.2, 2.2], [-1.6, -1.1, 1.9, 1.9], [1.8, -1.1, 1.9, 2], [4.7, -1.4, 0, 1.2], [-4.6, -1.4, 0.1, 1.25], [0, -1.2, -2.2, 2.3]]) k.bola(r, "#ffffff", [x, y, z], [1, 0.46, 1]);
    k.tabung(1.75, 1.6, 1.8, "#5b6be8", [0, 1.35, -0.9], [], 36).donat(1.75, 0.13, "#8b97ff", [0, 2.25, -0.9], [PI / 2, 0, 0]).tabung(1.62, 1.62, 0.06, "#ffb84d", [0, 2.14, -0.9], [], 36).kotak(0.6, 0.24, 0.24, "#3f4cc4", [-2, 1.7, -0.9]).kotak(0.6, 0.24, 0.24, "#3f4cc4", [2, 1.7, -0.9]);
    for (const x of [-0.9, 0, 0.9]) k.kerucut(0.26, 0.6, "#ff7a45", [x, 0.42, 0.15], [], 10);
    k.tabung(0.8, 0.72, 0.9, "#ffffff", [3.1, 1.1, -0.9], [], 24); for (let i = 0; i < 6; i++) { const a = (i / 6) * PI * 2; k.bola(0.55, "#ffffff", [3.1 + Math.cos(a) * 0.55, 1.85, -0.9 + Math.sin(a) * 0.55]); } k.bola(0.6, "#ffffff", [3.1, 2.05, -0.9]);
    return (g) => { const U = [0, 1, 2, 3].map((i) => new Rakit().bola(0.42 + (i % 2) * 0.14, "#eef1ff").jadi()), s = new Rakit().tabung(0.09, 0.09, 3, "#b9783f", [0, 1.2, 0], [], 8).jadi(); g.add(...U, s); return (t) => { U.forEach((a, i) => { const q = (t * 0.24 + i / 4) % 1; a.position.set(Math.sin(q * 6 + i) * 0.5, 2.6 + q * 3.2, -0.9); a.scale.setScalar(Math.sin(q * PI)); }); s.position.set(Math.cos(t * 1.5) * 0.7, 2, -0.9 + Math.sin(t * 1.5) * 0.6); s.rotation.set(Math.sin(t * 1.5) * -0.3, 0, Math.cos(t * 1.5) * -0.35); }; };
  },
  function markas(k) { // Markas Keamanan: benteng, perisai, dan radar
    tanah(k, "#8d8fa8", "#4b3b4e", 11);
    k.kotak(5.4, 1.9, 2.2, "#3a3148", [0, 0.95, -1.6], [], 0.1); for (const x of [-2.7, 2.7]) k.tabung(0.85, 1, 3.4, "#4b3f5e", [x, 1.7, -1.5], [], 8).tabung(1.05, 0.95, 0.5, "#5d4f74", [x, 3.5, -1.5], [], 8).bola(0.13, "#ff5a4a", [x, 4, -1.5], 1, true); for (let x = -1.8; x < 2; x += 0.9) k.kotak(0.5, 0.4, 0.6, "#3a3148", [x, 2.08, -0.8]);
    for (const x of [-3.7, 3.7]) k.tabung(0.07, 0.07, 1.4, "#5d4f74", [x, 0.7, 1.2], [], 8).bola(0.2, "#ffb84d", [x, 1.5, 1.2], 1, true); k.kotak(7.2, 0.05, 0.05, "#ff5a4a", [0, 1.05, 1.2], [], 0.02, true);
    return (g) => { const s = new T.Shape(); s.moveTo(0, 1.5); s.quadraticCurveTo(0.8, 1.15, 1.35, 1.1); s.quadraticCurveTo(1.4, -0.7, 0, -1.6); s.quadraticCurveTo(-1.4, -0.7, -1.35, 1.1); s.quadraticCurveTo(-0.8, 1.15, 0, 1.5); const p = new Rakit().tambah(new T.ExtrudeGeometry(s, { depth: 0.3, bevelSize: 0.1, bevelThickness: 0.1, curveSegments: 16 }), "#dc3b32", [0, 0, -0.15]).kotak(0.9, 0.7, 0.2, "#fff3df", [0, -0.2, 0.26], [], 0.1).donat(0.28, 0.08, "#fff3df", [0, 0.16, 0.26], [], PI).bola(0.1, "#3a3148", [0, -0.18, 0.37], [1, 1, 0.4]).jadi(); g.add(p); return (t) => { p.position.set(0, 4.7 + Math.sin(t * 1.5) * 0.15, -1.2); p.rotation.y = Math.sin(t * 0.8) * 0.45; }; };
  },
];

/** Penguin petualang: syal merah dan pedang. */
function penguin() {
  const g = new T.Group(), badan = new T.Group(); g.add(badan);
  badan.add(new Rakit()
    .bola(0.62, "#1f2a44", [0, 0.86, 0], [1, 1.12, 0.94]).bola(0.5, "#ffffff", [0, 0.76, 0.2], [0.98, 1.1, 0.86]).bola(0.53, "#1f2a44", [0, 1.62, 0], [1.04, 0.95, 1])
    .bola(0.24, "#ffffff", [-0.19, 1.62, 0.33], [1, 1.12, 0.75]).bola(0.24, "#ffffff", [0.19, 1.62, 0.33], [1, 1.12, 0.75]).bola(0.075, "#1f2a44", [-0.16, 1.66, 0.52]).bola(0.075, "#1f2a44", [0.16, 1.66, 0.52])
    .tambah(new T.ConeGeometry(0.15, 0.32, 14), "#ffb020", [0, 1.5, 0.62], [PI / 2, 0, 0], [1.25, 1, 0.75]).donat(0.46, 0.13, "#e4392e", [0, 1.2, 0.02], [PI / 2, 0, 0]).kotak(0.24, 0.62, 0.1, "#e4392e", [0.34, 0.94, 0.42], [0.2, 0, -0.25], 0.05)
    .bola(0.42, "#b9783f", [0, 0.98, -0.52], [0.9, 1, 0.6]).kotak(0.5, 0.12, 0.3, "#8a5a3b", [0, 1.26, -0.55], [], 0.05).jadi());
  const sayap = [-1, 1].map((s) => { const w = new T.Group(); w.position.set(s * 0.56, 1.12, 0); w.add(new Rakit().bola(0.34, "#1f2a44", [s * 0.06, -0.3, 0], [0.42, 1.15, 0.8]).jadi()); badan.add(w); return w; });
  const pedang = new Rakit().kotak(0.13, 1.15, 0.05, "#e8f3ff", [0, 0.78, 0], [], 0.03).kotak(0.46, 0.11, 0.14, "#ffc53d", [0, 0.18, 0], [], 0.04).tabung(0.05, 0.05, 0.28, "#8a5a3b", [0, 0, 0], [], 8).jadi(); pedang.position.set(0.14, -0.62, 0.16); sayap[1].add(pedang);
  const kaki = [-1, 1].map((s) => { const k = new Rakit().bola(0.24, "#ffb020", [0, 0.07, 0.1], [0.95, 0.4, 1.35]).jadi(); k.position.x = s * 0.26; g.add(k); return k; });
  return { g, tik(t, jalan, sapa) { const l = Math.sin(t * 11) * jalan; badan.rotation.z = l * 0.13; badan.position.y = Math.abs(l) * 0.06 + Math.sin(t * 2) * 0.015; kaki[0].position.set(-0.26, Math.max(0, l) * 0.2, l * 0.22); kaki[1].position.set(0.26, Math.max(0, -l) * 0.2, -l * 0.22); sayap[0].rotation.z = -0.22 - jalan * 0.35 - sapa * (2.1 + Math.sin(t * 9) * 0.35); sayap[1].rotation.z = 0.3 + jalan * 0.3 + sapa * 0.1; sayap[1].rotation.x = -0.25; } };
}

/** Buka dunia di canvas. Mengembalikan { s(n), lepas, potret(i) }. */
export function bukaDunia(kanvas, aksen, { tenang = false } = {}) {
  const r = new T.WebGLRenderer({ canvas: kanvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  const ponsel = matchMedia("(pointer: coarse)").matches; let mutu = Math.min(devicePixelRatio, ponsel ? 1.75 : 2);
  r.toneMapping = T.NeutralToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.setClearColor(0, 0);
  const d = new T.Scene(), c = new T.PerspectiveCamera(30, 1, 0.5, 220); d.fog = new T.Fog("#e6f3ff", 34, 105);
  const pm = new T.PMREMGenerator(r); d.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; d.environmentIntensity = 0.55; pm.dispose();
  const m = new T.DirectionalLight("#fff6e6", 2.5); m.castShadow = true; m.shadow.mapSize.setScalar(ponsel ? 1024 : 2048); Object.assign(m.shadow.camera, { left: -13, right: 13, top: 13, bottom: -13, near: 1, far: 60 }); m.shadow.radius = 5; m.shadow.normalBias = 0.04; d.add(m, m.target, new T.HemisphereLight("#ffffff", "#9fc4e8", 0.7));
  const N = PULAU.length, letak = Array.from({ length: N }, (_, i) => new T.Vector3(Math.sin(i * 1.15) * 7.5, Math.sin(i * 0.9 + 0.6) * 1.8, -i * 19));
  const pulau = [], siap = (i) => { if (i < 0 || i >= N || pulau[i]) return; const g = new T.Group(), k = new Rakit(), hidup = PULAU[i](k); g.add(k.jadi()); const gerak = hidup?.(g); g.position.copy(letak[i]); d.add(g); pulau[i] = { g, gerak }; };
  // jalan penguin: berdiri di depan tiap pulau, melompati batu di antaranya
  const pijak = letak.map((p) => p.clone().add(new T.Vector3(-1.1, 0.02, 2.9))), jalur = new T.CatmullRomCurve3([...pijak], false, "catmullrom", 0.4), B = 7;
  { const k = new Rakit(); for (let i = 0; i < N - 1; i++) for (let j = 0; j < B; j++) { const a = letak[i], b = letak[i + 1], q = (j + 1) / (B + 1), arah = b.clone().sub(a), p = a.clone().addScaledVector(arah, 0.33 + q * 0.36); p.x += Math.sin(q * PI) * 1.2; k.tabung(0.8, 0.45, 0.42, j % 2 ? "#ffffff" : "#e9eef7", [p.x, p.y - 0.35 - Math.sin(q * PI) * 0.5, p.z], [0, acak(i * 9 + j) * 3, 0], 9); } d.add(k.jadi()); }
  const awan = Array.from({ length: 26 }, (_, i) => { const k = new Rakit(); for (let j = 0; j < 4; j++) k.bola(1.1 + acak(i * 7 + j) * 1.2, "#ffffff", [(j - 1.5) * 1.5, acak(i + j * 3) * 0.6, acak(i * 3 + j) * 1.2], [1, 0.62, 1]); const g = k.jadi(); g.children[0].castShadow = false; g.position.set((i % 2 ? 1 : -1) * (17 + acak(i) * 16), -8 + acak(i + 50) * 15, -i * 8.5 + 6); d.add(g); return g; });
  const tokoh = penguin(); tokoh.g.scale.setScalar(1.15); d.add(tokoh.g);
  let s = 0, tuju = 0, w = 0, h = 0, id = 0, lalu = 0, lama = 0, lambat = 0, hadap = 0.35, mati = false, tengah = false; const arah = { x: 0, y: 0 }, warna = new T.Color(), w2 = new T.Color(), titik = new T.Vector3(), depan = new T.Vector3();
  const ukur = () => { w = kanvas.clientWidth; h = kanvas.clientHeight; r.setPixelRatio(mutu); r.setSize(w, h, false); };
  const gambar = (t, dt) => {
    s += (tuju - s) * (tenang ? 1 : Math.min(1, dt * 6)); const i = Math.min(N - 1, Math.max(0, Math.floor(s))), f = Math.min(1, Math.max(0, s - i)), u = halus((f - 0.24) / 0.52), q = Math.min(N - 1, i + u);
    for (let k = i - 1; k <= i + 2; k++) if (k === i || k === i + 1) siap(k); // pulau yang sudah dilewati tenggelam, supaya tidak menghalangi kamera
    pulau.forEach((p, k) => { const lewat = halus((q - k - 0.3) / 0.6), ada = lewat < 1 && k <= i + 3; p.g.visible = ada; p.g.position.y = letak[k].y - lewat * lewat * 22; if (ada && !tenang) p.gerak?.(t); });
    awan.forEach((a, k) => { a.position.x += Math.sin(t * 0.2 + k) * 0.002; });
    // penguin
    const langkah = u > 0.001 && u < 0.999; jalur.getPoint(q / (N - 1), titik); jalur.getTangent(q / (N - 1), depan); const loncat = langkah ? Math.abs(Math.sin(u * PI * 9)) * 0.75 * Math.sin(Math.min(1, u * 6, (1 - u) * 6) * PI / 2) : 0; tokoh.g.position.set(titik.x, titik.y + loncat, titik.z); const maju = tuju >= s ? 1 : -1, th = langkah ? Math.atan2(depan.x * maju, depan.z * maju) : 0.35; hadap += Math.atan2(Math.sin(th - hadap), Math.cos(th - hadap)) * Math.min(1, dt * 8 || 1); tokoh.g.rotation.y = hadap; tokoh.tik(t, langkah ? 1 : 0, !langkah && (tenang || t % 5 < 1.8) ? 1 : 0);
    // warna langit mengikuti area
    warna.set(aksen[Math.round(q)]); w2.set("#eef6ff").lerp(warna, 0.13); d.fog.color.lerp(w2, tenang ? 1 : Math.min(1, dt * 3)); kanvas.parentElement.style.setProperty("--langit", `#${d.fog.color.getHexString()}`);
    // kamera
    const a = letak[Math.floor(q)], b = letak[Math.min(N - 1, Math.floor(q) + 1)], p = titik.copy(a).lerp(b, q - Math.floor(q)), potret = w / h < 0.9, jarak = potret ? 34 : 21.5; const ay = 0.3 + 0.03 * Math.sin(q * 2), ax = 0.32 - 0.24 * Math.sin(q * 1.15) + arah.x * 0.1;
    c.position.set(p.x + Math.sin(ax) * jarak, p.y + 1.6 + Math.sin(ay) * jarak - arah.y * 0.8, p.z + Math.cos(ax) * jarak * Math.cos(ay)); c.aspect = w / h; c.lookAt(p.x, p.y + (potret ? 1.9 : 2.5), p.z); if (tengah) c.clearViewOffset(); else if (potret) c.setViewOffset(w, h, 0, h * 0.21, w, h); else c.setViewOffset(w, h, -w * 0.19, 0, w, h); c.updateProjectionMatrix();
    m.position.set(p.x + 7, p.y + 15, p.z + 9); m.target.position.set(p.x, p.y, p.z); r.render(d, c);
  };
  const putar = (ms) => { if (mati) return; id = requestAnimationFrame(putar); const dt = Math.min(0.05, (ms - lalu) / 1000 || 0.016); if (ms - lalu > 26 && lalu) { if (++lambat > 40 && mutu > 0.8) { mutu *= 0.82; lambat = 0; ukur(); } } else lambat = Math.max(0, lambat - 0.5); lalu = ms; if (document.hidden || kanvas.dataset.jauh) return; lama += dt; gambar(lama, dt); };
  const lihat = (e) => { if (e.pointerType !== "touch") { arah.x = e.clientX / innerWidth - 0.5; arah.y = e.clientY / innerHeight - 0.5; } };
  const ro = new ResizeObserver(() => { ukur(); if (tenang) gambar(1.2, 1); }); ro.observe(kanvas); addEventListener("pointermove", lihat, { passive: true });
  siap(0); siap(1); ukur(); gambar(1.2, 1); if (!tenang) id = requestAnimationFrame(putar);
  // sisa pulau dibuat satu per satu saat senggang
  let k = 2; const senggang = () => { if (mati || k >= N) return; siap(k++); setTimeout(senggang, 140); }; setTimeout(senggang, 900);
  return { s(n) { tuju = n; if (tenang) gambar(1.2, 1); }, potret(n) { tengah = true; for (let i = 0; i < N; i++) siap(i); s = tuju = n; gambar(1.2 + n, 1); }, info: () => ({ s, calls: r.info.render.calls, segitiga: r.info.render.triangles, mutu }), lepas() { mati = true; cancelAnimationFrame(id); ro.disconnect(); removeEventListener("pointermove", lihat); r.dispose(); } };
}
