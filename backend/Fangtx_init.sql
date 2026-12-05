-- 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy
-- 番茄读书数据库重建脚本：按本文件顺序执行即可在新机器上完整重建数据库

CREATE DATABASE IF NOT EXISTS fangtx_reading DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE fangtx_reading;

-- 1. 书城书籍表
DROP TABLE IF EXISTS Fangtx_books;
CREATE TABLE Fangtx_books (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_title VARCHAR(100) NOT NULL COMMENT '书名',
  Fangtx_author VARCHAR(60) NOT NULL COMMENT '作者',
  Fangtx_category VARCHAR(30) NOT NULL COMMENT '分类',
  Fangtx_cover_color VARCHAR(20) NOT NULL DEFAULT '#b52b25' COMMENT '封面主色',
  Fangtx_cover_text VARCHAR(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  Fangtx_cover_image VARCHAR(100) NOT NULL DEFAULT '' COMMENT '封面图片相对路径(images/x.jpg)',
  Fangtx_chapter_count INT NOT NULL DEFAULT 0 COMMENT '总章节数',
  Fangtx_status VARCHAR(20) NOT NULL DEFAULT '完结' COMMENT '连载状态',
  Fangtx_heat BIGINT NOT NULL DEFAULT 0 COMMENT '热度',
  Fangtx_tags VARCHAR(120) NOT NULL DEFAULT '' COMMENT '标签',
  Fangtx_description VARCHAR(255) NOT NULL DEFAULT '' COMMENT '简介',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_books (Fangtx_id, Fangtx_title, Fangtx_author, Fangtx_category, Fangtx_cover_color, Fangtx_cover_text, Fangtx_cover_image, Fangtx_chapter_count, Fangtx_status, Fangtx_heat, Fangtx_tags, Fangtx_description) VALUES
(1, '十日终焉', '杀虫队队员', '悬疑脑洞', '#8e1b1b', '十日终焉', 'images/5.jpg', 1496, '完结', 9852000, '悬疑|无限流|高智', '被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。'),
(2, '我不是戏神', '三九音域', '都市异能', '#b7332e', '我不是戏神', 'images/4.jpg', 1928, '完结', 8720000, '都市|异能|热血', '人间如一舞台，众生皆是戏子，我以凡人之身扮演诸神。'),
(3, '我以香火弑神', '青云漫步', '东方玄幻', '#a8791f', '我以香火弑神', 'images/3.jpg', 489, '完结', 7610000, '玄幻|香火|成神', '香火不断，神位永存，且看凡人如何以香火凝聚神格。'),
(4, '罪名不朽', '我爱吃猫片哇', '悬疑推理', '#1f4f6d', '罪名不朽', 'images/2.jpg', 386, '更新', 6980000, '悬疑|推理|罪案', '一桩尘封旧案牵出连环谜团，真相远比罪名更加沉重。'),
(5, '灵异复苏：永夜降临', '夜色深处', '灵异奇谈', '#24425c', '灵异复苏', 'images/20.jpg', 1174, '更新', 6320000, '灵异|复苏|恐怖', '世界被永夜笼罩，诡异降临人间，唯有守夜人仍在抵抗。'),
(6, '惊悚游戏：开局加入游戏管理群', '惊悚达人', '悬疑脑洞', '#7a1f1f', '惊悚游戏', 'images/19.jpg', 8768, '完结', 8768000, '惊悚|游戏|无限流', '误入惊悚游戏管理群，我竟然成了副本管理员。'),
(7, '死去的新娘', '细糠', '悬疑情感', '#3b2b5c', '死去的新娘', 'images/18.jpg', 852, '完结', 8522000, '悬疑|情感|反转', '婚礼当天新娘离奇失踪，所有宾客都声称从未见过她。'),
(8, '说了没修为，可他们老说我无敌', '银色誓言', '东方玄幻·修仙', '#b52b25', '说了没修为，可他们老说我无敌', 'images/22.jpg', 638, '完结', 6800000, '玄幻|修仙|微系统|搞笑', '我叫林凡，现在很急，没修为，没计谋，没人脉的我被认成了圣地老祖'),
(9, '荒原狼', '赫尔曼·黑塞', '经典文学·出版', '#4b3c6b', '荒原狼', 'images/16.jpg', 320, '完结', 7900000, '经典|心理|成长', '一个中年人在荒原狼的野性与人性之间挣扎，寻找真正的自我。'),
(10, '克林索尔的最后夏天', '赫尔曼·黑塞', '经典文学', '#6b4a2f', '最后夏天', 'images/15.jpg', 180, '完结', 7800000, '经典|治愈|夏日', '画家克林索尔在生命最后的夏天里追逐艺术、自由与爱情。'),
(11, '无限：在暗黑童话里艰难求生', '番茄作家', '无限流', '#2f4a3b', '暗黑童话', 'images/6.jpg', 1120, '更新', 7700000, '无限|童话|求生', '走进暗黑童话副本，只有在故事改写之前活下来才能离开。'),
(12, '慈航市', '网络作家', '都市异能', '#2a4d6b', '慈航市', 'images/14.jpg', 760, '更新', 7600000, '都市|异能|悬疑', '一座被慈航航线笼罩的城市，每个人都在等待属于自己的渡船。'),
(13, '异兽迷城', '彭湃', '都市异能', '#5c3a2f', '异兽迷城', 'images/13.jpg', 1450, '更新', 7500000, '都市|异兽|热血', '异兽入侵的城市里，觉醒者们守住最后的人间防线。'),
(14, '窄门', '安德烈·纪德', '经典文学', '#3b4a6b', '窄门', 'images/12.jpg', 210, '完结', 7400000, '经典|爱情|文学', '两个年轻人在信仰与爱情之间，选择走向那扇窄门。'),
(15, '天蓝色的彼岸', '艾力克斯·希尔', '经典文学', '#4a6b7a', '天蓝色的彼岸', 'images/11.jpg', 260, '完结', 7300000, '经典|治愈|成长', '一个男孩在天堂回望人间，学会告别与珍惜。'),
(16, '人间囚笼', '悬疑作者', '悬疑脑洞', '#4a2b2b', '人间囚笼', 'images/17.jpg', 980, '更新', 7200000, '悬疑|推理|囚笼', '一栋楼里所有住户都失踪了，只剩下一个不断重复的夜晚。'),
(17, '百年孤独', '加西亚·马尔克斯', '经典文学', '#6b5a2f', '百年孤独', 'images/10.jpg', 360, '完结', 7100000, '经典|魔幻|家族', '布恩迪亚家族七代人的兴衰，与无法摆脱的孤独。'),
(18, '请活到天明时分', '夜读作者', '悬疑脑洞', '#3a3f5c', '活到天明', 'images/1.jpg', 375, '更新', 7000000, '悬疑|生存|求生', '天亮之前，必须找到活下去的办法。'),
(19, '如果森林有童话', '童话作者', '出版', '#3f5c46', '森林童话', 'images/7.jpg', 240, '完结', 6900000, '出版|童话|治愈', '一本写给成年人的森林童话，关于失去与重逢。'),
(20, '全球躲猫猫，到底谁才是诡异啊', '油炸雪梨', '悬疑脑洞', '#4a3a5c', '躲猫猫', 'images/8.jpg', 680, '更新', 6800000, '悬疑|规则|躲猫猫', '全球进入躲猫猫游戏，躲藏者里混进了真正的诡异。'),
(21, '皮嫁骨！三世镜！天拜我！烂肉佛', '玄幻作者', '东方玄幻', '#5c2f3b', '皮嫁骨', 'images/9.jpg', 1260, '更新', 6700000, '玄幻|民俗|热血', '皮嫁骨、三世镜，凡人借民俗邪物一步步登天。'),
(24, '玩家无响应', '少吃亿点', '无限流', '#b52b25', '玩家无响应', 'images/21.jpg', 519, '完结', 1750000, '都市高武|系统|无限流', '白塔降临，全球开启死亡副本模式。绑定了无限模拟系统被迫在新手管刷了一千次的郑循表示：我已通关，精神良好');

-- 2. 短剧/漫剧表
DROP TABLE IF EXISTS Fangtx_shortplays;
CREATE TABLE Fangtx_shortplays (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_title VARCHAR(100) NOT NULL COMMENT '剧名',
  Fangtx_episodes INT NOT NULL DEFAULT 0 COMMENT '总集数',
  Fangtx_heat BIGINT NOT NULL DEFAULT 0 COMMENT '热度',
  Fangtx_viewers BIGINT NOT NULL DEFAULT 0 COMMENT '在看人数',
  Fangtx_tag VARCHAR(20) NOT NULL DEFAULT '漫剧' COMMENT '展示标签（只显示一个）',
  Fangtx_tags VARCHAR(120) NOT NULL DEFAULT '漫剧' COMMENT '全部标签（用 | 分隔，统一包含漫剧）',
  Fangtx_cover_color VARCHAR(20) NOT NULL DEFAULT '#3d4a5c' COMMENT '封面主色',
  Fangtx_cover_text VARCHAR(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  Fangtx_cover_image VARCHAR(100) NOT NULL DEFAULT '' COMMENT '封面图片相对路径',
  Fangtx_description VARCHAR(255) NOT NULL DEFAULT '' COMMENT '简介',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_shortplays (Fangtx_title, Fangtx_episodes, Fangtx_heat, Fangtx_viewers, Fangtx_tag, Fangtx_tags, Fangtx_cover_color, Fangtx_cover_text, Fangtx_cover_image, Fangtx_description) VALUES
('根本没有这种副本', 166, 21000000, 2566000, '爆款', '漫剧|爆款', '#4a3b34', '根本没有这种副本', 'images/23.jpg', '林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。'),
('阴差上岸：鬼公交带我学成KPI', 120, 43300000, 5100000, '漫剧', '漫剧', '#1f3d35', '阴差上岸', 'images/24.jpg', '午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。'),
('全家都是我捡回来的', 98, 46010000, 4820000, '上新', '漫剧|上新', '#4a3a52', '全家都是我捡回来的', 'images/25.jpg', '一次善心捡回四个人，没想到他们个个身怀绝技。'),
('我说不出口的，都是假话', 166, 42560000, 4256000, '上新', '漫剧|上新', '#3d4a5c', '都是假话', 'images/26.jpg', '林照意外觉醒只能说假话的能力，真话却永远说不出口。'),
('规则怪谈', 88, 38900000, 3670000, 'AI', '漫剧|AI', '#6b1f1f', '怪谈七本神作', 'images/27.jpg', '七本规则怪谈神作同台竞技，不服来辩。'),
('重生之我在废土摆摊', 72, 21000000, 1890000, '热播', '漫剧|热播', '#5c4a1f', '废土摆摊', 'images/28.jpg', '重生在废土世界，我靠摆摊一步步建立起自己的商业帝国。'),
('我在深宫当仵作', 105, 19800000, 1750000, '漫剧', '漫剧', '#3b2f5c', '深宫仵作', 'images/29.jpg', '一介仵作深入深宫，以尸骨为证揭开惊天谜案。'),
('夜行档案：第七个人', 64, 17500000, 1520000, '完结', '漫剧|完结', '#1f354a', '第七个人', 'images/30.jpg', '档案室第七个档案管理者的身份，成了所有谜题的答案。'),
('我正在看的小说活了', 132, 15200000, 1310000, '上新', '漫剧|上新', '#4a2f3b', '小说活了', 'images/31.jpg', '书页翻动之间，小说人物竟然穿透次元壁来到现实。');

-- 3. 书架表
DROP TABLE IF EXISTS Fangtx_shelf_items;
CREATE TABLE Fangtx_shelf_items (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_username VARCHAR(50) NOT NULL DEFAULT '' COMMENT '所属登录账号（书架按账号隔离）',
  Fangtx_book_id INT NOT NULL DEFAULT 0 COMMENT '关联书籍或短剧ID',
  Fangtx_title VARCHAR(100) NOT NULL COMMENT '书架条目名称',
  Fangtx_type VARCHAR(20) NOT NULL DEFAULT '阅读' COMMENT '类型：阅读/漫剧/出版',
  Fangtx_progress VARCHAR(50) NOT NULL DEFAULT '' COMMENT '阅读进度',
  Fangtx_status_badge VARCHAR(20) NOT NULL DEFAULT '' COMMENT '角标：完结/更新/爆款/漫剧',
  Fangtx_cover_color VARCHAR(20) NOT NULL DEFAULT '#b52b25' COMMENT '封面主色',
  Fangtx_cover_text VARCHAR(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  Fangtx_update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id),
  KEY Fangtx_idx_shelf_username (Fangtx_username, Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 与真实 MySQL 书架保持一致：以下初始条目全部归 FTX；其他账号初始书架为空
INSERT INTO Fangtx_shelf_items (Fangtx_id, Fangtx_username, Fangtx_book_id, Fangtx_title, Fangtx_type, Fangtx_progress, Fangtx_status_badge, Fangtx_cover_color, Fangtx_cover_text) VALUES
(4, 'FTX', 3, '我以香火弑神', '阅读', '已读完', '完结', '#a8791f', '香火弑神'),
(5, 'FTX', 4, '罪名不朽', '阅读', '88章未读', '更新', '#1f4f6d', '罪名不朽'),
(8, 'FTX', 5, '规则怪谈', '漫剧', '更新至88集', '爆款', '#6b1f1f', '怪谈七本神作'),
(10, 'FTX', 18, '请活到天明时分', '阅读', '69章/375章', '更新', '#3a3f5c', '活到天明'),
(11, 'FTX', 19, '如果森林有童话', '出版', '已读完', '完结', '#3f5c46', '森林童话'),
(13, 'FTX', 21, '皮嫁骨！三世镜！天拜我！烂肉佛', '阅读', '34章未读', '更新', '#5c2f3b', '皮嫁骨'),
(18, 'FTX', 17, '百年孤独', '出版', '未读', '出版', '#6b5a2f', '百年孤独'),
(19, 'FTX', 1, '根本没有这种副本', '漫剧', '更新至166集', '爆款', '#4a3b34', '根本没有这种副本'),
(20, 'FTX', 2, '阴差上岸：鬼公交带我学成KPI', '漫剧', '更新至120集', '漫剧', '#1f3d35', '阴差上岸'),
(22, 'FTX', 2, '我不是戏神', '阅读', '1章/1928章', '完结', '#b7332e', '我不是戏神'),
(27, 'FTX', 1, '十日终焉', '阅读', '1章/1496章', '完结', '#8e1b1b', '十日终焉'),
(36, 'FTX', 11, '无限：在暗黑童话里艰难求生', '阅读', '1章/1120章', '更新', '#2f4a3b', '暗黑童话'),
(44, 'FTX', 20, '全球躲猫猫，到底谁才是诡异啊', '阅读', '105章未读', '更新', '#4a3a5c', '躲猫猫'),
(45, 'FTX', 10, '克林索尔的最后夏天', '出版', '未读', '出版', '#6b4a2f', '最后夏天');

-- 4. 用户表（含登录账号、scrypt 加密密码与角色，测试密码统一为 123456）
DROP TABLE IF EXISTS Fangtx_users;
CREATE TABLE Fangtx_users (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_username VARCHAR(50) NOT NULL COMMENT '登录账号',
  Fangtx_password VARCHAR(255) NOT NULL COMMENT 'scrypt加密后的密码',
  Fangtx_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：user普通用户/admin管理员',
  Fangtx_nickname VARCHAR(60) NOT NULL COMMENT '昵称',
  Fangtx_avatar_color VARCHAR(20) NOT NULL DEFAULT '#4a90d9' COMMENT '头像底色',
  Fangtx_avatar VARCHAR(255) NOT NULL DEFAULT '' COMMENT '头像图片路径(images/...)，空值用默认头像',
  Fangtx_following INT NOT NULL DEFAULT 0 COMMENT '关注数',
  Fangtx_fans INT NOT NULL DEFAULT 0 COMMENT '粉丝数',
  Fangtx_likes INT NOT NULL DEFAULT 0 COMMENT '获赞数',
  Fangtx_rescue INT NOT NULL DEFAULT 0 COMMENT '拯救书荒数',
  Fangtx_gold INT NOT NULL DEFAULT 0 COMMENT '金币',
  Fangtx_balance DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '余额(元)',
  Fangtx_email VARCHAR(100) NOT NULL DEFAULT '' COMMENT '邮箱',
  Fangtx_phone VARCHAR(20) NOT NULL DEFAULT '' COMMENT '手机号',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id),
  UNIQUE KEY Fangtx_uk_username (Fangtx_username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_users (Fangtx_username, Fangtx_password, Fangtx_role, Fangtx_nickname, Fangtx_avatar_color, Fangtx_avatar, Fangtx_following, Fangtx_fans, Fangtx_likes, Fangtx_rescue, Fangtx_gold, Fangtx_balance, Fangtx_email, Fangtx_phone) VALUES
('fangtx', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'admin', '番茄书友', '#4a90d9', '', 1, 0, 0, 0, 0, 1.69, 'fangtx@example.com', '13800000001'),
('nightreader', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '夜读人', '#d94a4a', '', 28, 156, 892, 12, 340, 25.60, 'night@example.com', '13800000002'),
('tomato', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '一只番茄', '#e67e22', '', 12, 43, 210, 5, 120, 8.80, 'tomato@example.com', '13800000003'),
('booksea', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '书海拾贝', '#2ecc71', '', 56, 302, 1580, 31, 890, 66.30, 'booksea@example.com', '13800000004'),
('dramafan', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '追剧小分队', '#9b59b6', '', 9, 88, 430, 7, 210, 15.20, 'drama@example.com', '13800000005'),
('slacker', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '摸鱼看小说', '#3498db', '', 3, 21, 96, 2, 55, 3.40, 'slacker@example.com', '13800000006'),
('midnight', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '深夜书房', '#1abc9c', '', 41, 190, 1102, 24, 620, 48.90, 'midnight@example.com', '13800000007'),
('crazyreader', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '阅读狂魔', '#e74c3c', '', 77, 512, 2650, 43, 1500, 128.00, 'crazy@example.com', '13800000008'),
('FTX', 'scrypt$fangtx2026$7a58e8355205683d654c9bc82ae0338ed1218dd441a2460d7ed59fc0d30b588702b05c9c06510dc0a91b6b46b04ba8af80b53a0670b990b1247e0b9e6eaf7f26', 'user', '咩咩', '#4a90d9', 'images/tx.png', 12, 34, 56, 7, 88, 6.66, 'fangtianxiao@neu.com', '19741106845');
