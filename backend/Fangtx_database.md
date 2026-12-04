<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy -->

# Fangtx_database.md — 数据库变更记录（追加写入，禁止覆盖）

> 说明：本文件按执行顺序记录全部建库、建表与测试数据 INSERT 语句。仅凭本文件即可在新机器上完整重建数据库。
> 执行方式：`mysql -uroot -p < backend/Fangtx_database.md` 中 SQL 部分，或先复制为 .sql 文件后执行。

## 2026-11-30 14:40:00 初始化数据库：创建 4 张表并各插入不少于 8 条业务测试数据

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
  Fangtx_chapter_count INT NOT NULL DEFAULT 0 COMMENT '总章节数',
  Fangtx_status VARCHAR(20) NOT NULL DEFAULT '完结' COMMENT '连载状态',
  Fangtx_heat BIGINT NOT NULL DEFAULT 0 COMMENT '热度',
  Fangtx_tags VARCHAR(120) NOT NULL DEFAULT '' COMMENT '标签',
  Fangtx_description VARCHAR(255) NOT NULL DEFAULT '' COMMENT '简介',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_books (Fangtx_title, Fangtx_author, Fangtx_category, Fangtx_cover_color, Fangtx_cover_text, Fangtx_chapter_count, Fangtx_status, Fangtx_heat, Fangtx_tags, Fangtx_description) VALUES
('十日终焉', '杀虫队队员', '悬疑脑洞', '#8e1b1b', '十日终焉', 1496, '完结', 9852000, '悬疑|无限流|高智', '被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。'),
('我不是戏神', '三九音域', '都市异能', '#b7332e', '我不是戏神', 1928, '完结', 8720000, '都市|异能|热血', '人间如一舞台，众生皆是戏子，我以凡人之身扮演诸神。'),
('我以香火弑神', '青云漫步', '东方玄幻', '#a8791f', '我以香火弑神', 489, '完结', 7610000, '玄幻|香火|成神', '香火不断，神位永存，且看凡人如何以香火凝聚神格。'),
('罪名不朽', '黑山老鬼', '悬疑推理', '#1f4f6d', '罪名不朽', 386, '更新', 6980000, '悬疑|推理|罪案', '一桩尘封旧案牵出连环谜团，真相远比罪名更加沉重。'),
('灵异复苏：永夜降临', '夜色深处', '灵异奇谈', '#24425c', '灵异复苏', 1174, '更新', 6320000, '灵异|复苏|恐怖', '世界被永夜笼罩，诡异降临人间，唯有守夜人仍在抵抗。'),
('你们拜正神啊，拜我一个邪神干', '番茄作家', '都市高武', '#6b2d8f', '拜我邪神', 8892, '更新', 8892000, '高武|搞笑|轻松', '别人拜正神，我只能拜邪神，没想到邪神居然真的显灵了。'),
('惊悚游戏：开局加入游戏管理群', '惊悚达人', '悬疑脑洞', '#7a1f1f', '惊悚游戏', 8768, '完结', 8768000, '惊悚|游戏|无限流', '误入惊悚游戏管理群，我竟然成了副本管理员。'),
('死去的新娘', '细糠', '悬疑情感', '#3b2b5c', '死去的新娘', 852, '完结', 8522000, '悬疑|情感|反转', '婚礼当天新娘离奇失踪，所有宾客都声称从未见过她。'),
('灵魂缓刑', '细糠', '悬疑脑洞', '#2f4858', '灵魂缓刑', 847, '完结', 8477000, '悬疑|脑洞|治愈', '死后七日缓刑，我必须找到自己死亡的真正原因。'),
('无限：我的话里藏诡', '细糠', '无限流', '#5c2a2a', '话里藏诡', 966, '更新', 8100000, '无限|诡秘|解谜', '每一句话都可能是线索，也可能是致命的陷阱。');

-- 2. 短剧/漫剧表
DROP TABLE IF EXISTS Fangtx_shortplays;
CREATE TABLE Fangtx_shortplays (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_title VARCHAR(100) NOT NULL COMMENT '剧名',
  Fangtx_episodes INT NOT NULL DEFAULT 0 COMMENT '总集数',
  Fangtx_heat BIGINT NOT NULL DEFAULT 0 COMMENT '热度',
  Fangtx_viewers BIGINT NOT NULL DEFAULT 0 COMMENT '在看人数',
  Fangtx_tag VARCHAR(20) NOT NULL DEFAULT '漫剧' COMMENT '标签',
  Fangtx_cover_color VARCHAR(20) NOT NULL DEFAULT '#3d4a5c' COMMENT '封面主色',
  Fangtx_cover_text VARCHAR(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  Fangtx_description VARCHAR(255) NOT NULL DEFAULT '' COMMENT '简介',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_shortplays (Fangtx_title, Fangtx_episodes, Fangtx_heat, Fangtx_viewers, Fangtx_tag, Fangtx_cover_color, Fangtx_cover_text, Fangtx_description) VALUES
('根本没有这种副本', 166, 21000000, 2566000, '爆款', '#4a3b34', '根本没有这种副本', '林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。'),
('阴差上岸：鬼公交带我学成KPI', 120, 43300000, 5100000, '漫剧', '#1f3d35', '阴差上岸', '午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。'),
('全家都是我捡回来的', 98, 46010000, 4820000, '上新', '#4a3a52', '全家都是我捡回来的', '一次善心捡回四个人，没想到他们个个身怀绝技。'),
('我说不出口的，都是假话', 166, 42560000, 4256000, '上新', '#3d4a5c', '都是假话', '林照意外觉醒只能说假话的能力，真话却永远说不出口。'),
('规则怪谈：这七本神作不服来辩', 88, 38900000, 3670000, 'AI', '#6b1f1f', '怪谈七本神作', '七本规则怪谈神作同台竞技，不服来辩。'),
('重生之我在废土摆摊', 72, 21000000, 1890000, '热播', '#5c4a1f', '废土摆摊', '重生在废土世界，我靠摆摊一步步建立起自己的商业帝国。'),
('我在深宫当仵作', 105, 19800000, 1750000, '漫剧', '#3b2f5c', '深宫仵作', '一介仵作深入深宫，以尸骨为证揭开惊天谜案。'),
('夜行档案：第七个人', 64, 17500000, 1520000, '完结', '#1f354a', '第七个人', '档案室第七个档案管理者的身份，成了所有谜题的答案。'),
('我正在看的小说活了', 132, 15200000, 1310000, '上新', '#4a2f3b', '小说活了', '书页翻动之间，小说人物竟然穿透次元壁来到现实。');

-- 3. 书架表
DROP TABLE IF EXISTS Fangtx_shelf_items;
CREATE TABLE Fangtx_shelf_items (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_book_id INT NOT NULL DEFAULT 0 COMMENT '关联书籍或短剧ID',
  Fangtx_title VARCHAR(100) NOT NULL COMMENT '书架条目名称',
  Fangtx_type VARCHAR(20) NOT NULL DEFAULT '阅读' COMMENT '类型：阅读/漫剧/出版',
  Fangtx_progress VARCHAR(50) NOT NULL DEFAULT '' COMMENT '阅读进度',
  Fangtx_status_badge VARCHAR(20) NOT NULL DEFAULT '' COMMENT '角标：完结/更新/爆款/漫剧',
  Fangtx_cover_color VARCHAR(20) NOT NULL DEFAULT '#b52b25' COMMENT '封面主色',
  Fangtx_cover_text VARCHAR(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  Fangtx_update_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_shelf_items (Fangtx_book_id, Fangtx_title, Fangtx_type, Fangtx_progress, Fangtx_status_badge, Fangtx_cover_color, Fangtx_cover_text) VALUES
(1, '十日终焉', '阅读', '1章/1496章', '完结', '#8e1b1b', '十日终焉'),
(2, '我不是戏神', '阅读', '1章/1928章', '完结', '#b7332e', '我不是戏神'),
(3, '漫剧合集', '漫剧', '共6部', '漫剧', '#2f3a4a', '漫剧合集'),
(4, '我以香火弑神', '阅读', '1章/489章', '完结', '#a8791f', '香火弑神'),
(5, '罪名不朽', '阅读', '88章未读', '更新', '#1f4f6d', '罪名不朽'),
(6, '灵异复苏，永夜降临', '阅读', '1章/1174章', '更新', '#24425c', '灵异复苏'),
(4, '我说不出口的，都是假话', '漫剧', '更新至32集', '爆款', '#3d4a5c', '都是假话'),
(5, '规则怪谈除这七本神作', '漫剧', '更新至18集', '爆款', '#6b1f1f', '怪谈七本'),
(6, '你们拜正神啊', '阅读', '24章/8892章', '更新', '#6b2d8f', '拜我邪神');

-- 4. 用户表
DROP TABLE IF EXISTS Fangtx_users;
CREATE TABLE Fangtx_users (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_nickname VARCHAR(60) NOT NULL COMMENT '昵称',
  Fangtx_avatar_color VARCHAR(20) NOT NULL DEFAULT '#4a90d9' COMMENT '头像底色',
  Fangtx_following INT NOT NULL DEFAULT 0 COMMENT '关注数',
  Fangtx_fans INT NOT NULL DEFAULT 0 COMMENT '粉丝数',
  Fangtx_likes INT NOT NULL DEFAULT 0 COMMENT '获赞数',
  Fangtx_rescue INT NOT NULL DEFAULT 0 COMMENT '拯救书荒数',
  Fangtx_gold INT NOT NULL DEFAULT 0 COMMENT '金币',
  Fangtx_balance DECIMAL(10,2) NOT NULL DEFAULT 0.00 COMMENT '余额(元)',
  Fangtx_create_time DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (Fangtx_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO Fangtx_users (Fangtx_nickname, Fangtx_avatar_color, Fangtx_following, Fangtx_fans, Fangtx_likes, Fangtx_rescue, Fangtx_gold, Fangtx_balance) VALUES
('喜欢三弦琴的游坦之', '#4a90d9', 1, 0, 0, 0, 0, 1.69),
('夜读人', '#d94a4a', 28, 156, 892, 12, 340, 25.60),
('一只番茄', '#e67e22', 12, 43, 210, 5, 120, 8.80),
('书海拾贝', '#2ecc71', 56, 302, 1580, 31, 890, 66.30),
('追剧小分队', '#9b59b6', 9, 88, 430, 7, 210, 15.20),
('摸鱼看小说', '#3498db', 3, 21, 96, 2, 55, 3.40),
('深夜书房', '#1abc9c', 41, 190, 1102, 24, 620, 48.90),
('阅读狂魔', '#e74c3c', 77, 512, 2650, 43, 1500, 128.00);

---

## 2026-12-04 用户表升级（登录注册 / 加密密码 / 角色鉴权）

> 为支持实验指导书要求的登录注册、登录态保持与后台鉴权，对 `Fangtx_users` 增加登录字段。以下语句按执行顺序追加；`Fangtx_init.sql` 已同步为最终结构，新机器可直接执行该脚本重建。

### 方案 A：已有数据库就地升级

```sql
USE fangtx_reading;

ALTER TABLE Fangtx_users
  ADD COLUMN Fangtx_username VARCHAR(50) NOT NULL DEFAULT '' COMMENT '登录账号' AFTER Fangtx_id,
  ADD COLUMN Fangtx_password VARCHAR(255) NOT NULL DEFAULT '' COMMENT 'scrypt加密密码' AFTER Fangtx_username,
  ADD COLUMN Fangtx_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：user/admin' AFTER Fangtx_password,
  ADD COLUMN Fangtx_email VARCHAR(100) NOT NULL DEFAULT '' COMMENT '邮箱',
  ADD COLUMN Fangtx_phone VARCHAR(20) NOT NULL DEFAULT '' COMMENT '手机号',
  ADD UNIQUE KEY Fangtx_uk_username (Fangtx_username);

-- 为原有 8 条测试数据补齐账号与加密密码（统一测试密码 123456）
UPDATE Fangtx_users SET Fangtx_username='fangtx', Fangtx_role='admin', Fangtx_password='scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1' WHERE Fangtx_id=1;
UPDATE Fangtx_users SET Fangtx_username='nightreader' WHERE Fangtx_id=2;
UPDATE Fangtx_users SET Fangtx_username='tomato' WHERE Fangtx_id=3;
UPDATE Fangtx_users SET Fangtx_username='booksea' WHERE Fangtx_id=4;
UPDATE Fangtx_users SET Fangtx_username='dramafan' WHERE Fangtx_id=5;
UPDATE Fangtx_users SET Fangtx_username='slacker' WHERE Fangtx_id=6;
UPDATE Fangtx_users SET Fangtx_username='midnight' WHERE Fangtx_id=7;
UPDATE Fangtx_users SET Fangtx_username='crazyreader' WHERE Fangtx_id=8;
UPDATE Fangtx_users SET Fangtx_password='scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1' WHERE Fangtx_id BETWEEN 1 AND 8;
```

### 方案 B：按最终结构完整重建用户表（推荐）

```sql
USE fangtx_reading;

DROP TABLE IF EXISTS Fangtx_users;
CREATE TABLE Fangtx_users (
  Fangtx_id INT NOT NULL AUTO_INCREMENT,
  Fangtx_username VARCHAR(50) NOT NULL COMMENT '登录账号',
  Fangtx_password VARCHAR(255) NOT NULL COMMENT 'scrypt加密后的密码',
  Fangtx_role VARCHAR(20) NOT NULL DEFAULT 'user' COMMENT '角色：user普通用户/admin管理员',
  Fangtx_nickname VARCHAR(60) NOT NULL COMMENT '昵称',
  Fangtx_avatar_color VARCHAR(20) NOT NULL DEFAULT '#4a90d9' COMMENT '头像底色',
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

INSERT INTO Fangtx_users (Fangtx_username, Fangtx_password, Fangtx_role, Fangtx_nickname, Fangtx_avatar_color, Fangtx_following, Fangtx_fans, Fangtx_likes, Fangtx_rescue, Fangtx_gold, Fangtx_balance, Fangtx_email, Fangtx_phone) VALUES
('fangtx', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'admin', '喜欢三弦琴的游坦之', '#4a90d9', 1, 0, 0, 0, 0, 1.69, 'fangtx@example.com', '13800000001'),
('nightreader', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '夜读人', '#d94a4a', 28, 156, 892, 12, 340, 25.60, 'night@example.com', '13800000002'),
('tomato', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '一只番茄', '#e67e22', 12, 43, 210, 5, 120, 8.80, 'tomato@example.com', '13800000003'),
('booksea', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '书海拾贝', '#2ecc71', 56, 302, 1580, 31, 890, 66.30, 'booksea@example.com', '13800000004'),
('dramafan', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '追剧小分队', '#9b59b6', 9, 88, 430, 7, 210, 15.20, 'drama@example.com', '13800000005'),
('slacker', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '摸鱼看小说', '#3498db', 3, 21, 96, 2, 55, 3.40, 'slacker@example.com', '13800000006'),
('midnight', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '深夜书房', '#1abc9c', 41, 190, 1102, 24, 620, 48.90, 'midnight@example.com', '13800000007'),
('crazyreader', 'scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1', 'user', '阅读狂魔', '#e74c3c', 77, 512, 2650, 43, 1500, 128.00, 'crazy@example.com', '13800000008');
```

> 哈希说明：`scrypt$盐$哈希`，测试密码统一为 `123456`。注册接口使用随机盐重新计算；管理员账号为 `fangtx / 123456`。
