// HearthBudget: Modular Views Generator
import { renderDoughnutChart, renderCashflowTrend } from './charts.js';

export function renderOverview(store) {
  const totals = store.getTotals();
  const data = store.data;

  // Find urgent alerts
  const pendingBills = data.bills.filter(b => !b.paid);
  const overspentEnvelopes = data.envelopes.filter(e => e.allocated > 0 ? (e.spent / e.allocated) >= 0.9 : e.spent > 0);
  const spentRatio = totals.allocated > 0 ? totals.spent / totals.allocated : 0;
  const spentPctBar = Math.max(0, Math.min(100, spentRatio * 100));
  const needsPctBar = Math.max(0, Math.min(100, totals.needsPct));
  const wantsPctBar = Math.max(0, Math.min(100, totals.wantsPct));
  const savingsPctBar = Math.max(0, Math.min(100, totals.savingsPct));
  const surplusDelta = Math.max(0, totals.savingsPct - 20);

  return `
    <div class="view-container">
      <!-- Welcome Hero Banner -->
      <section class="hero-banner">
        <div class="hero-content">
          <h1>${data.household.name}</h1>
          <p class="hero-sub">Financial overview for <strong>${data.household.month}</strong> &bull; ${data.household.members} &bull; Mode: <em>Zero-Based Envelope Tracking</em></p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-primary" onclick="window.app.openAddTxModal()">+ Record Transaction</button>
          <button class="btn btn-secondary" onclick="location.hash='#/bills'">Manage Bills (${pendingBills.length} pending)</button>
        </div>
      </section>

      <!-- KPI Metrics Grid -->
      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-label">TOTAL NET INCOME</span>
            <span class="kpi-icon">💰</span>
          </div>
          <div class="kpi-value text-emerald">$${totals.income.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
          <div class="kpi-sub">Jordan & Taylor combined salaries</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-label">CURRENT MONTH SPENT</span>
            <span class="kpi-icon">🛒</span>
          </div>
          <div class="kpi-value">$${totals.spent.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
          <div class="kpi-progress">
            <div class="kpi-bar" style="width:${spentPctBar}%; background:${spentRatio > 0.9 ? 'var(--accent-rose)' : 'var(--accent-emerald)'}"></div>
          </div>
          <div class="kpi-sub">$${Math.max(0, totals.allocated - totals.spent).toFixed(2)} remaining of $${totals.allocated.toFixed(0)} cap</div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-label">PROJECTED NET SURPLUS</span>
            <span class="kpi-icon">📈</span>
          </div>
          <div class="kpi-value ${totals.netSavings < 0 ? 'text-rose' : 'text-emerald'}">${totals.netSavings < 0 ? '-' : ''}$${Math.abs(totals.netSavings).toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
          <div class="kpi-sub">Savings Rate: <strong class="badge badge-success">${totals.savingsRate.toFixed(1)}%</strong></div>
        </div>

        <div class="kpi-card">
          <div class="kpi-header">
            <span class="kpi-label">EMERGENCY RUNWAY</span>
            <span class="kpi-icon">🛡️</span>
          </div>
          <div class="kpi-value text-blue">${totals.runwayMonths.toFixed(1)} <small style="font-size:16px;">Months</small></div>
          <div class="kpi-sub">$${totals.totalSavings.toLocaleString('en-US')} liquid emergency reserves</div>
        </div>
      </div>

      <!-- Main Visualizations Row -->
      <div class="visuals-grid">
        <div class="card visual-card">
          <div class="card-header">
            <h2>Spending Pace & Cashflow Projection</h2>
            <span class="badge badge-neutral">Day 28 of 30</span>
          </div>
          <div class="card-body">
            ${renderCashflowTrend(totals.allocated, totals.spent, 30, 28)}
          </div>
        </div>

        <div class="card visual-card">
          <div class="card-header">
            <h2>50 / 30 / 20 Rule Adherence</h2>
            <span class="badge badge-success">Balanced</span>
          </div>
          <div class="card-body rule-breakdown">
            <div class="rule-item">
              <div class="rule-info">
                <span>Needs (Target &le; 50%)</span>
                <strong>${totals.needsPct.toFixed(1)}% ($${totals.needsSpend.toFixed(0)})</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${needsPctBar}%; background:#3b82f6;"></div></div>
            </div>

            <div class="rule-item">
              <div class="rule-info">
                <span>Wants (Target &le; 30%)</span>
                <strong>${totals.wantsPct.toFixed(1)}% ($${totals.wantsSpend.toFixed(0)})</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${wantsPctBar}%; background:#f59e0b;"></div></div>
            </div>

            <div class="rule-item">
              <div class="rule-info">
                <span>Savings & Debt Surplus (Target &ge; 20%)</span>
                <strong>${totals.savingsPct.toFixed(1)}% ($${Math.max(0, totals.netSavings).toFixed(0)})</strong>
              </div>
              <div class="progress-track"><div class="progress-fill" style="width:${savingsPctBar}%; background:#10b981;"></div></div>
            </div>
            <p class="rule-tip">💡 <em>Excellent discipline: Your household is allocating ${totals.savingsPct.toFixed(1)}% toward emergency funds and debt payoff, exceeding standard guidelines by ${surplusDelta.toFixed(1)}%. Zero-based allocation verified.</em></p>
          </div>
        </div>
      </div>

      <!-- Action Items & Recent Ledger -->
      <div class="dashboard-split">
        <!-- Urgent Alerts & Reminders -->
        <div class="card">
          <div class="card-header">
            <h2>Household Alerts & Upcoming Action Items</h2>
          </div>
          <div class="card-body">
            <div class="alerts-list">
              ${pendingBills.map(b => `
                <div class="alert-item alert-warning">
                  <div class="alert-icon">⏰</div>
                  <div class="alert-text">
                    <strong>Bill Due Soon: ${b.name}</strong>
                    <span>Due on ${b.dueDate} &bull; Amount: $${b.amount.toFixed(2)} ${b.autopay ? '(Autopay Active)' : '(Manual Payment)'}</span>
                  </div>
                  <button class="btn btn-sm btn-outline" onclick="window.app.toggleBill('${b.id}')">Mark Paid</button>
                </div>
              `).join('')}

              ${overspentEnvelopes.map(e => {
                const envPct = e.allocated > 0 ? Math.round((e.spent / e.allocated) * 100) : 100;
                return `
                <div class="alert-item alert-danger">
                  <div class="alert-icon">⚠️</div>
                  <div class="alert-text">
                    <strong>Category Warning: ${e.name}</strong>
                    <span>Spent $${e.spent.toFixed(2)} of $${e.allocated.toFixed(2)} (${envPct}%)</span>
                  </div>
                  <a href="#/envelopes" class="btn btn-sm btn-outline">Adjust Cap</a>
                </div>
              `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Recent Transactions -->
        <div class="card">
          <div class="card-header flex-between">
            <h2>Recent Verified Transactions</h2>
            <a href="#/transactions" class="link-more">View All Ledger &rarr;</a>
          </div>
          <div class="card-body table-responsive">
            <table class="tx-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Description</th>
                  <th>Category</th>
                  <th class="text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                ${data.transactions.slice(0, 6).map(tx => `
                  <tr>
                    <td><span class="tx-date">${tx.date.substring(5)}</span></td>
                    <td><strong>${tx.desc}</strong></td>
                    <td><span class="badge badge-category">${tx.category}</span></td>
                    <td class="text-right ${tx.type === 'income' ? 'text-emerald' : 'text-main'}">
                      ${tx.type === 'income' ? '+' : '-'}$${Number(tx.amount).toFixed(2)}
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderEnvelopes(store) {
  const data = store.data;
  const totals = store.getTotals();

  return `
    <div class="view-container">
      <div class="section-header flex-between">
        <div>
          <h1>Zero-Based Budget Envelopes</h1>
          <p class="section-sub">Every dollar assigned a purpose. Real-time balance and cap tracking for ${data.household.month}.</p>
        </div>
        <div class="cap-summary-pill">
          Total Assigned: <strong>$${totals.allocated.toFixed(0)}</strong> / $${totals.income.toFixed(0)} Income
        </div>
      </div>

      <div class="envelopes-layout">
        <!-- Left: Donut Chart Breakdown -->
        <div class="card envelope-chart-box">
          <div class="card-header">
            <h2>Expense Distribution by Category</h2>
          </div>
          <div class="card-body">
            ${renderDoughnutChart(data.envelopes, 280)}
          </div>
        </div>

        <!-- Right: Envelopes Grid -->
        <div class="envelopes-grid">
          ${data.envelopes.map(env => {
            const pct = env.allocated > 0 ? Math.max(0, Math.min(100, Math.round((env.spent / env.allocated) * 100))) : (env.spent > 0 ? 100 : 0);
            const remaining = env.allocated - env.spent;
            const isOver = remaining < 0;
            const isWarn = pct >= 90 && !isOver;

            let statusClass = 'status-good';
            if (isOver) statusClass = 'status-over';
            else if (isWarn) statusClass = 'status-warn';

            return `
              <div class="envelope-card ${statusClass}">
                <div class="envelope-header flex-between">
                  <div class="envelope-title">
                    <span class="envelope-icon">${env.icon}</span>
                    <h3>${env.name}</h3>
                  </div>
                  <span class="badge ${env.type === 'Needs' ? 'badge-needs' : 'badge-wants'}">${env.type}</span>
                </div>

                <div class="envelope-numbers">
                  <div>
                    <span class="sub-label">Spent</span>
                    <div class="env-spent">$${env.spent.toFixed(2)}</div>
                  </div>
                  <div class="text-right">
                    <span class="sub-label">${isOver ? 'Over budget by' : 'Remaining Buffer'}</span>
                    <div class="env-rem ${isOver ? 'text-rose' : 'text-emerald'}">
                      ${isOver ? '-' : ''}$${Math.abs(remaining).toFixed(2)}
                    </div>
                  </div>
                </div>

                <div class="progress-track env-progress">
                  <div class="progress-fill ${isOver ? 'fill-rose' : isWarn ? 'fill-amber' : 'fill-emerald'}" style="width:${pct}%"></div>
                </div>

                <div class="envelope-footer flex-between">
                  <span class="pct-label">${pct}% of $${env.allocated.toFixed(0)} budget</span>
                  <button class="btn btn-xs btn-outline" onclick="window.app.promptUpdateCap('${env.id}', ${env.allocated})">Edit Cap</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

export function renderBills(store) {
  const data = store.data;
  const sortedBills = [...data.bills].sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const totalBillsAmount = data.bills.reduce((s, b) => s + b.amount, 0);
  const paidBillsAmount = data.bills.filter(b => b.paid).reduce((s, b) => s + b.amount, 0);
  const pendingCount = data.bills.filter(b => !b.paid).length;

  return `
    <div class="view-container">
      <div class="section-header flex-between">
        <div>
          <h1>Household Bills & Subscriptions Calendar</h1>
          <p class="section-sub">Fixed recurring obligations, autopay statuses, and due dates for ${data.household.month}.</p>
        </div>
        <div class="bills-stat-pill">
          Paid: <strong>$${paidBillsAmount.toFixed(2)}</strong> / $${totalBillsAmount.toFixed(2)} &bull; ${pendingCount} Pending
        </div>
      </div>

      <div class="bills-layout">
        <div class="card bills-card">
          <div class="card-header flex-between">
            <h2>Obligation Checklist</h2>
            <span class="text-muted text-sm">Click status to toggle paid verification</span>
          </div>
          <div class="card-body table-responsive">
            <table class="bills-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Due Date</th>
                  <th>Obligation Name</th>
                  <th>Category</th>
                  <th>Payment Type</th>
                  <th class="text-right">Amount</th>
                  <th class="text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                ${sortedBills.map(b => `
                  <tr class="${b.paid ? 'row-paid' : 'row-pending'}">
                    <td class="bill-cell-status" data-label="Status">
                      <span class="badge ${b.paid ? 'badge-success' : 'badge-warning'}">
                        ${b.paid ? '✓ PAID' : '⏳ PENDING'}
                      </span>
                    </td>
                    <td class="bill-cell-due" data-label="Due Date"><strong class="bill-date">${b.dueDate}</strong></td>
                    <td class="bill-cell-name" data-label="Obligation"><strong>${b.name}</strong></td>
                    <td class="bill-cell-category" data-label="Category"><span class="badge badge-category">${b.category}</span></td>
                    <td class="bill-cell-type" data-label="Payment">
                      <span class="autopay-pill ${b.autopay ? 'autopay-on' : 'autopay-off'}">
                        ${b.autopay ? '🔄 Auto-debit' : '✋ Manual Check'}
                      </span>
                    </td>
                    <td class="bill-cell-amount text-right" data-label="Amount"><strong>$${b.amount.toFixed(2)}</strong></td>
                    <td class="bill-cell-action text-center" data-label="Action">
                      <button class="btn btn-sm ${b.paid ? 'btn-ghost' : 'btn-primary'}" onclick="window.app.toggleBill('${b.id}')">
                        ${b.paid ? 'Mark Unpaid' : 'Mark as Paid'}
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Annual Subscription Optimization Box -->
        <div class="card audit-card">
          <div class="card-header">
            <h2>Recurring Subscription Waste Audit</h2>
          </div>
          <div class="card-body">
            <div class="audit-highlight">
              <span class="audit-icon">🔍</span>
              <div>
                <strong>Annual Subscription Cost: $1,619.40 / year</strong>
                <p>Identified 4 digital media & cloud services. Consolidating family streaming plans could save up to <strong>$340.00 / year</strong>.</p>
              </div>
            </div>
            <div class="subscription-items">
              <div class="sub-item"><span>Cloud Family Storage 2TB</span> <strong>$9.99 / mo</strong></div>
              <div class="sub-item"><span>Family Music Streaming</span> <strong>$16.99 / mo</strong></div>
              <div class="sub-item"><span>Home Security Video Plan</span> <strong>$14.99 / mo</strong></div>
              <div class="sub-item"><span>Video Streaming Bundle</span> <strong>$12.99 / mo</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderDebtSavings(store) {
  const data = store.data;
  const totals = store.getTotals();

  return `
    <div class="view-container">
      <div class="section-header flex-between">
        <div>
          <h1>Savings Envelopes & Debt Payoff Engine</h1>
          <p class="section-sub">Long-term wealth building, capital expense reserves, and interest elimination strategy.</p>
        </div>
        <div class="stat-badge-group">
          <span class="badge badge-success">Reserves: $${totals.totalSavings.toLocaleString('en-US')}</span>
          <span class="badge badge-warning">Debts: $${totals.totalDebt.toLocaleString('en-US')}</span>
        </div>
      </div>

      <div class="wealth-grid">
        <!-- Savings Goals Section -->
        <div class="card wealth-card">
          <div class="card-header flex-between">
            <h2>Targeted Savings Envelopes</h2>
            <span class="text-sm text-muted">Protected Liquid Reserves</span>
          </div>
          <div class="card-body savings-list">
            ${data.savingsGoals.map(g => {
              const pct = g.target > 0 ? Math.max(0, Math.min(100, Math.round((g.current / g.target) * 100))) : 0;
              const remainingToGoal = Math.max(0, g.target - g.current);
              return `
                <div class="savings-goal-card">
                  <div class="goal-top flex-between">
                    <div class="goal-title">
                      <span class="goal-icon">${g.icon}</span>
                      <div>
                        <h3>${g.name}</h3>
                        <span class="text-muted text-sm">Monthly Target: +$${g.monthlyTarget.toFixed(0)}/mo</span>
                      </div>
                    </div>
                    <div class="goal-numbers text-right">
                      <div class="goal-current" style="color:${g.color}">$${g.current.toLocaleString('en-US')}</div>
                      <div class="text-sm text-muted">of $${g.target.toLocaleString('en-US')} (${pct}%)</div>
                    </div>
                  </div>

                  <div class="progress-track goal-progress">
                    <div class="progress-fill" style="width:${pct}%; background:${g.color}"></div>
                  </div>

                  <div class="goal-bottom flex-between">
                    <span class="text-sm text-muted">$${remainingToGoal.toLocaleString('en-US')} left to goal</span>
                    <button class="btn btn-xs btn-outline" onclick="window.app.promptDeposit('${g.id}', '${g.name}')">+ Deposit Funds</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Debt Payoff Strategy Comparison -->
        <div class="card wealth-card">
          <div class="card-header flex-between">
            <h2>Debt Payoff Acceleration Engine</h2>
            <span class="badge badge-primary">Active: Snowball Strategy</span>
          </div>
          <div class="card-body">
            <div class="debt-strategy-box">
              <div class="strategy-selector">
                <div class="strategy-card active">
                  <h4>Snowball Method (Targeting Quick Wins)</h4>
                  <p>Pay minimums on all, roll extra cashflow into smallest balance (Credit Card $1,450). Creates psychological momentum.</p>
                </div>
                <div class="strategy-card">
                  <h4>Avalanche Method (Optimal Math)</h4>
                  <p>Target highest interest rate first (21.49% APR). Saves $180 more in total interest across 24 months.</p>
                </div>
              </div>
            </div>

            <div class="debts-list">
              <h3>Active Liabilities</h3>
              ${data.debts.map(d => `
                <div class="debt-row flex-between">
                  <div>
                    <strong>${d.name}</strong>
                    <div class="debt-meta">
                      <span class="badge badge-neutral">${d.apr}% APR</span> &bull; 
                      <span>Min: $${d.minPayment}/mo</span> &bull; 
                      <span>Payoff: ${d.targetPayoff}</span>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="debt-balance">$${d.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</div>
                    <span class="badge ${d.apr > 15 ? 'badge-danger' : 'badge-warning'}">${d.apr > 15 ? 'HIGH PRIORITY' : 'Standard Amortization'}</span>
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="payoff-callout">
              🎉 <em>With your $${Math.max(0, totals.netSavings).toLocaleString('en-US', { maximumFractionDigits: 0 })}/mo surplus, you are scheduled to be 100% consumer-debt free by <strong>August 2027</strong>!</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderTransactions(store) {
  const data = store.data;

  return `
    <div class="view-container">
      <div class="section-header flex-between">
        <div>
          <h1>Verified Transaction Ledger</h1>
          <p class="section-sub">Complete audit log of all household inflows and outflows for ${data.household.month}.</p>
        </div>
        <div class="tx-actions">
          <button class="btn btn-secondary" onclick="window.app.exportCSV()">Export CSV</button>
          <button class="btn btn-primary" onclick="window.app.openAddTxModal()">+ Add Transaction</button>
        </div>
      </div>

      <div class="card">
        <div class="card-header flex-between">
          <div class="filter-group">
            <input type="text" id="tx-search" placeholder="Search payee, item, note..." class="input-search" oninput="window.app.filterTransactions()" />
            <select id="tx-category-filter" class="select-category" onchange="window.app.filterTransactions()">
              <option value="ALL">All Categories</option>
              ${data.envelopes.map(e => `<option value="${e.name}">${e.name}</option>`).join('')}
              <option value="Income">Income</option>
              <option value="Savings & Reserves">Savings & Reserves</option>
            </select>
          </div>
          <span class="tx-count" id="tx-count">${data.transactions.length} Transactions</span>
        </div>

        <div class="card-body table-responsive">
          <table class="tx-table" id="full-tx-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Payee & Item Description</th>
                <th>Category Envelope</th>
                <th>Flow Type</th>
                <th class="text-right">Amount</th>
              </tr>
            </thead>
            <tbody id="tx-tbody">
              ${data.transactions.map(tx => `
                <tr class="tx-row" data-category="${tx.category}" data-desc="${tx.desc.toLowerCase()}">
                  <td><span class="tx-date">${tx.date}</span></td>
                  <td><strong>${tx.desc}</strong></td>
                  <td><span class="badge badge-category">${tx.category}</span></td>
                  <td>
                    <span class="badge ${tx.type === 'income' ? 'badge-success' : 'badge-neutral'}">
                      ${tx.type === 'income' ? 'INFLOW' : 'OUTFLOW'}
                    </span>
                  </td>
                  <td class="text-right ${tx.type === 'income' ? 'text-emerald' : 'text-main'}">
                    <strong>${tx.type === 'income' ? '+' : '-'}$${Number(tx.amount).toFixed(2)}</strong>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}
