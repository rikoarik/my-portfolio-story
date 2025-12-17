export const ISLANDS = [
  { id: 'hero', name: 'Awal' },
  { id: 'skills', name: 'Stack' },
  { id: 'projects', name: 'Apps' },
  { id: 'timeline', name: 'Journey' },
  { id: 'testimonials', name: 'Values' },
  { id: 'contact', name: 'Connect' },
  { id: 'secret', name: 'Future' },
] as const;

export const HERO_DATA = {
  name: 'Arik Riko Prasetya',
  role: 'Mobile Developer',
  tagline: '"Apakah aplikasi yang saya buat benar-benar bisa dipakai orang?"',
  subtitle: 'Pertanyaan sederhana yang memulai perjalanan ini',
  cta: {
    projects: 'Lihat Karya',
    cv: 'Download CV',
    contact: 'Mari Bicara',
  },
};

export const SKILLS = [
  { name: 'Kotlin', level: 95, color: '#10B981' },
  { name: 'Jetpack Compose', level: 90, color: '#10B981' },
  { name: 'React Native', level: 88, color: '#10B981' },
  { name: 'Flutter', level: 85, color: '#10B981' },
  { name: 'Clean Architecture', level: 95, color: '#10B981' },
  { name: 'MVVM', level: 92, color: '#10B981' },
  { name: 'NFC & Bluetooth', level: 85, color: '#10B981' },
  { name: 'Android TV', level: 80, color: '#10B981' },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Merchant SolusiNegeri',
    subtitle: 'Fintech Payment System',
    description: 'Aplikasi merchant untuk transaksi QRIS, e-wallet, dan PPOB. Terintegrasi dengan NFC, Bluetooth, dan EDC Printer. Migrasi dari legacy ke Clean Architecture.',
    problem: 'Legacy app dengan arsitektur monolith, sulit maintenance',
    solution: 'Migrasi ke Clean Architecture + MVVM, backward compatible',
    impact: 'Stabil di produksi, device lama & jaringan tidak stabil',
    tech: ['Kotlin', 'MVVM', 'NFC', 'Bluetooth', 'EDC'],
    metrics: {
      apps: '15+',
      users: '10K+',
    },
    color: '#10B981',
  },
  {
    id: 2,
    title: 'KKP Absensi',
    subtitle: 'Government App',
    description: 'Aplikasi absensi pemerintahan dengan offline-first, auto-sync, dan notifikasi real-time. Data aman, sinkronisasi cerdas.',
    problem: 'Sistem absensi manual, tidak efisien untuk instansi besar',
    solution: 'Flutter + BLoC + Hive caching, background sync',
    impact: 'Dipakai di instansi pemerintah, akurat & reliable',
    tech: ['Flutter', 'BLoC', 'Hive', 'Notification'],
    metrics: {
      instansi: 'KKP',
      sync: 'Auto',
    },
    color: '#10B981',
  },
  {
    id: 3,
    title: 'Sangu Lirboyo & MyBrawijaya',
    subtitle: 'Member Apps Ecosystem',
    description: 'Ekosistem member apps dengan QRIS payment, marketplace, virtual card, dan multi-company support. Shared core dengan React Native.',
    problem: 'Kebutuhan payment & marketplace untuk komunitas besar',
    solution: 'React Native + multi-company architecture, shared modules',
    impact: 'Ribuan pengguna aktif, transaksi harian lancar',
    tech: ['React Native', 'QRIS', 'E-Wallet', 'Marketplace'],
    metrics: {
      companies: 'Multi',
      payment: 'QRIS',
    },
    color: '#10B981',
  },
];

export const TIMELINE = [
  {
    year: '01',
    title: 'Ketertarikan',
    description: 'Lulusan Sistem Informasi. Melihat aplikasi sebagai solusi nyata, bukan sekadar kode.',
    icon: 'curiosity',
  },
  {
    year: '02',
    title: 'Eksperimen',
    description: 'Belajar Android otodidak. Banyak gagal, tapi paham: stabilitas lebih penting dari tampilan.',
    icon: 'experiment',
  },
  {
    year: '03',
    title: 'Freelance',
    description: 'Developer sekaligus penanggung jawab penuh. Dari nol hingga rilis ke Play Store.',
    icon: 'freelance',
  },
  {
    year: '04',
    title: 'Produksi',
    description: 'PT Teknologi Kartu Indonesia. Sistem produksi nyata, transaksi langsung. Kesalahan kecil berdampak besar.',
    icon: 'production',
  },
  {
    year: '05',
    title: 'Ekosistem',
    description: '15+ aplikasi Android & iOS. Multi-company, shared modules, parallel release.',
    icon: 'ecosystem',
  },
  {
    year: '06',
    title: 'Arsitektur',
    description: 'Clean Architecture & MVVM. Migrasi aplikasi produksi dengan backward compatibility.',
    icon: 'architecture',
  },
  {
    year: '07',
    title: 'Keamanan',
    description: 'Aplikasi pembayaran harus stabil di jaringan buruk dan device low-end.',
    icon: 'security',
  },
  {
    year: '08',
    title: 'Cross-Platform',
    description: 'Flutter, React Native, Android TV. Platform berbeda, tujuan sama: bisa diandalkan.',
    icon: 'platforms',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Prinsip Kerja',
    role: 'Values',
    quote: 'Stabilitas > tren. Arsitektur > shortcut. User experience > ego teknis.',
    avatar: 'PK',
  },
  {
    name: 'Cara Kerja',
    role: 'Method',
    quote: 'Terbiasa dengan Agile & Scrum, namun juga nyaman bekerja mandiri dengan tanggung jawab penuh.',
    avatar: 'CK',
  },
  {
    name: 'Fokus',
    role: 'Priority',
    quote: 'Prinsip ini menjaga kualitas aplikasi dalam jangka panjang, bukan sekadar menyelesaikan fitur.',
    avatar: 'FK',
  },
];

export const BADGES = [
  { name: 'Active Apps', value: '15+ Production' },
  { name: 'Platforms', value: 'Android, iOS, TV' },
  { name: 'Architecture', value: 'Clean + MVVM' },
  { name: 'Experience', value: '5+ Years' },
];

export const CONTACT = {
  email: 'rikoarik@gmail.com',
  phone: '',
  location: 'Indonesia',
  socials: {
    github: 'https://github.com/rikoarik',
    linkedin: 'https://linkedin.com/in/rikoarik',
    twitter: '',
  },
};

// Story content for islands
export const STORY = {
  hero: {
    intro: 'MY JOURNEY AS A MOBILE DEVELOPER',
    narrative: 'Saya mulai tertarik dengan mobile development karena satu pertanyaan sederhana. Sebagai lulusan Sistem Informasi, saya melihat aplikasi bukan hanya sebagai kode, tapi sebagai solusi nyata. Mobile app terasa paling dekat dengan kehidupan sehari-hari — apa yang dibuat hari ini, bisa langsung ada di tangan user besok.',
  },
  skills: {
    intro: 'TECH STACK',
    narrative: 'Aplikasi yang baik dibangun dari fondasi yang benar. Clean Architecture + MVVM bukan teori — tapi kebiasaan. Dari Kotlin hingga Flutter, dari NFC hingga Android TV.',
  },
  projects: {
    intro: 'PRODUCTION APPS',
    narrative: 'Bukan satu app, tapi ekosistem. 15+ aplikasi aktif di produksi — fintech, pemerintahan, pendidikan. Satu bug kecil bisa berarti gangguan transaksi.',
  },
  timeline: {
    intro: 'CHAPTER BY CHAPTER',
    narrative: 'Setiap fase perjalanan membentuk cara saya berpikir dan bekerja. Dari rasa penasaran hingga tanggung jawab produksi nyata.',
  },
  testimonials: {
    intro: 'PRINSIP YANG SAYA PEGANG',
    narrative: 'Kode yang baik adalah kode yang mudah dipahami tim, mudah dirawat, dan aman di produksi.',
  },
  contact: {
    intro: 'MARI TERHUBUNG',
    narrative: 'Jika Anda mencari developer yang terbiasa dengan sistem nyata, tekanan produksi, dan tanggung jawab penuh — kita berbicara bahasa yang sama.',
  },
  secret: {
    intro: 'SAAT INI & KE DEPAN',
    narrative: 'Fokus membangun aplikasi mobile yang siap produksi dan dipakai user nyata. Ke depan: scalable mobile architecture, performance optimization, cross-platform ecosystem. Teknologi terbaik adalah teknologi yang bisa diandalkan.',
  },
};

export const FUTURE_FOCUS = [
  'Scalable mobile architecture',
  'Performance & memory optimization', 
  'Cross-platform ecosystem',
];
