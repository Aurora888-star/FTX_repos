/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-04 | 大模型：Tencent Hunyuan Hy */

/**
 * 内置种子数据：与 Fangtx_init.sql 保持一致。
 * 当本机尚未配置 backend/.env 或 MySQL 不可用时，接口自动降级到内存数据，
 * 保证前台页面与后台管理仍可完整演示；配置好数据库后自动切换为真实 SQL 查询。
 */

const Fangtx_books = [
  { Fangtx_id: 1, Fangtx_title: '十日终焉', Fangtx_author: '杀虫队队员', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#8e1b1b', Fangtx_cover_text: '十日终焉', Fangtx_chapter_count: 1496, Fangtx_status: '完结', Fangtx_heat: 9852000, Fangtx_tags: '悬疑|无限流|高智', Fangtx_description: '被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。', Fangtx_create_time: '2026-11-01 10:00:00' },
  { Fangtx_id: 2, Fangtx_title: '我不是戏神', Fangtx_author: '三九音域', Fangtx_category: '都市异能', Fangtx_cover_color: '#b7332e', Fangtx_cover_text: '我不是戏神', Fangtx_chapter_count: 1928, Fangtx_status: '完结', Fangtx_heat: 8720000, Fangtx_tags: '都市|异能|热血', Fangtx_description: '人间如一舞台，众生皆是戏子，我以凡人之身扮演诸神。', Fangtx_create_time: '2026-11-02 10:00:00' },
  { Fangtx_id: 3, Fangtx_title: '我以香火弑神', Fangtx_author: '青云漫步', Fangtx_category: '东方玄幻', Fangtx_cover_color: '#a8791f', Fangtx_cover_text: '我以香火弑神', Fangtx_chapter_count: 489, Fangtx_status: '完结', Fangtx_heat: 7610000, Fangtx_tags: '玄幻|香火|成神', Fangtx_description: '香火不断，神位永存，且看凡人如何以香火凝聚神格。', Fangtx_create_time: '2026-11-03 10:00:00' },
  { Fangtx_id: 4, Fangtx_title: '罪名不朽', Fangtx_author: '黑山老鬼', Fangtx_category: '悬疑推理', Fangtx_cover_color: '#1f4f6d', Fangtx_cover_text: '罪名不朽', Fangtx_chapter_count: 386, Fangtx_status: '更新', Fangtx_heat: 6980000, Fangtx_tags: '悬疑|推理|罪案', Fangtx_description: '一桩尘封旧案牵出连环谜团，真相远比罪名更加沉重。', Fangtx_create_time: '2026-11-04 10:00:00' },
  { Fangtx_id: 5, Fangtx_title: '灵异复苏：永夜降临', Fangtx_author: '夜色深处', Fangtx_category: '灵异奇谈', Fangtx_cover_color: '#24425c', Fangtx_cover_text: '灵异复苏', Fangtx_chapter_count: 1174, Fangtx_status: '更新', Fangtx_heat: 6320000, Fangtx_tags: '灵异|复苏|恐怖', Fangtx_description: '世界被永夜笼罩，诡异降临人间，唯有守夜人仍在抵抗。', Fangtx_create_time: '2026-11-05 10:00:00' },
  { Fangtx_id: 6, Fangtx_title: '你们拜正神啊，拜我一个邪神干', Fangtx_author: '番茄作家', Fangtx_category: '都市高武', Fangtx_cover_color: '#6b2d8f', Fangtx_cover_text: '拜我邪神', Fangtx_chapter_count: 8892, Fangtx_status: '更新', Fangtx_heat: 8892000, Fangtx_tags: '高武|搞笑|轻松', Fangtx_description: '别人拜正神，我只能拜邪神，没想到邪神居然真的显灵了。', Fangtx_create_time: '2026-11-06 10:00:00' },
  { Fangtx_id: 7, Fangtx_title: '惊悚游戏：开局加入游戏管理群', Fangtx_author: '惊悚达人', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#7a1f1f', Fangtx_cover_text: '惊悚游戏', Fangtx_chapter_count: 8768, Fangtx_status: '完结', Fangtx_heat: 8768000, Fangtx_tags: '惊悚|游戏|无限流', Fangtx_description: '误入惊悚游戏管理群，我竟然成了副本管理员。', Fangtx_create_time: '2026-11-07 10:00:00' },
  { Fangtx_id: 8, Fangtx_title: '死去的新娘', Fangtx_author: '细糠', Fangtx_category: '悬疑情感', Fangtx_cover_color: '#3b2b5c', Fangtx_cover_text: '死去的新娘', Fangtx_chapter_count: 852, Fangtx_status: '完结', Fangtx_heat: 8522000, Fangtx_tags: '悬疑|情感|反转', Fangtx_description: '婚礼当天新娘离奇失踪，所有宾客都声称从未见过她。', Fangtx_create_time: '2026-11-08 10:00:00' },
  { Fangtx_id: 9, Fangtx_title: '灵魂缓刑', Fangtx_author: '细糠', Fangtx_category: '悬疑脑洞', Fangtx_cover_color: '#2f4858', Fangtx_cover_text: '灵魂缓刑', Fangtx_chapter_count: 847, Fangtx_status: '完结', Fangtx_heat: 8477000, Fangtx_tags: '悬疑|脑洞|治愈', Fangtx_description: '死后七日缓刑，我必须找到自己死亡的真正原因。', Fangtx_create_time: '2026-11-09 10:00:00' },
  { Fangtx_id: 10, Fangtx_title: '无限：我的话里藏诡', Fangtx_author: '细糠', Fangtx_category: '无限流', Fangtx_cover_color: '#5c2a2a', Fangtx_cover_text: '话里藏诡', Fangtx_chapter_count: 966, Fangtx_status: '更新', Fangtx_heat: 8100000, Fangtx_tags: '无限|诡秘|解谜', Fangtx_description: '每一句话都可能是线索，也可能是致命的陷阱。', Fangtx_create_time: '2026-11-10 10:00:00' }
];

const Fangtx_shortplays = [
  { Fangtx_id: 1, Fangtx_title: '根本没有这种副本', Fangtx_episodes: 166, Fangtx_heat: 21000000, Fangtx_viewers: 2566000, Fangtx_tag: '爆款', Fangtx_cover_color: '#4a3b34', Fangtx_cover_text: '根本没有这种副本', Fangtx_description: '林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。', Fangtx_create_time: '2026-11-01 10:00:00' },
  { Fangtx_id: 2, Fangtx_title: '阴差上岸：鬼公交带我学成KPI', Fangtx_episodes: 120, Fangtx_heat: 43300000, Fangtx_viewers: 5100000, Fangtx_tag: '漫剧', Fangtx_cover_color: '#1f3d35', Fangtx_cover_text: '阴差上岸', Fangtx_description: '午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。', Fangtx_create_time: '2026-11-02 10:00:00' },
  { Fangtx_id: 3, Fangtx_title: '全家都是我捡回来的', Fangtx_episodes: 98, Fangtx_heat: 46010000, Fangtx_viewers: 4820000, Fangtx_tag: '上新', Fangtx_cover_color: '#4a3a52', Fangtx_cover_text: '全家都是我捡回来的', Fangtx_description: '一次善心捡回四个人，没想到他们个个身怀绝技。', Fangtx_create_time: '2026-11-03 10:00:00' },
  { Fangtx_id: 4, Fangtx_title: '我说不出口的，都是假话', Fangtx_episodes: 166, Fangtx_heat: 42560000, Fangtx_viewers: 4256000, Fangtx_tag: '上新', Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_description: '林照意外觉醒只能说假话的能力，真话却永远说不出口。', Fangtx_create_time: '2026-11-04 10:00:00' },
  { Fangtx_id: 5, Fangtx_title: '规则怪谈：这七本神作不服来辩', Fangtx_episodes: 88, Fangtx_heat: 38900000, Fangtx_viewers: 3670000, Fangtx_tag: 'AI', Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本神作', Fangtx_description: '七本规则怪谈神作同台竞技，不服来辩。', Fangtx_create_time: '2026-11-05 10:00:00' },
  { Fangtx_id: 6, Fangtx_title: '重生之我在废土摆摊', Fangtx_episodes: 72, Fangtx_heat: 21000000, Fangtx_viewers: 1890000, Fangtx_tag: '热播', Fangtx_cover_color: '#5c4a1f', Fangtx_cover_text: '废土摆摊', Fangtx_description: '重生在废土世界，我靠摆摊一步步建立起自己的商业帝国。', Fangtx_create_time: '2026-11-06 10:00:00' },
  { Fangtx_id: 7, Fangtx_title: '我在深宫当仵作', Fangtx_episodes: 105, Fangtx_heat: 19800000, Fangtx_viewers: 1750000, Fangtx_tag: '漫剧', Fangtx_cover_color: '#3b2f5c', Fangtx_cover_text: '深宫仵作', Fangtx_description: '一介仵作深入深宫，以尸骨为证揭开惊天谜案。', Fangtx_create_time: '2026-11-07 10:00:00' },
  { Fangtx_id: 8, Fangtx_title: '夜行档案：第七个人', Fangtx_episodes: 64, Fangtx_heat: 17500000, Fangtx_viewers: 1520000, Fangtx_tag: '完结', Fangtx_cover_color: '#1f354a', Fangtx_cover_text: '第七个人', Fangtx_description: '档案室第七个档案管理者的身份，成了所有谜题的答案。', Fangtx_create_time: '2026-11-08 10:00:00' },
  { Fangtx_id: 9, Fangtx_title: '我正在看的小说活了', Fangtx_episodes: 132, Fangtx_heat: 15200000, Fangtx_viewers: 1310000, Fangtx_tag: '上新', Fangtx_cover_color: '#4a2f3b', Fangtx_cover_text: '小说活了', Fangtx_description: '书页翻动之间，小说人物竟然穿透次元壁来到现实。', Fangtx_create_time: '2026-11-09 10:00:00' }
];

const Fangtx_shelf = [
  { Fangtx_id: 1, Fangtx_book_id: 1, Fangtx_title: '十日终焉', Fangtx_type: '阅读', Fangtx_progress: '1章/1496章', Fangtx_status_badge: '完结', Fangtx_cover_color: '#8e1b1b', Fangtx_cover_text: '十日终焉', Fangtx_update_time: '2026-11-01 10:00:00' },
  { Fangtx_id: 2, Fangtx_book_id: 2, Fangtx_title: '我不是戏神', Fangtx_type: '阅读', Fangtx_progress: '1章/1928章', Fangtx_status_badge: '完结', Fangtx_cover_color: '#b7332e', Fangtx_cover_text: '我不是戏神', Fangtx_update_time: '2026-11-02 10:00:00' },
  { Fangtx_id: 3, Fangtx_book_id: 3, Fangtx_title: '漫剧合集', Fangtx_type: '漫剧', Fangtx_progress: '共6部', Fangtx_status_badge: '漫剧', Fangtx_cover_color: '#2f3a4a', Fangtx_cover_text: '漫剧合集', Fangtx_update_time: '2026-11-03 10:00:00' },
  { Fangtx_id: 4, Fangtx_book_id: 4, Fangtx_title: '我以香火弑神', Fangtx_type: '阅读', Fangtx_progress: '1章/489章', Fangtx_status_badge: '完结', Fangtx_cover_color: '#a8791f', Fangtx_cover_text: '香火弑神', Fangtx_update_time: '2026-11-04 10:00:00' },
  { Fangtx_id: 5, Fangtx_book_id: 5, Fangtx_title: '罪名不朽', Fangtx_type: '阅读', Fangtx_progress: '88章未读', Fangtx_status_badge: '更新', Fangtx_cover_color: '#1f4f6d', Fangtx_cover_text: '罪名不朽', Fangtx_update_time: '2026-11-05 10:00:00' },
  { Fangtx_id: 6, Fangtx_book_id: 6, Fangtx_title: '灵异复苏，永夜降临', Fangtx_type: '阅读', Fangtx_progress: '1章/1174章', Fangtx_status_badge: '更新', Fangtx_cover_color: '#24425c', Fangtx_cover_text: '灵异复苏', Fangtx_update_time: '2026-11-06 10:00:00' },
  { Fangtx_id: 7, Fangtx_book_id: 7, Fangtx_title: '我说不出口的，都是假话', Fangtx_type: '漫剧', Fangtx_progress: '更新至32集', Fangtx_status_badge: '爆款', Fangtx_cover_color: '#3d4a5c', Fangtx_cover_text: '都是假话', Fangtx_update_time: '2026-11-07 10:00:00' },
  { Fangtx_id: 8, Fangtx_book_id: 8, Fangtx_title: '规则怪谈除这七本神作', Fangtx_type: '漫剧', Fangtx_progress: '更新至18集', Fangtx_status_badge: '爆款', Fangtx_cover_color: '#6b1f1f', Fangtx_cover_text: '怪谈七本', Fangtx_update_time: '2026-11-08 10:00:00' },
  { Fangtx_id: 9, Fangtx_book_id: 9, Fangtx_title: '你们拜正神啊', Fangtx_type: '阅读', Fangtx_progress: '24章/8892章', Fangtx_status_badge: '更新', Fangtx_cover_color: '#6b2d8f', Fangtx_cover_text: '拜我邪神', Fangtx_update_time: '2026-11-09 10:00:00' }
];

const Fangtx_defaultPassword = 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1';

const Fangtx_users = [
  { Fangtx_id: 1, Fangtx_username: 'fangtx', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'admin', Fangtx_nickname: '喜欢三弦琴的游坦之', Fangtx_avatar_color: '#4a90d9', Fangtx_following: 1, Fangtx_fans: 0, Fangtx_likes: 0, Fangtx_rescue: 0, Fangtx_gold: 0, Fangtx_balance: 1.69, Fangtx_email: 'fangtx@example.com', Fangtx_phone: '13800000001', Fangtx_create_time: '2026-11-01 10:00:00' },
  { Fangtx_id: 2, Fangtx_username: 'nightreader', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '夜读人', Fangtx_avatar_color: '#d94a4a', Fangtx_following: 28, Fangtx_fans: 156, Fangtx_likes: 892, Fangtx_rescue: 12, Fangtx_gold: 340, Fangtx_balance: 25.60, Fangtx_email: 'night@example.com', Fangtx_phone: '13800000002', Fangtx_create_time: '2026-11-02 10:00:00' },
  { Fangtx_id: 3, Fangtx_username: 'tomato', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '一只番茄', Fangtx_avatar_color: '#e67e22', Fangtx_following: 12, Fangtx_fans: 43, Fangtx_likes: 210, Fangtx_rescue: 5, Fangtx_gold: 120, Fangtx_balance: 8.80, Fangtx_email: 'tomato@example.com', Fangtx_phone: '13800000003', Fangtx_create_time: '2026-11-03 10:00:00' },
  { Fangtx_id: 4, Fangtx_username: 'booksea', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '书海拾贝', Fangtx_avatar_color: '#2ecc71', Fangtx_following: 56, Fangtx_fans: 302, Fangtx_likes: 1580, Fangtx_rescue: 31, Fangtx_gold: 890, Fangtx_balance: 66.30, Fangtx_email: 'booksea@example.com', Fangtx_phone: '13800000004', Fangtx_create_time: '2026-11-04 10:00:00' },
  { Fangtx_id: 5, Fangtx_username: 'dramafan', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '追剧小分队', Fangtx_avatar_color: '#9b59b6', Fangtx_following: 9, Fangtx_fans: 88, Fangtx_likes: 430, Fangtx_rescue: 7, Fangtx_gold: 210, Fangtx_balance: 15.20, Fangtx_email: 'drama@example.com', Fangtx_phone: '13800000005', Fangtx_create_time: '2026-11-05 10:00:00' },
  { Fangtx_id: 6, Fangtx_username: 'slacker', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '摸鱼看小说', Fangtx_avatar_color: '#3498db', Fangtx_following: 3, Fangtx_fans: 21, Fangtx_likes: 96, Fangtx_rescue: 2, Fangtx_gold: 55, Fangtx_balance: 3.40, Fangtx_email: 'slacker@example.com', Fangtx_phone: '13800000006', Fangtx_create_time: '2026-11-06 10:00:00' },
  { Fangtx_id: 7, Fangtx_username: 'midnight', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '深夜书房', Fangtx_avatar_color: '#1abc9c', Fangtx_following: 41, Fangtx_fans: 190, Fangtx_likes: 1102, Fangtx_rescue: 24, Fangtx_gold: 620, Fangtx_balance: 48.90, Fangtx_email: 'midnight@example.com', Fangtx_phone: '13800000007', Fangtx_create_time: '2026-11-07 10:00:00' },
  { Fangtx_id: 8, Fangtx_username: 'crazyreader', Fangtx_password: Fangtx_defaultPassword, Fangtx_role: 'user', Fangtx_nickname: '阅读狂魔', Fangtx_avatar_color: '#e74c3c', Fangtx_following: 77, Fangtx_fans: 512, Fangtx_likes: 2650, Fangtx_rescue: 43, Fangtx_gold: 1500, Fangtx_balance: 128.00, Fangtx_email: 'crazy@example.com', Fangtx_phone: '13800000008', Fangtx_create_time: '2026-11-08 10:00:00' }
];

module.exports = {
  Fangtx_books,
  Fangtx_shortplays,
  Fangtx_shelf,
  Fangtx_users,
  Fangtx_defaultPassword
};
