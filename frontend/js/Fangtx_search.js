/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

let Fangtx_searchType = 'books';
let Fangtx_keyword = '';
let Fangtx_page = 1;
let Fangtx_searchTimer = null;

function Fangtx_getHistory() {
  try { return JSON.parse(localStorage.getItem('Fangtx_searchHistory') || '[]'); } catch (Fangtx_error) { return []; }
}

function Fangtx_saveHistory(Fangtx_word) {
  if (!Fangtx_word) return;
  const Fangtx_history = Fangtx_getHistory().filter(function (Fangtx_item) { return Fangtx_item !== Fangtx_word; });
  Fangtx_history.unshift(Fangtx_word);
  try { localStorage.setItem('Fangtx_searchHistory', JSON.stringify(Fangtx_history.slice(0, 8))); } catch (Fangtx_error) { console.error(Fangtx_error); }
}

function Fangtx_renderHistory() {
  const Fangtx_box = document.getElementById('Fangtx_historyBox');
  const Fangtx_history = Fangtx_getHistory();
  if (!Fangtx_history.length || Fangtx_keyword) { Fangtx_box.innerHTML = ''; return; }
  let Fangtx_html = '<div class="Fangtx_sectionTitle"><h3>搜索历史</h3><button class="Fangtx_textBtn" id="Fangtx_clearHistory" type="button">清空</button></div><div class="Fangtx_aiTags">';
  for (const Fangtx_word of Fangtx_history) {
    Fangtx_html += '<button class="Fangtx_aiTag" data-word="' + Fangtx_escapeHtml(Fangtx_word) + '" type="button">' + Fangtx_escapeHtml(Fangtx_word) + '</button>';
  }
  Fangtx_html += '</div>';
  Fangtx_box.innerHTML = Fangtx_html;
  Fangtx_box.querySelectorAll('.Fangtx_aiTag').forEach(function (Fangtx_tag) {
    Fangtx_tag.addEventListener('click', function () {
      document.getElementById('Fangtx_searchInput').value = Fangtx_tag.dataset.word;
      Fangtx_keyword = Fangtx_tag.dataset.word;
      Fangtx_page = 1;
      Fangtx_search();
    });
  });
  const Fangtx_clear = document.getElementById('Fangtx_clearHistory');
  if (Fangtx_clear) Fangtx_clear.addEventListener('click', function () {
    try { localStorage.removeItem('Fangtx_searchHistory'); } catch (Fangtx_error) { console.error(Fangtx_error); }
    Fangtx_renderHistory();
  });
}

function Fangtx_renderResults(Fangtx_result) {
  const Fangtx_body = document.getElementById('Fangtx_listBody');
  document.getElementById('Fangtx_listCount').textContent = '找到 ' + Fangtx_result.total + ' 条结果';
  if (!Fangtx_result.list.length) {
    Fangtx_body.innerHTML = '<div class="Fangtx_empty">没有找到「' + Fangtx_escapeHtml(Fangtx_keyword) + '」相关内容，换个关键词试试</div>';
    return;
  }
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_result.list) {
    const Fangtx_isBook = Fangtx_searchType === 'books';
    const Fangtx_href = Fangtx_isBook ? 'detail.html?id=' + Fangtx_item.Fangtx_id : 'shortplay.html?id=' + Fangtx_item.Fangtx_id;
    const Fangtx_meta = Fangtx_isBook ? Fangtx_item.Fangtx_author : Fangtx_item.Fangtx_tag;
    const Fangtx_desc = Fangtx_item.Fangtx_description;
    Fangtx_html += '<a class="Fangtx_listCard Fangtx_animateIn" href="' + Fangtx_href + '">'
      + '<div class="Fangtx_cover Fangtx_listThumb' + (Fangtx_isBook ? Fangtx_coverClass(Fangtx_item.Fangtx_id, Fangtx_item.Fangtx_cover_image) : Fangtx_shortCoverClass(Fangtx_item.Fangtx_cover_image)) + '" style="' + (Fangtx_isBook ? Fangtx_coverStyle(Fangtx_item.Fangtx_id, Fangtx_item.Fangtx_cover_color, Fangtx_item.Fangtx_cover_image) : Fangtx_shortCoverStyle(Fangtx_item.Fangtx_cover_color, Fangtx_item.Fangtx_cover_image)) + '">'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_listInfo"><h3>' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '</h3>'
      + '<p>' + Fangtx_escapeHtml(Fangtx_desc) + '</p>'
      + '<div class="Fangtx_listMeta"><span class="Fangtx_pill">' + Fangtx_escapeHtml(Fangtx_meta) + '</span>'
      + '<span>' + Fangtx_formatCount(Fangtx_item.Fangtx_heat) + '热度</span></div></div></a>';
  }
  Fangtx_body.innerHTML = Fangtx_html;
  Fangtx_renderPagination('Fangtx_pagination', Fangtx_result, function (Fangtx_nextPage) {
    Fangtx_page = Fangtx_nextPage;
    Fangtx_search();
  });
}

async function Fangtx_search() {
  if (!Fangtx_keyword) {
    document.getElementById('Fangtx_listBody').innerHTML = '<div class="Fangtx_empty">请输入关键词开始搜索</div>';
    return;
  }
  Fangtx_saveHistory(Fangtx_keyword);
  Fangtx_renderHistory();
  const Fangtx_path = Fangtx_searchType === 'books' ? '/api/books/search' : '/api/shortplays/search';
  const Fangtx_result = await Fangtx_fetchData(Fangtx_path + '?kw=' + encodeURIComponent(Fangtx_keyword) + '&page=' + Fangtx_page + '&size=6');
  if (Fangtx_result) Fangtx_renderResults(Fangtx_result);
}

async function Fangtx_initSearch() {
  Fangtx_renderNav('bookstore');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });
  const Fangtx_input = document.getElementById('Fangtx_searchInput');
  const Fangtx_urlKeyword = new URLSearchParams(location.search).get('kw');
  if (Fangtx_urlKeyword) { Fangtx_input.value = Fangtx_urlKeyword; Fangtx_keyword = Fangtx_urlKeyword; }

  Fangtx_renderHistory();
  Fangtx_setupTabs('Fangtx_tabs', async function (Fangtx_value) {
    Fangtx_searchType = Fangtx_value;
    Fangtx_page = 1;
    console.log('[Fangtx_search] 搜索范围：' + Fangtx_value);
    await Fangtx_search();
  });

  document.getElementById('Fangtx_searchBtn').addEventListener('click', function () {
    Fangtx_keyword = Fangtx_input.value.trim();
    Fangtx_page = 1;
    Fangtx_search();
  });

  /* 效果：输入防抖搜索（300ms） */
  Fangtx_input.addEventListener('input', function () {
    clearTimeout(Fangtx_searchTimer);
    Fangtx_searchTimer = setTimeout(function () {
      Fangtx_keyword = Fangtx_input.value.trim();
      Fangtx_page = 1;
      if (Fangtx_keyword) Fangtx_search();
    }, 300);
  });
  Fangtx_input.addEventListener('keydown', function (Fangtx_event) {
    if (Fangtx_event.key === 'Enter') {
      Fangtx_keyword = Fangtx_input.value.trim();
      Fangtx_page = 1;
      Fangtx_search();
    }
  });

  if (Fangtx_keyword) Fangtx_search();
}

Fangtx_initSearch();
