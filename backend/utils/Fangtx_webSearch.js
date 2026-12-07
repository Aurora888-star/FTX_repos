/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-07 | 大模型：Tencent Hunyuan Hy */
/* 真实联网搜索：抓取 Bing 中文搜索结果页，解析出标题/链接/摘要，供大模型作为实时资料引用。
   enable_search 并非 SiliconFlow Chat Completions 的合法参数，会被服务端静默忽略，
   所以联网必须在这里真正发起 HTTP 请求，再把结果拼进 system prompt。 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const { fetch: Fangtx_fetch, ProxyAgent: Fangtx_ProxyAgent } = require('undici');
const Fangtx_proxyUrl = process.env.https_proxy || process.env.HTTPS_PROXY || '';
const Fangtx_dispatcher = Fangtx_proxyUrl ? new Fangtx_ProxyAgent(Fangtx_proxyUrl) : null;
const Fangtx_noProxyList = String(process.env.NO_PROXY || process.env.no_proxy || '')
  .split(',').map(function (Fangtx_item) { return Fangtx_item.trim().toLowerCase(); }).filter(Boolean);

function Fangtx_getDispatcher(Fangtx_url) {
  if (!Fangtx_dispatcher) return undefined;
  try {
    const Fangtx_host = new URL(Fangtx_url).hostname.toLowerCase();
    const Fangtx_skip = Fangtx_noProxyList.some(function (Fangtx_item) {
      return Fangtx_item === '*' || Fangtx_item === Fangtx_host
        || (Fangtx_item.charAt(0) === '.' && Fangtx_host.endsWith(Fangtx_item));
    });
    if (Fangtx_skip) return undefined;
  } catch (Fangtx_error) { /* URL 解析失败按默认走代理 */ }
  return Fangtx_dispatcher;
}

function Fangtx_decode(Fangtx_text) {
  return String(Fangtx_text || '')
    .replace(/&#x([0-9a-fA-F]+);/g, function (Fangtx_m, Fangtx_hex) { return String.fromCodePoint(parseInt(Fangtx_hex, 16)); })
    .replace(/&#(\d+);/g, function (Fangtx_m, Fangtx_num) { return String.fromCodePoint(parseInt(Fangtx_num, 10)); })
    .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ').trim();
}

/* 同一关键词短时间内复用成功结果：Bing 偶发返回 0 条时不会把已验证过的资料弄丢 */
const Fangtx_searchCache = new Map();
const Fangtx_CACHE_TTL = 5 * 60 * 1000;

function Fangtx_cacheGet(Fangtx_key) {
  const Fangtx_item = Fangtx_searchCache.get(Fangtx_key);
  if (!Fangtx_item) return null;
  if (Date.now() - Fangtx_item.time > Fangtx_CACHE_TTL) {
    Fangtx_searchCache.delete(Fangtx_key);
    return null;
  }
  return Fangtx_item.results.slice();
}

function Fangtx_cacheSet(Fangtx_key, Fangtx_results) {
  if (Fangtx_results && Fangtx_results.length) {
    Fangtx_searchCache.set(Fangtx_key, { results: Fangtx_results.slice(), time: Date.now() });
  }
}

/** 从 Bing 结果页 HTML 解析出 [{title, url, snippet}] */
function Fangtx_parseBingHtml(Fangtx_html, Fangtx_max) {
  const Fangtx_results = [];
  let Fangtx_blocks = Fangtx_html.split(/<li class="b_algo/).slice(1);
  /* 页面结构偶有变化时，退而求其次按 h2 标题块解析 */
  if (!Fangtx_blocks.length) Fangtx_blocks = Fangtx_html.split(/<h2[^>]*>/).slice(1);
  for (const Fangtx_block of Fangtx_blocks) {
    const Fangtx_titleMatch = Fangtx_block.match(/<h2[^>]*>[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>[\s\S]*?<\/h2>/)
      || Fangtx_block.match(/^[\s\S]*?<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/);
    if (!Fangtx_titleMatch) continue;
    const Fangtx_snippetMatch = Fangtx_block.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    Fangtx_results.push({
      title: Fangtx_decode(Fangtx_titleMatch[2]),
      url: Fangtx_decode(Fangtx_titleMatch[1]),
      snippet: Fangtx_decode(Fangtx_snippetMatch ? Fangtx_snippetMatch[1] : '').slice(0, 400)
    });
    if (Fangtx_results.length >= Fangtx_max) break;
  }
  return Fangtx_results;
}

/** 发起 Bing 搜索，返回 [{title, url, snippet}]；单次零结果时自动换域名/参数重试 */
async function Fangtx_fetchBing(Fangtx_keyword, Fangtx_max) {
  const Fangtx_cached = Fangtx_cacheGet(Fangtx_keyword);
  if (Fangtx_cached) return Fangtx_cached;
  const Fangtx_encoded = encodeURIComponent(Fangtx_keyword);
  const Fangtx_urls = [
    'https://cn.bing.com/search?q=' + Fangtx_encoded + '&setlang=zh-cn&mkt=zh-CN&count=20',
    'https://www.bing.com/search?q=' + Fangtx_encoded + '&setlang=zh-cn&mkt=zh-CN&count=20&ensearch=0',
    'https://cn.bing.com/search?q=' + Fangtx_encoded + '&setlang=zh-cn&mkt=zh-CN&count=10&form=QBRE'
  ];
  let Fangtx_lastError = '';
  for (const Fangtx_url of Fangtx_urls) {
    const Fangtx_controller = new AbortController();
    const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 12000);
    try {
      const Fangtx_response = await Fangtx_fetch(Fangtx_url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
          'Accept-Language': 'zh-CN,zh;q=0.9'
        },
        dispatcher: Fangtx_getDispatcher(Fangtx_url),
        signal: Fangtx_controller.signal
      });
      if (!Fangtx_response.ok) throw new Error('搜索 HTTP ' + Fangtx_response.status);
      const Fangtx_results = Fangtx_parseBingHtml(await Fangtx_response.text(), Fangtx_max);
      if (Fangtx_results.length) {
        Fangtx_cacheSet(Fangtx_keyword, Fangtx_results);
        return Fangtx_results;
      }
    } catch (Fangtx_error) {
      Fangtx_lastError = Fangtx_error.message;
    } finally {
      clearTimeout(Fangtx_timer);
    }
  }
  if (Fangtx_lastError) console.error('[Fangtx_webSearch] 搜索失败（' + Fangtx_keyword + '）：' + Fangtx_lastError);
  return [];
}

/* 无搜索价值的指代词/疑问词/口语词：Bing 对中文长句常只匹配首字，
   若不剔除「这是什么书」，就会搜成「这（汉字）」的百科。 */
const Fangtx_STOP_WORDS = [
  '这个', '那个', '这些', '那些', '这里', '那里', '这样', '那样',
  '什么', '怎么', '如何', '为什么', '哪个',
  '帮我查一下', '帮我查', '我想知道', '告诉我',   '请问一下', '请问',
  '图片里的', '图片里', '封面上的', '这封面的书', '封面',
  '这本书是', '这本书叫', '这本书讲', '这本书',
  '是什么书', '讲的是啥', '讲了啥', '讲的啥', '叫什么', '叫什么名字', '叫什么书'
];

/** 剔除句首停用词与标点的干扰，返回干净的候选短语 */
function Fangtx_stripStopWords(Fangtx_text) {
  let Fangtx_out = String(Fangtx_text || '').trim();
  /* 反复剥离句首停用词（如「这是什么书的封面」→「书的封面」→ 继续） */
  let Fangtx_changed = true;
  while (Fangtx_changed) {
    Fangtx_changed = false;
    for (const Fangtx_word of Fangtx_STOP_WORDS) {
      if (Fangtx_out.indexOf(Fangtx_word) === 0) {
        Fangtx_out = Fangtx_out.slice(Fangtx_word.length).trim();
        Fangtx_changed = true;
        break;
      }
    }
  }
  return Fangtx_out.replace(/^[《》「」"'"'，。？！；：、,.?!;:\s]+/, '').trim();
}

/** 从用户问题提取关键词：优先书名号《》，再优先「书名是X / 书名叫X」句式，最后剔除停用词取核心短语。
    Bing 对「多词中文 + 空格」查询容易误判（如「如果森林有童话 奈奈」只会匹配到「如果」），
    因此优先用单一短语查询，再由调用方决定是否补充第二组关键词。 */
function Fangtx_extractKeywords(Fangtx_text) {
  const Fangtx_source = String(Fangtx_text || '').trim();
  const Fangtx_quoted = Fangtx_source.match(/[《"']([^》"']{2,30})[》"']/);
  if (Fangtx_quoted) return [Fangtx_quoted[1]];
  /* 「书名是/叫《X》」「这本书是《X》」等明确句式 */
  const Fangtx_named = Fangtx_source.match(/(?:书名(?:是|叫|为)|书名：|书名:)\s*([^\s，。？！；：、]{2,30})/);
  if (Fangtx_named) return [Fangtx_named[1]];
  const Fangtx_clean = Fangtx_source.replace(/[《》「」"'"'，。？！？；：、,.?!;:\s]/g, ' ').trim();
  const Fangtx_words = Fangtx_clean.split(/\s+/).filter(function (Fangtx_word) {
    return Fangtx_word.length >= 2;
  }).map(Fangtx_stripStopWords).filter(function (Fangtx_word) {
    return Fangtx_word.length >= 2;
  });
  if (!Fangtx_words.length) return [];
  /* 全是纯疑问短语（如「讲了什么」「是什么书」）时不作为搜索词，避免搜出字典百科 */
  const Fangtx_onlyQuestion = Fangtx_words.every(function (Fangtx_word) {
    return /^(这是什么书|讲了什么|讲什么|是什么书|叫什么|叫什么名字|叫什么书|什么意思|是什么|怎么写|为什么|怎么样)$/.test(Fangtx_word);
  });
  if (Fangtx_onlyQuestion) return [];
  /* 第一组：最前面的核心短语（书名/人名通常在句首） */
  const Fangtx_primary = Fangtx_words[0].slice(0, 20);
  /* 第二组：核心短语 + 紧随其后的词，作为补充查询 */
  const Fangtx_secondary = Fangtx_words.slice(0, 2).join(' ').slice(0, 40);
  return Fangtx_secondary !== Fangtx_primary ? [Fangtx_primary, Fangtx_secondary] : [Fangtx_primary];
}

/** 真实联网搜索：先查核心短语；结果太少或明显跑偏时，用补充关键词再查一次 */
async function Fangtx_searchWeb(Fangtx_query, Fangtx_limit) {
  return Fangtx_searchByKeywords(Fangtx_extractKeywords(Fangtx_query), Fangtx_limit);
}

/* 词典/百科类「跑偏」特征：Bing 把长中文词截断成首词时，结果会全是这类页面。
   命中这些说明关键词被搜索引擎误匹配，需要用《书名号》精确重搜。 */
const Fangtx_dictionarySigns = /词语解释|汉语词语|汉典|字典|词典|拼音|怎么读|是什么意思|笔画|笔顺|组词|部首|汉语国学|百度百科.*\(汉语|词语大全/;

/** 判断一组结果是不是「跑偏到词典/百科」（多数命中特征词即判定） */
function Fangtx_isOffTrack(Fangtx_results) {
  if (!Fangtx_results.length) return false;
  const Fangtx_hits = Fangtx_results.filter(function (Fangtx_item) {
    return Fangtx_dictionarySigns.test(Fangtx_item.title) || Fangtx_dictionarySigns.test(Fangtx_item.snippet);
  }).length;
  return Fangtx_hits >= Math.ceil(Fangtx_results.length * 0.6);
}

/** 结果是否与识别到的作品名/作者直接相关：标题或摘要至少命中一个 */
function Fangtx_isRelevant(Fangtx_item, Fangtx_title, Fangtx_author) {
  const Fangtx_text = String(Fangtx_item.title || '') + ' ' + String(Fangtx_item.snippet || '');
  if (Fangtx_title && Fangtx_text.indexOf(Fangtx_title) >= 0) return true;
  if (Fangtx_author && Fangtx_text.indexOf(Fangtx_author) >= 0) return true;
  return false;
}

/** 直接用指定的精准关键词数组搜索（来自意图分析模块，绕过正则提取）。
    ① 先整名搜索（唯一主关键词，不加任何后缀）；② 零结果/跑偏时用《书名号》整名重搜；
    ③ 仍无结果时用「整名 + 作者」补充检索（作者是独立事实，不是修饰后缀）；
    ④ 只保留与书名/作者直接相关的结果，彻底剔除词典百科。 */
async function Fangtx_searchByKeywords(Fangtx_keywords, Fangtx_limit, Fangtx_options) {
  const Fangtx_max = Fangtx_limit || 5;
  if (!Array.isArray(Fangtx_keywords) || !Fangtx_keywords.length) return [];
  const Fangtx_author = String((Fangtx_options && Fangtx_options.author) || '').trim();
  let Fangtx_best = [];
  for (const Fangtx_rawKeyword of Fangtx_keywords) {
    const Fangtx_title = String(Fangtx_rawKeyword).trim().replace(/[《》]/g, '');
    if (!Fangtx_title) continue;
    /* 查询变体按优先级排列：纯整名 → 书名号整名 → 整名+作者 → 书名号整名+作者 */
    const Fangtx_queries = [Fangtx_title, '《' + Fangtx_title + '》'];
    if (Fangtx_author && Fangtx_author !== Fangtx_title) {
      Fangtx_queries.push(Fangtx_title + ' ' + Fangtx_author);
      Fangtx_queries.push('《' + Fangtx_title + '》 ' + Fangtx_author);
    }
    for (const Fangtx_query of Fangtx_queries) {
      const Fangtx_raw = await Fangtx_fetchBing(Fangtx_query, Fangtx_max);
      let Fangtx_one = Fangtx_raw;
      if (Fangtx_isOffTrack(Fangtx_one)) {
        console.log('[Fangtx_webSearch] 「' + Fangtx_query + '」结果跑偏到词典百科，已丢弃');
        Fangtx_one = [];
      }
      const Fangtx_relevant = Fangtx_one.filter(function (Fangtx_item) {
        return Fangtx_isRelevant(Fangtx_item, Fangtx_title, Fangtx_author);
      });
      console.log('[Fangtx_webSearch] 关键词="' + Fangtx_query + '"，命中 ' + Fangtx_raw.length
        + ' 条，相关 ' + Fangtx_relevant.length + ' 条'
        + (Fangtx_author ? '（作者：' + Fangtx_author + '）' : ''));
      if (Fangtx_relevant.length > Fangtx_best.length) Fangtx_best = Fangtx_relevant;
      /* 已拿到足够多且相关的资料就结束，不再用更宽泛的词覆盖精准结果 */
      if (Fangtx_best.length >= Fangtx_max) return Fangtx_best.slice(0, Fangtx_max);
      if (Fangtx_relevant.length >= 2) return Fangtx_best.slice(0, Fangtx_max);
    }
  }
  return Fangtx_best.slice(0, Fangtx_max);
}

/** 把搜索结果拼成给大模型的资料文本 */
function Fangtx_formatResults(Fangtx_results) {
  if (!Fangtx_results.length) return '';
  return Fangtx_results.map(function (Fangtx_item, Fangtx_index) {
    return '[' + (Fangtx_index + 1) + '] 标题：' + Fangtx_item.title
      + '\n链接：' + Fangtx_item.url
      + '\n摘要：' + Fangtx_item.snippet;
  }).join('\n\n');
}

/* ===== 给「模型自主工具调用」用的稳健搜索入口 =====
   模型给的查询词原样先搜；Bing 对中文多词查询常退化成「异兽迷城 彭湃 小说」→「山海经异兽」，
   此时剥离「小说/作者/简介」等通用词后重搜，最后再用整名精确搜索兜底。
   这只是搜索引擎兼容性处理，不改写用户问题，也不替模型决定搜什么。 */
const Fangtx_genericTokens = /^(小说|网络小说|作者|是谁|简介|讲什么|讲了什么|剧情|主角|结局|百度百科|百科|番茄|番茄小说|七猫|连载|完结|平台|在线阅读|免费阅读|最新章节|小说阅读|网文|原著|改编|什么是|叫什么|讲的内容|内容|小说讲什么)$/;

function Fangtx_queryTokens(Fangtx_query) {
  return String(Fangtx_query || '')
    .replace(/[《》"'"'\s，,。？?！!]/g, ' ')
    .split(/\s+/)
    .filter(function (Fangtx_token) {
      return /[\u4e00-\u9fa5]/.test(Fangtx_token) && Fangtx_token.length >= 2
        && !Fangtx_genericTokens.test(Fangtx_token);
    });
}

function Fangtx_isQueryOffTrack(Fangtx_results, Fangtx_tokens) {
  if (!Fangtx_results.length) return true;
  if (Fangtx_isOffTrack(Fangtx_results)) return true;
  const Fangtx_text = Fangtx_results.map(function (Fangtx_item) {
    return String(Fangtx_item.title || '') + ' ' + String(Fangtx_item.snippet || '');
  }).join(' ');
  return !Fangtx_tokens.some(function (Fangtx_token) { return Fangtx_text.indexOf(Fangtx_token) >= 0; });
}

async function Fangtx_searchForTool(Fangtx_query) {
  const Fangtx_raw = await Fangtx_fetchBing(Fangtx_query, 5);
  const Fangtx_tokens = Fangtx_queryTokens(Fangtx_query);
  if (!Fangtx_isQueryOffTrack(Fangtx_raw, Fangtx_tokens)) return Fangtx_raw;
  const Fangtx_cleaned = Fangtx_tokens.join(' ').slice(0, 40);
  if (Fangtx_cleaned && Fangtx_cleaned !== Fangtx_query) {
    const Fangtx_retry = await Fangtx_fetchBing(Fangtx_cleaned, 5);
    if (!Fangtx_isQueryOffTrack(Fangtx_retry, Fangtx_tokens)) return Fangtx_retry;
    if (Fangtx_tokens[0]) {
      const Fangtx_exact = await Fangtx_searchByKeywords([Fangtx_tokens[0]], 5);
      if (Fangtx_exact.length) return Fangtx_exact;
    }
    if (Fangtx_retry.length) return Fangtx_retry;
  }
  return Fangtx_raw;
}

module.exports = { Fangtx_searchWeb, Fangtx_searchByKeywords, Fangtx_formatResults, Fangtx_extractKeywords, Fangtx_searchRaw: Fangtx_fetchBing, Fangtx_searchForTool };

