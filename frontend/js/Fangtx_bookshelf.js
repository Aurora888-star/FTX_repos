/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */

/* 书架条目以真实数据库 /api/shelf 为准，并合并尚未同步的本地加入记录；“漫剧合集”只在“全部”分类作为入口 */
let Fangtx_allShelfItems = [];
let Fangtx_currentShelfType = '全部';
let Fangtx_showAllShelf = true;

const Fangtx_collectionTitle = '漫剧合集';

/** 按剧名对齐真实短剧 id：兼容旧书架里不准确的 book_id */
function Fangtx_findShortplayByTitle(Fangtx_title) {
  const Fangtx_text = String(Fangtx_title || '').trim();
  if (!Fangtx_text || Fangtx_text === Fangtx_collectionTitle) return null;
  return Fangtx_catalogShortplays().find(function (Fangtx_item) {
    const Fangtx_name = String(Fangtx_item.Fangtx_title || '');
    return Fangtx_name === Fangtx_text || Fangtx_name.indexOf(Fangtx_text) >= 0 || Fangtx_text.indexOf(Fangtx_name) >= 0;
  }) || null;
}

/** 合集卡片：数量 = 用户实际加入漫集的漫剧部数，不显示数据库总数 */
function Fangtx_makeCollectionItem(Fangtx_count) {
  return {
    Fangtx_id: 'collection',
    Fangtx_isCollection: true,
    Fangtx_type: '漫剧',
    Fangtx_title: Fangtx_collectionTitle,
    Fangtx_progress: '共' + Fangtx_count + '部',
    Fangtx_status_badge: '漫剧',
    Fangtx_cover_color: '#2f3a4a',
    Fangtx_cover_text: Fangtx_collectionTitle
  };
}

function Fangtx_renderShelf(Fangtx_items) {
  const Fangtx_grid = document.getElementById('Fangtx_shelfGrid');
  if (!Fangtx_grid) return;
  const Fangtx_visible = Fangtx_showAllShelf ? Fangtx_items : Fangtx_items.slice(0, 6);
  let Fangtx_html = '';
  for (const Fangtx_item of Fangtx_visible) {
    const Fangtx_badgeClass = ['完结', '漫剧', '出版'].indexOf(Fangtx_item.Fangtx_status_badge) >= 0 ? ' Fangtx_green' : '';
    const Fangtx_isCollection = !!Fangtx_item.Fangtx_isCollection;
    const Fangtx_isDrama = Fangtx_isCollection || String(Fangtx_item.Fangtx_type || '') === '漫剧';
    const Fangtx_shortplay = Fangtx_isDrama && !Fangtx_isCollection ? Fangtx_findShortplayByTitle(Fangtx_item.Fangtx_title) : null;
    const Fangtx_shortId = Fangtx_shortplay ? Number(Fangtx_shortplay.Fangtx_id) : (Number(Fangtx_item.Fangtx_shortplay_id) || 0);
    let Fangtx_href;
    let Fangtx_coverClassAttr;
    let Fangtx_coverStyleText;
    if (Fangtx_isCollection) {
      /* 全部页点合集 -> 书架漫剧分类；漫剧分类再点 -> 短剧频道 */
      Fangtx_href = Fangtx_currentShelfType === '漫剧' ? 'shortplay.html' : 'bookshelf.html?tab=' + encodeURIComponent('漫剧');
      Fangtx_coverClassAttr = '';
      Fangtx_coverStyleText = Fangtx_coverStyle(0, Fangtx_item.Fangtx_cover_color);
    } else if (Fangtx_isDrama) {
      Fangtx_href = 'shortdetail.html?id=' + (Fangtx_shortId || 1);
      const Fangtx_image = Fangtx_shortplay ? Fangtx_shortplay.Fangtx_cover_image : Fangtx_item.Fangtx_cover_image;
      Fangtx_coverClassAttr = Fangtx_shortCoverClass(Fangtx_image);
      Fangtx_coverStyleText = Fangtx_shortCoverStyle(Fangtx_item.Fangtx_cover_color, Fangtx_image);
    } else {
      Fangtx_href = 'detail.html?id=' + (Fangtx_item.Fangtx_book_id || 1);
      Fangtx_coverClassAttr = Fangtx_coverClass(Fangtx_item.Fangtx_book_id, Fangtx_item.Fangtx_cover_image);
      Fangtx_coverStyleText = Fangtx_coverStyle(Fangtx_item.Fangtx_book_id, Fangtx_item.Fangtx_cover_color, Fangtx_item.Fangtx_cover_image);
    }
    Fangtx_html += '<a class="Fangtx_shelfItem" href="' + Fangtx_href + '" title="' + Fangtx_escapeHtml(Fangtx_item.Fangtx_title) + '">'
      + '<div class="Fangtx_cover Fangtx_shelfCover' + Fangtx_coverClassAttr + '" style="' + Fangtx_coverStyleText + '">'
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

/** 书架来源：本地记录决定“用户加入了哪些”，真实数据库决定“当前条目内容与进度” */
async function Fangtx_readShelfSource() {
  const Fangtx_local = Fangtx_readLocalShelf().filter(function (Fangtx_item) {
    return String(Fangtx_item.Fangtx_title || '').trim() !== Fangtx_collectionTitle;
  });
  /* 用户没有加入任何条目时，数据库里再多种子条目也不展示 */
  if (!Fangtx_local.length) return [];
  let Fangtx_db = [];
  try {
    const Fangtx_data = await Fangtx_fetchData('/api/shelf');
    if (Fangtx_data && Array.isArray(Fangtx_data.shelf)) Fangtx_db = Fangtx_data.shelf;
  } catch (Fangtx_error) {
    console.warn('[Fangtx_bookshelf] 读取数据库书架失败，改用本地加入记录：', Fangtx_error);
  }
  /* 服务不可用时才完全用本地记录；服务在时只展示数据库里真实存在的条目 */
  if (!Fangtx_db.length) return Fangtx_local;
  const Fangtx_merged = [];
  const Fangtx_seen = new Set();
  for (const Fangtx_localItem of Fangtx_local) {
    const Fangtx_localTitle = String(Fangtx_localItem.Fangtx_title || '').trim();
    if (!Fangtx_localTitle || Fangtx_seen.has(Fangtx_localTitle)) continue;
    const Fangtx_dbRow = Fangtx_db.find(function (Fangtx_row) {
      return String(Fangtx_row.Fangtx_title || '').trim() !== Fangtx_collectionTitle
        && Fangtx_shelfMatch(Fangtx_row, Fangtx_localItem);
    });
    /* 数据库里没有 = 用户没加入或已从数据库移出，不再放进书架 */
    if (!Fangtx_dbRow) continue;
    Fangtx_seen.add(Fangtx_localTitle);
    const Fangtx_title = String(Fangtx_dbRow.Fangtx_title || Fangtx_localTitle);
    Fangtx_merged.push({
      Fangtx_id: Fangtx_dbRow.Fangtx_id,
      Fangtx_book_id: Fangtx_dbRow.Fangtx_book_id || Fangtx_localItem.Fangtx_book_id || 0,
      Fangtx_title: Fangtx_title,
      Fangtx_type: Fangtx_dbRow.Fangtx_type || Fangtx_localItem.Fangtx_type || '阅读',
      Fangtx_progress: Fangtx_dbRow.Fangtx_progress || Fangtx_localItem.Fangtx_progress || '',
      Fangtx_status_badge: Fangtx_dbRow.Fangtx_status_badge || Fangtx_localItem.Fangtx_status_badge || '更新',
      Fangtx_cover_color: Fangtx_dbRow.Fangtx_cover_color || Fangtx_localItem.Fangtx_cover_color || '#4a4a55',
      Fangtx_cover_text: Fangtx_dbRow.Fangtx_cover_text || Fangtx_localItem.Fangtx_cover_text || Fangtx_title,
      Fangtx_cover_image: Fangtx_localItem.Fangtx_cover_image || '',
      Fangtx_shortplay_id: Fangtx_localItem.Fangtx_shortplay_id || 0
    });
  }
  return Fangtx_merged;
}

async function Fangtx_loadShelf(Fangtx_type) {
  const Fangtx_tab = Fangtx_type || '全部';
  Fangtx_currentShelfType = Fangtx_tab;
  Fangtx_showAllShelf = true;
  /* 只显示用户已加入且真实数据库仍存在的条目；旧缓存里的“漫剧合集”伪条目直接过滤 */
  const Fangtx_own = await Fangtx_readShelfSource();
  /* 按剧名去重，避免旧缓存重复条目导致部数虚高 */
  const Fangtx_joinedDramas = [];
  const Fangtx_joinedTitles = new Set();
  for (const Fangtx_item of Fangtx_own) {
    if (String(Fangtx_item.Fangtx_type || '') !== '漫剧') continue;
    const Fangtx_title = String(Fangtx_item.Fangtx_title || '').trim();
    if (!Fangtx_title || Fangtx_joinedTitles.has(Fangtx_title)) continue;
    Fangtx_joinedTitles.add(Fangtx_title);
    Fangtx_joinedDramas.push(Fangtx_item);
  }
  let Fangtx_items;
  if (Fangtx_tab === '漫剧') {
    /* 漫剧分类：只显示用户已加入漫集的漫剧，不再插入合集卡片 */
    Fangtx_items = Fangtx_joinedDramas.slice();
  } else if (Fangtx_tab !== '全部') {
    Fangtx_items = Fangtx_own.filter(function (Fangtx_item) {
      return String(Fangtx_item.Fangtx_type || '') === Fangtx_tab;
    });
  } else {
    /* 全部：保留一个漫剧合集入口，数量按用户已加入漫集的部数显示 */
    Fangtx_items = Fangtx_own.filter(function (Fangtx_item) {
      return String(Fangtx_item.Fangtx_type || '') !== '漫剧';
    });
    Fangtx_items.splice(Math.min(2, Fangtx_items.length), 0, Fangtx_makeCollectionItem(Fangtx_joinedDramas.length));
  }
  Fangtx_allShelfItems = Fangtx_items;
  Fangtx_renderShelf(Fangtx_items);
}

function Fangtx_renderRecommendations(Fangtx_dramas) {
  const Fangtx_grid = document.getElementById('Fangtx_recoGrid');
  if (!Fangtx_grid) return;
  const Fangtx_limit = Fangtx_currentShelfType === '漫剧' ? 4 : 2;
  let Fangtx_html = '';
  for (const Fangtx_drama of (Fangtx_dramas || []).slice(0, Fangtx_limit)) {
    Fangtx_html += '<a class="Fangtx_recoCard" href="shortdetail.html?id=' + Number(Fangtx_drama.Fangtx_id) + '">'
      + '<div class="Fangtx_cover' + Fangtx_shortCoverClass(Fangtx_drama.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_drama.Fangtx_cover_color, Fangtx_drama.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_recoBadge">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_tag || '漫剧') + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_recoTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></a>';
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

  /* 支持从“漫剧合集”卡片带 tab 参数跳回书架并直接切换分类 */
  const Fangtx_initialTab = new URLSearchParams(location.search).get('tab') || '全部';
  document.querySelectorAll('#Fangtx_filterRow .Fangtx_filterChip').forEach(function (Fangtx_chip) {
    Fangtx_chip.classList.toggle('Fangtx_active', Fangtx_chip.dataset.value === Fangtx_initialTab);
  });
  await Fangtx_loadShelf(Fangtx_initialTab);

  Fangtx_setupTabs('Fangtx_filterRow', async function (Fangtx_value) {
    await Fangtx_loadShelf(Fangtx_value);
    history.replaceState(null, '', location.pathname + (Fangtx_value === '全部' ? '' : '?tab=' + encodeURIComponent(Fangtx_value)));
  });

  const Fangtx_expandBtn = document.getElementById('Fangtx_expandBtn');
  if (Fangtx_expandBtn) {
    Fangtx_expandBtn.addEventListener('click', function () {
      Fangtx_showAllShelf = !Fangtx_showAllShelf;
      Fangtx_renderShelf(Fangtx_allShelfItems);
    });
  }

  const Fangtx_data = await Fangtx_fetchData('/api/shortplays');
  const Fangtx_dramas = Fangtx_data && Fangtx_data.shortplays && Fangtx_data.shortplays.length
    ? Fangtx_data.shortplays : Fangtx_catalogShortplays();
  Fangtx_renderRecommendations(Fangtx_dramas);
}

Fangtx_initBookshelf();
