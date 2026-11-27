(function () {
  'use strict';
  const D = window.MachViec;
  if (!D) return;
  const root = document.body.hasAttribute('data-root') ? document.body.dataset.root : '../';
  const page = document.body.dataset.page || '';
  const icon = {
    overview: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    jobs: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M16 5a3.5 3.5 0 0 1 0 6m2 3.4c2.2.7 3.5 2.6 3.5 5.6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    report: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9 7 7m10 10 2.1 2.1m0-14.2L17 7M7 17l-2.1 2.1"/>'
  };
  const brandLogo = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#0B1F3A"/><path d="M5 17c4 0 4-6 8-6s4 6 10 6" fill="none" stroke="#6F8BFF" stroke-width="2.6" stroke-linecap="round"/><circle cx="23" cy="17" r="2.2" fill="#3CCB8E"/></svg>';
  const t = (vi, en) => D.getPrefs().language === 'en' ? en : vi;
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);

  function activeNavKey() {
    if (page === 'overview' && location.hash === '#lich') return 'calendar';
    return page;
  }

  function meHTML() {
    const session = D.getSession ? D.getSession() : null;
    if (session) {
      const name = session.name || session.email;
      const roleLabel = session.role === 'admin' ? t('Quản trị viên', 'Administrator') : session.role === 'employer' ? t('Nhà tuyển dụng', 'Employer') : t('Ứng viên', 'Candidate');
      return '<div class="me"><div class="avatar">' + esc(name.trim().charAt(0).toUpperCase()) + '</div><div class="me-info"><b title="' + esc(name) + '">' + esc(name) + '</b><span title="' + esc(roleLabel + (session.company ? ' · ' + session.company : '')) + '">' + esc(roleLabel) + (session.company ? ' · ' + esc(session.company) : '') + '</span></div><button type="button" class="logout" data-logout>' + t('Đăng xuất', 'Log out') + '</button></div>';
    }
    return '<a class="me login-cta" href="' + root + 'login.html" style="text-decoration:none"><div class="avatar" aria-hidden="true">→</div><div class="me-info"><b>' + t('Đăng nhập', 'Sign in') + '</b><span>' + t('Dùng tài khoản dùng thử', 'Try a demo account') + '</span></div></a>';
  }

  function navLink(key, href, label, current) {
    return '<a href="' + href + '" data-nav="' + key + '"' + (current === key ? ' aria-current="page"' : '') + '><svg viewBox="0 0 24 24" aria-hidden="true">' + icon[key] + '</svg>' + label + '</a>';
  }

  function syncActiveNav() {
    const host = document.getElementById('sidebar-root');
    if (!host) return;
    const current = activeNavKey();
    host.querySelectorAll('.nav a[data-nav]').forEach(link => {
      if (link.dataset.nav === current) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }

  function renderShell() {
    const host = document.getElementById('sidebar-root');
    if (host) {
      const current = activeNavKey();
      host.innerHTML = '<aside class="side"><a class="brand" href="' + root + 'recruitment-dashboard.html">' + brandLogo + 'Mạch Việc</a>' +
        '<div class="nav-caption">' + t('Không gian nhà tuyển dụng', 'Recruiter workspace') + '</div><nav class="nav" aria-label="' + t('Điều hướng chính', 'Main navigation') + '">' +
        navLink('overview', root + 'recruitment-dashboard.html', t('Tổng quan', 'Overview'), current) +
        navLink('jobs', root + 'employer/jobs.html', t('Tin tuyển dụng', 'Job posts'), current) +
        navLink('people', root + 'employer/candidates.html', t('Ứng viên', 'Candidates'), current) +
        navLink('calendar', root + 'recruitment-dashboard.html#lich', t('Lịch phỏng vấn', 'Interviews'), current) +
        navLink('report', root + 'reports/index.html', t('Báo cáo', 'Reports'), current) +
        navLink('settings', root + 'settings/index.html', t('Cài đặt', 'Settings'), current) + '</nav>' +
        '<div class="side-links">' +
        '<a class="role-switch" href="' + root + 'ViệcNhà - Tìm việc và ứng tuyển.html"><strong>' + t('Đang ở vai trò nhà tuyển dụng', 'Recruiter view') + '</strong><span>' + t('Chuyển sang khu vực ứng viên →', 'Switch to candidate view →') + '</span></a>' +
        '<a class="role-switch" href="' + root + 'admin.html"><strong>' + t('Quản trị hệ thống', 'System admin') + '</strong><span>' + t('Mở cổng quản trị Mạch Việc →', 'Open admin console →') + '</span></a>' +
        '</div>' +
        meHTML() + '</aside>';
    }
    renderMaintenanceBanner();
    translate();
  }

  function renderMaintenanceBanner() {
    const main = document.querySelector('main');
    if (!main) return;
    const old = main.querySelector('.maint-banner');
    if (old) old.remove();
    const maint = D.getAdminSettings ? D.getAdminSettings().maint : false;
    if (!maint) return;
    const div = document.createElement('div');
    div.className = 'maint-banner';
    div.setAttribute('role', 'status');
    div.textContent = t('Hệ thống đang ở chế độ bảo trì do quản trị viên bật. Một số thay đổi có thể tạm hoãn hiển thị với ứng viên.', 'System maintenance mode is active. Candidate-facing updates may be paused.');
    main.prepend(div);
  }

  function translate() {
    const prefs = D.getPrefs();
    document.documentElement.lang = prefs.language === 'en' ? 'en' : 'vi';
    document.querySelectorAll('[data-vi][data-en]').forEach(el => { el.textContent = el.dataset[prefs.language === 'en' ? 'en' : 'vi']; });
    document.querySelectorAll('[data-placeholder-vi][data-placeholder-en]').forEach(el => { el.placeholder = el.dataset[prefs.language === 'en' ? 'placeholderEn' : 'placeholderVi']; });
  }

  function applyTheme() {
    const theme = D.getPrefs().theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    if (document.body) document.body.dataset.theme = theme;
  }

  function notify(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(notify.timer);
    notify.timer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  window.MachViecUI = {
    t,
    translate,
    applyTheme,
    refreshShell: renderShell,
    notify,
    escape: esc,
    salary: job => job.salaryMin + '–' + job.salaryMax + ' triệu',
    date: value => {
      if (!value) return '—';
      const d = new Date(value + 'T00:00:00');
      return d.toLocaleDateString(D.getPrefs().language === 'en' ? 'en-GB' : 'vi-VN');
    }
  };

  applyTheme();
  renderShell();
  window.addEventListener('hashchange', syncActiveNav);
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-logout]');
    if (!button) return;
    D.clearSession();
    location.href = root + 'login.html';
  });
  window.addEventListener('storage', event => {
    if (event.key === 'mach-viec.preferences.v1') { applyTheme(); renderShell(); }
    if (event.key === 'mach-viec.admin.v1') { renderMaintenanceBanner(); }
  });
})();
