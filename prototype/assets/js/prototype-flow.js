/**
 * UD Pulung Admin — Prototype Flow Engine
 * Menghubungkan 17 layar Stitch menjadi alur prototype interaktif yang terstruktur.
 */
(function () {
  'use strict';

  const AUTH_KEY = 'ud_pulung_auth';
  const KB_KEY = 'ud_pulung_kb_custom';
  const SVC_KEY = 'ud_pulung_svc_custom';
  const PRD_KEY = 'ud_pulung_prd_custom';
  const ORDER_STATUS_KEY = 'ud_pulung_order_statuses';
  const SETTINGS_KEY = 'ud_pulung_settings';

  const ROUTE_MAP = {
    '#login': '../auth/login.html',
    '#overview': '../dashboard/overview.html',
    '#percakapan': '../percakapan/index.html',
    '#percakapan-status': '../percakapan/status.html',
    '#knowledge-base': '../knowledge-base/index.html',
    '#knowledge-base-form': '../knowledge-base/form.html?mode=create',
    '#layanan': '../layanan/index.html',
    '#produk': '../produk/index.html',
    '#pesanan': '../pesanan/index.html',
    '#pesanan-form': '../pesanan/form.html',
    '#pesanan-detail': '../pesanan/detail.html?id=ORD-0165',
    '#pembayaran': '../pembayaran/index.html',
    '#pembayaran-form': '../pembayaran/form.html',
    '#faq': '../faq/index.html',
    '#faq-form': '../faq/form.html',
    '#analitik': '../analitik/index.html',
    '#pengguna': '../pengguna/index.html',
    '#pengguna-form': '../pengguna/form.html',
    '#pengaturan': '../pengaturan/index.html',
    '#whatsapp-integrasi': '../pengaturan/whatsapp.html',
    '#profil': '../profil/index.html',
    '#empty-state': '../empty-state/index.html',
    '#activity-log': '../aktivitas/index.html'
  };

  function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(AUTH_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function setSession(user) {
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(user));
  }

  function clearSession() {
    sessionStorage.removeItem(AUTH_KEY);
  }

  function detectCurrentPage() {
    const path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    if (path.endsWith('/auth/login.html')) return 'login';
    if (path.endsWith('/dashboard/overview.html')) return 'overview';
    if (path.endsWith('/percakapan/index.html')) return 'percakapan';
    if (path.endsWith('/percakapan/status.html')) return 'percakapan-status';
    if (path.endsWith('/knowledge-base/index.html')) return 'kb-list';
    if (path.endsWith('/knowledge-base/form.html')) return 'kb-form';
    if (path.endsWith('/layanan/index.html')) return 'layanan-list';
    if (path.endsWith('/layanan/form.html')) return 'layanan-form';
    if (path.endsWith('/produk/index.html')) return 'produk-list';
    if (path.endsWith('/produk/form.html')) return 'produk-form';
    if (path.endsWith('/pesanan/index.html')) return 'pesanan-list';
    if (path.endsWith('/pesanan/form.html')) return 'pesanan-form';
    if (path.endsWith('/pesanan/detail.html')) return 'pesanan-detail';
    if (path.endsWith('/pembayaran/index.html')) return 'pembayaran-list';
    if (path.endsWith('/pembayaran/form.html')) return 'pembayaran-form';
    if (path.endsWith('/faq/index.html')) return 'faq';
    if (path.endsWith('/faq/form.html')) return 'faq-form';
    if (path.endsWith('/analitik/index.html')) return 'analitik';
    if (path.endsWith('/pengguna/index.html')) return 'pengguna';
    if (path.endsWith('/pengguna/form.html')) return 'pengguna-form';
    if (path.endsWith('/pengaturan/index.html')) return 'pengaturan';
    if (path.endsWith('/pengaturan/whatsapp.html')) return 'whatsapp-integrasi';
    if (path.endsWith('/profil/index.html')) return 'profil';
    if (path.endsWith('/empty-state/index.html')) return 'empty-state';
    if (path.endsWith('/aktivitas/index.html')) return 'aktivitas-list';
    if (path.endsWith('/aktivitas/detail.html')) return 'aktivitas-detail';
    return 'unknown';
  }

  // --- Toast Notification System ---
  function ensureToastContainer() {
    let container = document.getElementById('ud-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'ud-toast-container';
      container.setAttribute('aria-live', 'polite');
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0';
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type = 'success') {
    const container = ensureToastContainer();
    const styles = {
      success: 'bg-success text-on-success border-success',
      info: 'bg-light-inverse-surface text-light-inverse-on-surface border-light-outline',
      warning: 'bg-warning text-on-warning border-warning',
      error: 'bg-light-error text-light-on-error border-light-error'
    };
    const icons = {
      success: 'check_circle',
      info: 'info',
      warning: 'warning',
      error: 'error'
    };

    const toast = document.createElement('div');
    toast.className = `ud-toast-enter pointer-events-auto flex items-start gap-2.5 px-4 py-3 rounded-md border shadow-sm ${styles[type] || styles.info}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `
      <span class="material-symbols-outlined text-title-md shrink-0 mt-0.5" aria-hidden="true">${icons[type] || 'info'}</span>
      <p class="font-body text-body-md flex-1">${escapeHtml(message)}</p>
      <button type="button" aria-label="Tutup notifikasi" class="opacity-80 hover:opacity-100 shrink-0">
        <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
      </button>
    `;
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => toast.remove());
    container.appendChild(toast);
    setTimeout(() => {
      if (toast.parentNode) toast.remove();
    }, 3600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // --- Confirmation Modal (PRD §6.3) ---
  function showConfirmModal({ title, message, confirmLabel = 'Ya, Hapus', onConfirm }) {
    const existing = document.getElementById('ud-confirm-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'ud-confirm-modal';
    overlay.className = 'fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-4';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.innerHTML = `
      <div class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md max-w-md w-full p-6 flex flex-col gap-4">
        <div class="flex items-start gap-3">
          <div class="w-10 h-10 rounded-full bg-light-error-container text-light-on-error-container flex items-center justify-center shrink-0">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">delete_forever</span>
          </div>
          <div>
            <h3 class="font-headline text-headline-sm text-light-on-surface">${escapeHtml(title)}</h3>
            <p class="font-body text-body-md text-light-on-surface-variant mt-1">${escapeHtml(message)}</p>
          </div>
        </div>
        <div class="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant">
          <button type="button" data-modal-cancel class="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md">Batal</button>
          <button type="button" data-modal-confirm class="px-4 py-2 rounded bg-light-error text-light-on-error hover:opacity-95 font-label text-label-md">${escapeHtml(confirmLabel)}</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.querySelector('[data-modal-cancel]').addEventListener('click', close);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('[data-modal-confirm]').addEventListener('click', () => {
      close();
      if (typeof onConfirm === 'function') onConfirm();
    });
  }

  // --- Form Modal Helper ---
  function showFormModal({ title, fields, submitLabel = 'Simpan', onSubmit }) {
    const existing = document.getElementById('ud-form-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'ud-form-modal';
    overlay.className = 'fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-4';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');

    const fieldsHtml = fields.map((f) => {
      if (f.type === 'select') {
        const opts = f.options.map((o) => `<option value="${escapeHtml(o.value)}" ${o.value === f.value ? 'selected' : ''}>${escapeHtml(o.label)}</option>`).join('');
        return `
          <div>
            <label for="modal-${f.name}" class="block font-label text-label-md text-light-on-surface mb-1">${escapeHtml(f.label)}</label>
            <select id="modal-${f.name}" name="${escapeHtml(f.name)}" class="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none">${opts}</select>
          </div>
        `;
      }
      if (f.type === 'textarea') {
        return `
          <div>
            <label for="modal-${f.name}" class="block font-label text-label-md text-light-on-surface mb-1">${escapeHtml(f.label)}</label>
            <textarea id="modal-${f.name}" name="${escapeHtml(f.name)}" rows="3" placeholder="${escapeHtml(f.placeholder || '')}" class="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none">${escapeHtml(f.value || '')}</textarea>
          </div>
        `;
      }
      return `
        <div>
          <label for="modal-${f.name}" class="block font-label text-label-md text-light-on-surface mb-1">${escapeHtml(f.label)}</label>
          <input id="modal-${f.name}" name="${escapeHtml(f.name)}" type="${escapeHtml(f.type || 'text')}" value="${escapeHtml(f.value || '')}" placeholder="${escapeHtml(f.placeholder || '')}" class="w-full px-3 py-2 rounded bg-light-surface-container-low border border-light-outline-variant text-body-md text-light-on-surface focus:bg-light-surface-container-lowest focus:border-light-primary focus:outline-none">
        </div>
      `;
    }).join('');

    overlay.innerHTML = `
      <form class="bg-light-surface-container-lowest border border-light-outline-variant rounded-md max-w-lg w-full p-6 flex flex-col gap-4">
        <div class="flex items-center justify-between pb-3 border-b border-light-outline-variant">
          <h3 class="font-headline text-headline-sm text-light-on-surface">${escapeHtml(title)}</h3>
          <button type="button" data-modal-cancel aria-label="Tutup modal" class="w-8 h-8 rounded inline-flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container">
            <span class="material-symbols-outlined text-title-md" aria-hidden="true">close</span>
          </button>
        </div>
        <div class="flex flex-col gap-3">${fieldsHtml}</div>
        <div class="flex items-center justify-end gap-2 pt-3 border-t border-light-outline-variant">
          <button type="button" data-modal-cancel class="px-4 py-2 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low font-label text-label-md">Batal</button>
          <button type="submit" class="px-4 py-2 rounded bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md">${escapeHtml(submitLabel)}</button>
        </div>
      </form>
    `;
    document.body.appendChild(overlay);

    const close = () => overlay.remove();
    overlay.querySelectorAll('[data-modal-cancel]').forEach((b) => b.addEventListener('click', close));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    const form = overlay.querySelector('form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = {};
      fields.forEach((f) => {
        const el = form.querySelector(`[name="${f.name}"]`);
        data[f.name] = el ? el.value.trim() : '';
      });
      const missing = fields.find((f) => f.required && !data[f.name]);
      if (missing) {
        showToast(`Kolom "${missing.label}" wajib diisi.`, 'error');
        return;
      }
      close();
      if (typeof onSubmit === 'function') onSubmit(data);
    });
  }

  // --- CSV Download Helper ---
  function downloadCsv(filename, rows) {
    const csv = rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  }

  // --- Auth Guard & Global Navigation Wiring ---
  function enforceAuth(page) {
    if (page === 'login') return true;
    const isDemo = getQueryParam('demo') === '1';
    let session = getSession();
    if (!session && isDemo) {
      session = {
        identity: 'rina.admin@udpulung.id',
        name: 'Rina Kusuma',
        role: 'Admin',
        initials: 'RK',
        loginAt: new Date().toISOString()
      };
      setSession(session);
    }
    if (!session) {
      window.location.replace('../auth/login.html?reason=auth_required');
      return false;
    }
    return true;
  }

  function wireNavigationAndHeader(page) {
    // 1. Map all #hash links to real prototype pages
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      const hash = anchor.getAttribute('href');
      if (ROUTE_MAP[hash]) {
        anchor.setAttribute('href', ROUTE_MAP[hash]);
      }
    });

    // 2. Add quick link to Riwayat Log Aktivitas & Prototype Hub in sidebar footer
    const sidebar = document.getElementById('app-sidebar');
    if (sidebar) {
      const footerBox = sidebar.querySelector('div.border-t > div');
      if (footerBox && !footerBox.querySelector('[data-flow-log-link]')) {
        const extraLinks = document.createElement('div');
        extraLinks.className = 'mt-2 pt-2 border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-2';
        extraLinks.innerHTML = `
          <a data-flow-log-link href="../aktivitas/index.html" class="font-label text-label-sm text-light-primary hover:underline">Log Aktivitas</a>
          <a href="../chatbot/index.html" class="font-label text-label-sm text-light-secondary hover:underline">Uji Chatbot</a>
          <a href="../../../index.html" class="font-label text-label-sm text-light-on-surface-variant hover:text-light-on-surface">Hub</a>
        `;
        footerBox.appendChild(extraLinks);
      }
    }

    // 3. Sync Header Admin Profile
    const session = getSession();
    if (session) {
      const header = document.querySelector('header');
      if (header) {
        header.querySelectorAll('p').forEach((p) => {
          if (p.textContent.trim() === 'Rina Kusuma') p.textContent = session.name;
          if (p.textContent.trim() === 'Admin') p.textContent = session.role;
        });
        const avatar = Array.from(header.querySelectorAll('div')).find((d) => d.textContent.trim() === 'RK');
        if (avatar) avatar.textContent = session.initials;
      }
    }

    // 4. Logout Button
    document.querySelectorAll('button').forEach((btn) => {
      if (btn.textContent.includes('Keluar')) {
        btn.addEventListener('click', () => {
          clearSession();
          window.location.href = '../auth/login.html?reason=logged_out';
        });
      }
    });

    // 5. Notification Bell Popover
    const notifBtn = document.querySelector('button[aria-label="Notifikasi sistem"]');
    if (notifBtn && notifBtn.parentElement) {
      notifBtn.parentElement.classList.add('relative');
      notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        let pop = document.getElementById('ud-notif-popover');
        if (pop) {
          pop.remove();
          return;
        }
        pop = document.createElement('div');
        pop.id = 'ud-notif-popover';
        pop.className = 'absolute right-0 top-12 z-40 w-80 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-sm p-3 flex flex-col gap-2';
        pop.innerHTML = `
          <div class="flex items-center justify-between pb-2 border-b border-light-outline-variant">
            <span class="font-label text-label-md text-light-on-surface">Notifikasi Sistem</span>
            <a href="../aktivitas/index.html" class="font-label text-label-sm text-light-primary hover:underline">Lihat Semua Log</a>
          </div>
          <a href="../percakapan/index.html" class="p-2 rounded hover:bg-light-surface-container-low flex flex-col gap-0.5">
            <span class="font-label text-label-md text-light-on-surface">5 Percakapan Menunggu Admin</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">Sesi #CHT-1042 membutuhkan estimasi biaya jilid spiral.</span>
          </a>
          <a href="../pesanan/detail.html?id=ORD-0165" class="p-2 rounded hover:bg-light-surface-container-low flex flex-col gap-0.5">
            <span class="font-label text-label-md text-light-on-surface">Pesanan Baru #ORD-0165</span>
            <span class="font-body text-body-sm text-light-on-surface-variant">Budi Santoso — 35 eks Pembuatan Modul.</span>
          </a>
        `;
        notifBtn.parentElement.appendChild(pop);
        const closePop = (ev) => {
          if (!pop.contains(ev.target) && ev.target !== notifBtn) {
            pop.remove();
            document.removeEventListener('click', closePop);
          }
        };
        setTimeout(() => document.addEventListener('click', closePop), 0);
      });
    }

    // 6. Global Search Quick Jump
    const globalSearch = document.getElementById('global-search');
    if (globalSearch && globalSearch.parentElement) {
      globalSearch.parentElement.classList.add('relative');
      const items = [
        { label: 'Overview — Ringkasan Aktivitas', href: '../dashboard/overview.html' },
        { label: 'Percakapan — Sesi Menunggu Admin (#CHT-1042)', href: '../percakapan/index.html' },
        { label: 'Knowledge Base — Tarif Fotokopi & Printing', href: '../knowledge-base/index.html' },
        { label: 'Tambah Informasi Knowledge Base', href: '../knowledge-base/form.html?mode=create' },
        { label: 'Layanan — Fotokopi, Printing, Modul', href: '../layanan/index.html' },
        { label: 'Produk — ATK, Kertas, Meja, Kursi, Filling Cabinet', href: '../produk/index.html' },
        { label: 'Pesanan — Daftar & Detail #ORD-0165', href: '../pesanan/index.html' },
        { label: 'Pembayaran — QRIS & Bayar di Tempat', href: '../pembayaran/index.html' },
        { label: 'FAQ — Pertanyaan Sering Diajukan', href: '../faq/index.html' },
        { label: 'Laporan & Analitik Chatbot', href: '../analitik/index.html' },
        { label: 'Manajemen Pengguna & Hak Akses', href: '../pengguna/index.html' },
        { label: 'Pengaturan Sistem & WhatsApp', href: '../pengaturan/index.html' },
        { label: 'Integrasi WhatsApp Business API', href: '../pengaturan/whatsapp.html' },
        { label: 'Notifikasi & Profil Admin', href: '../profil/index.html' },
        { label: 'Riwayat & Log Aktivitas (#LOG-2407)', href: '../aktivitas/index.html' }
      ];
      globalSearch.addEventListener('input', () => {
        let box = document.getElementById('ud-global-search-results');
        const q = globalSearch.value.trim().toLowerCase();
        if (!q) {
          if (box) box.remove();
          return;
        }
        const matches = items.filter((i) => i.label.toLowerCase().includes(q)).slice(0, 6);
        if (!box) {
          box = document.createElement('div');
          box.id = 'ud-global-search-results';
          box.className = 'absolute left-0 right-0 top-11 z-40 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-sm p-1.5 flex flex-col';
          globalSearch.parentElement.appendChild(box);
        }
        box.innerHTML = matches.length
          ? matches.map((m) => `<a href="${m.href}" class="px-3 py-2 rounded text-body-md text-light-on-surface hover:bg-light-surface-container-low">${escapeHtml(m.label)}</a>`).join('')
          : '<span class="px-3 py-2 text-body-sm text-light-on-surface-variant">Tidak ditemukan modul yang cocok.</span>';
      });
    }

    // 7. Saved toast feedback from query param
    if (getQueryParam('saved') === '1') {
      showToast('Perubahan berhasil disimpan.', 'success');
    }
  }

  // --- Page-Specific Prototype Flows ---
  function initLoginPage() {
    const form = document.getElementById('login-form');
    const identityInput = document.getElementById('login-identity');
    const pwdInput = document.getElementById('login-password');
    const errorBox = document.getElementById('login-error');
    const errorText = errorBox ? errorBox.querySelector('p') : null;

    const reason = getQueryParam('reason');
    if (reason === 'auth_required' && errorBox && errorText) {
      errorText.textContent = 'Akses dibatasi. Silakan masuk menggunakan akun Admin UD Pulung terlebih dahulu.';
      errorBox.classList.remove('hidden');
    } else if (reason === 'logged_out') {
      showToast('Sesi berakhir. Anda berhasil keluar dari dashboard.', 'info');
    }

    // Quick Demo Helper Panel inside Login card
    const card = document.querySelector('[data-component-id="card-elevated"]') || document.querySelector('main section');
    if (card && !document.getElementById('ud-demo-helpers')) {
      const helper = document.createElement('div');
      helper.id = 'ud-demo-helpers';
      helper.className = 'p-3 rounded bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-2';
      helper.innerHTML = `
        <p class="font-label text-label-sm text-light-on-surface-variant uppercase tracking-wide">Akses Uji Prototype</p>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" data-demo-user="admin" class="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container text-label-md text-light-on-surface">Akun Admin</button>
          <button type="button" data-demo-user="super" class="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container text-label-md text-light-on-surface">Akun Super Admin</button>
          <button type="button" data-demo-user="invalid" class="px-2.5 py-1 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container text-label-md text-light-error">Uji Password Salah</button>
        </div>
      `;
      const footer = card.querySelector('div.border-t');
      if (footer) card.insertBefore(helper, footer);

      helper.querySelectorAll('[data-demo-user]').forEach((b) => {
        b.addEventListener('click', () => {
          const mode = b.getAttribute('data-demo-user');
          if (mode === 'admin') {
            identityInput.value = 'rina.admin@udpulung.id';
            pwdInput.value = 'udpulung2026';
          } else if (mode === 'super') {
            identityInput.value = 'ahmad.super@udpulung.id';
            pwdInput.value = 'superadmin2026';
          } else {
            identityInput.value = 'rina.admin@udpulung.id';
            pwdInput.value = 'salah';
          }
        });
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const idVal = identityInput ? identityInput.value.trim() : '';
        const pwVal = pwdInput ? pwdInput.value.trim() : '';
        const invalidPasswords = ['salah', 'wrong', 'invalid', '123'];
        if (!idVal || !pwVal || invalidPasswords.includes(pwVal.toLowerCase())) {
          if (errorText) {
            errorText.textContent = 'Email/username atau kata sandi tidak valid. Silakan periksa kembali akun Anda.';
          }
          if (errorBox) errorBox.classList.remove('hidden');
          return;
        }
        if (errorBox) errorBox.classList.add('hidden');
        const isSuper = idVal.toLowerCase().includes('super') || idVal.toLowerCase().includes('ahmad');
        setSession({
          identity: idVal,
          name: isSuper ? 'Ahmad Fauzi' : 'Rina Kusuma',
          role: isSuper ? 'Super Admin' : 'Admin',
          initials: isSuper ? 'AF' : 'RK',
          loginAt: new Date().toISOString()
        });
        window.location.href = '../dashboard/overview.html';
      });
    }
  }

  function initOverviewPage() {
    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Tambah Informasi KB')) {
        btn.addEventListener('click', () => {
          window.location.href = '../knowledge-base/form.html?mode=create';
        });
      } else if (txt.includes('Sinkronkan KB')) {
        btn.addEventListener('click', () => {
          showToast('Knowledge Base berhasil disinkronkan ke AI Chatbot.', 'success');
        });
      }
    });

    const panelKb = document.getElementById('panel-kb');
    if (panelKb && !panelKb.querySelector('[data-flow-all-logs]')) {
      const bar = document.createElement('div');
      bar.className = 'p-4 border-t border-light-outline-variant flex justify-end';
      bar.innerHTML = '<a data-flow-all-logs href="../aktivitas/index.html" class="font-label text-label-md text-light-primary hover:underline">Lihat Seluruh Riwayat Log Aktivitas →</a>';
      panelKb.appendChild(bar);
    }
  }

  function initKnowledgeBaseList() {
    const tbody = document.querySelector('tbody');
    // Render custom saved KB items from sessionStorage
    try {
      const saved = JSON.parse(sessionStorage.getItem(KB_KEY) || '[]');
      if (tbody && Array.isArray(saved)) {
        saved.forEach((item) => {
          const existingRow = Array.from(tbody.querySelectorAll('tr')).find((r) => r.children[0]?.textContent.trim() === item.origTitle);
          const badgeHtml = item.status === 'aktif'
            ? '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">Aktif</span>'
            : '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">Nonaktif</span>';
          const rowHtml = `
            <td class="px-4 py-3.5"><span class="font-label text-label-lg text-light-on-surface">${escapeHtml(item.title)}</span></td>
            <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface-variant">${escapeHtml(item.categoryLabel)}</span></td>
            <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface-variant line-clamp-1">${escapeHtml(item.content)}</span></td>
            <td class="px-4 py-3.5">${badgeHtml}</td>
            <td class="px-4 py-3.5"><span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Baru saja</span></td>
            <td class="px-4 py-3.5"><div class="flex items-center gap-2"><button type="button" class="text-light-secondary hover:underline font-label text-label-md">Edit</button><button type="button" class="text-light-error hover:underline font-label text-label-md">Hapus</button></div></td>
          `;
          if (existingRow) {
            existingRow.innerHTML = rowHtml;
          } else {
            const tr = document.createElement('tr');
            tr.className = 'hover:bg-light-surface-container-low/60 transition-colors duration-state-change';
            tr.innerHTML = rowHtml;
            tbody.prepend(tr);
          }
        });
      }
    } catch (_) {}

    // Filter chips & Search
    const searchInput = document.getElementById('kb-search');
    const chipContainer = searchInput ? searchInput.closest('div.p-gutter-lg')?.querySelector('div.flex-wrap') : null;
    let activeCat = 'Semua';

    function applyKbFilter() {
      const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
      if (!tbody) return;
      tbody.querySelectorAll('tr').forEach((row) => {
        const text = row.textContent.toLowerCase();
        const catCell = row.children[1] ? row.children[1].textContent.trim().toLowerCase() : '';
        const catMatch = activeCat === 'Semua' || catCell.includes(activeCat.toLowerCase()) ||
          (activeCat.includes('&') && activeCat.split('&').some((part) => catCell.includes(part.trim().toLowerCase())));
        const qMatch = !q || text.includes(q);
        row.classList.toggle('hidden', !(catMatch && qMatch));
      });
    }

    if (searchInput) searchInput.addEventListener('input', applyKbFilter);
    if (chipContainer) {
      const chips = chipContainer.querySelectorAll('button');
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => {
            c.classList.remove('bg-light-primary', 'text-light-on-primary');
            c.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant');
          });
          chip.classList.add('bg-light-primary', 'text-light-on-primary');
          chip.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant');
          const label = chip.textContent.trim();
          activeCat = label.startsWith('Semua') ? 'Semua' : label;
          applyKbFilter();
        });
      });
    }

    // Action buttons
    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Tambah Informasi')) {
        btn.addEventListener('click', () => { window.location.href = './form.html?mode=create'; });
      } else if (txt.includes('Sinkronkan KB')) {
        btn.addEventListener('click', () => showToast('Sinkronisasi Knowledge Base ke AI Chatbot berhasil dijalankan.', 'success'));
      } else if (txt === 'Edit') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const title = row && row.children[0] ? row.children[0].textContent.trim() : '';
          window.location.href = `./form.html?mode=edit&title=${encodeURIComponent(title)}`;
        });
      } else if (txt === 'Hapus') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const title = row && row.children[0] ? row.children[0].textContent.trim() : 'informasi ini';
          showConfirmModal({
            title: 'Hapus Informasi Knowledge Base?',
            message: `Informasi "${title}" akan dihapus dari daftar Knowledge Base aktif chatbot.`,
            onConfirm: () => {
              if (row) row.remove();
              showToast(`Informasi "${title}" berhasil dihapus.`, 'success');
            }
          });
        });
      }
    });
  }

  function initKnowledgeBaseForm() {
    const mode = getQueryParam('mode') || 'edit';
    const titleParam = getQueryParam('title');
    const titleInput = document.getElementById('kb-title');
    const catSelect = document.getElementById('kb-category');
    const statusSelect = document.getElementById('kb-status');
    const contentInput = document.getElementById('kb-content');
    const keywordsInput = document.getElementById('kb-keywords');
    const form = document.querySelector('form');

    if (mode === 'create') {
      if (titleInput) titleInput.value = '';
      if (contentInput) contentInput.value = '';
      if (keywordsInput) keywordsInput.value = '';
    } else if (titleParam && titleInput) {
      titleInput.value = titleParam;
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = titleInput ? titleInput.value.trim() : '';
        const content = contentInput ? contentInput.value.trim() : '';
        if (!title || !content) {
          showToast('Judul dan Isi Informasi Knowledge Base wajib diisi.', 'error');
          return;
        }
        const catLabel = catSelect ? catSelect.options[catSelect.selectedIndex].text : 'Umum';
        const statusVal = statusSelect ? statusSelect.value : 'aktif';
        try {
          const list = JSON.parse(sessionStorage.getItem(KB_KEY) || '[]');
          list.push({ origTitle: titleParam || title, title, categoryLabel: catLabel, content, status: statusVal });
          sessionStorage.setItem(KB_KEY, JSON.stringify(list));
        } catch (_) {}
        window.location.href = './index.html?saved=1';
      });
    }
  }

  function initLayananList() {
    const grid = document.querySelector('section.grid');
    try {
      const saved = JSON.parse(sessionStorage.getItem(SVC_KEY) || '[]');
      if (grid && Array.isArray(saved)) {
        saved.forEach((svc) => {
          const card = document.createElement('article');
          card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-md';
          card.innerHTML = `
            <div class="flex flex-col gap-gutter-sm">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <span class="font-label text-label-sm text-light-primary uppercase">${escapeHtml(svc.category)}</span>
                  <h3 class="font-headline text-headline-sm text-light-on-surface mt-0.5">${escapeHtml(svc.name)}</h3>
                </div>
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">${escapeHtml(svc.status)}</span>
              </div>
              <p class="font-body text-body-md text-light-on-surface-variant">${escapeHtml(svc.desc)}</p>
              <p class="font-headline text-headline-md text-light-on-surface tabular-nums">${escapeHtml(svc.price)} <span class="font-body text-body-sm text-light-on-surface-variant">${escapeHtml(svc.unit)}</span></p>
            </div>
            <div class="pt-gutter-md border-t border-light-outline-variant flex items-center justify-end gap-2">
              <button type="button" class="px-3 py-1.5 rounded border border-light-outline-variant text-light-error hover:bg-light-error-container/40 font-label text-label-md">Hapus</button>
              <button type="button" class="px-3 py-1.5 rounded bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface font-label text-label-md">Ubah Layanan</button>
            </div>
          `;
          grid.appendChild(card);
        });
      }
    } catch (_) {}

    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Tambah Layanan')) {
        btn.addEventListener('click', () => { window.location.href = './form.html?mode=create'; });
      } else if (txt.includes('Ubah Layanan')) {
        btn.addEventListener('click', () => {
          const card = btn.closest('article');
          const name = card?.querySelector('h3')?.textContent.trim() || '';
          window.location.href = `./form.html?mode=edit&name=${encodeURIComponent(name)}`;
        });
      } else if (txt === 'Hapus') {
        btn.addEventListener('click', () => {
          const card = btn.closest('article');
          const name = card?.querySelector('h3')?.textContent.trim() || 'layanan ini';
          showConfirmModal({
            title: 'Hapus Layanan?',
            message: `Layanan "${name}" akan dihapus dari katalog layanan UD Pulung.`,
            onConfirm: () => {
              if (card) card.remove();
              showToast(`Layanan "${name}" berhasil dihapus.`, 'success');
            }
          });
        });
      }
    });
  }

  function initLayananForm() {
    const mode = getQueryParam('mode') || 'edit';
    const nameParam = getQueryParam('name');
    const nameInput = document.getElementById('svc-name');
    const catSelect = document.getElementById('svc-category');
    const priceInput = document.getElementById('svc-price');
    const unitInput = document.getElementById('svc-unit');
    const descInput = document.getElementById('svc-desc');
    const statusSelect = document.getElementById('svc-status');
    const form = document.querySelector('form');

    if (mode === 'create') {
      if (nameInput) nameInput.value = '';
      if (priceInput) priceInput.value = '';
      if (descInput) descInput.value = '';
    } else if (nameParam && nameInput) {
      nameInput.value = nameParam;
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
          showToast('Nama layanan wajib diisi.', 'error');
          return;
        }
        try {
          const list = JSON.parse(sessionStorage.getItem(SVC_KEY) || '[]');
          list.push({
            name,
            category: catSelect ? catSelect.options[catSelect.selectedIndex].text : 'Layanan',
            price: priceInput && priceInput.value ? `Rp${priceInput.value}` : 'Sesuai konfirmasi',
            unit: unitInput ? unitInput.value : '',
            desc: descInput ? descInput.value : '',
            status: statusSelect && statusSelect.value === 'nonaktif' ? 'Nonaktif' : 'Aktif'
          });
          sessionStorage.setItem(SVC_KEY, JSON.stringify(list));
        } catch (_) {}
        window.location.href = './index.html?saved=1';
      });
    }
  }

  function initProdukList() {
    const tbody = document.querySelector('tbody');
    try {
      const saved = JSON.parse(sessionStorage.getItem(PRD_KEY) || '[]');
      if (tbody && Array.isArray(saved)) {
        saved.forEach((p) => {
          const tr = document.createElement('tr');
          tr.className = 'hover:bg-light-surface-container-low/60 transition-colors duration-state-change';
          tr.innerHTML = `
            <td class="px-4 py-3.5"><span class="font-label text-label-lg text-light-on-surface">${escapeHtml(p.name)}</span></td>
            <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface-variant">${escapeHtml(p.category)}</span></td>
            <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface tabular-nums">${escapeHtml(p.price || 'Perlu Konfirmasi')}</span></td>
            <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface-variant tabular-nums">${escapeHtml(p.stock || 'Cek Admin')}</span></td>
            <td class="px-4 py-3.5"><span class="inline-flex items-center px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">${escapeHtml(p.status)}</span></td>
            <td class="px-4 py-3.5"><button type="button" class="text-light-secondary hover:underline font-label text-label-md">Edit</button></td>
          `;
          tbody.prepend(tr);
        });
      }
    } catch (_) {}

    const chipWrap = document.querySelector('section.bg-light-surface-container-lowest div.flex-wrap');
    if (chipWrap && tbody) {
      const chips = chipWrap.querySelectorAll('button');
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => {
            c.classList.remove('bg-light-primary', 'text-light-on-primary');
            c.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant');
          });
          chip.classList.add('bg-light-primary', 'text-light-on-primary');
          chip.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant');
          const target = chip.textContent.trim();
          const showAll = target.startsWith('Semua');
          tbody.querySelectorAll('tr').forEach((row) => {
            const cat = row.children[1]?.textContent.trim().toLowerCase() || '';
            const matchAtk = target.toUpperCase() === 'ATK' && cat.includes('alat tulis kantor');
            row.classList.toggle('hidden', !showAll && !matchAtk && !cat.includes(target.toLowerCase()));
          });
        });
      });
    }

    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Tambah Produk')) {
        btn.addEventListener('click', () => { window.location.href = './form.html?mode=create'; });
      } else if (txt === 'Edit') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const name = row?.children[0]?.textContent.trim() || '';
          window.location.href = `./form.html?mode=edit&name=${encodeURIComponent(name)}`;
        });
      }
    });
  }

  function initProdukForm() {
    const mode = getQueryParam('mode') || 'edit';
    const nameParam = getQueryParam('name');
    const nameInput = document.getElementById('prd-name');
    const catSelect = document.getElementById('prd-category');
    const statusSelect = document.getElementById('prd-status');
    const priceInput = document.getElementById('prd-price');
    const stockInput = document.getElementById('prd-stock');
    const form = document.querySelector('form');

    if (mode === 'create') {
      if (nameInput) nameInput.value = '';
      if (priceInput) priceInput.value = '';
      if (stockInput) stockInput.value = '';
    } else if (nameParam && nameInput) {
      nameInput.value = nameParam;
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = nameInput ? nameInput.value.trim() : '';
        if (!name) {
          showToast('Nama produk wajib diisi.', 'error');
          return;
        }
        try {
          const list = JSON.parse(sessionStorage.getItem(PRD_KEY) || '[]');
          list.push({
            name,
            category: catSelect ? catSelect.options[catSelect.selectedIndex].text : 'ATK',
            price: priceInput && priceInput.value.trim() ? priceInput.value.trim() : 'Perlu Konfirmasi',
            stock: stockInput && stockInput.value.trim() ? stockInput.value.trim() : 'Cek Admin',
            status: statusSelect && statusSelect.value === 'nonaktif' ? 'Nonaktif' : 'Aktif'
          });
          sessionStorage.setItem(PRD_KEY, JSON.stringify(list));
        } catch (_) {}
        window.location.href = './index.html?saved=1';
      });
    }
  }

  function initPesananList() {
    const tbody = document.querySelector('tbody');
    const searchInput = document.getElementById('order-search');
    const chipWrap = searchInput ? searchInput.closest('div.p-gutter-lg')?.querySelector('div.flex-wrap') : null;
    let activeStatus = 'Semua';

    // Reflect updated order statuses from detail page
    try {
      const savedStatuses = JSON.parse(sessionStorage.getItem(ORDER_STATUS_KEY) || '{}');
      if (tbody) {
        tbody.querySelectorAll('tr').forEach((row) => {
          const id = (row.children[0]?.textContent || '').replace('#', '').trim();
          if (savedStatuses[id]) {
            const badge = row.children[5]?.querySelector('span[role="status"] > span:last-child, span');
            if (badge) badge.textContent = savedStatuses[id].label;
          }
        });
      }
    } catch (_) {}

    function filterOrders() {
      const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
      if (!tbody) return;
      tbody.querySelectorAll('tr').forEach((row) => {
        const text = row.textContent.toLowerCase();
        const stText = (row.children[5]?.textContent || '').toLowerCase();
        const stMatch = activeStatus === 'Semua' || stText.includes(activeStatus.toLowerCase());
        const qMatch = !q || text.includes(q);
        row.classList.toggle('hidden', !(stMatch && qMatch));
      });
    }

    if (searchInput) searchInput.addEventListener('input', filterOrders);
    if (chipWrap) {
      const chips = chipWrap.querySelectorAll('button');
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => {
            c.classList.remove('bg-light-primary', 'text-light-on-primary');
            c.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant');
          });
          chip.classList.add('bg-light-primary', 'text-light-on-primary');
          chip.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant');
          const label = chip.textContent.trim();
          activeStatus = label.startsWith('Semua') ? 'Semua' : label;
          filterOrders();
        });
      });
    }

    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt === 'Detail') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const id = (row?.children[0]?.textContent || 'ORD-0165').replace('#', '').trim();
          const customer = row?.children[1]?.textContent.trim() || 'Pelanggan';
          window.location.href = `./detail.html?id=${encodeURIComponent(id)}&customer=${encodeURIComponent(customer)}`;
        });
      } else if (txt.includes('Tambah Pesanan')) {
        btn.addEventListener('click', () => {
          showFormModal({
            title: 'Catat Pesanan Baru',
            submitLabel: 'Simpan Pesanan',
            fields: [
              { name: 'customer', label: 'Nama Pelanggan', required: true, placeholder: 'Contoh: Siti Rahma' },
              { name: 'item', label: 'Layanan / Produk', required: true, placeholder: 'Contoh: Printing Warna A4' },
              { name: 'qty', label: 'Jumlah', required: true, placeholder: 'Contoh: 50 lembar' }
            ],
            onSubmit: (data) => {
              if (tbody) {
                const newId = `ORD-0${166 + Math.floor(Math.random() * 20)}`;
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-light-surface-container-low/60 transition-colors duration-state-change';
                tr.innerHTML = `
                  <td class="px-4 py-3.5"><span class="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">#${newId}</span></td>
                  <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface">${escapeHtml(data.customer)}</span></td>
                  <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface-variant">${escapeHtml(data.item)}</span></td>
                  <td class="px-4 py-3.5"><span class="font-body text-body-md text-light-on-surface tabular-nums">${escapeHtml(data.qty)}</span></td>
                  <td class="px-4 py-3.5"><span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Hari ini</span></td>
                  <td class="px-4 py-3.5"><span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">Menunggu Konfirmasi</span></td>
                  <td class="px-4 py-3.5"><button type="button" class="text-light-secondary hover:underline font-label text-label-md">Detail</button></td>
                `;
                tr.querySelector('button').addEventListener('click', () => {
                  window.location.href = `./detail.html?id=${encodeURIComponent(newId)}&customer=${encodeURIComponent(data.customer)}`;
                });
                tbody.prepend(tr);
                showToast(`Pesanan #${newId} berhasil dicatat.`, 'success');
              }
            }
          });
        });
      }
    });
  }

  function initPesananDetail() {
    const idParam = getQueryParam('id') || 'ORD-0165';
    const customerParam = getQueryParam('customer');
    const h1 = document.querySelector('header h1');
    const codeSpan = document.querySelector('main article span.font-mono');
    const h2 = document.querySelector('main article h2');
    if (h1) h1.textContent = `Detail Pesanan #${idParam}`;
    if (codeSpan) codeSpan.textContent = `#${idParam}`;
    if (customerParam && h2) h2.textContent = customerParam;

    const statusSelect = document.getElementById('order-status-select');
    const badge = document.querySelector('article span[role="status"]');

    const statusLabelMap = {
      menunggu: 'Menunggu Konfirmasi',
      diproses: 'Diproses',
      siap: 'Siap Diambil',
      selesai: 'Selesai',
      dibatalkan: 'Dibatalkan'
    };

    try {
      const saved = JSON.parse(sessionStorage.getItem(ORDER_STATUS_KEY) || '{}');
      if (saved[idParam] && statusSelect) {
        statusSelect.value = saved[idParam].value;
        const badgeTxt = badge?.querySelector('span:last-child');
        if (badgeTxt) badgeTxt.textContent = saved[idParam].label;
      }
    } catch (_) {}

    const saveBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Simpan Status')) || document.querySelector('[data-component-id="button-primary"]');
    if (saveBtn && statusSelect) {
      saveBtn.addEventListener('click', () => {
        const val = statusSelect.value;
        const label = statusLabelMap[val] || statusSelect.options[statusSelect.selectedIndex].text;
        const badgeTxt = badge?.querySelector('span:last-child');
        if (badgeTxt) badgeTxt.textContent = label;
        try {
          const saved = JSON.parse(sessionStorage.getItem(ORDER_STATUS_KEY) || '{}');
          saved[idParam] = { value: val, label };
          sessionStorage.setItem(ORDER_STATUS_KEY, JSON.stringify(saved));
        } catch (_) {}
        showToast(`Status pesanan #${idParam} diperbarui menjadi "${label}".`, 'success');
      });
    }
  }

  function initPercakapanPage() {
    const searchInput = document.getElementById('chat-search');
    const listWrap = searchInput ? searchInput.closest('div.bg-light-surface-container-lowest') : null;
    const cards = listWrap ? Array.from(listWrap.querySelectorAll('ul[role="list"] > li')) : [];
    const filterWrap = document.querySelector('div[aria-label="Filter Status Percakapan"]');
    const detailPanel = document.querySelector('section.grid > div.lg\\:col-span-7');
    let activeStatus = 'Semua';

    function filterChats() {
      const q = (searchInput ? searchInput.value : '').toLowerCase().trim();
      cards.forEach((c) => {
        const txt = c.textContent.toLowerCase();
        const stText = (c.querySelector('[role="status"]')?.textContent || txt).toLowerCase();
        const stMatch = activeStatus === 'Semua' || stText.includes(activeStatus.toLowerCase());
        const qMatch = !q || txt.includes(q);
        c.classList.toggle('hidden', !(stMatch && qMatch));
      });
    }

    cards.forEach((card) => {
      card.addEventListener('click', () => {
        cards.forEach((c) => c.classList.remove('bg-light-primary-container/25', 'border-l-2', 'border-light-primary'));
        card.classList.add('bg-light-primary-container/25', 'border-l-2', 'border-light-primary');
        if (detailPanel) {
          const code = card.querySelector('.font-mono')?.textContent.trim() || '#CHT';
          const name = card.querySelectorAll('p')[0]?.textContent.trim() || 'Pelanggan';
          const msg = card.querySelectorAll('p')[1]?.textContent.trim() || '';
          const h3 = detailPanel.querySelector('header h3');
          const sub = detailPanel.querySelector('header p');
          const firstBubble = detailPanel.querySelector('.overflow-y-auto p, .flex-1 p');
          if (h3) h3.textContent = `${name} (${code})`;
          if (sub) sub.textContent = `Kanal: Chatbot Website • Sesi ${code}`;
          if (firstBubble && msg) firstBubble.textContent = msg;
        }
      });
    });

    if (searchInput) searchInput.addEventListener('input', filterChats);
    if (filterWrap) {
      const chips = filterWrap.querySelectorAll('button');
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          chips.forEach((c) => {
            c.classList.remove('bg-light-primary', 'text-light-on-primary');
            c.classList.add('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface-variant');
          });
          chip.classList.add('bg-light-primary', 'text-light-on-primary');
          chip.classList.remove('bg-light-surface-container-lowest', 'border', 'border-light-outline-variant', 'text-light-on-surface-variant');
          const raw = chip.textContent.replace(/\(\d+\)/g, '').trim();
          activeStatus = raw.startsWith('Semua') ? 'Semua' : raw;
          filterChats();
        });
      });
    }

    const saveBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Simpan Catatan')) || document.querySelector('[data-component-id="button-primary"]');
    const statusSel = document.getElementById('conv-status');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const stLabel = statusSel ? statusSel.options[statusSel.selectedIndex].text : 'Diperbarui';
        showToast(`Catatan internal & status percakapan ("${stLabel}") tersimpan.`, 'success');
      });
    }
  }

  function initFaqPage() {
    const listContainer = document.querySelector('main section.flex.flex-col.gap-gutter-md, main div.flex.flex-col.gap-gutter-md');

    function bindFaqCardButtons(scope) {
      scope.querySelectorAll('button').forEach((btn) => {
        const txt = btn.textContent.trim();
        if (txt === 'Edit') {
          btn.addEventListener('click', () => {
            const card = btn.closest('article');
            const qEl = card?.querySelector('h3');
            const aEl = card?.querySelector('p');
            showFormModal({
              title: 'Edit FAQ Pelanggan',
              submitLabel: 'Simpan Perubahan',
              fields: [
                { name: 'question', label: 'Pertanyaan', required: true, value: qEl?.textContent.trim() || '' },
                { name: 'answer', label: 'Jawaban Resmi UD Pulung', type: 'textarea', required: true, value: aEl?.textContent.trim() || '' }
              ],
              onSubmit: (data) => {
                if (qEl) qEl.textContent = data.question;
                if (aEl) aEl.textContent = data.answer;
                showToast('FAQ berhasil diperbarui.', 'success');
              }
            });
          });
        } else if (txt === 'Hapus') {
          btn.addEventListener('click', () => {
            const card = btn.closest('article');
            const q = card?.querySelector('h3')?.textContent.trim() || 'FAQ ini';
            showConfirmModal({
              title: 'Hapus FAQ?',
              message: `Pertanyaan "${q}" akan dihapus dari daftar FAQ aktif.`,
              onConfirm: () => {
                if (card) card.remove();
                showToast('FAQ berhasil dihapus.', 'success');
              }
            });
          });
        }
      });
    }

    bindFaqCardButtons(document);

    document.querySelectorAll('button').forEach((btn) => {
      if (btn.textContent.includes('Tambah FAQ')) {
        btn.addEventListener('click', () => {
          showFormModal({
            title: 'Tambah FAQ Baru',
            submitLabel: 'Simpan FAQ',
            fields: [
              { name: 'question', label: 'Pertanyaan Pelanggan', required: true, placeholder: 'Contoh: Apakah menerima cetak skripsi?' },
              { name: 'answer', label: 'Jawaban Resmi', type: 'textarea', required: true, placeholder: 'Tuliskan jawaban sesuai informasi resmi UD Pulung...' }
            ],
            onSubmit: (data) => {
              const firstCard = document.querySelector('main article');
              if (firstCard && firstCard.parentElement) {
                const clone = firstCard.cloneNode(true);
                const h3 = clone.querySelector('h3');
                const p = clone.querySelector('p');
                if (h3) h3.textContent = data.question;
                if (p) p.textContent = data.answer;
                firstCard.parentElement.prepend(clone);
                bindFaqCardButtons(clone);
              }
              showToast('FAQ baru berhasil ditambahkan.', 'success');
            }
          });
        });
      }
    });
  }

  function initAnalitikPage() {
    const periodSel = document.getElementById('analytics-period');
    if (periodSel) {
      periodSel.addEventListener('change', () => {
        const label = periodSel.options[periodSel.selectedIndex].text;
        showToast(`Menampilkan metrik analitik untuk periode: ${label}.`, 'info');
      });
    }
    document.querySelectorAll('button').forEach((btn) => {
      if (btn.textContent.includes('Ekspor Laporan CSV')) {
        btn.addEventListener('click', () => {
          const rows = [
            ['Pertanyaan Populer', 'Jumlah Kemunculan', 'Status Jawaban'],
            ['Berapa harga fotokopi per lembar?', '412', 'Terjawab Otomatis'],
            ['Jam buka UD Pulung hari ini?', '286', 'Terjawab Otomatis'],
            ['Estimasi jilid spiral 35 modul?', '64', 'Butuh Konfirmasi Admin']
          ];
          downloadCsv('laporan-analitik-ud-pulung.csv', rows);
          showToast('Laporan analitik berhasil diekspor ke CSV.', 'success');
        });
      }
    });
  }

  function initPenggunaPage() {
    const tbody = document.querySelector('tbody');

    function bindRowActions(scope) {
      scope.querySelectorAll('button').forEach((btn) => {
        const txt = btn.textContent.trim();
        if (txt === 'Ubah Role') {
          btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const roleCell = row?.children[2];
            if (roleCell) {
              const current = roleCell.textContent.trim();
              const next = current === 'Super Admin' ? 'Admin' : 'Super Admin';
              roleCell.querySelector('span').textContent = next;
              showToast(`Role pengguna diubah menjadi ${next}.`, 'success');
            }
          });
        } else if (txt === 'Aktifkan' || txt === 'Nonaktifkan') {
          btn.addEventListener('click', () => {
            const row = btn.closest('tr');
            const statusCell = row?.children[3];
            const makeActive = btn.textContent.trim() === 'Aktifkan';
            if (statusCell) {
              statusCell.innerHTML = makeActive
                ? '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">Aktif</span>'
                : '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-warning-container text-on-warning-container font-label text-label-md">Nonaktif</span>';
            }
            btn.textContent = makeActive ? 'Nonaktifkan' : 'Aktifkan';
            showToast(`Status akun diperbarui menjadi ${makeActive ? 'Aktif' : 'Nonaktif'}.`, 'success');
          });
        }
      });
    }

    bindRowActions(document);

    document.querySelectorAll('button').forEach((btn) => {
      if (btn.textContent.includes('Tambah Pengguna')) {
        btn.addEventListener('click', () => {
          showFormModal({
            title: 'Tambah Akun Pengguna Dashboard',
            submitLabel: 'Simpan Pengguna',
            fields: [
              { name: 'name', label: 'Nama Lengkap', required: true, placeholder: 'Contoh: Dewi Lestari' },
              { name: 'email', label: 'Email / Username', required: true, placeholder: 'dewi.admin@udpulung.id' },
              {
                name: 'role', label: 'Role Akses', type: 'select', value: 'Admin',
                options: [
                  { value: 'Admin', label: 'Admin' },
                  { value: 'Super Admin', label: 'Super Admin' }
                ]
              }
            ],
            onSubmit: (data) => {
              if (tbody) {
                const tr = document.createElement('tr');
                tr.className = 'hover:bg-light-surface-container-low/60 transition-colors duration-state-change';
                tr.innerHTML = `
                  <td class="px-4 py-3.5"><span class="font-label text-label-lg text-light-on-surface">${escapeHtml(data.name)}</span></td>
                  <td class="px-4 py-3.5"><span class="font-mono text-mono-sm text-light-on-surface-variant">${escapeHtml(data.email)}</span></td>
                  <td class="px-4 py-3.5"><span class="font-label text-label-md text-light-on-surface">${escapeHtml(data.role)}</span></td>
                  <td class="px-4 py-3.5"><span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">Aktif</span></td>
                  <td class="px-4 py-3.5"><span class="font-body text-body-sm text-light-on-surface-variant tabular-nums">Hari ini</span></td>
                  <td class="px-4 py-3.5"><div class="flex items-center gap-2"><button type="button" class="text-light-secondary hover:underline font-label text-label-md">Ubah Role</button><button type="button" class="text-light-error hover:underline font-label text-label-md">Nonaktifkan</button></div></td>
                `;
                tbody.appendChild(tr);
                bindRowActions(tr);
                showToast(`Akun ${data.name} (${data.role}) berhasil ditambahkan.`, 'success');
              }
            }
          });
        });
      }
    });
  }

  function initPengaturanPage() {
    const fields = ['biz-name', 'biz-hours', 'biz-address', 'biz-desc', 'bot-welcome', 'bot-fallback', 'wa-number'];
    try {
      const saved = JSON.parse(sessionStorage.getItem(SETTINGS_KEY) || '{}');
      fields.forEach((id) => {
        const el = document.getElementById(id);
        if (el && saved[id] !== undefined) el.value = saved[id];
      });
    } catch (_) {}

    const saveBtn = Array.from(document.querySelectorAll('button')).find((b) => b.textContent.includes('Simpan Pengaturan')) || document.querySelector('[data-component-id="button-primary"]');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        const data = {};
        fields.forEach((id) => {
          const el = document.getElementById(id);
          if (el) data[id] = el.value;
        });
        sessionStorage.setItem(SETTINGS_KEY, JSON.stringify(data));
        showToast('Pengaturan sistem & konfigurasi AI Chatbot berhasil disimpan.', 'success');
      });
    }

    // Show server-side AI API key status without exposing raw secret
    const mainEl = document.querySelector('main');
    if (mainEl && !document.getElementById('ud-ai-api-status-card')) {
      const card = document.createElement('section');
      card.id = 'ud-ai-api-status-card';
      card.className = 'bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col sm:flex-row sm:items-center sm:justify-between gap-gutter-md';
      card.innerHTML = `
        <div>
          <h3 class="font-headline text-headline-sm text-light-on-surface">Koneksi API AI Chatbot (Server .env)</h3>
          <p id="ud-ai-status-desc" class="font-body text-body-md text-light-on-surface-variant mt-1">Memeriksa konfigurasi kunci API di server...</p>
        </div>
        <a href="../chatbot/index.html" class="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded bg-light-primary text-light-on-primary hover:opacity-95 font-label text-label-md">Buka Uji AI Chatbot</a>
      `;
      mainEl.appendChild(card);
      fetch('../../../api/health.php')
        .then((r) => r.json())
        .then((d) => {
          const desc = document.getElementById('ud-ai-status-desc');
          if (desc) {
            desc.textContent = d.apiKeyConfigured
              ? `Terhubung aman di server (.env) • Kunci: ${d.maskedKey} • Model: ${d.model}`
              : 'Kunci API belum dikonfigurasi pada berkas .env di server.';
          }
        })
        .catch(() => {
          const desc = document.getElementById('ud-ai-status-desc');
          if (desc) desc.textContent = 'Jalankan melalui server lokal (http://localhost:8080/ atau XAMPP) untuk mengaktifkan endpoint API.';
        });
    }
  }

  function initAktivitasList() {
    document.querySelectorAll('.log-row').forEach((row) => {
      row.setAttribute('data-row-href', 'true');
      row.addEventListener('click', () => {
        const id = (row.children[0]?.textContent || 'LOG-2407').replace('#', '').trim();
        const mod = row.getAttribute('data-module') || '';
        window.location.href = `./detail.html?id=${encodeURIComponent(id)}&module=${encodeURIComponent(mod)}`;
      });
    });

    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Segarkan Log')) {
        btn.addEventListener('click', () => showToast('Log aktivitas berhasil disegarkan.', 'info'));
      } else if (txt.includes('Ekspor CSV')) {
        btn.addEventListener('click', () => {
          const rows = [['ID Log', 'Waktu', 'Pengguna', 'Modul', 'Deskripsi', 'Status']];
          document.querySelectorAll('.log-row:not(.hidden)').forEach((r) => {
            rows.push([
              r.children[0]?.textContent.trim() || '',
              r.children[1]?.textContent.trim() || '',
              r.children[2]?.textContent.replace(/\s+/g, ' ').trim() || '',
              r.children[3]?.textContent.trim() || '',
              r.children[4]?.textContent.trim() || '',
              r.children[5]?.textContent.trim() || ''
            ]);
          });
          downloadCsv('riwayat-log-aktivitas-ud-pulung.csv', rows);
          showToast('Riwayat log aktivitas berhasil diekspor ke CSV.', 'success');
        });
      }
    });
  }

  function initAktivitasDetail() {
    const idParam = getQueryParam('id') || 'LOG-2407';
    const h1 = document.querySelector('header h1');
    if (h1) h1.textContent = `Detail Eksekusi Aktivitas #${idParam}`;

    document.querySelectorAll('button').forEach((btn) => {
      if (btn.textContent.includes('Sinkronkan Ulang')) {
        btn.addEventListener('click', () => {
          showToast(`Eksekusi sinkronisasi untuk #${idParam} berhasil dijalankan ulang.`, 'success');
        });
      }
    });
  }

  function initPembayaranList() {
    const tbody = document.querySelector('tbody');
    const chips = Array.from(document.querySelectorAll('section button')).filter((b) =>
      ['Semua', 'QRIS', 'Bayar di Tempat'].some((lbl) => b.textContent.trim() === lbl)
    );
    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        chips.forEach((c) => {
          c.classList.remove('bg-light-primary', 'text-light-on-primary');
          c.classList.add('bg-light-surface-container-low', 'text-light-on-surface-variant');
        });
        chip.classList.add('bg-light-primary', 'text-light-on-primary');
        chip.classList.remove('bg-light-surface-container-low', 'text-light-on-surface-variant');
        const target = chip.textContent.trim().toLowerCase();
        if (tbody) {
          tbody.querySelectorAll('tr').forEach((row) => {
            const method = (row.children[2]?.textContent || '').toLowerCase();
            row.classList.toggle('hidden', target !== 'semua' && !method.includes(target));
          });
        }
      });
    });

    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Perbarui QRIS') || txt.includes('Kelola QRIS') || txt.includes('Ubah Ketentuan')) {
        btn.addEventListener('click', () => { window.location.href = './form.html'; });
      } else if (txt === 'Verifikasi') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const statusCell = row?.children[4];
          if (statusCell) {
            statusCell.innerHTML = '<span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-md">Terverifikasi</span>';
          }
          btn.textContent = 'Bukti';
          btn.classList.remove('text-light-primary');
          btn.classList.add('text-light-secondary');
          showToast('Pembayaran berhasil diverifikasi.', 'success');
        });
      } else if (txt === 'Bukti') {
        btn.addEventListener('click', () => {
          const row = btn.closest('tr');
          const trx = row?.children[0]?.textContent.trim() || '#TRX';
          showToast(`Menampilkan bukti transaksi ${trx}.`, 'info');
        });
      }
    });
  }

  function initSimpleFormPage(redirectUrl, successMsg) {
    const form = document.querySelector('form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (redirectUrl) {
          window.location.href = redirectUrl;
        } else {
          showToast(successMsg || 'Perubahan berhasil disimpan.', 'success');
        }
      });
    }
    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Ganti Gambar QRIS')) {
        btn.addEventListener('click', () => showToast('Gambar QRIS baru siap diunggah.', 'info'));
      } else if (txt.includes('Uji Kirim Pesan')) {
        btn.addEventListener('click', () => showToast('Pesan uji WhatsApp Business berhasil dikirim.', 'success'));
      } else if (txt.includes('Salin URL')) {
        btn.addEventListener('click', () => {
          const hook = document.getElementById('wa-webhook');
          if (hook && navigator.clipboard) navigator.clipboard.writeText(hook.value).catch(() => {});
          showToast('URL Webhook disalin ke clipboard.', 'success');
        });
      } else if (txt.includes('Putuskan Koneksi')) {
        btn.addEventListener('click', () => showToast('Koneksi WhatsApp Business dijeda sementara.', 'warning'));
      }
    });
  }

  function initProfilPage() {
    initSimpleFormPage(null, 'Profil admin berhasil diperbarui.');
    document.querySelectorAll('button').forEach((btn) => {
      const txt = btn.textContent.trim();
      if (txt.includes('Tandai Semua Dibaca')) {
        btn.addEventListener('click', () => showToast('Semua notifikasi ditandai sudah dibaca.', 'success'));
      } else if (txt === 'Tandai dibaca') {
        btn.addEventListener('click', () => {
          const card = btn.closest('article, li, div');
          if (card) card.classList.add('opacity-70');
          btn.remove();
          showToast('Notifikasi ditandai sudah dibaca.', 'info');
        });
      } else if (txt.includes('Ganti Kata Sandi')) {
        btn.addEventListener('click', () => showToast('Tautan pembaruan kata sandi dikirim ke email admin.', 'info'));
      } else if (txt.includes('Akhiri Sesi Lain')) {
        btn.addEventListener('click', () => showToast('Seluruh sesi perangkat lain berhasil diakhiri.', 'success'));
      }
    });
  }

  // --- Bootstrap ---
  document.addEventListener('DOMContentLoaded', () => {
    const page = detectCurrentPage();
    if (!enforceAuth(page)) return;
    if (page !== 'login') wireNavigationAndHeader(page);

    switch (page) {
      case 'login': initLoginPage(); break;
      case 'overview': initOverviewPage(); break;
      case 'kb-list': initKnowledgeBaseList(); break;
      case 'kb-form': initKnowledgeBaseForm(); break;
      case 'layanan-list': initLayananList(); break;
      case 'layanan-form': initLayananForm(); break;
      case 'produk-list': initProdukList(); break;
      case 'produk-form': initProdukForm(); break;
      case 'pesanan-list': initPesananList(); break;
      case 'pesanan-form': initSimpleFormPage('./index.html?saved=1'); break;
      case 'pesanan-detail': initPesananDetail(); break;
      case 'pembayaran-list': initPembayaranList(); break;
      case 'pembayaran-form': initSimpleFormPage('./index.html?saved=1'); break;
      case 'percakapan': initPercakapanPage(); break;
      case 'percakapan-status': initSimpleFormPage('./index.html?saved=1'); break;
      case 'faq': initFaqPage(); break;
      case 'faq-form': initSimpleFormPage('./index.html?saved=1'); break;
      case 'analitik': initAnalitikPage(); break;
      case 'pengguna': initPenggunaPage(); break;
      case 'pengguna-form': initSimpleFormPage('./index.html?saved=1'); break;
      case 'pengaturan': initPengaturanPage(); break;
      case 'whatsapp-integrasi': initSimpleFormPage('./index.html?saved=1'); break;
      case 'profil': initProfilPage(); break;
      case 'empty-state':
        document.querySelectorAll('button').forEach((b) => {
          if (b.textContent.includes('Reset Filter')) {
            b.addEventListener('click', () => showToast('Filter tampilan direset.', 'info'));
          }
        });
        break;
      case 'aktivitas-list': initAktivitasList(); break;
      case 'aktivitas-detail': initAktivitasDetail(); break;
    }
  });
})();
