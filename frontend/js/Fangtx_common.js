/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

const Fangtx_icons = {
  bookstore: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
  shortplay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>',
  bookshelf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="5" height="16" rx="1"/><rect x="10" y="6" width="5" height="14" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/></svg>',
  profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></svg>',
  ai: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="5" y="5" width="14" height="14" rx="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><path d="m10 10 4 4M14 10l-4 4"/></svg>',
  admin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V8l8-5 8 5v12"/><path d="M9 20v-6h6v6"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5"/><path d="m14 8 4 4-4 4M18 12H9"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5 4 4M4 20l4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10z"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/></svg>'
};

const Fangtx_navConfig = [
  { key: 'bookstore', label: '书城', href: 'bookstore.html' },
  { key: 'shortplay', label: '短剧', href: 'shortplay.html' },
  { key: 'bookshelf', label: '书架', href: 'bookshelf.html' },
  { key: 'profile', label: '我的', href: 'profile.html' }
];

function Fangtx_renderNav(Fangtx_activeKey) {
  const Fangtx_nav = document.getElementById('Fangtx_nav');
  if (!Fangtx_nav) return;
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_navConfig) {
    const Fangtx_activeClass = Fangtx_item.key === Fangtx_activeKey ? ' Fangtx_active' : '';
    Fangtx_html += '<a class="Fangtx_navItem' + Fangtx_activeClass + '" href="' + Fangtx_item.href + '">'
      + Fangtx_icons[Fangtx_item.key] + '<span>' + Fangtx_item.label + '</span></a>';
  }
  Fangtx_nav.innerHTML = Fangtx_html;
}

/* ============ 登录态：token 保存在 localStorage，刷新后仍保持登录 ============ */
function Fangtx_getToken() {
  try { return localStorage.getItem('Fangtx_token') || ''; } catch (Fangtx_error) { return ''; }
}

function Fangtx_setAuth(Fangtx_token, Fangtx_user) {
  try {
    localStorage.setItem('Fangtx_token', Fangtx_token);
    localStorage.setItem('Fangtx_user', JSON.stringify(Fangtx_user || {}));
  } catch (Fangtx_error) {
    console.error('[Fangtx] 保存登录态失败：', Fangtx_error);
  }
}

function Fangtx_getUser() {
  try { return JSON.parse(localStorage.getItem('Fangtx_user') || '{}'); } catch (Fangtx_error) { return {}; }
}

function Fangtx_clearAuth() {
  try {
    localStorage.removeItem('Fangtx_token');
    localStorage.removeItem('Fangtx_user');
  } catch (Fangtx_error) {
    console.error('[Fangtx] 清除登录态失败：', Fangtx_error);
  }
}

function Fangtx_isLogin() {
  return !!Fangtx_getToken();
}

/** 统一请求：JSON 响应 + token 自动携带 + 401 统一跳登录 */
async function Fangtx_fetchData(Fangtx_url, Fangtx_options) {
  const Fangtx_config = Object.assign({}, Fangtx_options || {});
  const Fangtx_headers = Object.assign({}, Fangtx_config.headers || {});
  if (Fangtx_config.body && typeof Fangtx_config.body !== 'string') {
    Fangtx_headers['Content-Type'] = 'application/json';
    Fangtx_config.body = JSON.stringify(Fangtx_config.body);
  }
  const Fangtx_token = Fangtx_getToken();
  if (Fangtx_token) Fangtx_headers.Authorization = 'Bearer ' + Fangtx_token;
  Fangtx_config.headers = Fangtx_headers;

  try {
    const Fangtx_response = await fetch(Fangtx_url, Fangtx_config);
    const Fangtx_result = await Fangtx_response.json();
    if (Fangtx_result.code === 0) {
      console.log('[Fangtx] 接口返回成功：' + Fangtx_url, Fangtx_result);
      return Fangtx_result.data;
    }
    console.error('[Fangtx] 接口返回业务错误：' + Fangtx_url, Fangtx_result);
    if (Fangtx_result.code === 401 && !/login\.html/.test(location.pathname)) {
      Fangtx_clearAuth();
      Fangtx_showToast('登录已失效，请重新登录');
      setTimeout(function () { location.href = 'login.html'; }, 800);
    }
    return null;
  } catch (Fangtx_error) {
    console.error('[Fangtx] 接口请求失败：' + Fangtx_url, Fangtx_error);
    return null;
  }
}

function Fangtx_formatCount(Fangtx_value) {
  const Fangtx_number = Number(Fangtx_value) || 0;
  if (Fangtx_number >= 100000000) {
    return (Fangtx_number / 100000000).toFixed(1).replace(/\.0$/, '') + '亿';
  }
  if (Fangtx_number >= 10000) {
    return (Fangtx_number / 10000).toFixed(1).replace(/\.0$/, '') + '万';
  }
  return String(Fangtx_number);
}

function Fangtx_escapeHtml(Fangtx_text) {
  const Fangtx_div = document.createElement('div');
  Fangtx_div.textContent = Fangtx_text == null ? '' : String(Fangtx_text);
  return Fangtx_div.innerHTML;
}

let Fangtx_toastTimer = null;
function Fangtx_showToast(Fangtx_message) {
  let Fangtx_toast = document.getElementById('Fangtx_toast');
  if (!Fangtx_toast) {
    Fangtx_toast = document.createElement('div');
    Fangtx_toast.id = 'Fangtx_toast';
    Fangtx_toast.className = 'Fangtx_toast';
    Fangtx_toast.setAttribute('role', 'status');
    document.body.appendChild(Fangtx_toast);
  }
  Fangtx_toast.textContent = Fangtx_message;
  Fangtx_toast.classList.add('Fangtx_show');
  clearTimeout(Fangtx_toastTimer);
  Fangtx_toastTimer = setTimeout(function () {
    Fangtx_toast.classList.remove('Fangtx_show');
  }, 1800);
}

function Fangtx_setupTabs(Fangtx_containerId, Fangtx_callback) {
  const Fangtx_container = document.getElementById(Fangtx_containerId);
  if (!Fangtx_container) return;
  Fangtx_container.addEventListener('click', function (Fangtx_event) {
    const Fangtx_tab = Fangtx_event.target.closest('.Fangtx_topTab, .Fangtx_filterChip');
    if (!Fangtx_tab) return;
    const Fangtx_all = Fangtx_container.querySelectorAll('.Fangtx_topTab, .Fangtx_filterChip');
    for (const Fangtx_node of Fangtx_all) Fangtx_node.classList.remove('Fangtx_active');
    Fangtx_tab.classList.add('Fangtx_active');
    Fangtx_callback(Fangtx_tab.dataset.value || Fangtx_tab.textContent.trim());
  });
}

/** 分页组件：由接口返回的 page/totalPages 驱动 */
function Fangtx_renderPagination(Fangtx_containerId, Fangtx_result, Fangtx_onChange) {
  const Fangtx_container = document.getElementById(Fangtx_containerId);
  if (!Fangtx_container) return;
  const Fangtx_page = Fangtx_result.page || 1;
  const Fangtx_totalPages = Fangtx_result.totalPages || 1;
  let Fangtx_html = '<button type="button" data-page="' + (Fangtx_page - 1) + '"' + (Fangtx_page <= 1 ? ' disabled' : '') + '>上一页</button>';
  Fangtx_html += '<span>' + Fangtx_page + ' / ' + Fangtx_totalPages + ' 页 · 共 ' + (Fangtx_result.total || 0) + ' 条</span>';
  Fangtx_html += '<button type="button" data-page="' + (Fangtx_page + 1) + '"' + (Fangtx_page >= Fangtx_totalPages ? ' disabled' : '') + '>下一页</button>';
  Fangtx_container.innerHTML = Fangtx_html;
  Fangtx_container.onclick = function (Fangtx_event) {
    const Fangtx_button = Fangtx_event.target.closest('button[data-page]');
    if (!Fangtx_button || Fangtx_button.disabled) return;
    Fangtx_onChange(Number(Fangtx_button.dataset.page));
  };
}

/** 表单校验：返回错误提示，成功返回空字符串 */
function Fangtx_validate(Fangtx_rules) {
  for (const Fangtx_rule of Fangtx_rules) {
    const Fangtx_value = String(Fangtx_rule.value || '').trim();
    if (!Fangtx_value) {
      if (Fangtx_rule.optional) continue;
      return Fangtx_rule.label + '不能为空';
    }
    if (Fangtx_rule.pattern && !Fangtx_rule.pattern.test(Fangtx_value)) return Fangtx_rule.tip || Fangtx_rule.label + '格式不正确';
  }
  return '';
}

/** 返回顶部按钮：滚动监听 + 平滑滚动动画 */
function Fangtx_initBackTop() {
  const Fangtx_button = document.getElementById('Fangtx_backTop');
  if (!Fangtx_button) return;
  const Fangtx_scroller = document.getElementById('Fangtx_main') || window;
  Fangtx_scroller.addEventListener('scroll', function () {
    const Fangtx_top = Fangtx_scroller === window ? window.scrollY : Fangtx_scroller.scrollTop;
    Fangtx_button.classList.toggle('Fangtx_show', Fangtx_top > 160);
  }, { passive: true });
  Fangtx_button.addEventListener('click', function () {
    if (Fangtx_scroller === window) window.scrollTo({ top: 0, behavior: 'smooth' });
    else Fangtx_scroller.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
