<!-- 姓名：FTX | 学号：24001010733 | 时间：2026-11-30 | 大模型：Tencent Hunyuan Hy -->

# Fangtx_prompt.md — AI 开发指令记录（追加写入）

| 时间 | 提示词全文 | 大模型名称 |
| --- | --- | --- |
| 2026-11-30 14:35:00 | 请初始化本项目：<br>1、 git init + .gitignore（排除 node_modules、.env）+ 首次提交<br>2、按 AGENTS.md 规则创建前后端目录骨架、安装依赖、<br>3、创建前端首页index.html，包括姓名FTX、学号24001010733、项目名称：番茄读书、项目类别：模仿，所有完成的html页面的超链接。有canvas背景动画。主体是页面链接导航。页面美观。<br>4、创建readme.md，在根目录下，包括学号、姓名。@image#1:4d28776386d8a7086dc3fe3abdbc6d84_compress.jpg @image#2:2e5665eaff60d9b38ebc7ab45638dce9_compress.jpg @image#3:c7d48076e92a770b93a3c1eec13d7a1a_compress.jpg @image#4:dd2414177d3b173e53171a8fb6546a3b_compress.jpg @image#5:6f9015c00780d1de6c0021f8651eff0a_compress.jpg 参考这几个页面，但是我不要赚钱模块的，所以就是底部导航栏一共四块 | Tencent Hunyuan Hy |
| 2026-11-30 14:52:27 | @image#1:Clipboard_Screenshot.png 这块去掉（圈出的是「我的」页面中的金币/余额/微信提现/福利卡片） | Tencent Hunyuan Hy |
| 2026-12-03 13:19:37 | @\"D:/汇报作业/高级网页设计/三级项目/高级网页设计I 三级项目实验指导书.docx\" 我的主题是番茄阅读，仿照如下手机已有的应用来做，先给我完成首页部分的内容吧，然后赚钱部分的不要 @image#1:4d28776386d8a7086dc3fe3abdbc6d84_compress.jpg（截图为番茄小说移动端首页：状态栏、搜索、推荐/小说/听书等频道、推荐榜双列、热门漫剧卡片、底部四栏导航） | Tencent Hunyuan Hy |
| 2026-12-03 14:00:07 | @image#1:Clipboard_Screenshot.png 这里不要写我名，写个FTX就行（Gitee README 基本信息表中的姓名改为 FTX） | Tencent Hunyuan Hy |
| 2026-12-03 14:34:34 | 创建技能 skill：提交到 GitHub，将本项目提交 commit 并 push 到 https://github.com/Aurora888-star/FTX_repos，使用已设置公钥ssh-ed25519_thpr。 | Tencent Hunyuan Hy |
| 2026-12-03 14:43:04 | 创建技能 skill：提交到 GitHub，将本项目提交 commit 并 push 到 https://github.com/Aurora888-star/FTX_repos.git，使用已设置公钥ssh-ed25519_thpr。 | Tencent Hunyuan Hy |
| 2026-12-03 14:44:29 | 推吧，用这个技能把 D:/Gw_thrpr 推到 GitHub | Tencent Hunyuan Hy |
| 2026-12-04 10:35:00 | @"D:/汇报作业/高级网页设计/三级项目/高级网页设计I 三级项目实验指导书.docx" 按照这个指导书，把代码在原有基础上做改进，使我的项目贴合指导书要求。产出：逐条对比评分标准，列出页面不足 8 页、无登录注册、无后台管理、无搜索/统计接口、无 LLM 调用、无 canvas 动画等差距，形成改造清单。 | Tencent Hunyuan Hy |
| 2026-12-04 10:50:00 | 根据指导书第 6 条与第 11 条要求，扩展 Fangtx_users 表增加登录账号、scrypt 加密密码与角色字段；新增统一响应工具、token 签发校验中间件与 401 拦截；无数据库配置时自动降级到内置种子数据。产出：Fangtx_response.js、Fangtx_auth.js、Fangtx_authMiddleware.js、Fangtx_seed.js、.env.example，并修改 Fangtx_db.js 与 Fangtx_init.sql。 | Tencent Hunyuan Hy |
| 2026-12-04 11:00:00 | 按指导书第 4、6、7、8、14 条实现完整接口：书籍/短剧列表、详情、搜索与分页，注册、登录、当前用户，书架更新，AI 智能推荐，后台三实体 CRUD 与统计接口。产出：各 model/controller/routes 扩充，新增 Fangtx_adminRoutes.js、Fangtx_aiRoutes.js、Fangtx_statController.js、Fangtx_aiController.js；接口自测发现搜索漏匹配分类字段并修复。 | Tencent Hunyuan Hy |
| 2026-12-04 11:15:00 | 补齐前台页面到不少于 8 页：新增 list.html、detail.html、search.html、login.html、register.html、ai.html、about.html，详情页通过 URLSearchParams 解析 id；新增 admin.html 后台管理（鉴权拦截、SVG 图表、三实体 CRUD）。产出：7 个前台页面 + 1 个后台页面及对应 JS。 | Tencent Hunyuan Hy |
| 2026-12-04 11:25:00 | 按指导书第 5、9 条补齐动画与交互：首页增加 canvas 粒子背景、榜单可跳转详情；公共 JS 增加 token 保持与 401 拦截、分页组件、表单校验、搜索历史与返回顶部。产出：Fangtx_common.js、Fangtx_index.js、Fangtx_list.css 等样式与脚本更新。 | Tencent Hunyuan Hy |
| 2026-12-04 11:35:00 | 按指导书阶段 7 更新过程文档：追加接口文档与数据库变更 SQL，更新 README 页面清单和运行步骤，完善 AI 能力说明。产出：Fangtx_interface.md、Fangtx_database.md、readme.md、Fangtx_prompt.md。 | Tencent Hunyuan Hy |
| 2026-12-04 11:40:00 | 个人中心改造：把头像换成 frontend/images/tx.png；未登录显示“未登录”，登录后从 /api/user/me 读取真实昵称，ID 保持 24001010733 不变；点击头像区跳转新建 profile-detail.html，展示昵称、ID、手机号、邮箱、用户名等真实注册数据；功能入口把“我的订单/我的预约”改为“我的下载/我的点赞”。产出：profile.html、profile.js、profile-detail.html、Fangtx_profileDetail.js、Fangtx_pages.css。 | Tencent Hunyuan Hy |
| 2026-12-04 11:42:00 | 去掉首页状态栏里来源不明的“取货中 15:10”灵动岛胶囊及其专用样式；随后按指导书核查后端路径，确认为路径 A 目标（Node.js + Express + MySQL），当前处于 seed-fallback 运行态，待提供本机 MySQL 凭据后导入 Fangtx_init.sql 并切换。 | Tencent Hunyuan Hy |
| 2026-12-04 12:35:00 | 扩充书城推荐书单：新增荒原狼、克林索尔的最后夏天、无限：在暗黑童话里艰难求生、慈航市、异兽迷城、窄门、天蓝色的彼岸、人间囚笼、百年孤独共 9 本，写入种子数据、建表 SQL、数据库文档与前端降级数据；书城推荐榜改为展示全部书籍且每条可点击进详情。 | Tencent Hunyuan Hy |
| 2026-12-04 12:38:00 | 调整书架：新增请活到天明时分（69章/375章）、如果森林有童话（已读完，出版分类）、全球躲猫猫（105章未读）、皮嫁骨（34章未读）；把我以香火弑神改为已读完，从书架移除灵异复苏：永夜降临；书架默认展开全部，条目可点击进详情。 | Tencent Hunyuan Hy |
| 2026-12-04 19:06:00 | 全被你改毁了，你给我把项目退回到上传GitHub的那版。产出：完整备份后 reset --hard 到 21a4041，工作区 clean。 | Tencent Hunyuan Hy |
| 2026-12-04 19:43:00 | 推荐榜一行四本、一页八本、左右滑动查看完整排名，且 index 只是壳、榜单统一在 bookstore 实现。产出：Fangtx_pages.css 横向分页网格、bookstore.html 滑动提示、Fangtx_bookstore.js 滚动复位；首页榜单替换为跳转书城的入口卡片。 | Tencent Hunyuan Hy |
| 2026-12-04 20:14:00 | FTX 账号登录不上，补齐账号数据并保证新注册资料持久化以便下次登录。产出：Fangtx_common.js 本地用户库（localStorage）、Fangtx_seed.js 与 Fangtx_init.sql 写入 FTX/scrypt 账号、登录页提示与缓存版本。 | Tencent Hunyuan Hy |
| 2026-12-04 20:19:00 | 把仪表盘和书籍详情页做好，数据必须真实获取。产出：由后端种子生成前端真实数据集 Fangtx_seedData.js，仪表盘现场统计 21/9/9/18 与两张柱状图，详情页按 id 查真实书籍并渲染目录与相关推荐。 | Tencent Hunyuan Hy |
| 2026-12-04 20:29:00 | 加入书架不能是摆设按钮：已在书架显示已加入书架，未加入才显示加入书架，点击可加入、再点可移出，要真实生效。产出：Fangtx_common.js 统一可持久化本地书架库、详情页按钮状态切换与即时生效、书架页共用同一份数据、Fangtx_pages.css 已加入状态样式。 | Tencent Hunyuan Hy |
| 2026-12-04 20:34:48 | 现在把这个项目传到github上，项目地址：https://github.com/Aurora888-star/FTX_repos.git | Tencent Hunyuan Hy |
| 2026-12-04 20:52:00 | 短剧页首屏调整：一屏刚好囊括播放器、书名热评与观看完整漫剧按钮，上方不留大片空白。产出：Fangtx_pages.css 播放器高度与内部布局、shortplay.html 缓存版本。 | Tencent Hunyuan Hy |
| 2026-12-04 20:55:00 | 搜索不好用、搜什么都没结果：服务未启动时增加本地搜索降级。产出：Fangtx_common.js 的 Fangtx_localSearch（真实种子数据同规则搜索），search.html 引入种子数据。 | Tencent Hunyuan Hy |
| 2026-12-04 21:35:00 | 把 20 张封面图按 id 对应到书籍并应用，无图的《灵魂缓刑》保留渐变占位。产出：Fangtx_common.js 的 id→图片映射与封面 helper、各页面渲染接入、缓存版本。 | Tencent Hunyuan Hy |
| 2026-12-04 22:05:00 | 后台书籍/短剧/用户管理都是空的：用真实种子数据做本地管理库，支持增删改查并持久化，修复编辑误走新增的 bug。产出：Fangtx_common.js 本地管理数据层、Fangtx_admin.js 交互。 | Tencent Hunyuan Hy |
| 2026-12-04 22:35:00 | 后台增删改要真实落库，编辑表单按数据库字段、加 id 和图片选择。产出：真实 MySQL 连接（.env）、Fangtx_cover_image 字段、表单按表字段重做、端到端验证写库。 | Tencent Hunyuan Hy |
| 2026-12-04 22:43:00 | 后台书籍管理和短剧管理按 id 排序。产出：model 查询加 orderBy 参数、后台 controller 固定按 id、前台榜单保持热度排序。 | Tencent Hunyuan Hy |
| 2026-12-04 23:05:00 | 编辑短剧加封面图片选择，按 id 存数据库并前台同步显示。产出：短剧表加 Fangtx_cover_image、后台 21 项图片下拉、短剧专用封面 helper（不回退书籍映射）、短剧页/书城/搜索显示。 | Tencent Hunyuan Hy |
| 2026-12-04 23:13:51 | 三级项目 GitHub 公钥位置 C:/Users/17259/.ssh，相关文件 ssh-ed25519_thpr，请把项目上传更新到 GitHub：https://github.com/Aurora888-star/FTX_repos.git | Tencent Hunyuan Hy |
| 2026-12-05 17:23:35 | 三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git 请帮我把项目传到GitHub上 | Tencent Hunyuan Hy |
| 2026-12-05 23:26:32 | 三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git 请帮我把项目传到GitHub上 | Tencent Hunyuan Hy |
| 2026-12-06 11:15:00 | 在 detail.html 加"问 AI 这本书"按钮，把当前书的 title/category/description 传给 /api/ai/chat，system prompt 限定"只基于这本书回答"，避免现在聊天是通用闲聊。 | Tencent Hunyuan Hy |
| 2026-12-06 11:30:00 | 有些书是编的、有些是真实热门网文，既然连了 LLM 也要能联网搜索。改为书籍问答自动联网核实真实网文（真实作品以网络为准并指出与简介差异，虚构书明确说查无此书），普通聊天加联网开关。 | Tencent Hunyuan Hy |
| 2026-12-06 11:46:00 | 联网好像回答太慢了，还是跑本地吧，回到这个状态就行（截图：只基于这本书简介回答）。回退：移除 enable_search/webSearch 与前端联网开关，system prompt 恢复"只基于这本书回答"。 | Tencent Hunyuan Hy |
| 2026-12-06 19:32:41 | 把我的代码传到GitHub 三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git | Tencent Hunyuan Hy |
| 2026-12-06 19:43:17 | 三级项目Gitee私人令牌：[已脱敏] 链接：https://gitee.com/fang-tianxiao/ftx_threepr.git 帮我把这个项目也传到gitee上（Gitee 仓库已有独立早期历史，用户确认强推覆盖） | Tencent Hunyuan Hy |
| 2026-12-07 13:34:05 | 我想要仅这一块的AI是联网搜索，别的地方还是本地对话可以吗（指 aichat 普通聊天联网，书籍问答保持本地） | Tencent Hunyuan Hy |
| 2026-12-07 13:45:00 | 加个开关让我手动切（在 aichat 普通聊天页加「联网搜索」开关，可手动开/关联网；书籍问答仍固定本地） | Tencent Hunyuan Hy |
| 2026-12-07 13:51:00 | @image#1:Clipboard_Screenshot.png 这个页面我要保存聊天记录有上下文，再加个清空聊天记录按钮和新建聊天界面按钮，模仿联网的AI一样 | Tencent Hunyuan Hy |
| 2026-12-07 14:09:00 | 我感觉现在这个联网搜索的AI也不是很智能呀，它真的是联网搜索的吗，我问的书，它答的都不对（诊断：SiliconFlow 无 enable_search 参数，此前联网是假的；用户选择接真实联网搜索） | Tencent Hunyuan Hy |
| 2026-12-07 14:35:00 | 我还有个deepseek的api，key是：sk-f4b4****a876（已脱敏，完整值仅写入 backend/.env）；你看看能不能基于这两个不同的apikey区分选择不同的模型，我现在的模型是SiliconFlow的deepseek | Tencent Hunyuan Hy |
| 2026-12-07 14:42:56 | 1.我想要把这个切换模型的换到打字框上面（截图红圈位置）2.deepseek这个接口有flash和pro两个模型，你看看能不能分平台分模型显示然后让我选择 | Tencent Hunyuan Hy |
| 2026-12-07 18:55:02 | 这个联网搜索开关也放在打字框上面吧，这样问答记录多了更改模式方便一点 | Tencent Hunyuan Hy |
| 2026-12-07 19:08:38 | 这几个模型可以识别图片吗，给我加上识别图片功能，有不能识别图片的模型，我粘贴图片上去的时候提示该模型无法识别图片 | Tencent Hunyuan Hy |
| 2026-12-07 19:22:18 | 你看看能不能加一些提示词，这个联网了，但是联网参考来源的东西它总是自己找不对，它应该锁定书名进行联网搜索的 | Tencent Hunyuan Hy |
| 2026-12-07 19:33:03 | 还是不对，它的联网参考文献还是这些，它应该提取我问的是什么，我给图片的话，要识别文字，如果有文字，需要提取并且搜索关键词，没有文字也要识别图片，然后要分析我的问题，判断我要得到什么信息 | Tencent Hunyuan Hy |
| 2026-12-07 19:45:30 | AI能识别到关键剧名或者书名了，用《》括起来了，很好，第二步就是纠正联网参考来源，有书名（或者短剧名字，或者别的关键字了）就整个书名地搜索 | Tencent Hunyuan Hy |
| 2026-12-07 20:35:39 | @image#1:Clipboard_Screenshot.png 还是不太对啊，明明已经抓到书名了，但是没有写明参考来源，回答也没有提取联网参考来源给出信息；@image#2:Clipboard_Screenshot-1.png 而且读取的内容也不完全，明明有写澎湃著，可是没有提取到（指《异兽迷城》封面写有「彭湃 作品」，意图分析未提取作者、Bing 偶发零结果导致无来源） | Tencent Hunyuan Hy |
| 2026-12-07 20:44:12 | 我要的不是你把你搜到的现成的东西写到本地，我要你设计好逻辑，然后把我问的问题完完整整地发给真实连接的大模型，然后把大模型真实联网搜索的答案传回到这个对话框，而且这个过程不是你来完成，是我在我自己做的网页问答过程完成的（改为 Function Calling：模型自己决定调用 web_search 工具并生成搜索词，后端只执行工具并回传真实结果） | Tencent Hunyuan Hy |
| 2026-12-07 21:07:10 | 现在把我这版代码交到GitHub上吧，三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git | Tencent Hunyuan Hy |
| 2026-12-07 21:41:41 | 三级项目Gitee私人令牌：0eeb2216***7d7d（已脱敏，完整值仅本次临时用于 HTTPS 推送，不写入代码/记录） 链接：https://gitee.com/fang-tianxiao/ftx_threepr.git 再帮我把这个项目传到gitee上 | Tencent Hunyuan Hy |
| 2026-12-07 21:48:55 | 提交材料我移走了，不用同步，你重新把这个大项目传一下gitee吧；三级项目Gitee私人令牌：0eeb2216***7d7d（已脱敏，仅临时用于本次 HTTPS 推送） 链接：https://gitee.com/fang-tianxiao/ftx_threepr.git；我项目中的书籍是真实存在的，真实app也都能搜到，项目由AI开发，如作者名字或内容对不上我不知道会不会涉及版权问题，所以我需要你组织一下语言在项目说明文档末尾加上一些解释（提交材料目录文件从仓库移除，README 末尾新增数据说明与版权声明） | Tencent Hunyuan Hy |
| 2026-12-07 22:00:21 | 三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git 请帮我把项目再传到GitHub上 | Tencent Hunyuan Hy |
| 2026-12-10 14:09:30 | 把书城底部导航图标换成 images/book.png（截图红框处原为内联 SVG 书本图标） | Tencent Hunyuan Hy |
| 2026-12-10 14:19:57 | 我下载了图标 D:\Gw_thrpr\frontend\images\download\font_5260281_s3xshu8gakf 放在这个路径了，帮我对应好，把这些改成我的导航栏图标（iconfont 4 图标：书城=书本 e64c、短剧=视频 e61e、书架=书架 e620、我的=我的 e617） | Tencent Hunyuan Hy |
| 2026-12-10 14:53:00 | 帮我把顶上这个时间，手机电量栏的这行给删掉（全站隐藏模拟手机状态栏 .Fangtx_statusBar） | Tencent Hunyuan Hy |
| 2026-12-10 14:58:52 | 三级项目GitHub公钥位置：C:\Users\17259\.ssh 文件ssh-ed25519_thpr 项目地址：https://github.com/Aurora888-star/FTX_repos.git 请帮我把项目传到GitHub上；三级项目Gitee私人令牌：0eeb2216***7d7d（已脱敏，仅临时用于本次 HTTPS 推送） 链接：https://gitee.com/fang-tianxiao/ftx_threepr.git 这个也传一下 | Tencent Hunyuan Hy |
