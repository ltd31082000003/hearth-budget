// HearthBudget: App Entrypoint & Router
import { store } from './data.js';
import { renderOverview, renderEnvelopes, renderBills, renderDebtSavings, renderTransactions } from './views.js';

class App {
  constructor() {
    this.store = store;
    this.appEl = document.getElementById('app');
    this.modalEl = document.getElementById('modal-overlay');
    this.toastContainer = document.getElementById('toast-container');
    
    window.addEventListener('hashchange', () => this.route());
  }

  init() {
    this.route();
    this.setupModalEvents();
  }

  route() {
    const hash = window.location.hash || '#/overview';
    this.updateNav(hash);

    if (hash === '#/' || hash === '#/overview') {
      this.appEl.innerHTML = renderOverview(this.store);
    } else if (hash === '#/envelopes') {
      this.appEl.innerHTML = renderEnvelopes(this.store);
    } else if (hash === '#/bills') {
      this.appEl.innerHTML = renderBills(this.store);
    } else if (hash === '#/debt-savings' || hash === '#/goals') {
      this.appEl.innerHTML = renderDebtSavings(this.store);
    } else if (hash === '#/transactions') {
      this.appEl.innerHTML = renderTransactions(this.store);
    } else {
      this.appEl.innerHTML = renderOverview(this.store);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  updateNav(hash) {
    document.querySelectorAll('.nav-link').forEach(link => {
      const href = link.getAttribute('href');
      if (href === hash || (hash === '#/' && href === '#/overview')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    this.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 2800);
  }

  toggleBill(billId) {
    this.store.toggleBillPaid(billId);
    this.showToast('Bill status updated');
    this.route();
  }

  openAddTxModal() {
    const selectOptions = this.store.data.envelopes.map(e => `<option value="${e.name}">${e.name}</option>`).join('');
    
    document.getElementById('modal-title').innerText = 'Record New Transaction';
    document.getElementById('modal-body-content').innerHTML = `
      <form id="add-tx-form" onsubmit="event.preventDefault(); window.app.submitAddTx();">
        <div class="form-group">
          <label>Date</label>
          <input type="date" id="tx-date" class="form-control" required value="${new Date().toISOString().split('T')[0]}" />
        </div>
        <div class="form-group">
          <label>Description / Payee</label>
          <input type="text" id="tx-desc" class="form-control" placeholder="e.g. Trader Joe's, Gas station, Dinner..." required />
        </div>
        <div class="form-group">
          <label>Category Envelope</label>
          <select id="tx-cat" class="form-control">
            ${selectOptions}
            <option value="Income">Salary / Income</option>
            <option value="Savings & Reserves">Savings & Reserves</option>
          </select>
        </div>
        <div class="form-group">
          <label>Type</label>
          <select id="tx-type" class="form-control">
            <option value="expense">Expense (Outflow)</option>
            <option value="income">Income (Inflow)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Amount ($ USD)</label>
          <input type="number" step="0.01" min="0.01" id="tx-amount" class="form-control" placeholder="0.00" required />
        </div>
      </form>
    `;

    document.getElementById('modal-btn-confirm').innerText = 'Save Transaction';
    document.getElementById('modal-btn-confirm').onclick = () => this.submitAddTx();
    this.modalEl.classList.add('open');
  }

  submitAddTx() {
    const date = document.getElementById('tx-date').value;
    const desc = document.getElementById('tx-desc').value;
    const category = document.getElementById('tx-cat').value;
    const type = document.getElementById('tx-type').value;
    const amount = parseFloat(document.getElementById('tx-amount').value);

    if (!desc || isNaN(amount) || amount <= 0) {
      alert('Please fill in valid transaction details');
      return;
    }

    this.store.addTransaction({ date, desc, category, type, amount });
    this.closeModal();
    this.showToast(`Transaction added: $${amount.toFixed(2)} (${desc})`);
    this.route();
  }

  promptUpdateCap(envId, currentCap) {
    const env = this.store.data.envelopes.find(e => e.id === envId);
    if (!env) return;

    document.getElementById('modal-title').innerText = `Edit Cap: ${env.name}`;
    document.getElementById('modal-body-content').innerHTML = `
      <div class="form-group">
        <label>Monthly Spending Cap ($ USD)</label>
        <input type="number" step="10" min="0" id="env-new-cap" class="form-control" value="${currentCap}" />
        <small class="text-muted" style="margin-top:4px;">Currently spent: $${env.spent.toFixed(2)}</small>
      </div>
    `;

    document.getElementById('modal-btn-confirm').innerText = 'Update Cap';
    document.getElementById('modal-btn-confirm').onclick = () => {
      const val = parseFloat(document.getElementById('env-new-cap').value);
      if (!isNaN(val) && val >= 0) {
        this.store.updateEnvelopeCap(envId, val);
        this.closeModal();
        this.showToast(`${env.name} cap updated to $${val.toFixed(0)}`);
        this.route();
      }
    };
    this.modalEl.classList.add('open');
  }

  promptDeposit(goalId, goalName) {
    document.getElementById('modal-title').innerText = `Deposit to ${goalName}`;
    document.getElementById('modal-body-content').innerHTML = `
      <div class="form-group">
        <label>Contribution Amount ($ USD)</label>
        <input type="number" step="25" min="1" id="deposit-amount" class="form-control" value="250" />
      </div>
    `;

    document.getElementById('modal-btn-confirm').innerText = 'Confirm Deposit';
    document.getElementById('modal-btn-confirm').onclick = () => {
      const val = parseFloat(document.getElementById('deposit-amount').value);
      if (!isNaN(val) && val > 0) {
        this.store.addSavingsDeposit(goalId, val);
        this.closeModal();
        this.showToast(`Deposited $${val.toFixed(2)} into ${goalName}`);
        this.route();
      }
    };
    this.modalEl.classList.add('open');
  }

  filterTransactions() {
    const search = (document.getElementById('tx-search')?.value || '').toLowerCase();
    const category = document.getElementById('tx-category-filter')?.value || 'ALL';
    const rows = document.querySelectorAll('#tx-tbody .tx-row');
    let visible = 0;

    rows.forEach(r => {
      const rowCat = r.getAttribute('data-category');
      const rowDesc = r.getAttribute('data-desc');

      const matchCat = (category === 'ALL' || rowCat === category);
      const matchSearch = (!search || rowDesc.includes(search));

      if (matchCat && matchSearch) {
        r.style.display = '';
        visible++;
      } else {
        r.style.display = 'none';
      }
    });

    const countEl = document.getElementById('tx-count');
    if (countEl) countEl.innerText = `${visible} Transactions Shown`;
  }

  exportCSV() {
    const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
    const rows = this.store.data.transactions.map(t => [
      t.date,
      `"${t.desc.replace(/"/g, '""')}"`,
      `"${t.category}"`,
      t.type,
      t.amount.toFixed(2)
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `hearth_budget_ledger_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    this.showToast('Ledger exported to CSV');
  }

  closeModal() {
    this.modalEl.classList.remove('open');
  }

  setupModalEvents() {
    document.getElementById('modal-btn-cancel').onclick = () => this.closeModal();
    this.modalEl.onclick = (e) => {
      if (e.target === this.modalEl) this.closeModal();
    };
  }
}

window.app = new App();
window.addEventListener('DOMContentLoaded', () => window.app.init());
