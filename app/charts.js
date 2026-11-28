// Pure SVG Chart Generators (Zero external dependencies, 100% offline)

export function renderDoughnutChart(categories, size = 260) {
  const total = categories.reduce((sum, c) => sum + c.spent, 0);
  if (total <= 0) return '<div class="chart-empty">No expense data available</div>';

  const radius = size * 0.38;
  const innerRadius = size * 0.24;
  const cx = size / 2;
  const cy = size / 2;
  const strokeWidth = radius - innerRadius;
  const midRadius = innerRadius + strokeWidth / 2;
  const circumference = 2 * Math.PI * midRadius;

  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', 
    '#ec4899', '#06b6d4', '#f97316', '#64748b', '#14b8a6'
  ];

  let accumulatedAngle = 0;
  let paths = '';
  let legend = '<div class="chart-legend-grid">';

  categories.forEach((cat, idx) => {
    const fraction = cat.spent / total;
    const strokeDasharray = `${fraction * circumference} ${circumference}`;
    const strokeDashoffset = -accumulatedAngle * circumference;
    const color = colors[idx % colors.length];

    paths += `
      <circle cx="${cx}" cy="${cy}" r="${midRadius}" 
        fill="transparent" 
        stroke="${color}" 
        stroke-width="${strokeWidth}" 
        stroke-dasharray="${strokeDasharray}" 
        stroke-dashoffset="${strokeDashoffset}"
        class="chart-segment"
        data-cat="${cat.name}"
        data-val="$${cat.spent.toFixed(2)}"
        data-pct="${(fraction * 100).toFixed(1)}%">
        <title>${cat.name}: $${cat.spent.toFixed(2)} (${(fraction * 100).toFixed(1)}%)</title>
      </circle>
    `;

    legend += `
      <div class="legend-item">
        <span class="legend-swatch" style="background:${color}"></span>
        <span class="legend-name">${cat.icon} ${cat.name}</span>
        <span class="legend-val">$${cat.spent.toFixed(0)} <small>(${Math.round(fraction * 100)}%)</small></span>
      </div>
    `;

    accumulatedAngle += fraction;
  });

  legend += '</div>';

  const svg = `
    <div class="chart-wrapper">
      <div class="svg-container" style="width:${size}px; height:${size}px;">
        <svg viewBox="0 0 ${size} ${size}" class="donut-svg">
          ${paths}
          <text x="${cx}" y="${cy - 6}" text-anchor="middle" class="chart-center-sub">TOTAL SPENT</text>
          <text x="${cx}" y="${cy + 16}" text-anchor="middle" class="chart-center-val">$${total.toFixed(0)}</text>
        </svg>
      </div>
      ${legend}
    </div>
  `;

  return svg;
}

export function renderCashflowTrend(monthlyBudget, totalSpent, daysInMonth = 30, currentDay = 28) {
  const width = 640;
  const height = 220;
  const padLeft = 55;
  const padRight = 25;
  const padTop = 20;
  const padBottom = 35;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;
  const maxVal = Math.max(monthlyBudget * 1.05, totalSpent * 1.1, 5500);

  // Generate trend line points
  const dailyTargetPace = monthlyBudget / daysInMonth;
  
  // Budget ceiling target path
  const x0 = padLeft;
  const y0 = height - padBottom;
  const xEnd = padLeft + chartW;
  const yTargetEnd = height - padBottom - (monthlyBudget / maxVal) * chartH;

  // Simulate spending curve based on current transactions
  const pts = [{ x: x0, y: y0 }];
  let cumm = 0;
  const actualCurve = [0, 2150, 2200, 2290, 2370, 2520, 2550, 2700, 2760, 2850, 2980, 3100, 3250, 3350, 3490, 3620, 3700, 3850, 3990, 4100, 4220, 4350, 4420, 4560, 4650, 4780, 4820, 4820];
  
  for (let d = 1; d <= currentDay; d++) {
    const x = padLeft + (d / daysInMonth) * chartW;
    const val = actualCurve[Math.min(d, actualCurve.length - 1)] || totalSpent;
    const y = height - padBottom - (val / maxVal) * chartH;
    pts.push({ x, y, val });
  }

  const polylinePts = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `M ${x0},${y0} ` + pts.map(p => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') + ` L ${pts[pts.length - 1].x.toFixed(1)},${y0} Z`;

  // Grid lines
  let yAxis = '';
  for (let v = 1500; v <= maxVal; v += 1500) {
    const y = height - padBottom - (v / maxVal) * chartH;
    yAxis += `
      <line x1="${padLeft}" y1="${y}" x2="${width - padRight}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="3,3" />
      <text x="${padLeft - 8}" y="${y + 4}" text-anchor="end" class="chart-axis-label">$${(v/1000).toFixed(1)}k</text>
    `;
  }

  return `
    <div class="trend-chart-box">
      <div class="trend-chart-header">
        <div class="trend-title">Monthly Spending Velocity vs Target Pace</div>
        <div class="trend-badges">
          <span class="badge-legend target-legend">—— Target Budget Cap ($${monthlyBudget.toFixed(0)})</span>
          <span class="badge-legend actual-legend">—— Actual Cumulative Spend ($${totalSpent.toFixed(0)})</span>
        </div>
      </div>
      <svg viewBox="0 0 ${width} ${height}" class="trend-svg" preserveAspectRatio="xMidYMid meet">
        ${yAxis}
        <!-- X Axis -->
        <line x1="${padLeft}" y1="${height - padBottom}" x2="${width - padRight}" y2="${height - padBottom}" stroke="var(--border-strong)" />
        <text x="${padLeft}" y="${height - 12}" class="chart-axis-label">Day 1</text>
        <text x="${padLeft + chartW * 0.33}" y="${height - 12}" class="chart-axis-label">Day 10</text>
        <text x="${padLeft + chartW * 0.66}" y="${height - 12}" class="chart-axis-label">Day 20</text>
        <text x="${padLeft + chartW}" y="${height - 12}" class="chart-axis-label">Day 30</text>

        <!-- Target Budget Guideline -->
        <line x1="${x0}" y1="${y0}" x2="${xEnd}" y2="${yTargetEnd}" stroke="#64748b" stroke-width="2" stroke-dasharray="6,4" />

        <!-- Area Fill under curve -->
        <path d="${areaPath}" fill="url(#spendGrad)" opacity="0.25" />
        <defs>
          <linearGradient id="spendGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#10b981" />
            <stop offset="100%" stop-color="#10b981" stop-opacity="0" />
          </linearGradient>
        </defs>

        <!-- Actual Spending Line -->
        <polyline fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polylinePts}" />

        <!-- Current Day Dot -->
        <circle cx="${pts[pts.length - 1].x}" cy="${pts[pts.length - 1].y}" r="6" fill="#10b981" stroke="#0f172a" stroke-width="2" />
        <text x="${pts[pts.length - 1].x - 10}" y="${pts[pts.length - 1].y - 12}" class="chart-callout">$${totalSpent.toFixed(0)} (Day ${currentDay})</text>
      </svg>
    </div>
  `;
}
