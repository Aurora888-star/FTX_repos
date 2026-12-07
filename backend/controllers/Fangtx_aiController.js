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
const { Fangtx_searchForTool } = require('../utils/Fangtx_webSearch');

/* 真实联网由「大模型自己」发起：把 web_search 作为工具交给模型，
   模型根据用户的完整原文（含图片）自行判断要不要搜、搜什么词；
   后端只执行工具并把真实结果回传给模型，不预先替模型搜索、也不改写用户问题。 */
const Fangtx_TOOLS = [{
  type: 'function',
  function: {
    name: 'web_search',
    description: '联网搜索实时网页资料。需要最新信息、需要核实作品/图片中的事实、或用户明确要求联网时调用；返回标题、链接和摘要。搜索词请用《完整作品名》加作者，不要用「小说/讲什么/简介」等泛词；拿到相关资料后请尽快作答，一般 1-2 次搜索即可。',
    parameters: {
      type: 'object',
      properties: {
        query: { type: 'string', description: '要搜索的完整关键词，优先使用《作品全名》加作者，不要带「讲什么/简介」等疑问词' }
      },
      required: ['query']
    }
  }
}];

/** 执行模型发起的 web_search：真实 Bing 检索，结果原样回传给模型 */
async function Fangtx_runWebSearch(Fangtx_query) {
  const Fangtx_cleaned = String(Fangtx_query || '').trim().slice(0, 80);
  if (!Fangtx_cleaned) return { query: '', results: [] };
  /* 先原样执行模型给出的查询词；仅当 Bing 中文分词退化到无关结果时，工具内部做兼容性重搜 */
  const Fangtx_results = await Fangtx_searchForTool(Fangtx_cleaned);
  console.log('[Fangtx_aiChat][tool] web_search("' + Fangtx_cleaned + '") → ' + Fangtx_results.length + ' 条真实结果');
  return { query: Fangtx_cleaned, results: Fangtx_results };
}

/* 两个平台 × 各自两个模型（Flash 快 / Pro 强），密钥均只存 .env。
   前端传 provider（平台）与 model（该平台下的具体模型），后端只下发模型和平台名，绝不下发 key。 */
const Fangtx_PROVIDERS = {
  siliconflow: {
    label: 'SiliconFlow',
    apiKey: function () { return process.env.LLM_API_KEY; },
    apiUrl: function () { return process.env.LLM_API_URL || 'https://api.siliconflow.cn/v1/chat/completions'; },
    models: [
      { id: 'deepseek-ai/DeepSeek-V4-Flash', name: 'DeepSeek-V4-Flash', tier: 'Flash', vision: false },
      { id: 'deepseek-ai/DeepSeek-V4-Pro', name: 'DeepSeek-V4-Pro', tier: 'Pro', vision: false }
    ],
    defaultModel: function () { return process.env.LLM_MODEL || 'deepseek-ai/DeepSeek-V4-Flash'; }
  },
  deepseek: {
    label: 'DeepSeek 官方',
    apiKey: function () { return process.env.DEEPSEEK_API_KEY; },
    apiUrl: function () { return process.env.DEEPSEEK_API_URL || 'https://api.deepseek.com/chat/completions'; },
    models: [
      { id: 'deepseek-flash', name: 'DeepSeek-V4.1-Flash', tier: 'Flash', vision: true },
      { id: 'deepseek-v4-pro', name: 'DeepSeek-V4-Pro', tier: 'Pro', vision: false }
    ],
    defaultModel: function () { return process.env.DEEPSEEK_MODEL || 'deepseek-flash'; }
  }
};

function Fangtx_getProvider(Fangtx_name) {
  const Fangtx_key = String(Fangtx_name || '').toLowerCase();
  return Fangtx_PROVIDERS[Fangtx_key] ? Fangtx_key : 'siliconflow';
}

/** 校验并取实际模型：model 必须属于该平台白名单，否则退回该平台默认模型 */
function Fangtx_getModel(Fangtx_providerName, Fangtx_modelId) {
  const Fangtx_provider = Fangtx_PROVIDERS[Fangtx_providerName];
  const Fangtx_match = Fangtx_provider.models.find(function (Fangtx_item) { return Fangtx_item.id === Fangtx_modelId; });
  return Fangtx_match ? Fangtx_match.id : Fangtx_provider.defaultModel();
}

/** 供前端拉取「平台 + 模型」选项，不含任何密钥 */
function Fangtx_getModelOptions(Fangtx_req, Fangtx_res) {
  const Fangtx_options = Object.keys(Fangtx_PROVIDERS).map(function (Fangtx_key) {
    return {
      provider: Fangtx_key,
      label: Fangtx_PROVIDERS[Fangtx_key].label,
      defaultModel: Fangtx_PROVIDERS[Fangtx_key].defaultModel(),
      models: Fangtx_PROVIDERS[Fangtx_key].models
    };
  });
  Fangtx_ok(Fangtx_res, { options: Fangtx_options }, '获取模型选项成功');
}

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
async function Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText, Fangtx_providerName, Fangtx_modelId) {
  const Fangtx_resolvedProvider = Fangtx_getProvider(Fangtx_providerName);
  const Fangtx_provider = Fangtx_PROVIDERS[Fangtx_resolvedProvider];
  const Fangtx_model = Fangtx_getModel(Fangtx_resolvedProvider, Fangtx_modelId);
  const Fangtx_apiKey = Fangtx_provider.apiKey();
  if (!Fangtx_apiKey) return null;
  const Fangtx_prompt = '你是阅读助手。用户偏好：' + Fangtx_keyword + '。候选书籍：' + Fangtx_candidateText
    + '。请只返回 JSON：{"intent":"阅读意图","reason":"不超过60字的推荐理由","ids":[推荐书籍id数组，最多3个]}';
  const Fangtx_controller = new AbortController();
  const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 12000);
  try {
    const Fangtx_response = await Fangtx_fetchLLM(Fangtx_provider.apiUrl(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
      body: JSON.stringify({
        model: Fangtx_model,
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
    const Fangtx_providerName = (Fangtx_req.body || {}).provider;
    const Fangtx_modelId = (Fangtx_req.body || {}).model;
    if (!Fangtx_keyword) {
      Fangtx_fail(Fangtx_res, 400, '请输入你想看的题材或关键词', 400);
      return;
    }

    const Fangtx_result = await Fangtx_queryBooks({ page: 1, size: 10 });
    const Fangtx_all = await Fangtx_queryBooks({ page: 1, size: 50 });
    const Fangtx_candidateText = Fangtx_all.list.map(function (item) {
      return item.Fangtx_id + ':' + item.Fangtx_title + '(' + item.Fangtx_category + ')';
    }).join('，');

    let Fangtx_llmResult = await Fangtx_callLLM(Fangtx_keyword, Fangtx_candidateText, Fangtx_providerName, Fangtx_modelId);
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

/** 从 content（字符串或多模态数组）中提取纯文本，用于联网关键词 */
function Fangtx_extractText(Fangtx_content) {
  if (typeof Fangtx_content === 'string') return Fangtx_content;
  if (Array.isArray(Fangtx_content)) {
    return Fangtx_content
      .filter(function (Fangtx_part) { return Fangtx_part && Fangtx_part.type === 'text' && typeof Fangtx_part.text === 'string'; })
      .map(function (Fangtx_part) { return Fangtx_part.text; }).join(' ');
  }
  return '';
}

/** 清洗单条消息的 content：保留 text / image_url(data URI)，返回清洗结果与是否含图片 */
function Fangtx_cleanContent(Fangtx_raw, Fangtx_maxImages) {
  if (typeof Fangtx_raw === 'string') return { content: Fangtx_raw.slice(0, 4000), hasImage: false };
  if (!Array.isArray(Fangtx_raw)) return { content: '', hasImage: false };
  const Fangtx_parts = [];
  let Fangtx_imageCount = 0;
  for (const Fangtx_part of Fangtx_raw) {
    if (!Fangtx_part) continue;
    if (Fangtx_part.type === 'text' && typeof Fangtx_part.text === 'string' && Fangtx_part.text.trim()) {
      Fangtx_parts.push({ type: 'text', text: Fangtx_part.text.slice(0, 4000) });
    } else if (Fangtx_part.type === 'image_url' && Fangtx_part.image_url && typeof Fangtx_part.image_url.url === 'string') {
      const Fangtx_url = Fangtx_part.image_url.url;
      /* 只接受 data:image/ 内联图片，单张 ≤ 2MB，最多保留 maxImages 张，防止滥用 */
      if (Fangtx_url.indexOf('data:image/') === 0 && Fangtx_url.length <= 2 * 1024 * 1024 && Fangtx_imageCount < Fangtx_maxImages) {
        Fangtx_parts.push({ type: 'image_url', image_url: { url: Fangtx_url } });
        Fangtx_imageCount++;
      }
    }
  }
  return { content: Fangtx_parts, hasImage: Fangtx_imageCount > 0 };
}

/** AI 聊天：后端代理调用大模型，密钥只留在服务端；收发数据均打印到服务控制台 */
async function Fangtx_chat(Fangtx_req, Fangtx_res) {
  try {
    const Fangtx_body = Fangtx_req.body || {};
    const Fangtx_messages = Array.isArray(Fangtx_body.messages) ? Fangtx_body.messages : [];
    const Fangtx_cleanMessages = [];
    let Fangtx_hasImage = false;
    for (const Fangtx_item of Fangtx_messages.slice(-20)) {
      if (!Fangtx_item || ['system', 'user', 'assistant'].indexOf(Fangtx_item.role) < 0) continue;
      const Fangtx_cleaned = Fangtx_cleanContent(Fangtx_item.content, 4);
      if (!Fangtx_cleaned.content || (Array.isArray(Fangtx_cleaned.content) && !Fangtx_cleaned.content.length)) continue;
      Fangtx_cleanMessages.push({ role: Fangtx_item.role, content: Fangtx_cleaned.content });
      if (Fangtx_cleaned.hasImage) Fangtx_hasImage = true;
    }
    if (!Fangtx_cleanMessages.length) {
      Fangtx_fail(Fangtx_res, 400, '请输入聊天内容', 400);
      return;
    }
    /* 按前端选择切换平台与模型：siliconflow / deepseek，两套密钥互不混用 */
    const Fangtx_providerName = Fangtx_getProvider(Fangtx_body.provider);
    const Fangtx_provider = Fangtx_PROVIDERS[Fangtx_providerName];
    const Fangtx_model = Fangtx_getModel(Fangtx_providerName, Fangtx_body.model);
    const Fangtx_modelInfo = Fangtx_provider.models.find(function (Fangtx_item) { return Fangtx_item.id === Fangtx_model; }) || {};
    /* 服务端兜底校验：模型不支持图片时直接拒绝，不把图片发给会报 400 的接口 */
    if (Fangtx_hasImage && !Fangtx_modelInfo.vision) {
      Fangtx_fail(Fangtx_res, 400, '当前模型「' + (Fangtx_modelInfo.name || Fangtx_model) + '」无法识别图片，请切换到「DeepSeek 官方 · DeepSeek-V4.1-Flash」后再发送图片', 400);
      return;
    }
    const Fangtx_apiKey = Fangtx_provider.apiKey();
    if (!Fangtx_apiKey) {
      Fangtx_fail(Fangtx_res, 500, '服务端未配置「' + Fangtx_provider.label + '」的密钥，请在 .env 中补充', 500);
      return;
    }
    const Fangtx_apiUrl = Fangtx_provider.apiUrl();

    /* 三种情况：
       1) 普通聊天 + webSearch!==false：给模型 web_search 工具，由模型自己决定联网、自己生成关键词；
          后端只执行工具并回传真实结果，不完整改写用户问题，也不预先替模型搜索；
       2) 普通聊天 + webSearch===false：纯本地对话，不给工具；
       3) 书籍问答（有 book）：只用这本书简介回答，强制不联网、不给工具。
       前端自带的 system 消息一律不信任。 */
    const Fangtx_book = Fangtx_body.book && typeof Fangtx_body.book === 'object' ? Fangtx_body.book : null;
    const Fangtx_webSearch = !Fangtx_book && Fangtx_body.webSearch !== false;
    let Fangtx_searchResults = [];
    let Fangtx_searchQueries = [];
    let Fangtx_systemText;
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
    } else if (Fangtx_webSearch) {
      Fangtx_systemText = '你是一个有用的助手。你可以调用 web_search 工具进行真实联网搜索。'
        + '是否需要联网、搜索什么关键词，完全由你根据用户的完整问题和图片自行决定；'
        + '请直接使用用户消息原文理解问题，不要等待别人替你提取关键词或改写问题。'
        + '调用工具后，必须严格依据工具返回的真实资料回答：如实采用资料里的事实（作者、题材、剧情、平台等），'
        + '不要编造资料没有的信息；无关资料要剔除；资料冲突时指出不确定性。'
        + '搜索词尽量用《完整作品名》加作者，不要用泛词反复搜索；拿到相关资料后尽快给出答案。'
        + '回答末尾请用「参考来源：」列出你实际采用的资料标题和链接；如果没有可用资料，要如实说明。';
    } else {
      Fangtx_systemText = '你是一个有用的助手。当前未开启联网搜索，请仅基于你已有知识回答，不要声称查过实时资料。';
    }
    const Fangtx_payload = {
      model: Fangtx_model,
      messages: [{ role: 'system', content: Fangtx_systemText }].concat(Fangtx_cleanMessages),
      temperature: 0.7,
      /* 思考模型（DS-flash）在联网资料多或含图片时会产生大量 reasoning token，
         额度不足会导致正文为空，故这两种情况放大到 4096 */
      max_tokens: (Fangtx_hasImage || Fangtx_webSearch) ? 4096 : 1024
    };
    /* DS-flash 是思考模型，联网时用 low effort 减少思考 token，避免正文被挤掉 */
    if (Fangtx_providerName === 'deepseek' && Fangtx_model === 'deepseek-flash' && Fangtx_webSearch) {
      Fangtx_payload.effort = 'low';
    }
    /* 联网开关打开时，把真正的搜索工具交给模型；模型自己决定是否调用、搜什么词 */
    if (Fangtx_webSearch) {
      Fangtx_payload.tools = Fangtx_TOOLS;
      Fangtx_payload.tool_choice = 'auto';
    }

    /** 把模型发起的工具调用落地：执行真实搜索并把结果作为 tool 消息回传 */
    async function Fangtx_applyToolCalls(Fangtx_toolCalls, Fangtx_message) {
      const Fangtx_assistantMessage = {
        role: 'assistant',
        content: Fangtx_message.content || '',
        tool_calls: Fangtx_toolCalls.map(function (Fangtx_call) {
          return {
            id: Fangtx_call.id,
            type: 'function',
            function: { name: Fangtx_call.function && Fangtx_call.function.name, arguments: Fangtx_call.function && Fangtx_call.function.arguments }
          };
        })
      };
      /* DeepSeek 思考模型要求原样带回 reasoning_content，否则下一轮会报错 */
      if (Fangtx_message.reasoning_content) Fangtx_assistantMessage.reasoning_content = Fangtx_message.reasoning_content;
      Fangtx_payload.messages.push(Fangtx_assistantMessage);
      for (const Fangtx_call of Fangtx_toolCalls) {
        if (!Fangtx_call.function || Fangtx_call.function.name !== 'web_search') continue;
        let Fangtx_args = {};
        try { Fangtx_args = JSON.parse(Fangtx_call.function.arguments || '{}'); } catch (Fangtx_error) { Fangtx_args = {}; }
        const Fangtx_toolResult = await Fangtx_runWebSearch(Fangtx_args.query);
        if (Fangtx_toolResult.query) Fangtx_searchQueries.push(Fangtx_toolResult.query);
        for (const Fangtx_item of Fangtx_toolResult.results) {
          if (!Fangtx_searchResults.some(function (Fangtx_existing) { return Fangtx_existing.url === Fangtx_item.url; })) {
            Fangtx_searchResults.push(Fangtx_item);
          }
        }
        Fangtx_payload.messages.push({
          role: 'tool',
          tool_call_id: Fangtx_call.id,
          content: JSON.stringify(Fangtx_toolResult.results)
        });
      }
    }

    let Fangtx_reply = '';
    let Fangtx_usage = null;
    const Fangtx_maxRounds = 3;
    for (let Fangtx_round = 1; Fangtx_round <= Fangtx_maxRounds; Fangtx_round++) {
      console.log('[Fangtx_aiChat] ===== 第 ' + Fangtx_round + ' 轮发送给大模型的数据 ====='
        + '（服务商：' + Fangtx_provider.label + '，模型：' + Fangtx_payload.model + '）'
        + (Fangtx_book ? '（书籍问答·本地）' : (Fangtx_webSearch ? '（普通聊天·模型自主联网）' : '（普通聊天·本地）'))
        + (Fangtx_hasImage ? '（含图片）' : ''));
      /* 日志脱敏：图片 base64 只打印前缀，防止控制台被刷屏 */
      console.log(JSON.stringify(Fangtx_payload, function (Fangtx_key, Fangtx_value) {
        if (Fangtx_key === 'url' && typeof Fangtx_value === 'string' && Fangtx_value.indexOf('data:image/') === 0) {
          return Fangtx_value.slice(0, 40) + '...（base64 已省略，长度 ' + Fangtx_value.length + '）';
        }
        return Fangtx_value;
      }, 2));

      /* 网络抖动（ECONNRESET / 超时）时自动重试 */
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
          console.warn('[Fangtx_aiChat] 第 ' + Fangtx_round + ' 轮第 ' + Fangtx_attempt + ' 次请求失败：'
            + Fangtx_error.message + '（' + (Fangtx_code || '未知原因') + '）');
          if (Fangtx_attempt === Fangtx_maxAttempts) throw Fangtx_error;
          await new Promise(function (Fangtx_resolve) { setTimeout(Fangtx_resolve, 800 * Fangtx_attempt); });
        } finally {
          clearTimeout(Fangtx_timer);
        }
      }
      console.log('[Fangtx_aiChat] ===== 从大模型接收到的数据（第 ' + Fangtx_round + ' 轮） =====');
      console.log(Fangtx_text);
      if (!Fangtx_response || !Fangtx_response.ok) {
        Fangtx_fail(Fangtx_res, 502, '大模型连接不稳定，请稍后重试', 502);
        return;
      }
      let Fangtx_result;
      try { Fangtx_result = JSON.parse(Fangtx_text); } catch (Fangtx_error) {
        throw new Error('大模型响应不是合法 JSON');
      }
      Fangtx_usage = Fangtx_result.usage || Fangtx_usage;
      const Fangtx_choice = Fangtx_result.choices && Fangtx_result.choices[0];
      const Fangtx_message = (Fangtx_choice && Fangtx_choice.message) || {};
      const Fangtx_toolCalls = Array.isArray(Fangtx_message.tool_calls) ? Fangtx_message.tool_calls : [];

      /* 模型自己决定调用搜索工具：执行真实 Bing 检索，把结果作为 tool 消息回传给它 */
      if (Fangtx_toolCalls.length) {
        await Fangtx_applyToolCalls(Fangtx_toolCalls, Fangtx_message);
        console.log('[Fangtx_aiChat] 第 ' + Fangtx_round + ' 轮工具执行完毕，让模型基于真实资料继续作答');
        if (Fangtx_round < Fangtx_maxRounds) continue;
        /* 到达轮次上限：工具结果已回传，下面强制模型直接给出最终回答 */
        break;
      }

      Fangtx_reply = Fangtx_message.content || '';
      break;
    }

    /* 轮次上限时模型仍在发起工具调用，或只回了思考过程：让模型基于已收集的真实资料做最后一次作答（不再给工具） */
    if (!Fangtx_reply && Fangtx_webSearch && Fangtx_searchResults.length) {
      const Fangtx_finalPayload = Object.assign({}, Fangtx_payload);
      delete Fangtx_finalPayload.tools;
      delete Fangtx_finalPayload.tool_choice;
      Fangtx_finalPayload.messages = Fangtx_payload.messages.concat([{
        role: 'user',
        content: '请根据上面 web_search 工具返回的真实资料，直接给出最终回答并列出参考来源。不要再调用任何工具，不要再搜索。'
      }]);
      console.log('[Fangtx_aiChat] ===== 强制模型基于已收集资料给出最终回答 =====');
      let Fangtx_finalText = '';
      for (let Fangtx_attempt = 1; Fangtx_attempt <= 5; Fangtx_attempt++) {
        const Fangtx_controller = new AbortController();
        const Fangtx_timer = setTimeout(function () { Fangtx_controller.abort(); }, 120000);
        try {
          const Fangtx_finalResponse = await Fangtx_fetchLLM(Fangtx_apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + Fangtx_apiKey },
            body: JSON.stringify(Fangtx_finalPayload),
            signal: Fangtx_controller.signal
          });
          Fangtx_finalText = await Fangtx_finalResponse.text();
          console.log('[Fangtx_aiChat] ===== 最终回答原始数据 =====\n' + Fangtx_finalText);
          const Fangtx_finalResult = JSON.parse(Fangtx_finalText);
          Fangtx_usage = Fangtx_finalResult.usage || Fangtx_usage;
          const Fangtx_finalChoice = Fangtx_finalResult.choices && Fangtx_finalResult.choices[0];
          Fangtx_reply = (Fangtx_finalChoice && Fangtx_finalChoice.message && Fangtx_finalChoice.message.content) || '';
          break;
        } catch (Fangtx_error) {
          console.warn('[Fangtx_aiChat] 最终作答第 ' + Fangtx_attempt + ' 次失败：' + Fangtx_error.message);
          if (Fangtx_attempt === 5) throw Fangtx_error;
          await new Promise(function (Fangtx_resolve) { setTimeout(Fangtx_resolve, 800 * Fangtx_attempt); });
        } finally {
          clearTimeout(Fangtx_timer);
        }
      }
    }
    if (!Fangtx_reply) Fangtx_reply = '（模型本次只返回了思考过程，没有生成正文，请重试或换一个模型）';

    /* 兜底：模型偶尔忽略「列出参考来源」的要求，由服务端用真实检索结果补上；无结果时不伪造来源 */
    if (Fangtx_webSearch && Fangtx_searchResults.length && Fangtx_reply
      && Fangtx_reply.indexOf('参考来源') < 0) {
      Fangtx_reply += '\n\n参考来源：\n' + Fangtx_searchResults.map(function (Fangtx_item, Fangtx_index) {
        return (Fangtx_index + 1) + '. ' + Fangtx_item.title + ' — ' + Fangtx_item.url;
      }).join('\n');
      console.log('[Fangtx_aiChat] 模型未列参考来源，已由服务端按真实检索结果补齐');
    }
    Fangtx_ok(Fangtx_res, {
      reply: Fangtx_reply || '',
      model: Fangtx_payload.model,
      provider: Fangtx_providerName,
      providerLabel: Fangtx_provider.label,
      modelName: (Fangtx_provider.models.find(function (Fangtx_item) { return Fangtx_item.id === Fangtx_model; }) || {}).name || Fangtx_model,
      mode: Fangtx_book ? 'book' : 'general',
      webSearch: Fangtx_webSearch === true,
      searchResults: Fangtx_searchResults,
      searchKeywords: Fangtx_searchQueries,
      detectedAuthor: '',
      usage: Fangtx_usage
    }, 'AI 聊天成功');
  } catch (Fangtx_error) {
    console.error('[Fangtx_aiChat] 调用大模型失败：', Fangtx_error);
    Fangtx_fail(Fangtx_res, 500, '连接大模型失败，请稍后重试', 500);
  }
}

module.exports = { Fangtx_recommend, Fangtx_chat, Fangtx_getModelOptions };
