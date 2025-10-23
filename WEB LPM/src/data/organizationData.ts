export interface OrganizationMember {
  id: number;
  name: string;
  position: string;
  division: string;
  image: string;
  responsibilities: string[];
}

export const organizationStructure: OrganizationMember[] = [
  {
    id: 1,
    name: "Prof. Dr. Ir. Johannes Hutabarat, M.T.",
    position: "Ketua Dewan Pengarah",
    division: "Dewan Pengarah",
    image: "https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209343755_6566a420.webp",
    responsibilities: [
      "Menetapkan kebijakan strategis LPM",
      "Menyetujui standar mutu universitas",
      "Mengevaluasi kinerja lembaga"
    ]
  },
  {
    id: 2,
    name: "Dr. Maria Situmorang, M.Pd.",
    position: "Direktur Eksekutif",
    division: "Direktur Eksekutif",
    image: "https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209346987_1f6d528f.webp",
    responsibilities: [
      "Mengkoordinasikan seluruh divisi",
      "Melaporkan ke Dewan Pengarah",
      "Mengawasi implementasi kebijakan"
    ]
  },
  {
    id: 3,
    name: "Drs. Parulian Simatupang, M.Si.",
    position: "Kepala Divisi Akreditasi",
    division: "Divisi Akreditasi",
    image: "https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209349630_454357c1.webp",
    responsibilities: [
      "Mengelola proses akreditasi program studi",
      "Koordinasi visitasi asesor",
      "Penyusunan laporan akreditasi"
    ]
  },
  {
    id: 4,
    name: "Dr. Esther Napitupulu, M.M.",
    position: "Kepala Divisi Pemantauan & Evaluasi",
    division: "Divisi Pemantauan & Evaluasi",
    image: "https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209351340_39c18f10.webp",
    responsibilities: [
      "Pemantauan indikator mutu",
      "Evaluasi kinerja akademik",
      "Sistem early warning"
    ]
  },
  {
    id: 5,
    name: "Ir. Daniel Manurung, M.T.",
    position: "Kepala Divisi Pengembangan Standar",
    division: "Divisi Pengembangan Standar",
    image: "https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209353079_44b65085.webp",
    responsibilities: [
      "Penyusunan standar mutu SPMI",
      "Validasi dokumen standar",
      "Sosialisasi standar baru"
    ]
  }
];

export const divisions = [
  {
    name: "Dewan Pengarah",
    description: "Menetapkan kebijakan strategis dan mengevaluasi kinerja lembaga",
    icon: "👥"
  },
  {
    name: "Direktur Eksekutif",
    description: "Mengkoordinasikan seluruh divisi dan melaporkan ke Dewan Pengarah",
    icon: "🎯"
  },
  {
    name: "Divisi Akreditasi",
    description: "Mengelola proses akreditasi dan visitasi program studi",
    icon: "📋"
  },
  {
    name: "Divisi Pemantauan & Evaluasi",
    description: "Memantau indikator mutu dan evaluasi kinerja akademik",
    icon: "📊"
  },
  {
    name: "Divisi Pengembangan Standar",
    description: "Menyusun dan mengembangkan standar mutu SPMI",
    icon: "📚"
  }
];
