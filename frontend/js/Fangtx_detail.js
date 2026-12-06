/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/** 详情页核心：从 URL 读取 id（location.search / URLSearchParams），按 id 调用详情接口 */
const Fangtx_params = new URLSearchParams(location.search);
const Fangtx_bookId = Fangtx_params.get('id') || '1';
let Fangtx_currentBook = null;
let Fangtx_dbShelfRows = [];

/** 是否已在真实数据库书架中：按书名/id 匹配数据库行 */
function Fangtx_bookInDbShelf(Fangtx_book) {
  return Fangtx_matchShelfRows(Fangtx_dbShelfRows, Fangtx_book).length > 0;
}

function Fangtx_renderDetail(Fangtx_book) {
  Fangtx_currentBook = Fangtx_book;
  const Fangtx_inShelf = Fangtx_bookInDbShelf(Fangtx_book);
  const Fangtx_container = document.getElementById('Fangtx_detailBody');
  const Fangtx_tags = String(Fangtx_book.Fangtx_tags || '').split('|').filter(Boolean);
  let Fangtx_tagHtml = '';
  for (const Fangtx_tag of Fangtx_tags) Fangtx_tagHtml += '<span class="Fangtx_pill">' + Fangtx_escapeHtml(Fangtx_tag) + '</span>';

  Fangtx_container.innerHTML = '<div class="Fangtx_detailHero">'
    + '<div class="Fangtx_cover Fangtx_detailCover' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_color, Fangtx_book.Fangtx_cover_image) + '">'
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
    + '<button class="Fangtx_ghostBtn' + (Fangtx_inShelf ? ' Fangtx_inShelf' : '') + '" id="Fangtx_shelfBtn" type="button">'
    + (Fangtx_inShelf ? '✓ 已加入书架' : '+ 加入书架') + '</button>'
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
  /* 问 AI 这本书：把当前书的 title/category/description 通过 URL 传给聊天页，
     聊天页再作为 book 上下文交给 /api/ai/chat，system prompt 限定只基于本书回答 */
  const Fangtx_askAiBtn = document.getElementById('Fangtx_askAiBtn');
  if (Fangtx_askAiBtn) {
    Fangtx_askAiBtn.addEventListener('click', function () {
      const Fangtx_aiParams = new URLSearchParams();
      Fangtx_aiParams.set('id', String(Fangtx_book.Fangtx_id || ''));
      Fangtx_aiParams.set('title', String(Fangtx_book.Fangtx_title || ''));
      Fangtx_aiParams.set('category', String(Fangtx_book.Fangtx_category || ''));
      Fangtx_aiParams.set('description', String(Fangtx_book.Fangtx_description || ''));
      location.href = 'aichat.html?' + Fangtx_aiParams.toString();
    });
  }
  /* 加入/移出书架：以真实数据库为准，按书名/id 找到数据库行再操作，避免删错或重复 */
  const Fangtx_shelfBtn = document.getElementById('Fangtx_shelfBtn');
  Fangtx_shelfBtn.addEventListener('click', async function () {
    Fangtx_shelfBtn.disabled = true;
    const Fangtx_existing = Fangtx_matchShelfRows(Fangtx_dbShelfRows, Fangtx_book);
    let Fangtx_after = Fangtx_existing.length > 0;
    if (Fangtx_after) {
      /* 删除真实数据库里该书的全部重复行，用每个数据库行自己的 id */
      for (const Fangtx_row of Fangtx_existing) {
        try {
          await Fangtx_fetchData('/api/shelf/' + Fangtx_row.Fangtx_id, { method: 'DELETE' });
        } catch (Fangtx_error) {
          console.warn('[Fangtx_detail] 后端移出失败：', Fangtx_error);
        }
      }
      Fangtx_dbShelfRows = Fangtx_dbShelfRows.filter(function (Fangtx_row) {
        return Fangtx_existing.indexOf(Fangtx_row) < 0;
      });
      Fangtx_after = false;
      Fangtx_showToast('已移出书架');
    } else {
      const Fangtx_payload = {
        Fangtx_id: Fangtx_book.Fangtx_id,
        Fangtx_title: Fangtx_book.Fangtx_title,
        Fangtx_cover_color: Fangtx_book.Fangtx_cover_color,
        Fangtx_cover_text: Fangtx_book.Fangtx_cover_text,
        Fangtx_cover_image: Fangtx_book.Fangtx_cover_image,
        Fangtx_chapter_count: Fangtx_book.Fangtx_chapter_count,
        Fangtx_status: Fangtx_book.Fangtx_status,
        bookId: Fangtx_book.Fangtx_id,
        title: Fangtx_book.Fangtx_title,
        type: Fangtx_shelfTypeForBook(Fangtx_book),
        progress: '1章/' + Fangtx_book.Fangtx_chapter_count + '章',
        badge: Fangtx_book.Fangtx_status,
        color: Fangtx_book.Fangtx_cover_color,
        coverText: Fangtx_book.Fangtx_cover_text,
        coverImage: Fangtx_book.Fangtx_cover_image
      };
      try {
        const Fangtx_added = await Fangtx_fetchData('/api/shelf', { method: 'POST', body: Fangtx_payload });
        if (Fangtx_added && Fangtx_added.item) Fangtx_dbShelfRows.push(Fangtx_added.item);
        Fangtx_after = true;
      } catch (Fangtx_error) {
        console.warn('[Fangtx_detail] 后端加入失败：', Fangtx_error);
      }
      Fangtx_showToast(Fangtx_after ? '已加入书架' : '加入失败，请重试');
    }
    Fangtx_shelfBtn.textContent = Fangtx_after ? '✓ 已加入书架' : '+ 加入书架';
    Fangtx_shelfBtn.classList.toggle('Fangtx_inShelf', Fangtx_after);
    Fangtx_shelfBtn.disabled = false;
  });
}

function Fangtx_renderRelated(Fangtx_list) {
  const Fangtx_grid = document.getElementById('Fangtx_relatedGrid');
  let Fangtx_html = '';
  for (const Fangtx_book of Fangtx_list) {
    Fangtx_html += '<a class="Fangtx_promoCard" href="detail.html?id=' + Fangtx_book.Fangtx_id + '">'
      + '<div class="Fangtx_cover Fangtx_promoCover' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_color, Fangtx_book.Fangtx_cover_image) + '">'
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
  let Fangtx_book = Fangtx_data && Fangtx_data.book ? Fangtx_data.book : null;
  let Fangtx_source = '接口';
  if (!Fangtx_book) {
    /* 服务未启动：从真实种子数据按 id 查书，保证页面不再空白 */
    Fangtx_book = Fangtx_findSeedBook(Fangtx_bookId);
    Fangtx_source = '本地真实数据';
  }
  if (!Fangtx_book) {
    document.getElementById('Fangtx_detailBody').innerHTML = '<div class="Fangtx_empty">未找到该书籍，请返回书单重新选择</div>';
    return;
  }
  /* 书架状态直接读真实数据库，确保详情按钮与书架/仪表盘一致 */
  Fangtx_dbShelfRows = await Fangtx_fetchDbShelfRows() || [];
  Fangtx_renderDetail(Fangtx_book);
  console.log('[Fangtx_detail] URL 传参 id=' + Fangtx_bookId + '，详情加载成功（来源：' + Fangtx_source + '）');

  let Fangtx_related = await Fangtx_fetchData('/api/books/list?page=1&size=5&category=' + encodeURIComponent(Fangtx_book.Fangtx_category));
  let Fangtx_relatedList = Fangtx_related && Fangtx_related.list ? Fangtx_related.list : null;
  if (!Fangtx_relatedList) Fangtx_relatedList = Fangtx_seedBooksByCategory(Fangtx_book.Fangtx_category, Fangtx_book.Fangtx_id);
  Fangtx_renderRelated(Fangtx_relatedList.filter(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_id) !== String(Fangtx_book.Fangtx_id);
  }).slice(0, 4));
}

Fangtx_initDetail();
