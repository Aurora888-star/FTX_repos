/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */

/** 漫剧详情：与书籍详情同构，数据严格按 URL id 从真实短剧表读取 */
const Fangtx_shortParams = new URLSearchParams(location.search);
const Fangtx_shortId = Fangtx_shortParams.get('id') || '1';
let Fangtx_currentDrama = null;
let Fangtx_dbShelfRows = [];

/** 是否已在真实数据库书架中：按漫剧身份（书名/id + 漫剧栏目）匹配数据库行 */
function Fangtx_dramaInDbShelf(Fangtx_drama) {
  return Fangtx_matchShelfRows(Fangtx_dbShelfRows, Fangtx_dramaShelfPayload(Fangtx_drama)).length > 0;
}

/** 真实短剧按 id 找（本地降级与接口同源） */
function Fangtx_findDramaById(Fangtx_id) {
  return Fangtx_catalogShortplays().find(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_id) === String(Fangtx_id);
  }) || null;
}

/** 加入漫集：字段同时兼容后端真实入库（小写）与本地镜像（带 Fangtx_ 前缀） */
function Fangtx_dramaShelfPayload(Fangtx_drama) {
  const Fangtx_progress = '更新至' + Fangtx_drama.Fangtx_episodes + '集';
  return {
    Fangtx_id: Fangtx_drama.Fangtx_id,
    Fangtx_title: Fangtx_drama.Fangtx_title,
    Fangtx_cover_color: Fangtx_drama.Fangtx_cover_color,
    Fangtx_cover_text: Fangtx_drama.Fangtx_cover_text,
    Fangtx_cover_image: Fangtx_drama.Fangtx_cover_image || '',
    Fangtx_episodes: Fangtx_drama.Fangtx_episodes,
    Fangtx_shortplay_id: Fangtx_drama.Fangtx_id,
    Fangtx_status_badge: '漫剧',
    Fangtx_progress: Fangtx_progress,
    type: '漫剧',
    badge: '漫剧',
    color: Fangtx_drama.Fangtx_cover_color,
    coverText: Fangtx_drama.Fangtx_cover_text,
    coverImage: Fangtx_drama.Fangtx_cover_image || '',
    shortId: Fangtx_drama.Fangtx_id,
    /* 后端 Fangtx_addShelfItem 实际读取的小写字段：缺一项就会写入空标题/0 id */
    bookId: Fangtx_drama.Fangtx_id,
    title: Fangtx_drama.Fangtx_title,
    progress: Fangtx_progress,
    shortplayId: Fangtx_drama.Fangtx_id
  };
}

function Fangtx_renderShortDetail(Fangtx_drama) {
  Fangtx_currentDrama = Fangtx_drama;
  const Fangtx_inShelf = Fangtx_dramaInDbShelf(Fangtx_drama);
  const Fangtx_container = document.getElementById('Fangtx_shortDetailBody');
  const Fangtx_tags = String(Fangtx_drama.Fangtx_tags || Fangtx_drama.Fangtx_tag || '漫剧')
    .split('|').map(function (Fangtx_item) { return Fangtx_item.trim(); }).filter(Boolean);
  let Fangtx_tagHtml = '';
  for (const Fangtx_tag of Fangtx_tags) {
    Fangtx_tagHtml += '<span class="Fangtx_pill">' + Fangtx_escapeHtml(Fangtx_tag) + '</span>';
  }

  Fangtx_container.innerHTML = '<div class="Fangtx_detailHero">'
    + '<div class="Fangtx_cover Fangtx_detailCover' + Fangtx_shortCoverClass(Fangtx_drama.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_drama.Fangtx_cover_color, Fangtx_drama.Fangtx_cover_image) + '">'
    + '<span class="Fangtx_coverBadge Fangtx_green">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_tag || '漫剧') + '</span>'
    + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
    + '<div class="Fangtx_detailInfo">'
    + '<h2>' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</h2>'
    + '<p>标签：' + Fangtx_escapeHtml(Fangtx_tags.join(' · ')) + '</p>'
    + '<p>集数：全 ' + Number(Fangtx_drama.Fangtx_episodes || 0) + ' 集</p>'
    + '<p>热度：' + Fangtx_formatCount(Fangtx_drama.Fangtx_heat) + ' · ' + Fangtx_formatCount(Fangtx_drama.Fangtx_viewers) + ' 人在看</p>'
    + '<div class="Fangtx_detailTags">' + Fangtx_tagHtml + '</div>'
    + '</div></div>'
    + '<div class="Fangtx_detailActions">'
    + '<button class="Fangtx_primaryBtn" id="Fangtx_playBtn" type="button">开始播放</button>'
    + '<button class="Fangtx_ghostBtn' + (Fangtx_inShelf ? ' Fangtx_inShelf' : '') + '" id="Fangtx_shelfBtn" type="button">'
    + (Fangtx_inShelf ? '✓ 已加入漫集' : '+ 加入漫集') + '</button>'
    + '</div>'
    + '<section class="Fangtx_detailSection"><h3>内容简介</h3><p>' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_description) + '</p></section>';

  /* 选集：按真实集数生成，点击给出播放反馈 */
  const Fangtx_episodeList = document.getElementById('Fangtx_episodeList');
  let Fangtx_episodeHtml = '';
  const Fangtx_total = Math.max(1, Math.min(6, Number(Fangtx_drama.Fangtx_episodes) || 6));
  for (let Fangtx_i = 1; Fangtx_i <= Fangtx_total; Fangtx_i++) {
    Fangtx_episodeHtml += '<button class="Fangtx_chapterItem Fangtx_episodeItem" type="button" data-episode="' + Fangtx_i + '">'
      + '<span>第 ' + Fangtx_i + ' 集</span><span>免费</span></button>';
  }
  Fangtx_episodeList.innerHTML = Fangtx_episodeHtml;
  Fangtx_episodeList.onclick = function (Fangtx_event) {
    const Fangtx_button = Fangtx_event.target.closest('[data-episode]');
    if (!Fangtx_button) return;
    Fangtx_showToast('正在播放「' + Fangtx_drama.Fangtx_title + '」第 ' + Fangtx_button.dataset.episode + ' 集');
  };

  document.getElementById('Fangtx_playBtn').addEventListener('click', function () {
    Fangtx_showToast('正在播放「' + Fangtx_drama.Fangtx_title + '」第 1 集');
  });

  /* 加入/移出漫集：写真实数据库，操作后重新读取数据库决定按钮状态 */
  const Fangtx_shelfBtn = document.getElementById('Fangtx_shelfBtn');
  Fangtx_shelfBtn.addEventListener('click', async function () {
    Fangtx_shelfBtn.disabled = true;
    const Fangtx_payload = Fangtx_dramaShelfPayload(Fangtx_drama);
    const Fangtx_existing = Fangtx_matchShelfRows(Fangtx_dbShelfRows, Fangtx_payload);
    try {
      if (Fangtx_existing.length) {
        /* 按剧名/短剧 id 删除数据库里的全部匹配行，不依赖本地缓存 id */
        await Fangtx_fetchData('/api/shelf/by-book', { method: 'DELETE', body: Fangtx_payload });
      } else {
        await Fangtx_fetchData('/api/shelf', { method: 'POST', body: Fangtx_payload });
      }
    } catch (Fangtx_error) {
      console.warn('[Fangtx_shortdetail] 数据库书架操作失败：', Fangtx_error);
    }
    /* 真值只认操作后的 /api/shelf，不靠本地乐观状态决定显示 */
    Fangtx_dbShelfRows = await Fangtx_fetchDbShelfRows() || Fangtx_dbShelfRows;
    const Fangtx_after = Fangtx_dramaInDbShelf(Fangtx_drama);
    Fangtx_shelfBtn.textContent = Fangtx_after ? '✓ 已加入漫集' : '+ 加入漫集';
    Fangtx_shelfBtn.classList.toggle('Fangtx_inShelf', Fangtx_after);
    Fangtx_shelfBtn.disabled = false;
    Fangtx_showToast(Fangtx_existing.length
      ? (Fangtx_after ? '移出失败，请重试' : '已移出漫集')
      : (Fangtx_after ? '已加入漫集' : '加入失败，请重试'));
  });
}

/** 相关推荐：优先同标签（漫剧公共标签除外），不足按热度补足，全部来自真实短剧表 */
function Fangtx_renderRelated(Fangtx_dramas) {
  const Fangtx_grid = document.getElementById('Fangtx_relatedGrid');
  if (!Fangtx_grid) return;
  const Fangtx_current = Fangtx_currentDrama;
  const Fangtx_shared = String(Fangtx_current.Fangtx_tags || Fangtx_current.Fangtx_tag || '')
    .split('|').map(function (Fangtx_item) { return Fangtx_item.trim(); })
    .filter(function (Fangtx_item) { return Fangtx_item && Fangtx_item !== '漫剧'; });
  const Fangtx_others = Fangtx_dramas.filter(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_id) !== String(Fangtx_current.Fangtx_id);
  });
  const Fangtx_matched = Fangtx_others.filter(function (Fangtx_item) {
    const Fangtx_tags = String(Fangtx_item.Fangtx_tags || Fangtx_item.Fangtx_tag || '');
    return Fangtx_shared.some(function (Fangtx_tag) { return Fangtx_tags.indexOf(Fangtx_tag) >= 0; });
  }).sort(function (Fangtx_a, Fangtx_b) { return (Number(Fangtx_b.Fangtx_heat) || 0) - (Number(Fangtx_a.Fangtx_heat) || 0); });
  const Fangtx_usedIds = Fangtx_matched.map(function (Fangtx_item) { return Number(Fangtx_item.Fangtx_id); });
  const Fangtx_filled = Fangtx_others.filter(function (Fangtx_item) { return Fangtx_usedIds.indexOf(Number(Fangtx_item.Fangtx_id)) < 0; })
    .sort(function (Fangtx_a, Fangtx_b) { return (Number(Fangtx_b.Fangtx_heat) || 0) - (Number(Fangtx_a.Fangtx_heat) || 0); });
  const Fangtx_list = Fangtx_matched.concat(Fangtx_filled).slice(0, 4);
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_list) {
    Fangtx_html += '<a class="Fangtx_promoCard" href="shortdetail.html?id=' + Number(Fangtx_item.Fangtx_id) + '">'
      + '<div class="Fangtx_cover Fangtx_promoCover' + Fangtx_shortCoverClass(Fangtx_item.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_item.Fangtx_cover_color, Fangtx_item.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverBadge">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_tag || '漫剧') + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_promoBody"><div class="Fangtx_promoTitle">' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '</div>'
      + '<div class="Fangtx_promoMeta">' + Fangtx_formatCount(Fangtx_item.Fangtx_heat) + '热度 · ' + Fangtx_item.Fangtx_episodes + '集</div></div></a>';
  }
  Fangtx_grid.innerHTML = Fangtx_html || '<div class="Fangtx_empty">暂无相关推荐</div>';
}

async function Fangtx_initShortDetail() {
  Fangtx_renderNav('shortplay');
  Fangtx_initBackTop();
  document.getElementById('Fangtx_backBtn').addEventListener('click', function () { history.back(); });

  const Fangtx_data = await Fangtx_fetchData('/api/shortplays/' + encodeURIComponent(Fangtx_shortId));
  let Fangtx_drama = Fangtx_data && Fangtx_data.shortplay ? Fangtx_data.shortplay : null;
  let Fangtx_source = '接口';
  if (!Fangtx_drama) {
    Fangtx_drama = Fangtx_findDramaById(Fangtx_shortId);
    Fangtx_source = '本地真实数据';
  }
  if (!Fangtx_drama) {
    document.getElementById('Fangtx_shortDetailBody').innerHTML = '<div class="Fangtx_empty">未找到该漫剧，请返回短剧列表重新选择</div>';
    document.getElementById('Fangtx_episodeList').innerHTML = '';
    return;
  }
  /* 漫集状态直接读真实数据库，确保详情按钮与书架/仪表盘一致 */
  Fangtx_dbShelfRows = await Fangtx_fetchDbShelfRows() || [];
  Fangtx_renderShortDetail(Fangtx_drama);
  console.log('[Fangtx_shortdetail] URL 传参 id=' + Fangtx_shortId + '，详情加载成功（来源：' + Fangtx_source + '）');

  const Fangtx_listData = await Fangtx_fetchData('/api/shortplays');
  const Fangtx_dramas = Fangtx_listData && Fangtx_listData.shortplays && Fangtx_listData.shortplays.length
    ? Fangtx_listData.shortplays : Fangtx_catalogShortplays();
  Fangtx_renderRelated(Fangtx_dramas);
}

Fangtx_initShortDetail();
