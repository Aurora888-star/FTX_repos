/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

let Fangtx_entity = 'overview';
let Fangtx_page = 1;
let Fangtx_keyword = '';
let Fangtx_editingId = null;
let Fangtx_currentRows = [];

/** 封面图片实时从后端读取 frontend/images 目录；服务不可用时用本地缓存 */
let Fangtx_coverOptions = [{ file: '', label: '不设封面（渐变占位）' }];

/** 头像候选：只取内置头像 + images 目录图片，头像只能从下拉列表里选 */
let Fangtx_avatarOptions = [{ file: '', label: '默认头像（系统内置）' }];

/** 每次打开用户编辑弹窗前刷新头像列表；当前值不在候选里也保留，避免静默丢头像 */
async function Fangtx_refreshAvatarOptions(Fangtx_currentValue) {
  const Fangtx_data = await Fangtx_fetchData('/api/admin/avatars?t=' + Date.now());
  const Fangtx_images = Fangtx_data && Array.isArray(Fangtx_data.images) ? Fangtx_data.images : [];
  Fangtx_avatarOptions = [{ file: '', label: '默认头像（系统内置）' }].concat(Fangtx_images);
  if (Fangtx_currentValue && !Fangtx_avatarOptions.some(function (Fangtx_item) { return Fangtx_item.file === Fangtx_currentValue; })) {
    Fangtx_avatarOptions.push({ file: Fangtx_currentValue, label: Fangtx_currentValue.replace(/^images\//, '') + '（当前头像）' });
  }
  return Fangtx_avatarOptions;
}

/** 每次打开编辑/新增弹窗前刷新封面列表，新放进 images 目录的图片会自动出现 */
async function Fangtx_refreshCoverOptions(Fangtx_currentValue) {
  const Fangtx_data = await Fangtx_fetchData('/api/admin/images?t=' + Date.now());
  const Fangtx_images = Fangtx_data && Array.isArray(Fangtx_data.images)
    ? Fangtx_data.images
    : Fangtx_localCoverImages();
  Fangtx_coverOptions = [{ file: '', label: '不设封面（渐变占位）' }].concat(Fangtx_images);
  /* 若数据库里已有封面文件后来被移走，仍保留该项，避免编辑时静默丢掉已选封面 */
  if (Fangtx_currentValue && !Fangtx_coverOptions.some(function (Fangtx_item) { return Fangtx_item.file === Fangtx_currentValue; })) {
    Fangtx_coverOptions.push({ file: Fangtx_currentValue, label: Fangtx_currentValue.replace(/^images\//, '') + '（文件已移出 images 目录）' });
  }
  return Fangtx_coverOptions;
}

/** 短剧标签：漫剧为公共标签，其余可多选；Fangtx_tag 只选其中一个用于展示 */
const Fangtx_shortplayTagOptions = ['漫剧', '爆款', '上新', 'AI', '热播', '完结'];
function Fangtx_splitShortplayTags(Fangtx_tags) {
  return String(Fangtx_tags || '').split('|').map(function (item) { return String(item).trim(); }).filter(Boolean);
}
function Fangtx_tagOptionsForDisplay(Fangtx_tags, Fangtx_displayTag) {
  const Fangtx_options = Fangtx_splitShortplayTags(Fangtx_tags);
  if (Fangtx_options.indexOf('漫剧') < 0) Fangtx_options.unshift('漫剧');
  if (Fangtx_displayTag && Fangtx_options.indexOf(Fangtx_displayTag) < 0) Fangtx_options.push(Fangtx_displayTag);
  return Fangtx_options;
}

/** 三个实体的字段与接口配置：严格对齐数据库表字段，id 只读、封面图片可选 */
const Fangtx_entityConfig = {
  books: {
    label: '书籍',
    api: '/api/admin/books',
    detailApi: '/api/books/',
    fields: [
      { key: 'Fangtx_id', label: 'ID（数据库自动分配）', type: 'number', readOnly: true },
      { key: 'Fangtx_title', label: '书名', required: true },
      { key: 'Fangtx_author', label: '作者', required: true },
      { key: 'Fangtx_category', label: '分类' },
      { key: 'Fangtx_cover_color', label: '封面色值' },
      { key: 'Fangtx_cover_text', label: '封面短标题' },
      { key: 'Fangtx_cover_image', label: '封面图片', type: 'cover' },
      { key: 'Fangtx_chapter_count', label: '章节数', type: 'number' },
      { key: 'Fangtx_status', label: '状态（完结/更新/出版）', type: 'select', options: ['完结', '更新', '出版'] },
      { key: 'Fangtx_heat', label: '热度', type: 'number' },
      { key: 'Fangtx_tags', label: '标签（用 | 分隔）' },
      { key: 'Fangtx_description', label: '简介', type: 'textarea' }
    ]
  },
  shortplays: {
    label: '短剧',
    api: '/api/admin/shortplays',
    detailApi: '/api/shortplays/',
    fields: [
      { key: 'Fangtx_id', label: 'ID（数据库自动分配）', type: 'number', readOnly: true },
      { key: 'Fangtx_title', label: '剧名', required: true },
      { key: 'Fangtx_episodes', label: '集数', type: 'number' },
      { key: 'Fangtx_heat', label: '热度', type: 'number' },
      { key: 'Fangtx_viewers', label: '在看人数', type: 'number' },
      { key: 'Fangtx_tag', label: '展示标签（只选一个）', type: 'displayTag' },
      { key: 'Fangtx_tags', label: '全部标签（漫剧为公共标签）', type: 'multiTag' },
      { key: 'Fangtx_cover_color', label: '封面色值' },
      { key: 'Fangtx_cover_text', label: '封面短标题' },
      { key: 'Fangtx_cover_image', label: '封面图片', type: 'cover' },
      { key: 'Fangtx_description', label: '简介', type: 'textarea' }
    ]
  },
  users: {
    label: '用户',
    api: '/api/admin/users',
    detailApi: '/api/user/profile/',
    fields: [
      { key: 'Fangtx_id', label: 'ID（数据库自动分配）', type: 'number', readOnly: true },
      { key: 'Fangtx_username', label: '登录账号', required: true },
      { key: 'Fangtx_password', label: '新密码（编辑时留空则不修改）', placeholder: '当前密码已加密；输入新密码即可修改' },
      { key: 'Fangtx_role', label: '角色（user/admin）' },
      { key: 'Fangtx_nickname', label: '昵称' },
      { key: 'Fangtx_avatar_color', label: '头像底色' },
      { key: 'Fangtx_avatar', label: '头像（从列表选择）', type: 'avatar' },
      { key: 'Fangtx_following', label: '关注数', type: 'number' },
      { key: 'Fangtx_fans', label: '粉丝数', type: 'number' },
      { key: 'Fangtx_likes', label: '获赞数', type: 'number' },
      { key: 'Fangtx_rescue', label: '拯救书荒数', type: 'number' },
      { key: 'Fangtx_gold', label: '金币', type: 'number' },
      { key: 'Fangtx_balance', label: '余额', type: 'number' },
      { key: 'Fangtx_email', label: '邮箱' },
      { key: 'Fangtx_phone', label: '手机号' }
    ]
  }
};

/** 未登录/非管理员直接拦截；顶栏昵称来自 /api/user/me 的真实账号数据 */
async function Fangtx_checkAuth() {
  if (!Fangtx_isLogin()) {
    Fangtx_blockAdmin('请先登录后再访问后台', 'login.html?returnUrl=' + encodeURIComponent(location.href));
    return false;
  }
  /* 从真实数据库读取当前账号资料：角色必须是 admin 才允许进入后台 */
  const Fangtx_data = await Fangtx_fetchData('/api/user/me');
  const Fangtx_user = Fangtx_data && Fangtx_data.user ? Fangtx_data.user : Fangtx_getUser();
  if (!Fangtx_user || Fangtx_user.Fangtx_role !== 'admin') {
    Fangtx_blockAdmin('只有管理员账号才能访问后台', 'index.html');
    return false;
  }
  try { localStorage.setItem('Fangtx_user', JSON.stringify(Fangtx_user)); } catch (Fangtx_error) { console.warn(Fangtx_error); }
  /* 顶栏显示"管理员" + 真实昵称，例如：管理员咩咩 */
  const Fangtx_nickname = Fangtx_user.Fangtx_nickname || Fangtx_user.Fangtx_username || '';
  document.getElementById('Fangtx_adminUser').textContent = '管理员' + Fangtx_nickname;
  return true;
}

/** 拦截后台访问：显示提示、隐藏内容、定时跳转 */
function Fangtx_blockAdmin(Fangtx_message, Fangtx_target) {
  const Fangtx_block = document.getElementById('Fangtx_authBlock');
  Fangtx_block.style.display = 'block';
  Fangtx_block.innerHTML = '<div class="Fangtx_empty">' + Fangtx_message + '，正在跳转…</div>';
  document.getElementById('Fangtx_adminBody').style.display = 'none';
  Fangtx_showToast(Fangtx_message);
  setTimeout(function () { location.href = Fangtx_target; }, 1200);
}

/** 原生 SVG 柱状图：数据全部来自统计接口 */
function Fangtx_renderBarChart(Fangtx_containerId, Fangtx_data, Fangtx_labelKey, Fangtx_valueKey, Fangtx_color) {
  const Fangtx_box = document.getElementById(Fangtx_containerId);
  if (!Fangtx_box || !Fangtx_data.length) { if (Fangtx_box) Fangtx_box.innerHTML = '<div class="Fangtx_empty">暂无统计数据</div>'; return; }
  const Fangtx_max = Math.max.apply(null, Fangtx_data.map(function (item) { return Number(item[Fangtx_valueKey]) || 0; })) || 1;
  const Fangtx_barWidth = 24;
  const Fangtx_gap = 10;
  const Fangtx_chartHeight = 104;
  let Fangtx_svg = '<svg viewBox="0 0 340 158" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="统计柱状图">';
  Fangtx_svg += '<line x1="8" y1="128" x2="332" y2="128" stroke="rgba(255,255,255,0.12)"/>';
  for (let Fangtx_i = 0; Fangtx_i < Fangtx_data.length; Fangtx_i++) {
    const Fangtx_item = Fangtx_data[Fangtx_i];
    const Fangtx_value = Number(Fangtx_item[Fangtx_valueKey]) || 0;
    const Fangtx_height = Math.max(4, Fangtx_value / Fangtx_max * Fangtx_chartHeight);
    const Fangtx_x = 14 + Fangtx_i * (Fangtx_barWidth + Fangtx_gap);
    const Fangtx_y = 128 - Fangtx_height;
    const Fangtx_label = String(Fangtx_item[Fangtx_labelKey] || '').slice(0, 4);
    Fangtx_svg += '<rect x="' + Fangtx_x + '" y="' + Fangtx_y + '" width="' + Fangtx_barWidth + '" height="' + Fangtx_height + '" rx="4" fill="' + Fangtx_color + '"/>';
    Fangtx_svg += '<text x="' + (Fangtx_x + Fangtx_barWidth / 2) + '" y="' + (Fangtx_y - 5) + '" fill="#e8e8ee" font-size="10" text-anchor="middle">' + Fangtx_value + '</text>';
    Fangtx_svg += '<text x="' + (Fangtx_x + Fangtx_barWidth / 2) + '" y="145" fill="#9595a0" font-size="9" text-anchor="middle">' + Fangtx_escapeHtml(Fangtx_label) + '</text>';
  }
  Fangtx_svg += '</svg>';
  Fangtx_box.innerHTML = Fangtx_svg;
}

/** 仪表盘：四个指标卡 + 两张图表。接口优先，失败时用真实种子数据现场统计（不写死数值） */
async function Fangtx_loadOverview() {
  let Fangtx_data = await Fangtx_fetchData('/api/admin/stat/overview');
  let Fangtx_source = '接口';
  if (!Fangtx_data || !Fangtx_data.totals) {
    Fangtx_data = Fangtx_localOverview();
    Fangtx_source = '本地真实数据';
  }
  if (!Fangtx_data) {
    document.getElementById('Fangtx_statGrid').innerHTML = '<div class="Fangtx_empty">暂无统计数据</div>';
    return;
  }
  const Fangtx_labels = { books: '书籍总数', shortplays: '短剧总数', users: '注册用户', shelf: '书架条目' };
  let Fangtx_html = '';
  for (const Fangtx_key of Object.keys(Fangtx_labels)) {
    Fangtx_html += '<div class="Fangtx_statCard"><b>' + Fangtx_data.totals[Fangtx_key] + '</b><span>' + Fangtx_labels[Fangtx_key] + '</span></div>';
  }
  document.getElementById('Fangtx_statGrid').innerHTML = Fangtx_html;
  Fangtx_renderBarChart('Fangtx_categoryChart', Fangtx_data.categories, 'category', 'count', '#ff6a4d');
  Fangtx_renderBarChart('Fangtx_tagChart', Fangtx_data.tags, 'tag', 'count', '#b78aff');
  console.log('[Fangtx_admin] 仪表盘图表数据已加载（来源：' + Fangtx_source + '）', Fangtx_data);
}

function Fangtx_entitySummary(Fangtx_row) {
  if (Fangtx_entity === 'books') return [Fangtx_row.Fangtx_author, Fangtx_row.Fangtx_category, Fangtx_row.Fangtx_status + ' · ' + Fangtx_formatCount(Fangtx_row.Fangtx_heat) + '热度'];
  if (Fangtx_entity === 'shortplays') return [Fangtx_row.Fangtx_tag, Fangtx_row.Fangtx_episodes + '集', Fangtx_formatCount(Fangtx_row.Fangtx_heat) + '热度'];
  return ['账号 ' + (Fangtx_row.Fangtx_username || ''), '密码已加密（编辑可重设）', Fangtx_row.Fangtx_role, Fangtx_row.Fangtx_email, Fangtx_row.Fangtx_phone];
}

function Fangtx_renderAdminRows(Fangtx_result) {
  Fangtx_currentRows = Fangtx_result.list;
  const Fangtx_box = document.getElementById('Fangtx_adminList');
  if (!Fangtx_result.list.length) {
    Fangtx_box.innerHTML = '<div class="Fangtx_empty">没有找到匹配的记录</div>';
  } else {
    let Fangtx_html = '';
    for (const Fangtx_row of Fangtx_result.list) {
      const Fangtx_title = Fangtx_row.Fangtx_title || Fangtx_row.Fangtx_nickname || Fangtx_row.Fangtx_username;
      const Fangtx_summary = Fangtx_entitySummary(Fangtx_row);
      /* 封面缩略图直接取接口返回的数据库字段：id、剧名、封面三者一一对应 */
      let Fangtx_thumbHtml = '';
      if (Fangtx_entity === 'shortplays') {
        Fangtx_thumbHtml = '<div class="Fangtx_cover Fangtx_adminThumb' + Fangtx_shortCoverClass(Fangtx_row.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_row.Fangtx_cover_color, Fangtx_row.Fangtx_cover_image) + '">'
          + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_row.Fangtx_cover_text || Fangtx_title) + '</span></div>';
      } else if (Fangtx_entity === 'books') {
        Fangtx_thumbHtml = '<div class="Fangtx_cover Fangtx_adminThumb' + Fangtx_coverClass(Fangtx_row.Fangtx_id, Fangtx_row.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_row.Fangtx_id, Fangtx_row.Fangtx_cover_color, Fangtx_row.Fangtx_cover_image) + '">'
          + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_row.Fangtx_cover_text || Fangtx_title) + '</span></div>';
      } else if (Fangtx_entity === 'users') {
        /* 用户列表显示对应账号的真实头像，未设置时由 Fangtx_avatarSrc 回退到默认头像 */
        Fangtx_thumbHtml = '<div class="Fangtx_adminAvatar"><img src="' + Fangtx_escapeHtml(Fangtx_avatarSrc(Fangtx_row)) + '" alt="头像"></div>';
      }
      const Fangtx_coverLabel = Fangtx_entity === 'users'
        ? (Fangtx_avatarSrc(Fangtx_row).replace(/^images\//, ''))
        : (Fangtx_row.Fangtx_cover_image ? Fangtx_row.Fangtx_cover_image : '渐变占位');
      Fangtx_html += '<div class="Fangtx_adminRow">'
        + '<div class="Fangtx_adminRowMain">' + Fangtx_thumbHtml
        + '<div class="Fangtx_adminRowInfo"><strong>#' + Fangtx_row.Fangtx_id + ' ' + Fangtx_escapeHtml(Fangtx_title) + '</strong>'
        + '<p>' + (Fangtx_entity === 'users' ? '头像' : '封面') + '：' + Fangtx_escapeHtml(Fangtx_coverLabel) + '</p>'
        + '<p>' + Fangtx_summary.map(function (item) { return Fangtx_escapeHtml(item); }).join(' · ') + '</p>'
        + '</div></div>'
        + '<div class="Fangtx_adminActions">'
        + '<button type="button" data-action="edit" data-id="' + Fangtx_row.Fangtx_id + '">' + Fangtx_icons.edit + '编辑</button>'
        + '<button type="button" class="Fangtx_danger" data-action="delete" data-id="' + Fangtx_row.Fangtx_id + '">' + Fangtx_icons.trash + '删除</button>'
        + '</div></div>';
    }
    Fangtx_box.innerHTML = Fangtx_html;
    Fangtx_box.onclick = function (Fangtx_event) {
      const Fangtx_button = Fangtx_event.target.closest('button[data-action]');
      if (!Fangtx_button) return;
      if (Fangtx_button.dataset.action === 'edit') Fangtx_openModal(Fangtx_button.dataset.id);
      else Fangtx_deleteRow(Fangtx_button.dataset.id);
    };
  }
  Fangtx_renderPagination('Fangtx_adminPagination', Fangtx_result, function (Fangtx_nextPage) {
    Fangtx_page = Fangtx_nextPage;
    Fangtx_loadEntity();
  });
}

async function Fangtx_loadEntity() {
  const Fangtx_config = Fangtx_entityConfig[Fangtx_entity];
  const Fangtx_url = Fangtx_config.api + '?page=' + Fangtx_page + '&size=6&keyword=' + encodeURIComponent(Fangtx_keyword);
  const Fangtx_result = await Fangtx_fetchData(Fangtx_url);
  if (Fangtx_result && Fangtx_result.list) Fangtx_renderAdminRows(Fangtx_result);
  else document.getElementById('Fangtx_adminList').innerHTML = '<div class="Fangtx_empty">数据加载失败，请刷新页面重试</div>';
}

async function Fangtx_openModal(Fangtx_rowId) {
  /* 参数不能与全局变量同名，否则遮蔽导致编辑保存误走新增 */
  Fangtx_editingId = Fangtx_rowId || null;
  const Fangtx_config = Fangtx_entityConfig[Fangtx_entity];
  const Fangtx_row = Fangtx_editingId ? Fangtx_currentRows.find(function (item) { return String(item.Fangtx_id) === String(Fangtx_editingId); }) : null;
  const Fangtx_currentCover = Fangtx_row ? (Fangtx_row.Fangtx_cover_image || '') : '';
  const Fangtx_currentAvatar = Fangtx_row ? (Fangtx_row.Fangtx_avatar || '') : '';
  const Fangtx_tagPool = Fangtx_row
    ? Fangtx_tagOptionsForDisplay(Fangtx_row.Fangtx_tags, Fangtx_row.Fangtx_tag)
    : Fangtx_shortplayTagOptions.slice();
  await Fangtx_refreshCoverOptions(Fangtx_currentCover);
  if (Fangtx_entity === 'users') await Fangtx_refreshAvatarOptions(Fangtx_currentAvatar);
  document.getElementById('Fangtx_modalTitle').textContent = (Fangtx_editingId ? '编辑' : '新增') + Fangtx_config.label;

  let Fangtx_html = '<div class="Fangtx_formError" id="Fangtx_formError"></div>';
  for (const Fangtx_field of Fangtx_config.fields) {
    if (Fangtx_row && Fangtx_field.createOnly) continue;
    /* 密码不回显：编辑用户时留空表示不修改 */
    const Fangtx_value = Fangtx_row && Fangtx_field.key === 'Fangtx_password'
      ? '' : (Fangtx_row ? (Fangtx_row[Fangtx_field.key] == null ? '' : Fangtx_row[Fangtx_field.key]) : '');
    Fangtx_html += '<div class="Fangtx_field"><label>' + Fangtx_escapeHtml(Fangtx_field.label) + '</label>';
    if (Fangtx_field.type === 'textarea') {
      Fangtx_html += '<textarea class="Fangtx_input" style="height:76px;padding:10px" data-key="' + Fangtx_field.key + '">' + Fangtx_escapeHtml(Fangtx_value) + '</textarea>';
    } else if (Fangtx_field.type === 'select') {
      const Fangtx_options = Fangtx_field.options.slice();
      if (Fangtx_value && Fangtx_options.indexOf(Fangtx_value) < 0) Fangtx_options.push(Fangtx_value);
      Fangtx_html += '<select class="Fangtx_input" data-key="' + Fangtx_field.key + '">';
      for (const Fangtx_option of Fangtx_options) {
        Fangtx_html += '<option value="' + Fangtx_escapeHtml(Fangtx_option) + '"' + (String(Fangtx_value) === String(Fangtx_option) ? ' selected' : '') + '>' + Fangtx_escapeHtml(Fangtx_option) + '</option>';
      }
      Fangtx_html += '</select>';
    } else if (Fangtx_field.type === 'displayTag') {
      const Fangtx_displayTag = String(Fangtx_value || '漫剧');
      Fangtx_html += '<select class="Fangtx_input" data-key="' + Fangtx_field.key + '">';
      for (const Fangtx_option of Fangtx_tagPool) {
        Fangtx_html += '<option value="' + Fangtx_escapeHtml(Fangtx_option) + '"' + (Fangtx_displayTag === Fangtx_option ? ' selected' : '') + '>' + Fangtx_escapeHtml(Fangtx_option) + '</option>';
      }
      Fangtx_html += '</select>';
    } else if (Fangtx_field.type === 'multiTag') {
      const Fangtx_tagsValue = String(Fangtx_value || '漫剧');
      const Fangtx_checkedTags = Fangtx_splitShortplayTags(Fangtx_tagsValue);
      Fangtx_html += '<div style="display:flex;flex-wrap:wrap;gap:8px 12px;margin-top:4px">';
      for (const Fangtx_option of Fangtx_shortplayTagOptions) {
        const Fangtx_checked = Fangtx_checkedTags.indexOf(Fangtx_option) >= 0 ? ' checked' : '';
        const Fangtx_disabled = Fangtx_option === '漫剧' ? ' disabled' : '';
        Fangtx_html += '<label style="font-weight:400;font-size:12px;color:#d8d8de;display:inline-flex;align-items:center;gap:4px">'
          + '<input type="checkbox" data-tag-checkbox value="' + Fangtx_escapeHtml(Fangtx_option) + '"' + Fangtx_checked + Fangtx_disabled + '>'
          + Fangtx_escapeHtml(Fangtx_option) + '</label>';
      }
      Fangtx_html += '</div><input type="hidden" data-key="' + Fangtx_field.key + '" value="' + Fangtx_escapeHtml(Fangtx_tagsValue) + '">';
    } else if (Fangtx_field.type === 'cover') {
      Fangtx_html += '<select class="Fangtx_input" data-key="' + Fangtx_field.key + '">';
      for (const Fangtx_cover of Fangtx_coverOptions) {
        Fangtx_html += '<option value="' + Fangtx_cover.file + '"' + (String(Fangtx_value) === Fangtx_cover.file ? ' selected' : '') + '>' + Fangtx_escapeHtml(Fangtx_cover.label) + '</option>';
      }
      Fangtx_html += '</select>';
    } else if (Fangtx_field.type === 'avatar') {
      /* 头像：左侧预览 + 下拉选择（仅列表内图片，本地选择图片入口已移除） */
      Fangtx_html += '<div class="Fangtx_avatarField">'
        + '<img class="Fangtx_avatarPreview" id="Fangtx_avatarPreview" src="' + Fangtx_escapeHtml(Fangtx_avatarSrc({ Fangtx_username: Fangtx_row ? Fangtx_row.Fangtx_username : '', Fangtx_avatar: Fangtx_value })) + '" alt="头像预览">'
        + '<div class="Fangtx_avatarFieldControls">'
        + '<select class="Fangtx_input" data-key="' + Fangtx_field.key + '" id="Fangtx_avatarSelect">';
      for (const Fangtx_avatar of Fangtx_avatarOptions) {
        Fangtx_html += '<option value="' + Fangtx_escapeHtml(Fangtx_avatar.file) + '"' + (String(Fangtx_value) === Fangtx_avatar.file ? ' selected' : '') + '>' + Fangtx_escapeHtml(Fangtx_avatar.label) + '</option>';
      }
      Fangtx_html += '</select>'
        + '<small class="Fangtx_avatarHint">头像从上方列表选择；未设置时用系统默认头像</small>'
        + '</div></div>';
    } else {
      const Fangtx_readOnly = Fangtx_field.readOnly ? ' readonly style="opacity:.6"' : '';
      Fangtx_html += '<input class="Fangtx_input" data-key="' + Fangtx_field.key + '" type="' + (Fangtx_field.type === 'number' ? 'number' : 'text') + '" value="' + Fangtx_escapeHtml(Fangtx_value) + '" placeholder="' + Fangtx_escapeHtml(Fangtx_field.placeholder || Fangtx_field.label) + '"' + Fangtx_readOnly + '>';
    }
    Fangtx_html += '</div>';
  }
  document.getElementById('Fangtx_modalFields').innerHTML = Fangtx_html;
  if (Fangtx_entity === 'users') {
    const Fangtx_avatarPreview = document.getElementById('Fangtx_avatarPreview');
    const Fangtx_avatarSelect = document.getElementById('Fangtx_avatarSelect');
    if (Fangtx_avatarPreview && Fangtx_avatarSelect) {
      Fangtx_avatarSelect.addEventListener('change', function () {
        Fangtx_avatarPreview.src = Fangtx_avatarSrc({
          Fangtx_username: Fangtx_row ? Fangtx_row.Fangtx_username : '',
          Fangtx_avatar: Fangtx_avatarSelect.value
        });
      });
    }
  }
  if (Fangtx_entity === 'shortplays') {
    const Fangtx_checks = document.querySelectorAll('#Fangtx_modalFields [data-tag-checkbox]');
    const Fangtx_hidden = document.querySelector('#Fangtx_modalFields [data-key="Fangtx_tags"]');
    const Fangtx_display = document.querySelector('#Fangtx_modalFields [data-key="Fangtx_tag"]');
    if (Fangtx_hidden && Fangtx_display) {
      Fangtx_checks.forEach(function (Fangtx_check) {
        Fangtx_check.addEventListener('change', function () {
          const Fangtx_tags = ['漫剧'].concat(Array.prototype.filter.call(Fangtx_checks, function (item) {
            return item.checked && item.value !== '漫剧';
          }).map(function (item) { return item.value; }));
          const Fangtx_previous = Fangtx_display.value;
          Fangtx_hidden.value = Fangtx_tags.join('|');
          Fangtx_display.innerHTML = Fangtx_tags.map(function (Fangtx_option) {
            return '<option value="' + Fangtx_escapeHtml(Fangtx_option) + '">' + Fangtx_escapeHtml(Fangtx_option) + '</option>';
          }).join('');
          Fangtx_display.value = Fangtx_tags.indexOf(Fangtx_previous) >= 0 ? Fangtx_previous : '漫剧';
        });
      });
    }
  }
  document.getElementById('Fangtx_modalMask').classList.add('Fangtx_open');
}

function Fangtx_closeModal() {
  document.getElementById('Fangtx_modalMask').classList.remove('Fangtx_open');
  Fangtx_editingId = null;
}

async function Fangtx_saveModal() {
  const Fangtx_config = Fangtx_entityConfig[Fangtx_entity];
  const Fangtx_body = {};
  let Fangtx_error = '';
  const Fangtx_inputs = document.querySelectorAll('#Fangtx_modalFields [data-key]');
  for (const Fangtx_input of Fangtx_inputs) {
    const Fangtx_field = Fangtx_config.fields.find(function (item) { return item.key === Fangtx_input.dataset.key; });
    if (Fangtx_field.readOnly) continue; /* id 只读展示，不提交，由数据库自动分配/URL 指定 */
    const Fangtx_value = Fangtx_input.value.trim();
    if (Fangtx_field.required && !Fangtx_value) Fangtx_error = Fangtx_field.label + '不能为空';
    Fangtx_body[Fangtx_input.dataset.key] = Fangtx_field.type === 'number' ? (Number(Fangtx_value) || 0) : Fangtx_value;
  }
  if (Fangtx_error) { document.getElementById('Fangtx_formError').textContent = Fangtx_error; return; }
  /* 编辑用户时密码留空则不提交该字段，避免覆盖原密码 */
  if (Fangtx_entity === 'users' && Fangtx_editingId && !Fangtx_body.Fangtx_password) delete Fangtx_body.Fangtx_password;

  const Fangtx_url = Fangtx_editingId ? Fangtx_config.api + '/' + Fangtx_editingId : Fangtx_config.api;
  const Fangtx_result = await Fangtx_fetchData(Fangtx_url, {
    method: Fangtx_editingId ? 'PUT' : 'POST',
    body: Fangtx_body
  });
  if (Fangtx_result) {
    Fangtx_showToast(Fangtx_editingId ? '修改成功' : '新增成功');
    Fangtx_closeModal();
    Fangtx_page = 1;
    Fangtx_loadEntity();
    if (Fangtx_entity !== 'overview') Fangtx_loadOverview();
  } else {
    document.getElementById('Fangtx_formError').textContent = '保存失败：账号可能已存在或数据不合法';
  }
}

async function Fangtx_deleteRow(Fangtx_id) {
  if (!window.confirm('确定要删除这条记录吗？')) return;
  const Fangtx_config = Fangtx_entityConfig[Fangtx_entity];
  const Fangtx_result = await Fangtx_fetchData(Fangtx_config.api + '/' + Fangtx_id, { method: 'DELETE' });
  if (Fangtx_result) {
    Fangtx_showToast('删除成功');
    Fangtx_loadEntity();
    Fangtx_loadOverview();
  } else {
    Fangtx_showToast('删除失败，请重试');
  }
}

function Fangtx_switchEntity(Fangtx_value) {
  Fangtx_entity = Fangtx_value;
  Fangtx_page = 1;
  Fangtx_keyword = '';
  document.getElementById('Fangtx_adminSearch').value = '';
  document.querySelectorAll('#Fangtx_adminTabs .Fangtx_adminTab').forEach(function (Fangtx_tab) {
    Fangtx_tab.classList.toggle('Fangtx_active', Fangtx_tab.dataset.value === Fangtx_value);
  });
  const Fangtx_isOverview = Fangtx_value === 'overview';
  document.getElementById('Fangtx_view_overview').style.display = Fangtx_isOverview ? 'block' : 'none';
  document.getElementById('Fangtx_view_entity').style.display = Fangtx_isOverview ? 'none' : 'block';
  if (Fangtx_isOverview) Fangtx_loadOverview();
  else Fangtx_loadEntity();
}

/** 后台数据实时性：定时/切回页面时重新请求接口，数据库被外部改动也能同步；编辑弹窗打开时不打断 */
function Fangtx_refreshAdminData() {
  if (document.hidden) return;
  const Fangtx_mask = document.getElementById('Fangtx_modalMask');
  if (Fangtx_mask && Fangtx_mask.classList.contains('Fangtx_open')) return;
  if (Fangtx_entity === 'overview') Fangtx_loadOverview();
  else Fangtx_loadEntity();
}

async function Fangtx_initAdmin() {
  Fangtx_renderNav('');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { location.href = 'index.html'; });
  document.getElementById('Fangtx_logoutBtn').addEventListener('click', function () {
    Fangtx_clearAuth();
    Fangtx_showToast('已退出登录');
    setTimeout(function () { location.href = 'login.html'; }, 600);
  });
  if (!await Fangtx_checkAuth()) return;

  document.getElementById('Fangtx_adminTabs').addEventListener('click', function (Fangtx_event) {
    const Fangtx_tab = Fangtx_event.target.closest('.Fangtx_adminTab');
    if (Fangtx_tab) Fangtx_switchEntity(Fangtx_tab.dataset.value);
  });
  document.getElementById('Fangtx_addBtn').addEventListener('click', function () { Fangtx_openModal(null); });
  document.getElementById('Fangtx_modalClose').addEventListener('click', Fangtx_closeModal);
  document.getElementById('Fangtx_modalCancel').addEventListener('click', Fangtx_closeModal);
  document.getElementById('Fangtx_modalSave').addEventListener('click', Fangtx_saveModal);
  document.getElementById('Fangtx_modalMask').addEventListener('click', function (Fangtx_event) {
    if (Fangtx_event.target.id === 'Fangtx_modalMask') Fangtx_closeModal();
  });

  let Fangtx_searchTimer = null;
  document.getElementById('Fangtx_adminSearch').addEventListener('input', function (Fangtx_event) {
    clearTimeout(Fangtx_searchTimer);
    Fangtx_searchTimer = setTimeout(function () {
      Fangtx_keyword = Fangtx_event.target.value.trim();
      Fangtx_page = 1;
      Fangtx_loadEntity();
    }, 300);
  });

  Fangtx_loadOverview();
  setInterval(Fangtx_refreshAdminData, 10000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) Fangtx_refreshAdminData();
  });
  window.addEventListener('focus', Fangtx_refreshAdminData);
}

Fangtx_initAdmin();
