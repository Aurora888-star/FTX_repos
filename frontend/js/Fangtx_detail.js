/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/** 详情页核心：从 URL 读取 id（location.search / URLSearchParams），按 id 调用详情接口 */
const Fangtx_params = new URLSearchParams(location.search);
const Fangtx_bookId = Fangtx_params.get('id') || '1';
let Fangtx_currentBook = null;

function Fangtx_renderDetail(Fangtx_book) {
  Fangtx_currentBook = Fangtx_book;
  const Fangtx_container = document.getElementById('Fangtx_detailBody');
  const Fangtx_tags = String(Fangtx_book.Fangtx_tags || '').split('|').filter(Boolean);
  let Fangtx_tagHtml = '';
  for (const Fangtx_tag of Fangtx_tags) Fangtx_tagHtml += '<span class="Fangtx_pill">' + Fangtx_escapeHtml(Fangtx_tag) + '</span>';

  Fangtx_container.innerHTML = '<div class="Fangtx_detailHero">'
    + '<div class="Fangtx_cover Fangtx_detailCover" style="--Fangtx_coverColor:' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_color) + '">'
    + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_text) + '</span></div>'
    + '<div class="Fangtx_detailInfo">'
    + '<h2>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</h2>'
    + '<p>作者：' + Fangtx_escapeHtml(Fangtx_book.Fangtx_author) + '</p>'
    + '<p>分类：' + Fangtx_escapeHtml(Fangtx_book.Fangtx_category) + ' · ' + Fangtx_escapeHtml(Fangtx_book.Fangtx_status) + '</p>'
    + '<p>热度：' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + ' · ' + Fangtx_book.Fangtx_chapter_count + ' 章</p>'
    + '<div class="Fangtx_detailTags">' + Fangtx_tagHtml + '</div>'
    + '</div></div>'
    + '<div class="Fangtx_detailActions">'
    + '<button class="Fangtx_primaryBtn" id="Fangtx_readBtn" type="button">开始阅读</button>'
    + '<button class="Fangtx_ghostBtn" id="Fangtx_shelfBtn" type="button">+ 加入书架</button>'
    + '</div>'
    + '<section class="Fangtx_detailSection"><h3>内容简介</h3><p>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_description) + '</p></section>';

  /* 目录内容多于列表展示：按章节数生成前 6 章 */
  const Fangtx_chapterList = document.getElementById('Fangtx_chapterList');
  let Fangtx_chapterHtml = '';
  const Fangtx_total = Math.min(6, Number(Fangtx_book.Fangtx_chapter_count) || 6);
  for (let Fangtx_i = 1; Fangtx_i <= Fangtx_total; Fangtx_i++) {
    Fangtx_chapterHtml += '<div class="Fangtx_chapterItem"><span>第 ' + Fangtx_i + ' 章 故事的起点</span><span>免费</span></div>';
  }
  Fangtx_chapterList.innerHTML = Fangtx_chapterHtml;

  document.getElementById('Fangtx_readBtn').addEventListener('click', function () {
    Fangtx_showToast('已为你打开「' + Fangtx_book.Fangtx_title + '」第 1 章');
  });
  document.getElementById('Fangtx_shelfBtn').addEventListener('click', async function () {
    if (!Fangtx_isLogin()) {
      Fangtx_showToast('请先登录再加入书架');
      setTimeout(function () { location.href = 'login.html?returnUrl=' + encodeURIComponent(location.href); }, 800);
      return;
    }
    const Fangtx_data = await Fangtx_fetchData('/api/shelf', {
      method: 'POST',
      body: {
        bookId: Fangtx_book.Fangtx_id,
        title: Fangtx_book.Fangtx_title,
        type: '阅读',
        progress: '1章/' + Fangtx_book.Fangtx_chapter_count + '章',
        badge: Fangtx_book.Fangtx_status,
        color: Fangtx_book.Fangtx_cover_color,
        coverText: Fangtx_book.Fangtx_cover_text
      }
    });
    if (Fangtx_data) Fangtx_showToast('已加入书架');
  });
}

function Fangtx_renderRelated(Fangtx_list) {
  const Fangtx_grid = document.getElementById('Fangtx_relatedGrid');
  let Fangtx_html = '';
  for (const Fangtx_book of Fangtx_list) {
    Fangtx_html += '<a class="Fangtx_promoCard" href="detail.html?id=' + Fangtx_book.Fangtx_id + '">'
      + '<div class="Fangtx_cover Fangtx_promoCover" style="--Fangtx_coverColor:' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_color) + '">'
      + '<span class="Fangtx_coverBadge">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_status) + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_promoBody"><div class="Fangtx_promoTitle">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</div>'
      + '<div class="Fangtx_promoMeta">' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + '热度</div></div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html || '<div class="Fangtx_empty">暂无相关推荐</div>';
}

async function Fangtx_initDetail() {
  Fangtx_renderNav('bookstore');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });

  const Fangtx_data = await Fangtx_fetchData('/api/books/detail?id=' + encodeURIComponent(Fangtx_bookId));
  if (!Fangtx_data || !Fangtx_data.book) {
    document.getElementById('Fangtx_detailBody').innerHTML = '<div class="Fangtx_empty">未找到该书籍，请返回书单重新选择</div>';
    return;
  }
  Fangtx_renderDetail(Fangtx_data.book);
  console.log('[Fangtx_detail] URL 传参 id=' + Fangtx_bookId + '，详情接口加载成功');

  const Fangtx_related = await Fangtx_fetchData('/api/books/list?page=1&size=5&category=' + encodeURIComponent(Fangtx_data.book.Fangtx_category));
  if (Fangtx_related) {
    Fangtx_renderRelated(Fangtx_related.list.filter(function (Fangtx_item) {
      return String(Fangtx_item.Fangtx_id) !== String(Fangtx_book.Fangtx_id);
    }).slice(0, 4));
  }
}

Fangtx_initDetail();
