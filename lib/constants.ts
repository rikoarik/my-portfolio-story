export const ISLANDS = [
  { id: 'intro', name: 'Awal Ketertarikan' },
  { id: 'learning', name: 'Fase Eksperimen' },
  { id: 'freelance', name: 'Freelance' },
  { id: 'production', name: 'Produksi Nyata' },
  { id: 'projects', name: 'Project & Dampak' },
  { id: 'scaling', name: 'Skala & Kompleksitas' },
  { id: 'architecture', name: 'Arsitektur' },
  { id: 'reliability', name: 'Stabilitas & Keamanan' },
  { id: 'working', name: 'Cara Kerja' },
  { id: 'future', name: 'Hari Ini & Ke Depan' },
] as const;

export const HERO_DATA = {
  name: 'Arik Riko Prasetya',
  role: 'Mobile Developer',
  tagline: '"Apakah aplikasi ini benar-benar bisa dipakai orang, bukan hanya berjalan di emulator?"',
  subtitle: 'Pertanyaan sederhana yang memulai perjalanan ini',
  cta: {
    projects: 'Lihat Karya',
    cv: 'Download CV',
    contact: 'Mari Bicara',
  },
};

export const SKILLS = [
  { name: 'Kotlin', level: 95, color: '#8DC9F4' },
  { name: 'Jetpack Compose', level: 90, color: '#8DC9F4' },
  { name: 'React Native', level: 88, color: '#8DC9F4' },
  { name: 'Flutter', level: 85, color: '#8DC9F4' },
  { name: 'Clean Architecture', level: 95, color: '#8DC9F4' },
  { name: 'MVVM', level: 92, color: '#8DC9F4' },
  { name: 'BLoC Pattern', level: 88, color: '#8DC9F4' },
  { name: 'NFC & Bluetooth', level: 85, color: '#8DC9F4' },
  { name: 'Android TV', level: 80, color: '#8DC9F4' },
  { name: 'Room & SQLite', level: 90, color: '#8DC9F4' },
  { name: 'Retrofit & API', level: 92, color: '#8DC9F4' },
  { name: 'CI/CD', level: 85, color: '#8DC9F4' },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Merchant SolusiNegeri',
    subtitle: 'Android – Kotlin',
    description: 'Aplikasi merchant untuk transaksi finansial dengan integrasi QRIS, NFC, Bluetooth, dan EDC printer. Terlibat dalam migrasi besar aplikasi produksi dengan fokus pada stabilitas dan keamanan.',
    tech: ['Kotlin', 'MVVM', 'NFC', 'Bluetooth', 'EDC', 'Clean Architecture'],
    metrics: {
      users: '10K+',
      transactions: 'Daily',
    },
    color: '#8DC9F4',
  },
  {
    id: 2,
    title: 'Sangu Lirboyo & MyBrawijaya',
    subtitle: 'React Native – Member Apps',
    description: 'Aplikasi member dengan konsep multi-company dalam satu codebase, mencakup pembayaran, e-wallet, PPOB, marketplace, dan donasi.',
    tech: ['React Native', 'QRIS', 'E-Wallet', 'Marketplace', 'Multi-company'],
    metrics: {
      companies: 'Multi',
      features: 'Payment, Marketplace, Donasi',
    },
    color: '#fff58c',
  },
  {
    id: 3,
    title: 'Launcher SolusiNegeri',
    subtitle: 'Jetpack Compose – Android TV',
    description: 'Custom Android Launcher untuk Android TV dengan fitur AppLock, auto-start, dan monitoring performa.',
    tech: ['Jetpack Compose', 'Android TV', 'AppLock', 'Monitoring'],
    metrics: {
      platform: 'Android TV',
      features: 'Custom Launcher',
    },
    color: '#92522D',
  },
  {
    id: 4,
    title: 'KKP Attendance App',
    subtitle: 'Flutter – Government',
    description: 'Aplikasi absensi pemerintah dengan konsep offline-first, auto-sync, dan caching lokal. Digunakan langsung di lapangan.',
    tech: ['Flutter', 'BLoC', 'Hive', 'Offline-first', 'Auto-sync'],
    metrics: {
      client: 'KKP',
      mode: 'Offline-first',
    },
    color: '#264B3C',
  },
];

export const TIMELINE = [
  {
    chapter: '01',
    title: 'Awal Ketertarikan',
    year: 'Chapter 1',
    description: 'Perjalanan dimulai dari satu pertanyaan sederhana: "Apakah aplikasi ini benar-benar bisa dipakai orang, bukan hanya berjalan di emulator?"',
    detail: 'Sebagai lulusan Sistem Informasi, saya terbiasa melihat teknologi dari dua sisi: teknis dan proses bisnis. Mobile app terasa paling nyata karena hasil kerja langsung ada di tangan pengguna.',
    icon: 'curiosity',
  },
  {
    chapter: '02',
    title: 'Fase Eksperimen',
    year: 'Chapter 2',
    description: 'Belajar Android secara otodidak. Mulai dari XML layout, Activity–Fragment lifecycle, hingga pengelolaan data lokal.',
    detail: 'Banyak aplikasi gagal, crash, atau terasa berat. Tapi justru dari sini saya belajar bahwa aplikasi yang baik bukan yang paling cepat dibuat, melainkan yang paling stabil saat dipakai di dunia nyata.',
    icon: 'experiment',
  },
  {
    chapter: '03',
    title: 'Freelance',
    year: 'Chapter 3',
    description: 'Masuk ke dunia freelance menjadi titik penting. Membangun aplikasi untuk UMKM dan klien individual, dari nol sampai rilis ke Play Store.',
    detail: 'Tidak hanya menulis kode, tapi juga menerjemahkan kebutuhan klien ke solusi teknis, mendesain alur UI, integrasi API, testing lintas device, dan mengurus proses rilis.',
    icon: 'freelance',
  },
  {
    chapter: '04',
    title: 'Produksi Nyata',
    year: 'Chapter 4',
    description: 'Bergabung dengan PT Teknologi Kartu Indonesia sebagai Staff Mobile Developer. Konteks kerja berubah total.',
    detail: 'Aplikasi yang dikembangkan bukan lagi proyek kecil, melainkan sistem produksi yang digunakan oleh pemerintah, institusi pendidikan, dan merchant. Kesalahan kecil bisa berdampak ke banyak pengguna.',
    icon: 'production',
  },
  {
    chapter: '05',
    title: 'Project & Dampak',
    year: 'Chapter 5',
    description: 'Menangani project-project utama: Merchant SolusiNegeri, Member App Ecosystem, Launcher Android TV, dan KKP Attendance App.',
    detail: 'Project-project ini digunakan langsung di lapangan, bukan sekadar demo. Setiap fitur harus bekerja di kondisi nyata.',
    icon: 'projects',
  },
  {
    chapter: '06',
    title: 'Skala & Kompleksitas',
    year: 'Chapter 6',
    description: 'Terlibat dalam pengelolaan 15+ aplikasi aktif Android & iOS dalam satu ekosistem.',
    detail: 'Multi-company configuration, shared modules & reusable logic, parallel release management. Tanpa arsitektur yang rapi, kompleksitas akan tumbuh sangat cepat.',
    icon: 'scaling',
  },
  {
    chapter: '07',
    title: 'Arsitektur',
    year: 'Chapter 7',
    description: 'Secara konsisten menerapkan Clean Architecture & MVVM di Android, BLoC + Repository Pattern di Flutter, Modular architecture di React Native.',
    detail: 'Tujuannya bukan sekadar rapi, tapi agar aplikasi mudah dirawat, mudah dikembangkan, dan aman di produksi.',
    icon: 'architecture',
  },
  {
    chapter: '08',
    title: 'Stabilitas & Keamanan',
    year: 'Chapter 8',
    description: 'Di aplikasi pembayaran dan pemerintahan, stabilitas dan keamanan adalah prioritas utama.',
    detail: 'Terbiasa menangani jaringan tidak stabil, device spesifikasi rendah, dan keamanan aplikasi produksi. Setiap rilis adalah tanggung jawab jangka panjang.',
    icon: 'security',
  },
  {
    chapter: '09',
    title: 'Cara Kerja',
    year: 'Chapter 9',
    description: 'Terbiasa bekerja dalam Agile & Scrum environment, berkolaborasi dengan tim lintas fungsi.',
    detail: 'Juga nyaman bekerja mandiri dan mengambil keputusan teknis secara langsung. Solusi yang realistis dan bisa dipakai jauh lebih penting daripada solusi yang terlihat kompleks.',
    icon: 'working',
  },
  {
    chapter: '10',
    title: 'Hari Ini & Ke Depan',
    year: 'Chapter 10',
    description: 'Fokus sebagai Mobile Developer yang membangun aplikasi siap produksi dan digunakan user nyata.',
    detail: 'Ke depan, ingin terus berkembang di scalable mobile architecture, performance & memory optimization, dan cross-platform ecosystem.',
    icon: 'future',
  },
];

export const LEARNING_CHALLENGES = [
  'Aplikasi crash di device tertentu',
  'Performa lambat di HP spesifikasi rendah',
  'UI yang terlihat bagus tapi sulit digunakan',
  'Lifecycle management yang kompleks',
  'Data handling dan state management',
];

export const FREELANCE_SKILLS = [
  'Menerjemahkan kebutuhan klien ke solusi teknis',
  'Mendesain alur UI yang realistis',
  'Integrasi API & database lokal (Room, SQLite)',
  'Testing lintas device',
  'Mengurus proses rilis ke Play Store',
];

export const PRODUCTION_LEARNINGS = [
  'Stabilitas rilis',
  'Backward compatibility',
  'Testing sebelum produksi',
  'Impact assessment',
];

export const SCALING_ASPECTS = [
  'Multi-company configuration',
  'Shared modules & reusable logic',
  'Parallel release management',
  '15+ aplikasi aktif',
];

export const ARCHITECTURE_PATTERNS = [
  { name: 'Clean Architecture & MVVM', platform: 'Android' },
  { name: 'BLoC + Repository Pattern', platform: 'Flutter' },
  { name: 'Modular Architecture', platform: 'React Native' },
];

export const RELIABILITY_FOCUS = [
  'Jaringan tidak stabil',
  'Device spesifikasi rendah',
  'Keamanan aplikasi produksi',
  'Offline-first approach',
];

export const WORKING_STYLE = [
  'Agile & Scrum environment',
  'Kolaborasi tim lintas fungsi',
  'Keputusan teknis mandiri',
  'Solusi realistis > kompleksitas',
];

export const FUTURE_FOCUS = [
  'Scalable mobile architecture',
  'Performance & memory optimization',
  'Cross-platform ecosystem',
];

export const TESTIMONIALS = [
  {
    name: 'Prinsip Kerja',
    role: 'Values',
    quote: 'Real-world usage > demo. Stability > hype. Architecture > shortcut. User experience > ego developer.',
    avatar: 'PK',
  },
  {
    name: 'Kode yang Baik',
    role: 'Philosophy',
    quote: 'Kode yang baik: mudah dipahami, mudah dirawat. Aplikasi harus stabil sebelum terlihat keren.',
    avatar: 'KB',
  },
  {
    name: 'Skalabilitas',
    role: 'Mindset',
    quote: 'Skalabilitas bukan soal server saja. Membangun untuk bertahan lama, bukan sekadar menyelesaikan fitur.',
    avatar: 'SK',
  },
];

export const BADGES = [
  { name: 'Active Apps', value: '15+' },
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

export const STORY = {
  hero: {
    intro: 'CHAPTER 1 — AWAL KETERTARIKAN',
    narrative: 'Perjalanan saya di dunia mobile development dimulai dari satu pertanyaan sederhana: "Apakah aplikasi ini benar-benar bisa dipakai orang, bukan hanya berjalan di emulator?" Sebagai lulusan Sistem Informasi, saya terbiasa melihat teknologi dari dua sisi: teknis dan proses bisnis.',
  },
  learning: {
    intro: 'CHAPTER 2 — FASE EKSPERIMEN',
    narrative: 'Saya memulai dengan belajar Android secara otodidak. Mulai dari XML layout, Activity–Fragment lifecycle, hingga pengelolaan data lokal. Di fase ini saya sering menghadapi aplikasi crash, performa lambat, dan UI yang sulit digunakan.',
  },
  freelance: {
    intro: 'CHAPTER 3 — BELAJAR BERTANGGUNG JAWAB',
    narrative: 'Masuk ke dunia freelance menjadi titik penting. Saya membangun aplikasi untuk UMKM dan klien individual, dari nol sampai rilis ke Play Store. Di sini saya tidak hanya menulis kode, tapi juga menerjemahkan kebutuhan klien ke solusi teknis.',
  },
  production: {
    intro: 'CHAPTER 4 — PRODUKSI NYATA',
    narrative: 'Perjalanan saya naik level saat bergabung dengan PT Teknologi Kartu Indonesia sebagai Staff Mobile Developer. Konteks kerja berubah total. Aplikasi yang saya kembangkan bukan lagi proyek kecil, melainkan sistem produksi yang digunakan oleh pemerintah, institusi pendidikan, dan merchant.',
  },
  projects: {
    intro: 'CHAPTER 5 — PROJECT & DAMPAKNYA',
    narrative: 'Beberapa project utama yang saya tangani: Merchant SolusiNegeri, Member App Ecosystem, Launcher SolusiNegeri, dan KKP Attendance App. Project-project ini digunakan langsung di lapangan, bukan sekadar demo.',
  },
  scaling: {
    intro: 'CHAPTER 6 — SKALA & KOMPLEKSITAS',
    narrative: 'Saya terlibat dalam pengelolaan 15+ aplikasi aktif Android & iOS dalam satu ekosistem. Di fase ini saya terbiasa menangani multi-company configuration, shared modules, dan parallel release management.',
  },
  architecture: {
    intro: 'CHAPTER 7 — ARSITEKTUR & ENGINEERING',
    narrative: 'Saya secara konsisten menerapkan Clean Architecture & MVVM di Android, BLoC + Repository Pattern di Flutter, dan Modular architecture di React Native. Tujuannya bukan sekadar rapi, tapi agar aplikasi mudah dirawat dan aman di produksi.',
  },
  reliability: {
    intro: 'CHAPTER 8 — STABILITAS & KEAMANAN',
    narrative: 'Di aplikasi pembayaran dan pemerintahan, stabilitas dan keamanan adalah prioritas utama. Saya terbiasa menangani jaringan tidak stabil, device spesifikasi rendah, dan keamanan aplikasi produksi.',
  },
  working: {
    intro: 'CHAPTER 9 — CARA KERJA',
    narrative: 'Saya terbiasa bekerja dalam Agile & Scrum environment, berkolaborasi dengan tim lintas fungsi. Di sisi lain, saya juga nyaman bekerja mandiri dan mengambil keputusan teknis secara langsung.',
  },
  future: {
    intro: 'CHAPTER 10 — HARI INI & KE DEPAN',
    narrative: 'Hari ini, saya fokus sebagai Mobile Developer yang membangun aplikasi siap produksi dan digunakan user nyata. Ke depan, saya ingin terus berkembang di scalable mobile architecture, performance optimization, dan cross-platform ecosystem.',
  },
  contact: {
    intro: 'MARI TERHUBUNG',
    narrative: 'Jika Anda mencari developer yang terbiasa dengan sistem nyata, tekanan produksi, dan tanggung jawab penuh — kita berbicara bahasa yang sama.',
  },
};

export const TECH_STACK_DISPLAY = [
  'Kotlin', 'Jetpack Compose', 'MVVM', 'Clean Architecture',
  'React Native', 'Flutter', 'NFC', 'Bluetooth', 'Android TV',
];
