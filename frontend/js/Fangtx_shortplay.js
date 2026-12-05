/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

/* 本地兜底数据与真实 MySQL 对齐：9 部短剧的 id/剧名/封面/标签 */
const Fangtx_fallbackDramas = [
  { Fangtx_id: 1, Fangtx_title: '根本没有这种副本', Fangtx_episodes: 166, Fangtx_heat: 21000000, Fangtx_viewers: 2566000, Fangtx_tag: '爆款', Fangtx_tags: '漫剧|爆款', Fangtx_cover_color: '#4a3b34', Fangtx_cover_text: '根本没有这种副本', Fangtx_cover_image: 'images/23.jpg', Fangtx_description: '林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。' },
  { Fangtx_id: 2, Fangtx_title: '阴差上岸：鬼公交带我学成KPI', Fangtx_episodes: 120, Fangtx_heat: 43300000, Fangtx_viewers: 5100000, Fangtx_tag: '漫剧', Fangtx_tags: '漫剧', Fangtx_cover_color: '#1f3d35', Fangtx_cover_text: '阴差上岸', Fangtx_cover_image: 'images/24.jpg', Fangtx_description: '午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。' },
  { Fangtx_id: 3, Fangtx_title: '全家都是我捡回来的', Fangtx_episodes: 98, Fangtx_heat: 46010000, Fangtx_viewers: 4820000, Fangtx_tag: '上新', Fangtx_tags: '漫剧|上新', Fangtx_cover_color: '#4a3a52', Fangtx_cover_text: '全家都是我捡回来的', Fangtx_cover_image: 'images/25.jpg', Fangtx_description: '一次善心捡回四个人，没想到他们个个身怀绝技。' },
  { Fangtx_id: 4, Fangtx_title: '我说不出口的，都是假话', Fangtx_episodes: 166, Fangtx_heat: 42560000, Fangtx_viewers: 4256000, Fangtx_tag: '上新', Fangtx_tags: '漫剧|上新', Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_cover_image: 'images/26.jpg', Fangtx_description: '林照意外觉醒只能说假话的能力，真话却永远说不出口。' },
  { Fangtx_id: 5, Fangtx_title: '规则怪谈', Fangtx_episodes: 88, Fangtx_heat: 38900000, Fangtx_viewers: 3670000, Fangtx_tag: 'AI', Fangtx_tags: '漫剧|AI', Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本神作', Fangtx_cover_image: 'images/27.jpg', Fangtx_description: '七本规则怪谈神作同台竞技，不服来辩。' },
  { Fangtx_id: 6, Fangtx_title: '重生之我在废土摆摊', Fangtx_episodes: 72, Fangtx_heat: 21000000, Fangtx_viewers: 1890000, Fangtx_tag: '热播', Fangtx_tags: '漫剧|热播', Fangtx_cover_color: '#5c4a1f', Fangtx_cover_text: '废土摆摊', Fangtx_cover_image: 'images/28.jpg', Fangtx_description: '重生在废土世界，我靠摆摊一步步建立起自己的商业帝国。' },
  { Fangtx_id: 7, Fangtx_title: '我在深宫当仵作', Fangtx_episodes: 105, Fangtx_heat: 19800000, Fangtx_viewers: 1750000, Fangtx_tag: '漫剧', Fangtx_tags: '漫剧', Fangtx_cover_color: '#3b2f5c', Fangtx_cover_text: '深宫仵作', Fangtx_cover_image: 'images/29.jpg', Fangtx_description: '一介仵作深入深宫，以尸骨为证揭开惊天谜案。' },
  { Fangtx_id: 8, Fangtx_title: '夜行档案：第七个人', Fangtx_episodes: 64, Fangtx_heat: 17500000, Fangtx_viewers: 1520000, Fangtx_tag: '完结', Fangtx_tags: '漫剧|完结', Fangtx_cover_color: '#1f354a', Fangtx_cover_text: '第七个人', Fangtx_cover_image: 'images/30.jpg', Fangtx_description: '档案室第七个档案管理者的身份，成了所有谜题的答案。' },
  { Fangtx_id: 9, Fangtx_title: '我正在看的小说活了', Fangtx_episodes: 132, Fangtx_heat: 15200000, Fangtx_viewers: 1310000, Fangtx_tag: '上新', Fangtx_tags: '漫剧|上新', Fangtx_cover_color: '#4a2f3b', Fangtx_cover_text: '小说活了', Fangtx_cover_image: 'images/31.jpg', Fangtx_description: '书页翻动之间，小说人物竟然穿透次元壁来到现实。' }
];

let Fangtx_currentDramas = Fangtx_fallbackDramas;

/* 每个栏目先放一部不同的主打短剧，再按标签组单；不足时按栏目轮换补其他真实短剧 */
const Fangtx_minTabDramas = 4;
const Fangtx_tabOrder = ['全部', '漫剧', '爆款', '上新', '热播', '完结'];
const Fangtx_tabLeadIds = {
  全部: 3, 推荐: 3,        /* 推荐：热度最高的《全家都是我捡回来的》 */
  漫剧: 2,                /* 漫剧：《阴差上岸》 */
  爆款: 1, 看剧: 1,        /* 看剧：《根本没有这种副本》 */
  上新: 4, 最近: 4,        /* 最近：《我说不出口的，都是假话》 */
  热播: 6, 预约: 6,        /* 预约：《重生之我在废土摆摊》 */
  完结: 8, 收藏: 8         /* 收藏：《夜行档案：第七个人》 */
};
function Fangtx_hasDramaTag(Fangtx_drama, Fangtx_tag) {
  const Fangtx_tags = String((Fangtx_drama && Fangtx_drama.Fangtx_tags) || (Fangtx_drama && Fangtx_drama.Fangtx_tag) || '').split('|');
  return Fangtx_tags.some(function (item) { return String(item).trim() === Fangtx_tag; });
}
function Fangtx_sortByHeat(Fangtx_dramas) {
  return Fangtx_dramas.slice().sort(function (a, b) {
    return (Number(b.Fangtx_heat) || 0) - (Number(a.Fangtx_heat) || 0) || (Number(a.Fangtx_id) || 0) - (Number(b.Fangtx_id) || 0);
  });
}
function Fangtx_pickTabDramas(Fangtx_dramas, Fangtx_tag) {
  const Fangtx_pool = Fangtx_sortByHeat(Fangtx_dramas || []);
  if (!Fangtx_pool.length) return Fangtx_pool;
  const Fangtx_key = Fangtx_tag || '全部';
  let Fangtx_primary;
  if (Fangtx_key === '全部' || Fangtx_key === '推荐') {
    Fangtx_primary = Fangtx_pool.slice();
  } else if (Fangtx_key === '漫剧') {
    /* 漫剧栏目优先展示展示标签就是“漫剧”的作品，而不是把 9 部全放进来 */
    Fangtx_primary = Fangtx_pool.filter(function (item) { return String(item.Fangtx_tag || '').trim() === '漫剧'; });
  } else {
    Fangtx_primary = Fangtx_pool.filter(function (item) { return Fangtx_hasDramaTag(item, Fangtx_key); });
  }
  if (!Fangtx_primary.length) Fangtx_primary = Fangtx_pool.slice();
  const Fangtx_leadId = Fangtx_tabLeadIds[Fangtx_key];
  const Fangtx_lead = Fangtx_pool.find(function (item) { return Number(item.Fangtx_id) === Fangtx_leadId; }) || Fangtx_primary[0];
  const Fangtx_leadKey = Number(Fangtx_lead.Fangtx_id);
  const Fangtx_primaryRest = Fangtx_primary.filter(function (item) { return Number(item.Fangtx_id) !== Fangtx_leadKey; });
  const Fangtx_primaryKeys = Fangtx_primary.map(function (item) { return Number(item.Fangtx_id); });
  const Fangtx_filler = Fangtx_pool.filter(function (item) {
    return Number(item.Fangtx_id) !== Fangtx_leadKey && Fangtx_primaryKeys.indexOf(Number(item.Fangtx_id)) < 0;
  });
  const Fangtx_tabIndex = Math.max(0, Fangtx_tabOrder.indexOf(Fangtx_key));
  const Fangtx_offset = Fangtx_filler.length ? Fangtx_tabIndex % Fangtx_filler.length : 0;
  const Fangtx_rotated = Fangtx_filler.slice(Fangtx_offset).concat(Fangtx_filler.slice(0, Fangtx_offset));
  return [Fangtx_lead].concat(Fangtx_primaryRest, Fangtx_rotated).slice(0, Fangtx_minTabDramas);
}

function Fangtx_renderMainDrama(Fangtx_drama) {
  if (!Fangtx_drama) return;
  const Fangtx_player = document.getElementById('Fangtx_player');
  Fangtx_player.style.setProperty('--Fangtx_coverColor', Fangtx_drama.Fangtx_cover_color);
  const Fangtx_image = Fangtx_shortCoverImage(Fangtx_drama.Fangtx_cover_image);
  Fangtx_player.style.background = Fangtx_image
    ? "#1b1b20 url('" + Fangtx_image + "') center/cover no-repeat"
    : 'linear-gradient(160deg,' + Fangtx_drama.Fangtx_cover_color + ',#17151a 80%)';
  Fangtx_setText('Fangtx_detailTitle', Fangtx_drama.Fangtx_title);
  Fangtx_setText('Fangtx_viewers', Fangtx_formatCount(Fangtx_drama.Fangtx_viewers) + '人在看');
  Fangtx_setText('Fangtx_episodes', '全' + Fangtx_drama.Fangtx_episodes + '集');
  Fangtx_setText('Fangtx_description', '热评：' + (Fangtx_drama.Fangtx_description || '暂无热评') + '　展开\n作者声明：内容由AI生成');
  const Fangtx_badge = document.querySelector('.Fangtx_playTitle .Fangtx_pill');
  if (Fangtx_badge) Fangtx_badge.textContent = Fangtx_drama.Fangtx_tag;
}

function Fangtx_setText(Fangtx_id, Fangtx_text) {
  const Fangtx_node = document.getElementById(Fangtx_id);
  if (Fangtx_node) Fangtx_node.textContent = Fangtx_text;
}

function Fangtx_renderDramaList(Fangtx_dramas) {
  const Fangtx_list = document.getElementById('Fangtx_playList');
  if (!Fangtx_list) return;
  let Fangtx_html = '';
  for (const Fangtx_drama of Fangtx_dramas) {
    Fangtx_html += '<a class="Fangtx_playListItem" href="shortdetail.html?id=' + Number(Fangtx_drama.Fangtx_id) + '" title="' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '">'
      + '<div class="Fangtx_cover' + Fangtx_shortCoverClass(Fangtx_drama.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_drama.Fangtx_cover_color, Fangtx_drama.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverBadge">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_tag) + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_playListTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></a>';
  }
  Fangtx_list.innerHTML = Fangtx_html;
}

async function Fangtx_loadDramas(Fangtx_tag) {
  /* 先取全部真实短剧，再在前端按栏目组单，避免后端标签数量少导致栏目只有一部 */
  const Fangtx_data = await Fangtx_fetchData('/api/shortplays');
  let Fangtx_list = Fangtx_data && Fangtx_data.shortplays ? Fangtx_data.shortplays : Fangtx_fallbackDramas;
  if (Fangtx_list.length === 0) Fangtx_list = Fangtx_fallbackDramas;
  Fangtx_list = Fangtx_pickTabDramas(Fangtx_list, Fangtx_tag);
  Fangtx_currentDramas = Fangtx_list;
  Fangtx_renderMainDrama(Fangtx_list[0]);
  Fangtx_renderDramaList(Fangtx_list);
  Fangtx_setText('Fangtx_recoHint', '共 ' + Fangtx_list.length + ' 部');
}

function Fangtx_bindActions() {
  const Fangtx_playBig = document.getElementById('Fangtx_playBig');
  const Fangtx_playToast = document.getElementById('Fangtx_playToast');
  let Fangtx_playToastTimer = null;
  if (Fangtx_playBig) {
    Fangtx_playBig.addEventListener('click', function () {
      console.log('[Fangtx_shortplay] 播放：' + (Fangtx_currentDramas[0] || {}).Fangtx_title);
      if (!Fangtx_playToast) return;
      Fangtx_playToast.textContent = '正在播放';
      Fangtx_playToast.classList.add('Fangtx_show');
      clearTimeout(Fangtx_playToastTimer);
      Fangtx_playToastTimer = setTimeout(function () {
        Fangtx_playToast.classList.remove('Fangtx_show');
      }, 1600);
    });
  }

  const Fangtx_likeBtn = document.getElementById('Fangtx_likeBtn');
  if (Fangtx_likeBtn) {
    Fangtx_likeBtn.addEventListener('click', function () {
      Fangtx_likeBtn.classList.toggle('Fangtx_liked');
      console.log('[Fangtx_shortplay] 点赞状态：' + Fangtx_likeBtn.classList.contains('Fangtx_liked'));
    });
  }

  const Fangtx_favBtn = document.getElementById('Fangtx_favBtn');
  if (Fangtx_favBtn) {
    Fangtx_favBtn.addEventListener('click', function () {
      Fangtx_favBtn.classList.toggle('Fangtx_faved');
      console.log('[Fangtx_shortplay] 收藏状态：' + Fangtx_favBtn.classList.contains('Fangtx_faved'));
    });
  }

  const Fangtx_shareBtn = document.getElementById('Fangtx_shareBtn');
  if (Fangtx_shareBtn) {
    Fangtx_shareBtn.addEventListener('click', function () {
      console.log('[Fangtx_shortplay] 分享剧集：' + (Fangtx_currentDramas[0] || {}).Fangtx_title);
    });
  }

  const Fangtx_fullscreenBtn = document.getElementById('Fangtx_fullscreenBtn');
  if (Fangtx_fullscreenBtn) {
    Fangtx_fullscreenBtn.addEventListener('click', function () {
      console.log('[Fangtx_shortplay] 请求全屏观看');
      const Fangtx_player = document.getElementById('Fangtx_player');
      if (Fangtx_player && Fangtx_player.requestFullscreen) Fangtx_player.requestFullscreen().catch(function (Fangtx_error) { console.error('[Fangtx_shortplay] 全屏失败', Fangtx_error); });
    });
  }

  const Fangtx_headerBtn = document.getElementById('Fangtx_fullHeaderBtn');
  if (Fangtx_headerBtn) Fangtx_headerBtn.addEventListener('click', function () { console.log('[Fangtx_shortplay] 点击全屏入口'); });

  const Fangtx_episodeBar = document.getElementById('Fangtx_episodeBar');
  if (Fangtx_episodeBar) Fangtx_episodeBar.addEventListener('click', function () {
    const Fangtx_current = Fangtx_currentDramas[0];
    if (Fangtx_current) location.href = 'shortdetail.html?id=' + Number(Fangtx_current.Fangtx_id);
  });
}

async function Fangtx_initShortplay() {
  Fangtx_renderNav('shortplay');
  Fangtx_bindActions();
  await Fangtx_loadDramas('全部');
  Fangtx_setupTabs('Fangtx_tabs', async function (Fangtx_value) {
    await Fangtx_loadDramas(Fangtx_value);
  });
}

Fangtx_initShortplay();
