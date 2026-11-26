// Modul Tampilan / View Template Generator untuk Aplikasi AnggaranKu

import { renderDonutChart, renderBarComparisonChart } from './charts.js';

export function renderDashboard(state) {
  const { categories, transactions, goals } = state;

  // Hitung agregat keuangan
  let totalIncome = 0;
  let totalExpense = 0;
  const spentMap = {};

  transactions.forEach(tx => {
    if (tx.type === 'income') {
      totalIncome += tx.amount;
    } else {
      totalExpense += tx.amount;
      spentMap[tx.categoryId] = (spentMap[tx.categoryId] || 0) + tx.amount;
    }
  });

  const totalBudget = categories.reduce((sum, c) => sum + c.budget, 0);
  const remainingBudget = totalBudget - totalExpense;
  const netBalance = totalIncome - totalExpense;

  // Total tabungan terkumpul dari goals
  const totalSaved = goals.reduce((sum, g) => sum + g.current, 0);

  return `
    <!-- Kartu Statistik Utama -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon income">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
        </div>
        <div class="stat-info">
          <div class="stat-label">Total Pemasukan</div>
          <div class="stat-value">Rp${totalIncome.toLocaleString('id-ID')}</div>
          <div class="stat-desc">Gaji Pokok & Freelance Bulan Ini</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon expense">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 19H9.5a3.5 3.5 0 0 1 0-7h5a3.5 3.5 0 0 0 0-7H6"></path></svg>
        </div>
        <div class="stat-info">
          <div class="stat-label">Pengeluaran Berjalan</div>
          <div class="stat-value">Rp${totalExpense.toLocaleString('id-ID')}</div>
          <div class="stat-desc">${Math.round((totalExpense / totalBudget) * 100)}% dari Anggaran Rp${totalBudget.toLocaleString('id-ID')}</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon balance">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"></rect><line x1="2" y1="10" x2="22" y2="10"></line></svg>
        </div>
        <div class="stat-info">
          <div class="stat-label">Sisa Kas Bulan Ini</div>
          <div class="stat-value" style="color: ${netBalance >= 0 ? 'var(--primary)' : 'var(--danger)'};">
            Rp${netBalance.toLocaleString('id-ID')}
          </div>
          <div class="stat-desc">Sisa Pemasukan Belum Terbelanjakan</div>
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon savings">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>
        </div>
        <div class="stat-info">
          <div class="stat-label">Aset Cadangan & Tabungan</div>
          <div class="stat-value">Rp${totalSaved.toLocaleString('id-ID')}</div>
          <div class="stat-desc">Terkumpul di Rekening & Reksadana</div>
        </div>
      </div>
    </div>

    <!-- Dua Kolom: Diagram Alokasi & Perbandingan Pos Anggaran -->
    <div class="grid-2col">
      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Proporsi Pengeluaran Riil</h2>
            <p class="card-subtitle">Distribusi belanja aktual bulan berjalan</p>
          </div>
        </div>
        <div class="chart-container">
          ${renderDonutChart(categories, spentMap)}
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div>
            <h2 class="card-title">Realisasi Pos Anggaran</h2>
            <p class="card-subtitle">Batas alokasi vs uang yang telah terpakai</p>
          </div>
        </div>
        ${renderBarComparisonChart(categories, spentMap)}
      </div>
    </div>

    <!-- Aktivitas Transaksi Terakhir -->
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Transaksi Terkini</h2>
          <p class="card-subtitle">5 catatan transaksi terakhir keluarga</p>
        </div>
        <a href="#transactions" class="btn btn-secondary">Lihat Semua</a>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Kategori</th>
              <th>Catatan / Keterangan</th>
              <th style="text-align: right;">Nominal</th>
            </tr>
          </thead>
          <tbody>
            ${transactions.slice(-5).reverse().map(tx => {
              const cat = categories.find(c => c.id === tx.categoryId);
              const isIncome = tx.type === 'income';
              return `
                <tr>
                  <td>${tx.date}</td>
                  <td>
                    ${isIncome 
                      ? `<span class="category-badge" style="background-color: var(--success-light); color: var(--success);">💰 Pemasukan</span>`
                      : `<span class="category-badge" style="background-color: #f1f5f9; color: ${cat ? cat.color : '#0f172a'};">${cat ? cat.icon + ' ' + cat.name : 'Lainnya'}</span>`
                    }
                  </td>
                  <td>${tx.note}</td>
                  <td style="text-align: right; font-weight: 600; color: ${isIncome ? 'var(--success)' : 'var(--text-main)'};">
                    ${isIncome ? '+' : '-'}Rp${tx.amount.toLocaleString('id-ID')}
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderBudget(state) {
  const { categories, transactions } = state;
  const spentMap = {};
  transactions.forEach(tx => {
    if (tx.type === 'expense') {
      spentMap[tx.categoryId] = (spentMap[tx.categoryId] || 0) + tx.amount;
    }
  });

  const totalBudget = categories.reduce((sum, c) => sum + c.budget, 0);
  const totalSpent = Object.values(spentMap).reduce((sum, v) => sum + v, 0);

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Daftar Pos Anggaran Bulanan</h2>
          <p class="card-subtitle">Target pagu anggaran vs realisasi per pos untuk menjaga stabilitas kas keluarga</p>
        </div>
        <div style="font-size: 0.9rem; font-weight: 600;">
          Total Pagu: Rp${totalBudget.toLocaleString('id-ID')} | Terpakai: <span style="color: var(--primary);">Rp${totalSpent.toLocaleString('id-ID')}</span>
        </div>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Pos Anggaran</th>
              <th>Kelompok</th>
              <th style="text-align: right;">Pagu Anggaran</th>
              <th style="text-align: right;">Realisasi</th>
              <th style="text-align: right;">Sisa Alokasi</th>
              <th style="width: 140px;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${categories.map(cat => {
              const spent = spentMap[cat.id] || 0;
              const remaining = cat.budget - spent;
              const pct = Math.round((spent / cat.budget) * 100);
              const isOver = remaining < 0;

              return `
                <tr>
                  <td style="font-weight: 600;">
                    <span style="font-size: 1.1rem; margin-right: 0.35rem;">${cat.icon}</span> ${cat.name}
                  </td>
                  <td>
                    <span class="category-badge" style="background-color: #f1f5f9; text-transform: uppercase;">
                      ${cat.type === 'needs' ? 'Kebutuhan' : (cat.type === 'wants' ? 'Keinginan' : 'Tabungan')}
                    </span>
                  </td>
                  <td style="text-align: right;">Rp${cat.budget.toLocaleString('id-ID')}</td>
                  <td style="text-align: right; font-weight: 600;">Rp${spent.toLocaleString('id-ID')}</td>
                  <td style="text-align: right; font-weight: 700; color: ${isOver ? 'var(--danger)' : 'var(--success)'};">
                    ${isOver ? '-' : ''}Rp${Math.abs(remaining).toLocaleString('id-ID')}
                  </td>
                  <td>
                    <div style="display: flex; align-items: center; gap: 0.5rem;">
                      <div class="progress-bar-bg" style="flex: 1; height: 6px;">
                        <div class="progress-bar-fill" style="width: ${Math.min(pct, 100)}%; background-color: ${isOver ? 'var(--danger)' : cat.color};"></div>
                      </div>
                      <span style="font-size: 0.75rem; font-weight: 600;">${pct}%</span>
                    </div>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderTransactions(state, filterCategory = 'all') {
  const { categories, transactions } = state;

  const filteredTx = filterCategory === 'all'
    ? transactions
    : transactions.filter(t => t.categoryId === filterCategory || (filterCategory === 'income' && t.type === 'income'));

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Buku Catatan Transaksi</h2>
          <p class="card-subtitle">Semua riwayat pengeluaran dan pemasukan keluarga yang tercatat</p>
        </div>
        <div style="display: flex; gap: 0.5rem; align-items: center;">
          <label for="filter-category" style="font-size: 0.85rem; font-weight: 600;">Filter Kategori:</label>
          <select id="filter-category" class="form-input" style="width: auto; padding: 0.35rem 0.6rem;">
            <option value="all" ${filterCategory === 'all' ? 'selected' : ''}>Semua Kategori</option>
            <option value="income" ${filterCategory === 'income' ? 'selected' : ''}>Pemasukan Saja</option>
            ${categories.map(c => `
              <option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${c.name}</option>
            `).join('')}
          </select>
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>Tanggal</th>
              <th>Jenis</th>
              <th>Kategori</th>
              <th>Keterangan</th>
              <th style="text-align: right;">Nominal</th>
              <th style="text-align: center; width: 80px;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${filteredTx.length === 0 ? `
              <tr>
                <td colspan="6" style="text-align: center; color: var(--text-muted); padding: 2rem;">
                  Tidak ada transaksi yang sesuai filter.
                </td>
              </tr>
            ` : [...filteredTx].reverse().map(tx => {
              const cat = categories.find(c => c.id === tx.categoryId);
              const isIncome = tx.type === 'income';

              return `
                <tr>
                  <td>${tx.date}</td>
                  <td>
                    <span class="category-badge" style="background-color: ${isIncome ? 'var(--success-light)' : 'var(--danger-light)'}; color: ${isIncome ? 'var(--success)' : 'var(--danger)'};">
                      ${isIncome ? 'Pemasukan' : 'Pengeluaran'}
                    </span>
                  </td>
                  <td>
                    ${isIncome ? 'Pemasukan Pokok' : (cat ? `${cat.icon} ${cat.name}` : 'Lain-lain')}
                  </td>
                  <td>${tx.note}</td>
                  <td style="text-align: right; font-weight: 700; color: ${isIncome ? 'var(--success)' : 'var(--text-main)'};">
                    ${isIncome ? '+' : '-'}Rp${tx.amount.toLocaleString('id-ID')}
                  </td>
                  <td style="text-align: center;">
                    <button class="btn btn-danger btn-delete-tx" data-id="${tx.id}" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" title="Hapus Catatan">
                      Hapus
                    </button>
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

export function renderCalculator(monthlyIncome = 8500000) {
  // Metode 50/30/20 Elizabeth Warren:
  // 50% Kebutuhan Pokok (Needs)
  // 30% Keinginan & Rekreasi (Wants)
  // 20% Tabungan, Investasi & Pelunasan Utang (Savings)

  const needs = monthlyIncome * 0.50;
  const wants = monthlyIncome * 0.30;
  const savings = monthlyIncome * 0.20;

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Kalkulator Alokasi Finansial 50/30/20</h2>
          <p class="card-subtitle">Panduan alokasi penghasilan bulanan teruji agar keuangan keluarga tetap sehat dan bebas stres</p>
        </div>
      </div>

      <div style="max-width: 600px; margin-bottom: 2rem;">
        <label for="calc-income-input" style="display: block; font-weight: 600; font-size: 0.9rem; margin-bottom: 0.5rem;">
          Masukkan Total Penghasilan Bersih Bulanan (Rp):
        </label>
        <div style="display: flex; gap: 0.75rem;">
          <input type="number" id="calc-income-input" class="form-input" value="${monthlyIncome}" min="1000000" step="100000" style="font-size: 1.1rem; font-weight: 700;">
          <button id="btn-recalculate" class="btn btn-primary">Hitung Ulang</button>
        </div>
      </div>

      <div class="stats-grid">
        <div class="stat-card" style="border-top: 4px solid var(--primary);">
          <div class="stat-info">
            <div class="stat-label">50% Kebutuhan Pokok (Needs)</div>
            <div class="stat-value" style="color: var(--primary);">Rp${needs.toLocaleString('id-ID')}</div>
            <div class="stat-desc">Belanja makan, kontrakan/cicilan rumah, utilitas, sekolah anak, transportasi wajib, dan BPJS.</div>
          </div>
        </div>

        <div class="stat-card" style="border-top: 4px solid var(--accent);">
          <div class="stat-info">
            <div class="stat-label">30% Keinginan (Wants)</div>
            <div class="stat-value" style="color: var(--accent);">Rp${wants.toLocaleString('id-ID')}</div>
            <div class="stat-desc">Makan di luar/kuliner, langganan streaming, rekreasi keluarga, baju baru, hobi, dan gadget.</div>
          </div>
        </div>

        <div class="stat-card" style="border-top: 4px solid var(--info);">
          <div class="stat-info">
            <div class="stat-label">20% Tabungan & Investasi (Savings)</div>
            <div class="stat-value" style="color: var(--info);">Rp${savings.toLocaleString('id-ID')}</div>
            <div class="stat-desc">Pembentukan dana darurat, investasi pendidikan anak jangka panjang, dan proteksi jiwa.</div>
          </div>
        </div>
      </div>

      <div style="background-color: #f8fafc; border-radius: var(--radius); padding: 1.25rem; border: 1px solid var(--border); margin-top: 1.5rem;">
        <h3 style="font-size: 1rem; font-weight: 700; margin-bottom: 0.5rem; color: var(--text-main);">💡 Tips Finansial Rumah Tangga:</h3>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.6;">
          Jika pengeluaran kebutuhan pokok keluarga saat ini masih melebihi 50%, prioritaskan menekan pos belanja impulsif atau mencari penghasilan sampingan tambahan (side-hustle). Jangan memangkas alokasi dana darurat menjadi 0%, karena cadangan likuiditas adalah benteng utama keluarga dari utang berbunga tinggi ketika terjadi musibah sakit atau perbaikan rumah mendadak.
        </p>
      </div>
    </div>
  `;
}

export function renderGoals(state) {
  const { goals } = state;

  return `
    <div class="card">
      <div class="card-header">
        <div>
          <h2 class="card-title">Target Tabungan & Dana Darurat Keluarga</h2>
          <p class="card-subtitle">Pemantauan progres pencapaian dana darurat dan sasaran keuangan jangka menengah</p>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 1.5rem;">
        ${goals.map(g => {
          const pct = Math.min(Math.round((g.current / g.target) * 100), 100);
          const remaining = g.target - g.current;

          return `
            <div style="background: #ffffff; border: 1px solid var(--border); border-radius: var(--radius); padding: 1.25rem; box-shadow: var(--shadow-sm);">
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.75rem;">
                <div>
                  <span class="category-badge" style="background-color: var(--info-light); color: var(--info); margin-bottom: 0.35rem;">
                    ${g.category}
                  </span>
                  <h3 style="font-size: 1.1rem; font-weight: 700; color: var(--text-main);">${g.title}</h3>
                </div>
                <span style="font-size: 1.25rem; font-weight: 800; color: var(--primary);">${pct}%</span>
              </div>

              <div class="progress-bar-bg" style="height: 10px; margin: 0.75rem 0;">
                <div class="progress-bar-fill" style="width: ${pct}%; background-color: var(--primary);"></div>
              </div>

              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">
                <span>Terkumpul: <strong style="color: var(--text-main);">Rp${g.current.toLocaleString('id-ID')}</strong></span>
                <span>Target: <strong>Rp${g.target.toLocaleString('id-ID')}</strong></span>
              </div>

              <div style="font-size: 0.8rem; background-color: #f8fafc; padding: 0.6rem 0.8rem; border-radius: 8px; border: 1px solid var(--border);">
                Kurang: <strong>Rp${remaining.toLocaleString('id-ID')}</strong> lagi • Target tercapai: <strong>${g.deadline}</strong>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}
