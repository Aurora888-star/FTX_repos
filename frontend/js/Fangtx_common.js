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

/* ============ 本地用户库：后台服务未启动时，登录/注册改用 localStorage 持久化 ============ */
const Fangtx_localUsersKey = 'Fangtx_localUsers';

/** 本地密码散列（演示用途，避免明文存储；与后端 scrypt 体系相互独立） */
function Fangtx_hashLocalPassword(Fangtx_password) {
  let Fangtx_hash = 0x811c9dc5;
  const Fangtx_text = String(Fangtx_password == null ? '' : Fangtx_password);
  for (let Fangtx_i = 0; Fangtx_i < Fangtx_text.length; Fangtx_i++) {
    Fangtx_hash ^= Fangtx_text.charCodeAt(Fangtx_i);
    Fangtx_hash = Math.imul(Fangtx_hash, 0x01000193);
  }
  return 'local$' + (Fangtx_hash >>> 0).toString(16);
}

/** 预置账号：FTX（咩咩）与演示管理员，资料与后端种子保持一致 */
function Fangtx_defaultLocalUsers() {
  return [
    { Fangtx_id: 100, Fangtx_username: 'FTX', Fangtx_password: Fangtx_hashLocalPassword('ftx12345678'), Fangtx_role: 'user', Fangtx_nickname: '咩咩', Fangtx_avatar_color: '#4a90d9', Fangtx_following: 12, Fangtx_fans: 34, Fangtx_likes: 56, Fangtx_rescue: 7, Fangtx_gold: 88, Fangtx_balance: 6.66, Fangtx_email: 'fangtianxiao@neu.com', Fangtx_phone: '19741106845', Fangtx_create_time: '2026-12-04 00:00:00' },
    { Fangtx_id: 1, Fangtx_username: 'fangtx', Fangtx_password: Fangtx_hashLocalPassword('123456'), Fangtx_role: 'admin', Fangtx_nickname: '番茄书友', Fangtx_avatar_color: '#4a90d9', Fangtx_following: 1, Fangtx_fans: 0, Fangtx_likes: 0, Fangtx_rescue: 0, Fangtx_gold: 0, Fangtx_balance: 1.69, Fangtx_email: 'fangtx@example.com', Fangtx_phone: '13800000001', Fangtx_create_time: '2026-11-01 10:00:00' }
  ];
}

function Fangtx_readLocalUsers() {
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_localUsersKey);
    if (Fangtx_raw) {
      const Fangtx_list = JSON.parse(Fangtx_raw);
      if (Array.isArray(Fangtx_list) && Fangtx_list.length) return Fangtx_list;
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地用户库失败：', Fangtx_error);
  }
  const Fangtx_defaults = Fangtx_defaultLocalUsers();
  Fangtx_writeLocalUsers(Fangtx_defaults);
  return Fangtx_defaults;
}

function Fangtx_writeLocalUsers(Fangtx_list) {
  try {
    localStorage.setItem(Fangtx_localUsersKey, JSON.stringify(Fangtx_list));
  } catch (Fangtx_error) {
    console.error('[Fangtx] 保存本地用户库失败：', Fangtx_error);
  }
}

function Fangtx_publicLocalUser(Fangtx_user) {
  const Fangtx_copy = Object.assign({}, Fangtx_user);
  delete Fangtx_copy.Fangtx_password;
  return Fangtx_copy;
}

/** 本地 token：格式与后端一致（header.payload.signature），仅用于本地降级态 */
function Fangtx_localToken(Fangtx_user) {
  const Fangtx_header = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9';
  const Fangtx_payload = btoa(JSON.stringify({
    id: Fangtx_user.Fangtx_id,
    username: Fangtx_user.Fangtx_username,
    role: Fangtx_user.Fangtx_role || 'user',
    iat: Date.now(),
    exp: Date.now() + 72 * 3600 * 1000
  })).replace(/=+$/, '');
  return Fangtx_header + '.' + Fangtx_payload + '.local';
}

function Fangtx_localLogin(Fangtx_body) {
  const Fangtx_username = String((Fangtx_body || {}).username || '').trim();
  const Fangtx_password = String((Fangtx_body || {}).password || '');
  const Fangtx_user = Fangtx_readLocalUsers().find(function (Fangtx_item) {
    return Fangtx_item.Fangtx_username === Fangtx_username;
  });
  if (!Fangtx_user || Fangtx_user.Fangtx_password !== Fangtx_hashLocalPassword(Fangtx_password)) return null;
  console.log('[Fangtx] 本地账号登录成功：' + Fangtx_username);
  return { token: Fangtx_localToken(Fangtx_user), user: Fangtx_publicLocalUser(Fangtx_user) };
}

function Fangtx_localRegister(Fangtx_body) {
  const Fangtx_bodyData = Fangtx_body || {};
  const Fangtx_username = String(Fangtx_bodyData.username || '').trim();
  const Fangtx_users = Fangtx_readLocalUsers();
  if (Fangtx_users.some(function (Fangtx_item) { return Fangtx_item.Fangtx_username === Fangtx_username; })) return null;
  const Fangtx_newId = Math.max.apply(null, Fangtx_users.map(function (Fangtx_item) { return Number(Fangtx_item.Fangtx_id) || 0; })) + 1;
  const Fangtx_nickname = String(Fangtx_bodyData.nickname || '').trim() || Fangtx_username;
  Fangtx_users.push({
    Fangtx_id: Fangtx_newId,
    Fangtx_username: Fangtx_username,
    Fangtx_password: Fangtx_hashLocalPassword(Fangtx_bodyData.password),
    Fangtx_role: 'user',
    Fangtx_nickname: Fangtx_nickname,
    Fangtx_avatar_color: '#4a90d9',
    Fangtx_following: 0, Fangtx_fans: 0, Fangtx_likes: 0, Fangtx_rescue: 0, Fangtx_gold: 0, Fangtx_balance: 0,
    Fangtx_email: String(Fangtx_bodyData.email || '').trim(),
    Fangtx_phone: String(Fangtx_bodyData.phone || '').trim(),
    Fangtx_create_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
  });
  Fangtx_writeLocalUsers(Fangtx_users);
  console.log('[Fangtx] 本地账号注册成功：' + Fangtx_username);
  return Fangtx_localLogin({ username: Fangtx_username, password: Fangtx_bodyData.password });
}

function Fangtx_localMe() {
  const Fangtx_current = Fangtx_getUser();
  if (!Fangtx_current || !Fangtx_current.Fangtx_username) return null;
  const Fangtx_stored = Fangtx_readLocalUsers().find(function (Fangtx_item) {
    return Fangtx_item.Fangtx_username === Fangtx_current.Fangtx_username;
  });
  return { user: Fangtx_publicLocalUser(Fangtx_stored || Fangtx_current) };
}

/* ============ 本地书架库：服务未启动时加入/移出同样真实持久化 ============ */
const Fangtx_localShelfKey = 'Fangtx_localShelf';

/** 归一化书籍/书架条目字段，兼容详情书籍对象与接口 POST 参数 */
function Fangtx_shelfBookInfo(Fangtx_book) {
  const Fangtx_source = Fangtx_book || {};
  return {
    Fangtx_bookId: Number(Fangtx_source.Fangtx_id || Fangtx_source.bookId || 0),
    Fangtx_title: String(Fangtx_source.Fangtx_title || Fangtx_source.title || ''),
    Fangtx_coverText: String(Fangtx_source.Fangtx_cover_text || Fangtx_source.coverText || ''),
    Fangtx_color: String(Fangtx_source.Fangtx_cover_color || Fangtx_source.color || '#4a4a55'),
    Fangtx_progress: String(Fangtx_source.Fangtx_progress || Fangtx_source.progress || ''),
    Fangtx_badge: String(Fangtx_source.Fangtx_status_badge || Fangtx_source.badge || Fangtx_source.Fangtx_status || '更新'),
    Fangtx_chapterCount: Number(Fangtx_source.Fangtx_chapter_count || 0)
  };
}

/** 按书名/封面文字匹配，避免脏 book_id 导致书籍详情错位 */
function Fangtx_shelfMatch(Fangtx_item, Fangtx_book) {
  const Fangtx_a = Fangtx_shelfBookInfo(Fangtx_item);
  const Fangtx_b = Fangtx_shelfBookInfo(Fangtx_book);
  if (Fangtx_a.Fangtx_title && Fangtx_b.Fangtx_title) {
    if (Fangtx_a.Fangtx_title.indexOf(Fangtx_b.Fangtx_title) >= 0 || Fangtx_b.Fangtx_title.indexOf(Fangtx_a.Fangtx_title) >= 0) return true;
  }
  if (Fangtx_a.Fangtx_coverText && Fangtx_b.Fangtx_coverText) {
    if (Fangtx_a.Fangtx_coverText.indexOf(Fangtx_b.Fangtx_coverText) >= 0 || Fangtx_b.Fangtx_coverText.indexOf(Fangtx_a.Fangtx_coverText) >= 0) return true;
  }
  return false;
}

function Fangtx_writeLocalShelf(Fangtx_list) {
  try {
    localStorage.setItem(Fangtx_localShelfKey, JSON.stringify(Fangtx_list));
  } catch (Fangtx_error) {
    console.error('[Fangtx] 保存本地书架失败：', Fangtx_error);
  }
}

/** 首次读取时用真实种子初始化；允许空数组，全部移出后不再回填 */
function Fangtx_readLocalShelf() {
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_localShelfKey);
    if (Fangtx_raw !== null) {
      const Fangtx_list = JSON.parse(Fangtx_raw);
      if (Array.isArray(Fangtx_list)) return Fangtx_list;
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地书架失败：', Fangtx_error);
  }
  const Fangtx_defaults = typeof Fangtx_seedShelf === 'undefined'
    ? []
    : Fangtx_seedShelf.map(function (Fangtx_item) { return Object.assign({}, Fangtx_item); });
  Fangtx_writeLocalShelf(Fangtx_defaults);
  return Fangtx_defaults;
}

/** 查某本书在本地书架中的条目（按书名/封面文字） */
function Fangtx_findShelfEntry(Fangtx_book) {
  return Fangtx_readLocalShelf().find(function (Fangtx_item) {
    return Fangtx_shelfMatch(Fangtx_item, Fangtx_book);
  }) || null;
}

/** 加入本地书架，返回加入后的条目；已存在则直接返回原条目 */
function Fangtx_localShelfAdd(Fangtx_book) {
  const Fangtx_list = Fangtx_readLocalShelf();
  const Fangtx_existing = Fangtx_list.find(function (Fangtx_item) {
    return Fangtx_shelfMatch(Fangtx_item, Fangtx_book);
  });
  if (Fangtx_existing) return Fangtx_existing;
  const Fangtx_info = Fangtx_shelfBookInfo(Fangtx_book);
  const Fangtx_nextId = Fangtx_list.reduce(function (Fangtx_max, Fangtx_item) {
    return Math.max(Fangtx_max, Number(Fangtx_item.Fangtx_id) || 0);
  }, 0) + 1;
  const Fangtx_item = {
    Fangtx_id: Fangtx_nextId,
    Fangtx_book_id: Fangtx_info.Fangtx_bookId,
    Fangtx_title: Fangtx_info.Fangtx_title || ('书籍' + Fangtx_info.Fangtx_bookId),
    Fangtx_type: '阅读',
    Fangtx_progress: Fangtx_info.Fangtx_progress || ('1章/' + (Fangtx_info.Fangtx_chapterCount || '?') + '章'),
    Fangtx_status_badge: Fangtx_info.Fangtx_badge,
    Fangtx_cover_color: Fangtx_info.Fangtx_color,
    Fangtx_cover_text: Fangtx_info.Fangtx_coverText || Fangtx_info.Fangtx_title,
    Fangtx_update_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
  };
  Fangtx_list.push(Fangtx_item);
  Fangtx_writeLocalShelf(Fangtx_list);
  console.log('[Fangtx] 本地书架已加入：' + Fangtx_item.Fangtx_title);
  return Fangtx_item;
}

/** 按书架条目 id 移出 */
function Fangtx_localShelfRemoveById(Fangtx_shelfId) {
  const Fangtx_list = Fangtx_readLocalShelf();
  const Fangtx_index = Fangtx_list.findIndex(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_id) === String(Fangtx_shelfId);
  });
  if (Fangtx_index < 0) return null;
  const Fangtx_removed = Fangtx_list.splice(Fangtx_index, 1)[0];
  Fangtx_writeLocalShelf(Fangtx_list);
  console.log('[Fangtx] 本地书架已移出：' + Fangtx_removed.Fangtx_title);
  return Fangtx_removed;
}

/** 按书籍移出本地书架 */
function Fangtx_localShelfRemove(Fangtx_book) {
  const Fangtx_entry = Fangtx_findShelfEntry(Fangtx_book);
  if (!Fangtx_entry) return null;
  return Fangtx_localShelfRemoveById(Fangtx_entry.Fangtx_id);
}

/** 统一请求：JSON 响应 + token 自动携带 + 401 统一跳登录 */
async function Fangtx_fetchData(Fangtx_url, Fangtx_options) {
  /* file:// 直开页面时把 /api 指向本地服务；服务未启动会自动走本地降级 */
  if (location.protocol === 'file:' && Fangtx_url.charAt(0) === '/') {
    Fangtx_url = 'http://localhost:8733' + Fangtx_url;
  }
  const Fangtx_config = Object.assign({}, Fangtx_options || {});
  const Fangtx_method = String(Fangtx_config.method || 'GET').toUpperCase();
  const Fangtx_headers = Object.assign({}, Fangtx_config.headers || {});
  /* 保留原始 body：服务未启动时用户接口要用它做本地降级 */
  const Fangtx_rawBody = Fangtx_config.body && typeof Fangtx_config.body !== 'string' ? Object.assign({}, Fangtx_config.body) : null;
  if (Fangtx_config.body && typeof Fangtx_config.body !== 'string') {
    Fangtx_headers['Content-Type'] = 'application/json';
    Fangtx_config.body = JSON.stringify(Fangtx_config.body);
  }
  const Fangtx_token = Fangtx_getToken();
  if (Fangtx_token) Fangtx_headers.Authorization = 'Bearer ' + Fangtx_token;
  Fangtx_config.headers = Fangtx_headers;

  /** 服务不可用时的本地降级：用户接口 + 书架接口（读写都真实持久化） */
  const Fangtx_localFallback = function () {
    if (Fangtx_url.indexOf('/api/user/login') >= 0) return Fangtx_localLogin(Fangtx_rawBody);
    if (Fangtx_url.indexOf('/api/user/register') >= 0) return Fangtx_localRegister(Fangtx_rawBody);
    if (Fangtx_url.indexOf('/api/user/me') >= 0) return Fangtx_localMe();
    if (Fangtx_url.indexOf('/api/shelf') >= 0) {
      if (Fangtx_method === 'POST') return { item: Fangtx_localShelfAdd(Fangtx_rawBody) };
      if (Fangtx_method === 'DELETE') {
        const Fangtx_idMatch = Fangtx_url.match(/\/api\/shelf\/(\d+)/);
        const Fangtx_removed = Fangtx_idMatch
          ? Fangtx_localShelfRemoveById(Fangtx_idMatch[1])
          : Fangtx_localShelfRemove(Fangtx_rawBody);
        return Fangtx_removed ? { removed: true } : null;
      }
      return { shelf: Fangtx_readLocalShelf() };
    }
    return null;
  };

  try {
    const Fangtx_response = await fetch(Fangtx_url, Fangtx_config);
    const Fangtx_result = await Fangtx_response.json();
    if (Fangtx_result.code === 0) {
      console.log('[Fangtx] 接口返回成功：' + Fangtx_url, Fangtx_result);
      /* 服务正常时，写操作同步到同一份本地书架，保证详情与书架页状态一致 */
      if (Fangtx_url.indexOf('/api/shelf') >= 0) {
        if (Fangtx_method === 'POST') Fangtx_localShelfAdd(Fangtx_rawBody);
        else if (Fangtx_method === 'DELETE') {
          const Fangtx_idMatch = Fangtx_url.match(/\/api\/shelf\/(\d+)/);
          if (Fangtx_idMatch) Fangtx_localShelfRemoveById(Fangtx_idMatch[1]);
          else Fangtx_localShelfRemove(Fangtx_rawBody);
        }
      }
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
    const Fangtx_local = Fangtx_localFallback();
    if (Fangtx_local) {
      console.log('[Fangtx] 已切换本地用户库处理：' + Fangtx_url);
      return Fangtx_local;
    }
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

/* ============ 真实种子数据的本地访问：服务未启动时的统一降级数据源 ============ */
/** 按 id 查真实书籍（来自 Fangtx_seedBooks，与后端种子一致） */
function Fangtx_findSeedBook(Fangtx_id) {
  if (typeof Fangtx_seedBooks === 'undefined') return null;
  return Fangtx_seedBooks.find(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_id) === String(Fangtx_id);
  }) || null;
}

/** 按分类取真实书籍（用于相关推荐） */
function Fangtx_seedBooksByCategory(Fangtx_category, Fangtx_excludeId) {
  if (typeof Fangtx_seedBooks === 'undefined') return [];
  return Fangtx_seedBooks.filter(function (Fangtx_item) {
    return Fangtx_item.Fangtx_category === Fangtx_category && String(Fangtx_item.Fangtx_id) !== String(Fangtx_excludeId);
  });
}

/**
 * 从真实种子数据现场计算仪表盘统计，口径与后端 Fangtx_statController 完全一致：
 * categories=各分类书籍数、tags=短剧标签分布、totals=各表真实条数。
 */
function Fangtx_localOverview() {
  if (typeof Fangtx_seedBooks === 'undefined') return null;
  const Fangtx_catMap = {};
  for (const Fangtx_book of Fangtx_seedBooks) {
    Fangtx_catMap[Fangtx_book.Fangtx_category] = (Fangtx_catMap[Fangtx_book.Fangtx_category] || 0) + 1;
  }
  const Fangtx_categories = Object.keys(Fangtx_catMap).map(function (Fangtx_key) {
    return { category: Fangtx_key, count: Fangtx_catMap[Fangtx_key] };
  }).sort(function (a, b) { return b.count - a.count; });

  const Fangtx_tagMap = {};
  for (const Fangtx_item of Fangtx_seedShortplays) {
    Fangtx_tagMap[Fangtx_item.Fangtx_tag] = (Fangtx_tagMap[Fangtx_item.Fangtx_tag] || 0) + 1;
  }
  const Fangtx_tags = Object.keys(Fangtx_tagMap).map(function (Fangtx_key) {
    return { tag: Fangtx_key, count: Fangtx_tagMap[Fangtx_key] };
  }).sort(function (a, b) { return b.count - a.count; });

  return {
    categories: Fangtx_categories,
    tags: Fangtx_tags,
    totals: {
      books: Fangtx_seedBooks.length,
      shortplays: Fangtx_seedShortplays.length,
      users: Fangtx_seedUsers.length,
      shelf: Fangtx_seedShelf.length
    }
  };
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
