(function () {
  'use strict';
  const STATE_KEY = 'mach-viec.recruitment.v1';
  const PREF_KEY = 'mach-viec.preferences.v1';
  const ADMIN_KEY = 'mach-viec.admin.v1';
  let memoryState = null;
  let memoryPrefs = { theme: 'light', language: 'vi' };
  let memoryAdmin = null;

  const seedJobs = [
    { id: 101, title: 'Frontend Engineer', department: 'Kỹ thuật', location: 'Hà Nội', type: 'Toàn thời gian', level: 'Nhân viên', salaryMin: 30, salaryMax: 45, deadline: '2026-12-15', headcount: 2, status: 'open', company: 'Công ty Mạch Việc', createdAt: '2026-11-08', description: 'Xây dựng sản phẩm web có trải nghiệm nhanh, dễ tiếp cận và ổn định.', requirements: 'Từ 3 năm kinh nghiệm với React. Hiểu REST API, kiểm thử và làm việc theo nhóm.', benefits: 'Bảo hiểm đầy đủ, thưởng hiệu suất, ngân sách học tập.', skills: ['React', 'TypeScript', 'REST API'], applications: 0 },
    { id: 102, title: 'Chuyên viên phân tích dữ liệu', department: 'Dữ liệu', location: 'TP. Hồ Chí Minh', type: 'Toàn thời gian', level: 'Nhân viên', salaryMin: 22, salaryMax: 32, deadline: '2026-12-10', headcount: 1, status: 'open', company: 'Công ty Mạch Việc', createdAt: '2026-11-09', description: 'Phân tích hành vi khách hàng và chuyển dữ liệu thành khuyến nghị kinh doanh.', requirements: 'Có kinh nghiệm SQL, dashboard và trình bày kết quả với các nhóm liên quan.', benefits: 'Lương tháng 13, bảo hiểm sức khỏe, giờ làm linh hoạt.', skills: ['SQL', 'Power BI', 'Python'], applications: 0 },
    { id: 103, title: 'Product Designer', department: 'Sản phẩm', location: 'Làm việc từ xa', type: 'Toàn thời gian', level: 'Trưởng nhóm', salaryMin: 28, salaryMax: 40, deadline: '2026-12-20', headcount: 1, status: 'open', company: 'Công ty Mạch Việc', createdAt: '2026-11-10', description: 'Thiết kế luồng sản phẩm từ nghiên cứu người dùng đến bàn giao cho kỹ thuật.', requirements: 'Có portfolio sản phẩm số, thành thạo Figma và tư duy thiết kế hệ thống.', benefits: 'Làm việc linh hoạt, ngân sách thiết bị và phát triển chuyên môn.', skills: ['Figma', 'UX research', 'Design system'], applications: 0 },
    { id: 104, title: 'Chuyên viên tuyển dụng', department: 'Nhân sự', location: 'Đà Nẵng', type: 'Toàn thời gian', level: 'Nhân viên', salaryMin: 16, salaryMax: 23, deadline: '2026-11-30', headcount: 1, status: 'paused', company: 'Công ty Mạch Việc', createdAt: '2026-10-28', description: 'Phối hợp với các phòng ban để triển khai quy trình tuyển dụng đầu cuối.', requirements: 'Từ 2 năm kinh nghiệm tuyển dụng, giao tiếp tốt và làm việc có tổ chức.', benefits: 'Thưởng tuyển dụng, bảo hiểm đầy đủ, đội ngũ hỗ trợ cởi mở.', skills: ['Sourcing', 'Phỏng vấn', 'ATS'], applications: 0 }
  ];

  const seedCandidates = [
    { id: 'cv-01', name: 'Nguyễn Minh Anh', role: 'Frontend Engineer', location: 'Hà Nội', experience: 5, education: 'Đại học Bách khoa Hà Nội', skills: ['React', 'TypeScript', 'REST API', 'Jest', 'CSS'], summary: 'Kỹ sư giao diện tập trung vào hiệu năng và khả năng tiếp cận. Đã dẫn dắt cải tiến design system cho sản phẩm B2B.', updated: '2 giờ trước' },
    { id: 'cv-02', name: 'Trần Quốc Bảo', role: 'Data Analyst', location: 'TP. Hồ Chí Minh', experience: 4, education: 'Đại học Kinh tế TP.HCM', skills: ['SQL', 'Power BI', 'Python', 'A/B testing'], summary: 'Phân tích dữ liệu sản phẩm và vận hành. Từng xây dashboard giúp giảm 18% thời gian lập báo cáo.', updated: 'Hôm nay' },
    { id: 'cv-03', name: 'Lê Thu Hà', role: 'Product Designer', location: 'Làm việc từ xa', experience: 6, education: 'Đại học Kiến trúc Hà Nội', skills: ['Figma', 'UX research', 'Design system', 'Prototyping'], summary: 'Thiết kế sản phẩm tài chính và thương mại điện tử, phối hợp chặt với kỹ thuật và nghiên cứu người dùng.', updated: 'Hôm qua' },
    { id: 'cv-04', name: 'Phạm Hoàng Long', role: 'Frontend Engineer', location: 'Đà Nẵng', experience: 3, education: 'Đại học CNTT & Truyền thông Việt-Hàn', skills: ['Vue', 'JavaScript', 'REST API', 'Cypress'], summary: 'Phát triển giao diện web cho nền tảng SaaS, chú trọng chất lượng mã và phối hợp nhóm.', updated: '1 ngày trước' },
    { id: 'cv-05', name: 'Vũ Ngọc Linh', role: 'Recruiter', location: 'Hà Nội', experience: 7, education: 'Đại học Lao động - Xã hội', skills: ['Sourcing', 'Phỏng vấn', 'ATS', 'Employer branding'], summary: 'Tuyển dụng nhân sự công nghệ và xây dựng quy trình đánh giá theo năng lực.', updated: '3 ngày trước' },
    { id: 'cv-06', name: 'Đặng Gia Huy', role: 'Data Analyst', location: 'Hà Nội', experience: 2, education: 'Đại học FPT', skills: ['SQL', 'Python', 'Tableau', 'Excel'], summary: 'Chuyên viên phân tích dữ liệu mới, có kinh nghiệm xây báo cáo và tự động hóa tác vụ định kỳ.', updated: '4 ngày trước' },
    { id: 'cv-07', name: 'Bùi Mai Phương', role: 'Product Designer', location: 'TP. Hồ Chí Minh', experience: 4, education: 'Đại học Văn Lang', skills: ['Figma', 'Prototyping', 'UX research', 'Usability testing'], summary: 'Thiết kế trải nghiệm đa nền tảng, thực hiện phỏng vấn và kiểm thử khả năng sử dụng.', updated: 'Tuần này' },
    { id: 'cv-08', name: 'Hoàng Đức Thành', role: 'Frontend Engineer', location: 'TP. Hồ Chí Minh', experience: 8, education: 'Đại học Bách khoa TP.HCM', skills: ['React', 'TypeScript', 'Node.js', 'Design system'], summary: 'Kỹ sư cấp cao, từng xây thư viện component dùng chung và hướng dẫn nhóm 5 người.', updated: 'Tuần này' }
  ];

  const defaultAdminSettings = {
    name: 'Mạch Việc',
    mail: 'hotro@machviec.example',
    maint: false,
    auto: true,
    sla: '24',
    words: 'đặt cọc, nộp phí hồ sơ, đa cấp, việc nhẹ lương cao, ngoại hình',
    tfa: true,
    idle: '30',
    fails: '5',
    mailApproved: true,
    mailNudge: true,
    mailDigest: false,
    keep: '24',
    dsr: '72'
  };

  const defaultCategories = {
    ind: [['Công nghệ thông tin', 812], ['Kinh doanh và bán hàng', 640], ['Marketing và truyền thông', 388], ['Tài chính và kế toán', 356], ['Sản xuất', 301], ['Giáo dục', 244], ['Y tế', 198], ['Du lịch và nhà hàng', 187], ['Logistics và vận tải', 162], ['Khác', 58]],
    loc: [['Hà Nội', 1320], ['TP. Hồ Chí Minh', 1494], ['Đà Nẵng', 286], ['Hải Phòng', 142], ['Cần Thơ', 96], ['Bình Dương', 188], ['Làm việc từ xa', 204]],
    skill: [['Tiếng Anh giao tiếp', 655], ['Chăm sóc khách hàng', 521], ['Excel nâng cao', 402], ['SQL', 233], ['React', 214], ['Kế toán thuế', 177], ['Thiết kế Figma', 158], ['Quản lý dự án', 140]]
  };

  const clone = value => JSON.parse(JSON.stringify(value));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

  const seedReviews = [
    { id: 'rev-1', jobId: '1', rating: 5, author: 'Minh Tuấn', comment: 'Quy trình phỏng vấn rõ ràng, chị HR hỗ trợ nhiệt tình.', createdAt: '2026-11-12' },
    { id: 'rev-2', jobId: '2', rating: 4, author: 'Lan Anh', comment: 'Môi trường làm việc từ xa linh hoạt, mô tả công việc sát thực tế.', createdAt: '2026-11-14' },
    { id: 'rev-3', jobId: '101', rating: 5, author: 'Hoàng Nam', comment: 'Phản hồi hồ sơ nhanh trong 24 giờ, phỏng vấn chuyên nghiệp.', createdAt: '2026-11-15' }
  ];

  const seedMessages = [
    { id: 'msg-1', threadKey: 'demo-job-1', senderRole: 'employer', senderName: 'Chị Lan · Công ty Cơ khí Hải Vân', text: 'Chào bạn, bộ phận Kế toán đã nhận được CV của bạn và hẹn lịch trao đổi vào tuần tới nhé.', sentAt: '2026-11-15T09:30:00.000Z' },
    { id: 'msg-2', threadKey: 'demo-job-1', senderRole: 'candidate', senderName: 'Ứng viên', text: 'Dạ em cảm ơn chị, em đã xác nhận lịch phỏng vấn trên hệ thống ạ.', sentAt: '2026-11-15T09:45:00.000Z' }
  ];

  const defaultState = () => ({ jobs: clone(seedJobs), applications: [], savedCandidates: [], reviews: clone(seedReviews), messages: clone(seedMessages), nextJobId: 105 });
  function readState() {
    try {
      const value = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
      if (value && Array.isArray(value.jobs) && Array.isArray(value.applications)) {
        if (!Array.isArray(value.reviews)) value.reviews = clone(seedReviews);
        if (!Array.isArray(value.messages)) value.messages = clone(seedMessages);
        return value;
      }
    } catch (_) {}
    if (memoryState) return memoryState;
    const value = defaultState();
    writeState(value);
    return value;
  }
  function writeState(state) { memoryState = state; try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (_) {} }

  function readAdminStore() {
    try {
      const value = JSON.parse(localStorage.getItem(ADMIN_KEY) || 'null');
      if (value && typeof value === 'object') {
        memoryAdmin = value;
        return value;
      }
    } catch (_) {}
    if (memoryAdmin) return memoryAdmin;
    return null;
  }
  function writeAdminStore(data) {
    memoryAdmin = data;
    try { localStorage.setItem(ADMIN_KEY, JSON.stringify(data)); } catch (_) {}
  }

  function getAdminSettings() {
    const store = readAdminStore();
    return Object.assign({}, defaultAdminSettings, store && store.settings ? store.settings : {});
  }
  function saveAdminSettings(patch) {
    const store = readAdminStore() || {};
    store.settings = Object.assign({}, defaultAdminSettings, store.settings || {}, patch);
    writeAdminStore(store);
    return clone(store.settings);
  }
  function getAdminCategories() {
    const store = readAdminStore();
    if (store && store.categories) return clone(store.categories);
    return clone(defaultCategories);
  }
  function getAdminState() {
    const store = readAdminStore();
    return store ? clone(store) : null;
  }
  function saveAdminState(data) {
    const current = readAdminStore() || {};
    const merged = Object.assign({}, current, data);
    writeAdminStore(merged);
    return clone(merged);
  }

  function scanSensitiveWords(text) {
    const settings = getAdminSettings();
    const words = String(settings.words || '').split(',').map(w => w.trim()).filter(Boolean);
    const hay = norm(text);
    return words.filter(w => hay.includes(norm(w)));
  }

  function addCommunityReport(input) {
    const store = readAdminStore() || {};
    const reports = Array.isArray(store.reports) ? store.reports : [];
    const nextId = reports.reduce((m, r) => Math.max(m, Number(r.id) || 0), 20) + 1;
    const now = new Date();
    const pad = n => String(n).padStart(2, '0');
    const at = pad(now.getDate()) + '/' + pad(now.getMonth() + 1) + ', ' + pad(now.getHours()) + ':' + pad(now.getMinutes());
    const report = {
      id: nextId,
      type: input.type || 'job',
      tid: input.tid,
      sharedJobId: input.sharedJobId || null,
      targetName: input.targetName || '',
      reason: String(input.reason || '').trim(),
      by: String(input.by || 'Người dùng').trim(),
      at: at,
      sev: input.sev || 'med',
      st: 'new',
      h: 0,
      res: ''
    };
    reports.unshift(report);
    store.reports = reports;
    if (Array.isArray(store.logs)) {
      store.logs.unshift({ t: 'Vừa xong', who: report.by, act: 'Gửi báo cáo vi phạm', obj: report.targetName || ('#' + report.tid), type: 'duyet', ip: '113.161.40.xxx' });
    }
    writeAdminStore(store);
    return clone(report);
  }

  function getPrefs() {
    try { memoryPrefs = Object.assign({ theme: 'light', language: 'vi' }, JSON.parse(localStorage.getItem(PREF_KEY) || '{}')); }
    catch (_) {}
    return Object.assign({}, memoryPrefs);
  }
  function setPrefs(patch) {
    const prefs = Object.assign(getPrefs(), patch);
    memoryPrefs = prefs;
    try { localStorage.setItem(PREF_KEY, JSON.stringify(prefs)); } catch (_) {}
    return prefs;
  }

  function getJobs() { return clone(readState().jobs); }
  function saveJob(input) {
    const state = readState();
    const job = Object.assign({}, input);
    const session = getSession();
    if (!job.company && session && session.company) job.company = session.company;
    if (!job.company) job.company = 'Công ty Mạch Việc';
    if (job.id) {
      const index = state.jobs.findIndex(item => String(item.id) === String(job.id));
      if (index < 0) throw new Error('Không tìm thấy tin tuyển dụng cần cập nhật.');
      job.id = state.jobs[index].id;
      job.applications = state.jobs[index].applications || 0;
      state.jobs[index] = Object.assign({}, state.jobs[index], job, { updatedAt: new Date().toISOString() });
    } else {
      job.id = state.nextJobId++;
      job.applications = 0;
      job.createdAt = new Date().toISOString().slice(0, 10);
      state.jobs.unshift(job);
    }
    writeState(state);
    return clone(job);
  }
  function updateJob(id, patch) {
    const state = readState();
    const job = state.jobs.find(item => String(item.id) === String(id));
    if (!job) return null;
    Object.assign(job, patch, { updatedAt: new Date().toISOString() });
    writeState(state);
    return clone(job);
  }
  function getApplications() { return clone(readState().applications); }
  function addApplication(input) {
    const state = readState();
    const job = state.jobs.find(item => String(item.id) === String(input.jobId));
    if (!job) return null;
    const email = String(input.email || '').trim().toLowerCase();
    if (state.applications.some(item => String(item.jobId) === String(job.id) && item.email.toLowerCase() === email)) {
      return { duplicate: true };
    }
    const application = Object.assign({ id: 'app-' + Date.now(), status: 'new', appliedAt: new Date().toISOString() }, input, { jobId: job.id });
    state.applications.unshift(application);
    job.applications = state.applications.filter(item => String(item.jobId) === String(job.id)).length;
    writeState(state);
    return clone(application);
  }
  function updateApplication(id, patch) {
    const state = readState();
    const item = state.applications.find(application => application.id === id);
    if (!item) return null;
    Object.assign(item, patch, { updatedAt: new Date().toISOString() });
    writeState(state);
    return clone(item);
  }
  function getCandidates() { return clone(seedCandidates); }
  function toggleCandidate(id) {
    const state = readState();
    const index = state.savedCandidates.indexOf(id);
    if (index < 0) state.savedCandidates.push(id); else state.savedCandidates.splice(index, 1);
    writeState(state);
    return state.savedCandidates.slice();
  }
  function getSavedCandidates() { return clone(readState().savedCandidates); }

  function getJobReviews(jobId) {
    const reviews = readState().reviews || [];
    return clone(reviews.filter(r => String(r.jobId) === String(jobId)));
  }
  function addJobReview(input) {
    const state = readState();
    state.reviews = Array.isArray(state.reviews) ? state.reviews : [];
    const review = {
      id: 'rev-' + Date.now(),
      jobId: String(input.jobId),
      rating: Math.max(1, Math.min(5, Number(input.rating) || 5)),
      author: String(input.author || 'Ứng viên').trim(),
      comment: String(input.comment || '').trim(),
      createdAt: new Date().toISOString().slice(0, 10)
    };
    state.reviews.unshift(review);
    writeState(state);
    return clone(review);
  }

  function getMessages(threadKey) {
    const messages = readState().messages || [];
    return clone(messages.filter(m => String(m.threadKey) === String(threadKey)));
  }
  function sendMessage(input) {
    const state = readState();
    state.messages = Array.isArray(state.messages) ? state.messages : [];
    const msg = {
      id: 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      threadKey: String(input.threadKey),
      senderRole: input.senderRole === 'employer' ? 'employer' : 'candidate',
      senderName: String(input.senderName || (input.senderRole === 'employer' ? 'Nhà tuyển dụng' : 'Ứng viên')).trim(),
      text: String(input.text || '').trim(),
      sentAt: new Date().toISOString()
    };
    if (!msg.text) return null;
    state.messages.push(msg);
    writeState(state);
    return clone(msg);
  }

  function sendOffer(appId, offerInput) {
    const state = readState();
    const item = state.applications.find(a => a.id === appId);
    if (!item) return null;
    item.offer = {
      salary: String(offerInput.salary || '').trim(),
      startDate: String(offerInput.startDate || '').trim(),
      location: String(offerInput.location || '').trim(),
      deadline: String(offerInput.deadline || '').trim(),
      note: String(offerInput.note || '').trim(),
      status: 'pending',
      sentAt: new Date().toISOString()
    };
    if (['new', 'reviewing', 'shortlisted', 'interview'].includes(item.status)) {
      item.status = 'interview';
    }
    item.updatedAt = new Date().toISOString();
    writeState(state);
    return clone(item);
  }

  function respondOffer(appId, decision) {
    const state = readState();
    const item = state.applications.find(a => a.id === appId);
    if (!item || !item.offer) return null;
    item.offer.status = decision === 'accepted' ? 'accepted' : 'declined';
    item.offer.respondedAt = new Date().toISOString();
    if (decision === 'accepted') item.status = 'accepted';
    item.updatedAt = new Date().toISOString();
    writeState(state);
    return clone(item);
  }

  /* ===== Tài khoản & phiên đăng nhập (bản demo tĩnh) ===== */
  const SESSION_KEY = 'mach-viec.session.v1';
  const ACCOUNTS_KEY = 'mach-viec.accounts.v1';
  let memorySession = null;
  let memoryAccounts = null;
  const demoAccounts = [
    { id: 'acc-candidate', role: 'candidate', name: 'Nguyễn Văn Bình', email: 'ungvien@demo.vn', password: 'demo123', status: 'active' },
    { id: 'acc-employer', role: 'employer', name: 'Linh Nguyễn', company: 'Công ty Mạch Việc', email: 'ntd@demo.vn', password: 'demo123', status: 'active' },
    { id: 'acc-admin', role: 'admin', name: 'Đào Minh Quân', email: 'admin@demo.vn', password: 'demo123', status: 'active' }
  ];
  function readAccounts() {
    if (memoryAccounts) return memoryAccounts;
    try {
      const value = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || 'null');
      if (Array.isArray(value) && value.some(item => item && item.email === 'ungvien@demo.vn')) {
        demoAccounts.forEach(demo => {
          if (!value.some(item => item && item.email === demo.email)) value.push(clone(demo));
        });
        memoryAccounts = value;
        return value;
      }
    } catch (_) {}
    memoryAccounts = clone(demoAccounts);
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(memoryAccounts)); } catch (_) {}
    return memoryAccounts;
  }
  function writeAccounts(accounts) {
    memoryAccounts = accounts;
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); } catch (_) {}
  }
  function publicAccount(account) { const copy = clone(account); delete copy.password; return copy; }
  function getAccounts() { return readAccounts().map(publicAccount); }
  function updateAccountStatus(emailOrId, status, lockReason) {
    const accounts = readAccounts();
    const target = accounts.find(a => a.id === emailOrId || a.email.toLowerCase() === String(emailOrId || '').toLowerCase());
    if (!target) return null;
    target.status = status;
    if (lockReason !== undefined) target.lockReason = lockReason;
    writeAccounts(accounts);
    return publicAccount(target);
  }
  function getSession() {
    if (memorySession) return clone(memorySession);
    try {
      const value = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
      if (value && (value.role === 'candidate' || value.role === 'employer' || value.role === 'admin') && value.email) { memorySession = value; return clone(value); }
    } catch (_) {}
    return null;
  }
  function setSession(session) {
    memorySession = session;
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (_) {}
    return clone(session);
  }
  function clearSession() {
    memorySession = null;
    try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
  }
  function verifyAccount(email, password) {
    const normalized = String(email || '').trim().toLowerCase();
    const account = readAccounts().find(item => item.email.toLowerCase() === normalized && item.password === String(password || ''));
    if (!account) return null;
    if (account.status === 'locked') return { locked: true, reason: account.lockReason || '', email: account.email };
    return publicAccount(account);
  }
  function registerAccount(input) {
    const email = String(input.email || '').trim().toLowerCase();
    if (!email) throw new Error('Email là trường bắt buộc.');
    if (readAccounts().some(item => item.email.toLowerCase() === email)) throw new Error('Email này đã có tài khoản. Hãy đăng nhập hoặc dùng email khác.');
    const account = { id: 'acc-' + Date.now(), role: input.role === 'employer' ? 'employer' : 'candidate', name: String(input.name || '').trim(), email: email, password: String(input.password || ''), status: input.role === 'employer' ? 'pending' : 'active', createdAt: new Date().toISOString().slice(0, 10) };
    if (input.company) account.company = String(input.company).trim();
    writeAccounts(readAccounts().concat([account]));
    return publicAccount(account);
  }

  window.MachViec = {
    getJobs, saveJob, updateJob,
    getApplications, addApplication, updateApplication,
    getCandidates, toggleCandidate, getSavedCandidates,
    getJobReviews, addJobReview,
    getMessages, sendMessage,
    sendOffer, respondOffer,
    getPrefs, setPrefs,
    getSession, setSession, clearSession,
    verifyAccount, registerAccount, getAccounts, updateAccountStatus,
    getAdminSettings, saveAdminSettings, getAdminCategories,
    getAdminState, saveAdminState, scanSensitiveWords, addCommunityReport
  };
})();
