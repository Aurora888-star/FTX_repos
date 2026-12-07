-- 姓名：FTX | 学号：24001010733 | 时间：2026-12-07 | 大模型：Tencent Hunyuan Hy
-- 番茄读书数据库导出（路径 A）：由本机 MySQL fangtx_reading 库 mysqldump 导出
-- 重建命令：mysql -u root -p < 24001010733-FTX.sql
-- MySQL dump 10.13  Distrib 8.0.30, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: fangtx_reading
-- ------------------------------------------------------
-- Server version	8.0.30

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `fangtx_reading`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `fangtx_reading` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `fangtx_reading`;

--
-- Table structure for table `fangtx_books`
--

DROP TABLE IF EXISTS `fangtx_books`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fangtx_books` (
  `Fangtx_id` int NOT NULL AUTO_INCREMENT,
  `Fangtx_title` varchar(100) NOT NULL COMMENT '书名',
  `Fangtx_author` varchar(60) NOT NULL COMMENT '作者',
  `Fangtx_category` varchar(30) NOT NULL COMMENT '分类',
  `Fangtx_cover_color` varchar(20) NOT NULL DEFAULT '#b52b25' COMMENT '封面主色',
  `Fangtx_cover_text` varchar(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  `Fangtx_cover_image` varchar(100) NOT NULL DEFAULT '' COMMENT '封面图片相对路径(images/x.jpg)',
  `Fangtx_chapter_count` int NOT NULL DEFAULT '0' COMMENT '总章节数',
  `Fangtx_status` varchar(20) NOT NULL DEFAULT '完结' COMMENT '连载状态',
  `Fangtx_heat` bigint NOT NULL DEFAULT '0' COMMENT '热度',
  `Fangtx_tags` varchar(120) NOT NULL DEFAULT '' COMMENT '标签',
  `Fangtx_description` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `Fangtx_create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Fangtx_id`)
) ENGINE=InnoDB AUTO_INCREMENT=25 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fangtx_books`
--

LOCK TABLES `fangtx_books` WRITE;
/*!40000 ALTER TABLE `fangtx_books` DISABLE KEYS */;
INSERT INTO `fangtx_books` VALUES (1,'十日终焉','杀虫队队员','悬疑脑洞','#8e1b1b','十日终焉','images/5.jpg',1496,'完结',9852000,'悬疑|无限流|高智','被关进神秘终焉之地，必须通过十二生肖设计的死亡游戏才能逃离。','2026-12-04 22:32:36'),(2,'我不是戏神','三九音域','都市异能','#b7332e','我不是戏神','images/4.jpg',1928,'完结',8720000,'都市|异能|热血','人间如一舞台，众生皆是戏子，我以凡人之身扮演诸神。','2026-12-04 22:32:36'),(3,'我以香火弑神','青云漫步','东方玄幻','#a8791f','我以香火弑神','images/3.jpg',489,'完结',7610000,'玄幻|香火|成神','香火不断，神位永存，且看凡人如何以香火凝聚神格。','2026-12-04 22:32:36'),(4,'罪名不朽','我爱吃猫片哇','悬疑推理','#1f4f6d','罪名不朽','images/2.jpg',386,'更新',6980000,'悬疑|推理|罪案','一桩尘封旧案牵出连环谜团，真相远比罪名更加沉重。','2026-12-04 22:32:36'),(5,'灵异复苏：永夜降临','夜色深处','灵异奇谈','#24425c','灵异复苏','images/20.jpg',1174,'更新',6320000,'灵异|复苏|恐怖','世界被永夜笼罩，诡异降临人间，唯有守夜人仍在抵抗。','2026-12-04 22:32:36'),(6,'惊悚游戏：开局加入游戏管理群','惊悚达人','悬疑脑洞','#7a1f1f','惊悚游戏','images/19.jpg',8768,'完结',8768000,'惊悚|游戏|无限流','误入惊悚游戏管理群，我竟然成了副本管理员。','2026-12-04 22:32:36'),(7,'死去的新娘','尸姐','悬疑·细糠','#3b2b5c','死去的新娘','images/18.jpg',852,'完结',8522000,'悬疑|情感|反转','婚礼当天新娘离奇失踪，所有宾客都声称从未见过她。','2026-12-04 22:32:36'),(8,'说了没修为，可他们老说我无敌','银色誓言','东方玄幻·修仙','#b52b25','说了没修为，可他们老说我无敌','images/22.jpg',638,'完结',6800000,'玄幻|修仙|微系统|搞笑','我叫林凡，现在很急，没修为，没计谋，没人脉的我被认成了圣地老祖','2026-12-05 12:29:20'),(9,'荒原狼','赫尔曼·黑塞','经典文学·出版','#4b3c6b','荒原狼','images/16.jpg',320,'完结',7900000,'经典|心理|成长','一个中年人在荒原狼的野性与人性之间挣扎，寻找真正的自我。','2026-12-04 22:32:36'),(10,'克林索尔的最后夏天','赫尔曼·黑塞','经典文学','#6b4a2f','最后夏天','images/15.jpg',180,'完结',7800000,'经典|治愈|夏日','画家克林索尔在生命最后的夏天里追逐艺术、自由与爱情。','2026-12-04 22:32:36'),(11,'无限：在暗黑童话里艰难求生','番茄作家','无限流','#2f4a3b','暗黑童话','images/6.jpg',1120,'更新',7700000,'无限|童话|求生','走进暗黑童话副本，只有在故事改写之前活下来才能离开。','2026-12-04 22:32:36'),(12,'慈航市','网络作家','都市异能','#2a4d6b','慈航市','images/14.jpg',760,'更新',7600000,'都市|异能|悬疑','一座被慈航航线笼罩的城市，每个人都在等待属于自己的渡船。','2026-12-04 22:32:36'),(13,'异兽迷城','彭湃','都市异能','#5c3a2f','异兽迷城','images/13.jpg',1450,'更新',7500000,'都市|异兽|热血','异兽入侵的城市里，觉醒者们守住最后的人间防线。','2026-12-04 22:32:36'),(14,'窄门','安德烈·纪德','经典文学','#3b4a6b','窄门','images/12.jpg',210,'完结',7400000,'经典|爱情|文学','两个年轻人在信仰与爱情之间，选择走向那扇窄门。','2026-12-04 22:32:36'),(15,'天蓝色的彼岸','艾力克斯·希尔','经典文学','#4a6b7a','天蓝色的彼岸','images/11.jpg',260,'完结',7300000,'经典|治愈|成长','一个男孩在天堂回望人间，学会告别与珍惜。','2026-12-04 22:32:36'),(16,'人间囚笼','悬疑作者','悬疑脑洞','#4a2b2b','人间囚笼','images/17.jpg',980,'更新',7200000,'悬疑|推理|囚笼','一栋楼里所有住户都失踪了，只剩下一个不断重复的夜晚。','2026-12-04 22:32:36'),(17,'百年孤独','加西亚·马尔克斯','经典文学','#6b5a2f','百年孤独','images/10.jpg',360,'完结',7100000,'经典|魔幻|家族','布恩迪亚家族七代人的兴衰，与无法摆脱的孤独。','2026-12-04 22:32:36'),(18,'请活到天明时分','阿一不是阿二','悬疑脑洞','#3a3f5c','活到天明','images/1.jpg',375,'更新',7000000,'悬疑|生存|求生','天亮之前，必须找到活下去的办法。','2026-12-04 22:32:36'),(19,'如果森林有童话','童话作者','出版','#3f5c46','森林童话','images/7.jpg',240,'完结',6900000,'出版|童话|治愈','一本写给成年人的森林童话，关于失去与重逢。','2026-12-04 22:32:36'),(20,'全球躲猫猫，到底谁才是诡异啊','油炸雪梨','悬疑脑洞','#4a3a5c','躲猫猫','images/8.jpg',680,'更新',6800000,'悬疑|规则|躲猫猫','全球进入躲猫猫游戏，躲藏者里混进了真正的诡异。','2026-12-04 22:32:36'),(21,'皮嫁骨！三世镜！天拜我！烂肉佛','玄幻作者','东方玄幻','#5c2f3b','皮嫁骨','images/9.jpg',1260,'更新',6700000,'玄幻|民俗|热血','皮嫁骨、三世镜，凡人借民俗邪物一步步登天。','2026-12-04 22:32:36'),(24,'玩家无响应','少吃亿点','无限流','#b52b25','玩家无响应','images/21.jpg',519,'完结',1750000,'都市高武|系统|无限流','白塔降临，全球开启死亡副本模式。绑定了无限模拟系统被迫在新手管刷了一千次的郑循表示：我已通关，精神良好','2026-12-04 22:50:05');
/*!40000 ALTER TABLE `fangtx_books` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fangtx_shelf_items`
--

DROP TABLE IF EXISTS `fangtx_shelf_items`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fangtx_shelf_items` (
  `Fangtx_id` int NOT NULL AUTO_INCREMENT,
  `Fangtx_username` varchar(50) NOT NULL DEFAULT '' COMMENT '所属登录账号',
  `Fangtx_book_id` int NOT NULL DEFAULT '0' COMMENT '关联书籍或短剧ID',
  `Fangtx_title` varchar(100) NOT NULL COMMENT '书架条目名称',
  `Fangtx_type` varchar(20) NOT NULL DEFAULT '阅读' COMMENT '类型：阅读/漫剧/出版',
  `Fangtx_progress` varchar(50) NOT NULL DEFAULT '' COMMENT '阅读进度',
  `Fangtx_status_badge` varchar(20) NOT NULL DEFAULT '' COMMENT '角标：完结/更新/爆款/漫剧',
  `Fangtx_cover_color` varchar(20) NOT NULL DEFAULT '#b52b25' COMMENT '封面主色',
  `Fangtx_cover_text` varchar(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  `Fangtx_update_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Fangtx_id`),
  KEY `Fangtx_idx_shelf_username` (`Fangtx_username`,`Fangtx_id`)
) ENGINE=InnoDB AUTO_INCREMENT=59 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fangtx_shelf_items`
--

LOCK TABLES `fangtx_shelf_items` WRITE;
/*!40000 ALTER TABLE `fangtx_shelf_items` DISABLE KEYS */;
INSERT INTO `fangtx_shelf_items` VALUES (4,'FTX',3,'我以香火弑神','阅读','已读完','完结','#a8791f','香火弑神','2026-12-04 22:32:36'),(5,'FTX',4,'罪名不朽','阅读','88章未读','更新','#1f4f6d','罪名不朽','2026-12-04 22:32:36'),(8,'FTX',5,'规则怪谈','漫剧','更新至88集','爆款','#6b1f1f','怪谈七本神作','2026-12-04 22:32:36'),(10,'FTX',18,'请活到天明时分','阅读','69章/375章','更新','#3a3f5c','活到天明','2026-12-04 22:32:36'),(11,'FTX',19,'如果森林有童话','出版','已读完','完结','#3f5c46','森林童话','2026-12-04 22:32:36'),(13,'FTX',21,'皮嫁骨！三世镜！天拜我！烂肉佛','阅读','34章未读','更新','#5c2f3b','皮嫁骨','2026-12-04 22:32:36'),(18,'FTX',17,'百年孤独','出版','未读','出版','#6b5a2f','百年孤独','2026-12-04 22:32:36'),(19,'FTX',1,'根本没有这种副本','漫剧','更新至166集','爆款','#4a3b34','根本没有这种副本','2026-12-04 22:32:36'),(20,'FTX',2,'阴差上岸：鬼公交带我学成KPI','漫剧','更新至120集','漫剧','#1f3d35','阴差上岸','2026-12-04 22:32:36'),(22,'FTX',2,'我不是戏神','阅读','1章/1928章','完结','#b7332e','我不是戏神','2026-12-05 14:42:58'),(27,'FTX',1,'十日终焉','阅读','1章/1496章','完结','#8e1b1b','十日终焉','2026-12-05 17:10:18'),(44,'FTX',20,'全球躲猫猫，到底谁才是诡异啊','阅读','105章未读','更新','#4a3a5c','躲猫猫','2026-12-05 17:56:58'),(45,'FTX',10,'克林索尔的最后夏天','出版','未读','出版','#6b4a2f','最后夏天','2026-12-05 17:56:58'),(53,'fangtx',1,'十日终焉','阅读','1章/1496章','完结','#8e1b1b','十日终焉','2026-12-05 18:31:27'),(54,'fangtx',2,'阴差上岸：鬼公交带我学成KPI','漫剧','更新至120集','漫剧','#1f3d35','阴差上岸','2026-12-05 18:31:37'),(55,'fangtx',10,'克林索尔的最后夏天','阅读','1章/180章','完结','#6b4a2f','最后夏天','2026-12-05 18:31:46'),(56,'fangtx',11,'无限：在暗黑童话里艰难求生','阅读','1章/1120章','更新','#2f4a3b','暗黑童话','2026-12-05 18:31:49'),(57,'fangtx',1,'根本没有这种副本','漫剧','更新至166集','漫剧','#4a3b34','根本没有这种副本','2026-12-05 18:32:02'),(58,'FTX',11,'无限：在暗黑童话里艰难求生','阅读','1章/1120章','更新','#2f4a3b','暗黑童话','2026-12-06 22:07:10');
/*!40000 ALTER TABLE `fangtx_shelf_items` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fangtx_shortplays`
--

DROP TABLE IF EXISTS `fangtx_shortplays`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fangtx_shortplays` (
  `Fangtx_id` int NOT NULL AUTO_INCREMENT,
  `Fangtx_title` varchar(100) NOT NULL COMMENT '剧名',
  `Fangtx_episodes` int NOT NULL DEFAULT '0' COMMENT '总集数',
  `Fangtx_heat` bigint NOT NULL DEFAULT '0' COMMENT '热度',
  `Fangtx_viewers` bigint NOT NULL DEFAULT '0' COMMENT '在看人数',
  `Fangtx_tag` varchar(20) NOT NULL DEFAULT '漫剧' COMMENT '标签',
  `Fangtx_tags` varchar(120) NOT NULL DEFAULT '漫剧',
  `Fangtx_cover_color` varchar(20) NOT NULL DEFAULT '#3d4a5c' COMMENT '封面主色',
  `Fangtx_cover_text` varchar(30) NOT NULL DEFAULT '' COMMENT '封面短标题',
  `Fangtx_cover_image` varchar(100) NOT NULL DEFAULT '' COMMENT '封面图片相对路径',
  `Fangtx_description` varchar(255) NOT NULL DEFAULT '' COMMENT '简介',
  `Fangtx_create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Fangtx_id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fangtx_shortplays`
--

LOCK TABLES `fangtx_shortplays` WRITE;
/*!40000 ALTER TABLE `fangtx_shortplays` DISABLE KEYS */;
INSERT INTO `fangtx_shortplays` VALUES (1,'根本没有这种副本',166,21000000,2566000,'爆款','漫剧|爆款','#4a3b34','根本没有这种副本','images/23.jpg','林照意外觉醒只能道出真相的能力，却发现世界根本不存在这种副本。','2026-12-04 22:32:36'),(2,'阴差上岸：鬼公交带我学成KPI',120,43300000,5100000,'漫剧','漫剧','#1f3d35','阴差上岸','images/24.jpg','午夜末班公交載着特殊乘客，我在阴间完成了人生第一份KPI。','2026-12-04 22:32:36'),(3,'全家都是我捡回来的',98,46010000,4820000,'上新','漫剧|上新','#4a3a52','全家都是我捡回来的','images/25.jpg','一次善心捡回四个人，没想到他们个个身怀绝技。','2026-12-04 22:32:36'),(4,'我说不出口的，都是假话',166,42560000,4256000,'上新','漫剧|上新','#3d4a5c','都是假话','images/26.jpg','林照意外觉醒只能说假话的能力，真话却永远说不出口。','2026-12-04 22:32:36'),(5,'规则怪谈',88,38900000,3670000,'AI','漫剧|AI','#6b1f1f','怪谈七本神作','images/27.jpg','七本规则怪谈神作同台竞技，不服来辩。','2026-12-04 22:32:36'),(6,'重生之我在废土摆摊',72,21000000,1890000,'热播','漫剧|热播','#5c4a1f','废土摆摊','images/28.jpg','重生在废土世界，我靠摆摊一步步建立起自己的商业帝国。','2026-12-04 22:32:36'),(7,'我在深宫当仵作',105,19800000,1750000,'漫剧','漫剧','#3b2f5c','深宫仵作','images/29.jpg','一介仵作深入深宫，以尸骨为证揭开惊天谜案。','2026-12-04 22:32:36'),(8,'夜行档案：第七个人',64,17500000,1520000,'完结','漫剧|完结','#1f354a','第七个人','images/30.jpg','档案室第七个档案管理者的身份，成了所有谜题的答案。','2026-12-04 22:32:36'),(9,'我正在看的小说活了',132,15200000,1310000,'上新','漫剧|上新','#4a2f3b','小说活了','images/31.jpg','书页翻动之间，小说人物竟然穿透次元壁来到现实。','2026-12-04 22:32:36');
/*!40000 ALTER TABLE `fangtx_shortplays` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fangtx_users`
--

DROP TABLE IF EXISTS `fangtx_users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `fangtx_users` (
  `Fangtx_id` int NOT NULL AUTO_INCREMENT,
  `Fangtx_username` varchar(50) NOT NULL COMMENT '登录账号',
  `Fangtx_password` varchar(255) NOT NULL COMMENT 'scrypt加密后的密码',
  `Fangtx_role` varchar(20) NOT NULL DEFAULT 'user' COMMENT '角色：user普通用户/admin管理员',
  `Fangtx_nickname` varchar(60) NOT NULL COMMENT '昵称',
  `Fangtx_avatar_color` varchar(20) NOT NULL DEFAULT '#4a90d9' COMMENT '头像底色',
  `Fangtx_avatar` varchar(255) NOT NULL DEFAULT '' COMMENT '头像图片路径（images/...），空值用默认头像',
  `Fangtx_following` int NOT NULL DEFAULT '0' COMMENT '关注数',
  `Fangtx_fans` int NOT NULL DEFAULT '0' COMMENT '粉丝数',
  `Fangtx_likes` int NOT NULL DEFAULT '0' COMMENT '获赞数',
  `Fangtx_rescue` int NOT NULL DEFAULT '0' COMMENT '拯救书荒数',
  `Fangtx_gold` int NOT NULL DEFAULT '0' COMMENT '金币',
  `Fangtx_balance` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '余额(元)',
  `Fangtx_email` varchar(100) NOT NULL DEFAULT '' COMMENT '邮箱',
  `Fangtx_phone` varchar(20) NOT NULL DEFAULT '' COMMENT '手机号',
  `Fangtx_create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`Fangtx_id`),
  UNIQUE KEY `Fangtx_uk_username` (`Fangtx_username`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fangtx_users`
--

LOCK TABLES `fangtx_users` WRITE;
/*!40000 ALTER TABLE `fangtx_users` DISABLE KEYS */;
INSERT INTO `fangtx_users` VALUES (1,'fangtx','scrypt$1613e0fd0c217c2b19a54e2e$efc76a522d4e9a617c975c0b9ae9ace3b49cc5016b925b231b5b2e65a27d71a12c147678aabc61f951a212f1d3988be45f475236f697636f56274b2040c98330','admin','番茄书友','#4a90d9','images/tx2.png',1,0,0,0,0,1.69,'fangtx@example.com','13800000001','2026-12-04 22:32:36'),(2,'nightreader','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','夜读人','#d94a4a','',28,156,892,12,340,25.60,'night@example.com','13800000002','2026-12-04 22:32:36'),(3,'tomato','scrypt$1bea9926f947b98949595ba8$b0537ca43c13959fe24eb75dce17b6e82816033a4825775585e24c6469b6ec4443497c8e6e440ba00dde52fbedaa4113c2363635347028ea093e2f05fd1ba0a1','user','一只番茄','#e67e22','',12,43,210,5,120,8.80,'tomato@example.com','13800000003','2026-12-04 22:32:36'),(4,'booksea','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','书海拾贝','#2ecc71','',56,302,1580,31,890,66.30,'booksea@example.com','13800000004','2026-12-04 22:32:36'),(5,'dramafan','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','追剧小分队','#9b59b6','',9,88,430,7,210,15.20,'drama@example.com','13800000005','2026-12-04 22:32:36'),(6,'slacker','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','摸鱼看小说','#3498db','',3,21,96,2,55,3.40,'slacker@example.com','13800000006','2026-12-04 22:32:36'),(7,'midnight','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','深夜书房','#1abc9c','',41,190,1102,24,620,48.90,'midnight@example.com','13800000007','2026-12-04 22:32:36'),(8,'crazyreader','scrypt$fangtx2026$a79c3ff9902ecac66c1459d0f16c2e5dcfb6abca1c8f65ee0a730c2cb6827201af7045001ab2a4b3731c09c2421ada32e31b6383e1b7570ce409f00f4d9c4da1','user','阅读狂魔','#e74c3c','',77,512,2650,43,1500,128.00,'crazy@example.com','13800000008','2026-12-04 22:32:36'),(9,'FTX','scrypt$9e3861ec0cbe54ebc4d1f222$25dbaa380226c12bc1d22b8b7d9df6ea404b117ca30575dad73181c59022bf454677a607f30b4f9495f9953629417676acaad5e2f1e90fa680cde71a726254c0','admin','咩咩','#4a90d9','images/tx.png',12,34,56,7,88,6.66,'fangtianxiao@neu.com','19741106845','2026-12-04 22:32:36');
/*!40000 ALTER TABLE `fangtx_users` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-07 21:24:16
