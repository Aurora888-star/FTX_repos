/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-03 | 大模型：Tencent Hunyuan Hy */

/* 首页数据：接口不可用时使用本地数据，保证静态预览也能完整显示 */
const Fangtx_homeBooks = [
  { Fangtx_id: 6, Fangtx_title: '惊悚游戏：开局加入游戏管理群', Fangtx_cover: '惊悚游戏', Fangtx_category: '悬疑脑洞', Fangtx_heat: 8768000, Fangtx_color: '#7a1f1f', Fangtx_rank: '巅峰榜' },
  { Fangtx_id: 7, Fangtx_title: '死去的新娘', Fangtx_cover: '死去的新娘', Fangtx_category: '悬疑情感', Fangtx_heat: 8522000, Fangtx_color: '#3b2b5c', Fangtx_rank: '推荐榜' },
  { Fangtx_id: 4, Fangtx_title: '罪名不朽', Fangtx_cover: '罪名不朽', Fangtx_category: '悬疑推理', Fangtx_heat: 6980000, Fangtx_color: '#1f4f6d', Fangtx_rank: '新书榜' },
  { Fangtx_id: 5, Fangtx_title: '灵异复苏：永夜降临', Fangtx_cover: '灵异复苏', Fangtx_category: '灵异奇谈', Fangtx_heat: 6320000, Fangtx_color: '#24425c', Fangtx_rank: '新书榜' },
  { Fangtx_id: 18, Fangtx_title: '请活到天明时分', Fangtx_cover: '活到天明', Fangtx_category: '悬疑脑洞', Fangtx_heat: 7000000, Fangtx_color: '#3a3f5c', Fangtx_rank: '完本榜' },
  { Fangtx_id: 1, Fangtx_title: '十日终焉', Fangtx_cover: '十日终焉', Fangtx_category: '悬疑脑洞', Fangtx_heat: 9852000, Fangtx_color: '#8e1b1b', Fangtx_rank: '巅峰榜' },
  { Fangtx_id: 2, Fangtx_title: '我不是戏神', Fangtx_cover: '我不是戏神', Fangtx_category: '都市异能', Fangtx_heat: 8720000, Fangtx_color: '#b7332e', Fangtx_rank: '推荐榜' },
  { Fangtx_id: 3, Fangtx_title: '我以香火弑神', Fangtx_cover: '香火弑神', Fangtx_category: '东方玄幻', Fangtx_heat: 7610000, Fangtx_color: '#a8791f', Fangtx_rank: '新书榜' },
  { Fangtx_id: 11, Fangtx_title: '无限：在暗黑童话里艰难求生', Fangtx_cover: '暗黑童话', Fangtx_category: '无限流', Fangtx_heat: 7700000, Fangtx_color: '#2f4a3b', Fangtx_rank: '完本榜' },
  { Fangtx_id: 24, Fangtx_title: '玩家无响应', Fangtx_cover: '玩家无响应', Fangtx_category: '无限流', Fangtx_heat: 1750000, Fangtx_color: '#b52b25', Fangtx_rank: '新书榜' }
];

const Fangtx_homePromos = [
  {
    Fangtx_title: '阴差上岸：鬼公交带我学成KPI',
    Fangtx_big: '阴差上岸：<br>鬼公交带我<br>学成<em>KPI</em>',
    Fangtx_image: 'images/Fangtx_ferry.svg',
    Fangtx_badge: '漫剧', Fangtx_corner: 'AI', Fangtx_kicker: 'MANJU · 漫剧', Fangtx_heat: 43300000
  },
  {
    Fangtx_title: '全家都是我捡回来的',
    Fangtx_big: '全家都是<br>我捡回来的',
    Fangtx_image: 'images/Fangtx_family.svg',
    Fangtx_badge: '漫剧', Fangtx_corner: '上新', Fangtx_kicker: 'NEW · 上新', Fangtx_heat: 46010000
  },
  {
    Fangtx_title: '雨夜里的第七个目击者',
    Fangtx_big: '雨夜里的<br>第七个<em>目击者</em>',
    Fangtx_image: 'images/Fangtx_raincity.svg',
    Fangtx_badge: '悬疑', Fangtx_corner: 'AI', Fangtx_kicker: 'SUSPENSE · 悬疑', Fangtx_heat: 42560000
  },
  {
    Fangtx_title: '规则怪谈：长明灯不能灭',
    Fangtx_big: '长明灯<br>不能灭',
    Fangtx_image: 'images/Fangtx_ancient.svg',
    Fangtx_badge: '漫剧', Fangtx_corner: '上新', Fangtx_kicker: 'MANJU · 漫剧', Fangtx_heat: 38900000
  }
];

const Fangtx_tabCategories = {
  Fangtx_推荐: null,
  Fangtx_小说: ['都市高武', '悬疑脑洞', '东方玄幻', '都市异能'],
  Fangtx_听书: ['悬疑推理', '东方玄幻'],
  Fangtx_广场: null,
  Fangtx_看剧: ['动漫衍生', '悬疑脑洞'],
  Fangtx_经典: ['悬疑推理', '都市高武'],
  Fangtx_短篇: ['都市异能', '都市高武']
};

let Fangtx_currentTab = '推荐';
let Fangtx_currentRank = '推荐榜';
let Fangtx_keyword = '';
let Fangtx_forceCategory = '';
let Fangtx_promoOffset = 0;

function Fangtx_showToast(Fangtx_message) {
  const Fangtx_toast = document.getElementById('Fangtx_toast');
  if (!Fangtx_toast) return;
  Fangtx_toast.textContent = Fangtx_message;
  Fangtx_toast.classList.add('Fangtx_show');
  clearTimeout(Fangtx_toastTimer);
  Fangtx_toastTimer = setTimeout(function () {
    Fangtx_toast.classList.remove('Fangtx_show');
  }, 1800);
}

function Fangtx_normalizeBook(Fangtx_book) {
  return {
    Fangtx_id: Fangtx_book.Fangtx_id || Fangtx_book.id || 1,
    Fangtx_title: Fangtx_book.Fangtx_title || Fangtx_book.title || '未命名',
    Fangtx_cover: Fangtx_book.Fangtx_cover_text || Fangtx_book.Fangtx_cover || Fangtx_book.title || '番茄阅读',
    Fangtx_category: Fangtx_book.Fangtx_category || Fangtx_book.category || '推荐',
    Fangtx_heat: Fangtx_book.Fangtx_heat || Fangtx_book.heat || 0,
    Fangtx_color: Fangtx_book.Fangtx_cover_color || Fangtx_book.Fangtx_color || '#6b2d8f',
    Fangtx_rank: Fangtx_book.Fangtx_rank || '推荐榜'
  };
}

function Fangtx_renderRank(Fangtx_books) {
  const Fangtx_grid = document.getElementById('Fangtx_rankGrid');
  if (!Fangtx_grid) return;
  if (!Fangtx_books.length) {
    Fangtx_grid.innerHTML = '<div class="Fangtx_rankEmpty">没有找到相关书籍，换个关键词试试</div>';
    return;
  }
  let Fangtx_html = '';
  for (let Fangtx_i = 0; Fangtx_i < Fangtx_books.length; Fangtx_i++) {
    const Fangtx_book = Fangtx_books[Fangtx_i];
    Fangtx_html += '<a class="Fangtx_rankItem" href="detail.html?id=' + Fangtx_book.Fangtx_id + '" style="animation-delay:' + (Fangtx_i * 0.03) + 's" title="' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '">'
      + '<span class="Fangtx_rankNum">' + (Fangtx_i + 1) + '</span>'
      + '<div class="Fangtx_homeCover' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_color, Fangtx_book.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover) + '</span></div>'
      + '<div class="Fangtx_rankInfo">'
      + '<div class="Fangtx_rankBookTitle">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</div>'
      + '<div class="Fangtx_rankMeta">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_category) + ' · ' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + '</div>'
      + '</div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
  /* 切换榜单/频道后回到第一屏，避免停留在上一次滑动的位置 */
  Fangtx_grid.scrollLeft = 0;
}

function Fangtx_getBooks() {
  let Fangtx_list = Fangtx_homeBooks.map(Fangtx_normalizeBook);
  if (Fangtx_currentRank === '巅峰榜') {
    Fangtx_list = Fangtx_list.slice().sort(function (a, b) { return b.Fangtx_heat - a.Fangtx_heat; });
  } else if (Fangtx_currentRank === '新书榜') {
    Fangtx_list = Fangtx_list.filter(function (item) { return item.Fangtx_rank === '新书榜'; }).concat(Fangtx_list);
  } else if (Fangtx_currentRank === '完本榜') {
    Fangtx_list = Fangtx_list.filter(function (item) { return item.Fangtx_rank === '完本榜'; }).concat(Fangtx_list);
  }

  if (Fangtx_forceCategory) {
    Fangtx_list = Fangtx_list.filter(function (item) { return item.Fangtx_category === Fangtx_forceCategory; });
  } else {
    const Fangtx_categories = Fangtx_tabCategories['Fangtx_' + Fangtx_currentTab];
    if (Fangtx_categories) {
      Fangtx_list = Fangtx_list.filter(function (item) { return Fangtx_categories.indexOf(item.Fangtx_category) >= 0; });
    }
  }

  if (Fangtx_keyword) {
    Fangtx_list = Fangtx_list.filter(function (item) {
      return item.Fangtx_title.indexOf(Fangtx_keyword) >= 0
        || item.Fangtx_cover.indexOf(Fangtx_keyword) >= 0
        || item.Fangtx_category.indexOf(Fangtx_keyword) >= 0;
    });
  }
  return Fangtx_list.slice(0, 12);
}

async function Fangtx_loadBooks() {
  const Fangtx_data = await Fangtx_fetchData('/api/books');
  if (Fangtx_data && Fangtx_data.books && Fangtx_data.books.length) {
    Fangtx_homeBooks.length = 0;
    for (const Fangtx_book of Fangtx_data.books) {
      Fangtx_homeBooks.push(Fangtx_normalizeBook(Fangtx_book));
    }
  }
  Fangtx_renderRank(Fangtx_getBooks());
}

function Fangtx_renderPromos(Fangtx_targetId, Fangtx_items) {
  const Fangtx_grid = document.getElementById(Fangtx_targetId);
  if (!Fangtx_grid) return;
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_items) {
    const Fangtx_green = Fangtx_item.Fangtx_corner === '上新' || Fangtx_item.Fangtx_badge === '漫剧' ? ' Fangtx_green' : '';
    Fangtx_html += '<article class="Fangtx_promoCard">'
      + '<div class="Fangtx_promoCover" style="background-image:url(' + Fangtx_item.Fangtx_image + ')">'
      + '<span class="Fangtx_promoBadge' + Fangtx_green + '">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_badge) + '</span>'
      + '<span class="Fangtx_promoCorner">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_corner) + '</span>'
      + '<span class="Fangtx_promoPlay"></span>'
      + '<div class="Fangtx_promoOverlay">'
      + '<span class="Fangtx_promoKicker">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_kicker) + '</span>'
      + '<h4 class="Fangtx_promoBigTitle">' + Fangtx_item.Fangtx_big + '</h4>'
      + '</div></div>'
      + '<div class="Fangtx_promoBody">'
      + '<strong>' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '</strong>'
      + '<span>' + Fangtx_formatCount(Fangtx_item.Fangtx_heat) + '热度</span>'
      + '</div></article>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
}

function Fangtx_renderPromoGroups() {
  const Fangtx_count = Fangtx_homePromos.length;
  const Fangtx_first = [];
  const Fangtx_second = [];
  for (let Fangtx_i = 0; Fangtx_i < 2; Fangtx_i++) {
    Fangtx_first.push(Fangtx_homePromos[(Fangtx_promoOffset + Fangtx_i) % Fangtx_count]);
    Fangtx_second.push(Fangtx_homePromos[(Fangtx_promoOffset + Fangtx_i + 2) % Fangtx_count]);
  }
  Fangtx_renderPromos('Fangtx_promoGrid', Fangtx_first);
  Fangtx_renderPromos('Fangtx_likeGrid', Fangtx_second);
}

function Fangtx_setActiveTab(Fangtx_value) {
  const Fangtx_tabs = document.querySelectorAll('#Fangtx_tabs .Fangtx_topTab');
  for (const Fangtx_tab of Fangtx_tabs) {
    Fangtx_tab.classList.toggle('Fangtx_active', Fangtx_tab.dataset.value === Fangtx_value);
  }
  const Fangtx_categories = document.querySelectorAll('#Fangtx_categoryGrid .Fangtx_categoryItem');
  for (const Fangtx_item of Fangtx_categories) {
    Fangtx_item.classList.toggle('Fangtx_active', Fangtx_item.dataset.value === Fangtx_value);
  }
}

function Fangtx_openCategory() {
  const Fangtx_mask = document.getElementById('Fangtx_categoryMask');
  if (Fangtx_mask) Fangtx_mask.classList.add('Fangtx_open');
}

function Fangtx_closeCategory() {
  const Fangtx_mask = document.getElementById('Fangtx_categoryMask');
  if (Fangtx_mask) Fangtx_mask.classList.remove('Fangtx_open');
}

/* 动画：canvas 粒子背景，requestAnimationFrame 持续驱动 */
function Fangtx_initCanvas() {
  const Fangtx_canvas = document.getElementById('Fangtx_canvas');
  if (!Fangtx_canvas) return;
  const Fangtx_ctx = Fangtx_canvas.getContext('2d');
  if (!Fangtx_ctx) return;
  let Fangtx_width = 0;
  let Fangtx_height = 0;

  function Fangtx_resizeCanvas() {
    Fangtx_width = Fangtx_canvas.clientWidth;
    Fangtx_height = Fangtx_canvas.clientHeight;
    Fangtx_canvas.width = Fangtx_width;
    Fangtx_canvas.height = Fangtx_height;
  }
  Fangtx_resizeCanvas();
  window.addEventListener('resize', Fangtx_resizeCanvas);

  const Fangtx_particles = [];
  for (let Fangtx_i = 0; Fangtx_i < 36; Fangtx_i++) {
    Fangtx_particles.push({
      x: Math.random() * Fangtx_width,
      y: Math.random() * Fangtx_height,
      r: Math.random() * 1.6 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      alpha: Math.random() * 0.3 + 0.12
    });
  }

  function Fangtx_drawFrame() {
    Fangtx_ctx.clearRect(0, 0, Fangtx_width, Fangtx_height);
    for (const Fangtx_particle of Fangtx_particles) {
      Fangtx_particle.x += Fangtx_particle.vx;
      Fangtx_particle.y += Fangtx_particle.vy;
      if (Fangtx_particle.x < 0 || Fangtx_particle.x > Fangtx_width) Fangtx_particle.vx *= -1;
      if (Fangtx_particle.y < 0 || Fangtx_particle.y > Fangtx_height) Fangtx_particle.vy *= -1;
      Fangtx_ctx.beginPath();
      Fangtx_ctx.arc(Fangtx_particle.x, Fangtx_particle.y, Fangtx_particle.r, 0, Math.PI * 2);
      Fangtx_ctx.fillStyle = 'rgba(255, 110, 86, ' + Fangtx_particle.alpha + ')';
      Fangtx_ctx.fill();
    }
    requestAnimationFrame(Fangtx_drawFrame);
  }
  Fangtx_drawFrame();
  console.log('[Fangtx_index] canvas 粒子动画已启动，粒子数：' + Fangtx_particles.length);
}

async function Fangtx_initHome() {
  Fangtx_renderNav('bookstore');
  Fangtx_initCanvas();
  Fangtx_renderPromoGroups();

  try {
    Fangtx_keyword = localStorage.getItem('Fangtx_homeKeyword') || '';
  } catch (Fangtx_error) {
    console.error('[Fangtx_index] 读取本地搜索记录失败', Fangtx_error);
  }
  const Fangtx_searchInput = document.getElementById('Fangtx_searchInput');
  if (Fangtx_searchInput && Fangtx_keyword) Fangtx_searchInput.value = Fangtx_keyword;

  await Fangtx_loadBooks();

  /* 效果 1：顶部频道切换 */
  const Fangtx_tabBox = document.getElementById('Fangtx_tabs');
  if (Fangtx_tabBox) {
    Fangtx_tabBox.addEventListener('click', async function (Fangtx_event) {
      const Fangtx_tab = Fangtx_event.target.closest('.Fangtx_topTab');
      if (!Fangtx_tab) return;
      Fangtx_currentTab = Fangtx_tab.dataset.value;
      Fangtx_forceCategory = '';
      Fangtx_setActiveTab(Fangtx_currentTab);
      try { localStorage.setItem('Fangtx_homeTab', Fangtx_currentTab); } catch (Fangtx_error) { console.error(Fangtx_error); }
      console.log('[Fangtx_index] 切换频道：' + Fangtx_currentTab);
      Fangtx_renderRank(Fangtx_getBooks());
      Fangtx_showToast('已切换到「' + Fangtx_currentTab + '」');
    });
  }

  /* 效果 2：榜单子标签切换 */
  const Fangtx_rankTabs = document.getElementById('Fangtx_rankTabs');
  if (Fangtx_rankTabs) {
    Fangtx_rankTabs.addEventListener('click', function (Fangtx_event) {
      const Fangtx_tab = Fangtx_event.target.closest('.Fangtx_rankSubTab');
      if (!Fangtx_tab) return;
      Fangtx_currentRank = Fangtx_tab.dataset.value;
      Fangtx_rankTabs.querySelectorAll('.Fangtx_rankSubTab').forEach(function (item) {
        item.classList.toggle('Fangtx_active', item === Fangtx_tab);
      });
      console.log('[Fangtx_index] 切换榜单：' + Fangtx_currentRank);
      Fangtx_renderRank(Fangtx_getBooks());
    });
  }

  /* 效果 3：搜索过滤 + 本地存储 */
  let Fangtx_searchTimer = null;
  if (Fangtx_searchInput) {
    Fangtx_searchInput.addEventListener('input', function () {
      clearTimeout(Fangtx_searchTimer);
      Fangtx_searchTimer = setTimeout(function () {
        Fangtx_keyword = Fangtx_searchInput.value.trim();
        try { localStorage.setItem('Fangtx_homeKeyword', Fangtx_keyword); } catch (Fangtx_error) { console.error(Fangtx_error); }
        console.log('[Fangtx_index] 搜索关键词：' + Fangtx_keyword);
        Fangtx_renderRank(Fangtx_getBooks());
      }, 260);
    });
    Fangtx_searchInput.addEventListener('keydown', function (Fangtx_event) {
      if (Fangtx_event.key === 'Enter') {
        Fangtx_event.preventDefault();
        Fangtx_searchInput.blur();
        Fangtx_showToast(Fangtx_keyword ? '为你找到相关书籍' : '请输入书名或作者');
      }
    });
  }

  /* 效果 4：分类面板 */
  const Fangtx_categoryBtn = document.getElementById('Fangtx_categoryBtn');
  const Fangtx_tabMore = document.getElementById('Fangtx_tabMore');
  if (Fangtx_categoryBtn) Fangtx_categoryBtn.addEventListener('click', Fangtx_openCategory);
  if (Fangtx_tabMore) Fangtx_tabMore.addEventListener('click', Fangtx_openCategory);
  const Fangtx_categoryClose = document.getElementById('Fangtx_categoryClose');
  if (Fangtx_categoryClose) Fangtx_categoryClose.addEventListener('click', Fangtx_closeCategory);
  const Fangtx_mask = document.getElementById('Fangtx_categoryMask');
  if (Fangtx_mask) {
    Fangtx_mask.addEventListener('click', function (Fangtx_event) {
      if (Fangtx_event.target === Fangtx_mask) Fangtx_closeCategory();
    });
  }
  const Fangtx_categoryGrid = document.getElementById('Fangtx_categoryGrid');
  if (Fangtx_categoryGrid) {
    Fangtx_categoryGrid.addEventListener('click', function (Fangtx_event) {
      const Fangtx_item = Fangtx_event.target.closest('.Fangtx_categoryItem');
      if (!Fangtx_item) return;
      Fangtx_forceCategory = Fangtx_item.dataset.value;
      Fangtx_setActiveTab(Fangtx_forceCategory);
      Fangtx_closeCategory();
      console.log('[Fangtx_index] 选择分类：' + Fangtx_forceCategory);
      Fangtx_renderRank(Fangtx_getBooks());
      Fangtx_showToast('已筛选：' + Fangtx_forceCategory);
    });
  }

  /* 效果 5：漫剧换一换 */
  const Fangtx_swapBtn = document.getElementById('Fangtx_swapBtn');
  if (Fangtx_swapBtn) {
    Fangtx_swapBtn.addEventListener('click', function () {
      Fangtx_promoOffset = (Fangtx_promoOffset + 2) % Fangtx_homePromos.length;
      Fangtx_renderPromoGroups();
      console.log('[Fangtx_index] 漫剧换一换，偏移：' + Fangtx_promoOffset);
      Fangtx_showToast('已为你换一批漫剧');
    });
  }

  /* 效果 6：滚动监听，给搜索区加投影 */
  const Fangtx_main = document.getElementById('Fangtx_main');
  const Fangtx_header = document.getElementById('Fangtx_header');
  if (Fangtx_main && Fangtx_header) {
    Fangtx_main.addEventListener('scroll', function () {
      Fangtx_header.classList.toggle('Fangtx_scrolled', Fangtx_main.scrollTop > 8);
    }, { passive: true });
  }

  /* 其他入口 */
  const Fangtx_rankMore = document.getElementById('Fangtx_rankMore');
  if (Fangtx_rankMore) Fangtx_rankMore.addEventListener('click', function () {
    console.log('[Fangtx_index] 前往完整榜单');
    window.location.href = 'bookstore.html';
  });
  const Fangtx_floatBtn = document.getElementById('Fangtx_floatBtn');
  if (Fangtx_floatBtn) Fangtx_floatBtn.addEventListener('click', function () {
    console.log('[Fangtx_index] 点击悬浮创作按钮');
    Fangtx_showToast('创作中心即将开放');
  });

  const Fangtx_promoGrids = document.querySelectorAll('#Fangtx_promoGrid, #Fangtx_likeGrid');
  Fangtx_promoGrids.forEach(function (Fangtx_grid) {
    Fangtx_grid.addEventListener('click', function (Fangtx_event) {
      const Fangtx_card = Fangtx_event.target.closest('.Fangtx_promoCard');
      if (!Fangtx_card) return;
      Fangtx_showToast('正在打开漫剧详情');
    });
  });
}

Fangtx_initHome();
