/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

let Fangtx_entity = 'overview';
let Fangtx_page = 1;
let Fangtx_keyword = '';
let Fangtx_editingId = null;
let Fangtx_currentRows = [];

/** images 目录下可选的封面图片（相对 frontend 项目路径，与数据库 Fangtx_cover_image 一致） */
const Fangtx_coverOptions = [
  { file: '', label: '不设封面（渐变占位）' },
  { file: 'images/1.jpg', label: '1.jpg · 请活到天明时分' },
  { file: 'images/2.jpg', label: '2.jpg · 罪名不朽' },
  { file: 'images/3.jpg', label: '3.jpg · 我以香火弑神' },
  { file: 'images/4.jpg', label: '4.jpg · 我不是戏神' },
  { file: 'images/5.jpg', label: '5.jpg · 十日终焉' },
  { file: 'images/6.jpg', label: '6.jpg · 无限：在暗黑童话里艰难求生' },
  { file: 'images/7.jpg', label: '7.jpg · 如果森林有童话' },
  { file: 'images/8.jpg', label: '8.jpg · 全球躲猫猫' },
  { file: 'images/9.jpg', label: '9.jpg · 皮嫁骨！三世镜！' },
  { file: 'images/10.jpg', label: '10.jpg · 百年孤独' },
  { file: 'images/11.jpg', label: '11.jpg · 天蓝色的彼岸' },
  { file: 'images/12.jpg', label: '12.jpg · 窄门' },
  { file: 'images/13.jpg', label: '13.jpg · 异兽迷城' },
  { file: 'images/14.jpg', label: '14.jpg · 慈航市' },
  { file: 'images/15.jpg', label: '15.jpg · 克林索尔的最后夏天' },
  { file: 'images/16.jpg', label: '16.jpg · 荒原狼' },
  { file: 'images/17.jpg', label: '17.jpg · 人间囚笼' },
  { file: 'images/18.jpg', label: '18.jpg · 死去的新娘' },
  { file: 'images/19.jpg', label: '19.jpg · 惊悚游戏' },
  { file: 'images/20.jpg', label: '20.jpg · 灵异复苏：永夜降临' }
];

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
      { key: 'Fangtx_status', label: '状态（完结/更新）' },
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
      { key: 'Fangtx_tag', label: '标签' },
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
      { key: 'Fangtx_username', label: '登录账号', required: true, createOnly: true },
      { key: 'Fangtx_password', label: '密码（编辑时留空则不修改）' },
      { key: 'Fangtx_role', label: '角色（user/admin）' },
      { key: 'Fangtx_nickname', label: '昵称' },
      { key: 'Fangtx_avatar_color', label: '头像底色' },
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

/** 未登录直接拦截，跳转登录页并携带返回地址 */
function Fangtx_checkAuth() {
  if (!Fangtx_isLogin()) {
    document.getElementById('Fangtx_authBlock').style.display = 'block';
    document.getElementById('Fangtx_adminBody').style.display = 'none';
    Fangtx_showToast('请先登录后再访问后台');
    setTimeout(function () {
      location.href = 'login.html?returnUrl=' + encodeURIComponent(location.href);
    }, 1000);
    return false;
  }
  document.getElementById('Fangtx_adminUser').textContent = Fangtx_getUser().Fangtx_nickname || Fangtx_getUser().username || '';
  return true;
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
  return [Fangtx_row.Fangtx_role, Fangtx_row.Fangtx_email, Fangtx_row.Fangtx_phone];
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
      Fangtx_html += '<div class="Fangtx_adminRow"><strong>#' + Fangtx_row.Fangtx_id + ' ' + Fangtx_escapeHtml(Fangtx_title) + '</strong>'
        + '<p>' + Fangtx_summary.map(function (item) { return Fangtx_escapeHtml(item); }).join(' · ') + '</p>'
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

function Fangtx_openModal(Fangtx_rowId) {
  /* 参数不能与全局变量同名，否则遮蔽导致编辑保存误走新增 */
  Fangtx_editingId = Fangtx_rowId || null;
  const Fangtx_config = Fangtx_entityConfig[Fangtx_entity];
  const Fangtx_row = Fangtx_editingId ? Fangtx_currentRows.find(function (item) { return String(item.Fangtx_id) === String(Fangtx_editingId); }) : null;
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
    } else if (Fangtx_field.type === 'cover') {
      Fangtx_html += '<select class="Fangtx_input" data-key="' + Fangtx_field.key + '">';
      for (const Fangtx_cover of Fangtx_coverOptions) {
        Fangtx_html += '<option value="' + Fangtx_cover.file + '"' + (String(Fangtx_value) === Fangtx_cover.file ? ' selected' : '') + '>' + Fangtx_escapeHtml(Fangtx_cover.label) + '</option>';
      }
      Fangtx_html += '</select>';
    } else {
      const Fangtx_readOnly = Fangtx_field.readOnly ? ' readonly style="opacity:.6"' : '';
      Fangtx_html += '<input class="Fangtx_input" data-key="' + Fangtx_field.key + '" type="' + (Fangtx_field.type === 'number' ? 'number' : 'text') + '" value="' + Fangtx_escapeHtml(Fangtx_value) + '" placeholder="' + Fangtx_escapeHtml(Fangtx_field.label) + '"' + Fangtx_readOnly + '>';
    }
    Fangtx_html += '</div>';
  }
  document.getElementById('Fangtx_modalFields').innerHTML = Fangtx_html;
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

function Fangtx_initAdmin() {
  Fangtx_renderNav('');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { location.href = 'index.html'; });
  document.getElementById('Fangtx_logoutBtn').addEventListener('click', function () {
    Fangtx_clearAuth();
    Fangtx_showToast('已退出登录');
    setTimeout(function () { location.href = 'login.html'; }, 600);
  });
  if (!Fangtx_checkAuth()) return;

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
}

Fangtx_initAdmin();
