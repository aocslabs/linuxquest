import { AREAS, type NodeStatus } from "./areas.ts";

// Misi untuk Area 1 sesuai bab TLCL.
const MISSIONS_AREA_1 = [
  ["Gerbang Pertama", "apa-itu-shell"],
  ["Belajar Jalan", "navigasi"],
  ["Jelajah Ruangan", "jelajah-sistem"],
  ["Buka Peti", "kelola-berkas"],
  ["Kenali Senjata", "bekerja-perintah"],
  ["Aliran Sungai", "pengalihan"],
  ["Mata Elang", "ekspansi-shell"],
  ["Jurus Kilat", "trik-keyboard"],
  ["Bikin Kunci", "izin"],
  ["Bunuh Monster", "proses"],
  ["Ramuan Rahasia", "lingkungan"],
  ["Pena Petualang", "editor-vim"],
  ["Ukir Nama", "prompt-kustom"],
  ["Pasar Barang", "paket"],
  ["Peta Harta", "media-penyimpanan"],
  ["Radar Kapal", "radar-kapal"],
  ["Alamat Dermaga", "alamat-dermaga"],
  ["Peta Lalu Lintas", "peta-lalu-lintas"],
  ["Jaring Penangkap", "jaring-penangkap"],
  ["Terowongan Rahasia", "terowongan-rahasia"],
  ["Kapal Kargo", "kapal-kargo"],
  ["Teropong Bajak Laut", "teropong-bajak-laut"],
  ["Benteng Pertahanan", "benteng-pertahanan"],
  ["Buku Sandi", "buku-sandi"],
  ["Pipa Komunikasi", "pipa-komunikasi"],
  ["Anjing Pelacak", "mencari-berkas"],
  ["Peti Ajaib", "arsip-cadangan"],
  ["Mantra Pola", "ekspresi-reguler"],
  ["Alkimia Teks", "pemrosesan-teks"],
  ["Jilid Naskah", "format-keluaran"],
  ["Meterai Kerajaan", "pencetakan"],
  ["Tempa Pedang", "kompilasi-program"],
  ["Robot Sederhana", "skrip-pertama"],
  ["Cetak Biru Proyek", "mulai-proyek"],
  ["Arsitek Rencana", "desain-top-down"],
  ["Persimpangan Jalan", "percabangan-if"],
  ["Dengar Bisikan", "baca-masukan"],
  ["Roda Waktu", "perulangan-while"],
  ["Detektif Bug", "debug-skrip"],
  ["Gerbang Banyak Pintu", "percabangan-case"],
  ["Kantong Ajaib", "parameter-posisional"],
  ["Barisan Prajurit", "perulangan-for"],
  ["Rune Angka", "string-bilangan"],
  ["Rak Gudang", "array-bash"],
  ["Jurus Rahasia", "hal-unik"],
];

// Helper untuk menghasilkan array misi secara dinamis (sementara) sampai konten asli dibuat
const generateMissions = (prefix: string, count: number) => {
  return Array.from({ length: count }).map((_, i) => [`Bab ${i + 1}`, `${prefix}-${i + 1}`]);
};

export const MISSIONS: Record<number, string[][]> = {
  1: MISSIONS_AREA_1,
  // Area 2 = Kuil Kecepatan, dari buku Efficient Linux at the Command Line, 11 bab persis
  // (2 lampiran di luar cakupan "Bab N").
  2: [
    ["Jalur Pintas", "gabung-perintah"],
    ["Kenalan Shell", "kenalan-shell"],
    ["Jejak Langkah", "riwayat-perintah"],
    ["Arus Deras", "direktori-kilat"],
    ["Ukir Teks", "teks-cepat"],
    ["Warisan Leluhur", "proses-lingkungan"],
    ["Rantai Bersyarat", "daftar-teknik"],
    ["Uji Kilat", "uji-cepat"],
    ["Skrip Praktis", "skrip-nyata"],
    ["Portal Web", "web-cli"],
    ["Hasil Instan", "hasil-cepat"],
  ],
  // Area 3 = Kastil Server, dari buku NGINX Cookbook (18 bab persis).
  3: [
    ["Gerbang Kastil", "dasar-nginx"],
    ["Penjaga Pintu", "load-balancing"],
    ["Ruang Tunggu", "manajemen-trafik"],
    ["Aula Utama", "caching-skala-besar"],
    ["Menara Pengawas", "otomasi-nginx"],
    ["Ruang Bawah Tanah", "autentikasi-nginx"],
    ["Lorong Rahasia", "kontrol-keamanan"],
    ["Dapur Istana", "http2"],
    ["Gudang Senjata", "streaming-media"],
    ["Perpustakaan Kuno", "deploy-cloud"],
    ["Ruang Rapat", "nginx-kontainer"],
    ["Balkon Raja", "high-availability"],
    ["Taman Belakang", "monitoring-lanjutan"],
    ["Ruang Harta", "debug-nginx"],
    ["Kamar Tamu", "tuning-performa"],
    ["Ruang Sihir", "nginx-instance-manager"],
    ["Jembatan Gantung", "nginx-controller"],
    ["Pintu Keluar", "tips-ops-nginx"],
  ],
  // Area 4 = Perpustakaan Git, dari buku Learning Git (Skoulikari), 12 bab persis
  // (kata pengantar buku: "baca Bab 1 s.d. Bab 12 secara berurutan").
  4: [
    ["Buku Catatan Pertama", "git-dasar"],
    ["Rak Pribadi", "repo-lokal"],
    ["Jepretan Waktu", "commit"],
    ["Jalur Cerita", "cabang"],
    ["Rajut Kisah", "penggabungan"],
    ["Perpustakaan Awan", "hosting-autentikasi"],
    ["Kirim ke Awan", "buat-remote"],
    ["Salin dan Tarik", "klon-ambil"],
    ["Rajut Tiga Alur", "merge-tiga-arah"],
    ["Benang Kusut", "konflik-merge"],
    ["Susun Ulang Bab", "rebase"],
    ["Surat Permintaan", "pull-request"],
  ],
  5: [
    ["Bengkel Ular Sanca", "python-dasar"],
    ["Rak Berkas Otomatis", "otomasi-berkas"],
    ["Papan Perintah", "baris-perintah"],
    ["Kotak Perkakas Linux", "utilitas-linux"],
    ["Gudang Suku Cadang", "manajemen-paket"],
    ["Jalur Rakitan", "ci-cd-python"],
    ["Menara Pengawas", "monitoring-logging"],
    ["Meja Uji Coba", "pytest-devops"],
    ["Balon Udara Awan", "komputasi-awan"],
    ["Cetak Biru Otomatis", "iac-python"],
    ["Peti Kontainer", "kontainer-docker"],
    ["Menara Komando Armada", "orkestrasi-k8s"],
    ["Mesin Tanpa Rumah", "tanpa-server"],
    ["Laboratorium Ramalan", "mlops"],
    ["Kilang Data", "rekayasa-data"],
    ["Ruang Cerita Veteran", "kisah-devops"],
  ],
  // Area 6 = Pelabuhan Container, dari buku Docker: Up & Running (3rd ed), 14 bab persis.
  6: [
    ["Peluit Pelabuhan", "mengapa-container"],
    ["Peta Pelabuhan", "lanskap-docker"],
    ["Bangun Dermaga", "instal-docker"],
    ["Cetakan Peti", "gambar-docker"],
    ["Peti Kemas", "jalankan-kontainer"],
    ["Ruang Mesin", "jelajah-docker"],
    ["Bengkel Reparasi", "debug-kontainer"],
    ["Armada Terpadu", "docker-compose"],
    ["Jalur Pelayaran Utama", "produksi-kontainer"],
    ["Pelabuhan Raksasa", "skala-besar"],
    ["Peta Harta Tersembunyi", "topik-lanjutan-docker"],
    ["Cakrawala Baru", "lanskap-berkembang"],
    ["Cetak Biru Pelabuhan", "desain-platform"],
    ["Pelayaran Terakhir", "kesimpulan-docker"],
  ],
  7: [
    ["Laksamana Laut", "pendahuluan-k8s"],
    ["Galangan Kapal", "container-dasar"],
    ["Bangun Armada", "deploy-kluster"],
    ["Bahasa Isyarat Laut", "kubectl-umum"],
    ["Kapal Tunggal", "pod"],
    ["Bendera Sinyal", "label-anotasi"],
    ["Mercusuar", "penemuan-layanan"],
    ["Pelabuhan Masuk", "ingress"],
    ["Formasi Kapal Kembar", "replicaset"],
    ["Rotasi Awak", "deployment-k8s"],
    ["Kapal Patroli Tiap Pulau", "daemonset"],
    ["Misi Sekali Jalan", "jobs-k8s"],
    ["Peti Perbekalan", "configmap-secret"],
    ["Buku Pangkat", "rbac"],
    ["Jaring Komunikasi Armada", "service-mesh"],
    ["Gudang Kapal", "penyimpanan-k8s"],
    ["Bengkel Modifikasi", "ekstensi-k8s"],
    ["Menara Komando Jarak Jauh", "client-library"],
    ["Baju Zirah Kapal", "keamanan-aplikasi-k8s"],
    ["Hukum Laut", "kebijakan-tata-kelola"],
    ["Armada Lintas Samudra", "multikluster"],
    ["Peta Harta Karun", "organisasi-aplikasi"],
  ],
  8: [
    ["Gerbang Pabrik", "dasar-actions"],
    ["Roda Gigi Utama", "cara-kerja-tindakan"],
    ["Kotak Perkakas", "apa-itu-tindakan"],
    ["Jalur Perakitan 1", "alur-kerja-pertama"],
    ["Pekerja Shift", "runner"],
    ["Ruang Kontrol", "lingkungan-alur-kerja"],
    ["Ban Berjalan Data", "data-alur-kerja"],
    ["Tuas Kendali", "eksekusi-alur-kerja"],
    ["Pos Satpam", "keamanan-tindakan"],
    ["Menara Pengawas Pabrik", "monitoring-debug-actions"],
    ["Bengkel Mesin Custom", "tindakan-khusus"],
    ["Jalur Perakitan Lanjutan", "alur-kerja-lanjutan"],
    ["Teknik Rahasia Pabrik", "teknik-lanjutan-actions"],
    ["Peta Jalan Pindahan", "migrasi-actions"],
  ],
  // Area 9 = Arsitek Dunia, dari buku Terraform: Up and Running (3rd ed), 10 bab persis.
  9: [
    ["Kenapa Membangun Dunia", "kenapa-terraform"],
    ["Cetak Biru Pertama", "mulai-terraform"],
    ["Buku Besar Dunia", "state-terraform"],
    ["Cetakan Kota", "modul-terraform"],
    ["Mantra Berulang", "loop-kondisi-terraform"],
    ["Peti Rahasia", "rahasia-terraform"],
    ["Dunia Paralel", "multi-provider-terraform"],
    ["Standar Kerajaan", "kode-produksi-terraform"],
    ["Uji Coba Dunia", "test-terraform"],
    ["Dewan Arsitek", "tim-terraform"],
  ],
  // Area 10 = Dapur Awan, dari buku AWS Cookbook (Culkin/Zazon/Ferguson), 9 bab persis.
  10: [
    ["Resep Gembok", "resep-keamanan-aws"],
    ["Resep Jembatan", "resep-jaringan-aws"],
    ["Resep Gudang", "resep-penyimpanan-aws"],
    ["Resep Arsip Hidup", "resep-basis-data-aws"],
    ["Resep Tanpa Dapur", "resep-serverless-aws"],
    ["Resep Peti Kemas", "resep-kontainer-aws"],
    ["Resep Emas Baru", "resep-big-data-aws"],
    ["Resep Otak Buatan", "resep-ai-ml-aws"],
    ["Resep Buku Kas", "resep-manajemen-akun-aws"],
  ],
  // Area 11 = Markas Keamanan, dari buku Hands-On Security in DevOps (Tony Hsu), 20 bab persis.
  11: [
    ["Panggilan Bertugas", "pendorong-devsecops"],
    ["Papan Skor Jaga", "metrik-keamanan"],
    ["Struktur Markas", "program-jaminan-keamanan"],
    ["Aturan Perbatasan", "syarat-keamanan-kepatuhan"],
    ["Kisah Garnisun", "studi-kasus-jaminan-keamanan"],
    ["Cetak Biru Benteng", "arsitektur-keamanan"],
    ["Latihan Serangan Tiruan", "pemodelan-ancaman"],
    ["Kode Etik Prajurit", "praktik-pemrograman-aman"],
    ["Kisah Menara Awal", "studi-kasus-privasi-awal"],
    ["Rencana Uji Tanding", "rencana-pengujian-keamanan"],
    ["Mata-Mata Putih", "tips-pengujian-whitebox"],
    ["Gudang Senjata Uji", "perangkat-pengujian-keamanan"],
    ["Jalur Perakitan Aman", "otomasi-keamanan-ci"],
    ["Regu Tanggap Darurat", "tanggapan-insiden"],
    ["Menara Pengintai", "pemantauan-keamanan"],
    ["Inspeksi Sebelum Berlayar", "penilaian-rilis-baru"],
    ["Mata-Mata Musuh", "inspeksi-intelijen-ancaman"],
    ["Penipu di Pasar", "penipuan-bisnis"],
    ["Sidang Kepatuhan", "studi-kasus-gdpr"],
    ["Wejangan Sang Jenderal", "tantangan-devsecops"],
  ],
};

export type TreeNodeData = {
  id: string;
  areaId: number;
  type: "mission" | "boss";
  label: string; // "1.1" or "1.BOSS"
  title: string;
  slug: string; // mission route slug (= node id)
  x: number;
  y: number;
};

export const COL = 340;
export const ROW = 150;
// Bungkus tiap area jadi grid (bukan satu baris panjang) supaya seluruh tree muat di layar
// tanpa perlu geser horizontal — fitView di dashboard menyesuaikan zoom ke ukuran grid ini.
export const WRAP = 8;

export const missionCountByArea = (areaId: number): number => MISSIONS[areaId].length;

const gridPos = (i: number) => ({ x: (i % WRAP) * COL, y: Math.floor(i / WRAP) * ROW });

export const NODES: TreeNodeData[] = AREAS.flatMap((area) => {
  const missions = MISSIONS[area.id].map<TreeNodeData>(([title, slug], m) => ({
    id: slug,
    areaId: area.id,
    type: "mission",
    label: `${area.id}.${m + 1}`,
    title,
    slug,
    ...gridPos(m),
  }));
  const boss: TreeNodeData = {
    id: `${area.slug}-boss`,
    areaId: area.id,
    type: "boss",
    label: `${area.id}.BOSS`,
    title: `Boss: ${area.name}`,
    slug: `${area.slug}-boss`,
    ...gridPos(missions.length),
  };
  return [...missions, boss];
});

export type TreeEdge = {
  id: string;
  source: string;
  target: string;
  kind: "cable" | "bridge";
  sourceHandle?: string;
  targetHandle?: string;
};

// Edges hanya menghubungkan antar node di area yang sama. Sesama baris pakai handle
// kiri/kanan (horizontal); pindah baris (ujung grid) pakai handle atas/bawah (vertikal).
export const EDGES: TreeEdge[] = [];
AREAS.forEach((area) => {
  const areaNodes = NODES.filter((n) => n.areaId === area.id);
  areaNodes.slice(1).forEach((n, i) => {
    const prev = areaNodes[i];
    const sameRow = prev.y === n.y;
    EDGES.push({
      id: `${prev.id}->${n.id}`,
      source: prev.id,
      target: n.id,
      kind: "cable",
      sourceHandle: sameRow ? "r" : undefined,
      targetHandle: sameRow ? "l" : undefined,
    });
  });
});

export function deriveStatuses(
  progressById: Record<
    string,
    { status: NodeStatus; quiz_score: number; locked_forever?: boolean }
  >,
): Record<string, { status: NodeStatus; score: number; permanent: boolean }> {
  const out: Record<string, { status: NodeStatus; score: number; permanent: boolean }> = {};
  
  // Karena struktur sekarang adalah per-area, kita tetap perlu tahu status Boss area sebelumnya untuk unlock Area N.
  // Untuk itu kita bisa hitung progres linier.
  NODES.forEach((node, i) => {
    const saved = progressById[node.id];
    if (saved?.locked_forever) {
      out[node.id] = { status: "locked", score: saved.quiz_score, permanent: true };
      return;
    }
    if (saved && (saved.status === "completed" || saved.status === "in_progress")) {
      out[node.id] = { status: saved.status, score: saved.quiz_score, permanent: false };
      return;
    }
    
    // Logika unlock: 
    // Jika ini node pertama dari Area 1, selalu unlock.
    // Jika ini node pertama dari Area N > 1, unlock jika Boss Area N-1 completed.
    // Jika ini node > 1 dalam suatu Area, unlock jika node sebelumnya (di area yang sama) completed.
    let isUnlocked = false;
    const areaNodes = NODES.filter(n => n.areaId === node.areaId);
    const nodeIndexInArea = areaNodes.findIndex(n => n.id === node.id);
    
    if (node.areaId === 1 && nodeIndexInArea === 0) {
      isUnlocked = true;
    } else if (nodeIndexInArea === 0) {
      const prevBossId = `${AREAS[node.areaId - 2].slug}-boss`;
      isUnlocked = out[prevBossId]?.status === "completed";
    } else {
      const prevNodeInArea = areaNodes[nodeIndexInArea - 1];
      isUnlocked = out[prevNodeInArea.id]?.status === "completed";
    }

    out[node.id] = {
      status: isUnlocked ? "unlocked" : "locked",
      score: saved?.quiz_score ?? 0,
      permanent: false,
    };
  });
  
  return out;
}
