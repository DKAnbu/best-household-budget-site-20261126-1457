// Modul Pembuatan Grafik SVG Murni (Tanpa Library Eksternal / Zero-Dependency)

export function renderDonutChart(categories, spentMap) {
  const size = 260;
  const strokeWidth = 36;
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;

  // Hitung total pengeluaran per kategori
  const validItems = categories.map(cat => ({
    name: cat.name,
    color: cat.color,
    amount: spentMap[cat.id] || 0
  })).filter(item => item.amount > 0);

  const totalSpent = validItems.reduce((acc, cur) => acc + cur.amount, 0);

  if (totalSpent === 0) {
    return `
      <div class="empty-box">
        <svg viewBox="0 0 100 100" width="120" height="120">
          <circle cx="50" cy="50" r="40" stroke="#e2e8f0" stroke-width="12" fill="none" />
        </svg>
        <p style="margin-top: 0.5rem; font-size: 0.85rem; color: #64748b;">Belum ada pengeluaran tercatat</p>
      </div>
    `;
  }

  let accumulatedPercent = 0;
  const segmentsSvg = validItems.map(item => {
    const percent = item.amount / totalSpent;
    const strokeDasharray = `${percent * circumference} ${circumference}`;
    const strokeDashoffset = -(accumulatedPercent * circumference);
    accumulatedPercent += percent;

    return `
      <circle
        cx="${center}"
        cy="${center}"
        r="${radius}"
        fill="transparent"
        stroke="${item.color}"
        stroke-width="${strokeWidth}"
        stroke-dasharray="${strokeDasharray}"
        stroke-dashoffset="${strokeDashoffset}"
        stroke-linecap="round"
        style="transition: stroke-dasharray 0.5s ease;"
      >
        <title>${item.name}: Rp${item.amount.toLocaleString('id-ID')} (${Math.round(percent * 100)}%)</title>
      </circle>
    `;
  }).join('');

  const formattedTotal = `Rp${(totalSpent / 1000000).toFixed(2)} jt`;

  return `
    <div style="display: flex; flex-direction: column; align-items: center; width: 100%;">
      <div style="position: relative; width: ${size}px; height: ${size}px;">
        <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" style="transform: rotate(-90deg); transform-origin: 50% 50%;">
          ${segmentsSvg}
        </svg>
        <div style="position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; pointer-events: none;">
          <span style="font-size: 0.75rem; color: #64748b; font-weight: 600;">TOTAL BELANJA</span>
          <span style="font-size: 1.25rem; font-weight: 700; color: #0f172a;">${formattedTotal}</span>
        </div>
      </div>
      <div class="donut-legend">
        ${validItems.map(item => `
          <div class="legend-item">
            <span class="legend-color" style="background-color: ${item.color};"></span>
            <span style="white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${item.name}">${item.name} (${Math.round((item.amount / totalSpent) * 100)}%)</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

export function renderBarComparisonChart(categories, spentMap) {
  // Urutkan kategori berdasarkan besaran anggaran
  const sorted = [...categories].sort((a, b) => b.budget - a.budget);

  const rows = sorted.map(cat => {
    const budget = cat.budget;
    const spent = spentMap[cat.id] || 0;
    const percent = Math.min(Math.round((spent / budget) * 100), 100);
    const isOver = spent > budget;
    const barColor = isOver ? '#dc2626' : (percent > 85 ? '#f59e0b' : cat.color);

    return `
      <div style="margin-bottom: 0.9rem;">
        <div style="display: flex; justify-content: space-between; font-size: 0.85rem; margin-bottom: 0.25rem;">
          <span style="font-weight: 600; display: flex; align-items: center; gap: 0.35rem;">
            <span>${cat.icon}</span> <span>${cat.name}</span>
          </span>
          <span style="color: ${isOver ? '#dc2626' : '#64748b'}; font-weight: 500;">
            Rp${spent.toLocaleString('id-ID')} / Rp${budget.toLocaleString('id-ID')}
            <strong style="margin-left: 0.35rem; color: ${barColor};">(${Math.round((spent / budget) * 100)}%)</strong>
          </span>
        </div>
        <div class="progress-bar-bg" style="height: 10px;">
          <div class="progress-bar-fill" style="width: ${percent}%; background-color: ${barColor};"></div>
        </div>
      </div>
    `;
  }).join('');

  return `<div style="width: 100%;">${rows}</div>`;
}
