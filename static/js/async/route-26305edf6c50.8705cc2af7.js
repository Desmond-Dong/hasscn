"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[23],{St(s,e,i){i.N(e);var n=i.r("X1"),l=i.r("l");function r(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...l.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"ollama",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ollama",children:"#"}),"Ollama"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Ollama"})," 集成 集成让您可以在自己的硬件上本地运行 AI。",(0,n.jsx)(e.a,{href:"https://ollama.com/",rel:"noopener noreferrer",target:"_blank",children:"Ollama"})," 是一台在您家中的计算机上运行 AI 模型的服务器，而不是在云服务中运行。该集成将 Home Assistant 连接到您的 Ollama 服务器，并添加使用其模型的 conversation agents（对话代理）和 AI 任务。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对话代理让您可以通过 Assist 与模型对话。使用 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 这组 AI 工具（AI 工具），它还可以为您提供设备信息并控制设备。它只能访问您",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给 Assist 的 实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ai_task/index.html",children:"AI 任务"})," 让您的自动化和脚本使用模型生成数据。例如，它可以以您定义的结构返回数据。如果您的模型支持图像，它还可以描述摄像头图像。AI 任务仅接受图像作为附件。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当您通过 assistant（助手）与 Ollama 对话代理对话时，Home Assistant 会首先检查您的",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"。如果其中之一匹配，则由句子触发器回答，对话代理不会收到该句子。当您直接调用对话代理时（例如使用 ",(0,n.jsx)(e.code,{children:"conversation.process"})," 动作），句子触发器不会运行。当您回答对话代理的后续问题时，它们也不会运行。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在您网络中的一台计算机上安装 Ollama 服务器。这台计算机将运行 AI 模型。Ollama 适用于 macOS、Linux 和 Windows。具体步骤请参阅 ",(0,n.jsx)(e.a,{href:"https://ollama.com/download",rel:"noopener noreferrer",target:"_blank",children:"Ollama 下载说明"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["使 Ollama 服务器可以通过您的网络访问，以便 Home Assistant 能够连接到它。具体步骤请参阅 Ollama FAQ 中的 ",(0,n.jsx)(e.a,{href:"https://github.com/ollama/ollama/blob/main/docs/faq.mdx#how-can-i-expose-ollama-on-my-network",rel:"noopener noreferrer",target:"_blank",children:"如何在我的网络上公开 Ollama？"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Ollama service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ollama",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ollama",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Ollama"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"URL"})}),"：您的 Ollama 服务器的 URL，例如 ",(0,n.jsx)(e.code,{children:"http://192.168.1.10:11434"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：您的 Ollama 服务器的 API 密钥。如果您的 Ollama 服务器不需要身份验证，请留空。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsx)(e.p,{children:"该集成在集成页面上将 conversation agents（对话代理）和 AI 任务作为单独的条目添加。设置集成时，它还不会添加其中任何一项。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要添加一项，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(e.strong,{children:"Ollama"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"添加对话代理"})," 或 ",(0,n.jsx)(e.strong,{children:"添加 AI 任务"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要在之后更改某一项，请在其所在行中选择 ",(0,n.jsx)(e.strong,{children:"重新配置对话代理"})," 或 ",(0,n.jsx)(e.strong,{children:"重新配置 AI 任务"})," [mdi:cog-outline]。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果该模型尚未在您的 Ollama 服务器上，Home Assistant 会在您保存对话代理或 AI 任务时下载它。",(0,n.jsx)(e.strong,{children:"正在下载模型"})," 屏幕显示下载正在进行中。根据模型的大小，这可能需要很长时间。"]}),`
`,(0,n.jsxs)(e.p,{children:["对话代理和 AI 任务具有以下选项。",(0,n.jsx)(e.strong,{children:"指令"})," 和 ",(0,n.jsx)(e.strong,{children:"AI 工具"})," 仅适用于对话代理。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Name"})}),"：对话代理或 AI 任务的名称。您在添加时设置它。要在之后更改，请在其所在行中选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"重命名"}),"。对话代理的默认名称为 ",(0,n.jsx)(e.code,{children:"Ollama Conversation"}),"，AI 任务的默认名称为 ",(0,n.jsx)(e.code,{children:"Ollama AI Task"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Model"})}),"：要使用的 ",(0,n.jsx)(e.a,{href:"https://ollama.com/library",rel:"noopener noreferrer",target:"_blank",children:"Ollama 模型"}),"。列表首先显示已经在您的 Ollama 服务器上的模型，标记为 ",(0,n.jsx)(e.strong,{children:"（已下载）"}),"，然后是来自 Ollama 库的其他模型。您也可以输入任何其他模型的名称和标签。默认值为 ",(0,n.jsx)(e.code,{children:"qwen3:4b-instruct"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Instructions"})}),"：关于 AI 应如何响应您的请求的指令。它使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"Home Assistant 模板"})," 编写。仅适用于对话代理。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"AI tools"})}),"：",(0,n.jsx)(e.strong,{children:"设备控制"})," 只能访问您",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给 Assist 的实体。",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 可以访问所有内容，但它仅适用于管理员，不适用于语音卫星设备。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。只有支持",(0,n.jsx)(e.a,{href:"https://ollama.com/search?c=tools",rel:"noopener noreferrer",target:"_blank",children:"工具"}),"的模型才能使用 AI 工具。详情请参阅",(0,n.jsx)(e.a,{href:"#setting-up-an-ollama-assistant-with-device-control",children:"设置带有设备控制的 Ollama 助手"}),"。仅适用于对话代理。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Context window size"})}),"：模型可以接受的输入 token 数量。对于带有 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 的对话代理，这包括您公开的实体。默认值为 8192，最小值为 2048。较大的值支持拥有更多公开实体的家庭。较小的值在您的 Ollama 服务器上使用更少的内存。请选择您的模型支持的值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Max history messages"})}),"：每个对话保留的最大消息数。较旧的消息将被丢弃。默认值为 20。输入 0 可保留所有消息。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Keep alive"})}),"：Ollama 在一条消息之后将模型保留在内存中的秒数。输入 -1 可将其保留在内存中，或输入 0 可立即卸载。默认值为 -1。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Think before responding"})}),"：如果开启，模型会在响应之前思考其答案。这需要更长时间，但可以给出更好的答案。并非所有模型都支持思考。对于对话代理，请在 Assist 对话框中选择 ",(0,n.jsx)(e.strong,{children:"显示详情"})," 以查看模型的思考内容。默认关闭。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设置带有设备控制的-ollama-助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置带有设备控制的-ollama-助手",children:"#"}),"设置带有设备控制的 Ollama 助手"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.strong,{children:"设备控制"})," 这组 AI 工具（AI 工具），Ollama 对话代理可以控制您的设备、告诉您它们的状态，并运行您公开的 脚本。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"AI 工具集"}),"。它只能访问您",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开"}),"给 Assist 的 实体。"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 中的管理员账户。"}),`
`,(0,n.jsx)(e.li,{children:"已设置 Ollama 集成。"}),`
`,(0,n.jsxs)(e.li,{children:["您想要控制的实体已",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"公开给 Assist"}),"。在您自己的硬件上运行的模型通常比云服务的模型小，而较小的模型更容易出错。因此，只公开您希望助手使用的实体。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/best_practices/index.html#expose-the-minimum-entities",children:"公开（最少数量的）实体"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要设置带有设备控制的 Ollama 助手："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["为您的设备添加一个对话代理。具体步骤请参阅",(0,n.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["输入一个 ",(0,n.jsx)(e.strong,{children:"名称"}),"。例如，输入 ",(0,n.jsx)(e.code,{children:"Ollama devices"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"模型"})," 下，选择一个支持工具的模型。只有这些模型才能使用 AI 工具。有关列表，请参阅 Ollama 库中的",(0,n.jsx)(e.a,{href:"https://ollama.com/search?c=tools",rel:"noopener noreferrer",target:"_blank",children:"支持工具的模型"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI 工具"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"设备控制"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`可选：一些较小的模型在选择 AI 工具时对话效果不佳。如果您的模型属于这种情况，请以相同的方式添加第二个用于聊天的对话代理。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["输入一个 ",(0,n.jsx)(e.strong,{children:"名称"}),"。例如，输入 ",(0,n.jsx)(e.code,{children:"Ollama chat"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"模型"})," 下，选择相同的模型。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI 工具"})," 下，清除所有 AI 工具集。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["为每个对话代理创建一个 assistant（助手）。具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html#creating-an-assistant-with-an-ai-personality",children:"创建具有 AI 个性的助手"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"对话代理"})," 下，选择 ",(0,n.jsx)(e.code,{children:"Ollama devices"}),"，第二个助手则选择 ",(0,n.jsx)(e.code,{children:"Ollama chat"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在仪表盘上，在右上角选择 ",(0,n.jsx)(e.strong,{children:"Assist"}),` [mdi:comment-processing-outline]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在窄屏幕上，它位于 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 下。在计算机上，您也可以按 ",(0,n.jsx)(e.kbd,{children:"A"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在对话框顶部，选择助手的名称，并选择使用 ",(0,n.jsx)(e.code,{children:"Ollama devices"}),` 的助手。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要聊天，请改为选择使用 ",(0,n.jsx)(e.code,{children:"Ollama chat"})," 的助手。"]}),`
`,(0,n.jsx)(e.li,{children:"Assist 对话框会记住您上次选择的助手。"}),`
`,(0,n.jsxs)(e.li,{children:["要将此助手设为默认，请将其设置为首选：前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 设置 > 语音助手 in your Home Assistant instance."})}),"，在 ",(0,n.jsx)(e.strong,{children:"Assist"})," 卡片上选择助手的三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"设为首选"})," [mdi:star]。使用首选助手的语音卫星设备随后也会使用它。当您尚未选择助手时，Assist 对话框会使用它。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["向助手询问您某个公开的实体。例如，询问 ",(0,n.jsx)(e.code,{children:"厨房的灯开着吗？"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：助手会以该实体的状态回答。"}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...l.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Follama.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"设置带有设备控制的-ollama-助手",text:"设置带有设备控制的 Ollama 助手",depth:2}],title:"Ollama",headingTitle:"Ollama",frontmatter:{title:"Ollama",ha_release:2024.4,ha_domain:"ollama",related:[{docs:"/docs/templating/"},{title:"Home Assistant 模板"},{docs:"/voice_control/voice_remote_expose_devices/"},{title:"向语音助手公开实体"},{docs:"/triggers/conversation/"},{title:"句子触发器"}],ha_integration_type:"service",ha_category:["AI models"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],ha_platforms:["ai_task","conversation","diagnostics"],description:"有关如何集成 Ollama 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何集成 Ollama 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);