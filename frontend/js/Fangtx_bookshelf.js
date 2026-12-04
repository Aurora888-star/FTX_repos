/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_fallbackShelf = [
  { Fangtx_id: 1, Fangtx_book_id: 1, Fangtx_title: '十日终焉', Fangtx_type: '阅读', Fangtx_progress: '1章/1496章', Fangtx_status_badge: '完结', Fangtx_cover_color: '#8e1b1b', Fangtx_cover_text: '十日终焉' },
  { Fangtx_id: 2, Fangtx_book_id: 2, Fangtx_title: '我不是戏神', Fangtx_type: '阅读', Fangtx_progress: '1章/1928章', Fangtx_status_badge: '完结', Fangtx_cover_color: '#b7332e', Fangtx_cover_text: '我不是戏神' },
  { Fangtx_id: 3, Fangtx_book_id: 3, Fangtx_title: '漫剧合集', Fangtx_type: '漫剧', Fangtx_progress: '共6部', Fangtx_status_badge: '漫剧', Fangtx_cover_color: '#2f3a4a', Fangtx_cover_text: '漫剧合集' },
  { Fangtx_id: 4, Fangtx_book_id: 3, Fangtx_title: '我以香火弑神', Fangtx_type: '阅读', Fangtx_progress: '已读完', Fangtx_status_badge: '完结', Fangtx_cover_color: '#a8791f', Fangtx_cover_text: '香火弑神' },
  { Fangtx_id: 5, Fangtx_book_id: 4, Fangtx_title: '罪名不朽', Fangtx_type: '阅读', Fangtx_progress: '88章未读', Fangtx_status_badge: '更新', Fangtx_cover_color: '#1f4f6d', Fangtx_cover_text: '罪名不朽' },
  { Fangtx_id: 7, Fangtx_book_id: 7, Fangtx_title: '我说不出口的，都是假话', Fangtx_type: '漫剧', Fangtx_progress: '更新至32集', Fangtx_status_badge: '爆款', Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话' },
  { Fangtx_id: 8, Fangtx_book_id: 8, Fangtx_title: '规则怪谈除这七本神作', Fangtx_type: '漫剧', Fangtx_progress: '更新至18集', Fangtx_status_badge: '爆款', Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本' },
  { Fangtx_id: 10, Fangtx_book_id: 18, Fangtx_title: '请活到天明时分', Fangtx_type: '阅读', Fangtx_progress: '69章/375章', Fangtx_status_badge: '更新', Fangtx_cover_color: '#3a3f5c', Fangtx_cover_text: '活到天明' },
  { Fangtx_id: 11, Fangtx_book_id: 19, Fangtx_title: '如果森林有童话', Fangtx_type: '出版', Fangtx_progress: '已读完', Fangtx_status_badge: '完结', Fangtx_cover_color: '#3f5c46', Fangtx_cover_text: '森林童话' },
  { Fangtx_id: 12, Fangtx_book_id: 20, Fangtx_title: '全球躲猫猫，到底谁才是诡异啊', Fangtx_type: '阅读', Fangtx_progress: '105章未读', Fangtx_status_badge: '更新', Fangtx_cover_color: '#4a3a5c', Fangtx_cover_text: '躲猫猫' },
  { Fangtx_id: 13, Fangtx_book_id: 21, Fangtx_title: '皮嫁骨！三世镜！天拜我！烂肉佛', Fangtx_type: '阅读', Fangtx_progress: '34章未读', Fangtx_status_badge: '更新', Fangtx_cover_color: '#5c2f3b', Fangtx_cover_text: '皮嫁骨' },
  { Fangtx_id: 14, Fangtx_book_id: 9, Fangtx_title: '荒原狼', Fangtx_type: '出版', Fangtx_progress: '未读', Fangtx_status_badge: '出版', Fangtx_cover_color: '#4b3c6b', Fangtx_cover_text: '荒原狼' },
  { Fangtx_id: 15, Fangtx_book_id: 10, Fangtx_title: '克林索尔的最后夏天', Fangtx_type: '出版', Fangtx_progress: '未读', Fangtx_status_badge: '出版', Fangtx_cover_color: '#6b4a2f', Fangtx_cover_text: '最后夏天' },
  { Fangtx_id: 16, Fangtx_book_id: 14, Fangtx_title: '窄门', Fangtx_type: '出版', Fangtx_progress: '未读', Fangtx_status_badge: '出版', Fangtx_cover_color: '#3b4a6b', Fangtx_cover_text: '窄门' },
  { Fangtx_id: 17, Fangtx_book_id: 15, Fangtx_title: '天蓝色的彼岸', Fangtx_type: '出版', Fangtx_progress: '未读', Fangtx_status_badge: '出版', Fangtx_cover_color: '#4a6b7a', Fangtx_cover_text: '天蓝色的彼岸' },
  { Fangtx_id: 18, Fangtx_book_id: 17, Fangtx_title: '百年孤独', Fangtx_type: '出版', Fangtx_progress: '未读', Fangtx_status_badge: '出版', Fangtx_cover_color: '#6b5a2f', Fangtx_cover_text: '百年孤独' },
  { Fangtx_id: 19, Fangtx_book_id: 1, Fangtx_title: '根本没有这种副本', Fangtx_type: '漫剧', Fangtx_progress: '更新至166集', Fangtx_status_badge: '爆款', Fangtx_cover_color: '#4a3b34', Fangtx_cover_text: '根本没有这种副本' },
  { Fangtx_id: 20, Fangtx_book_id: 2, Fangtx_title: '阴差上岸：鬼公交带我学成KPI', Fangtx_type: '漫剧', Fangtx_progress: '更新至120集', Fangtx_status_badge: '漫剧', Fangtx_cover_color: '#1f3d35', Fangtx_cover_text: '阴差上岸' }
];

let Fangtx_allShelfItems = Fangtx_fallbackShelf;
/* 默认展开全部，新增书籍无需再点“展开全部”即可看到 */
let Fangtx_showAllShelf = true;

function Fangtx_renderShelf(Fangtx_items) {
  const Fangtx_grid = document.getElementById('Fangtx_shelfGrid');
  if (!Fangtx_grid) return;
  const Fangtx_visible = Fangtx_showAllShelf ? Fangtx_items : Fangtx_items.slice(0, 6);
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_visible) {
    const Fangtx_badgeClass = ['完结', '漫剧', '出版'].indexOf(Fangtx_item.Fangtx_status_badge) >= 0 ? ' Fangtx_green' : '';
    /* 漫剧合集类项目 book_id 借用了书籍 id，不套书籍封面；仅阅读/出版用真实封面 */
    const Fangtx_coverBookId = Fangtx_item.Fangtx_type === '漫剧' ? 0 : Fangtx_item.Fangtx_book_id;
    Fangtx_html += '<a class="Fangtx_shelfItem" href="detail.html?id=' + (Fangtx_item.Fangtx_book_id || 1) + '" title="' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '">'
      + '<div class="Fangtx_cover Fangtx_shelfCover' + Fangtx_coverClass(Fangtx_coverBookId) + '" style="' + Fangtx_coverStyle(Fangtx_coverBookId, Fangtx_item.Fangtx_cover_color) + '">'
      + '<span class="Fangtx_coverBadge' + Fangtx_badgeClass + '">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_status_badge) + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_cover_text) + '</span></div>'
      + '<span class="Fangtx_shelfDots">⋮</span>'
      + '<div class="Fangtx_shelfTitle">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '</div>'
      + '<div class="Fangtx_shelfProgress">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_progress) + '</div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
  const Fangtx_expandBtn = document.getElementById('Fangtx_expandBtn');
  if (Fangtx_expandBtn) {
    Fangtx_expandBtn.style.display = Fangtx_items.length > 6 ? 'block' : 'none';
    Fangtx_expandBtn.textContent = Fangtx_showAllShelf ? '收起 ⌃' : '展开全部 ⌄';
  }
}

async function Fangtx_loadShelf(Fangtx_type) {
  const Fangtx_url = '/api/shelf' + (Fangtx_type && Fangtx_type !== '全部' ? '?type=' + encodeURIComponent(Fangtx_type) : '');
  /* 先尝试接口（服务可用时同步后端）；展示始终以同一份可持久化本地书架为准，
     这样详情页的加入/移出会真实反映到这里，全部移出后也不会被旧数据回填 */
  await Fangtx_fetchData(Fangtx_url);
  let Fangtx_items = Fangtx_readLocalShelf().slice();
  /* 关键：无论接口是否按 type 过滤，前端都再过滤一次，保证阅读/漫剧/出版各放各的 */
  if (Fangtx_type && Fangtx_type !== '全部') {
    Fangtx_items = Fangtx_items.filter(function (Fangtx_item) {
      return String(Fangtx_item.Fangtx_type || '') === Fangtx_type;
    });
  }
  Fangtx_allShelfItems = Fangtx_items;
  Fangtx_renderShelf(Fangtx_items);
}

function Fangtx_renderRecommendations(Fangtx_dramas) {
  const Fangtx_grid = document.getElementById('Fangtx_recoGrid');
  if (!Fangtx_grid) return;
  let Fangtx_html = '';
  for (const Fangtx_drama of Fangtx_dramas.slice(0, 2)) {
    Fangtx_html += '<article class="Fangtx_recoCard">'
      + '<div class="Fangtx_cover" style="--Fangtx_coverColor:' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_color) + '">'
      + '<span class="Fangtx_recoBadge">爆款</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_recoTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></article>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
}

async function Fangtx_initBookshelf() {
  Fangtx_renderNav('bookshelf');

  const Fangtx_searchBtn = document.getElementById('Fangtx_searchBtn');
  const Fangtx_moreBtn = document.getElementById('Fangtx_moreBtn');
  if (Fangtx_searchBtn) {
    Fangtx_searchBtn.innerHTML = Fangtx_icons.search;
    Fangtx_searchBtn.addEventListener('click', function () { console.log('[Fangtx_bookshelf] 打开搜索'); });
  }
  if (Fangtx_moreBtn) {
    Fangtx_moreBtn.innerHTML = Fangtx_icons.more;
    Fangtx_moreBtn.addEventListener('click', function () { console.log('[Fangtx_bookshelf] 打开更多菜单'); });
  }

  await Fangtx_loadShelf('全部');

  Fangtx_setupTabs('Fangtx_filterRow', async function (Fangtx_value) {
    Fangtx_showAllShelf = false;
    await Fangtx_loadShelf(Fangtx_value);
  });

  const Fangtx_expandBtn = document.getElementById('Fangtx_expandBtn');
  if (Fangtx_expandBtn) {
    Fangtx_expandBtn.addEventListener('click', function () {
      Fangtx_showAllShelf = !Fangtx_showAllShelf;
      console.log('[Fangtx_bookshelf] 展开全部：' + Fangtx_showAllShelf);
      Fangtx_renderShelf(Fangtx_allShelfItems);
    });
  }

  const Fangtx_data = await Fangtx_fetchData('/api/shortplays');
  Fangtx_renderRecommendations(Fangtx_data && Fangtx_data.shortplays ? Fangtx_data.shortplays : [
    { Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_title: '我说不出口的，都是假话' },
    { Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本', Fangtx_title: '规则怪谈：这七本神作不服来辩' }
  ]);
}

Fangtx_initBookshelf();
