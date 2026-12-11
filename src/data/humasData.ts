export interface MeetingItem {
  id: number;
  ke: string;
  tanggal: string;
  hariTanggal: string;
  agendas: string[];
}

export interface HumasTask {
  id: string;
  tanggal: string;
  target: string;
}

export interface AbsentMember {
  id: string;
  nama: string;
  divisi: string;
  peran: "Penanggung Jawab" | "Koordinator" | "Anggota";
  status: "Izin terlambat" | "Berhalangan hadir";
  alasan: string;
}

export const IMPORTANT_LINKS = [
  {
    label: "Time Schedule (TS)",
    description: "Google Sheets jadwal & deadline seluruh divisi",
    url: "https://docs.google.com/spreadsheets/d/1_FuY3UalChbbr2hahI0Vk-82vuUeCqX4FvP-Uks5D2s/edit?usp=sharing",
  },
  {
    label: "Peraturan Rapat",
    description: "Google Docs tata tertib & mekanisme rapat",
    url: "https://docs.google.com/document/d/1dnuZHRMgTOxZLRKEuiOZqOrfUoxOZv_LBgea77G_NSs/edit?usp=sharing",
  },
  {
    label: "Notulensi Rapat",
    description: "Acuan nama lengkap & divisi panitia",
    url: "https://docs.google.com/document/d/1Ge-uyVtdhAT0RIyZqc99E3KgjsZuA8I1p9RJHqN4kFg/edit?usp=sharing",
  },
  {
    label: "Google Meet Rapat",
    description: "Link ruang rapat online rutin",
    url: "https://meet.google.com/dtx-yabg-dhu",
  },
];

export const MEETING_RULES = [
  { label: "RKK (Rapat Koordinasi Koordinator)", detail: "Dilaksanakan secara online." },
  { label: "RKU (Rapat Koordinasi Umum)", detail: "Menyesuaikan jadwal yang ditentukan di TS." },
  { label: "Frekuensi Rapat", detail: "2 kali pertemuan dalam satu minggu." },
  { label: "Waktu Rutin", detail: "Hari Kamis setelah Magrib, sekitar pukul 18.30 WIB." },
];

export const TS_COLOR_CODES = [
  { color: "#EAB308", name: "Blok Kuning", meaning: "Jadwal Rapat Koordinasi Koordinator (RKK) online" },
  { color: "#171717", name: "Blok Hitam", meaning: "Hari cuti atau tidak ada kegiatan" },
  { color: "#DC2626", name: "Blok Merah", meaning: "Hari Minggu" },
  { color: "#2563EB", name: "Blok Berwarna Lainnya", meaning: "Target pengerjaan & deadline masing-masing divisi" },
];

export const MEETINGS: MeetingItem[] = [
  {
    id: 1,
    ke: "Pertama (1)",
    tanggal: "8 Des 2026",
    hariTanggal: "Selasa, 8 Desember 2026",
    agendas: [
      "Time Schedule & Peraturan Rapat",
      "Mekanisme & Tata Tertib Rapat",
      "Pembagian Tugas Divisi",
    ],
  },
  {
    id: 2,
    ke: "Kedua (2)",
    tanggal: "10 Des 2026",
    hariTanggal: "Kamis, 10 Desember 2026",
    agendas: [
      "Pembahasan Awal Divisi: Bendahara (kontribusi awal)",
      "Sie Acara (tema, nama, tempat, jumlah peserta, draf konsep awal)",
    ],
  },
  {
    id: 3,
    ke: "Ketiga (3)",
    tanggal: "14 Des 2026",
    hariTanggal: "Senin, 14 Desember 2026",
    agendas: [
      "Sekretaris (peminjaman tempat & administrasi) & Bendahara (kontribusi fix)",
      "Sie Acara (draf acara, pemateri awal, teknis acara & lapangan fix)",
      "Sie USDAN (jualan & open paid promote) & Sie Humas (menyampaikan surat)",
    ],
  },
  {
    id: 4,
    ke: "Keempat (4)",
    tanggal: "17 Des 2026",
    hariTanggal: "Kamis, 17 Desember 2026",
    agendas: [
      "Sekretaris (proposal awal) & Bendahara (anggaran awal)",
      "Sie Acara (teknis fix), Sie PDD (Coming Soon), Sie Perkab (perlengkapan awal)",
      "Sie Humas (menyampaikan surat) & Sie USDAN (jualan & open promote)",
    ],
  },
  {
    id: 5,
    ke: "Kelima (5)",
    tanggal: "21 Des 2026",
    hariTanggal: "Senin, 21 Desember 2026",
    agendas: [
      "Sekretaris (proposal & surat-menyurat final) & Sie Acara (penetapan pemateri final)",
      "Sie PDD (desain final) & Sie USDAN (jualan & open promote)",
      "Sie Humas (menyampaikan surat & publikasi)",
    ],
  },
  {
    id: 6,
    ke: "Keenam (6)",
    tanggal: "23 Des 2026",
    hariTanggal: "Rabu, 23 Desember 2026",
    agendas: [
      "Sie Acara (pembukaan pendaftaran peserta) & Sie Konsumsi (konsep awal & perkiraan jumlah pesanan)",
      "Sie USDAN (jualan, open promote, sponsorship)",
      "Sie Humas (menyampaikan surat & publikasi)",
    ],
  },
  {
    id: 7,
    ke: "Ketujuh (7)",
    tanggal: "28 Des 2026",
    hariTanggal: "Senin, 28 Desember 2026",
    agendas: [
      "Sie Perkab (perlengkapan fix)",
      "Sie USDAN (jualan, open promote, sponsorship)",
    ],
  },
  {
    id: 8,
    ke: "Kedelapan (8)",
    tanggal: "30 Des 2026",
    hariTanggal: "Rabu, 30 Desember 2026",
    agendas: [
      "Bendahara (anggaran fix), Sie PDD (pencetakan banner & desain), Sie Konsumsi (konsumsi final)",
      "Sie Humas (penyampaian surat & konfirmasi perizinan), Sie USDAN (pemantapan sponsor, promosi, penjualan)",
      "Pengecekan kesiapan akhir seluruh divisi",
    ],
  },
];

export interface RkkMeetingItem {
  id: number;
  ke: string;
  tanggal: string;
  hariTanggal: string;
  agendas: string[];
}

export const RKK_MEETINGS: RkkMeetingItem[] = [
  {
    id: 1,
    ke: "1",
    tanggal: "9 Des 2026",
    hariTanggal: "Rabu, 9 Desember 2026",
    agendas: ["Evaluasi kesiapan awal seluruh divisi", "Penyampaian kendala dan tindak lanjut sebelum RKU 2"],
  },
  {
    id: 2,
    ke: "2",
    tanggal: "13 Des 2026",
    hariTanggal: "Minggu, 13 Desember 2026",
    agendas: ["Evaluasi hasil RKU 2 dan progres divisi", "Pemantapan target Sekretaris, Bendahara, dan Sie Acara menuju RKU 3"],
  },
  {
    id: 3,
    ke: "3",
    tanggal: "16 Des 2026",
    hariTanggal: "Rabu, 16 Desember 2026",
    agendas: ["Update proposal, administrasi, anggaran, dan teknis acara", "Evaluasi progres PDD, Perkab, Humas, dan USDAN"],
  },
  {
    id: 4,
    ke: "4",
    tanggal: "20 Des 2026",
    hariTanggal: "Minggu, 20 Desember 2026",
    agendas: ["Finalisasi proposal, surat-menyurat, dan anggaran", "Pemantapan pemateri, desain, publikasi, dan penjualan"],
  },
  {
    id: 5,
    ke: "5",
    tanggal: "22 Des 2026",
    hariTanggal: "Selasa, 22 Desember 2026",
    agendas: ["Evaluasi kesiapan pembukaan pendaftaran peserta", "Pemantapan konsumsi, sponsorship, publikasi, dan kebutuhan lapangan"],
  },
  {
    id: 6,
    ke: "6",
    tanggal: "27 Des 2026",
    hariTanggal: "Minggu, 27 Desember 2026",
    agendas: ["Evaluasi perlengkapan dan kesiapan teknis", "Update penjualan, sponsorship, dan kebutuhan setiap divisi"],
  },
  {
    id: 7,
    ke: "7",
    tanggal: "29 Des 2026",
    hariTanggal: "Selasa, 29 Desember 2026",
    agendas: ["Finalisasi anggaran, desain, banner, dan konsumsi", "Konfirmasi surat/perizinan, sponsor, promosi, dan penjualan"],
  },
  {
    id: 8,
    ke: "8",
    tanggal: "3 Jan 2027",
    hariTanggal: "Minggu, 3 Januari 2027",
    agendas: ["Pengecekan kesiapan akhir seluruh divisi", "Konfirmasi agenda pelaksanaan dan tindak lanjut terakhir"],
  },
  {
    id: 9,
    ke: "9",
    tanggal: "6 Jan 2027",
    hariTanggal: "Rabu, 6 Januari 2027",
    agendas: ["Evaluasi akhir sebelum pelaksanaan", "Konfirmasi seluruh kebutuhan dan penanggung jawab"],
  },
];

export const HUMAS_TIMELINE: HumasTask[] = [
  { id: "t1", tanggal: "9 Desember 2026", target: "Memulai persiapan dan pengurusan surat" },
  { id: "t2", tanggal: "14 Desember 2026", target: "Melanjutkan pengurusan surat dan koordinasi perizinan" },
  { id: "t3", tanggal: "17 Desember 2026", target: "Melakukan pengurusan surat lanjutan" },
  { id: "t4", tanggal: "18 Desember 2026 – 3 Januari 2027", target: "Menjalankan publikasi kegiatan" },
  { id: "t5", tanggal: "21 Desember 2026", target: "Melanjutkan pengurusan surat" },
  { id: "t6", tanggal: "23 – 30 Desember 2026", target: "Melakukan koordinasi dan penyampaian surat sesuai kebutuhan" },
];

function formatAgendaLines(agendas: string[]): string {
  const cleaned = agendas.map((a) => a.trim()).filter(Boolean);
  const hasDll = cleaned.some((a) => a.toLowerCase() === "dll");
  const finalAgendas = hasDll ? cleaned : [...cleaned, "Dll"];
  return finalAgendas.map((a, idx) => `${idx + 1}. ${a}`).join("\n");
}

export function buildUndanganText(params: {
  rapatKe: string;
  mode: "online" | "offline";
  hariTanggal: string;
  jam: string;
  tempat: string;
  agendas: string[];
}): string {
  const agendaLines = formatAgendaLines(params.agendas);

  return `Assalamu'alaikum warahmatullahi Wabarakatuh

Salam Informatika!
 
Gimana kabarnya teman-teman?
Semoga sehat selalu ya, Aamiinn🤲🏻✨

Dengan ini kami mengundang seluruh Anggota Inti, dan Pengurus Harian Himaforka, beserta Panitia Acara Kuliah Umum 2027, bahwasanya akan diadakan Rapat RKU ${params.rapatKe} secara ${params.mode}.
 
Yang akan dilaksanakan pada :
🗓️ ${params.hariTanggal}
⏰ ${params.jam}
📍 ${params.tempat}

Pembahasan :
${agendaLines}


NB:
✅ Wajib memakai Almamater UTDI dan Pin HIMAFORKA (Calon Anggota)
✅ Wajib memakai baju kebesaran HIMAFORKA (Anggota Inti)
✅ Wajib tepat waktu

Terimakasih, ditunggu kehadirannya yaa!🫵🏻😁

Salam Informatika!

👇🏻Konfirmasi kehadiran👇🏻
+6288222028988 ( Atha )`;
}

export function buildUndanganRkkText(params: {
  rapatKe: string;
  hariTanggal: string;
  jam: string;
  tempat: string;
  agendas: string[];
}): string {
  const agendaLines = formatAgendaLines(params.agendas);

  return `Assalamu'alaikum warahmatullahi Wabarakatuh

Salam Informatika!
 
Gimana kabarnya teman-teman?
Semoga sehat selalu ya, Aamiinn🤲🏻✨

Dengan ini kami mengundang seluruh Koor Acara Kuliah Umum 2027, bahwasanya akan diadakan Rapat RKK ${params.rapatKe} secara online.
 
Yang akan dilaksanakan pada :
🗓️ ${params.hariTanggal}
⏰ ${params.jam}
📍 ${params.tempat}

Pembahasan :
${agendaLines}


NB:
✅ Wajib memakai Almamater UTDI dan Pin HIMAFORKA (Calon Anggota)
✅ Wajib memakai baju kebesaran HIMAFORKA (Anggota Inti)
✅ Wajib tepat waktu

Terimakasih, ditunggu kehadirannya yaa!🫵🏻😁

Salam Informatika!

👇🏻Konfirmasi kehadiran👇🏻
+6288222028988 ( Atha )`;
}

export function buildReminderText(params: {
  rapatKe: string;
  hariTanggal: string;
  jam: string;
  linkMeet: string;
  agendas: string[];
}): string {
  const agendaLines = formatAgendaLines(params.agendas);

  return `Assalamu'alaikum warahmatullahi wabarakatuh.
Salam Informatika!

Mengingatkan kembali, 1 jam lagi akan dilaksanakan Rapat RKU ${params.rapatKe} untuk seluruh Anggota Inti, Pengurus Harian HIMAFORKA, dan Panitia Acara Kuliah Umum 2027.

🗓️ Hari, Tanggal: ${params.hariTanggal}
⏰ Waktu: ${params.jam}
📍 Link Google Meet: ${params.linkMeet}

Agenda Pembahasan:
${agendaLines}

Catatan:
✅ Wajib memakai Almamater UTDI dan Pin HIMAFORKA (Calon Anggota)
✅ Wajib memakai baju kebesaran HIMAFORKA (Anggota Inti)
✅ Harap hadir tepat waktu

Bagi yang belum konfirmasi kehadiran, silakan segera menghubungi:
📞 +6288222028988 (Atha)

Ditunggu kehadirannya di ruang rapat ya, teman-teman. Terima kasih.
Salam Informatika!`;
}

export function buildReminderRkkText(params: {
  rapatKe: string;
  hariTanggal: string;
  jam: string;
  linkMeet: string;
  agendas: string[];
}): string {
  const agendaLines = formatAgendaLines(params.agendas);

  return `Assalamu'alaikum warahmatullahi wabarakatuh.
Salam Informatika!

Mengingatkan kembali, 1 jam lagi akan dilaksanakan Rapat RKK ${params.rapatKe} secara online untuk seluruh Koor Acara Kuliah Umum 2027.

🗓️ Hari, Tanggal: ${params.hariTanggal}
⏰ Waktu: ${params.jam}
📍 Link Google Meet: ${params.linkMeet}

Agenda Pembahasan:
${agendaLines}

Catatan:
✅ Wajib memakai Almamater UTDI dan Pin HIMAFORKA (Calon Anggota)
✅ Wajib memakai baju kebesaran HIMAFORKA (Anggota Inti)
✅ Harap hadir tepat waktu

Bagi yang belum konfirmasi kehadiran, silakan segera menghubungi:
📞 +6288222028988 (Atha)

Ditunggu kehadirannya di ruang rapat ya, teman-teman. Terima kasih.
Salam Informatika!`;
}

export function buildPresensiText(params: {
  jenisRapat: "RKU" | "RKK";
  rapatKe: string;
  hariTanggal: string;
  linkPresensi: string;
  batasWaktu: string;
}): string {
  return `Assalamu'alaikum warahmatullahi wabarakatuh.
Salam Informatika!

Bagi teman-teman Panitia Kuliah Umum 2027 yang mengikuti Rapat ${params.jenisRapat} ${params.rapatKe} pada ${params.hariTanggal}, silakan mengisi presensi kehadiran melalui tautan berikut:

Link Presensi: ${params.linkPresensi}

Ketentuan pengisian:
1. Mengisi Nama Lengkap dan NIM dengan benar.
2. Batas waktu pengisian hingga pukul ${params.batasWaktu}.

Bagi yang berhalangan hadir dengan izin, tetap wajib mengisi form dan melampirkan bukti izin.

Terima kasih atas perhatiannya.
Salam Informatika!`;
}
export function buildPelaporanText(members: AbsentMember[]): string {
  if (members.length === 0) {
    return `Salam Informatika.

Dari Sie Humas tidak ada pelaporan khusus, dan seluruh panitia terkonfirmasi hadir.

Sekian penyampaian dari Sie Humas, terima kasih.
Salam Informatika.`;
  }

  const lines = members
    .map(
      (m, idx) =>
        `${idx + 1}. ${m.peran === "Penanggung Jawab" ? "Kak " : ""}${m.nama || "[Nama Lengkap]"} (${m.divisi || "[Divisi]"}) – ${m.status} karena ${m.alasan || "[Alasan]"}`
    )
    .join("\n");

  return `Salam Informatika.

Dari Sie Humas tidak ada pelaporan khusus, namun izin mengonfirmasi beberapa teman-teman yang berhalangan hadir dan terlambat, di antaranya:

${lines}

Sekian penyampaian dari Sie Humas, terima kasih.
Salam Informatika.`;
}

export interface PanitiaMember {
  nama: string;
  divisi: string;
}

export const PANITIA_LIST: PanitiaMember[] = [
  { nama: "Ayyriel", divisi: "Steering Committee (SC)" },
  { nama: "Jepri", divisi: "Steering Committee (SC)" },
  { nama: "Dzaky", divisi: "Steering Committee (SC)" },
  { nama: "Andhi Abhusyahid Manangsang", divisi: "Ketua Panitia (Ketupat)" },
  { nama: "Cintya Nurdaiman Ode", divisi: "Wakil Ketua Panitia (Waketupat)" },
  { nama: "Diana", divisi: "SC Sekretaris" },
  { nama: "Isna Qori Fadilah", divisi: "Sekretaris" },
  { nama: "Maria K. Radar", divisi: "Sekretaris" },
  { nama: "Neisa", divisi: "SC Bendahara" },
  { nama: "Juwita Pebriani", divisi: "Bendahara" },
  { nama: "Rahmad Yudha Novrian", divisi: "Bendahara" },
  { nama: "Hendrik", divisi: "SC Sie Acara" },
  { nama: "Nikodemus Nonius Alvares Bima Kusuma", divisi: "Sie Acara" },
  { nama: "Ifdal Richardo", divisi: "Sie Acara" },
  { nama: "Jacksun Muhammad Rizky", divisi: "Sie Acara" },
  { nama: "Safina Nur Aini", divisi: "Sie Acara" },
  { nama: "Ismi", divisi: "SC Sie PDD" },
  { nama: "Ismu Dafit Pratama", divisi: "Sie PDD" },
  { nama: "Gunawan Eikel Landu Marada", divisi: "Sie PDD" },
  { nama: "Frederico Jaya", divisi: "Sie PDD" },
  { nama: "Cia", divisi: "SC Sie Konsumsi" },
  { nama: "Krisna Aji Fabian", divisi: "Sie Konsumsi" },
  { nama: "Wimala Najwa Mangayudarma", divisi: "Sie Konsumsi" },
  { nama: "Laila Suryaningsih", divisi: "Sie Konsumsi" },
  { nama: "Miftahul", divisi: "SC Sie Perkab" },
  { nama: "Muh Rehan", divisi: "Sie Perkab" },
  { nama: "Salwan Afandi Manik", divisi: "Sie Perkab" },
  { nama: "Febriyan Surya Ahnan Muzaki", divisi: "Sie Perkab" },
  { nama: "M. Rifki Irawan", divisi: "Sie Perkab" },
  { nama: "Athallah Wafi Rafid Faadhilah", divisi: "Sie Humas" },
  { nama: "Muhamad Saleh Fikri Firmansyah Kabes", divisi: "Sie Humas" },
  { nama: "Iwan Handoko", divisi: "Sie Usdan" },
  { nama: "Aqilatu Dhia", divisi: "Sie Usdan" },
  { nama: "Syahifa Nur Nugraheni", divisi: "Sie Usdan" },
  { nama: "Tara Wikan Satiti Putri", divisi: "Sie Usdan" },
  { nama: "Sesillia", divisi: "Sie Usdan" },
];
