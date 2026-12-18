"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cjd"],{bKW(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"向使用-ai-的对话代理公开脚本",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向使用-ai-的对话代理公开脚本",children:"#"}),"向使用 AI 的对话代理公开脚本"]}),`
`,(0,r.jsxs)(e.p,{children:["使用 AI 的对话代理可以运行您的脚本。当您将脚本公开给 Assist 时，该脚本会成为",(0,r.jsxs)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:[(0,r.jsx)(e.strong,{children:"设备控制"}),"集合"]}),"中的一个 AI tool（AI 工具）。然后，如果在其 ",(0,r.jsx)(e.strong,{children:"AI 工具"}),"选项中选择了",(0,r.jsx)(e.strong,{children:"设备控制"}),"，对话代理就可以直接运行该脚本。通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/mcp_server/index.html",children:"Model Context Protocol Server"})," 使用",(0,r.jsx)(e.strong,{children:"设备控制"}),"集合的 AI apps（AI 应用）也可以运行它。如果您在该服务器的选项中开启了",(0,r.jsx)(e.strong,{children:"只读"}),"，其主 URL 将不包含脚本。"]}),`
`,(0,r.jsx)(e.p,{children:"这比公开实体更强大，但需要一个良好的描述。如果没有描述，对话代理就不知道脚本的作用以及何时使用它。"}),`
`,(0,r.jsx)(e.p,{children:"本页面介绍如何公开脚本，以及如何描述脚本，以便对话代理能够可靠地使用它。"}),`
`,(0,r.jsxs)(e.h2,{id:"向-assist-公开脚本",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-assist-公开脚本",children:"#"}),"向 Assist 公开脚本"]}),`
`,(0,r.jsx)(e.p,{children:"已公开的脚本不会出现在对话代理获取的实体列表中。它们会以 AI 工具的形式出现。"}),`
`,(0,r.jsx)(e.p,{children:"要将脚本公开给 Assist："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})})," 并选择该脚本。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"设置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"语音助手"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"公开"})," 下，开启 ",(0,r.jsx)(e.strong,{children:"Assist"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：更改立即生效。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"对您希望对话代理使用的每个脚本重复这些步骤。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
一些 AI 服务会限制对话代理一次可以使用的 AI 工具数量。这个数字包括所有 AI 工具，而不仅仅是您的脚本。如果您公开了许多脚本，请检查您的 AI 服务的限制。`})}),`
`,(0,r.jsxs)(e.h2,{id:"为脚本添加描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为脚本添加描述",children:"#"}),"为脚本添加描述"]}),`
`,(0,r.jsx)(e.p,{children:"描述是已公开的脚本最重要的部分。如果没有描述，对话代理只能获取 AI tool 的名称（基于实体 ID）以及脚本的别名。默认情况下，别名包括脚本的名称。这通常不足以了解脚本的作用或何时使用它。"}),`
`,(0,r.jsx)(e.p,{children:"要添加或更改脚本的描述："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})})," 并选择该脚本。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"重命名"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重命名"}),"对话框中也包含描述。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"描述"}),` 字段中输入描述。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果还没有 ",(0,r.jsx)(e.strong,{children:"描述"})," 字段，请先选择 ",(0,r.jsx)(e.strong,{children:"添加描述"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["有关应包含的内容，请参阅",(0,r.jsx)(e.a,{href:"#what-to-write-in-the-description",children:"描述中应写什么"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"保持描述简短扼要。一些 AI 服务会限制描述的长度。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"重命名"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"描述中应写什么",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述中应写什么",children:"#"}),"描述中应写什么"]}),`
`,(0,r.jsx)(e.p,{children:"清楚地说明脚本的作用以及对话代理应在何时使用它。想象一下，您正在为对您的家一无所知的人编写说明。一个好的描述应回答以下问题："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"这个脚本做什么？"}),`
`,(0,r.jsx)(e.li,{children:"在哪些情况下对话代理应使用它？"}),`
`,(0,r.jsx)(e.li,{children:"脚本运行后，对话代理应该告诉您什么？"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["例如，",(0,r.jsx)(e.a,{href:"https://github.com/music-assistant/voice-support",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant 语音支持项目"}),"使用了以下描述："]}),`
`,(0,r.jsxs)(e.blockquote,{children:[`
`,(0,r.jsx)(e.p,{children:"此脚本用于根据语音请求播放音乐。该工具接受以下参数：media_type、artist、album、media_id、radio_mode、area。media_id 和 media_type 始终是必需的，并且必须始终作为参数提供给此工具。语音请求中也可以选择性地提供区域或 Music Assistant 媒体播放器。只要用户请求播放音乐，就使用此工具。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"为脚本字段添加描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为脚本字段添加描述",children:"#"}),"为脚本字段添加描述"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您的脚本包含",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html#adding-fields-to-a-script",children:"字段"}),"，请为每个字段提供各自的描述。对话代理使用这些描述来决定传递哪个值。如果字段没有描述，对话代理只能获取字段键和字段名称。"]}),`
`,(0,r.jsx)(e.p,{children:"在脚本编辑器中，字段的描述称为备注。"}),`
`,(0,r.jsx)(e.p,{children:"要为脚本字段添加描述："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 > 脚本 in your Home Assistant instance."})})," 并选择该脚本。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"字段"})," 下，在该字段上选择 ",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,r.jsx)(e.strong,{children:"添加备注"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果该字段已有备注，菜单将显示 ",(0,r.jsx)(e.strong,{children:"编辑备注"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"备注"}),` 字段中输入描述。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"保持简短精确。说明该字段代表什么、期望的格式以及允许的值。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"从脚本返回结果",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从脚本返回结果",children:"#"}),"从脚本返回结果"]}),`
`,(0,r.jsx)(e.p,{children:"当对话代理运行脚本时，它会获取脚本的响应。如果脚本没有响应，对话代理将得到空结果。这样它就无法判断发生了什么，并且可能会编造一个答案。"}),`
`,(0,r.jsx)(e.p,{children:"要从脚本返回结果："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在脚本结束之前，将结果存储在变量中。执行以下操作之一："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果脚本中的某个动作返回数据，请在该动作的 ",(0,r.jsx)(e.strong,{children:"响应变量"})," 中输入一个名称。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["否则，添加一个 ",(0,r.jsx)(e.a,{href:"/home-assistant/building-blocks/variables/index.html",children:(0,r.jsx)(e.strong,{children:"定义变量"})}),"动作。它将以 YAML 格式打开。在 ",(0,r.jsx)(e.code,{children:"variables"})," 下，输入一个包含键和值的变量。仅包含文本的变量不起作用。例如，使用 ",(0,r.jsx)(e.code,{children:'result: "done"'})," 时，对话代理将收到错误而不是结果。以下示例可以正常工作："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"variables"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  result"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    temperature"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('sensor.outdoor_temperature') }}\""})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在脚本末尾，添加一个 ",(0,r.jsx)(e.a,{href:"/home-assistant/building-blocks/stop/index.html",children:(0,r.jsx)(e.strong,{children:"停止"})}),"动作。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.strong,{children:"用作响应的变量名称"})," 中，输入该变量的名称。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要告诉对话代理出现了问题，请保持 ",(0,r.jsx)(e.strong,{children:"因意外错误而停止"})," 为关闭状态。改为在变量中描述问题。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：对话代理将获取该变量的内容。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"停止原因"}),"中的文本不会传达给对话代理。它只出现在脚本的追踪记录中。如果您开启了 ",(0,r.jsx)(e.strong,{children:"因意外错误而停止"}),"，对话代理将得到空结果。在这种情况下，Home Assistant 会忽略响应变量。"]}),`
`,(0,r.jsxs)(e.h2,{id:"检查对话代理是否使用了您的脚本",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查对话代理是否使用了您的脚本",children:"#"}),"检查对话代理是否使用了您的脚本"]}),`
`,(0,r.jsx)(e.p,{children:"脚本不会出现在对话代理获取的实体列表中。要检查对话代理是否可以使用您的脚本，请让它执行脚本所做的事情。"}),`
`,(0,r.jsx)(e.p,{children:"前提条件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["一个使用 AI 的对话代理。要添加一个，请设置一个 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"。例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个使用该对话代理的",(0,r.jsx)(e.a,{href:"/home-assistant/voice_control/index.html#assistants",children:"助手"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在对话代理的 ",(0,r.jsx)(e.strong,{children:"AI 工具"}),"选项中选择了 ",(0,r.jsx)(e.strong,{children:"设备控制"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["脚本已",(0,r.jsx)(e.a,{href:"#exposing-a-script-to-assist",children:"公开给 Assist"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 assistant 中，",(0,r.jsx)(e.strong,{children:"优先在本地处理命令"}),"已关闭，至少在测试期间如此。否则，内置的对话代理可能会在不使用 AI 工具的情况下自行运行脚本。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"要检查对话代理是否使用了您的脚本："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在仪表盘上，在右上角选择 ",(0,r.jsx)(e.strong,{children:"Assist"}),` [mdi:comment-processing-outline]。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在窄屏幕上，它位于 ",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 下。在电脑上，您也可以按 ",(0,r.jsx)(e.kbd,{children:"A"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"在对话框顶部，选择助手的名称，并选择使用您的对话代理的助手。"}),`
`,(0,r.jsx)(e.li,{children:"请求脚本应该做的事情。"}),`
`,(0,r.jsxs)(e.li,{children:["在答案上方，选择 ",(0,r.jsx)(e.strong,{children:"显示详情"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：详情中列出了对话代理使用的 AI 工具，以及它传递的值和获得的结果。您的脚本显示为 ",(0,r.jsx)(e.code,{children:"script__"})," 后跟其实体 ID 中 ",(0,r.jsx)(e.code,{children:"script."})," 之后的部分。其结果包含脚本的响应变量的内容。"]}),`
`,(0,r.jsxs)(e.li,{children:["例如，",(0,r.jsx)(e.code,{children:"script.play_music"})," 显示为 ",(0,r.jsx)(e.code,{children:"script__play_music"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果没有 ",(0,r.jsx)(e.strong,{children:"显示详情"}),"，则说明对话代理没有使用任何 AI 工具，因此没有运行您的脚本。在这种情况下，请",(0,r.jsx)(e.a,{href:"#adding-a-description-to-your-script",children:"检查脚本的描述"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fexposing_scripts_to_llms.md"]={toc:[{id:"向-assist-公开脚本",text:"向 Assist 公开脚本",depth:2},{id:"为脚本添加描述",text:"为脚本添加描述",depth:2},{id:"描述中应写什么",text:"描述中应写什么",depth:3},{id:"为脚本字段添加描述",text:"为脚本字段添加描述",depth:2},{id:"从脚本返回结果",text:"从脚本返回结果",depth:2},{id:"检查对话代理是否使用了您的脚本",text:"检查对话代理是否使用了您的脚本",depth:2}],title:"向使用 AI 的对话代理公开脚本",headingTitle:"向使用 AI 的对话代理公开脚本",frontmatter:{title:"向使用 AI 的对话代理公开脚本",related:[{docs:"/voice_control/best_practices/"},{title:"Assist 的最佳实践"},{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/integrations/llm/"},{title:"LLM"}],description:"使用 AI 的对话代理可以运行您的脚本。当您将脚本公开给 Assist 时，该脚本会成为[**设备控制**集合](/home-assistant/integrations/llm/#sets-of-ai-tools)中的一个 AI tool 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 AI 的对话代理可以运行您的脚本。当您将脚本公开给 Assist 时，该脚本会成为[**设备控制**集合](/home-assistant/integrations/llm/#sets-of-ai-tools)中的一个 AI tool 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);