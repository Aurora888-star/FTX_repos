/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-07 | 大模型：Tencent Hunyuan Hy */
/* 联网搜索意图分析：把「用户问题 + 图片」一起交给（视觉）模型分析，
   输出：图上文字 OCR、图片内容描述、用户想了解什么、以及用于联网的精准搜索关键词。
   解决「这是什么书」被 Bing 抠成首字「这」→ 搜出汉字百科的问题。 */
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { fetch: Fangtx_fetch, ProxyAgent: Fangtx_ProxyAgent } = require('undici');

const Fangtx_proxyUrl = process.env.https_proxy || process.env.HTTPS_PROXY || '';
const Fangtx_dispatcher = Fangtx_proxyUrl ? new Fangtx_ProxyAgent(Fangtx_proxyUrl) : null;

/** 提取模型返回的 JSON（兼容思考模型把 JSON 包在文字/代码块里） */
function Fangtx_parseJson(Fangtx_raw) {
  let Fangtx_text = String(Fangtx_raw || '').trim();
  Fangtx_text = Fangtx_text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  /* 优先取最外层花括号内容 */
  const Fangtx_start = Fangtx_text.indexOf('{');
  const Fangtx_end = Fangtx_text.lastIndexOf('}');
  if (Fangtx_start >= 0 && Fangtx_end > Fangtx_start) {
    Fangtx_text = Fangtx_text.slice(Fangtx_start, Fangtx_end + 1);
  }
  try { return JSON.parse(Fangtx_text); } catch (Fangtx_error) { return null; }
}

/** 从消息数组中取出最后一条用户消息的第一张图片 data URI */
function Fangtx_firstImageUrl(Fangtx_messages) {
  for (let Fangtx_i = Fangtx_messages.length - 1; Fangtx_i >= 0; Fangtx_i--) {
    const Fangtx_item = Fangtx_messages[Fangtx_i];
    if (!Fangtx_item || Fangtx_item.role !== 'user' || !Array.isArray(Fangtx_item.content)) continue;
    for (const Fangtx_part of Fangtx_item.content) {
      if (Fangtx_part && Fangtx_part.type === 'image_url' && Fangtx_part.image_url
        && typeof Fangtx_part.image_url.url === 'string'
        && Fangtx_part.image_url.url.indexOf('data:image/') === 0) {
        return Fangtx_part.image_url.url;
      }
    }
  }
  return '';
}

/** 取最后一条用户消息的纯文本 */
function Fangtx_lastUserText(Fangtx_messages) {
  for (let Fangtx_i = Fangtx_messages.length - 1; Fangtx_i >= 0; Fangtx_i--) {
    const Fangtx_item = Fangtx_messages[Fangtx_i];
    if (!Fangtx_item || Fangtx_item.role !== 'user') continue;
    if (typeof Fangtx_item.content === 'string') return Fangtx_item.content;
    if (Array.isArray(Fangtx_item.content)) {
      return Fangtx_item.content
        .filter(function (Fangtx_part) { return Fangtx_part && Fangtx_part.type === 'text' && typeof Fangtx_part.text === 'string'; })
        .map(function (Fangtx_part) { return Fangtx_part.text; }).join(' ');
    }
  }
  return '';
}

/**
 * 分析「用户问题 + 图片」，返回结构化搜索意图。
 * @returns {{imageText, imageDescription, intent, keywords: string[], searchType}}
 */
async function Fangtx_analyzeSearchIntent(Fangtx_options) {
  const Fangtx_imageUrl = Fangtx_options.imageUrl || '';
  const Fangtx_userText = String(Fangtx_options.userText || '').trim();
  const Fangtx_apiKey = Fangtx_options.apiKey;
  const Fangtx_apiUrl = Fangtx_options.apiUrl;
  const Fangtx_model = Fangtx_options.model;
  if (!Fangtx_apiKey) return null;

  const Fangtx_hasImage = !!Fangtx_imageUrl;
  const Fangtx_prompt = [
    '你是「联网搜索意图分析器」。用户提供了一张图片（可能没有）和一句提问，你要判断该用什么关键词去搜索引擎查找真实资料。',
    '',
    '请严格分析并只输出一个 JSON 对象，不要输出其它文字：',
    '{',
    '  "imageText": "图片上能辨认出来的所有文字，逐字抄录，用 | 分隔；没有图片或没有文字就填空字符串",',
    '  "imageDescription": "一句话描述图片内容（如：某小说封面/短剧海报/聊天截图/无图）",',
    '  "author": "图片上能辨认出来的作者/著者姓名（如封面写「彭湃 作品」就填「彭湃」），没有就填空字符串",',
    '  "intent": "一句话说明用户到底想知道什么信息",',
    '  "keywords": ["用于联网搜索的关键词数组，1-3 个，必须全是纯作品名"],',
    '  "searchType": "book 或 drama 或 movie 或 person 或 other"',
    '}',
    '',
    '关键词规则（极其重要，违反会导致搜出汉字百科）：',
    '1. 每个关键词必须是【完整、干净的作品名本身】：书名、剧名、作品名、人名。例如识别到剧名「根本就没有这种副本」，关键词就只写「根本就没有这种副本」这一个整体。',
    '2. 严禁在作品名后面拼接任何修饰词/后缀——不准写「XX短剧」「XX剧情」「XX原著」「XX原著小说」「XX网文改编」「XX讲什么」。多词中文查询会让搜索引擎只匹配前面两个字（「根本就没有这种副本短剧」→ 只匹配「根本」→ 搜出「根本」词典百科）。',
    '3. 绝对不要用「这」「那」「这个」「什么书」「封面」「图片」「讲了什么」等指代词或疑问词当关键词。',
    '4. 如果用户问题本身含《书名》或明确作品名，必须原样作为第一关键词。',
    '5. 如果图上文字是一句宣传语/台词（如「根本没有这种副本」），就把它整句作为关键词。',
    '6. 只有当用户真的想知道多个不同作品时，才给多个关键词；否则通常只给 1 个纯作品名。',
    '7. 每个关键词 1-20 字，不要带书名号、引号。',
    '',
    '用户提问：' + (Fangtx_userText || '（用户只上传了图片，没有文字提问）')
  ].join('\n');

  const Fangtx_content = [{ type: 'text', text: Fangtx_prompt }];
  if (Fangtx_hasImage) {
    Fangtx_content.push({ type: 'image_url', image_url: { url: Fangtx_imageUrl } });
  }

  /* DS-flash 是思考模型且网络偶有抖动：给足额度、effort=low，并做最多 3 次重试，
     避免 thinking 吃光额度导致正文 JSON 被截断，或偶发的 HTTP2 流错误。 */
  const Fangtx_payload = {
    model: Fangtx_model,
    messages: [{ role: 'user', content: Fangtx_content }],
    max_tokens: 4096,
    temperature: 0
  };
  if (/deepseek\.com/i.test(Fangtx_apiUrl)) Fangtx_payload.effort = 'low';

  let Fangtx_parsed = null;
  for (let Fangtx_attempt = 1; Fangtx_attempt <= 3; Fangtx_attempt++) {
    const Fangtx_controller = new AbortController();
    const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 90000);
    try {
      const Fangtx_response = await Fangtx_fetch(Fangtx_apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
        body: JSON.stringify(Fangtx_payload),
        dispatcher: Fangtx_dispatcher,
        signal: Fangtx_controller.signal
      });
      if (!Fangtx_response.ok) {
        console.warn('[Fangtx_searchIntent] 分析 HTTP ' + Fangtx_response.status + '，第 ' + Fangtx_attempt + ' 次');
        continue;
      }
      const Fangtx_text = await Fangtx_response.text();
      let Fangtx_result = null;
      try { Fangtx_result = JSON.parse(Fangtx_text); } catch (Fangtx_error) {
        console.warn('[Fangtx_searchIntent] 响应非 JSON，第 ' + Fangtx_attempt + ' 次');
        continue;
      }
      const Fangtx_choice = Fangtx_result.choices && Fangtx_result.choices[0];
      const Fangtx_raw = (Fangtx_choice && Fangtx_choice.message && Fangtx_choice.message.content) || '';
      Fangtx_parsed = Fangtx_parseJson(Fangtx_raw);
      if (Fangtx_parsed) break;
      console.warn('[Fangtx_searchIntent] JSON 解析失败，第 ' + Fangtx_attempt + ' 次，原文：' + String(Fangtx_raw).slice(0, 200));
    } catch (Fangtx_error) {
      console.warn('[Fangtx_searchIntent] 第 ' + Fangtx_attempt + ' 次分析失败：' + Fangtx_error.message);
    } finally {
      clearTimeout(Fangtx_timer);
    }
  }
  if (!Fangtx_parsed) return null;
  /* 清洗关键词：
     ① 去书名号/引号/空白；
     ② 剥离 Bing 会截断匹配的修饰后缀（XX短剧/XX剧情/XX原著…），只留纯作品名；
     ③ 去重（如「根本就没有这种副本」与「根本就没有这种副本短剧」清洗后相同）；
     ④ 过滤过短、纯疑问词。 */
  const Fangtx_badWords = /^(这|那|这个|那个|什么|什么书|封面|图片|书|小说|剧|讲了什么|是什么书|叫什么|帮我查|请问)$/;
  const Fangtx_suffix = /(网文改编|小说改编|改编|短剧|电视剧|电影|动漫|动画|原著小说|原著|小说|网文|剧情|讲什么|讲了什么|是什么|简介|在线阅读|完整版|免费阅读|第[一二三四五六七八九十\d]+季|全集|结局|怎么样|讲了多少集)$/;
  const Fangtx_keywords = [];
  const Fangtx_seen = {};
  for (const Fangtx_rawWord of (Array.isArray(Fangtx_parsed.keywords) ? Fangtx_parsed.keywords : [])) {
    let Fangtx_word = String(Fangtx_rawWord).replace(/[《》「」"'"'\s]/g, '').trim();
    /* 反复剥离修饰后缀（如「XX原著小说」→「XX原著」→「XX」） */
    let Fangtx_changed = true;
    while (Fangtx_changed) {
      Fangtx_changed = false;
      const Fangtx_match = Fangtx_word.match(Fangtx_suffix);
      if (Fangtx_match && Fangtx_word.length - Fangtx_match[1].length >= 2) {
        Fangtx_word = Fangtx_word.slice(0, Fangtx_word.length - Fangtx_match[1].length).trim();
        Fangtx_changed = true;
      }
    }
    if (Fangtx_word.length < 2 || Fangtx_word.length > 20 || Fangtx_badWords.test(Fangtx_word)) continue;
    if (Fangtx_seen[Fangtx_word]) continue;
    Fangtx_seen[Fangtx_word] = true;
    Fangtx_keywords.push(Fangtx_word);
    if (Fangtx_keywords.length >= 3) break;
  }
  /* 作者清洗：封面常写「彭湃 作品 / 彭湃 著 / 作者：彭湃」，只保留人名本身，
     作为书名零结果时的补充检索词（不是关键词后缀，不会触发 Bing 截断成词典）。 */
  const Fangtx_author = String(Fangtx_parsed.author || '')
    .replace(/作者[：:]?/g, '').replace(/(著|作品|著者)/g, '')
    .replace(/[《》「」"'"'\s]/g, '').trim().slice(0, 30);
  const Fangtx_analysis = {
    imageText: String(Fangtx_parsed.imageText || '').slice(0, 500),
    imageDescription: String(Fangtx_parsed.imageDescription || '').slice(0, 300),
    author: Fangtx_author,
    intent: String(Fangtx_parsed.intent || '').slice(0, 300),
    keywords: Fangtx_keywords,
    searchType: String(Fangtx_parsed.searchType || 'other').slice(0, 20)
  };
  console.log('[Fangtx_searchIntent] 分析结果：' + JSON.stringify(Fangtx_analysis));
  return Fangtx_analysis;
}

module.exports = { Fangtx_analyzeSearchIntent, Fangtx_firstImageUrl, Fangtx_lastUserText, Fangtx_parseJson };
