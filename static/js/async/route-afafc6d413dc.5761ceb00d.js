"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o3g"],{PT(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"anthropic",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#anthropic",children:"#"}),"Anthropic"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Anthropic"})," 集成 为 Home Assistant 添加了由 ",(0,n.jsx)(s.a,{href:"https://www.anthropic.com",rel:"noopener noreferrer",target:"_blank",children:"Anthropic"})," 的 Claude 模型驱动的对话代理和 AI 任务实体。"]}),`
`,(0,n.jsxs)(s.p,{children:["控制 Home Assistant 的方式是让 AI 访问",(0,n.jsx)(s.strong,{children:"设备控制"}),"这组工具。您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 已公开实体页面 in your Home Assistant instance."})})," 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。"]}),`
`,(0,n.jsxs)(s.p,{children:["当您通过 assistant 与 Anthropic 对话代理交谈时，Home Assistant 会首先检查您的",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 ",(0,n.jsx)(s.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。"]}),`
`,(0,n.jsxs)(s.p,{children:["法律声明：个人和爱好者欢迎使用 Anthropic API ",(0,n.jsx)(s.a,{href:"https://support.anthropic.com/en/articles/8987200-can-i-use-the-claude-api-for-individual-use",rel:"noopener noreferrer",target:"_blank",children:"进行个人使用"}),"，但无论您是个人还是代表公司，API 的使用均受其",(0,n.jsx)(s.a,{href:"https://www.anthropic.com/legal/commercial-terms",rel:"noopener noreferrer",target:"_blank",children:"商业服务条款"}),"约束。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["此集成需要 API 密钥才能使用，",(0,n.jsx)(s.a,{href:"https://console.anthropic.com/settings/keys",rel:"noopener noreferrer",target:"_blank",children:"您可以在此处生成"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["这是一项付费服务，我们建议您在 ",(0,n.jsx)(s.a,{href:"https://console.anthropic.com/settings/cost",rel:"noopener noreferrer",target:"_blank",children:"Anthropic 门户"}),"中密切关注您的费用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"生成-api-密钥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成-api-密钥",children:"#"}),"生成 API 密钥"]}),`
`,(0,n.jsx)(s.p,{children:"Anthropic API 密钥用于对 Anthropic API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录 ",(0,n.jsx)(s.a,{href:"https://console.anthropic.com",rel:"noopener noreferrer",target:"_blank",children:"Anthropic 门户"}),"或注册一个账户。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.a,{href:"https://console.anthropic.com/settings/plans",rel:"noopener noreferrer",target:"_blank",children:"套餐页面"}),"上使用有效的信用卡启用计费。"]}),`
`,(0,n.jsxs)(s.li,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://console.anthropic.com/settings/keys",rel:"noopener noreferrer",target:"_blank",children:"API 密钥页面"}),"以获取用于配置集成的 API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Anthropic service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=anthropic",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=anthropic",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Anthropic"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"API key"})}),"：来自 Anthropic 的用于身份验证的 API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Anthropic 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Anthropic 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"该集成提供以下类型的子条目："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"/home-assistant/integrations/conversation/index.html",children:"对话"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Instructions"})}),"：给 AI 的关于如何响应您请求的指令。使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant 模板"}),"编写。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"AI tools"})}),"：",(0,n.jsx)(s.strong,{children:"设备控制"}),"仅访问您",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,n.jsx)(s.strong,{children:"Home Assistant"})," 可访问所有内容，且仅对管理员有效，不适用于语音卫星设备。详情请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Recommended settings"})}),"：如果启用，将选择推荐的模型和设置。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您选择不使用推荐设置，可以配置以下选项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Model"})}),"：将用于完成您提示词的模型。更多详情和选项请参阅",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/models/overview",rel:"noopener noreferrer",target:"_blank",children:"模型概览"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Maximum tokens to return in response"})}),"：要生成的最大输出 token 数，包括思考 token 和最终响应。Claude 可能会在达到此限制之前停止。启用思考时，请为推理和答案都留出足够空间。上限取决于所选模型；详情请参阅",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/models/overview",rel:"noopener noreferrer",target:"_blank",children:"模型概览"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Caching strategy"})}),"：通过允许从提示词中的特定前缀恢复来优化您的 API 使用。这可以显著减少多轮对话的处理时间和成本，但可能会增加单轮对话的成本。缓存持续时间为 5 分钟，缓存写入按基础输入 token 价格的 1.25 倍",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/prompt-caching#pricing",rel:"noopener noreferrer",target:"_blank",children:"计费"}),"，缓存读取 token 为基础输入 token 价格的 0.1 倍。这意味着如果您可能会调用工具来控制您的家（这也算作多轮对话），或者向模型回复后续问题，缓存可以降低您的成本和延迟。有 3 种缓存策略可用：",(0,n.jsx)(s.code,{children:"Disabled"}),"（如果您经常提出没有后续问题的常识性问题）、",(0,n.jsx)(s.code,{children:"System prompt"}),"（缓存系统提示词和工具，适用于您经常进行简短对话，例如询问时间或开灯）和 ",(0,n.jsx)(s.code,{children:"Full"}),"（缓存每条用户消息，适用于您经常进行长对话）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Thinking type"})}),"：控制 Claude 何时花费额外的 token 来推理请求或工具结果。",(0,n.jsx)(s.strong,{children:"Disabled"})," 关闭思考，",(0,n.jsx)(s.strong,{children:"Enabled"})," 使用思考预算，",(0,n.jsx)(s.strong,{children:"Adaptive"})," 让 Claude 决定何时思考以及思考多少。",(0,n.jsx)(s.strong,{children:"Between tool calls"})," 关闭预先思考，因此 Claude 在回答之前不会思考，只在工具调用之间写简短的笔记。对于无法关闭思考的模型（如 Claude Sonnet 5.5），这是最低的设置。在支持该功能的模型上，默认值为 ",(0,n.jsx)(s.strong,{children:"Adaptive"}),"。如果所选模型仅支持一种类型，则不显示此选项。详情请参阅",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/thinking",rel:"noopener noreferrer",target:"_blank",children:"思考"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Thinking budget"})}),"：当",(0,n.jsx)(s.strong,{children:"思考类型"}),"为 ",(0,n.jsx)(s.strong,{children:"Enabled"})," 时，可用于",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/extended-thinking",rel:"noopener noreferrer",target:"_blank",children:"扩展思考"}),"的 token 数。预算必须小于",(0,n.jsx)(s.strong,{children:"响应中返回的最大 token 数"}),"。更大的预算可以改善复杂请求的推理，但可能会增加响应时间和成本。此选项在支持手动扩展思考的模型上可用，在其他思考类型下不使用。要关闭思考，请在",(0,n.jsx)(s.strong,{children:"思考类型"}),"下选择 ",(0,n.jsx)(s.strong,{children:"Disabled"}),"（如果模型支持）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Effort"})}),"：控制 Claude 在响应中投入多少工作，在彻底性、响应时间和 token 使用之间取得平衡。根据模型的不同，可用级别为 ",(0,n.jsx)(s.strong,{children:"Low"}),"、",(0,n.jsx)(s.strong,{children:"Medium"}),"、",(0,n.jsx)(s.strong,{children:"High"}),"、",(0,n.jsx)(s.strong,{children:"X-High"})," 和 ",(0,n.jsx)(s.strong,{children:"Max"}),"。默认值为 ",(0,n.jsx)(s.strong,{children:"Low"}),"。Effort 独立于",(0,n.jsx)(s.strong,{children:"思考类型"}),"应用，包括在禁用思考或在同时支持两者的模型上使用手动思考预算时。某些模型在更高的 effort 级别下需要思考。",(0,n.jsx)(s.strong,{children:"X-High"})," 和 ",(0,n.jsx)(s.strong,{children:"Max"})," 不适用于 ",(0,n.jsx)(s.strong,{children:"Between tool calls"}),"。详情请参阅 ",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/effort",rel:"noopener noreferrer",target:"_blank",children:"effort"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Code execution"})}),"：启用服务器端",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool",rel:"noopener noreferrer",target:"_blank",children:"代码执行工具"}),"。使用此工具，模型可以在安全的沙盒环境中分析数据、执行复杂计算、运行系统命令，包括编写代码。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Enable web search"})}),"：启用服务器端",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool",rel:"noopener noreferrer",target:"_blank",children:"网络搜索工具"}),"，直接访问实时网络内容，使其能够用超出其知识截止日期的最新信息回答问题。请注意，此工具有自己的",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#usage-and-pricing",rel:"noopener noreferrer",target:"_blank",children:"定价"}),"。在支持",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool#dynamic-filtering",rel:"noopener noreferrer",target:"_blank",children:"动态过滤"}),"的模型上，还应启用",(0,n.jsx)(s.strong,{children:"代码执行"}),"，以便在将搜索结果添加到对话之前对其进行过滤。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Maximum web searches"})}),"：限制每个用户请求可以执行的网络搜索次数。达到限制后，在该对话期间将不再执行其他搜索。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Include home location"})}),"：此参数允许您根据 Home Assistant 的位置对搜索结果进行本地化。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Enable web fetch"})}),"：启用服务器端",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool",rel:"noopener noreferrer",target:"_blank",children:"网页抓取工具"}),"，以实时网络内容增强 Claude 的上下文。该工具允许 Claude 从指定的网页和 PDF 文档中检索完整内容。请注意，出于安全原因，网页抓取工具只能抓取之前出现在对话上下文中的 URL。这包括用户消息中的 URL、客户端工具结果中的 URL，以及之前网络搜索或网页抓取结果中的 URL。此工具有自己的",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool#usage-and-pricing",rel:"noopener noreferrer",target:"_blank",children:"定价"}),"。在支持动态过滤的模型上，还应启用",(0,n.jsx)(s.strong,{children:"代码执行"}),"，以便在将抓取的内容添加到对话之前对其进行过滤。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Maximum web fetches"})}),"：限制每个用户请求可以执行的网页抓取次数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Enable tool search tool"})}),"：使用",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool",rel:"noopener noreferrer",target:"_blank",children:"此工具"}),"，Claude 不再将所有工具定义预先加载到上下文窗口中，而是搜索工具目录并仅加载它需要的工具。如果您不需要每次都控制设备，或者您的提示词很长或有很多额外的工具，这可能会提高性能。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"模型",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模型",children:"#"}),"模型"]}),`
`,(0,n.jsx)(s.p,{children:"该集成使用 Anthropic 报告的功能和 token 限制来为所选模型提供设置。新发布的模型如果引入了不向后兼容的 API 更改，可能需要更新 Home Assistant。"}),`
`,(0,n.jsxs)(s.p,{children:["Anthropic 会随时间推移",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/about-claude/model-deprecations",rel:"noopener noreferrer",target:"_blank",children:"弃用和停用模型"}),"。已弃用的模型在停用之前仍可使用，但您应在停用日期之前替换它们。已停用的模型不再可用，也无法在集成中选择。"]}),`
`,(0,n.jsxs)(s.p,{children:["当配置的模型被弃用或停用时，Home Assistant 会创建一个修复问题。打开",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"系统"})," > ",(0,n.jsx)(s.strong,{children:"修复"}),"，并为每个受影响的对话或 AI 任务配置选择一个有效的替代模型。"]}),`
`,(0,n.jsxs)(s.h3,{id:"功能矩阵",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能矩阵",children:"#"}),"功能矩阵"]}),`
`,(0,n.jsxs)(s.p,{children:["下表描述了支持和不支持哪些 ",(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/overview",rel:"noopener noreferrer",target:"_blank",children:"API 功能"}),"。一般来说，我们不支持 beta 功能。"]}),`
`,(0,n.jsxs)(s.h4,{id:"模型功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模型功能",children:"#"}),"模型功能"]}),`







































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"功能"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"状态"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/context-windows",rel:"noopener noreferrer",target:"_blank",children:"上下文窗口"})}),(0,n.jsx)(s.td,{children:"最多 1M token，用于处理大型文档、庞大的代码库和长对话。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsx)(s.td,{children:"这是基本功能，默认支持"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/thinking",rel:"noopener noreferrer",target:"_blank",children:"自适应思考"})}),(0,n.jsx)(s.td,{children:"让 Claude 根据请求决定何时思考以及思考多少。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["在可用的情况下，在",(0,n.jsx)(s.strong,{children:"思考类型"}),"下选择 ",(0,n.jsx)(s.strong,{children:"Adaptive"}),"，并使用 ",(0,n.jsx)(s.strong,{children:"Effort"})," 调整 Claude 在响应中投入的工作量"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/batch-processing",rel:"noopener noreferrer",target:"_blank",children:"批处理"})}),(0,n.jsx)(s.td,{children:"异步处理大量请求以节省成本。每批发送多个查询。批处理 API 调用的成本比标准 API 调用低 50%。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能不适用于 Home Assistant。目前批处理没有明确的智能家居用例。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/citations",rel:"noopener noreferrer",target:"_blank",children:"引用"})}),(0,n.jsx)(s.td,{children:"将 Claude 的响应建立在源文档的基础上。通过引用，Claude 可以提供对其用于生成响应的确切句子和段落的详细参考，从而产生更可验证、更值得信赖的输出。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"我们支持接收引用，但目前不在界面中显示它们"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/data-residency",rel:"noopener noreferrer",target:"_blank",children:"数据驻留"})}),(0,n.jsxs)(s.td,{children:["使用地理控制来控制模型推理的运行位置。通过 ",(0,n.jsx)(s.code,{children:"inference_geo"})," 参数为每个请求指定 ",(0,n.jsx)(s.code,{children:'"global"'})," 或 ",(0,n.jsx)(s.code,{children:'"us"'})," 路由。"]}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"我们以后可能会添加支持，但不清楚为什么您在 Home Assistant 中需要这个"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/effort",rel:"noopener noreferrer",target:"_blank",children:"Effort"})}),(0,n.jsx)(s.td,{children:"使用 effort 参数控制 Claude 响应时使用的 token 数量，在响应彻底性和 token 效率之间进行权衡。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["在支持该功能的模型上使用 ",(0,n.jsx)(s.strong,{children:"Effort"}),"，包括在禁用思考时"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/extended-thinking",rel:"noopener noreferrer",target:"_blank",children:"扩展思考"})}),(0,n.jsx)(s.td,{children:"针对复杂任务的增强推理能力，在给出最终答案之前提供 Claude 逐步思考过程的透明度。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["在支持的模型上，在",(0,n.jsx)(s.strong,{children:"思考类型"}),"下选择 ",(0,n.jsx)(s.strong,{children:"Enabled"})," 并设置",(0,n.jsx)(s.strong,{children:"思考预算"}),"。思考摘要在 Assist 界面中显示"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/pdf-support",rel:"noopener noreferrer",target:"_blank",children:"PDF 支持"})}),(0,n.jsx)(s.td,{children:"处理和分析 PDF 文档中的文本和视觉内容。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用带附件的 ",(0,n.jsx)(s.code,{children:"ai_task.generate_data"})," 动作来使用此功能"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/search-results",rel:"noopener noreferrer",target:"_blank",children:"搜索结果"})}),(0,n.jsx)(s.td,{children:"通过提供带有正确来源归属的搜索结果，为 RAG 应用启用自然引用。为自定义知识库和工具实现网络搜索级别的引用质量。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"我们会收到引用，但目前不在界面中显示。响应文本本身通常提供足够的信息。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/structured-outputs",rel:"noopener noreferrer",target:"_blank",children:"结构化输出"})}),(0,n.jsx)(s.td,{children:"通过两种方式保证符合模式：用于结构化数据响应的 JSON 输出，以及用于验证工具输入的严格工具使用。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用带响应模式的 ",(0,n.jsx)(s.code,{children:"ai_task.generate_data"})," 动作来使用此功能"]})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"工具",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工具",children:"#"}),"工具"]}),`













































































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"功能"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"状态"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool",rel:"noopener noreferrer",target:"_blank",children:"代码执行"})}),(0,n.jsx)(s.td,{children:"在沙盒环境中运行代码，用于高级数据分析、计算和文件处理。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用",(0,n.jsx)(s.strong,{children:"代码执行"}),"参数启用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-fetch-tool",rel:"noopener noreferrer",target:"_blank",children:"网页抓取"})}),(0,n.jsx)(s.td,{children:"从指定的网页和 PDF 文档中检索完整内容，进行深入分析。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用",(0,n.jsx)(s.strong,{children:"启用网页抓取"}),"参数启用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool",rel:"noopener noreferrer",target:"_blank",children:"网络搜索"})}),(0,n.jsx)(s.td,{children:"用来自整个网络的当前真实数据来增强 Claude 的全面知识。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用",(0,n.jsx)(s.strong,{children:"启用网络搜索"}),"参数启用"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/bash-tool",rel:"noopener noreferrer",target:"_blank",children:"Bash"})}),(0,n.jsx)(s.td,{children:"执行 bash 命令和脚本以与系统 shell 交互并执行命令行操作。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这是一个客户端工具，bash 隐含在 Home Assistant 一侧，这可能会危及安全，并且与使用沙盒环境的代码执行功能相比没有实际好处。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool",rel:"noopener noreferrer",target:"_blank",children:"计算机使用"})}),(0,n.jsx)(s.td,{children:"通过截屏和发出鼠标和键盘命令来控制计算机界面。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这可能不适用于 Home Assistant 的用例"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool",rel:"noopener noreferrer",target:"_blank",children:"记忆"})}),(0,n.jsx)(s.td,{children:"使 Claude 能够跨对话存储和检索信息。随时间构建知识库、维护项目上下文并从过去的交互中学习。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这更像是一个 SDK 功能而不是 API 功能。因此，它可以作为第三方 LLM API 实现。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/text-editor-tool",rel:"noopener noreferrer",target:"_blank",children:"文本编辑器"})}),(0,n.jsx)(s.td,{children:"使用内置的文本编辑器界面创建和编辑文本文件，用于文件操作任务。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这可能不适用于 Home Assistant 的用例"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview",rel:"noopener noreferrer",target:"_blank",children:"Agent Skills"})}),(0,n.jsx)(s.td,{children:"使用 Skills 扩展 Claude 的能力。使用预构建的 Skills（PowerPoint、Excel、Word、PDF）或使用指令和脚本创建自定义 Skills。Skills 使用渐进式披露来高效管理上下文。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能仍处于 beta 阶段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/mcp-connector",rel:"noopener noreferrer",target:"_blank",children:"MCP 连接器"})}),(0,n.jsx)(s.td,{children:"直接从 Messages API 连接到远程 MCP 服务器，无需单独的 MCP 客户端。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能仍处于 beta 阶段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool",rel:"noopener noreferrer",target:"_blank",children:"工具搜索"})}),(0,n.jsx)(s.td,{children:"通过基于正则表达式的搜索按需动态发现和加载工具，扩展到数千个工具，优化上下文使用并提高工具选择准确性。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["使用",(0,n.jsx)(s.strong,{children:"启用工具搜索工具"}),"参数来使用此功能"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/files",rel:"noopener noreferrer",target:"_blank",children:"Files API"})}),(0,n.jsx)(s.td,{children:"上传和管理文件以供 Claude 使用，无需在每次请求时重新上传内容。支持 PDF、图像和文本文件。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能仍处于 beta 阶段"})]})]})]}),`
`,(0,n.jsxs)(s.h4,{id:"上下文管理",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上下文管理",children:"#"}),"上下文管理"]}),`















































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"功能"}),(0,n.jsx)(s.th,{children:"描述"}),(0,n.jsx)(s.th,{children:"状态"}),(0,n.jsx)(s.th,{children:"备注"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/compaction",rel:"noopener noreferrer",target:"_blank",children:"压缩"})}),(0,n.jsx)(s.td,{children:"针对长时间运行对话的服务器端上下文摘要。当上下文接近窗口限制时，API 会自动总结对话的较早部分。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能仍处于 beta 阶段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/context-editing",rel:"noopener noreferrer",target:"_blank",children:"上下文编辑"})}),(0,n.jsx)(s.td,{children:"使用可配置的策略自动管理对话上下文。支持在接近 token 限制时清除工具结果，以及在扩展思考对话中管理思考块。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"此功能仍处于 beta 阶段"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/prompt-caching#automatic-caching",rel:"noopener noreferrer",target:"_blank",children:"自动提示词缓存"})}),(0,n.jsx)(s.td,{children:"将提示词缓存简化为单个 API 参数。系统会自动缓存请求中最后一个可缓存的块，并随着对话的增长将缓存点向前移动。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["将",(0,n.jsx)(s.strong,{children:"缓存策略"}),"设置为 ",(0,n.jsx)(s.strong,{children:"Full"})," 以使用此功能"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/prompt-caching",rel:"noopener noreferrer",target:"_blank",children:"提示词缓存（5 分钟）"})}),(0,n.jsx)(s.td,{children:"为 Claude 提供更多背景知识和示例输出，以降低成本和延迟。"}),(0,n.jsx)(s.td,{children:"支持"}),(0,n.jsxs)(s.td,{children:["将",(0,n.jsx)(s.strong,{children:"缓存策略"}),"设置为 ",(0,n.jsx)(s.strong,{children:"System prompt"}),"，为系统提示词和工具启用缓存，但不为单个对话消息启用缓存，以便在典型的 Home Assistant 智能家居用例中保持较低的 Anthropic API 成本"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/build-with-claude/prompt-caching#1-hour-cache-duration",rel:"noopener noreferrer",target:"_blank",children:"提示词缓存（1 小时）"})}),(0,n.jsx)(s.td,{children:"为较少访问但重要的上下文提供延长的 1 小时缓存持续时间，作为标准 5 分钟缓存的补充。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这是提示词缓存的更昂贵版本；对于智能家居来说可能不值得，但我们将来可能会添加此选项。此外，Home Assistant 中的聊天会话在 5 分钟后过期"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://platform.claude.com/docs/en/api/messages-count-tokens",rel:"noopener noreferrer",target:"_blank",children:"Token 计数"})}),(0,n.jsx)(s.td,{children:"Token 计数使您能够在将消息发送给 Claude 之前确定消息中的 token 数量，帮助您对提示词和使用做出明智的决策。"}),(0,n.jsx)(s.td,{children:"不支持"}),(0,n.jsx)(s.td,{children:"这可能不适用于 Home Assistant 的用例"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"可用性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用性",children:"#"}),"可用性"]}),`
`,(0,n.jsxs)(s.p,{children:["启动时，集成会验证连接和 API 密钥的有效性，在此连接测试成功之前不会加载配置条目。此外，启动后还会进行定期连接检查。当连接被认为已中断时，",(0,n.jsx)(s.code,{children:"conversation"})," 和 ",(0,n.jsx)(s.code,{children:"ai_task"})," 实体将显示为 ",(0,n.jsx)(s.code,{children:"不可用"}),"，直到连接再次成功。这不会阻止动作的执行。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用例",children:"#"}),"用例"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成提供由 Anthropic API 驱动的 ",(0,n.jsx)(s.code,{children:"conversation"})," 和 ",(0,n.jsx)(s.code,{children:"ai_task"})," 实体。更多详情和示例请参阅相应的集成："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/integrations/conversation/index.html",children:"对话"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"几个示例："}),`
`,(0,n.jsxs)(s.h3,{id:"assist-管道",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-管道",children:"#"}),"Assist 管道"]}),`
`,(0,n.jsxs)(s.p,{children:["按照",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"语音指南"}),"中的描述，在 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/assist_pipeline/index.html",children:"Assist 管道"}),"中设置并配置 Claude 作为对话代理。然后，您可以使用此管道通过 Home Assistant 网页界面聊天，在 ",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android"})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/apple/index.html",children:"Apple"})," 设备上使用 ",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/getting_started/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion App"})," 聊天，或通过 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/assist_satellite/index.html",children:"Assist 卫星设备"}),"进行语音聊天。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开实体"}),"并为您希望模型控制的实体配置别名。"]}),`
`,(0,n.jsxs)(s.h3,{id:"home-assistant-界面",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-界面",children:"#"}),"Home Assistant 界面"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以将 Claude AI 任务实体设置为默认的 AI 任务实体。为此，请转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_ai/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_ai.svg",alt:"Open 设置 > 系统 > AI in your Home Assistant instance."})})," 并选择 Claude AI 任务实体。这会使 Claude AI 任务实体成为蓝图以及界面各处",(0,n.jsx)(s.strong,{children:"使用 AI 建议"}),"按钮的默认选项。"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在脚本和自动化中使用 ",(0,n.jsx)(s.code,{children:"conversation.process"})," 和 ",(0,n.jsx)(s.code,{children:"ai_task.generate_data"}),` 动作。
下面是一个简单的自动化，它使用 `,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/telegram_bot.html",children:"Telegram bot 集成"}),"实现了一个 Claude Telegram 聊天机器人："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"event.bot_update_event"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your Telegram bot event entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.to_state.attributes.event_type == 'telegram_text' }}\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" conversation.process"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      agent_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" conversation.claude_conversation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your Claude conversation entity"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      conversation_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "telegram_{{ trigger.to_state.attributes.chat_id }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.to_state.attributes.text }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" response"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" telegram_bot.send_message"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      chat_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.to_state.attributes.chat_id }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ response.response.speech.plain.speech }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      parse_mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" plain_text"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      config_entry_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ trigger.to_state.attributes.bot.config_entry_id }}"'})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"响应在句子中间被截断或者模型说它会执行控制设备的动作但没有执行",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应在句子中间被截断或者模型说它会执行控制设备的动作但没有执行",children:"#"}),"响应在句子中间被截断，或者模型说它会执行控制设备的动作但没有执行"]}),`
`,(0,n.jsxs)(s.p,{children:["当",(0,n.jsx)(s.strong,{children:"响应中返回的最大 token 数"}),"集成选项值太小时，可能会发生这种情况。较小的保守限制有利于降低成本，但在某些情况下可能不是最佳选择。"]}),`
`,(0,n.jsxs)(s.h3,{id:"集成设置失败日志显示-importerror-或-attributeerror",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成设置失败日志显示-importerror-或-attributeerror",children:"#"}),"集成设置失败，日志显示 ImportError 或 AttributeError"]}),`
`,(0,n.jsx)(s.p,{children:"如果 Python anthropic 客户端未能升级到正确的版本，可能会发生这种情况。如果您知道如何登录 Home Assistant 容器并手动重新安装客户端，可以尝试这样做。否则，降级再重新升级 Home Assistant 应该会有所帮助。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外的步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fanthropic.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"生成-api-密钥",text:"生成 API 密钥",depth:3},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"模型",text:"模型",depth:3},{id:"功能矩阵",text:"功能矩阵",depth:3},{id:"模型功能",text:"模型功能",depth:4},{id:"工具",text:"工具",depth:4},{id:"上下文管理",text:"上下文管理",depth:4},{id:"可用性",text:"可用性",depth:3},{id:"用例",text:"用例",depth:2},{id:"assist-管道",text:"Assist 管道",depth:3},{id:"home-assistant-界面",text:"Home Assistant 界面",depth:3},{id:"自动化",text:"自动化",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"响应在句子中间被截断或者模型说它会执行控制设备的动作但没有执行",text:"响应在句子中间被截断，或者模型说它会执行控制设备的动作但没有执行",depth:3},{id:"集成设置失败日志显示-importerror-或-attributeerror",text:"集成设置失败，日志显示 ImportError 或 AttributeError",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Anthropic",headingTitle:"Anthropic",frontmatter:{title:"Anthropic",ha_release:2024.9,ha_domain:"anthropic",related:[{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"创建 AI 个性"},{url:"https://console.anthropic.com/settings/keys"},{title:"Anthropic API 密钥"},{url:"https://www.anthropic.com"},{title:"Anthropic"},{url:"https://claude.ai"},{title:"Claude"}],ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Shulyaka"],ha_platforms:["ai_task","conversation","diagnostics"],description:"将 Anthropic Claude 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Anthropic Claude 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);