/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

function Fangtx_renderAiResult(Fangtx_data) {
  const Fangtx_box = document.getElementById('Fangtx_aiResult');
  const Fangtx_sourceText = Fangtx_data.source === 'llm' ? '大模型理解' : '本地意图识别';
  let Fangtx_html = '<div class="Fangtx_aiReason"><b>识别来源：' + Fangtx_sourceText + ' · 意图：' + Fangtx_escapeHtml(Fangtx_data.intent) + '</b><br>'
    + Fangtx_escapeHtml(Fangtx_data.reason) + '</div>';
  for (const Fangtx_book of Fangtx_data.books) {
    Fangtx_html += '<a class="Fangtx_aiCard" href="detail.html?id=' + Fangtx_book.Fangtx_id + '">'
      + '<div class="Fangtx_cover' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_color, Fangtx_book.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_book.Fangtx_cover_text) + '</span></div>'
      + '<div><h4>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_title) + '</h4>'
      + '<p>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_author) + ' · ' + Fangtx_escapeHtml(Fangtx_book.Fangtx_category) + '</p>'
      + '<p>' + Fangtx_escapeHtml(Fangtx_book.Fangtx_description) + '</p>'
      + '<p style="color:#ff9f43">' + Fangtx_formatCount(Fangtx_book.Fangtx_heat) + '热度</p></div></a>';
  }
  Fangtx_box.innerHTML = Fangtx_html || '<div class="Fangtx_empty">暂时没有匹配的书籍</div>';
}

async function Fangtx_askAI(Fangtx_keyword) {
  const Fangtx_box = document.getElementById('Fangtx_aiResult');
  Fangtx_box.innerHTML = '<div class="Fangtx_empty">正在理解你的阅读偏好…</div>';
  const Fangtx_result = await Fangtx_fetchData('/api/ai/recommend', {
    method: 'POST',
    body: { keyword: Fangtx_keyword }
  });
  if (Fangtx_result) Fangtx_renderAiResult(Fangtx_result);
  else Fangtx_box.innerHTML = '<div class="Fangtx_empty">推荐服务暂时不可用，请稍后重试</div>';
}

function Fangtx_initAi() {
  Fangtx_renderNav('');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });
  const Fangtx_input = document.getElementById('Fangtx_keywordInput');
  document.getElementById('Fangtx_askBtn').addEventListener('click', function () {
    const Fangtx_keyword = Fangtx_input.value.trim();
    if (!Fangtx_keyword) { Fangtx_showToast('请先输入想看的题材'); return; }
    Fangtx_askAI(Fangtx_keyword);
  });
  Fangtx_input.addEventListener('keydown', function (Fangtx_event) {
    if (Fangtx_event.key === 'Enter') document.getElementById('Fangtx_askBtn').click();
  });
  document.getElementById('Fangtx_aiTags').addEventListener('click', function (Fangtx_event) {
    const Fangtx_tag = Fangtx_event.target.closest('.Fangtx_aiTag');
    if (!Fangtx_tag) return;
    Fangtx_input.value = Fangtx_tag.dataset.value;
    Fangtx_askAI(Fangtx_tag.dataset.value);
  });
  console.log('[Fangtx_ai] AI 推荐页面已就绪');
}

Fangtx_initAi();
