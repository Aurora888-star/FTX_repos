/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */

/* ===== 会话数据：保存在本机 localStorage，刷新/关闭页面不丢失，带完整上下文 ===== */
const Fangtx_SESSION_KEY = 'Fangtx_chatSessions';
const Fangtx_ACTIVE_KEY = 'Fangtx_activeChatSession';
const Fangtx_MAX_SESSIONS = 30;
const Fangtx_PROVIDER_KEY = 'Fangtx_chatProvider';
const Fangtx_MODEL_KEY = 'Fangtx_chatModel';
let Fangtx_chatSessions = [];
let Fangtx_activeSessionId = '';
let Fangtx_chatSending = false;
let Fangtx_webSearchEnabled = localStorage.getItem('Fangtx_webSearchEnabled') !== '0';
/* 当前平台 + 模型：每个会话可单独记忆 */
let Fangtx_chatProvider = localStorage.getItem(Fangtx_PROVIDER_KEY) === 'deepseek' ? 'deepseek' : 'siliconflow';
let Fangtx_chatModel = localStorage.getItem(Fangtx_MODEL_KEY) || '';
/* 平台/模型选项，从后端 /api/ai/models 拉取；失败时用内置兜底 */
let Fangtx_modelOptions = [];

/* 当前会话的消息数组（直接引用会话对象里的 messages，发送后一并持久化） */
let Fangtx_chatHistory = [];
/* 当前书籍上下文：来自 URL 参数或历史会话，切换会话时同步变化 */
let Fangtx_chatBook = null;

function Fangtx_formatTime(Fangtx_stamp) {
  const Fangtx_date = new Date(Fangtx_stamp);
  if (isNaN(Fangtx_date.getTime())) return '';
  const Fangtx_now = new Date();
  const Fangtx_pad = function (Fangtx_value) { return String(Fangtx_value).padStart(2, '0'); };
  const Fangtx_hm = Fangtx_pad(Fangtx_date.getHours()) + ':' + Fangtx_pad(Fangtx_date.getMinutes());
  if (Fangtx_date.toDateString() === Fangtx_now.toDateString()) return '今天 ' + Fangtx_hm;
  return Fangtx_pad(Fangtx_date.getMonth() + 1) + '-' + Fangtx_pad(Fangtx_date.getDate()) + ' ' + Fangtx_hm;
}

function Fangtx_loadSessions() {
  try {
    const Fangtx_raw = localStorage.getItem(Fangtx_SESSION_KEY);
    const Fangtx_parsed = Fangtx_raw ? JSON.parse(Fangtx_raw) : [];
    Fangtx_chatSessions = Array.isArray(Fangtx_parsed) ? Fangtx_parsed.filter(function (Fangtx_item) {
      return Fangtx_item && Fangtx_item.id && Array.isArray(Fangtx_item.messages);
    }) : [];
  } catch (Fangtx_error) {
    console.error('[Fangtx_aichat] 读取历史对话失败：', Fangtx_error);
    Fangtx_chatSessions = [];
  }
  Fangtx_activeSessionId = localStorage.getItem(Fangtx_ACTIVE_KEY) || '';
}

function Fangtx_saveSessions() {
  try {
    localStorage.setItem(Fangtx_SESSION_KEY, JSON.stringify(Fangtx_chatSessions));
    localStorage.setItem(Fangtx_ACTIVE_KEY, Fangtx_activeSessionId);
  } catch (Fangtx_error) {
    console.error('[Fangtx_aichat] 保存对话失败：', Fangtx_error);
    Fangtx_showToast('本机存储空间不足，对话可能未保存');
  }
}

function Fangtx_getActiveSession() {
  return Fangtx_chatSessions.find(function (Fangtx_item) { return Fangtx_item.id === Fangtx_activeSessionId; }) || null;
}

function Fangtx_createSession(Fangtx_book) {
  const Fangtx_now = Date.now();
  const Fangtx_session = {
    id: 'Fangtx_session_' + Fangtx_now + '_' + Math.random().toString(36).slice(2, 7),
    title: Fangtx_book ? ('《' + String(Fangtx_book.title || '').slice(0, 14) + '》问答') : '新对话',
    book: Fangtx_book ? {
      title: String(Fangtx_book.title || ''),
      category: String(Fangtx_book.category || ''),
      description: String(Fangtx_book.description || '')
    } : null,
    messages: [],
    webSearch: Fangtx_webSearchEnabled,
    provider: Fangtx_chatProvider,
    model: Fangtx_chatModel,
    createdAt: Fangtx_now,
    updatedAt: Fangtx_now
  };
  Fangtx_chatSessions.unshift(Fangtx_session);
  if (Fangtx_chatSessions.length > Fangtx_MAX_SESSIONS) Fangtx_chatSessions.length = Fangtx_MAX_SESSIONS;
  Fangtx_activeSessionId = Fangtx_session.id;
  Fangtx_saveSessions();
  return Fangtx_session;
}

/** 激活某个会话：恢复它的消息、书籍上下文和联网偏好 */
function Fangtx_activateSession(Fangtx_session) {
  Fangtx_pendingImages = [];
  Fangtx_renderPendingImages();
  Fangtx_activeSessionId = Fangtx_session.id;
  Fangtx_chatHistory = Fangtx_session.messages;
  Fangtx_chatBook = Fangtx_session.book || null;
  if (typeof Fangtx_session.webSearch === 'boolean') Fangtx_webSearchEnabled = Fangtx_session.webSearch;
  if (Fangtx_session.provider === 'siliconflow' || Fangtx_session.provider === 'deepseek') {
    Fangtx_chatProvider = Fangtx_session.provider;
  }
  if (Fangtx_session.model) Fangtx_chatModel = Fangtx_session.model;
  Fangtx_saveSessions();
  Fangtx_syncWebSwitch();
  Fangtx_renderChatMessages();
  Fangtx_renderSessionList();
  Fangtx_closeDrawer();
  const Fangtx_title = document.getElementById('Fangtx_chatTitle');
  if (Fangtx_title) Fangtx_title.textContent = Fangtx_session.title || 'AI 聊天';
}

function Fangtx_touchSession() {
  const Fangtx_session = Fangtx_getActiveSession();
  if (!Fangtx_session) return;
  Fangtx_session.updatedAt = Date.now();
  Fangtx_session.webSearch = Fangtx_webSearchEnabled;
  Fangtx_session.provider = Fangtx_chatProvider;
  Fangtx_session.model = Fangtx_chatModel;
  /* 首次发送消息时用用户问题作为会话标题，模仿主流 AI 的对话列表 */
  if (Fangtx_session.title === '新对话' || !Fangtx_session.title) {
    const Fangtx_firstUser = Fangtx_session.messages.find(function (Fangtx_item) { return Fangtx_item.role === 'user'; });
    if (Fangtx_firstUser) Fangtx_session.title = String(Fangtx_firstUser.content).slice(0, 20)
      + (String(Fangtx_firstUser.content).length > 20 ? '…' : '');
  }
  Fangtx_saveSessions();
}

function Fangtx_renderSessionList() {
  const Fangtx_list = document.getElementById('Fangtx_chatSessionList');
  if (!Fangtx_list) return;
  const Fangtx_sorted = Fangtx_chatSessions.slice().sort(function (Fangtx_a, Fangtx_b) {
    return (Fangtx_b.updatedAt || 0) - (Fangtx_a.updatedAt || 0);
  });
  if (!Fangtx_sorted.length) {
    Fangtx_list.innerHTML = '<div class="Fangtx_chatSessionEmpty">暂无对话记录，点击「新建对话」开始</div>';
    return;
  }
  let Fangtx_html = '';
  for (const Fangtx_session of Fangtx_sorted) {
    const Fangtx_isActive = Fangtx_session.id === Fangtx_activeSessionId;
    const Fangtx_last = Fangtx_session.messages.length
      ? Fangtx_session.messages[Fangtx_session.messages.length - 1].content : '暂无消息';
    Fangtx_html += '<div class="Fangtx_chatSessionItem' + (Fangtx_isActive ? ' Fangtx_active' : '') + '" data-id="' + Fangtx_escapeHtml(Fangtx_session.id) + '">'
      + '<div class="Fangtx_chatSessionMeta">'
      + '<span class="Fangtx_chatSessionTitle">' + Fangtx_escapeHtml(Fangtx_session.title || '新对话') + '</span>'
      + '<span class="Fangtx_chatSessionTime">' + Fangtx_escapeHtml(Fangtx_formatTime(Fangtx_session.updatedAt)) + '</span>'
      + '</div>'
      + '<div class="Fangtx_chatSessionPreview">' + Fangtx_escapeHtml(String(Fangtx_last).slice(0, 50)) + '</div>'
      + '<button class="Fangtx_chatSessionDel" type="button" data-del="' + Fangtx_escapeHtml(Fangtx_session.id) + '" aria-label="删除这条对话" title="删除这条对话">删除</button>'
      + '</div>';
  }
  Fangtx_list.innerHTML = Fangtx_html;
}

function Fangtx_openDrawer() {
  const Fangtx_drawer = document.getElementById('Fangtx_chatDrawer');
  const Fangtx_mask = document.getElementById('Fangtx_chatDrawerMask');
  if (Fangtx_drawer) Fangtx_drawer.classList.add('Fangtx_open');
  if (Fangtx_mask) Fangtx_mask.classList.add('Fangtx_open');
  Fangtx_renderSessionList();
}

function Fangtx_closeDrawer() {
  const Fangtx_drawer = document.getElementById('Fangtx_chatDrawer');
  const Fangtx_mask = document.getElementById('Fangtx_chatDrawerMask');
  if (Fangtx_drawer) Fangtx_drawer.classList.remove('Fangtx_open');
  if (Fangtx_mask) Fangtx_mask.classList.remove('Fangtx_open');
}

/** 新建对话：回到通用聊天，清掉 URL 里的书籍参数 */
function Fangtx_newChat() {
  if (Fangtx_chatSending) { Fangtx_showToast('请等待当前回复完成'); return; }
  try {
    const Fangtx_url = new URL(location.href);
    if (Fangtx_url.search) {
      Fangtx_url.search = '';
      history.replaceState(null, '', Fangtx_url.pathname);
    }
  } catch (Fangtx_error) { /* file:// 下忽略 */ }
  Fangtx_chatBook = null;
  Fangtx_activateSession(Fangtx_createSession(null));
  Fangtx_showToast('已新建对话');
}

function Fangtx_clearCurrentChat() {
  if (Fangtx_chatSending) { Fangtx_showToast('请等待当前回复完成'); return; }
  const Fangtx_session = Fangtx_getActiveSession();
  if (!Fangtx_session || !Fangtx_session.messages.length) { Fangtx_showToast('当前对话还没有消息'); return; }
  Fangtx_session.messages.length = 0;
  Fangtx_session.title = Fangtx_session.book ? ('《' + String(Fangtx_session.book.title || '').slice(0, 14) + '》问答') : '新对话';
  Fangtx_session.updatedAt = Date.now();
  Fangtx_saveSessions();
  Fangtx_renderChatMessages();
  Fangtx_renderSessionList();
  Fangtx_showToast('当前对话已清空');
}

function Fangtx_deleteSession(Fangtx_id) {
  const Fangtx_index = Fangtx_chatSessions.findIndex(function (Fangtx_item) { return Fangtx_item.id === Fangtx_id; });
  if (Fangtx_index < 0) return;
  if (!window.confirm('确定删除这条对话记录吗？删除后不可恢复。')) return;
  Fangtx_chatSessions.splice(Fangtx_index, 1);
  if (Fangtx_id === Fangtx_activeSessionId) {
    if (Fangtx_chatSessions.length) Fangtx_activateSession(Fangtx_chatSessions[0]);
    else Fangtx_activateSession(Fangtx_createSession(null));
  } else {
    Fangtx_saveSessions();
    Fangtx_renderSessionList();
  }
  Fangtx_showToast('对话已删除');
}

function Fangtx_clearAllChats() {
  if (Fangtx_chatSending) { Fangtx_showToast('请等待当前回复完成'); return; }
  if (!window.confirm('确定清空全部对话记录吗？删除后不可恢复。')) return;
  Fangtx_chatSessions = [];
  Fangtx_chatBook = null;
  Fangtx_activateSession(Fangtx_createSession(null));
  Fangtx_showToast('全部对话记录已清空');
}

/** 内置兜底选项（后端接口不可用时用），与后端配置保持一致 */
const Fangtx_DEFAULT_MODEL_OPTIONS = [
  { provider: 'siliconflow', label: 'SiliconFlow', defaultModel: 'deepseek-ai/DeepSeek-V4-Flash', models: [
    { id: 'deepseek-ai/DeepSeek-V4-Flash', name: 'DeepSeek-V4-Flash', tier: 'Flash', vision: false },
    { id: 'deepseek-ai/DeepSeek-V4-Pro', name: 'DeepSeek-V4-Pro', tier: 'Pro', vision: false }
  ] },
  { provider: 'deepseek', label: 'DeepSeek 官方', defaultModel: 'deepseek-flash', models: [
    { id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash', tier: 'Flash', vision: true },
    { id: 'deepseek-v4-pro', name: 'DeepSeek-V4-Pro', tier: 'Pro', vision: false }
  ] }
];

/** 取当前平台配置 */
function Fangtx_currentPlatform() {
  const Fangtx_found = Fangtx_modelOptions.find(function (Fangtx_item) { return Fangtx_item.provider === Fangtx_chatProvider; });
  return Fangtx_found || Fangtx_DEFAULT_MODEL_OPTIONS.find(function (Fangtx_item) { return Fangtx_item.provider === Fangtx_chatProvider; });
}

/** 当前选中的模型对象 */
function Fangtx_currentModel() {
  const Fangtx_platform = Fangtx_currentPlatform();
  if (!Fangtx_platform) return null;
  return Fangtx_platform.models.find(function (Fangtx_item) { return Fangtx_item.id === Fangtx_chatModel; }) || null;
}

/** 当前模型是否支持图片识别 */
function Fangtx_modelSupportsVision() {
  const Fangtx_model = Fangtx_currentModel();
  return !!(Fangtx_model && Fangtx_model.vision);
}

/** 当前「平台 · 模型」展示名 */
function Fangtx_modelLabel() {
  const Fangtx_platform = Fangtx_currentPlatform();
  const Fangtx_model = Fangtx_currentModel();
  return (Fangtx_platform ? Fangtx_platform.label : Fangtx_chatProvider) + ' · ' + (Fangtx_model ? Fangtx_model.name : Fangtx_chatModel);
}

/** 渲染打字框上方的模型徽标与弹出面板 */
function Fangtx_syncModelBar() {
  const Fangtx_badge = document.getElementById('Fangtx_modelBadgeText');
  if (Fangtx_badge) Fangtx_badge.textContent = Fangtx_modelLabel();
  const Fangtx_panel = document.getElementById('Fangtx_modelPanel');
  if (!Fangtx_panel) return;
  let Fangtx_html = '';
  for (const Fangtx_platform of Fangtx_modelOptions.length ? Fangtx_modelOptions : Fangtx_DEFAULT_MODEL_OPTIONS) {
    Fangtx_html += '<div class="Fangtx_modelGroup"><div class="Fangtx_modelGroupTitle">' + Fangtx_escapeHtml(Fangtx_platform.label) + '</div>';
    for (const Fangtx_model of Fangtx_platform.models) {
      const Fangtx_active = Fangtx_platform.provider === Fangtx_chatProvider && Fangtx_model.id === Fangtx_chatModel;
      const Fangtx_tierClass = Fangtx_model.tier === 'Pro' ? ' Fangtx_pro' : '';
      Fangtx_html += '<div class="Fangtx_modelOption' + (Fangtx_active ? ' Fangtx_active' : '') + '" data-provider="' + Fangtx_escapeHtml(Fangtx_platform.provider) + '" data-model="' + Fangtx_escapeHtml(Fangtx_model.id) + '">'
        + '<span>' + Fangtx_escapeHtml(Fangtx_model.name) + (Fangtx_model.vision ? '' : '<span class="Fangtx_modelOptionNoVision">无图片</span>') + '</span>'
        + '<span class="Fangtx_modelOptionTier' + Fangtx_tierClass + '">' + Fangtx_escapeHtml(Fangtx_model.tier) + '</span>'
        + '</div>';
    }
    Fangtx_html += '</div>';
  }
  Fangtx_panel.innerHTML = Fangtx_html;
}

/** 同步联网开关的显示与说明文案（书籍问答模式隐藏开关，固定本地） */
function Fangtx_syncWebSwitch() {
  Fangtx_syncModelBar();
  const Fangtx_switch = document.getElementById('Fangtx_webSwitch');
  const Fangtx_state = document.getElementById('Fangtx_webSwitchState');
  const Fangtx_row = document.getElementById('Fangtx_webSearchRow');
  const Fangtx_titleEl = document.getElementById('Fangtx_chatIntroTitle');
  const Fangtx_text = document.getElementById('Fangtx_chatIntroText');
  const Fangtx_bar = document.getElementById('Fangtx_chatBookBar');
  const Fangtx_inputEl = document.getElementById('Fangtx_chatInput');
  if (Fangtx_chatBook) {
    if (Fangtx_row) Fangtx_row.style.display = 'none';
    if (Fangtx_titleEl) Fangtx_titleEl.textContent = '只基于这本书回答（本地）';
    if (Fangtx_text) Fangtx_text.textContent = '当前是书籍问答模式，只基于这本书的书名、分类和简介回答，不联网搜索。当前模型：' + Fangtx_modelLabel() + '。对话会自动保存在本机；需要联网查资料请新建对话并打开联网搜索开关。';
    if (Fangtx_bar) {
      Fangtx_bar.innerHTML = '<span class="Fangtx_chatBookTag">本书问答</span>'
        + '<span class="Fangtx_chatBookTitle">' + Fangtx_escapeHtml(Fangtx_chatBook.title) + '</span>';
      Fangtx_bar.style.display = 'flex';
    }
    if (Fangtx_inputEl) Fangtx_inputEl.placeholder = '问问这本书的内容，如「这本书讲了什么？」';
    const Fangtx_bookImageBtn = document.getElementById('Fangtx_imageBtn');
    if (Fangtx_bookImageBtn) {
      Fangtx_bookImageBtn.disabled = true;
      Fangtx_bookImageBtn.title = '书籍问答只基于本书简介，不支持图片';
    }
    return;
  }
  if (Fangtx_bar) Fangtx_bar.style.display = 'none';
  if (Fangtx_inputEl) Fangtx_inputEl.placeholder = '输入你想说的话，Enter 发送，Shift+Enter 换行；可粘贴图片';
  const Fangtx_imageBtnEl = document.getElementById('Fangtx_imageBtn');
  if (Fangtx_imageBtnEl) {
    Fangtx_imageBtnEl.disabled = !Fangtx_modelSupportsVision();
    Fangtx_imageBtnEl.title = Fangtx_modelSupportsVision() ? '粘贴或选择图片' : '当前模型无法识别图片，请切换到 DeepSeek 官方 · DeepSeek-V4.1-Flash';
  }
  if (Fangtx_row) Fangtx_row.style.display = 'flex';
  if (Fangtx_switch) Fangtx_switch.checked = Fangtx_webSearchEnabled;
  if (Fangtx_state) Fangtx_state.textContent = Fangtx_webSearchEnabled ? '已开启' : '已关闭';
  if (Fangtx_titleEl) Fangtx_titleEl.textContent = Fangtx_webSearchEnabled ? '和大模型对话 · 联网搜索' : '和大模型对话 · 本地回答';
  if (Fangtx_text) Fangtx_text.textContent = Fangtx_webSearchEnabled
    ? '联网搜索已开启：后端会先真实检索 Bing 网页资料，再交给模型依据资料回答并附参考来源；关闭开关则改为纯本地对话。对话自动保存在本机。当前模型：' + Fangtx_modelLabel() + (Fangtx_modelSupportsVision() ? '（支持图片）' : '（不支持图片）') + '，密钥不会暴露到浏览器。'
    : '联网搜索已关闭，模型仅凭自身知识回答，不会查实时资料；打开上方开关即可重新联网。对话自动保存在本机，刷新不丢失。当前模型：' + Fangtx_modelLabel() + (Fangtx_modelSupportsVision() ? '（支持图片）' : '（不支持图片）') + '，密钥不会暴露到浏览器。';
}

/* ===== 图片识别：粘贴 / 选择图片，压缩后随消息发送，仅 vision 模型可用 ===== */
let Fangtx_pendingImages = [];
const Fangtx_MAX_IMAGES = 4;
const Fangtx_MAX_IMAGE_SIZE = 2 * 1024 * 1024;

/** 把图片文件压到最长边 1024px 的 JPEG data URL，控制体积便于存 localStorage 和传输 */
function Fangtx_compressImage(Fangtx_file) {
  return new Promise(function (Fangtx_resolve, Fangtx_reject) {
    const Fangtx_reader = new FileReader();
    Fangtx_reader.onerror = function () { Fangtx_reject(new Error('读取图片失败')); };
    Fangtx_reader.onload = function (Fangtx_event) {
      const Fangtx_img = new Image();
      Fangtx_img.onerror = function () { Fangtx_reject(new Error('图片解析失败')); };
      Fangtx_img.onload = function () {
        const Fangtx_canvas = document.createElement('canvas');
        let Fangtx_w = Fangtx_img.width;
        let Fangtx_h = Fangtx_img.height;
        const Fangtx_scale = Math.min(1, 1024 / Math.max(Fangtx_w, Fangtx_h));
        Fangtx_w = Math.max(1, Math.round(Fangtx_w * Fangtx_scale));
        Fangtx_h = Math.max(1, Math.round(Fangtx_h * Fangtx_scale));
        Fangtx_canvas.width = Fangtx_w;
        Fangtx_canvas.height = Fangtx_h;
        Fangtx_canvas.getContext('2d').drawImage(Fangtx_img, 0, 0, Fangtx_w, Fangtx_h);
        Fangtx_resolve(Fangtx_canvas.toDataURL('image/jpeg', 0.8));
      };
      Fangtx_img.src = Fangtx_event.target.result;
    };
    Fangtx_reader.readAsDataURL(Fangtx_file);
  });
}

/** 渲染待发送图片缩略图（带删除按钮） */
function Fangtx_renderPendingImages() {
  const Fangtx_box = document.getElementById('Fangtx_pendingImages');
  if (!Fangtx_box) return;
  if (!Fangtx_pendingImages.length) { Fangtx_box.style.display = 'none'; Fangtx_box.innerHTML = ''; return; }
  let Fangtx_html = '';
  Fangtx_pendingImages.forEach(function (Fangtx_image, Fangtx_index) {
    Fangtx_html += '<div class="Fangtx_pendingImage"><img src="' + Fangtx_escapeHtml(Fangtx_image.dataUrl) + '" alt="待发送图片">'
      + '<button class="Fangtx_pendingImageDel" type="button" data-index="' + Fangtx_index + '" aria-label="移除图片">×</button></div>';
  });
  Fangtx_box.innerHTML = Fangtx_html;
  Fangtx_box.style.display = 'flex';
}

/** 添加图片：先检查模型能力，再压缩入队 */
async function Fangtx_addImages(Fangtx_files) {
  if (!Fangtx_files || !Fangtx_files.length) return;
  if (!Fangtx_modelSupportsVision()) {
    Fangtx_showToast('当前模型无法识别图片，请切换到「DeepSeek 官方 · DeepSeek-V4.1-Flash」');
    return;
  }
  if (Fangtx_chatSending) { Fangtx_showToast('请等待当前回复完成'); return; }
  let Fangtx_added = 0;
  for (const Fangtx_file of Fangtx_files) {
    if (Fangtx_pendingImages.length >= Fangtx_MAX_IMAGES) { Fangtx_showToast('最多添加 ' + Fangtx_MAX_IMAGES + ' 张图片'); break; }
    if (!Fangtx_file.type || Fangtx_file.type.indexOf('image/') !== 0) { Fangtx_showToast('只支持图片文件'); continue; }
    if (Fangtx_file.size > Fangtx_MAX_IMAGE_SIZE) { Fangtx_showToast('单张图片不能超过 2MB'); continue; }
    try {
      const Fangtx_dataUrl = await Fangtx_compressImage(Fangtx_file);
      Fangtx_pendingImages.push({ dataUrl: Fangtx_dataUrl });
      Fangtx_added++;
    } catch (Fangtx_error) {
      console.error('[Fangtx_aichat] 图片压缩失败：', Fangtx_error);
      Fangtx_showToast('图片处理失败，请换一张试试');
    }
  }
  if (Fangtx_added) {
    Fangtx_renderPendingImages();
    console.log('[Fangtx_aichat] 已添加图片 ' + Fangtx_added + ' 张，待发送');
  }
}

function Fangtx_renderChatMessages() {
  const Fangtx_box = document.getElementById('Fangtx_chatMessages');
  if (!Fangtx_box) return;
  if (!Fangtx_chatHistory.length) {
    Fangtx_box.innerHTML = '<div class="Fangtx_empty">说点什么开始聊天吧…</div>';
    return;
  }
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_chatHistory) {
    const Fangtx_isUser = Fangtx_item.role === 'user';
    let Fangtx_text = '';
    let Fangtx_images = [];
    if (Array.isArray(Fangtx_item.content)) {
      Fangtx_text = Fangtx_item.content.filter(function (Fangtx_part) { return Fangtx_part && Fangtx_part.type === 'text'; })
        .map(function (Fangtx_part) { return Fangtx_part.text || ''; }).join('\n');
      Fangtx_images = Fangtx_item.content.filter(function (Fangtx_part) {
        return Fangtx_part && Fangtx_part.type === 'image_url' && Fangtx_part.image_url && Fangtx_part.image_url.url;
      }).map(function (Fangtx_part) { return Fangtx_part.image_url.url; });
    } else {
      Fangtx_text = String(Fangtx_item.content || '');
    }
    let Fangtx_imagesHtml = '';
    for (const Fangtx_image of Fangtx_images) {
      Fangtx_imagesHtml += '<img class="Fangtx_chatImage" src="' + Fangtx_escapeHtml(Fangtx_image) + '" alt="用户图片">';
    }
    Fangtx_html += '<div class="Fangtx_chatBubble ' + (Fangtx_isUser ? 'Fangtx_mine' : 'Fangtx_ai') + '">'
      + '<div class="Fangtx_chatRole">' + (Fangtx_isUser ? '我' : 'AI') + '</div>'
      + '<div class="Fangtx_chatText">' + Fangtx_imagesHtml + Fangtx_escapeHtml(Fangtx_text).replace(/\n/g, '<br>') + '</div>'
      + '</div>';
  }
  Fangtx_box.innerHTML = Fangtx_html;
  const Fangtx_main = document.getElementById('Fangtx_main');
  if (Fangtx_main) Fangtx_main.scrollTop = Fangtx_main.scrollHeight;
}

async function Fangtx_sendChat() {
  if (Fangtx_chatSending) return;
  const Fangtx_input = document.getElementById('Fangtx_chatInput');
  const Fangtx_text = String((Fangtx_input || {}).value || '').trim();
  if (!Fangtx_text && !Fangtx_pendingImages.length) { Fangtx_showToast('请输入聊天内容'); return; }
  /* 有图片但当前模型不支持时，前端直接拦截并提示，不发请求 */
  if (Fangtx_pendingImages.length && !Fangtx_modelSupportsVision()) {
    Fangtx_showToast('当前模型无法识别图片，请切换到「DeepSeek 官方 · DeepSeek-V4.1-Flash」');
    return;
  }
  Fangtx_chatSending = true;
  if (Fangtx_input) Fangtx_input.disabled = true;

  let Fangtx_content = Fangtx_text;
  if (Fangtx_pendingImages.length) {
    Fangtx_content = [];
    if (Fangtx_text) Fangtx_content.push({ type: 'text', text: Fangtx_text });
    for (const Fangtx_image of Fangtx_pendingImages) {
      Fangtx_content.push({ type: 'image_url', image_url: { url: Fangtx_image.dataUrl } });
    }
  }
  Fangtx_chatHistory.push({ role: 'user', content: Fangtx_content });
  Fangtx_touchSession();
  Fangtx_input.value = '';
  Fangtx_input.style.height = 'auto';
  Fangtx_pendingImages = [];
  Fangtx_renderPendingImages();
  Fangtx_renderChatMessages();

  const Fangtx_payload = { messages: Fangtx_chatHistory.slice(), provider: Fangtx_chatProvider, model: Fangtx_chatModel };
  if (Fangtx_chatBook) Fangtx_payload.book = Fangtx_chatBook;
  else Fangtx_payload.webSearch = Fangtx_webSearchEnabled;
  console.log('[Fangtx_aichat] ===== 发送给大模型的数据（经后端代理）=====');
  console.log(JSON.stringify(Fangtx_payload, null, 2));

  const Fangtx_box = document.getElementById('Fangtx_chatMessages');
  const Fangtx_thinking = document.createElement('div');
  Fangtx_thinking.className = 'Fangtx_chatThinking';
  Fangtx_thinking.id = 'Fangtx_chatThinking';
  Fangtx_thinking.textContent = 'AI 正在思考…';
  Fangtx_box.appendChild(Fangtx_thinking);
  const Fangtx_main = document.getElementById('Fangtx_main');
  if (Fangtx_main) Fangtx_main.scrollTop = Fangtx_main.scrollHeight;

  const Fangtx_sendBtn = document.getElementById('Fangtx_chatSendBtn');
  if (Fangtx_sendBtn) { Fangtx_sendBtn.disabled = true; Fangtx_sendBtn.textContent = '发送中'; }
  try {
    let Fangtx_url = '/api/ai/chat';
    if (location.protocol === 'file:') Fangtx_url = 'http://localhost:8733' + Fangtx_url;
    const Fangtx_response = await fetch(Fangtx_url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Fangtx_payload)
    });
    const Fangtx_result = await Fangtx_response.json();
    console.log('[Fangtx_aichat] ===== 从大模型接收到的数据 =====');
    console.log(JSON.stringify(Fangtx_result, null, 2));
    if (Fangtx_result && Fangtx_result.code === 0) {
      let Fangtx_reply = Fangtx_result.data.reply || '（空回复）';
      /* 联网时展示真实搜索到的参考来源，证明不是模型凭空编造；后端已补来源则不重复追加 */
      const Fangtx_sources = Fangtx_result.data.searchResults || [];
      if (Fangtx_sources.length && Fangtx_reply.indexOf('参考来源') < 0) {
        Fangtx_reply += '\n\n【本次联网参考来源】';
        Fangtx_sources.forEach(function (Fangtx_item, Fangtx_index) {
          Fangtx_reply += '\n' + (Fangtx_index + 1) + '. ' + Fangtx_item.title + ' — ' + Fangtx_item.url;
        });
      }
      /* 搜索确实无结果时明确说明已尝试的关键词，避免用户误以为没有真正联网 */
      if (Fangtx_result.data.webSearch && !Fangtx_sources.length) {
        const Fangtx_tried = (Fangtx_result.data.searchKeywords || []).join('、') || '未提取到有效关键词';
        const Fangtx_author = Fangtx_result.data.detectedAuthor ? '，识别到作者：' + Fangtx_result.data.detectedAuthor : '';
        Fangtx_reply += '\n\n【联网检索说明】本次已按「' + Fangtx_tried + '」进行实时检索' + Fangtx_author
          + '，未找到可用网页资料，因此没有参考来源；以上内容不是基于实时资料得出的。';
      }
      Fangtx_chatHistory.push({ role: 'assistant', content: Fangtx_reply });
      Fangtx_touchSession();
      Fangtx_renderChatMessages();
    } else {
      const Fangtx_message = (Fangtx_result && (Fangtx_result.message || Fangtx_result.msg)) || '请求失败';
      Fangtx_showToast(Fangtx_message);
      const Fangtx_error = document.createElement('div');
      Fangtx_error.className = 'Fangtx_chatError';
      Fangtx_error.textContent = '发送失败：' + Fangtx_message;
      Fangtx_box.appendChild(Fangtx_error);
    }
  } catch (Fangtx_error) {
    console.error('[Fangtx_aichat] 请求失败：', Fangtx_error);
    Fangtx_showToast('无法连接后端服务，请先启动服务');
  } finally {
    const Fangtx_pending = document.getElementById('Fangtx_chatThinking');
    if (Fangtx_pending) Fangtx_pending.remove();
    if (Fangtx_sendBtn) { Fangtx_sendBtn.disabled = false; Fangtx_sendBtn.textContent = '发送'; }
    if (Fangtx_input) Fangtx_input.disabled = false;
    Fangtx_chatSending = false;
  }
}

/** 从后端拉取平台/模型选项；用当前选择的平台补全默认模型 */
async function Fangtx_loadModelOptions() {
  try {
    let Fangtx_url = '/api/ai/models';
    if (location.protocol === 'file:') Fangtx_url = 'http://localhost:8733' + Fangtx_url;
    const Fangtx_response = await fetch(Fangtx_url);
    const Fangtx_result = await Fangtx_response.json();
    if (Fangtx_result && Fangtx_result.code === 0 && Array.isArray(Fangtx_result.data.options)) {
      Fangtx_modelOptions = Fangtx_result.data.options;
    }
  } catch (Fangtx_error) {
    console.warn('[Fangtx_aichat] 拉取模型选项失败，使用内置配置：', Fangtx_error.message);
  }
  /* 若当前模型不属于所选平台（或为空），回退到该平台默认模型 */
  const Fangtx_platform = Fangtx_currentPlatform();
  if (Fangtx_platform && !Fangtx_platform.models.some(function (Fangtx_item) { return Fangtx_item.id === Fangtx_chatModel; })) {
    Fangtx_chatModel = Fangtx_platform.defaultModel;
    localStorage.setItem(Fangtx_MODEL_KEY, Fangtx_chatModel);
    const Fangtx_current = Fangtx_getActiveSession();
    if (Fangtx_current) { Fangtx_current.model = Fangtx_chatModel; Fangtx_saveSessions(); }
  }
  Fangtx_syncModelBar();
  Fangtx_syncWebSwitch();
}

async function Fangtx_initAiChat() {
  Fangtx_renderNav('');
  Fangtx_loadSessions();

  /* 从详情页「问 AI 这本书」进入：优先复用该书的历史会话，保留上下文 */
  const Fangtx_bookParams = new URLSearchParams(location.search);
  const Fangtx_incomingBook = Fangtx_bookParams.get('title') ? {
    title: Fangtx_bookParams.get('title') || '',
    category: Fangtx_bookParams.get('category') || '',
    description: Fangtx_bookParams.get('description') || ''
  } : null;
  let Fangtx_session = Fangtx_getActiveSession();
  if (Fangtx_incomingBook) {
    const Fangtx_candidate = Fangtx_chatSessions.find(function (Fangtx_item) {
      return Fangtx_item.book && Fangtx_item.book.title === Fangtx_incomingBook.title;
    });
    Fangtx_session = Fangtx_candidate || Fangtx_createSession(Fangtx_incomingBook);
    Fangtx_activeSessionId = Fangtx_session.id;
    Fangtx_saveSessions();
  }
  if (!Fangtx_session) Fangtx_session = Fangtx_createSession(null);
  Fangtx_activateSession(Fangtx_session);
  await Fangtx_loadModelOptions();

  const Fangtx_webSwitch = document.getElementById('Fangtx_webSwitch');
  if (Fangtx_webSwitch) {
    Fangtx_webSwitch.addEventListener('change', function () {
      Fangtx_webSearchEnabled = Fangtx_webSwitch.checked;
      localStorage.setItem('Fangtx_webSearchEnabled', Fangtx_webSearchEnabled ? '1' : '0');
      const Fangtx_current = Fangtx_getActiveSession();
      if (Fangtx_current) { Fangtx_current.webSearch = Fangtx_webSearchEnabled; Fangtx_saveSessions(); }
      Fangtx_syncWebSwitch();
      console.log('[Fangtx_aichat] 联网搜索开关：' + (Fangtx_webSearchEnabled ? '开启' : '关闭'));
      Fangtx_showToast(Fangtx_webSearchEnabled ? '已开启联网搜索' : '已关闭联网搜索，转为本地对话');
    });
  }
  /* 模型切换：点击徽标弹出「平台 + 模型」面板，两套 API key 都在服务端 */
  const Fangtx_modelBadge = document.getElementById('Fangtx_modelBadge');
  const Fangtx_modelPanel = document.getElementById('Fangtx_modelPanel');
  if (Fangtx_modelBadge && Fangtx_modelPanel) {
    Fangtx_modelBadge.addEventListener('click', function (Fangtx_event) {
      Fangtx_event.stopPropagation();
      Fangtx_modelPanel.style.display = Fangtx_modelPanel.style.display === 'none' ? 'block' : 'none';
    });
    Fangtx_modelPanel.addEventListener('click', function (Fangtx_event) {
      if (Fangtx_chatSending) { Fangtx_showToast('请等待当前回复完成'); return; }
      const Fangtx_option = Fangtx_event.target.closest('[data-model]');
      if (!Fangtx_option) return;
      Fangtx_chatProvider = Fangtx_option.getAttribute('data-provider');
      Fangtx_chatModel = Fangtx_option.getAttribute('data-model');
      localStorage.setItem(Fangtx_PROVIDER_KEY, Fangtx_chatProvider);
      localStorage.setItem(Fangtx_MODEL_KEY, Fangtx_chatModel);
      const Fangtx_current = Fangtx_getActiveSession();
      if (Fangtx_current) { Fangtx_current.provider = Fangtx_chatProvider; Fangtx_current.model = Fangtx_chatModel; Fangtx_saveSessions(); }
      Fangtx_modelPanel.style.display = 'none';
      Fangtx_syncModelBar();
      Fangtx_syncWebSwitch();
      if (Fangtx_pendingImages.length && !Fangtx_modelSupportsVision()) {
        Fangtx_pendingImages = [];
        Fangtx_renderPendingImages();
        Fangtx_showToast('已切换为 ' + Fangtx_modelLabel() + '，该模型无法识别图片，已移除待发图片');
      } else {
        Fangtx_showToast('已切换为 ' + Fangtx_modelLabel());
      }
      console.log('[Fangtx_aichat] 切换对话模型：' + Fangtx_modelLabel());
    });
    document.addEventListener('click', function (Fangtx_event) {
      if (!Fangtx_event.target.closest('#Fangtx_modelBar')) Fangtx_modelPanel.style.display = 'none';
    });
  }
  /* 图片：按钮选择 + 输入框粘贴 + 缩略图删除 */
  const Fangtx_imageBtn = document.getElementById('Fangtx_imageBtn');
  const Fangtx_imageInput = document.getElementById('Fangtx_imageInput');
  if (Fangtx_imageBtn && Fangtx_imageInput) {
    Fangtx_imageBtn.addEventListener('click', function () { Fangtx_imageInput.click(); });
    Fangtx_imageInput.addEventListener('change', function () {
      Fangtx_addImages(Array.from(Fangtx_imageInput.files || []));
      Fangtx_imageInput.value = '';
    });
  }
  const Fangtx_pendingBox = document.getElementById('Fangtx_pendingImages');
  if (Fangtx_pendingBox) {
    Fangtx_pendingBox.addEventListener('click', function (Fangtx_event) {
      const Fangtx_del = Fangtx_event.target.closest('[data-index]');
      if (!Fangtx_del) return;
      Fangtx_pendingImages.splice(Number(Fangtx_del.getAttribute('data-index')), 1);
      Fangtx_renderPendingImages();
    });
  }
  const Fangtx_chatInputForPaste = document.getElementById('Fangtx_chatInput');
  if (Fangtx_chatInputForPaste) {
    Fangtx_chatInputForPaste.addEventListener('paste', function (Fangtx_event) {
      const Fangtx_items = Fangtx_event.clipboardData && Fangtx_event.clipboardData.items;
      if (!Fangtx_items) return;
      const Fangtx_files = [];
      for (const Fangtx_item of Fangtx_items) {
        if (Fangtx_item.type && Fangtx_item.type.indexOf('image/') === 0) {
          const Fangtx_file = Fangtx_item.getAsFile();
          if (Fangtx_file) Fangtx_files.push(Fangtx_file);
        }
      }
      if (Fangtx_files.length) {
        Fangtx_event.preventDefault();
        Fangtx_addImages(Fangtx_files);
      }
    });
  }

  const Fangtx_backBtn = document.getElementById('Fangtx_backBtn');
  if (Fangtx_backBtn) Fangtx_backBtn.addEventListener('click', function () { history.back(); });
  const Fangtx_sendBtn = document.getElementById('Fangtx_chatSendBtn');
  if (Fangtx_sendBtn) Fangtx_sendBtn.addEventListener('click', Fangtx_sendChat);
  const Fangtx_clearBtn = document.getElementById('Fangtx_chatClearBtn');
  if (Fangtx_clearBtn) Fangtx_clearBtn.addEventListener('click', Fangtx_clearCurrentChat);
  const Fangtx_newBtn = document.getElementById('Fangtx_chatNewBtn');
  if (Fangtx_newBtn) Fangtx_newBtn.addEventListener('click', Fangtx_newChat);
  const Fangtx_historyBtn = document.getElementById('Fangtx_chatHistoryBtn');
  if (Fangtx_historyBtn) Fangtx_historyBtn.addEventListener('click', Fangtx_openDrawer);
  const Fangtx_drawerClose = document.getElementById('Fangtx_chatDrawerClose');
  if (Fangtx_drawerClose) Fangtx_drawerClose.addEventListener('click', Fangtx_closeDrawer);
  const Fangtx_mask = document.getElementById('Fangtx_chatDrawerMask');
  if (Fangtx_mask) Fangtx_mask.addEventListener('click', Fangtx_closeDrawer);
  const Fangtx_drawerNew = document.getElementById('Fangtx_chatDrawerNew');
  if (Fangtx_drawerNew) Fangtx_drawerNew.addEventListener('click', Fangtx_newChat);
  const Fangtx_clearAllBtn = document.getElementById('Fangtx_chatClearAllBtn');
  if (Fangtx_clearAllBtn) Fangtx_clearAllBtn.addEventListener('click', Fangtx_clearAllChats);
  const Fangtx_list = document.getElementById('Fangtx_chatSessionList');
  if (Fangtx_list) {
    Fangtx_list.addEventListener('click', function (Fangtx_event) {
      const Fangtx_del = Fangtx_event.target.closest('[data-del]');
      if (Fangtx_del) { Fangtx_deleteSession(Fangtx_del.getAttribute('data-del')); return; }
      const Fangtx_item = Fangtx_event.target.closest('[data-id]');
      if (!Fangtx_item) return;
      const Fangtx_target = Fangtx_chatSessions.find(function (Fangtx_item2) {
        return Fangtx_item2.id === Fangtx_item.getAttribute('data-id');
      });
      if (Fangtx_target) Fangtx_activateSession(Fangtx_target);
    });
  }
  const Fangtx_input = document.getElementById('Fangtx_chatInput');
  if (Fangtx_input) {
    Fangtx_input.addEventListener('keydown', function (Fangtx_event) {
      if (Fangtx_event.key === 'Enter' && !Fangtx_event.shiftKey) {
        Fangtx_event.preventDefault();
        Fangtx_sendChat();
      }
    });
    Fangtx_input.addEventListener('input', function () {
      Fangtx_input.style.height = 'auto';
      Fangtx_input.style.height = Math.min(Fangtx_input.scrollHeight, 96) + 'px';
    });
  }
  console.log('[Fangtx_aichat] AI 聊天页面已就绪，历史会话数=' + Fangtx_chatSessions.length
    + (Fangtx_chatBook ? '（书籍问答模式：《' + Fangtx_chatBook.title + '》）' : ''));
}

Fangtx_initAiChat();
