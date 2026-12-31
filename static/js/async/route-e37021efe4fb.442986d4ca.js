"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tfb"],{GI6(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function o(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"openai",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openai",children:"#"}),"OpenAI"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"OpenAI"})," 集成 集成为 Home Assistant 添加由 ",(0,r.jsx)(s.a,{href:"https://www.openai.com",rel:"noopener noreferrer",target:"_blank",children:"OpenAI"})," 提供支持的对话代理、AI 任务、语音转文字和文字转语音功能。"]}),`
`,(0,r.jsxs)(s.p,{children:["控制 Home Assistant 是通过向 AI 提供",(0,r.jsx)(s.strong,{children:"设备控制"}),"工具集来实现的。你可以在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 已公开实体页面 in your Home Assistant instance."})})," 中控制它可以访问哪些设备和实体。AI 可以为你提供有关设备的信息并控制它们。"]}),`
`,(0,r.jsxs)(s.p,{children:["当你通过 assistant 与 OpenAI 对话代理交谈时，Home Assistant 会首先检查你的",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当你直接调用对话代理时（例如使用 ",(0,r.jsx)(s.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当你回答对话代理的后续问题时，句子触发器也不会运行。"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成需要 API 密钥才能使用，",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account/api-keys",rel:"noopener noreferrer",target:"_blank",children:"你可以在此处生成密钥。"}),"。这是一项付费服务，我们建议你在 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 门户"}),"中密切关注你的费用，并配置",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account/billing/limits",rel:"noopener noreferrer",target:"_blank",children:"用量限制"}),"，以避免因使用该服务而产生意外费用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsxs)(s.p,{children:[`
此集成仅适用于官方 OpenAI API 端点，不支持与 OpenAI API 兼容的第三方服务、代理或其他后端。如果你需要支持其他提供商，可以考虑使用 `,(0,r.jsx)(s.a,{href:"/home-assistant/integrations/open_router/index.html",children:"OpenRouter 集成"}),"作为替代方案。"]})}),`
`,(0,r.jsx)(s.p,{children:"OpenAI 密钥用于对 OpenAI API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["登录 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 门户"}),"或注册一个账户。"]}),`
`,(0,r.jsx)(s.li,{children:"使用有效的信用卡启用账单功能。"}),`
`,(0,r.jsxs)(s.li,{children:["配置",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account/billing/limits",rel:"noopener noreferrer",target:"_blank",children:"用量限制"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["访问 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account/api-keys",rel:"noopener noreferrer",target:"_blank",children:"API 密钥页面"}),"以获取用于配置集成的 API 密钥。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 OpenAI service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openai_conversation",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openai_conversation",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"OpenAI"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：来自 OpenAI 的用于身份验证的 API 密钥。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["要在设置完成后更改 API 密钥，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 OpenAI 集成条目上的三个点 [mdi:dots-vertical] 菜单，然后选择",(0,r.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 OpenAI 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 OpenAI 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["该集成提供以下类型的服务。每种类型在集成页面上都有自己的按钮，例如",(0,r.jsx)(s.strong,{children:"添加对话代理"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/conversation/index.html",children:"对话代理"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"})}),`
`,(0,r.jsx)(s.li,{children:"AI 任务评估"}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/stt/index.html",children:"语音转文字（STT）"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"/home-assistant/integrations/tts/index.html",children:"文字转语音（TTS）"})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"对话代理和 AI 任务具有以下配置选项。某些选项仅对其中之一或某些模型可用。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Instructions"})}),"：关于 AI 应如何响应你的请求的指令。使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant 模板"}),"编写。仅对对话代理可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"AI tools"})}),"：",(0,r.jsx)(s.strong,{children:"设备控制"}),"仅访问你",(0,r.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,r.jsx)(s.strong,{children:"Home Assistant"})," 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。仅对对话代理可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Recommended model settings"})}),"：如果启用，将选择推荐的模型和设置。默认启用。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["如果你关闭",(0,r.jsx)(s.strong,{children:"推荐模型设置"}),"，则可以配置以下选项："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Model"})}),"：GPT 语言模型用于文本生成。你可以在 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/docs/models",rel:"noopener noreferrer",target:"_blank",children:"ChatGPT 文档"}),'中找到有关可用模型的更多详细信息。默认值为 "gpt-4o-mini"。']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Maximum tokens to return in response"})}),"：AI 模型在其响应中可以生成的最大 token 数。默认值为 3000。更多信息请参阅 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/docs/guides/completion/introduction",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 补全文档"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Temperature"})}),"：一个决定模型在生成文本时应使用的创造性和冒险程度的值。较高的 temperature 意味着模型更可能生成意想不到的结果，而较低的 temperature 会产生更确定性的结果。接受 0 到 2 之间的值。默认值为 1。对于 ",(0,r.jsx)(s.code,{children:"gpt-5"})," 和 ",(0,r.jsx)(s.code,{children:"gpt-6"})," 模型，仅在",(0,r.jsx)(s.strong,{children:"推理力度"}),"设置为",(0,r.jsx)(s.strong,{children:"无"}),"时适用。更多信息请参阅 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/docs/guides/completion/introduction",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 补全文档"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Top P"})}),"：temperature 的替代方案。Top P 将模型限制为概率之和等于 Top P 值的最可能的词。较低的 Top P 意味着模型只考虑最可能的词。较高的 Top P 意味着它也会考虑不太可能的词。接受 0 到 1 之间的值。默认值为 1。对于 ",(0,r.jsx)(s.code,{children:"gpt-5"})," 和 ",(0,r.jsx)(s.code,{children:"gpt-6"})," 模型，仅在",(0,r.jsx)(s.strong,{children:"推理力度"}),"设置为",(0,r.jsx)(s.strong,{children:"无"}),"时适用。更多信息请参阅 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/docs/api-reference/completions/create#completions/create-top_p",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 补全 API 参考"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Store requests and responses in OpenAI"})}),"：如果启用，OpenAI 将存储请求和响应，你可以在 OpenAI 仪表盘日志中查看它们。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Service tier"})}),"：可用的服务层级包括 Auto、Standard、Flex 和 Priority。Flex 层级以较慢的响应时间换取更低的成本，这对于后台自动化可能很有用。",(0,r.jsx)(s.a,{href:"https://openai.com/api-priority-processing/",rel:"noopener noreferrer",target:"_blank",children:"优先处理"}),"以更高的价格提供比 Standard 层级显著更低且更一致的延迟。Auto 是默认值，它使用",(0,r.jsx)(s.a,{href:"https://platform.openai.com/settings/organization/projects",rel:"noopener noreferrer",target:"_blank",children:"项目设置"}),"。有关支持的模型的详细信息，请参阅",(0,r.jsx)(s.a,{href:"https://developers.openai.com/api/docs/pricing",rel:"noopener noreferrer",target:"_blank",children:"定价"}),"。当所选层级由于容量或爬坡速率限制而不可用时，请求将按 Standard 层级处理，并按 Standard 层级价格收费。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Pro mode"})}),"：执行更多的模型运算，以提高困难任务的可靠性并返回单个最终答案。当质量比延迟和 token 用量更重要时启用它。Pro 模式会汇总为产生最终答案而执行的模型运算，并按所选模型的标准 token 费率对这些 token 计费。Pro 模式比标准模式执行更多的模型运算，从而增加 token 用量和成本。此参数仅适用于 GPT-5.6 及更高版本；现有的 Pro 模型 ID 保持其当前的行为和定价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Enable web search"})}),"：启用 OpenAI 提供的",(0,r.jsx)(s.a,{href:"https://openai.com/index/new-tools-for-building-agents/#web-search",rel:"noopener noreferrer",target:"_blank",children:"网页搜索工具"}),"。对话和 AI 任务子条目为支持的模型提供此选项。对于 AI 任务（包括具有结构化输出的任务），网页搜索和代码解释器可以一起启用。当",(0,r.jsx)(s.strong,{children:"推理力度"}),"选项设置为",(0,r.jsx)(s.strong,{children:"最小"}),"时不可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Search context size"})}),"：搜索由一个单独的微调模型执行，该模型拥有自己的上下文和自己的",(0,r.jsx)(s.a,{href:"https://platform.openai.com/docs/pricing#built-in-tools",rel:"noopener noreferrer",target:"_blank",children:"定价"}),"。此参数控制从网络检索多少上下文以帮助该工具形成响应。搜索工具使用的 token 不会影响主模型的上下文窗口。这些 token 也不会从一轮延续到另一轮——它们仅用于形成工具响应，然后被丢弃。此参数会影响搜索质量、成本和延迟。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Include home location"})}),"：此参数允许在搜索期间使用你的 Home Assistant 实例的位置，以提供更相关的搜索结果。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Include links in web search results"})}),"：如果启用，答案可以包含搜索所使用的网页链接。如果禁用，将要求模型不包含来源引用。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Enable code interpreter tool"})}),"：允许模型运行 Python 代码来回答问题。默认禁用。某些模型不可用，例如 ",(0,r.jsx)(s.code,{children:"gpt-5-pro"})," 和 Codex 模型。当",(0,r.jsx)(s.strong,{children:"推理力度"}),"选项设置为",(0,r.jsx)(s.strong,{children:"最小"}),"时也不可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Reasoning effort"})}),"：模型在回答之前进行推理的程度。更多的推理可以改善对困难问题的回答，但耗时更长且使用更多 token。仅适用于推理模型，例如 ",(0,r.jsx)(s.code,{children:"o"})," 系列、",(0,r.jsx)(s.code,{children:"gpt-5"})," 和 ",(0,r.jsx)(s.code,{children:"gpt-6"}),"，但不适用于 ",(0,r.jsx)(s.code,{children:"gpt-5-pro"}),"。选项取决于模型，包括",(0,r.jsx)(s.strong,{children:"无"}),"、",(0,r.jsx)(s.strong,{children:"最小"}),"、",(0,r.jsx)(s.strong,{children:"低"}),"、",(0,r.jsx)(s.strong,{children:"中"}),"、",(0,r.jsx)(s.strong,{children:"高"}),"、",(0,r.jsx)(s.strong,{children:"超高"}),"和",(0,r.jsx)(s.strong,{children:"最大"}),"。默认值为",(0,r.jsx)(s.strong,{children:"低"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Reasoning summary"})}),"：模型推理摘要的长度和详细程度。选项包括",(0,r.jsx)(s.strong,{children:"关闭"}),"、",(0,r.jsx)(s.strong,{children:"自动"}),"、",(0,r.jsx)(s.strong,{children:"简洁"}),"和",(0,r.jsx)(s.strong,{children:"详细"}),"。",(0,r.jsx)(s.strong,{children:"简洁"}),"不适用于 ",(0,r.jsx)(s.code,{children:"o"})," 系列模型。默认值为",(0,r.jsx)(s.strong,{children:"自动"}),"。仅适用于推理模型。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Image generation model"})}),"：AI 任务用于生成图像的模型。仅适用于 AI 任务，且仅适用于支持图像生成的模型。默认值为 ",(0,r.jsx)(s.code,{children:"gpt-image-2.5-flare"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["这些选项中的大多数位于对话框的第二步",(0,r.jsx)(s.strong,{children:"模型特定选项"}),"中。显示哪些选项取决于你选择的模型。"]}),`
`,(0,r.jsx)(s.p,{children:"语音转文字（STT）子条目具有以下配置选项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Instructions"})}),"：可用于提高转录质量的指令，通过为模型提供额外的上下文，类似于你提示其他 LLM 的方式。模型将尝试匹配提示的风格、语言和上下文。你还可以使用它传入一个包含常见易误解单词的正确拼写的词典。请查看 ",(0,r.jsx)(s.a,{href:"https://developers.openai.com/api/docs/guides/speech-to-text#prompting",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 关于提示 STT 模型的指南"}),"以获取更多提示。此处不支持模板。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Model"})}),"：用于音频转录的语音转文字模型。选择 ",(0,r.jsx)(s.code,{children:"gpt-4o-transcribe"}),"、",(0,r.jsx)(s.code,{children:"gpt-4o-mini-transcribe"})," 或 ",(0,r.jsx)(s.code,{children:"whisper-1"}),"，或输入其他模型的名称。默认值为 ",(0,r.jsx)(s.code,{children:"gpt-4o-mini-transcribe"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"文字转语音（TTS）子条目具有以下配置选项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Instructions"})}),"：关于 AI 应如何朗读你的文本的指令。你可以提示模型控制语音的各个方面，包括口音、情感范围、语调、模仿、语速、音调、耳语等。此处不支持模板。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Speed"})}),"：额外调整生成语音的速度。接受 0.25 到 4.0 之间的值，其中 1.0 为默认速度。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["文字转语音始终使用 ",(0,r.jsx)(s.code,{children:"gpt-4o-mini-tts"})," 模型。"]}),`
`,(0,r.jsx)(s.p,{children:"AI 任务评估子条目具有以下配置选项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Model"})}),"：用于评估 AI 任务的模型。默认值为 ",(0,r.jsx)(s.code,{children:"gpt-6-luna"}),"。你也可以输入其他模型的名称。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"通过电话与超级马里奥交谈",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过电话与超级马里奥交谈",children:"#"}),"通过电话与超级马里奥交谈"]}),`
`,(0,r.jsxs)(s.p,{children:["你可以使用 OpenAI 集成来",(0,r.jsx)(s.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"与超级马里奥交谈，并且如果需要，让它控制你家中的设备"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["不支持一些较旧的模型，例如 ",(0,r.jsx)(s.code,{children:"o1-mini"}),"、",(0,r.jsx)(s.code,{children:"o1-preview"})," 和实时预览模型。如果你选择其中之一，Home Assistant 会显示",(0,r.jsx)(s.strong,{children:"此模型不受支持，请选择其他模型"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"OpenAI 再次要求输入 API 密钥"}),`
`,(0,r.jsxs)(s.h3,{id:"症状需要重新身份验证请输入你更新后的-api-密钥",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状需要重新身份验证请输入你更新后的-api-密钥",children:"#"}),'症状："需要重新身份验证。请输入你更新后的 API 密钥。"']}),`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 中，OpenAI 列在",(0,r.jsx)(s.strong,{children:"需要注意"}),"之下。当你选择",(0,r.jsx)(s.strong,{children:"重新配置"}),'时，对话框会显示消息"需要重新身份验证。请输入你更新后的 API 密钥。"']}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"当 Home Assistant 启动该集成时，OpenAI 拒绝了该 API 密钥。例如，当密钥在 OpenAI 门户中被删除时会发生这种情况。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/account/api-keys",rel:"noopener noreferrer",target:"_blank",children:"API 密钥页面"}),"上，创建一个新的 API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在",(0,r.jsx)(s.strong,{children:"需要注意"}),"下，在 OpenAI 卡片上选择",(0,r.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入新的 API 密钥，然后选择",(0,r.jsx)(s.strong,{children:"提交"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：集成被重新设置，OpenAI 不再列在",(0,r.jsx)(s.strong,{children:"需要注意"}),"之下。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"修复问题：需要组织验证"}),`
`,(0,r.jsxs)(s.h3,{id:"症状你的组织必须经过验证才能使用此模型",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状你的组织必须经过验证才能使用此模型",children:"#"}),'症状："你的组织必须经过验证才能使用此模型。"']}),`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})})," 中，出现修复问题",(0,r.jsx)(s.strong,{children:"需要组织验证"}),"。当对话代理或 AI 任务使用需要经过验证的组织的模型时会出现此问题。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["OpenAI 仅允许经过验证的组织使用某些模型。你选择的模型就是其中之一。详情请参阅 ",(0,r.jsx)(s.a,{href:"https://help.openai.com/en/articles/10910291-api-organization-verification",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 关于组织验证的帮助文章"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.a,{href:"https://platform.openai.com/settings/organization/general",rel:"noopener noreferrer",target:"_blank",children:"OpenAI 组织设置"}),"中，选择",(0,r.jsx)(s.strong,{children:"验证组织"}),"，并按照步骤操作。"]}),`
`,(0,r.jsx)(s.li,{children:"等待最多 15 分钟。OpenAI 授予你对该模型的访问权限可能需要这么长时间。"}),`
`,(0,r.jsxs)(s.li,{children:[`再次与对话代理交谈，或再次运行 AI 任务。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：模型会回答。修复问题将保留在列表中，直到 Home Assistant 重启。"}),`
`,(0,r.jsxs)(s.li,{children:["如果你不想验证你的组织，请改为选择其他模型。为此，在 OpenAI 集成页面上，在对话代理或 AI 任务所在的行中，选择",(0,r.jsx)(s.strong,{children:"重新配置对话代理"}),"或",(0,r.jsx)(s.strong,{children:"重新配置 AI 任务"})," [mdi:cog-outline]。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外的步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopenai_conversation.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"通过电话与超级马里奥交谈",text:"通过电话与超级马里奥交谈",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状需要重新身份验证请输入你更新后的-api-密钥",text:'症状："需要重新身份验证。请输入你更新后的 API 密钥。"',depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状你的组织必须经过验证才能使用此模型",text:'症状："你的组织必须经过验证才能使用此模型。"',depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenAI",headingTitle:"OpenAI",frontmatter:{title:"OpenAI",ha_release:2023.2,ha_domain:"openai_conversation",related:[{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"创建 AI 个性"},{url:"https://platform.openai.com/account/api-keys"},{title:"OpenAI API 密钥"},{url:"https://www.openai.com"},{title:"OpenAI"}],ha_integration_type:"service",ha_category:["AI models","Speech"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Shulyaka"],ha_platforms:["ai_task","conversation","diagnostics","stt","tts"],description:"在 Home Assistant 中使用 OpenAI 模型作为对话代理、AI 任务、语音转文字和文字转语音。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 OpenAI 模型作为对话代理、AI 任务、语音转文字和文字转语音。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);