/* 姓名：FTX | 学号：24001010733 | 时间：2026-12-05 | 大模型：Tencent Hunyuan Hy */
const Fangtx_path = require('path');
require('dotenv').config({ path: Fangtx_path.join(__dirname, '..', '.env') });

/* Node 原生 fetch 不读取 https_proxy 环境变量，直连外网会被重置（ECONNRESET）。
   这里用 undici 显式走系统代理；未配置代理或目标在 NO_PROXY 内时保持直连。 */
const { fetch: Fangtx_fetch, ProxyAgent: Fangtx_ProxyAgent } = require('undici');
const Fangtx_httpsProxy = process.env.https_proxy || process.env.HTTPS_PROXY || '';
const Fangtx_proxyDispatcher = Fangtx_httpsProxy ? new Fangtx_ProxyAgent(Fangtx_httpsProxy) : null;
const Fangtx_noProxyList = String(process.env.NO_PROXY || process.env.no_proxy || '')
  .split(',').map(function (Fangtx_item) { return Fangtx_item.trim().toLowerCase(); }).filter(Boolean);

function Fangtx_getDispatcher(Fangtx_url) {
  if (!Fangtx_proxyDispatcher) return undefined;
  try {
    const Fangtx_host = new URL(Fangtx_url).hostname.toLowerCase();
    const Fangtx_skip = Fangtx_noProxyList.some(function (Fangtx_item) {
      return Fangtx_item === '*' || Fangtx_item === Fangtx_host
        || (Fangtx_item.charAt(0) === '.' && Fangtx_host.endsWith(Fangtx_item));
    });
    if (Fangtx_skip) return undefined;
  } catch (Fangtx_error) { /* URL 解析失败时按默认走代理 */ }
  return Fangtx_proxyDispatcher;
}

/** 统一的大模型 HTTP 请求：自动适配系统代理，返回体与原生 fetch 完全一致 */
function Fangtx_fetchLLM(Fangtx_url, Fangtx_options) {
  return Fangtx_fetch(Fangtx_url, Object.assign({}, Fangtx_options, {
    dispatcher: Fangtx_getDispatcher(Fangtx_url)
  }));
}

const { Fangtx_queryBooks } = require('../models/Fangtx_bookModel');
const { Fangtx_ok, Fangtx_fail } = require('../utils/Fangtx_response');

const Fangtx_intentRules = [
  { intent: '悬疑推理', keywords: ['悬疑', '推理', '诡', '谜', '罪案', '惊悚'], category: '悬疑脑洞' },
  { intent: '玄幻修仙', keywords: ['玄幻', '修仙', '香火', '神格', '成神'], category: '东方玄幻' },
  { intent: '都市异能', keywords: ['都市', '异能', '高武', '热血', '搞笑'], category: '都市异能' },
  { intent: '无限流', keywords: ['无限', '副本', '游戏', '生存'], category: '无限流' },
  { intent: '灵异恐怖', keywords: ['灵异', '恐怖', '鬼', '永夜'], category: '灵异奇谈' }
];

/** 无 API Key 时的本地意图识别：按关键词映射到分类，再基于真实书籍数据生成推荐 */
function Fangtx_localIntent(Fangtx_keyword) {
  for (const Fangtx_rule of Fangtx_intentRules) {
    for (const Fangtx_word of Fangtx_rule.keywords) {
      if (Fangtx_keyword.indexOf(Fangtx_word) >= 0) return Fangtx_rule;
    }
  }
  return { intent: '综合推荐', keywords: [], category: '' };
}

/** 服务端调用大模型（OpenAI 兼容接口），密钥仅保存在 .env，不暴露到前端 */
async function Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText) {
  const Fangtx_apiKey = process.env.LLM_API_KEY;
  if (!Fangtx_apiKey) return null;
  const Fangtx_prompt = '你是阅读助手。用户偏好：' + Fangtx_keyword + '。候选书籍：' + Fangtx_candidateText
    + '。请只返回 JSON：{"intent":"阅读意图","reason":"不超过60字的推荐理由","ids":[推荐书籍id数组，最多3个]}';
  const Fangtx_controller = new AbortController();
  const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 12000);
  try {
    const Fangtx_response = await Fangtx_fetchLLM(process.env.LLM_API_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
      body: JSON.stringify({
        model: process.env.LLM_MODEL || 'qwen-plus',
        messages: [{ role: 'user', content: Fangtx_prompt }],
        temperature: 0.3
      }),
      signal: Fangtx_controller.signal
    });
    if (!Fangtx_response.ok) throw new Error('LLM HTTP ' + Fangtx_response.status);
    const Fangtx_result = await Fangtx_response.json();
    const Fangtx_content = Fangtx_result.choices && Fangtx_result.choices[0] && Fangtx_result.choices[0].message.content;
    const Fangtx_clean = String(Fangtx_content || '').replace(/```json|```/g, '').trim();
    return JSON.parse(Fangtx_clean);
  } catch (Fangtx_error) {
    console.error('[Fangtx_callLLM] 大模型调用失败，使用本地意图识别降级：', Fangtx_error.message);
    return null;
  } finally {
    clearTimeout(Fangtx_timer);
  }
}

async function Fangtx_recommend(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_keyword = String((Fangtx_req.body || {}).keyword || '').trim();
    if (!Fangtx_keyword) {
      Fangtx_fail(Fangtx_res, 400, '请输入你想看的题材或关键词', 400);
      return;
    }

    const Fangtx_result = await Fangtx_queryBooks({ page: 1, size: 10 });
    const Fangtx_all = await Fangtx_queryBooks({ page: 1, size: 50 });
    const Fangtx_candidateText = Fangtx_all.list.map(function (item) {
      return item.Fangtx_id + ':' + item.Fangtx_title + '(' + item.Fangtx_category + ')';
    }).join('，');

    let Fangtx_llmResult = await Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText);
    let Fangtx_source = 'llm';
    let Fangtx_intent;
    let Fangtx_reason;
    let Fangtx_books;

    const Fangtx_local = Fangtx_localIntent(Fangtx_keyword);
    if (Fangtx_llmResult && Array.isArray(Fangtx_llmResult.ids) && Fangtx_llmResult.ids.length) {
      Fangtx_intent = Fangtx_llmResult.intent || Fangtx_keyword;
      Fangtx_reason = Fangtx_llmResult.reason || '根据大模型对你阅读偏好的理解生成推荐。';
      Fangtx_books = Fangtx_llmResult.ids.map(function (Fangtx_id) {
        return Fangtx_all.list.find(function (item) { return String(item.Fangtx_id) === String(Fangtx_id); });
      }).filter(Boolean);
    } else {
      Fangtx_source = 'local';
      Fangtx_intent = Fangtx_local.intent;
      Fangtx_reason = '识别到「' + Fangtx_keyword + '」偏好，优先推荐' + Fangtx_intent
        + '题材中热度较高、口碑较好的作品。';
      Fangtx_books = Fangtx_all.list.filter(function (item) {
        return !Fangtx_local.category || item.Fangtx_category === Fangtx_local.category
          || item.Fangtx_tags.indexOf(Fangtx_local.keywords[0] || '') >= 0;
      });
      if (!Fangtx_books.length) Fangtx_books = Fangtx_result.list;
    }

    Fangtx_books = Fangtx_books.slice(0, 3);
    console.log('[Fangtx_recommend] 推荐来源=' + Fangtx_source + '，意图=' + Fangtx_intent + '，命中=' + Fangtx_books.length);
    Fangtx_ok(Fangtx_res, {
      source: Fangtx_source,
      intent: Fangtx_intent,
      reason: Fangtx_reason,
      books: Fangtx_books
    }, '智能推荐成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_recommend] 智能推荐失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '智能推荐失败', 500);
  }
}

/** AI 聊天：后端代理调用大模型，密钥只留在服务端；收发数据均打印到服务控制台 */
async function Fangtx_chat(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_messages = Array.isArray(Fangtx_body.messages) ? Fangtx_body.messages : [];
    const Fangtx_cleanMessages = Fangtx_messages
      .filter(function (Fangtx_item) {
        return Fangtx_item && ['system', 'user', 'assistant'].indexOf(Fangtx_item.role) >= 0
          && typeof Fangtx_item.content === 'string' && Fangtx_item.content.trim();
      })
      .slice(-20)
      .map(function (Fangtx_item) {
        return { role: Fangtx_item.role, content: String(Fangtx_item.content).slice(0, 4000) };
      });
    if (!Fangtx_cleanMessages.length) {
      Fangtx_fail(Fangtx_res, 400, '请输入聊天内容', 400);
      return;
    }
    const Fangtx_apiKey = process.env.LLM_API_KEY;
    if (!Fangtx_apiKey) {
      Fangtx_fail(Fangtx_res, 500, '服务端未配置大模型密钥', 500);
      return;
    }
    const Fangtx_apiUrl = process.env.LLM_API_URL || 'https://api.siliconflow.cn/v1/chat/completions';

    /* 书籍问答模式：前端传 book（title/category/description），system prompt 由后端拼装，
       限定模型只基于这本书回答（本地模式，不联网），避免退化成通用闲聊；不信任前端自带的 system 消息。 */
    const Fangtx_book = Fangtx_body.book && typeof Fangtx_body.book === 'object' ? Fangtx_body.book : null;
    let Fangtx_systemText = '你是一个有用的助手';
    if (Fangtx_book) {
      const Fangtx_title = String(Fangtx_book.title || '').slice(0, 120);
      const Fangtx_category = String(Fangtx_book.category || '').slice(0, 60);
      const Fangtx_description = String(Fangtx_book.description || '').slice(0, 1500);
      Fangtx_systemText = '你是「番茄读书」的书籍问答助手，正在为用户解答关于下面这本书的问题。'
        + '严格要求：只基于这本书的信息回答；不要编造书中不存在的内容；'
        + '不要脱离这本书进行通用闲聊或推荐别的作品；'
        + '如问题超出这本书的信息范围，请明确说明"根据这本书的信息无法回答"。'
        + '\n书名：' + (Fangtx_title || '未知')
        + '\n分类：' + (Fangtx_category || '未知')
        + '\n内容简介：' + (Fangtx_description || '（暂无简介）');
    }
    const Fangtx_payload = {
      model: process.env.LLM_MODEL || 'deepseek-ai/DeepSeek-V4-Flash',
      messages: [{ role: 'system', content: Fangtx_systemText }].concat(Fangtx_cleanMessages),
      temperature: 0.7,
      max_tokens: 1024
    };
    console.log('[Fangtx_aiChat] ===== 发送给大模型的数据 ====='
      + (Fangtx_book ? '（书籍问答模式）' : ''));
    console.log(JSON.stringify(Fangtx_payload, null, 2));

    /* 网络抖动（ECONNRESET / 超时）时自动重试，最多 3 次 */
    let Fangtx_response = null;
    let Fangtx_text = '';
    const Fangtx_maxAttempts = 5;
    for (let Fangtx_attempt = 1; Fangtx_attempt <= Fangtx_maxAttempts; Fangtx_attempt++) {
      const Fangtx_controller = new AbortController();
      const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 120000);
      try {
        Fangtx_response = await Fangtx_fetchLLM(Fangtx_apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
          body: JSON.stringify(Fangtx_payload),
          signal: Fangtx_controller.signal
        });
        Fangtx_text = await Fangtx_response.text();
        break;
      } catch (Fangtx_error) {
        const Fangtx_code = Fangtx_error.cause && Fangtx_error.cause.code;
        console.warn('[Fangtx_aiChat] 第 ' + Fangtx_attempt + ' 次请求失败：'
          + Fangtx_error.message + '（' + (Fangtx_code || '未知原因') + '）');
        if (Fangtx_attempt === Fangtx_maxAttempts) throw Fangtx_error;
        await new Promise(function (Fangtx_resolve) { setTimeout(Fangtx_resolve, 800 * Fangtx_attempt); });
      } finally {
        clearTimeout(Fangtx_timer);
      }
    }
    console.log('[Fangtx_aiChat] ===== 从大模型接收到的数据 =====');
    console.log(Fangtx_text);
    if (!Fangtx_response || !Fangtx_response.ok) {
      Fangtx_fail(Fangtx_res, 502, '大模型连接不稳定，请稍后重试', 502);
      return;
    }
    let Fangtx_result;
    try { Fangtx_result = JSON.parse(Fangtx_text); } catch (Fangtx_error) {
      throw new Error('大模型响应不是合法 JSON');
    }
    const Fangtx_choice = Fangtx_result.choices && Fangtx_result.choices[0];
    const Fangtx_reply = Fangtx_choice && Fangtx_choice.message && Fangtx_choice.message.content;
    Fangtx_ok(Fangtx_res, {
      reply: Fangtx_reply || '',
      model: Fangtx_payload.model,
      mode: Fangtx_book ? 'book' : 'general',
      usage: Fangtx_result.usage || null
    }, 'AI 聊天成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_aiChat] 调用大模型失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '连接大模型失败，请稍后重试', 500);
  }
}

module.exports = { Fangtx_recommend, Fangtx_chat };
