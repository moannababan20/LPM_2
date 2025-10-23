export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: 'berita' | 'agenda' | 'pengumuman';
  image: string;
  author: string;
}

export const newsData: NewsItem[] = [
  {
    id: '1',
    title: 'Pelatihan Akreditasi Institusi Perguruan Tinggi 2025',
    excerpt: 'LPM UHN Pematangsiantar mengadakan pelatihan akreditasi untuk meningkatkan kualitas institusi',
    content: 'Pelatihan ini bertujuan untuk membekali tim akreditasi dengan pengetahuan terkini tentang standar SPMI...',
    date: '2025-01-15',
    category: 'berita',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209495086_ebbafe77.webp',
    author: 'Admin LPM'
  },
  {
    id: '2',
    title: 'Update Standar Mutu Pendidikan Tinggi 2025',
    excerpt: 'Standar baru telah ditetapkan untuk meningkatkan mutu pendidikan di lingkungan UHN',
    content: 'Standar mutu yang diperbarui mencakup aspek pembelajaran, penelitian, dan pengabdian masyarakat...',
    date: '2025-01-10',
    category: 'pengumuman',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209496991_1e328e8f.webp',
    author: 'Direktur LPM'
  },
  {
    id: '3',
    title: 'Workshop Sistem Penjaminan Mutu Internal (SPMI)',
    excerpt: 'Workshop untuk dosen dan tenaga kependidikan tentang implementasi SPMI',
    content: 'Workshop ini membahas implementasi SPMI di tingkat program studi dan fakultas...',
    date: '2025-01-20',
    category: 'agenda',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209498915_47cd138d.webp',
    author: 'Tim LPM'
  },
  {
    id: '4',
    title: 'Visitasi Akreditasi Program Studi Teknik Informatika',
    excerpt: 'Tim asesor BAN-PT melakukan visitasi untuk akreditasi program studi',
    content: 'Visitasi dilakukan untuk menilai kelayakan dan kualitas program studi...',
    date: '2025-01-08',
    category: 'berita',
    image: 'https://d64gsuwffb70l.cloudfront.net/68f9eb6aa2c1d1709135ec11_1761209494365_c95faad7.webp',
    author: 'Admin LPM'
  }
];
