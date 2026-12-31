"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bh"],{I4(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function o(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components},i=s["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"google-gemini",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-gemini",children:"#"}),"Google Gemini"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Google Gemini"})," 集成 集成为 Home Assistant 添加了由 ",(0,n.jsx)(s.a,{href:"https://ai.google.dev/",rel:"noopener noreferrer",target:"_blank",children:"Google Gemini"})," 驱动的对话代理、语音转文字和文字转语音实体。可以选择允许该对话代理控制 Home Assistant。"]}),`
`,(0,n.jsxs)(s.p,{children:["控制 Home Assistant 的方式是让 AI 访问",(0,n.jsx)(s.strong,{children:"设备控制"}),"这组工具。您可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 已公开实体页面 in your Home Assistant instance."})})," 中控制它可以访问哪些设备和实体。AI 可以为您提供有关设备的信息并控制它们。"]}),`
`,(0,n.jsxs)(s.p,{children:["当您通过 assistant 与 Google Gemini 对话代理交谈时，Home Assistant 会首先检查您的",(0,n.jsx)(s.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器进行回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 ",(0,n.jsx)(s.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当您回答对话代理的后续问题时，句子触发器也不会运行。"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成需要 API 密钥才能使用，",(0,n.jsx)(s.a,{href:"https://aistudio.google.com/app/apikey",rel:"noopener noreferrer",target:"_blank",children:"您可以在此处生成"}),"，并且您需要位于",(0,n.jsx)(s.a,{href:"https://ai.google.dev/gemini-api/docs/available-regions",rel:"noopener noreferrer",target:"_blank",children:"可用区域"}),"之一。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Google Gemini service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_generative_ai_conversation",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_generative_ai_conversation",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Google Gemini"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"生成-api-密钥",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#生成-api-密钥",children:"#"}),"生成 API 密钥"]}),`
`,(0,n.jsx)(s.p,{children:"API 密钥用于对 Google Gemini API 的请求进行身份验证。要生成 API 密钥，请执行以下步骤："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://aistudio.google.com/app/apikey",rel:"noopener noreferrer",target:"_blank",children:"API 密钥页面"}),"以获取用于配置集成的 API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["在同一页面上，您可以看到您的方案：如果关联的 Google Cloud 项目未启用结算，则为",(0,n.jsx)(s.em,{children:"免费"}),"；如果关联的 Google Cloud 项目已启用结算，则为",(0,n.jsx)(s.em,{children:"按量付费"}),`。
各方案的比较请参见`,(0,n.jsx)(s.a,{href:"https://ai.google.dev/pricing",rel:"noopener noreferrer",target:"_blank",children:"此定价页面"}),"。主要区别包括：免费方案有速率限制，且免费的提示/回复会被用于产品改进。"]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Google Gemini 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Google Gemini 实例，请选择要配置的实例。"}),`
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
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Instructions"})}),"：给 AI 的指令，说明它应如何响应您的请求。使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant 模板"}),"编写。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"AI tools"})}),"：",(0,n.jsx)(s.strong,{children:"设备控制"}),"仅访问您",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给语音助手的实体。",(0,n.jsx)(s.strong,{children:"Home Assistant"})," 可访问所有内容，但仅适用于管理员，不适用于语音卫星设备。详情请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Recommended settings"})}),"：如果启用，将选择推荐的模型和设置。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您选择不使用推荐设置，可以配置以下选项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Model"})}),"：用于生成回复的模型。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Temperature"})}),"：支持自定义采样的模型在回复中允许的创造性程度。值越高，回复越随机、越多样。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Top P"})}),"：top-p 采样的概率阈值。此设置仅适用于支持自定义采样的模型。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Top K"})}),"：生成期间要考虑的最高得分 token 数量。此设置仅适用于支持自定义采样的模型。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Maximum Tokens to Return in Response"})}),"：AI 模型应生成的单词或“token”的最大数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Thinking budget"})}),"：模型生成回复之前内部推理的 token 预算（仅限 Gemini 2.5 模型）。将其设置为 ",(0,n.jsx)(s.code,{children:"-1"})," 可让模型自动决定，设置为 ",(0,n.jsx)(s.code,{children:"0"})," 可禁用推理（不适用于 Gemini 2.5 Pro），或设置为正数以使用自定义预算。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Thinking level"})}),"：Gemini 3 及更高版本文本模型（包括最新文本别名）的内部推理级别。您可以选择 ",(0,n.jsx)(s.strong,{children:"Minimal"}),"、",(0,n.jsx)(s.strong,{children:"Auto"}),"、",(0,n.jsx)(s.strong,{children:"Low"}),"、",(0,n.jsx)(s.strong,{children:"Medium"})," 或 ",(0,n.jsx)(s.strong,{children:"High"}),"。",(0,n.jsx)(s.strong,{children:"Minimal"})," 在 Pro 模型、最新文本别名以及 Gemini 3.6 及更高版本模型上不可用（Gemini 3.6 Flash 除外，Flash-Lite 也不支持）。如果您选择的级别不受支持，集成将使用模型默认值并保留您保存的选择。例如，当您选择 ",(0,n.jsx)(s.strong,{children:"Minimal"})," 时，Gemini 3.8 会使用模型默认值。Gemini 2.5 模型则改用思考预算。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Safety settings"})}),"：不同",(0,n.jsx)(s.a,{href:"https://ai.google.dev/gemini-api/docs/safety-settings",rel:"noopener noreferrer",target:"_blank",children:"有害类别"}),"的阈值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Enable Google Search tool"})}),"：使模型能够",(0,n.jsx)(s.a,{href:"https://ai.google.dev/gemini-api/docs/grounding",rel:"noopener noreferrer",target:"_blank",children:"查询 Google 搜索"}),"。只有在 ",(0,n.jsx)(s.strong,{children:"AI 工具"}),"中未选择任何内容时才能启用。请参阅下文了解与",(0,n.jsx)(s.strong,{children:"设备控制"}),"配合使用的变通方法。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Temperature、top-p 和 top-k 适用于版本号在 3.6 之前的数字版本 Gemini 模型，但 Gemini 3.5 Flash-Lite 和 Gemini 3.5 Transcribe 除外。它们也适用于 Gemini Robotics-ER 1.6 和非 Gemini 模型。对于其他 Gemini 模型（包括最新文本别名），集成会在请求中省略这些设置并使用模型默认值。当您切换回支持自定义采样的模型时，您保存的值仍然可用。无法识别的旧版 Gemini 模型可能会使用其默认值而不是您保存的值。"}),`
`,(0,n.jsx)(s.p,{children:"对于文字转语音，相同的模型特定行为也适用于 temperature。思考设置适用于受支持的文本模型。切换模型会保留您保存的设置，而选择推荐设置会重置可配置选项。"}),`
`,(0,n.jsxs)(s.h2,{id:"google-搜索",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-搜索",children:"#"}),"Google 搜索"]}),`
`,(0,n.jsxs)(s.p,{children:["由于 API 的限制，我们无法将 ",(0,n.jsx)(s.a,{href:"https://ai.google.dev/gemini-api/docs/grounding",rel:"noopener noreferrer",target:"_blank",children:"Google 搜索工具"}),"与其他工具一起使用。请求会失败并返回 ",(0,n.jsx)(s.code,{children:"400 INVALID_ARGUMENT. {'error': {'code': 400, 'message': 'Tool use with function calling is unsupported', 'status': 'INVALID_ARGUMENT'}}"}),`。
但您可以采用以下变通方法，将一个脚本公开给语音助手。该脚本会调用一个仅启用了 Google 搜索工具的 Google Gemini 对话代理。`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"Google 搜索工具的变通方法"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Google Gemini"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"添加对话代理"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"AI 工具"}),"下，清除",(0,n.jsx)(s.strong,{children:"设备控制"}),"以及任何其他已选择的 AI 工具集。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["清除",(0,n.jsx)(s.strong,{children:"推荐模型设置"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：会出现更多选项。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"启用 Google 搜索工具"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["增加",(0,n.jsx)(s.strong,{children:"回复中返回的最大 token 数"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"创建脚本"})," > ",(0,n.jsx)(s.strong,{children:"创建新脚本"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"在 YAML 中编辑"}),"，然后输入以下内容。将 ",(0,n.jsx)(s.code,{children:"conversation.google_generative_ai_2"})," 更改为您在第 2 步中添加的对话代理的实体 ID："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sequence"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" conversation.process"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    metadata"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      agent_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" conversation.google_generative_ai_2"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ query }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" result"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"variables"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      result"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        response"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ result.response.speech.plain.speech }}"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"stop"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' ""'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    response_variable"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" result"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Assist: Search Google"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Uses Google Search to answer questions that are completely unrelated to"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  the smart home, and focus on current events or information in real time,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  such as the current president, last night's game results, or release"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  dates."})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"fields"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  query"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    selector"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Query"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" The query to search Google for"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"语音助手"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"公开"}),"下，打开 ",(0,n.jsx)(s.strong,{children:"Assist"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在自动化中使用-google-gemini-文字转语音",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-google-gemini-文字转语音",children:"#"}),"在自动化中使用 Google Gemini 文字转语音"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Google Gemini"})," 集成会添加一个文字转语音实体。要从自动化或脚本中播放语音消息，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/tts.speak/index.html",children:(0,n.jsx)(s.strong,{children:"Speak"})})," 动作，并选择您的 Google Gemini 文字转语音实体作为目标。"]}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中播放语音消息："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," > ",(0,n.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在",(0,n.jsx)(s.strong,{children:"当"}),"部分添加触发器。脚本不需要触发器。它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"然后执行"}),"部分，选择 ",(0,n.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要控制的对象。在",(0,n.jsx)(s.strong,{children:"按目标"}),"下，选择您的 Google Gemini 文字转语音实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["从该目标显示的动作中，选择 ",(0,n.jsx)(s.strong,{children:"Speak"}),"。要选择 Gemini 语音，请在",(0,n.jsx)(s.strong,{children:"选项"}),"中设置 ",(0,n.jsx)(s.code,{children:"voice"}),"。有关支持的选项，请参阅 ",(0,n.jsx)(s.a,{href:"#google-gemini-text-to-speech-action-options",children:"Google Gemini 文字转语音动作选项"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择要在其上播放消息的",(0,n.jsx)(s.strong,{children:"媒体播放器实体"}),"，设置",(0,n.jsx)(s.strong,{children:"消息"}),"，并设置您想使用的其他任何选项。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tts.speak"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tts.google_ai_tts"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_player_entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Say cheerfully: Have a wonderful day!"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  options"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    voice"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" achernar"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"google-gemini-文字转语音动作选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-gemini-文字转语音动作选项",children:"#"}),"Google Gemini 文字转语音动作选项"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"voice"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "用于生成语音的语音名称。默认为 `zephyr`。有关可用的语音，请参阅 [Google AI 语音生成文档](https://ai.google.dev/gemini-api/docs/speech-generation#voices)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["Google Gemini 会自动检测输入语言。有关支持的语言，请参阅 ",(0,n.jsx)(s.a,{href:"https://ai.google.dev/gemini-api/docs/speech-generation#languages",rel:"noopener noreferrer",target:"_blank",children:"Google AI 语音生成文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"与超级马里奥交谈",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与超级马里奥交谈",children:"#"}),"与超级马里奥交谈"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用 Google Gemini 按照",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"超级马里奥语音助手教程"}),"操作，让他控制您家中的设备。"]}),`
`,(0,n.jsx)(s.p,{children:"该教程使用的是 OpenAI，但您可以使用 Google Gemini 集成采用相同的方法。"}),`
`,(0,n.jsxs)(s.h2,{id:"视频教程",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,n.jsx)(s.p,{children:"本视频教程讲解了如何设置 Google Gemini、如何在您到家时将 AI 生成的消息发送到您的智能音箱，以及如何在有人按门铃时立即分析门铃摄像头拍摄的图像。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(i,{videoid:"ivoYNd2vMR0",videotitle:"AI in Home Assistant - A Complete Guide!",posterquality:"maxresdefault"})}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["为了帮助诊断问题，在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中添加以下内容以开启详细日志记录可能会有所帮助："]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.conversation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.conversation.chat_log"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.google_generative_ai_conversation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_generative_ai_conversation.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"生成-api-密钥",text:"生成 API 密钥",depth:2},{id:"选项",text:"选项",depth:2},{id:"google-搜索",text:"Google 搜索",depth:2},{id:"在自动化中使用-google-gemini-文字转语音",text:"在自动化中使用 Google Gemini 文字转语音",depth:2},{id:"google-gemini-文字转语音动作选项",text:"Google Gemini 文字转语音动作选项",depth:3},{id:"与超级马里奥交谈",text:"与超级马里奥交谈",depth:2},{id:"视频教程",text:"视频教程",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Google Gemini",headingTitle:"Google Gemini",frontmatter:{title:"Google Gemini",ha_release:2023.6,ha_domain:"google_generative_ai_conversation",related:[{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/voice_control/assist_create_open_ai_personality/"},{title:"创建 AI 个性"},{url:"https://aistudio.google.com/app/apikey"},{title:"Google Gemini API 密钥"},{url:"https://ai.google.dev/"},{title:"Google AI"}],ha_integration_type:"service",ha_category:["AI models","Speech"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@tronikos","@ivanlh"],ha_platforms:["ai_task","conversation","diagnostics","stt","tts"],description:"有关如何将 Google Gemini 集成为对话代理的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Google Gemini 集成为对话代理的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);