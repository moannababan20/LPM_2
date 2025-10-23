export interface OrganizationMember {
  id: string;
  name: string;
  position: string;
  division: string;
  photo?: string;
  email?: string;
}

export interface Division {
  id: string;
  name: string;
  description: string;
  icon: string;
  members: OrganizationMember[];
  tasks: string[];
}

export const organizationStructure: Division[] = [
  {
    id: 'dewan-pengarah',
    name: 'Dewan Pengarah',
    description: 'Menetapkan kebijakan strategis dan standar mutu',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209499611_79f92ba2.webp',
    members: [
      { id: '1', name: 'Prof. Dr. Johannes Simatupang, M.Si', position: 'Ketua Dewan Pengarah', division: 'dewan-pengarah', email: 'ketua@lpm-uhn.ac.id' },
      { id: '2', name: 'Dr. Maria Sitorus, M.M', position: 'Wakil Ketua', division: 'dewan-pengarah', email: 'wakil@lpm-uhn.ac.id' },
      { id: '3', name: 'Dr. Robert Hutabarat, M.Pd', position: 'Anggota', division: 'dewan-pengarah' },
    ],
    tasks: ['Menetapkan kebijakan strategis', 'Menyetujui standar mutu', 'Mengevaluasi kinerja lembaga']
  },
  {
    id: 'direktur',
    name: 'Direktur Eksekutif',
    description: 'Mengkoordinasikan seluruh divisi dan operasional',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209501509_b8fe7195.webp',
    members: [
      { id: '4', name: 'Dr. Daniel Panjaitan, M.T', position: 'Direktur Eksekutif', division: 'direktur', email: 'direktur@lpm-uhn.ac.id' },
      { id: '5', name: 'Sari Manurung, S.Kom', position: 'Sekretaris', division: 'direktur' },
      { id: '6', name: 'Ester Siahaan, S.E', position: 'Bendahara', division: 'direktur' },
    ],
    tasks: ['Mengkoordinasikan divisi', 'Melaporkan ke Dewan Pengarah', 'Mengelola operasional']
  },
  {
    id: 'akreditasi',
    name: 'Divisi Akreditasi',
    description: 'Mengelola proses akreditasi institusi dan program studi',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209503520_0bb6b190.webp',
    members: [
      { id: '7', name: 'Dr. Ruth Simbolon, M.Pd', position: 'Kepala Divisi', division: 'akreditasi' },
      { id: '8', name: 'Agus Tampubolon, M.T', position: 'Tim Penilai', division: 'akreditasi' },
    ],
    tasks: ['Penerimaan berkas', 'Verifikasi kelengkapan', 'Penjadwalan visitasi', 'Penyusunan laporan']
  },
  {
    id: 'pemantauan',
    name: 'Divisi Pemantauan & Evaluasi',
    description: 'Memantau dan mengevaluasi implementasi standar mutu',
    icon: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209505491_4a9ae9a0.webp',
    members: [
      { id: '9', name: 'Dr. Samuel Sitanggang, M.Si', position: 'Kepala Divisi', division: 'pemantauan' },
    ],
    tasks: ['Pemantauan berkala', 'Evaluasi kinerja', 'Dashboard pemantauan', 'Sistem penilaian online']
  }
];
