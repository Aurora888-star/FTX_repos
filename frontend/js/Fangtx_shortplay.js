/* 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy */

const Fangtx_fallbackDramas = [
  { Fangtx_id: 1, Fangtx_title: '根本没有这种副本', Fangtx_episodes: 166, Fangtx_heat: 21000000, Fangtx_viewers: 2566000, Fangtx_tag: '爆款', Fangtx_cover_color: '#4a3b34', Fangtx_cover_text: '根本没有这种副本', Fangtx_cover_image: '', Fangtx_description: '林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。' },
  { Fangtx_id: 2, Fangtx_title: '阴差上岸：鬼公交带我学成KPI', Fangtx_episodes: 120, Fangtx_heat: 43300000, Fangtx_viewers: 5100000, Fangtx_tag: '漫剧', Fangtx_cover_color: '#1f3d35', Fangtx_cover_text: '阴差上岸', Fangtx_cover_image: '', Fangtx_description: '午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。' },
  { Fangtx_id: 3, Fangtx_title: '全家都是我捡回来的', Fangtx_episodes: 98, Fangtx_heat: 46010000, Fangtx_viewers: 4820000, Fangtx_tag: '上新', Fangtx_cover_color: '#4a3a52', Fangtx_cover_text: '全家都是捡来的', Fangtx_cover_image: '', Fangtx_description: '一次善心捡回四个人，没想到他们个个身怀绝技。' },
  { Fangtx_id: 4, Fangtx_title: '我说不出口的，都是假话', Fangtx_episodes: 166, Fangtx_heat: 42560000, Fangtx_viewers: 4256000, Fangtx_tag: '上新', Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_cover_image: '', Fangtx_description: '林照意外觉醒只能说假话的能力，真话却永远说不出口。' },
  { Fangtx_id: 5, Fangtx_title: '规则怪谈：这七本神作不服来辩', Fangtx_episodes: 88, Fangtx_heat: 38900000, Fangtx_viewers: 3670000, Fangtx_tag: 'AI', Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本神作', Fangtx_cover_image: '', Fangtx_description: '七本规则怪谈神作同台竞技，不服来辩。' }
];

let Fangtx_currentDramas = Fangtx_fallbackDramas;

function Fangtx_renderMainDrama(Fangtx_drama) {
  if (!Fangtx_drama) return;
  const Fangtx_player = document.getElementById('Fangtx_player');
  Fangtx_player.style.setProperty('--Fangtx_coverColor', Fangtx_drama.Fangtx_cover_color);
  const Fangtx_image = Fangtx_shortCoverImage(Fangtx_drama.Fangtx_cover_image);
  Fangtx_player.style.background = Fangtx_image
    ? "#1b1b20 url('" + Fangtx_image + "') center/cover no-repeat"
    : 'linear-gradient(160deg,' + Fangtx_drama.Fangtx_cover_color + ',#17151a 80%)';
  Fangtx_setText('Fangtx_playerTitle', Fangtx_drama.Fangtx_title);
  Fangtx_setText('Fangtx_detailTitle', Fangtx_drama.Fangtx_title);
  Fangtx_setText('Fangtx_viewers', Fangtx_formatCount(Fangtx_drama.Fangtx_viewers) + '人在看');
  Fangtx_setText('Fangtx_episodes', '全' + Fangtx_drama.Fangtx_episodes + '集');
  Fangtx_setText('Fangtx_description', '热评：' + (Fangtx_drama.Fangtx_description || '暂无热评') + '　展开\n作者声明：内容由AI生成');
  Fangtx_setText('Fangtx_playerHint', '© 番茄自制漫剧 · ' + Fangtx_drama.Fangtx_tag);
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
    Fangtx_html += '<article class="Fangtx_playListItem" title="' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '">'
      + '<div class="Fangtx_cover' + Fangtx_shortCoverClass(Fangtx_drama.Fangtx_cover_image) + '" style="' + Fangtx_shortCoverStyle(Fangtx_drama.Fangtx_cover_color, Fangtx_drama.Fangtx_cover_image) + '">'
      + '<span class="Fangtx_coverBadge">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_tag) + '</span>'
      + '<span class="Fangtx_coverText">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_cover_text) + '</span></div>'
      + '<div class="Fangtx_playListTitle">' + Fangtx_escapeHtml(Fangtx_drama.Fangtx_title) + '</div></article>';
  }
  Fangtx_list.innerHTML = Fangtx_html;
}

async function Fangtx_loadDramas(Fangtx_tag) {
  const Fangtx_url = '/api/shortplays' + (Fangtx_tag && Fangtx_tag !== '全部' ? '?tag=' + encodeURIComponent(Fangtx_tag) : '');
  const Fangtx_data = await Fangtx_fetchData(Fangtx_url);
  let Fangtx_list = Fangtx_data && Fangtx_data.shortplays ? Fangtx_data.shortplays : Fangtx_fallbackDramas;
  if (Fangtx_tag && Fangtx_tag !== '全部' && Fangtx_list.length === 0) {
    Fangtx_list = Fangtx_fallbackDramas.filter(function (Fangtx_item) { return Fangtx_item.Fangtx_tag === Fangtx_tag; });
  }
  if (Fangtx_list.length === 0) Fangtx_list = Fangtx_fallbackDramas;
  Fangtx_currentDramas = Fangtx_list;
  Fangtx_renderMainDrama(Fangtx_list[0]);
  Fangtx_renderDramaList(Fangtx_list);
  Fangtx_setText('Fangtx_recoHint', '共 ' + Fangtx_list.length + ' 部');
}

function Fangtx_bindActions() {
  const Fangtx_playBig = document.getElementById('Fangtx_playBig');
  if (Fangtx_playBig) {
    Fangtx_playBig.addEventListener('click', function () {
      console.log('[Fangtx_shortplay] 播放：' + (Fangtx_currentDramas[0] || {}).Fangtx_title);
      Fangtx_setText('Fangtx_playerHint', '▶ 正在播放 · 第1集');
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
  if (Fangtx_episodeBar) Fangtx_episodeBar.addEventListener('click', function () { console.log('[Fangtx_shortplay] 观看完整漫剧'); });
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
