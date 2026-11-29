// HearthBudget: Default Household Financial State & Persistence
const STORAGE_KEY = 'hearth_budget_v1';

export const INITIAL_DATA = {
  household: {
    name: 'Miller Family Household',
    members: 'Jordan & Taylor',
    currency: '$',
    month: 'November 2026',
    monthlyIncome: 7450.00,
    incomeSources: [
      { name: 'Jordan - Primary Salary (Bi-weekly)', amount: 4400.00 },
      { name: 'Taylor - UX Design Consulting', amount: 3050.00 }
    ]
  },
  envelopes: [
    { id: 'env-1', name: 'Housing & Mortgage', allocated: 2150.00, spent: 2150.00, icon: '🏠', type: 'Needs' },
    { id: 'env-2', name: 'Groceries & Provisions', allocated: 850.00, spent: 638.40, icon: '🛒', type: 'Needs' },
    { id: 'env-3', name: 'Utilities & Connectivity', allocated: 420.00, spent: 382.15, icon: '⚡', type: 'Needs' },
    { id: 'env-4', name: 'Transportation & Fuel', allocated: 450.00, spent: 312.80, icon: '🚗', type: 'Needs' },
    { id: 'env-5', name: 'Healthcare & Wellness', allocated: 300.00, spent: 125.00, icon: '🩺', type: 'Needs' },
    { id: 'env-6', name: 'Dining Out & Weekends', allocated: 480.00, spent: 442.50, icon: '🍽️', type: 'Wants' },
    { id: 'env-7', name: 'Family & Children Activities', allocated: 400.00, spent: 310.00, icon: '🎨', type: 'Wants' },
    { id: 'env-8', name: 'Subscriptions & Streaming', allocated: 120.00, spent: 114.95, icon: '📺', type: 'Wants' },
    { id: 'env-9', name: 'Household Maintenance', allocated: 300.00, spent: 185.00, icon: '🔨', type: 'Needs' }
  ],
  bills: [
    { id: 'b-1', name: 'First National Mortgage', amount: 1820.00, dueDate: '2026-11-01', paid: true, autopay: true, category: 'Housing' },
    { id: 'b-2', name: 'Metro Electric & Power', amount: 148.50, dueDate: '2026-11-08', paid: true, autopay: true, category: 'Utilities' },
    { id: 'b-3', name: 'City Water & Waste Authority', amount: 84.20, dueDate: '2026-11-12', paid: true, autopay: false, category: 'Utilities' },
    { id: 'b-4', name: 'Fiber Gigabit Internet', amount: 79.99, dueDate: '2026-11-15', paid: true, autopay: true, category: 'Utilities' },
    { id: 'b-5', name: 'Family Auto Insurance (Geico)', amount: 186.00, dueDate: '2026-11-29', paid: false, autopay: false, category: 'Transportation' },
    { id: 'b-6', name: 'Health Insurance Premium HSA', amount: 260.00, dueDate: '2026-11-20', paid: true, autopay: true, category: 'Healthcare' },
    { id: 'b-7', name: 'Trash & Recycling Services', amount: 42.00, dueDate: '2026-11-25', paid: true, autopay: true, category: 'Utilities' },
    { id: 'b-8', name: 'Cloud & Media Subscriptions', amount: 54.96, dueDate: '2026-11-30', paid: false, autopay: true, category: 'Subscriptions' }
  ],
  savingsGoals: [
    { id: 'sg-1', name: '6-Month Emergency Reserve', target: 25000.00, current: 18850.00, monthlyTarget: 600.00, icon: '🛡️', color: '#10b981' },
    { id: 'sg-2', name: 'HVAC & Heat Pump Upgrade', target: 8500.00, current: 5420.00, monthlyTarget: 350.00, icon: '❄️', color: '#3b82f6' },
    { id: 'sg-3', name: 'National Parks Summer Trip', target: 3800.00, current: 3100.00, monthlyTarget: 250.00, icon: '🌲', color: '#f59e0b' }
  ],
  debts: [
    { id: 'd-1', name: 'Chase Sapphire Credit Card', balance: 1450.00, apr: 21.49, minPayment: 75.00, targetPayoff: '2027-01' },
    { id: 'd-2', name: 'Honda CR-V Auto Loan', balance: 8340.00, apr: 4.49, minPayment: 285.00, targetPayoff: '2028-06' },
    { id: 'd-3', name: 'Federal Student Loan Consolidation', balance: 13200.00, apr: 5.15, minPayment: 175.00, targetPayoff: '2030-04' }
  ],
  transactions: [
    { id: 'tx-1', date: '2026-11-27', desc: 'Costco Wholesale - Monthly Pantry & Paper Goods', category: 'Groceries & Provisions', amount: 214.50, type: 'expense' },
    { id: 'tx-2', date: '2026-11-26', desc: 'Thanksgiving Family Dinner - The Local Bistro', category: 'Dining Out & Weekends', amount: 168.20, type: 'expense' },
    { id: 'tx-3', date: '2026-11-25', desc: 'Shell Oil - Gas Station Refill (2 Cars)', category: 'Transportation & Fuel', amount: 78.40, type: 'expense' },
    { id: 'tx-4', date: '2026-11-24', desc: 'Trader Joe\'s - Fresh Produce & Dairy', category: 'Groceries & Provisions', amount: 92.15, type: 'expense' },
    { id: 'tx-5', date: '2026-11-23', desc: 'CVS Pharmacy - Prescription & Cold Care', category: 'Healthcare & Wellness', amount: 34.60, type: 'expense' },
    { id: 'tx-6', date: '2026-11-21', desc: 'Children Soccer League Winter Registration', category: 'Family & Children Activities', amount: 145.00, type: 'expense' },
    { id: 'tx-7', date: '2026-11-20', desc: 'Bi-Weekly Payroll Direct Deposit - Jordan', category: 'Income', amount: 2200.00, type: 'income' },
    { id: 'tx-8', date: '2026-11-19', desc: 'Home Depot - Furnace Filters & Weatherstripping', category: 'Household Maintenance', amount: 62.40, type: 'expense' },
    { id: 'tx-9', date: '2026-11-17', desc: 'Target - School Supplies & Kitchen Utensils', category: 'Family & Children Activities', amount: 84.50, type: 'expense' },
    { id: 'tx-10', date: '2026-11-15', desc: 'Whole Foods Market - Weekly Grocery Run', category: 'Groceries & Provisions', amount: 142.30, type: 'expense' },
    { id: 'tx-11', date: '2026-11-14', desc: 'Weekend Pizza Night & Gelato', category: 'Dining Out & Weekends', amount: 56.40, type: 'expense' },
    { id: 'tx-12', date: '2026-11-12', desc: 'Chevron Fuel Station', category: 'Transportation & Fuel', amount: 64.20, type: 'expense' },
    { id: 'tx-13', date: '2026-11-10', desc: 'Taylor - UX Design Milestone Payment (Client)', category: 'Income', amount: 3050.00, type: 'income' },
    { id: 'tx-14', date: '2026-11-08', desc: 'Metro Electric & Power - Utility Auto-debit', category: 'Utilities & Connectivity', amount: 148.50, type: 'expense' },
    { id: 'tx-15', date: '2026-11-06', desc: 'Bi-Weekly Payroll Direct Deposit - Jordan', category: 'Income', amount: 2200.00, type: 'income' },
    { id: 'tx-16', date: '2026-11-04', desc: 'Aldi - Baking Supplies & Staples', category: 'Groceries & Provisions', amount: 89.45, type: 'expense' },
    { id: 'tx-17', date: '2026-11-02', desc: 'Family Dental Clinic - Routine Cleaning Copay', category: 'Healthcare & Wellness', amount: 50.00, type: 'expense' },
    { id: 'tx-18', date: '2026-11-01', desc: 'First National Mortgage - Principal & Interest', category: 'Housing & Mortgage', amount: 1820.00, type: 'expense' },
    { id: 'tx-19', date: '2026-11-01', desc: 'HOA Dues - November Community Fee', category: 'Housing & Mortgage', amount: 330.00, type: 'expense' }
  ]
};

export class Store {
  constructor() {
    this.data = this.load();
  }

  load() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn('Storage unavailable, using defaults');
    }
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
    } catch (e) {
      console.warn('Failed to save to localStorage');
    }
  }

  reset() {
    this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
    this.save();
  }

  getTotals() {
    const income = Math.max(0, Number(this.data.household?.monthlyIncome) || 0);
    const envelopes = Array.isArray(this.data.envelopes) ? this.data.envelopes : [];
    const debts = Array.isArray(this.data.debts) ? this.data.debts : [];
    const savingsGoals = Array.isArray(this.data.savingsGoals) ? this.data.savingsGoals : [];

    const spent = envelopes.reduce((sum, e) => sum + Math.max(0, Number(e.spent) || 0), 0);
    const allocated = envelopes.reduce((sum, e) => sum + Math.max(0, Number(e.allocated) || 0), 0);
    const netSavings = income - spent;
    const savingsRate = income > 0 ? (netSavings / income) * 100 : 0;
    const totalDebt = debts.reduce((sum, d) => sum + Math.max(0, Number(d.balance) || 0), 0);
    const totalSavings = savingsGoals.reduce((sum, g) => sum + Math.max(0, Number(g.current) || 0), 0);
    const runwayMonths = spent > 0 ? (totalSavings / spent) : 0;

    // 50/30/20 breakdown
    const needsSpend = envelopes.filter(e => e.type === 'Needs').reduce((s, e) => s + Math.max(0, Number(e.spent) || 0), 0);
    const wantsSpend = envelopes.filter(e => e.type === 'Wants').reduce((s, e) => s + Math.max(0, Number(e.spent) || 0), 0);
    const savingsDebtAllocation = Math.max(0, netSavings);

    return {
      income,
      spent,
      allocated,
      netSavings,
      savingsRate,
      totalDebt,
      totalSavings,
      runwayMonths,
      needsSpend,
      wantsSpend,
      needsPct: income > 0 ? (needsSpend / income) * 100 : 0,
      wantsPct: income > 0 ? (wantsSpend / income) * 100 : 0,
      savingsPct: income > 0 ? (savingsDebtAllocation / income) * 100 : 0
    };
  }

  _nextTxId() {
    const txs = Array.isArray(this.data.transactions) ? this.data.transactions : [];
    let maxNum = 0;
    for (const t of txs) {
      const m = /^tx-(\d+)$/.exec(String(t.id || ''));
      if (m) maxNum = Math.max(maxNum, Number(m[1]));
    }
    return `tx-${maxNum + 1}`;
  }

  addTransaction(tx) {
    const amount = Math.max(0, Number(tx.amount) || 0);
    tx.id = this._nextTxId();
    tx.amount = amount;
    this.data.transactions.unshift(tx);

    // update envelope spent if expense
    if (tx.type === 'expense') {
      const env = this.data.envelopes.find(e => e.name === tx.category);
      if (env) {
        env.spent = Math.max(0, (Number(env.spent) || 0) + amount);
      }
    }
    this.save();
  }

  toggleBillPaid(billId) {
    const bill = this.data.bills.find(b => b.id === billId);
    if (bill) {
      bill.paid = !bill.paid;
      this.save();
    }
  }

  addSavingsDeposit(goalId, amount) {
    const safeAmount = Math.max(0, Number(amount) || 0);
    const goal = this.data.savingsGoals.find(g => g.id === goalId);
    if (goal && safeAmount > 0) {
      goal.current = Math.max(0, (Number(goal.current) || 0) + safeAmount);
      this.data.transactions.unshift({
        id: this._nextTxId(),
        date: '2026-11-28',
        desc: `Contribution to ${goal.name}`,
        category: 'Savings & Reserves',
        amount: safeAmount,
        type: 'expense'
      });
      this.save();
    }
  }

  updateEnvelopeCap(id, newAllocated) {
    const env = this.data.envelopes.find(e => e.id === id);
    if (env) {
      env.allocated = Math.max(0, Number(newAllocated) || 0);
      this.save();
    }
  }
}

export const store = new Store();
