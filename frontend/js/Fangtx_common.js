/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/* 书籍封面图映射：严格以数据库 Fangtx_books.id / Fangtx_cover_image 为准 */
const Fangtx_bookCoverImages = {
  18: '1.jpg', 4: '2.jpg', 3: '3.jpg', 2: '4.jpg', 1: '5.jpg',
  11: '6.jpg', 19: '7.jpg', 20: '8.jpg', 21: '9.jpg', 17: '10.jpg',
  15: '11.jpg', 14: '12.jpg', 13: '13.jpg', 12: '14.jpg', 10: '15.jpg',
  9: '16.jpg', 16: '17.jpg', 7: '18.jpg', 6: '19.jpg', 5: '20.jpg',
  24: '21.jpg', 8: '22.jpg'
};

/** 按书籍 id 返回封面图路径；无对应图片返回空串 */
function Fangtx_getCoverImage(Fangtx_id, Fangtx_dbImage) {
  /* 优先用数据库 Fangtx_cover_image 字段（后台改图后全站生效），为空再回退到 id 映射 */
  if (Fangtx_dbImage) return String(Fangtx_dbImage);
  const Fangtx_image = Fangtx_bookCoverImages[Number(Fangtx_id)];
  return Fangtx_image ? 'images/' + Fangtx_image : '';
}

/** 短剧封面：只认数据库 Fangtx_cover_image，不回退书籍 id 映射（短剧 id 与书籍 id 不对应） */
function Fangtx_shortCoverImage(Fangtx_dbImage) {
  return Fangtx_dbImage ? String(Fangtx_dbImage) : '';
}

function Fangtx_shortCoverClass(Fangtx_dbImage) {
  return Fangtx_shortCoverImage(Fangtx_dbImage) ? ' Fangtx_hasCoverImage' : '';
}

function Fangtx_shortCoverStyle(Fangtx_color, Fangtx_dbImage) {
  const Fangtx_image = Fangtx_shortCoverImage(Fangtx_dbImage);
  const Fangtx_base = '--Fangtx_coverColor:' + String(Fangtx_color || '#4a4a55') + ';';
  return Fangtx_base + (Fangtx_image ? "background-image:url('" + Fangtx_image + "');" : '');
}

/** 封面额外 class：有真实图片则加 Fangtx_hasCoverImage，用于覆盖渐变占位 */
function Fangtx_coverClass(Fangtx_id, Fangtx_dbImage) {
  return Fangtx_getCoverImage(Fangtx_id, Fangtx_dbImage) ? ' Fangtx_hasCoverImage' : '';
}

/** 封面内联 style：有图则加 background-image，无图保留原来的 --Fangtx_coverColor 渐变 */
function Fangtx_coverStyle(Fangtx_id, Fangtx_color, Fangtx_dbImage) {
  const Fangtx_image = Fangtx_getCoverImage(Fangtx_id, Fangtx_dbImage);
  const Fangtx_base = '--Fangtx_coverColor:' + String(Fangtx_color || '#4a4a55') + ';';
  return Fangtx_base + (Fangtx_image ? "background-image:url('" + Fangtx_image + "');" : '');
}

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

/* ============ 头像解析：未登录→未登录头像；FTX→tx.png；其他账号→自定义或默认头像 ============ */
const Fangtx_avatarDefault = 'images/Fangtx_avatar_default.svg';
const Fangtx_avatarGuest = 'images/Fangtx_avatar_guest.svg';
const Fangtx_avatarFtx = 'images/tx.png';

/** 按账号返回真实头像路径：未登录显示未登录头像，其他账号无自定义头像时用默认头像 */
function Fangtx_avatarSrc(Fangtx_user) {
  if (!Fangtx_user || !Fangtx_user.Fangtx_username) return Fangtx_avatarGuest;
  const Fangtx_custom = String(Fangtx_user.Fangtx_avatar || '').trim();
  if (Fangtx_custom) return Fangtx_custom;
  if (Fangtx_user.Fangtx_username === 'FTX') return Fangtx_avatarFtx;
  return Fangtx_avatarDefault;
}

/** 把账号头像应用到页面上的 img 节点（不存在则跳过） */
function Fangtx_applyAvatar(Fangtx_imgId, Fangtx_user) {
  const Fangtx_img = document.getElementById(Fangtx_imgId);
  if (!Fangtx_img) return;
  Fangtx_img.src = Fangtx_avatarSrc(Fangtx_user);
  Fangtx_img.alt = (Fangtx_user ? (Fangtx_user.Fangtx_nickname || Fangtx_user.Fangtx_username) : '未登录') + '的头像';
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
    { Fangtx_id: 100, Fangtx_username: 'FTX', Fangtx_password: Fangtx_hashLocalPassword('ftx12345678'), Fangtx_role: 'user', Fangtx_nickname: '咩咩', Fangtx_avatar_color: '#4a90d9', Fangtx_avatar: 'images/tx.png', Fangtx_following: 12, Fangtx_fans: 34, Fangtx_likes: 56, Fangtx_rescue: 7, Fangtx_gold: 88, Fangtx_balance: 6.66, Fangtx_email: 'fangtianxiao@neu.com', Fangtx_phone: '19741106845', Fangtx_create_time: '2026-12-04 00:00:00' },
    { Fangtx_id: 1, Fangtx_username: 'fangtx', Fangtx_password: Fangtx_hashLocalPassword('123456'), Fangtx_role: 'admin', Fangtx_nickname: '番茄书友', Fangtx_avatar_color: '#4a90d9', Fangtx_avatar: '', Fangtx_following: 1, Fangtx_fans: 0, Fangtx_likes: 0, Fangtx_rescue: 0, Fangtx_gold: 0, Fangtx_balance: 1.69, Fangtx_email: 'fangtx@example.com', Fangtx_phone: '13800000001', Fangtx_create_time: '2026-11-01 10:00:00' }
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
    Fangtx_avatar: '',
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
/* 每个账号独立一份本地镜像；旧版共享 key 只迁移给 FTX，其他账号初始为空 */
function Fangtx_currentShelfUsername() {
  return String(Fangtx_getUser().Fangtx_username || '').trim();
}

function Fangtx_localShelfKeyFor(Fangtx_username) {
  return 'Fangtx_localShelf_' + (Fangtx_username || 'guest');
}

function Fangtx_localShelfKey() {
  return Fangtx_localShelfKeyFor(Fangtx_currentShelfUsername());
}

/** 加入书架时的栏目：仅按书籍状态/分类识别出版，其余沿用调用方传入的类型 */
function Fangtx_shelfTypeForBook(Fangtx_book) {
  const Fangtx_source = Fangtx_book || {};
  const Fangtx_explicitType = String(Fangtx_source.Fangtx_type || Fangtx_source.type || '');
  const Fangtx_status = String(Fangtx_source.Fangtx_status || Fangtx_source.badge || '');
  const Fangtx_category = String(Fangtx_source.Fangtx_category || Fangtx_source.category || '');
  if (Fangtx_status === '出版' || Fangtx_category === '出版') return '出版';
  return Fangtx_explicitType || '阅读';
}

/** 归一化书籍/书架条目字段，兼容详情书籍对象与接口 POST 参数 */
function Fangtx_shelfBookInfo(Fangtx_book) {
  const Fangtx_source = Fangtx_book || {};
  return {
    Fangtx_bookId: Number(Fangtx_source.Fangtx_book_id || Fangtx_source.Fangtx_id || Fangtx_source.bookId || 0),
    Fangtx_title: String(Fangtx_source.Fangtx_title || Fangtx_source.title || ''),
    Fangtx_coverText: String(Fangtx_source.Fangtx_cover_text || Fangtx_source.coverText || ''),
    Fangtx_color: String(Fangtx_source.Fangtx_cover_color || Fangtx_source.color || '#4a4a55'),
    Fangtx_coverImage: String(Fangtx_source.Fangtx_cover_image || Fangtx_source.coverImage || ''),
    Fangtx_progress: String(Fangtx_source.Fangtx_progress || Fangtx_source.progress || ''),
    Fangtx_badge: String(Fangtx_source.Fangtx_status_badge || Fangtx_source.badge || Fangtx_source.Fangtx_status || '更新'),
    Fangtx_chapterCount: Number(Fangtx_source.Fangtx_chapter_count || 0),
    Fangtx_episodes: Number(Fangtx_source.Fangtx_episodes || 0),
    Fangtx_shortplayId: Number(Fangtx_source.Fangtx_shortplay_id || Fangtx_source.shortId || 0)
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
    localStorage.setItem(Fangtx_localShelfKey(), JSON.stringify(Fangtx_list));
  } catch (Fangtx_error) {
    console.error('[Fangtx] 保存本地书架失败：', Fangtx_error);
  }
}

/** 只读当前账号自己加入的书：不再用种子书架自动填充，也不继承其他账号的本地缓存 */
function Fangtx_readLocalShelf() {
  const Fangtx_username = Fangtx_currentShelfUsername();
  const Fangtx_key = Fangtx_localShelfKeyFor(Fangtx_username);
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_key);
    if (Fangtx_raw !== null) {
      const Fangtx_list = JSON.parse(Fangtx_raw);
      if (Array.isArray(Fangtx_list)) return Fangtx_list;
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地书架失败：', Fangtx_error);
  }
  /* 迁移旧版共享缓存：里面是 FTX 加入的书，其他账号绝不能继承 */
  if (Fangtx_username === 'FTX') {
    try {
      const Fangtx_legacy = localStorage.getItem('Fangtx_localShelf');
      if (Fangtx_legacy !== null) {
        const Fangtx_list = JSON.parse(Fangtx_legacy);
        if (Array.isArray(Fangtx_list)) {
          Fangtx_writeLocalShelf(Fangtx_list);
          localStorage.removeItem('Fangtx_localShelf');
          return Fangtx_list;
        }
      }
    } catch (Fangtx_error) {
      console.warn('[Fangtx] 旧本地书架迁移失败：', Fangtx_error);
    }
  }
  return [];
}

/** 查某本书在本地书架中的条目（按书名/封面文字） */
function Fangtx_findShelfEntry(Fangtx_book) {
  return Fangtx_readLocalShelf().find(function (Fangtx_item) {
    return Fangtx_shelfMatch(Fangtx_item, Fangtx_book);
  }) || null;
}

/** 读取真实数据库书架条目；服务不可用时返回 null */
async function Fangtx_fetchDbShelfRows() {
  try {
    const Fangtx_data = await Fangtx_fetchData('/api/shelf');
    if (Fangtx_data && Array.isArray(Fangtx_data.shelf)) return Fangtx_data.shelf;
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取数据库书架失败：', Fangtx_error);
  }
  return null;
}

/** 在书架条目中按精确书名（其次 book_id）匹配，返回全部匹配行；书籍与短剧 id 会重复，必须先按栏目隔离 */
function Fangtx_matchShelfRows(Fangtx_rows, Fangtx_book) {
  const Fangtx_info = Fangtx_shelfBookInfo(Fangtx_book);
  const Fangtx_title = Fangtx_info.Fangtx_title;
  const Fangtx_bookId = Fangtx_info.Fangtx_bookId;
  const Fangtx_type = Fangtx_shelfTypeForBook(Fangtx_book);
  const Fangtx_source = (Fangtx_rows || []).filter(function (Fangtx_row) {
    if (!Fangtx_type) return true;
    if (Fangtx_type === '漫剧') return String(Fangtx_row.Fangtx_type) === '漫剧';
    return String(Fangtx_row.Fangtx_type) !== '漫剧';
  });
  const Fangtx_byTitle = Fangtx_title ? Fangtx_source.filter(function (Fangtx_row) {
    return String(Fangtx_row.Fangtx_title || '').trim() === Fangtx_title;
  }) : [];
  if (Fangtx_byTitle.length) return Fangtx_byTitle;
  return Fangtx_bookId ? Fangtx_source.filter(function (Fangtx_row) {
    return Number(Fangtx_row.Fangtx_book_id) === Fangtx_bookId;
  }) : [];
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
  /* 先算出栏目，避免在对象字面量里引用尚未初始化的 Fangtx_item */
  const Fangtx_type = Fangtx_shelfTypeForBook(Fangtx_book);
  const Fangtx_item = {
    Fangtx_id: Fangtx_nextId,
    Fangtx_book_id: Fangtx_info.Fangtx_bookId,
    Fangtx_title: Fangtx_info.Fangtx_title || ('书籍' + Fangtx_info.Fangtx_bookId),
    Fangtx_type: Fangtx_type,
    Fangtx_progress: Fangtx_info.Fangtx_progress || ('1章/' + (Fangtx_info.Fangtx_chapterCount || '?') + '章'),
    Fangtx_status_badge: Fangtx_info.Fangtx_badge,
    Fangtx_cover_color: Fangtx_info.Fangtx_color,
    Fangtx_cover_text: Fangtx_info.Fangtx_coverText || Fangtx_info.Fangtx_title,
    /* 真实封面与短剧 id 一并落本地书架，避免书架卡片跳错详情或丢失封面 */
    Fangtx_cover_image: Fangtx_info.Fangtx_coverImage,
    Fangtx_shortplay_id: Fangtx_info.Fangtx_shortplayId || (Fangtx_type === '漫剧' ? Fangtx_info.Fangtx_bookId : 0),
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

/** 本地书籍/短剧分页列表：与后端 queryBooks/queryShortplays 同规则（筛选+热度排序+分页） */
function Fangtx_localBookList(Fangtx_url, Fangtx_isShortplay) {
  const Fangtx_params = new URLSearchParams(Fangtx_url.indexOf('?') >= 0 ? Fangtx_url.slice(Fangtx_url.indexOf('?') + 1) : '');
  const Fangtx_keyword = String(Fangtx_params.get('keyword') || Fangtx_params.get('kw') || '').trim();
  const Fangtx_category = String(Fangtx_params.get('category') || '').trim();
  const Fangtx_page = Math.max(1, parseInt(Fangtx_params.get('page'), 10) || 1);
  const Fangtx_size = Math.min(50, Math.max(1, parseInt(Fangtx_params.get('size'), 10) || 10));
  let Fangtx_rows = (Fangtx_isShortplay ? Fangtx_catalogShortplays() : Fangtx_catalogBooks()).filter(function (Fangtx_item) {
    const Fangtx_textMatch = !Fangtx_keyword || [Fangtx_item.Fangtx_title, Fangtx_item.Fangtx_author, Fangtx_item.Fangtx_description, Fangtx_item.Fangtx_category, Fangtx_item.Fangtx_tags]
      .filter(Boolean).join(' ').indexOf(Fangtx_keyword) >= 0;
    const Fangtx_categoryMatch = !Fangtx_category || Fangtx_category === '全部' || Fangtx_item.Fangtx_category === Fangtx_category
      || (Fangtx_item.Fangtx_category || '').indexOf(Fangtx_category) >= 0;
    return Fangtx_textMatch && Fangtx_categoryMatch;
  }).sort(function (Fangtx_a, Fangtx_b) {
    return (Number(Fangtx_b.Fangtx_heat) || 0) - (Number(Fangtx_a.Fangtx_heat) || 0);
  });
  const Fangtx_total = Fangtx_rows.length;
  const Fangtx_result = {
    list: Fangtx_rows.slice((Fangtx_page - 1) * Fangtx_size, Fangtx_page * Fangtx_size),
    total: Fangtx_total,
    page: Fangtx_page,
    size: Fangtx_size,
    totalPages: Math.max(1, Math.ceil(Fangtx_total / Fangtx_size))
  };
  console.log('[Fangtx] 本地' + (Fangtx_isShortplay ? '短剧' : '书籍') + '列表，共 ' + Fangtx_total + ' 条');
  return Fangtx_result;
}

/** 本地书籍/短剧详情：从真实数据源按 id 查 */
function Fangtx_localBookDetail(Fangtx_url, Fangtx_isShortplay) {
  const Fangtx_params = new URLSearchParams(Fangtx_url.indexOf('?') >= 0 ? Fangtx_url.slice(Fangtx_url.indexOf('?') + 1) : '');
  const Fangtx_id = Number(Fangtx_params.get('id'));
  const Fangtx_rows = Fangtx_isShortplay ? Fangtx_catalogShortplays() : Fangtx_catalogBooks();
  const Fangtx_item = Fangtx_rows.find(function (Fangtx_row) { return Number(Fangtx_row.Fangtx_id) === Fangtx_id; });
  if (!Fangtx_item) return null;
  console.log('[Fangtx] 本地详情 id=' + Fangtx_id + '：' + Fangtx_item.Fangtx_title);
  return Fangtx_isShortplay ? { shortplay: Fangtx_item } : { book: Fangtx_item };
}

/** 前台降级取真实书籍/短剧数据源：优先本地管理库（后台删改后同步），否则回退种子 */
function Fangtx_catalogBooks() {
  try {
    const Fangtx_admin = Fangtx_readLocalAdmin();
    if (Fangtx_admin && Array.isArray(Fangtx_admin.books) && Fangtx_admin.books.length) return Fangtx_admin.books;
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地管理库书籍失败：', Fangtx_error);
  }
  return typeof Fangtx_seedBooks === 'undefined' ? [] : Fangtx_seedBooks;
}

/** 短剧统一公共标签：漫剧；Fangtx_tag 只决定展示哪一个标签 */
function Fangtx_normalizeShortplayTags(Fangtx_tags, Fangtx_displayTag) {
  const Fangtx_result = [];
  String(Fangtx_tags || '').split('|').map(function (Fangtx_item) { return String(Fangtx_item).trim(); }).forEach(function (Fangtx_item) {
    if (Fangtx_item && Fangtx_result.indexOf(Fangtx_item) < 0) Fangtx_result.push(Fangtx_item);
  });
  if (Fangtx_result.indexOf('漫剧') < 0) Fangtx_result.unshift('漫剧');
  const Fangtx_display = String(Fangtx_displayTag || '').trim();
  if (Fangtx_display && Fangtx_result.indexOf(Fangtx_display) < 0) Fangtx_result.push(Fangtx_display);
  return Fangtx_result.join('|');
}
function Fangtx_withShortplayTags(Fangtx_rows) {
  return (Fangtx_rows || []).map(function (Fangtx_item) {
    return Object.assign({}, Fangtx_item, {
      Fangtx_tag: Fangtx_item.Fangtx_tag || '漫剧',
      Fangtx_tags: Fangtx_normalizeShortplayTags(Fangtx_item.Fangtx_tags, Fangtx_item.Fangtx_tag)
    });
  });
}
function Fangtx_catalogShortplays() {
  try {
    const Fangtx_admin = Fangtx_readLocalAdmin();
    if (Fangtx_admin && Array.isArray(Fangtx_admin.shortplays) && Fangtx_admin.shortplays.length) return Fangtx_withShortplayTags(Fangtx_admin.shortplays);
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地管理库短剧失败：', Fangtx_error);
  }
  return typeof Fangtx_seedShortplays === 'undefined' ? [] : Fangtx_withShortplayTags(Fangtx_seedShortplays);
}

/** 服务未启动时的本地搜索：用真实数据（本地管理库优先）按后端同规则匹配，按热度排序并分页 */
function Fangtx_localSearch(Fangtx_url) {
  const Fangtx_isShortplay = Fangtx_url.indexOf('/api/shortplays/search') >= 0;
  const Fangtx_source = Fangtx_isShortplay ? Fangtx_catalogShortplays() : Fangtx_catalogBooks();
  const Fangtx_queryText = Fangtx_url.indexOf('?') >= 0 ? Fangtx_url.slice(Fangtx_url.indexOf('?') + 1) : '';
  const Fangtx_params = new URLSearchParams(Fangtx_queryText);
  const Fangtx_keyword = String(Fangtx_params.get('kw') || Fangtx_params.get('keyword') || '').trim();
  const Fangtx_page = Math.max(1, parseInt(Fangtx_params.get('page'), 10) || 1);
  const Fangtx_size = Math.min(50, Math.max(1, parseInt(Fangtx_params.get('size'), 10) || 10));
  const Fangtx_matched = Fangtx_source.filter(function (Fangtx_item) {
    if (!Fangtx_keyword) return true;
    return [Fangtx_item.Fangtx_title, Fangtx_item.Fangtx_author, Fangtx_item.Fangtx_description,
      Fangtx_item.Fangtx_category, Fangtx_item.Fangtx_tags, Fangtx_item.Fangtx_tag]
      .filter(Boolean).join(' ').indexOf(Fangtx_keyword) >= 0;
  }).sort(function (Fangtx_a, Fangtx_b) {
    return (Number(Fangtx_b.Fangtx_heat) || 0) - (Number(Fangtx_a.Fangtx_heat) || 0);
  });
  const Fangtx_total = Fangtx_matched.length;
  const Fangtx_result = {
    list: Fangtx_matched.slice((Fangtx_page - 1) * Fangtx_size, Fangtx_page * Fangtx_size),
    total: Fangtx_total,
    page: Fangtx_page,
    size: Fangtx_size,
    totalPages: Math.max(1, Math.ceil(Fangtx_total / Fangtx_size))
  };
  console.log('[Fangtx] 本地搜索「' + Fangtx_keyword + '」，命中 ' + Fangtx_total + ' 条');
  return Fangtx_result;
}

/* ============ 本地后台管理库：服务未启动时三张表仍可真实增删改查 ============ */
const Fangtx_localAdminKey = 'Fangtx_localAdminData';
const Fangtx_localAdminMigratedKey = 'Fangtx_localAdminMigrated';

/** 深拷贝种子行，避免改动其他页面依赖的只读种子数组 */
function Fangtx_cloneSeedRows(Fangtx_rows) {
  return JSON.parse(JSON.stringify(Fangtx_rows || []));
}

/** 将种子用户一次性并入本地用户库（只补缺失账号，不动已有账号密码），供用户管理与登录共用同一份数据 */
function Fangtx_mergeSeedUsers() {
  try {
    if (localStorage.getItem(Fangtx_localAdminMigratedKey)) return;
    const Fangtx_users = Fangtx_readLocalUsers();
    const Fangtx_seed = typeof Fangtx_seedUsers === 'undefined' ? [] : Fangtx_seedUsers;
    let Fangtx_changed = false;
    for (const Fangtx_item of Fangtx_seed) {
      if (Fangtx_users.some(function (Fangtx_user) { return Fangtx_user.Fangtx_username === Fangtx_item.Fangtx_username; })) continue;
      Fangtx_users.push(Object.assign({}, Fangtx_item, { Fangtx_password: Fangtx_hashLocalPassword('123456') }));
      Fangtx_changed = true;
    }
    if (Fangtx_changed) Fangtx_writeLocalUsers(Fangtx_users);
    localStorage.setItem(Fangtx_localAdminMigratedKey, '1');
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 种子用户并入本地用户库失败：', Fangtx_error);
  }
}

/** 本地管理库：书籍/短剧来自真实种子，用户直接复用登录用户库，保证后台改账号后登录同步生效 */
function Fangtx_defaultAdminData() {
  Fangtx_mergeSeedUsers();
  return {
    books: Fangtx_cloneSeedRows(typeof Fangtx_seedBooks === 'undefined' ? [] : Fangtx_seedBooks),
    shortplays: Fangtx_cloneSeedRows(typeof Fangtx_seedShortplays === 'undefined' ? [] : Fangtx_seedShortplays)
  };
}

function Fangtx_readLocalAdmin() {
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_localAdminKey);
    if (Fangtx_raw) {
      const Fangtx_data = JSON.parse(Fangtx_raw);
      if (Fangtx_data && Array.isArray(Fangtx_data.books) && Array.isArray(Fangtx_data.shortplays)) {
        /* 与真实书单一次性对齐：按书名剔除历史已删的《灵魂缓刑》，并补入《玩家无响应》；之后 id=8 可以正常给新书复用 */
        const Fangtx_reconcileKey = 'Fangtx_localBooksReconciled20261205';
        if (!localStorage.getItem(Fangtx_reconcileKey)) {
          const Fangtx_removedTitles = ['灵魂缓刑'];
          const Fangtx_before = Fangtx_data.books.length;
          Fangtx_data.books = Fangtx_data.books.filter(function (item) {
            return Fangtx_removedTitles.indexOf(String(item.Fangtx_title || '').trim()) < 0;
          });
          if (typeof Fangtx_seedBooks !== 'undefined') {
            Fangtx_seedBooks.forEach(function (Fangtx_seedBook) {
              if (Fangtx_seedBook.Fangtx_id !== 24) return;
              const Fangtx_exists = Fangtx_data.books.some(function (item) { return Number(item.Fangtx_id) === 24; });
              if (!Fangtx_exists) Fangtx_data.books.push(Fangtx_cloneSeedRows([Fangtx_seedBook])[0]);
            });
          }
          if (Fangtx_data.books.length !== Fangtx_before) Fangtx_writeLocalAdmin(Fangtx_data);
          localStorage.setItem(Fangtx_reconcileKey, '1');
        }
        /* 短剧同样按真实库对齐一次 id→剧名/封面：只修正旧缓存字段，不恢复已删除条目 */
        const Fangtx_shortReconcileKey = 'Fangtx_localShortplaysReconciled20261205';
        if (!localStorage.getItem(Fangtx_shortReconcileKey) && typeof Fangtx_seedShortplays !== 'undefined') {
          let Fangtx_shortChanged = false;
          Fangtx_seedShortplays.forEach(function (Fangtx_seedShortplay) {
            const Fangtx_row = Fangtx_data.shortplays.find(function (Fangtx_item) {
              return Number(Fangtx_item.Fangtx_id) === Number(Fangtx_seedShortplay.Fangtx_id);
            });
            if (!Fangtx_row) return;
            ['Fangtx_title', 'Fangtx_cover_image', 'Fangtx_cover_text'].forEach(function (Fangtx_key) {
              if (String(Fangtx_row[Fangtx_key] || '') !== String(Fangtx_seedShortplay[Fangtx_key] || '')) {
                Fangtx_row[Fangtx_key] = Fangtx_seedShortplay[Fangtx_key];
                Fangtx_shortChanged = true;
              }
            });
          });
          if (Fangtx_shortChanged) Fangtx_writeLocalAdmin(Fangtx_data);
          localStorage.setItem(Fangtx_shortReconcileKey, '1');
        }
        return Fangtx_data;
      }
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取本地管理库失败：', Fangtx_error);
  }
  const Fangtx_data = Fangtx_defaultAdminData();
  Fangtx_writeLocalAdmin(Fangtx_data);
  return Fangtx_data;
}

function Fangtx_writeLocalAdmin(Fangtx_data) {
  try {
    localStorage.setItem(Fangtx_localAdminKey, JSON.stringify(Fangtx_data));
  } catch (Fangtx_error) {
    console.error('[Fangtx] 保存本地管理库失败：', Fangtx_error);
  }
}

/** 从管理接口 URL 解析实体与 id：/api/admin/books/3 -> books, 3 */
function Fangtx_adminTarget(Fangtx_url) {
  const Fangtx_match = String(Fangtx_url).match(/\/api\/admin\/(books|shortplays|users)(?:\/(\d+))?/);
  return Fangtx_match ? { entity: Fangtx_match[1], id: Fangtx_match[2] ? Number(Fangtx_match[2]) : null } : null;
}

/** 实体行是否命中搜索关键词 */
function Fangtx_adminRowMatches(Fangtx_entity, Fangtx_row, Fangtx_keyword) {
  if (!Fangtx_keyword) return true;
  const Fangtx_fields = Fangtx_entity === 'books'
    ? ['Fangtx_title', 'Fangtx_author', 'Fangtx_category', 'Fangtx_tags', 'Fangtx_status']
    : Fangtx_entity === 'shortplays'
      ? ['Fangtx_title', 'Fangtx_tag', 'Fangtx_cover_text']
      : ['Fangtx_username', 'Fangtx_nickname', 'Fangtx_email', 'Fangtx_phone', 'Fangtx_role'];
  return Fangtx_fields.map(function (Fangtx_key) { return String(Fangtx_row[Fangtx_key] || ''); }).join(' ').indexOf(Fangtx_keyword) >= 0;
}

/** 本地管理列表：与后端同格式的 page/size/total/totalPages，用户行去掉密码 */
function Fangtx_localAdminList(Fangtx_url) {
  const Fangtx_target = Fangtx_adminTarget(Fangtx_url);
  if (!Fangtx_target) return null;
  const Fangtx_params = new URLSearchParams(Fangtx_url.indexOf('?') >= 0 ? Fangtx_url.slice(Fangtx_url.indexOf('?') + 1) : '');
  const Fangtx_keyword = String(Fangtx_params.get('keyword') || Fangtx_params.get('kw') || '').trim();
  const Fangtx_page = Math.max(1, parseInt(Fangtx_params.get('page'), 10) || 1);
  const Fangtx_size = Math.min(50, Math.max(1, parseInt(Fangtx_params.get('size'), 10) || 6));
  const Fangtx_source = Fangtx_target.entity === 'users'
    ? Fangtx_readLocalUsers()
    : (Fangtx_readLocalAdmin()[Fangtx_target.entity] || []);
  let Fangtx_rows = Fangtx_source.filter(function (Fangtx_row) {
    return Fangtx_adminRowMatches(Fangtx_target.entity, Fangtx_row, Fangtx_keyword);
  }).sort(function (Fangtx_a, Fangtx_b) {
    return (Number(Fangtx_a.Fangtx_id) || 0) - (Number(Fangtx_b.Fangtx_id) || 0);
  });
  if (Fangtx_target.entity === 'users') Fangtx_rows = Fangtx_rows.map(Fangtx_publicLocalUser);
  const Fangtx_total = Fangtx_rows.length;
  const Fangtx_result = {
    list: Fangtx_rows.slice((Fangtx_page - 1) * Fangtx_size, Fangtx_page * Fangtx_size),
    total: Fangtx_total,
    page: Fangtx_page,
    size: Fangtx_size,
    totalPages: Math.max(1, Math.ceil(Fangtx_total / Fangtx_size))
  };
  console.log('[Fangtx] 本地' + Fangtx_target.entity + '列表「' + Fangtx_keyword + '」，共 ' + Fangtx_total + ' 条');
  return Fangtx_result;
}

/** 从 1 开始找第一个空缺 id；没有空缺才顺延到最大 id + 1 */
function Fangtx_nextAvailableId(Fangtx_rows) {
  const Fangtx_used = new Set();
  (Fangtx_rows || []).forEach(function (Fangtx_row) {
    const Fangtx_id = Number(Fangtx_row && Fangtx_row.Fangtx_id);
    if (Number.isInteger(Fangtx_id) && Fangtx_id > 0) Fangtx_used.add(Fangtx_id);
  });
  let Fangtx_candidate = 1;
  while (Fangtx_used.has(Fangtx_candidate)) Fangtx_candidate += 1;
  return Fangtx_candidate;
}

/** 封面图片本地缓存：服务可用时由接口刷新；服务不可用时至少保留上次看到的真实文件列表 */
const Fangtx_coverImagesKey = 'Fangtx_coverImages';

function Fangtx_writeCoverImages(Fangtx_images) {
  try {
    localStorage.setItem(Fangtx_coverImagesKey, JSON.stringify(Fangtx_images || []));
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 缓存封面图片列表失败：', Fangtx_error);
  }
}

/** 降级封面列表：优先用上次接口缓存，其次用种子书籍/短剧已经引用的真实图片 */
function Fangtx_localCoverImages() {
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_coverImagesKey);
    if (Fangtx_raw) {
      const Fangtx_images = JSON.parse(Fangtx_raw);
      if (Array.isArray(Fangtx_images) && Fangtx_images.length) return Fangtx_images;
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx] 读取封面图片缓存失败：', Fangtx_error);
  }
  const Fangtx_titleMap = {};
  const Fangtx_rows = [].concat(
    typeof Fangtx_seedBooks === 'undefined' ? [] : Fangtx_seedBooks,
    typeof Fangtx_seedShortplays === 'undefined' ? [] : Fangtx_seedShortplays
  );
  Fangtx_rows.forEach(function (Fangtx_row) {
    if (Fangtx_row.Fangtx_cover_image) Fangtx_titleMap[Fangtx_row.Fangtx_cover_image.replace(/^images\//, '')] = Fangtx_row.Fangtx_title;
  });
  return Object.keys(Fangtx_titleMap).sort(function (Fangtx_a, Fangtx_b) {
    return Fangtx_a.localeCompare(Fangtx_b, 'zh-CN', { numeric: true });
  }).map(function (Fangtx_name) {
    return { file: 'images/' + Fangtx_name, label: Fangtx_name + ' · ' + Fangtx_titleMap[Fangtx_name] };
  });
}

/** 本地管理增删改：写入 localStorage，用户表同步到登录用户库，新增 id 先补空缺再顺延 */
function Fangtx_localAdminMutate(Fangtx_url, Fangtx_method, Fangtx_body) {
  const Fangtx_target = Fangtx_adminTarget(Fangtx_url);
  if (!Fangtx_target) return null;
  const Fangtx_data = Fangtx_body || {};
  Fangtx_mergeSeedUsers();
  const Fangtx_isUser = Fangtx_target.entity === 'users';
  const Fangtx_rows = Fangtx_isUser ? Fangtx_readLocalUsers().slice() : Fangtx_readLocalAdmin()[Fangtx_target.entity];
  let Fangtx_result = null;

  if (Fangtx_method === 'POST') {
    if (Fangtx_isUser && Fangtx_rows.some(function (Fangtx_user) { return Fangtx_user.Fangtx_username === Fangtx_data.Fangtx_username; })) return null;
    const Fangtx_newId = Fangtx_nextAvailableId(Fangtx_rows);
    const Fangtx_newRow = Object.assign({}, Fangtx_data, { Fangtx_id: Fangtx_newId });
    if (Fangtx_isUser) {
      Fangtx_newRow.Fangtx_password = Fangtx_hashLocalPassword(Fangtx_data.Fangtx_password || '123456');
      Fangtx_newRow.Fangtx_role = Fangtx_data.Fangtx_role || 'user';
      Fangtx_newRow.Fangtx_nickname = Fangtx_data.Fangtx_nickname || Fangtx_data.Fangtx_username;
      Fangtx_newRow.Fangtx_avatar_color = Fangtx_data.Fangtx_avatar_color || '#4a90d9';
      Fangtx_newRow.Fangtx_avatar = Fangtx_data.Fangtx_avatar || '';
    } else {
      if (Fangtx_target.entity === 'books') {
        Fangtx_newRow.Fangtx_category = Fangtx_data.Fangtx_category || '悬疑脑洞';
        Fangtx_newRow.Fangtx_cover_color = Fangtx_data.Fangtx_cover_color || '#b52b25';
        Fangtx_newRow.Fangtx_cover_text = Fangtx_data.Fangtx_cover_text || Fangtx_data.Fangtx_title;
        Fangtx_newRow.Fangtx_status = Fangtx_data.Fangtx_status || '更新';
      } else {
        Fangtx_newRow.Fangtx_tag = Fangtx_data.Fangtx_tag || '漫剧';
        Fangtx_newRow.Fangtx_tags = Fangtx_normalizeShortplayTags(Fangtx_data.Fangtx_tags, Fangtx_newRow.Fangtx_tag);
        Fangtx_newRow.Fangtx_cover_color = Fangtx_data.Fangtx_cover_color || '#4a3b34';
        Fangtx_newRow.Fangtx_cover_text = Fangtx_data.Fangtx_cover_text || Fangtx_data.Fangtx_title;
      }
      Fangtx_newRow.Fangtx_create_time = new Date().toISOString().slice(0, 19).replace('T', ' ');
    }
    Fangtx_rows.push(Fangtx_newRow);
    Fangtx_result = { id: Fangtx_newId };
  } else if (Fangtx_method === 'PUT' && Fangtx_target.id != null) {
    const Fangtx_index = Fangtx_rows.findIndex(function (Fangtx_row) { return Number(Fangtx_row.Fangtx_id) === Fangtx_target.id; });
    if (Fangtx_index < 0) return null;
    if (Fangtx_isUser && Fangtx_data.Fangtx_username !== undefined) {
      const Fangtx_username = String(Fangtx_data.Fangtx_username).trim();
      if (Fangtx_rows.some(function (Fangtx_row) {
        return Fangtx_row.Fangtx_username === Fangtx_username && Number(Fangtx_row.Fangtx_id) !== Fangtx_target.id;
      })) return null;
    }
    const Fangtx_merged = Object.assign({}, Fangtx_rows[Fangtx_index], Fangtx_data);
    if (Fangtx_target.entity === 'shortplays') {
      Fangtx_merged.Fangtx_tag = Fangtx_data.Fangtx_tag || '漫剧';
      Fangtx_merged.Fangtx_tags = Fangtx_normalizeShortplayTags(Fangtx_data.Fangtx_tags, Fangtx_merged.Fangtx_tag);
    }
    if (Fangtx_isUser && Fangtx_data.Fangtx_password) Fangtx_merged.Fangtx_password = Fangtx_hashLocalPassword(Fangtx_data.Fangtx_password);
    if (Fangtx_isUser && !Fangtx_data.Fangtx_password) Fangtx_merged.Fangtx_password = Fangtx_rows[Fangtx_index].Fangtx_password;
    Fangtx_rows[Fangtx_index] = Fangtx_merged;
    Fangtx_result = { id: Fangtx_target.id };
  } else if (Fangtx_method === 'DELETE' && Fangtx_target.id != null) {
    const Fangtx_before = Fangtx_rows.length;
    const Fangtx_remaining = Fangtx_rows.filter(function (Fangtx_row) { return Number(Fangtx_row.Fangtx_id) !== Fangtx_target.id; });
    if (Fangtx_remaining.length === Fangtx_before) return null;
    if (Fangtx_isUser) Fangtx_writeLocalUsers(Fangtx_remaining);
    else {
      const Fangtx_adminData = Fangtx_readLocalAdmin();
      Fangtx_adminData[Fangtx_target.entity] = Fangtx_remaining;
      Fangtx_writeLocalAdmin(Fangtx_adminData);
    }
    return { removed: true, id: Fangtx_target.id };
  } else {
    return null;
  }

  if (Fangtx_isUser) Fangtx_writeLocalUsers(Fangtx_rows);
  else {
    const Fangtx_adminData = Fangtx_readLocalAdmin();
    Fangtx_adminData[Fangtx_target.entity] = Fangtx_rows;
    Fangtx_writeLocalAdmin(Fangtx_adminData);
  }
  console.log('[Fangtx] 本地' + Fangtx_target.entity + ' ' + Fangtx_method + ' 成功');
  return Fangtx_result;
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
    if (Fangtx_url.indexOf('/api/books/search') >= 0 || Fangtx_url.indexOf('/api/shortplays/search') >= 0) return Fangtx_localSearch(Fangtx_url);
    /* 前台书籍/短剧读取：统一走本地管理库（后台删改后前台同步），按后端同格式返回 */
    if (Fangtx_url.indexOf('/api/books/list') >= 0) return Fangtx_localBookList(Fangtx_url, false);
    if (Fangtx_url.indexOf('/api/shortplays/list') >= 0) return Fangtx_localBookList(Fangtx_url, true);
    if (Fangtx_url.indexOf('/api/books/detail') >= 0) return Fangtx_localBookDetail(Fangtx_url, false);
    if (Fangtx_url.indexOf('/api/shortplays/detail') >= 0) return Fangtx_localBookDetail(Fangtx_url, true);
    /* 真实后端详情接口为 /api/shortplays/:id；服务未启动时按同一 id 从真实短剧数据源取 */
    const Fangtx_shortDetail = Fangtx_url.match(/\/api\/shortplays\/(\d+)(?:\?|$)/);
    if (Fangtx_shortDetail) {
      const Fangtx_row = Fangtx_catalogShortplays().find(function (Fangtx_item) { return Number(Fangtx_item.Fangtx_id) === Number(Fangtx_shortDetail[1]); });
      return Fangtx_row ? { shortplay: Fangtx_row } : null;
    }
    if (/\/api\/books(?:\?|$)/.test(Fangtx_url)) return { books: Fangtx_catalogBooks() };
    if (/\/api\/shortplays(?:\?|$)/.test(Fangtx_url)) return { shortplays: Fangtx_catalogShortplays() };
    if (Fangtx_url.indexOf('/api/admin/images') >= 0) return { images: Fangtx_localCoverImages() };
    if (Fangtx_url.indexOf('/api/admin/avatars') >= 0) {
      const Fangtx_avatarUsers = Fangtx_readLocalUsers();
      const Fangtx_builtin = [
        { file: Fangtx_avatarDefault, label: '默认头像（系统内置）' },
        { file: Fangtx_avatarGuest, label: '未登录头像（系统内置）' },
        { file: Fangtx_avatarFtx, label: '咩咩头像 tx.png' }
      ];
      Fangtx_avatarUsers.forEach(function (Fangtx_user) {
        const Fangtx_src = Fangtx_avatarSrc(Fangtx_user);
        if (Fangtx_builtin.some(function (item) { return item.file === Fangtx_src; })) return;
        Fangtx_builtin.push({ file: Fangtx_src, label: Fangtx_user.Fangtx_nickname || Fangtx_user.Fangtx_username });
      });
      return { images: Fangtx_builtin };
    }
    if (Fangtx_url.indexOf('/api/admin/avatar-upload') >= 0) {
      /* 服务未启动时无法落盘，返回 dataURL 本身作为头像，保证编辑体验不中断 */
      return { file: Fangtx_rawBody && Fangtx_rawBody.dataUrl ? Fangtx_rawBody.dataUrl : '' };
    }
    if (Fangtx_url.indexOf('/api/admin/') >= 0) {
      if (Fangtx_method === 'GET') return Fangtx_localAdminList(Fangtx_url);
      return Fangtx_localAdminMutate(Fangtx_url, Fangtx_method, Fangtx_rawBody);
    }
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
      if (Fangtx_url.indexOf('/api/admin/images') >= 0 && Array.isArray(Fangtx_result.data && Fangtx_result.data.images)) {
        Fangtx_writeCoverImages(Fangtx_result.data.images);
      }
      /* 服务正常时，写操作同步到本地库，保证详情/书架/后台页面状态一致 */
      if (Fangtx_url.indexOf('/api/admin/') >= 0 && Fangtx_method !== 'GET') {
        Fangtx_localAdminMutate(Fangtx_url, Fangtx_method, Fangtx_rawBody);
      }
      if (Fangtx_url.indexOf('/api/shelf') >= 0) {
        /* 读书架时用真实数据库结果覆盖本地镜像，避免本地缓存与数据库长期漂移 */
        if (Fangtx_method === 'GET' && Array.isArray(Fangtx_result.data && Fangtx_result.data.shelf)) {
          Fangtx_writeLocalShelf(Fangtx_result.data.shelf);
        } else if (Fangtx_method === 'POST') Fangtx_localShelfAdd(Fangtx_rawBody);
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
  const Fangtx_adminData = Fangtx_readLocalAdmin();
  const Fangtx_books = Fangtx_adminData.books;
  const Fangtx_shortplays = Fangtx_adminData.shortplays;
  const Fangtx_catMap = {};
  for (const Fangtx_book of Fangtx_books) {
    Fangtx_catMap[Fangtx_book.Fangtx_category] = (Fangtx_catMap[Fangtx_book.Fangtx_category] || 0) + 1;
  }
  const Fangtx_categories = Object.keys(Fangtx_catMap).map(function (Fangtx_key) {
    return { category: Fangtx_key, count: Fangtx_catMap[Fangtx_key] };
  }).sort(function (a, b) { return b.count - a.count; });

  const Fangtx_tagMap = {};
  for (const Fangtx_item of Fangtx_shortplays) {
    Fangtx_tagMap[Fangtx_item.Fangtx_tag] = (Fangtx_tagMap[Fangtx_item.Fangtx_tag] || 0) + 1;
  }
  const Fangtx_tags = Object.keys(Fangtx_tagMap).map(function (Fangtx_key) {
    return { tag: Fangtx_key, count: Fangtx_tagMap[Fangtx_key] };
  }).sort(function (a, b) { return b.count - a.count; });

  return {
    categories: Fangtx_categories,
    tags: Fangtx_tags,
    totals: {
      books: Fangtx_books.length,
      shortplays: Fangtx_shortplays.length,
      users: Fangtx_readLocalUsers().length,
      shelf: Fangtx_readLocalShelf().length
    }
  };
}

/** 当前登录用户是否为管理员：角色取自登录接口返回的真实 user 对象 */
function Fangtx_isAdmin() {
  const Fangtx_user = Fangtx_getUser();
  return Fangtx_isLogin() && !!Fangtx_user && Fangtx_user.Fangtx_role === 'admin';
}

/** 按登录态/角色刷新页脚入口：登录链接仅未登录显示，后台管理仅管理员显示；整段隐藏时连同前导分隔符一起消失 */
function Fangtx_refreshAuthLinks() {
  const Fangtx_login = Fangtx_isLogin();
  const Fangtx_admin = Fangtx_isAdmin();
  document.querySelectorAll('.Fangtx_authGuest').forEach(function (Fangtx_node) {
    Fangtx_node.style.display = Fangtx_login ? 'none' : '';
  });
  document.querySelectorAll('.Fangtx_authAdmin').forEach(function (Fangtx_node) {
    Fangtx_node.style.display = Fangtx_admin ? '' : 'none';
  });
}
if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', Fangtx_refreshAuthLinks);
  } else {
    Fangtx_refreshAuthLinks();
  }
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
