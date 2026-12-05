/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_fallbackBooks = [
  { Fangtx_id: 1, Fangtx_title: '十日终焉', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#8e1b1b', Fangtx_cover_text: '十日终焉', Fangtx_heat: 9852000, Fangtx_author: '杀虫队队员' },
  { Fangtx_id: 2, Fangtx_title: '我不是戏神', Fangtx_category: '都市异能', Fangtx_cover_color: '#b7332e', Fangtx_cover_text: '我不是戏神', Fangtx_heat: 8720000, Fangtx_author: '三九音域' },
  { Fangtx_id: 3, Fangtx_title: '我以香火弑神', Fangtx_category: '东方玄幻', Fangtx_cover_color: '#a8791f', Fangtx_cover_text: '香火弑神', Fangtx_heat: 7610000, Fangtx_author: '青云漫步' },
  { Fangtx_id: 4, Fangtx_title: '罪名不朽', Fangtx_category: '悬疑推理', Fangtx_cover_color: '#1f4f6d', Fangtx_cover_text: '罪名不朽', Fangtx_heat: 6980000, Fangtx_author: '我爱吃猫片哇' },
  { Fangtx_id: 5, Fangtx_title: '灵异复苏：永夜降临', Fangtx_category: '灵异奇谈', Fangtx_cover_color: '#24425c', Fangtx_cover_text: '灵异复苏', Fangtx_heat: 6320000, Fangtx_author: '夜色深处' },
  { Fangtx_id: 6, Fangtx_title: '惊悚游戏：开局加入游戏管理群', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#7a1f1f', Fangtx_cover_text: '惊悚游戏', Fangtx_heat: 8768000, Fangtx_author: '惊悚达人' },
  { Fangtx_id: 7, Fangtx_title: '死去的新娘', Fangtx_category: '悬疑情感', Fangtx_cover_color: '#3b2b5c', Fangtx_cover_text: '死去的新娘', Fangtx_heat: 8522000, Fangtx_author: '细糠' },
  { Fangtx_id: 8, Fangtx_title: '说了没修为，可他们老说我无敌', Fangtx_category: '东方玄幻·修仙', Fangtx_cover_color: '#b52b25', Fangtx_cover_text: '说了没修为，可他们老说我无敌', Fangtx_heat: 6800000, Fangtx_author: '银色誓言' },
  { Fangtx_id: 9, Fangtx_title: '荒原狼', Fangtx_category: '经典文学·出版', Fangtx_cover_color: '#4b3c6b', Fangtx_cover_text: '荒原狼', Fangtx_heat: 7900000, Fangtx_author: '赫尔曼·黑塞' },
  { Fangtx_id: 10, Fangtx_title: '克林索尔的最后夏天', Fangtx_category: '经典文学', Fangtx_cover_color: '#6b4a2f', Fangtx_cover_text: '最后夏天', Fangtx_heat: 7800000, Fangtx_author: '赫尔曼·黑塞' },
  { Fangtx_id: 11, Fangtx_title: '无限：在暗黑童话里艰难求生', Fangtx_category: '无限流', Fangtx_cover_color: '#2f4a3b', Fangtx_cover_text: '暗黑童话', Fangtx_heat: 7700000, Fangtx_author: '番茄作家' },
  { Fangtx_id: 12, Fangtx_title: '慈航市', Fangtx_category: '都市异能', Fangtx_cover_color: '#2a4d6b', Fangtx_cover_text: '慈航市', Fangtx_heat: 7600000, Fangtx_author: '网络作家' },
  { Fangtx_id: 13, Fangtx_title: '异兽迷城', Fangtx_category: '都市异能', Fangtx_cover_color: '#5c3a2f', Fangtx_cover_text: '异兽迷城', Fangtx_heat: 7500000, Fangtx_author: '彭湃' },
  { Fangtx_id: 14, Fangtx_title: '窄门', Fangtx_category: '经典文学', Fangtx_cover_color: '#3b4a6b', Fangtx_cover_text: '窄门', Fangtx_heat: 7400000, Fangtx_author: '安德烈·纪德' },
  { Fangtx_id: 15, Fangtx_title: '天蓝色的彼岸', Fangtx_category: '经典文学', Fangtx_cover_color: '#4a6b7a', Fangtx_cover_text: '天蓝色的彼岸', Fangtx_heat: 7300000, Fangtx_author: '艾力克斯·希尔' },
  { Fangtx_id: 16, Fangtx_title: '人间囚笼', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#4a2b2b', Fangtx_cover_text: '人间囚笼', Fangtx_heat: 7200000, Fangtx_author: '悬疑作者' },
  { Fangtx_id: 17, Fangtx_title: '百年孤独', Fangtx_category: '经典文学', Fangtx_cover_color: '#6b5a2f', Fangtx_cover_text: '百年孤独', Fangtx_heat: 7100000, Fangtx_author: '加西亚·马尔克斯' },
  { Fangtx_id: 18, Fangtx_title: '请活到天明时分', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#3a3f5c', Fangtx_cover_text: '活到天明', Fangtx_heat: 7000000, Fangtx_author: '夜读作者' },
  { Fangtx_id: 19, Fangtx_title: '如果森林有童话', Fangtx_category: '出版', Fangtx_cover_color: '#3f5c46', Fangtx_cover_text: '森林童话', Fangtx_heat: 6900000, Fangtx_author: '童话作者' },
  { Fangtx_id: 20, Fangtx_title: '全球躲猫猫，到底谁才是诡异啊', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#4a3a5c', Fangtx_cover_text: '躲猫猫', Fangtx_heat: 6800000, Fangtx_author: '油炸雪梨' },
  { Fangtx_id: 21, Fangtx_title: '皮嫁骨！三世镜！天拜我！烂肉佛', Fangtx_category: '东方玄幻', Fangtx_cover_color: '#5c2f3b', Fangtx_cover_text: '皮嫁骨', Fangtx_heat: 6700000, Fangtx_author: '玄幻作者' },
  { Fangtx_id: 24, Fangtx_title: '玩家无响应', Fangtx_category: '无限流', Fangtx_cover_color: '#b52b25', Fangtx_cover_text: '玩家无响应', Fangtx_heat: 1750000, Fangtx_author: '少吃亿点' }
];

/* 漫剧卡片兜底直接用与真实 MySQL 对齐的短剧目录，不再写死缺 id/封面的假数据 */

function Fangtx_renderRank(Fangtx_books) {
  const Fangtx_grid = document.getElementById('Fangtx_rankGrid');
  if (!Fangtx_grid) return;
  let Fangtx_html = '';
  for (let Fangtx_i = 0; Fangtx_i < Fangtx_books.length; Fangtx_i++) {
    const Fangtx_book = Fangtx_books[Fangtx_i];
    Fangtx_html += '<a class="Fangtx_rankItem" href="detail.html?id=' + (Fangtx_book.Fangtx_id || Fangtx_book.id || 1) + '" title="' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '">'
      + '<span class="Fangtx_rankNum">' + (Fangtx_i + 1) + '</span>'
      + '<div class="Fangtx_cover Fangtx_rankCover' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_color, Fangtx_book.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_text || Fangtx_book.Fangtx_title) + '</span></div>'
      + '<div class="Fangtx_rankInfo">'
      + '<div class="Fangtx_rankBookTitle">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</div>'
      + '<div class="Fangtx_rankMeta">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_category || Fangtx_book.Fangtx_author || '') + ' · ' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + '</div>'
      + '</div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
  /* 切换频道或搜索后回到第一页，避免停留在上一次滑动位置 */
  Fangtx_grid.scrollLeft = 0;
}

function Fangtx_renderPromos(Fangtx_targetId, Fangtx_items) {
  const Fangtx_grid = document.getElementById(Fangtx_targetId);
  if (!Fangtx_grid) return;
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_items) {
    const Fangtx_badgeClass = Fangtx_item.Fangtx_tag === '漫剧' || Fangtx_item.Fangtx_tag === '上新' ? ' Fangtx_green' : '';
    Fangtx_html += '<a class="Fangtx_promoCard" href="shortdetail.html?id=' + Number(Fangtx_item.Fangtx_id) + '" title="' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '">'
      + '<div class="Fangtx_cover Fangtx_promoCover' + Fangtx_shortCoverClass(Fangtx_item.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_item.Fangtx_cover_color, Fangtx_item.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverBadge' + Fangtx_badgeClass + '">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_tag) + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_cover_text) + '</span>'
      + '<span class="Fangtx_promoPlay"></span></div>'
      + '<div class="Fangtx_promoBody"><div class="Fangtx_promoTitle">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '</div>'
      + '<div class="Fangtx_promoMeta">' + Fangtx_formatCount(Fangtx_item.Fangtx_heat) + '热度</div></div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html;
}

async function Fangtx_loadRank(Fangtx_category) {
  const Fangtx_data = await Fangtx_fetchData('/api/books');
  let Fangtx_list = Fangtx_data && Fangtx_data.books ? Fangtx_data.books : Fangtx_fallbackBooks;
  if (Fangtx_category && Fangtx_category !== '推荐') {
    const Fangtx_matched = Fangtx_list.filter(function (Fangtx_book) { return Fangtx_book.Fangtx_category === Fangtx_category; });
    const Fangtx_others = Fangtx_list.filter(function (Fangtx_book) { return Fangtx_book.Fangtx_category !== Fangtx_category; });
    Fangtx_list = Fangtx_matched.concat(Fangtx_others);
  }
  /* 推荐榜展示全部书籍，新加入的推荐书均可点击进详情 */
  Fangtx_renderRank(Fangtx_list);
}

async function Fangtx_initBookstore() {
  Fangtx_renderNav('bookstore');
  await Fangtx_loadRank('推荐');

  const Fangtx_promoData = await Fangtx_fetchData('/api/shortplays');
  const Fangtx_promoSource = Fangtx_promoData && Fangtx_promoData.shortplays && Fangtx_promoData.shortplays.length
    ? Fangtx_promoData.shortplays : Fangtx_catalogShortplays();
  Fangtx_renderPromos('Fangtx_promoGrid', Fangtx_promoSource.slice(1, 5));
  Fangtx_renderPromos('Fangtx_likeGrid', Fangtx_promoSource.slice().reverse().slice(0, 4));

  Fangtx_setupTabs('Fangtx_tabs', async function (Fangtx_value) {
    await Fangtx_loadRank(Fangtx_value);
  });

  const Fangtx_search = document.getElementById('Fangtx_searchInput');
  if (Fangtx_search) {
    Fangtx_search.addEventListener('keydown', async function (Fangtx_event) {
      if (Fangtx_event.key !== 'Enter') return;
      const Fangtx_keyword = Fangtx_search.value.trim();
      console.log('[Fangtx_bookstore] 搜索关键词：' + Fangtx_keyword);
      const Fangtx_data = await Fangtx_fetchData('/api/books');
      let Fangtx_list = Fangtx_data && Fangtx_data.books ? Fangtx_data.books : Fangtx_fallbackBooks;
      if (Fangtx_keyword) {
        Fangtx_list = Fangtx_list.filter(function (Fangtx_book) {
          return (Fangtx_book.Fangtx_title || '').indexOf(Fangtx_keyword) >= 0
            || (Fangtx_book.Fangtx_author || '').indexOf(Fangtx_keyword) >= 0;
        });
      }
      /* 推荐榜展示全部书籍，新加入的推荐书均可点击进详情 */
  Fangtx_renderRank(Fangtx_list);
    });
  }

  const Fangtx_categoryBtn = document.getElementById('Fangtx_categoryBtn');
  if (Fangtx_categoryBtn) {
    Fangtx_categoryBtn.addEventListener('click', function () {
      console.log('[Fangtx_bookstore] 打开分类面板');
      const Fangtx_firstTab = document.querySelector('#Fangtx_tabs .Fangtx_topTab');
      if (Fangtx_firstTab) Fangtx_firstTab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    });
  }
}

Fangtx_initBookstore();
