// AnggaranKu Main Client Entry Point & Controller (Vanilla ES Module)

import {
  INITIAL_CATEGORIES,
  INITIAL_TRANSACTIONS,
  INITIAL_SAVING_GOALS,
  STORAGE_KEY_CATEGORIES,
  STORAGE_KEY_TRANSACTIONS,
  STORAGE_KEY_GOALS
} from './data.js';

import {
  renderDashboard,
  renderBudget,
  renderTransactions,
  renderCalculator,
  renderGoals
} from './views.js';

class BudgetApp {
  constructor() {
    this.state = {
      categories: this.loadFromStorage(STORAGE_KEY_CATEGORIES, INITIAL_CATEGORIES),
      transactions: this.loadFromStorage(STORAGE_KEY_TRANSACTIONS, INITIAL_TRANSACTIONS),
      goals: this.loadFromStorage(STORAGE_KEY_GOALS, INITIAL_SAVING_GOALS),
      currentTab: 'dashboard',
      selectedMonth: '2026-11',
      filterCategory: 'all',
      calculatorIncome: 8500000
    };

    this.contentEl = document.getElementById('app-content');
    this.navLinks = document.querySelectorAll('.nav-link');
    this.modalEl = document.getElementById('transaction-modal');
    this.formEl = document.getElementById('transaction-form');
    this.categorySelect = document.getElementById('tx-category');

    this.init();
  }

  loadFromStorage(key, fallback) {
    try {
      const saved = localStorage.getItem(key);
      if (saved) return JSON.parse(saved);
    } catch {
      // Abaikan bila di lingkungan tanpa akses localStorage
    }
    return fallback;
  }

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY_CATEGORIES, JSON.stringify(this.state.categories));
      localStorage.setItem(STORAGE_KEY_TRANSACTIONS, JSON.stringify(this.state.transactions));
      localStorage.setItem(STORAGE_KEY_GOALS, JSON.stringify(this.state.goals));
    } catch {
      // Abaikan bila storage penuh / disable
    }
  }

  init() {
    this.setupEventListeners();
    this.populateCategoryOptions();
    this.handleRouting();

    // Default tanggal transaksi hari ini
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('tx-date');
    if (dateInput) dateInput.value = today;
  }

  setupEventListeners() {
    // Hash change routing
    window.addEventListener('hashchange', () => this.handleRouting());

    // Navigasi link tabs
    this.navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const tab = link.getAttribute('data-tab');
        if (tab) {
          this.setActiveTab(tab);
        }
      });
    });

    // Buka Modal Tambah Transaksi
    const btnAdd = document.getElementById('btn-add-transaction');
    if (btnAdd) {
      btnAdd.addEventListener('click', () => this.openModal());
    }

    // Tutup Modal
    const btnClose = document.getElementById('modal-close');
    const btnCancel = document.getElementById('btn-cancel-modal');
    if (btnClose) btnClose.addEventListener('click', () => this.closeModal());
    if (btnCancel) btnCancel.addEventListener('click', () => this.closeModal());

    // Submit Transaksi Baru
    if (this.formEl) {
      this.formEl.addEventListener('submit', (e) => this.handleSubmitTransaction(e));
    }

    // Toggle tampilan pilihan kategori saat jenis transaksi berubah
    const txTypeSelect = document.getElementById('tx-type');
    if (txTypeSelect) {
      txTypeSelect.addEventListener('change', (e) => {
        const catGroup = document.getElementById('category-group');
        if (catGroup) {
          if (e.target.value === 'income') {
            catGroup.style.display = 'none';
          } else {
            catGroup.style.display = 'block';
          }
        }
      });
    }

    // Listener interaktif dalam kontainer konten (Event Delegation)
    this.contentEl.addEventListener('click', (e) => {
      const target = e.target;
      if (target && target.classList.contains('btn-delete-tx')) {
        const txId = target.getAttribute('data-id');
        this.deleteTransaction(txId);
      }
      if (target && target.id === 'btn-recalculate') {
        const incInput = document.getElementById('calc-income-input');
        if (incInput) {
          const val = parseFloat(incInput.value) || 8500000;
          this.state.calculatorIncome = val;
          this.render();
        }
      }
    });

    this.contentEl.addEventListener('change', (e) => {
      const target = e.target;
      if (target && target.id === 'filter-category') {
        this.state.filterCategory = target.value;
        this.render();
      }
    });
  }

  populateCategoryOptions() {
    if (!this.categorySelect) return;
    this.categorySelect.innerHTML = this.state.categories.map(c => `
      <option value="${c.id}">${c.icon} ${c.name}</option>
    `).join('');
  }

  handleRouting() {
    const hash = window.location.hash.replace('#', '') || 'dashboard';
    this.setActiveTab(hash);
  }

  setActiveTab(tabName) {
    this.state.currentTab = tabName;
    this.navLinks.forEach(link => {
      if (link.getAttribute('data-tab') === tabName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
    this.render();
  }

  render() {
    const tab = this.state.currentTab;
    if (tab === 'dashboard') {
      this.contentEl.innerHTML = renderDashboard(this.state);
    } else if (tab === 'budget') {
      this.contentEl.innerHTML = renderBudget(this.state);
    } else if (tab === 'transactions') {
      this.contentEl.innerHTML = renderTransactions(this.state, this.state.filterCategory);
    } else if (tab === 'calculator') {
      this.contentEl.innerHTML = renderCalculator(this.state.calculatorIncome);
    } else if (tab === 'goals') {
      this.contentEl.innerHTML = renderGoals(this.state);
    } else {
      this.contentEl.innerHTML = renderDashboard(this.state);
    }
  }

  openModal() {
    if (this.modalEl) {
      this.modalEl.classList.remove('hidden');
      this.modalEl.setAttribute('aria-hidden', 'false');
    }
  }

  closeModal() {
    if (this.modalEl) {
      this.modalEl.classList.add('hidden');
      this.modalEl.setAttribute('aria-hidden', 'true');
      this.formEl.reset();
      const today = new Date().toISOString().split('T')[0];
      const dateInput = document.getElementById('tx-date');
      if (dateInput) dateInput.value = today;
    }
  }

  handleSubmitTransaction(e) {
    e.preventDefault();
    const type = document.getElementById('tx-type').value;
    const date = document.getElementById('tx-date').value;
    const categoryId = document.getElementById('tx-category').value;
    const amount = parseFloat(document.getElementById('tx-amount').value);
    const note = document.getElementById('tx-note').value.trim();

    if (!amount || amount <= 0 || !note) {
      alert('Harap masukkan nominal dan catatan transaksi dengan benar.');
      return;
    }

    const newTx = {
      id: 'tx-' + Date.now(),
      date,
      type,
      categoryId: type === 'income' ? 'income' : categoryId,
      amount,
      note
    };

    this.state.transactions.push(newTx);
    this.saveState();
    this.closeModal();
    this.render();
  }

  deleteTransaction(id) {
    if (confirm('Apakah Anda yakin ingin menghapus catatan transaksi ini?')) {
      this.state.transactions = this.state.transactions.filter(t => t.id !== id);
      this.saveState();
      this.render();
    }
  }
}

// Inisialisasi saat DOM siap
window.addEventListener('DOMContentLoaded', () => {
  window.anggaranApp = new BudgetApp();
});
