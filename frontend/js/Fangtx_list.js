/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

let Fangtx_category = '全部';
let Fangtx_page = 1;
const Fangtx_size = 6;

function Fangtx_renderList(Fangtx_result) {
  const Fangtx_body = document.getElementById('Fangtx_listBody');
  const Fangtx_count = document.getElementById('Fangtx_listCount');
  if (!Fangtx_body) return;
  Fangtx_count.textContent = '共 ' + Fangtx_result.total + ' 本 · 第 ' + Fangtx_result.page + ' 页';
  if (!Fangtx_result.list.length) {
    Fangtx_body.innerHTML = '<div class="Fangtx_empty">该分类暂无书籍，换个分类试试</div>';
    return;
  }
  let Fangtx_html = '';
  for (const Fangtx_book of Fangtx_result.list) {
    Fangtx_html += '<a class="Fangtx_listCard Fangtx_animateIn" href="detail.html?id=' + Fangtx_book.Fangtx_id + '">'
      + '<div class="Fangtx_cover Fangtx_listThumb" style="--Fangtx_coverColor:' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_color) + '">'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_listInfo">'
      + '<h3>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</h3>'
      + '<p>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_description) + '</p>'
      + '<div class="Fangtx_listMeta"><span class="Fangtx_pill">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_category) + '</span>'
      + '<span>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_author) + '</span>'
      + '<span>' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + '热度</span>'
      + '<span>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_status) + '</span></div>'
      + '</div></a>';
  }
  Fangtx_body.innerHTML = Fangtx_html;
  Fangtx_renderPagination('Fangtx_pagination', Fangtx_result, function (Fangtx_nextPage) {
    Fangtx_page = Fangtx_nextPage;
    Fangtx_load();
  });
}

async function Fangtx_load() {
  const Fangtx_query = '?page=' + Fangtx_page + '&size=' + Fangtx_size + '&category=' + encodeURIComponent(Fangtx_category);
  const Fangtx_result = await Fangtx_fetchData('/api/books/list' + Fangtx_query);
  if (Fangtx_result) Fangtx_renderList(Fangtx_result);
}

async function Fangtx_initList() {
  Fangtx_renderNav('bookstore');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });
  document.getElementById('Fangtx_listTitle').textContent = Fangtx_category === '全部' ? '热门推荐' : Fangtx_category;

  /* 效果：tab 分类切换，重新请求列表接口 */
  Fangtx_setupTabs('Fangtx_tabs', async function (Fangtx_value) {
    Fangtx_category = Fangtx_value;
    Fangtx_page = 1;
    document.getElementById('Fangtx_listTitle').textContent = Fangtx_value === '全部' ? '热门推荐' : Fangtx_value;
    console.log('[Fangtx_list] 切换分类：' + Fangtx_value);
    await Fangtx_load();
  });

  await Fangtx_load();
}

Fangtx_initList();
