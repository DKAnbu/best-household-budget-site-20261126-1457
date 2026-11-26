// Model data default untuk Keluarga Sakinah (4 Anggota Keluarga)
// Pendapatan Pokok Bulanan: Rp8.500.000 (Ayah Rp6.500.000 + Ibu Freelance Rp2.000.000)

export const INITIAL_CATEGORIES = [
  { id: 'groceries', name: 'Belanja & Dapur', budget: 2400000, color: '#0f766e', icon: '🛒', type: 'needs' },
  { id: 'utilities', name: 'Listrik, Air & Internet', budget: 950000, color: '#0284c7', icon: '💡', type: 'needs' },
  { id: 'transport', name: 'Bensin & Transportasi', budget: 800000, color: '#ca8a04', icon: '🛵', type: 'needs' },
  { id: 'education', name: 'Sekolah & Kursus Anak', budget: 1300000, color: '#9333ea', icon: '📚', type: 'needs' },
  { id: 'health', name: 'Kesehatan & BPJS', budget: 450000, color: '#e11d48', icon: '🏥', type: 'needs' },
  { id: 'entertainment', name: 'Hiburan & Kuliner', budget: 600000, color: '#ea580c', icon: '☕', type: 'wants' },
  { id: 'personal', name: 'Kebutuhan Pribadi & Pakaian', budget: 400000, color: '#db2777', icon: '👕', type: 'wants' },
  { id: 'emergency', name: 'Tabungan Dana Darurat', budget: 1000000, color: '#16a34a', icon: '🛡️', type: 'savings' },
  { id: 'investment', name: 'Investasi Pendidikan Anak', budget: 600000, color: '#2563eb', icon: '📈', type: 'savings' }
];

export const INITIAL_INCOMES = [
  { id: 'inc-1', date: '2026-11-01', source: 'Gaji Pokok Ayah', amount: 6500000 },
  { id: 'inc-2', date: '2026-11-05', source: 'Honor Desain Ibu (Freelance)', amount: 2000000 }
];

export const INITIAL_TRANSACTIONS = [
  // Pemasukan
  { id: 'tx-01', date: '2026-11-01', type: 'income', categoryId: 'income', amount: 6500000, note: 'Gaji Pokok Bulanan Ayah' },
  { id: 'tx-02', date: '2026-11-05', type: 'income', categoryId: 'income', amount: 2000000, note: 'Honor Proyek Desain Grafis Ibu' },
  
  // Pengeluaran Realistis Berjalan di November 2026
  { id: 'tx-03', date: '2026-11-02', type: 'expense', categoryId: 'groceries', amount: 650000, note: 'Belanja Pokok Supermarket Minggu ke-1 (Beras, Minyak, Susu)' },
  { id: 'tx-04', date: '2026-11-03', type: 'expense', categoryId: 'utilities', amount: 480000, note: 'Token Listrik PLN 2200VA' },
  { id: 'tx-05', date: '2026-11-03', type: 'expense', categoryId: 'utilities', amount: 370000, note: 'Tagihan WiFi Indihome & Air PAM' },
  { id: 'tx-06', date: '2026-11-04', type: 'expense', categoryId: 'education', amount: 800000, note: 'SPP Sekolah SD Kakak & TK Adik' },
  { id: 'tx-07', date: '2026-11-05', type: 'expense', categoryId: 'health', amount: 350000, note: 'Iuran BPJS Kesehatan Mandiri 4 Anggota' },
  { id: 'tx-08', date: '2026-11-07', type: 'expense', categoryId: 'transport', amount: 220000, note: 'Isi Pertamax Motor & E-Toll Ayah' },
  { id: 'tx-09', date: '2026-11-08', type: 'expense', categoryId: 'groceries', amount: 520000, note: 'Belanja Pasar Tradisional Minggu ke-2 (Lauk, Sayur, Buah)' },
  { id: 'tx-10', date: '2026-11-10', type: 'expense', categoryId: 'education', amount: 350000, note: 'Buku Tematik & Alat Tulis Kakak' },
  { id: 'tx-11', date: '2026-11-12', type: 'expense', categoryId: 'entertainment', amount: 240000, note: 'Makan Bersama Akhir Pekan Keluarga' },
  { id: 'tx-12', date: '2026-11-14', type: 'expense', categoryId: 'transport', amount: 180000, note: 'Bensin Motor Ibu Antar Anak Sekolah' },
  { id: 'tx-13', date: '2026-11-15', type: 'expense', categoryId: 'groceries', amount: 580000, note: 'Belanja Mingguan ke-3 & Perlengkapan Mandi' },
  { id: 'tx-14', date: '2026-11-18', type: 'expense', categoryId: 'personal', amount: 150000, note: 'Perawatan Kulit & Potong Rambut Anak' },
  { id: 'tx-15', date: '2026-11-20', type: 'expense', categoryId: 'entertainment', amount: 120000, note: 'Jajan Es Krim & Camilan Keluarga' },
  { id: 'tx-16', date: '2026-11-22', type: 'expense', categoryId: 'transport', amount: 190000, note: 'Servis Ringan & Oli Motor Ayah' },
  { id: 'tx-17', date: '2026-11-24', type: 'expense', categoryId: 'emergency', amount: 1000000, note: 'Transfer Otomatis Dana Darurat Bank Syariah' },
  { id: 'tx-18', date: '2026-11-24', type: 'expense', categoryId: 'investment', amount: 600000, note: 'Reksadana Pasar Uang Pendidikan' }
];

export const INITIAL_SAVING_GOALS = [
  {
    id: 'goal-1',
    title: 'Dana Darurat 6 Bulan Pengeluaran',
    target: 36000000,
    current: 19500000,
    deadline: '2027-12-31',
    category: 'Keamanan Finansial'
  },
  {
    id: 'goal-2',
    title: 'Biaya Masuk SMP Kakak',
    target: 12000000,
    current: 7800000,
    deadline: '2027-06-30',
    category: 'Pendidikan'
  },
  {
    id: 'goal-3',
    title: 'Ganti Motor Matik Ibu',
    target: 18000000,
    current: 4500000,
    deadline: '2028-06-30',
    category: 'Aset Keluarga'
  }
];

export const STORAGE_KEY_TRANSACTIONS = 'anggaranku_transactions_v1';
export const STORAGE_KEY_CATEGORIES = 'anggaranku_categories_v1';
export const STORAGE_KEY_GOALS = 'anggaranku_goals_v1';
