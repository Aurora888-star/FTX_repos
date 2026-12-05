/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

let Fangtx_category = '全部';
let Fangtx_page = 1;
const Fangtx_size = 6;

/* 本地降级数据：后台服务未启动时，全部书籍页仍可正常展示（与后端种子保持一致） */
const Fangtx_fallbackListBooks = [
  { Fangtx_id: 1, Fangtx_title: '十日终焉', Fangtx_author: '杀虫队队员', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#8e1b1b', Fangtx_cover_text: '十日终焉', Fangtx_heat: 9852000, Fangtx_status: '完结', Fangtx_description: '被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。' },
  { Fangtx_id: 2, Fangtx_title: '我不是戏神', Fangtx_author: '三九音域', Fangtx_category: '都市异能', Fangtx_cover_color: '#b7332e', Fangtx_cover_text: '我不是戏神', Fangtx_heat: 8720000, Fangtx_status: '完结', Fangtx_description: '人间如一舞台，众生皆是戏子，我以凡人之身扮演诸神。' },
  { Fangtx_id: 3, Fangtx_title: '我以香火弑神', Fangtx_author: '青云漫步', Fangtx_category: '东方玄幻', Fangtx_cover_color: '#a8791f', Fangtx_cover_text: '我以香火弑神', Fangtx_heat: 7610000, Fangtx_status: '完结', Fangtx_description: '香火不断，神位永存，且看凡人如何以香火凝聚神格。' },
  { Fangtx_id: 4, Fangtx_title: '罪名不朽', Fangtx_author: '我爱吃猫片哇', Fangtx_category: '悬疑推理', Fangtx_cover_color: '#1f4f6d', Fangtx_cover_text: '罪名不朽', Fangtx_heat: 6980000, Fangtx_status: '更新', Fangtx_description: '一桩尘封旧案牵出连环谜团，真相远比罪名更加沉重。' },
  { Fangtx_id: 5, Fangtx_title: '灵异复苏：永夜降临', Fangtx_author: '夜色深处', Fangtx_category: '灵异奇谈', Fangtx_cover_color: '#24425c', Fangtx_cover_text: '灵异复苏', Fangtx_heat: 6320000, Fangtx_status: '更新', Fangtx_description: '世界被永夜笼罩，诡异降临人间，唯有守夜人仍在抵抗。' },
  { Fangtx_id: 6, Fangtx_title: '惊悚游戏：开局加入游戏管理群', Fangtx_author: '惊悚达人', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#7a1f1f', Fangtx_cover_text: '惊悚游戏', Fangtx_heat: 8768000, Fangtx_status: '完结', Fangtx_description: '误入惊悚游戏管理群，我竟然成了副本管理员。' },
  { Fangtx_id: 7, Fangtx_title: '死去的新娘', Fangtx_author: '细糠', Fangtx_category: '悬疑情感', Fangtx_cover_color: '#3b2b5c', Fangtx_cover_text: '死去的新娘', Fangtx_heat: 8522000, Fangtx_status: '完结', Fangtx_description: '婚礼当天新娘离奇失踪，所有宾客都声称从未见过她。' },
  { Fangtx_id: 8, Fangtx_title: '说了没修为，可他们老说我无敌', Fangtx_author: '银色誓言', Fangtx_category: '东方玄幻·修仙', Fangtx_cover_color: '#b52b25', Fangtx_cover_text: '说了没修为，可他们老说我无敌', Fangtx_heat: 6800000, Fangtx_status: '完结', Fangtx_description: '我叫林凡，现在很急，没修为，没计谋，没人脉的我被认成了圣地老祖' },
  { Fangtx_id: 9, Fangtx_title: '荒原狼', Fangtx_author: '赫尔曼·黑塞', Fangtx_category: '经典文学·出版', Fangtx_cover_color: '#4b3c6b', Fangtx_cover_text: '荒原狼', Fangtx_heat: 7900000, Fangtx_status: '完结', Fangtx_description: '一个中年人在荒原狼的野性与人性之间挣扎，寻找真正的自我。' },
  { Fangtx_id: 10, Fangtx_title: '克林索尔的最后夏天', Fangtx_author: '赫尔曼·黑塞', Fangtx_category: '经典文学', Fangtx_cover_color: '#6b4a2f', Fangtx_cover_text: '最后夏天', Fangtx_heat: 7800000, Fangtx_status: '完结', Fangtx_description: '画家克林索尔在生命最后的夏天里追逐艺术、自由与爱情。' },
  { Fangtx_id: 11, Fangtx_title: '无限：在暗黑童话里艰难求生', Fangtx_author: '番茄作家', Fangtx_category: '无限流', Fangtx_cover_color: '#2f4a3b', Fangtx_cover_text: '暗黑童话', Fangtx_heat: 7700000, Fangtx_status: '更新', Fangtx_description: '走进暗黑童话副本，只有在故事改写之前活下来才能离开。' },
  { Fangtx_id: 12, Fangtx_title: '慈航市', Fangtx_author: '网络作家', Fangtx_category: '都市异能', Fangtx_cover_color: '#2a4d6b', Fangtx_cover_text: '慈航市', Fangtx_heat: 7600000, Fangtx_status: '更新', Fangtx_description: '一座被慈航航线笼罩的城市，每个人都在等待属于自己的渡船。' },
  { Fangtx_id: 13, Fangtx_title: '异兽迷城', Fangtx_author: '彭湃', Fangtx_category: '都市异能', Fangtx_cover_color: '#5c3a2f', Fangtx_cover_text: '异兽迷城', Fangtx_heat: 7500000, Fangtx_status: '更新', Fangtx_description: '异兽入侵的城市里，觉醒者们守住最后的人间防线。' },
  { Fangtx_id: 14, Fangtx_title: '窄门', Fangtx_author: '安德烈·纪德', Fangtx_category: '经典文学', Fangtx_cover_color: '#3b4a6b', Fangtx_cover_text: '窄门', Fangtx_heat: 7400000, Fangtx_status: '完结', Fangtx_description: '两个年轻人在信仰与爱情之间，选择走向那扇窄门。' },
  { Fangtx_id: 15, Fangtx_title: '天蓝色的彼岸', Fangtx_author: '艾力克斯·希尔', Fangtx_category: '经典文学', Fangtx_cover_color: '#4a6b7a', Fangtx_cover_text: '天蓝色的彼岸', Fangtx_heat: 7300000, Fangtx_status: '完结', Fangtx_description: '一个男孩在天堂回望人间，学会告别与珍惜。' },
  { Fangtx_id: 16, Fangtx_title: '人间囚笼', Fangtx_author: '悬疑作者', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#4a2b2b', Fangtx_cover_text: '人间囚笼', Fangtx_heat: 7200000, Fangtx_status: '更新', Fangtx_description: '一栋楼里所有住户都失踪了，只剩下一个不断重复的夜晚。' },
  { Fangtx_id: 17, Fangtx_title: '百年孤独', Fangtx_author: '加西亚·马尔克斯', Fangtx_category: '经典文学', Fangtx_cover_color: '#6b5a2f', Fangtx_cover_text: '百年孤独', Fangtx_heat: 7100000, Fangtx_status: '完结', Fangtx_description: '布恩迪亚家族七代人的兴衰，与无法摆脱的孤独。' },
  { Fangtx_id: 18, Fangtx_title: '请活到天明时分', Fangtx_author: '夜读作者', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#3a3f5c', Fangtx_cover_text: '活到天明', Fangtx_heat: 7000000, Fangtx_status: '更新', Fangtx_description: '天亮之前，必须找到活下去的办法。' },
  { Fangtx_id: 19, Fangtx_title: '如果森林有童话', Fangtx_author: '童话作者', Fangtx_category: '出版', Fangtx_cover_color: '#3f5c46', Fangtx_cover_text: '森林童话', Fangtx_heat: 6900000, Fangtx_status: '完结', Fangtx_description: '一本写给成年人的森林童话，关于失去与重逢。' },
  { Fangtx_id: 20, Fangtx_title: '全球躲猫猫，到底谁才是诡异啊', Fangtx_author: '油炸雪梨', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#4a3a5c', Fangtx_cover_text: '躲猫猫', Fangtx_heat: 6800000, Fangtx_status: '更新', Fangtx_description: '全球进入躲猫猫游戏，躲藏者里混进了真正的诡异。' },
  { Fangtx_id: 21, Fangtx_title: '皮嫁骨！三世镜！天拜我！烂肉佛', Fangtx_author: '玄幻作者', Fangtx_category: '东方玄幻', Fangtx_cover_color: '#5c2f3b', Fangtx_cover_text: '皮嫁骨', Fangtx_heat: 6700000, Fangtx_status: '更新', Fangtx_description: '皮嫁骨、三世镜，凡人借民俗邪物一步步登天。' },
  { Fangtx_id: 24, Fangtx_title: '玩家无响应', Fangtx_author: '少吃亿点', Fangtx_category: '无限流', Fangtx_cover_color: '#b52b25', Fangtx_cover_text: '玩家无响应', Fangtx_heat: 1750000, Fangtx_status: '完结', Fangtx_description: '白塔降临，全球开启死亡副本模式。' }
];

function Fangtx_fallbackListResult() {
  let Fangtx_list = Fangtx_fallbackListBooks;
  if (Fangtx_category !== '全部') {
    Fangtx_list = Fangtx_list.filter(function (Fangtx_book) { return Fangtx_book.Fangtx_category === Fangtx_category; });
  }
  const Fangtx_total = Fangtx_list.length;
  const Fangtx_totalPages = Math.max(1, Math.ceil(Fangtx_total / Fangtx_size));
  const Fangtx_safePage = Math.min(Fangtx_page, Fangtx_totalPages);
  const Fangtx_start = (Fangtx_safePage - 1) * Fangtx_size;
  return {
    list: Fangtx_list.slice(Fangtx_start, Fangtx_start + Fangtx_size),
    total: Fangtx_total,
    page: Fangtx_safePage,
    totalPages: Fangtx_totalPages
  };
}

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
      + '<div class="Fangtx_cover Fangtx_listThumb' + Fangtx_coverClass(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_image) + '" style="' + Fangtx_coverStyle(Fangtx_book.Fangtx_id, Fangtx_book.Fangtx_cover_color, Fangtx_book.Fangtx_cover_image) + '">'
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
  if (Fangtx_result) {
    Fangtx_renderList(Fangtx_result);
    return;
  }
  /* 接口不可用时走本地数据，避免页面一直停在“正在加载…” */
  Fangtx_renderList(Fangtx_fallbackListResult());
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
