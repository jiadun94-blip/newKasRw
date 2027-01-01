/* Enhances the existing dashboards without changing their data or permissions. */
(() => {
  'use strict';
  const role = document.body.dataset.dashboard;
  const container = document.querySelector('body > .container');
  const header = container && container.querySelector(':scope > header');
  const grid = container && container.querySelector(':scope > .grid-laporan');
  if (!role || !header || !grid) return;

  const paths = {
    home: '<path d="m3 10 9-7 9 7v10h-6v-7H9v7H3z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    users: '<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2zM16 5a3 3 0 0 1 0 6m1 3a6 6 0 0 1 5 6"/>',
    wallet: '<path d="M20 7H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h15V7ZM4 7V5a2 2 0 0 1 2-2h12v4"/><path d="M20 12h-5a2 2 0 0 0 0 4h5"/>',
    report: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
    edit: '<path d="M13 5H5v15h15v-8M10 15l1-4 8-8 3 3-8 8z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    up: '<path d="m7 11 5-5 5 5M12 6v12"/>',
    down: '<path d="m7 13 5 5 5-5M12 18V6"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    bell: '<path d="M5 17h14l-2-3V9a5 5 0 0 0-10 0v5zM10 20h4"/>',
    chevron: '<path d="m9 6 6 6-6 6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18m-14 4h3m4 0h3"/>',
    swap: '<path d="M3 8h16l-4-4m4 4-4 4M21 16H5l4 4m-4-4 4-4"/>',
    chart: '<path d="M4 20h17M7 17v-5m5 5V7m5 10V3"/>',
    settings: '<path d="m9 3 1 3h4l1-3 3 2-1 3 2 2 3 1v3l-3 1-2 2 1 3-3 2-1-3h-4l-1 3-3-2 1-3-2-2-3-1v-3l3-1 2-2-1-3z"/><circle cx="12" cy="12" r="3"/>',
    folder: '<path d="M3 7V5h7l2 3h9v12H3z"/>',
    card: '<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 17c0-4 6-4 6 0m3-7h4m-4 4h4"/>'
  };
  const icon = name => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.report}</svg>`;
  const make = (tag, className, html = '') => {
    const el = document.createElement(tag);
    el.className = className;
    el.innerHTML = html;
    return el;
  };
  const byId = id => document.getElementById(id);
  const rw = role === 'rw', rt = role === 'rt', warga = role === 'warga';
  const top = make('section', 'app-top');
  header.before(top);
  top.append(header);
  const brand = header.firstElementChild;
  brand.classList.add('app-brand');
  brand.prepend(make('span', 'app-brand-mark', '<svg aria-hidden="true" viewBox="0 0 48 48" fill="none"><path d="M4 22 24 5l20 17M9 21v22h30V21" stroke="white" stroke-width="4" stroke-linejoin="round"/><path d="M19 43V24h10v19M12 28h4v7h-4m20-7h4v7h-4" fill="white"/></svg>'));
  const title = brand.querySelector('h1');
  if (!rt && title) title.innerHTML = 'KAS RW<br>JAMARAS';
  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 18 ? 'Selamat sore' : 'Selamat malam';
  const subtitle = header.querySelector('p');
  if (subtitle) subtitle.textContent = `${greeting}, ${rw ? 'Pengurus RW' : rt ? 'Pengurus RT' : 'Warga'}`;
  if (subtitle) header.after(subtitle);
  const headerActions = header.children[1];
  if (headerActions) {
    const account = make('details', 'app-account', `<summary aria-label="Menu akun">${icon('user')}</summary>`);
    const panel = make('div', 'app-account-panel');
    while (headerActions.firstChild) panel.append(headerActions.firstChild);
    account.append(panel);
    const tools = make('div', 'app-header-tools');
    const alertButton = make('button', 'app-alert-button', icon('bell'));
    alertButton.type = 'button';
    alertButton.setAttribute('aria-label', 'Informasi lingkungan');
    alertButton.addEventListener('click', () => {
      if (rw) { tab('kas'); reveal(byId('bodyPending')); }
      else residents();
    });
    if (rw && byId('bodyPending')) {
      const badge = make('span', 'app-alert-count');
      badge.hidden = true;
      alertButton.append(badge);
      const updateCount = () => {
        const count = byId('bodyPending').querySelectorAll('tr:not(:has(.empty-state))').length;
        badge.textContent = count > 99 ? '99+' : String(count);
        badge.hidden = count === 0;
      };
      new MutationObserver(updateCount).observe(byId('bodyPending'), { childList: true, subtree: true });
      updateCount();
    }
    if (rw && byId('tabSuratBtn')) {
      const letter = make('button', 'app-account-letter', 'Surat Pengantar');
      letter.type = 'button';
      letter.addEventListener('click', () => byId('tabSuratBtn').click());
      panel.append(letter);
    }
    tools.append(alertButton, account);
    headerActions.replaceWith(tools);
  }

  const saldoId = rw ? 'rwSaldoAkhir' : rt ? 'saldoRtLokal' : 'saldoPusat';
  const masukId = rt ? 'rtTotalMasuk' : 'rwTotalMasuk';
  const keluarId = rt ? 'rtTotalKeluar' : 'rwTotalKeluar';
  const balance = make('section', 'app-balance', `
    <div class="app-balance-heading"><div class="app-balance-label">Saldo kas ${rt ? 'RT' : 'RW'}</div><span class="app-period"></span></div>
    <div class="app-balance-line"><span class="app-balance-value" data-value="saldo">—</span>
      <button type="button" class="app-eye" aria-label="Sembunyikan nominal ringkasan" aria-pressed="false">${icon('eye')}</button>
    </div>
    <div class="app-balance-stats">
      <div class="app-balance-stat"><span class="app-stat-icon in">${icon('up')}</span><span><span class="app-stat-caption">Pemasukan</span><span class="app-stat-value" data-value="masuk">—</span></span></div>
      <div class="app-balance-stat"><span class="app-stat-icon out">${icon('down')}</span><span><span class="app-stat-caption">Pengeluaran</span><span class="app-stat-value" data-value="keluar">—</span></span></div>
    </div>`);
  top.append(balance);
  let masked = false;
  const sourceIds = { saldo: saldoId, masuk: masukId, keluar: keluarId };
  function syncValues() {
    for (const [key, id] of Object.entries(sourceIds)) {
      const source = byId(id);
      const target = balance.querySelector(`[data-value="${key}"]`);
      const loading = rt && byId('dataInternalRt')?.classList.contains('d-none');
      const value = loading ? '—' : source?.textContent.trim().replace(/\s+/g, ' ') || '—';
      const next = masked && value !== '—' ? 'Rp ••••••' : value;
      if (target.textContent !== next) target.textContent = next;
    }
  }
  const observer = new MutationObserver(syncValues);
  for (const id of Object.values(sourceIds)) {
    const source = byId(id);
    if (source) observer.observe(source, { childList: true, characterData: true, subtree: true });
  }
  if (rt && byId('dataInternalRt')) observer.observe(byId('dataInternalRt'), { attributes: true, attributeFilter: ['class', 'style'] });
  balance.querySelector('button').addEventListener('click', event => {
    masked = !masked;
    event.currentTarget.setAttribute('aria-pressed', String(masked));
    event.currentTarget.setAttribute('aria-label', masked ? 'Tampilkan nominal ringkasan' : 'Sembunyikan nominal ringkasan');
    syncValues();
  });
  syncValues();
  const periodSelect = byId(warga ? 'filterBulanWarga' : 'filterBulanRw');
  const syncPeriod = () => {
    balance.querySelector('.app-period').textContent = rt ? 'Akumulasi RT'
      : periodSelect?.selectedOptions[0]?.textContent || '';
  };
  periodSelect?.addEventListener('change', syncPeriod);
  if (periodSelect) {
    new MutationObserver(syncPeriod).observe(periodSelect, { childList: true, subtree: true });
    window.addEventListener('load', syncPeriod);
  }
  syncPeriod();

  const details = make('details', 'app-details', '<summary><span class="app-details-title-icon">' + icon('wallet') + '</span><span>Rincian dan periode kas</span></summary>');
  details.append(grid);
  // Letakkan panel rincian tepat setelah kartu saldo, sebelum tombol layanan.
  // Dipindahkan lagi setelah elemen dashboard selesai dibuat agar urutannya stabil.

  function reveal(el) {
    if (!el) return;
    for (let parent = el.parentElement; parent; parent = parent.parentElement) {
      if (parent.tagName === 'DETAILS') parent.open = true;
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function tab(name) {
    if (typeof window.bukaTab !== 'function') return;
    window.bukaTab(name === 'warga' ? 'warga' : rw ? 'finansial' : 'kas');
  }
  function finance() {
    if (warga) { reveal(details); return; }
    tab('kas');
    reveal(details);
  }
  function residents() {
    if (warga) { reveal(byId('bodyTabelKeluarga')); return; }
    tab('warga');
    reveal(byId('kontenWarga'));
  }
  function entry(type) {
    if (warga) return;
    const form = rw ? byId('formKasRW') : byId('kontenKas');
    if (!form || form.classList.contains('d-none')) {
      showNotice('Pencatatan kas RW tersedia untuk bendahara yang berwenang.');
      return;
    }
    tab('kas');
    if (typeof window.setTipe === 'function') window.setTipe(type);
    reveal(form);
    byId('jumlahTx')?.focus({ preventScroll: true });
  }
  let notice;
  function showNotice(message) {
    if (!notice) {
      notice = make('div', 'app-notice');
      notice.setAttribute('role', 'status');
      top.after(notice);
    }
    notice.textContent = message;
    notice.hidden = false;
    clearTimeout(showNotice.timer);
    showNotice.timer = setTimeout(() => { notice.hidden = true; }, 4500);
  }
  function report() {
    if (typeof window.bukaModalFinansial === 'function') {
      if (rt && !byId('btnDetailRt')?.disabled) window.bukaModalFinansial('RT_LOKAL');
      else window.bukaModalFinansial('RW_PUSAT');
    } else finance();
  }
  function settings() {
    const original = header.querySelector('.app-account-panel button');
    if (original) original.click();
    else window.location.href = `settings.html?from=${role}`;
  }
  function tile(label, symbol, action, color = '') {
    const button = make('button', 'app-tile', `<span class="app-tile-icon ${color}">${window.dashboardArt(symbol)}</span><span>${label}</span>`);
    button.type = 'button';
    button.addEventListener('click', action);
    return button;
  }
  const actions = make('div', 'app-actions');
  if (warga) {
    actions.append(tile('Kas RW', 'wallet', finance), tile('Riwayat', 'report', report),
      tile('Keluarga', 'users', residents), tile('Pengaturan', 'settings', settings));
  } else {
    actions.append(tile('Catat Masuk', 'edit', () => entry('masuk'), 'green'),
      tile('Catat Keluar', 'wallet', () => entry('keluar'), 'red'),
      tile(rw ? 'Iuran Warga' : 'Data Warga', 'users', rw ? () => { tab('kas'); reveal(byId('filterTahunIuran')); } : residents), tile('Laporan', 'chart', report));
  }
  for (const label of actions.querySelectorAll('.app-tile > span:last-child')) {
    const words = label.textContent.split(' ');
    if (words.length === 2) label.replaceChildren(words[0], document.createElement('br'), words[1]);
  }
  top.after(actions);
  const info = make('button', 'app-info', `${window.dashboardArt('megaphone')}<span><strong>Informasi Lingkungan</strong><small>${rw ? 'Rekap keuangan dan setoran RT terbaru' : rt ? 'Lihat ringkasan kas dan data warga RT' : 'Lihat data keluarga Anda'}</small></span>${icon('chevron')}`);
  info.type = 'button';
  info.querySelector('svg:last-child').classList.add('app-chevron');
  info.addEventListener('click', () => {
    if (rw) { tab('kas'); reveal(byId('bodyPending')); }
    else residents();
  });
  actions.after(info);
  if (!warga) {
    const panel = make('section', 'app-service-panel', `<h2>Layanan Kas ${rw ? 'RW' : 'RT'}</h2><div class="app-services"></div>`);
    const services = panel.querySelector('.app-services');
    const surat = () => (byId(rw ? 'tabSuratBtn' : 'tabSurat'))?.click();
    services.append(tile('Data Warga', 'users', residents),
      tile('Data KK', 'home', () => {
        tab('warga');
        reveal(byId(rw ? 'tabelWargaPusatBody' : 'tabelWarga'));
      }),
      tile(rw ? 'Iuran & Tagihan' : 'Riwayat Kas', 'calendar', () => {
        if (rw) { tab('kas'); reveal(byId('filterTahunIuran')); }
        else report();
      }),
      tile(rw ? 'Kas RT' : 'Kas RT Anda', 'wallet', () => {
        if (rw) { tab('kas'); reveal(byId('containerTabelRt')); } else finance();
      }),
      tile('Transaksi', 'swap', report),
      tile(rw ? 'Laporan PNG' : 'Surat Pengantar', 'folder', rw ? () => window.unduhLaporanKasRwPNG?.() : surat),
      tile(rw ? 'Laporan Bulanan' : 'Laporan', 'report', report),
      tile(rw ? 'Rekap RT' : 'Data Wilayah', 'chart', rw ? () => { tab('kas'); reveal(byId('containerTabelRt')); } : residents),
      tile('Pengaturan', 'settings', settings));
    info.after(panel);
  }
  // Posisi akhir: header + saldo, lalu rincian/periode kas, baru tombol layanan.
  top.after(details);
  const nav = make('nav', 'app-bottom');
  nav.setAttribute('aria-label', 'Navigasi dashboard');
  function navButton(label, symbol, action, extra = '') {
    const button = make('button', extra, `${extra === 'app-add' ? `<span class="app-add-circle">${icon(symbol)}</span>` : icon(symbol)}<span>${label}</span>`);
    button.type = 'button';
    button.addEventListener('click', () => {
      nav.querySelectorAll('[aria-current]').forEach(el => el.removeAttribute('aria-current'));
      if (extra !== 'app-add') button.setAttribute('aria-current', 'page');
      action();
    });
    nav.append(button);
    return button;
  }
  const home = navButton('Beranda', 'home', () => { if (!warga) tab('kas'); window.scrollTo({ top: 0, behavior: 'smooth' }); });
  home.setAttribute('aria-current', 'page');
  navButton('Keuangan', 'wallet', finance);
  if (!warga) navButton('Catat', 'plus', () => entry('masuk'), 'app-add');
  navButton('Laporan', 'report', report);
  navButton('Akun', 'user', () => {
    const account = header.querySelector('.app-account');
    if (account) { account.open = true; window.scrollTo({ top: 0, behavior: 'smooth' }); }
  });
  document.body.append(nav);
  document.body.classList.add('dashboard-app');
})();
