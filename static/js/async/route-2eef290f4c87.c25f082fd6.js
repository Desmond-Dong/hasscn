"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["64q"],{lV(s,e,i){i.N(e);var n=i.r("X1"),t=i.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",ul:"ul",...t.R(),...s.components},i=e["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"使用-ai-创建个性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ai-创建个性",children:"#"}),"使用 AI 创建个性"]}),`
`,(0,n.jsx)(e.p,{children:"您可以通过使用 AI 对话代理（conversation agent）为您的语音助手赋予个性。"}),`
`,(0,n.jsxs)(e.h2,{id:"在-assist-中使用-ai-能做什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-assist-中使用-ai-能做什么",children:"#"}),"在 Assist 中使用 AI 能做什么？"]}),`
`,(0,n.jsx)(e.p,{children:"使用基于 AI 的对话代理，您的 assistant 可以执行以下操作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["以您在对话代理的",(0,n.jsx)(e.strong,{children:"指令"}),"中描述的角色风格进行回答。例如，超级马里奥。"]}),`
`,(0,n.jsx)(e.li,{children:"理解您自由表达的请求，而不仅仅是内置的句子。"}),`
`,(0,n.jsxs)(e.li,{children:["控制您暴露给 Assist 的实体，运行您暴露的脚本，并回答关于它们的问题。例如，它可以打开灯或告诉您客厅的温度。为此，对话代理需要",(0,n.jsx)(e.strong,{children:"设备控制"}),"这组 AI 工具。新建的对话代理默认已选中它。在 Ollama 中，您需要自行选择。Ollama 模型也必须支持工具。详情请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html#controlling-home-assistant",children:"Ollama 集成"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要获得最佳效果，请遵循",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/best_practices/index.html",children:"最佳实践"}),"。例如，为您的区域和实体取容易说出口的名称。"]}),`
`,(0,n.jsx)(e.p,{children:"观看这段 1 分钟的短片，了解 Assist 如何使用 AI 控制智能家居。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"KXoIpwKsekY",videotitle:"Demo of using Assist with an AI to control your smart home!"})}),`
`,(0,n.jsxs)(e.h2,{id:"有哪些-ai-集成可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有哪些-ai-集成可用",children:"#"}),"有哪些 AI 集成可用？"]}),`
`,(0,n.jsxs)(e.p,{children:["许多 AI 集成会添加使用 AI 的对话代理。其中一些使用云端服务。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/anthropic/index.html",children:"Anthropic"})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"}),"。另一些则在您自己的硬件上运行模型。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"}),"。有关 AI 集成的完整列表，请参阅 ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["AI 模型变化频繁。要比较不同模型与 Home Assistant 配合的效果，请参阅 ",(0,n.jsx)(e.a,{href:"https://github.com/allenporter/home-assistant-datasets/tree/main/reports",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 数据集报告"}),"。例如，它们展示了每个模型控制设备和回答问题的效果如何。"]}),`
`,(0,n.jsxs)(e.h2,{id:"创建具有-ai-个性的助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建具有-ai-个性的助手",children:"#"}),"创建具有 AI 个性的助手"]}),`
`,(0,n.jsx)(e.p,{children:"使用此流程创建一个以某个角色身份回答问题的 assistant。例如，超级马里奥。您需要设置一个使用 AI 的对话代理，在其指令中描述该角色，然后创建一个使用此对话代理的助手。"}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 的管理员账户。"}),`
`,(0,n.jsxs)(e.li,{children:["已设置并带有对话代理的 ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/google_generative_ai_conversation/index.html",children:"Google Gemini"}),`。它有免费方案。具体步骤请参阅您的 AI 集成的文档。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["大多数 AI 集成在设置时会添加一个对话代理。例如，OpenAI 会添加 ",(0,n.jsx)(e.strong,{children:"OpenAI Conversation"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于在您自己硬件上运行的模型，请设置 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"}),"。Ollama 本身不会添加对话代理。在其集成页面上，选择",(0,n.jsx)(e.strong,{children:"添加对话代理"}),"，然后选择一个模型。"]}),`
`,(0,n.jsxs)(e.li,{children:["角色设置属于对话代理。每个使用此对话代理的助手都会以该角色身份回答。如果另一个助手已经在使用它，请为该角色添加一个单独的对话代理：在您的 AI 集成页面上，选择",(0,n.jsx)(e.strong,{children:"添加对话代理"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要让角色控制您的设备：需要暴露给 Assist 的实体。具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"向语音助手暴露实体"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要创建具有 AI 个性的助手："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"，然后选择",(0,n.jsx)(e.strong,{children:"添加助手"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在",(0,n.jsx)(e.strong,{children:"配置"}),"下，为助手输入一个",(0,n.jsx)(e.strong,{children:"名称"}),"，并选择",(0,n.jsx)(e.strong,{children:"语言"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，输入 ",(0,n.jsx)(e.code,{children:"Super Mario"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在",(0,n.jsx)(e.strong,{children:"对话代理"}),"下，选择您的 AI 集成的对话代理。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在其旁边，选择",(0,n.jsx)(e.strong,{children:"代理设置"})," [mdi:cog]，并描述该角色。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"指令"}),"字段中，描述角色应如何回答。例如，输入 ",(0,n.jsx)(e.code,{children:"You are Super Mario from Mario Bros. Be funny."})]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"AI 工具"}),"下，选择",(0,n.jsx)(e.strong,{children:"设备控制"}),`以让角色控制您的设备。例如，它可以打开灯。如果只想与角色聊天，请清除所有 AI 工具组。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"设备控制"}),"只能控制",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"已暴露"}),"给 Assist 的实体。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 voice satellites 或非管理员用户使用此助手，请不要选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),"。只有管理员才能使用 Home Assistant AI 工具。来自语音卫星设备和其他用户的请求将会失败，",(0,n.jsx)(e.strong,{children:"设备控制"}),"也会停止工作。如果您自己想使用 Home Assistant AI 工具，请为它们设置一个单独的助手。具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/llm/index.html#setting-up-a-separate-assistant-for-the-home-assistant-ai-tools",children:"为 Home Assistant AI 工具设置单独的助手"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要查看更多选项，请清除",(0,n.jsx)(e.strong,{children:"推荐模型设置"}),"。例如，有关 OpenAI 的选项，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html#model",children:"Model"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"提交"}),"。如果对话框显示更多选项，请再次选择",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["决定是否保持",(0,n.jsx)(e.strong,{children:"优先在本地处理命令"}),"开启。它默认是开启的。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/fallback-assist-toggle.png",alt:"Prefer handling commands locally toggle"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果保持开启，内置的 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 对话代理会首先处理每条命令。如果它理解该命令，就会立即执行并回答。例如，它会打开灯。回答很快，但没有个性。它无法理解的命令会发送到您的 AI 对话代理。如果您想要快速回答，并且不介意角色并非总是回答，请保持开启。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果关闭它，内置的 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 对话代理将不会处理您的命令。它们会发送到您的 AI 对话代理。回答需要更长时间，但会由角色回答。例如，如果您的角色是圣诞老人且绝不应脱离角色，请关闭它。"]}),`
`,(0,n.jsxs)(e.li,{children:["无论此设置开启还是关闭，您的",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/conversation/index.html",children:"句子触发器"}),"都会首先运行。如果某条命令匹配一个句子触发器，您的自动化会处理它。该命令随后不会发送到您的 AI 对话代理。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要通过语音与角色对话，请在",(0,n.jsx)(e.strong,{children:"语音转文本"}),"和",(0,n.jsx)(e.strong,{children:"文本转语音"}),"下，选择将您的语音转换为文本以及将回答转换为语音的引擎。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["您的 AI 对话代理不会将语音转换为文本或将文本转换为语音。您在此处选择的引擎会完成这些工作。例如，如果您有 Home Assistant Link 订阅，请选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant Link"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"文本转语音"}),"下，您可以选择适合该角色的声音。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择",(0,n.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要测试该助手，在 ",(0,n.jsx)(e.strong,{children:"Assist"})," 卡片上，选择新助手的三点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(e.strong,{children:"开始对话"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["向角色提问。例如，询问 ",(0,n.jsx)(e.code,{children:"Who are you?"})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：角色以其自己的风格回答。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果对话代理没有回答，请参阅您的 AI 集成的故障排除部分。例如，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/openai_conversation/index.html#troubleshooting",children:"OpenAI 故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"教程使用-openai-设置-assist",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#教程使用-openai-设置-assist",children:"#"}),"教程：使用 OpenAI 设置 Assist"]}),`
`,(0,n.jsx)(e.p,{children:"来自 Home Assistant Release Party 2024.6 直播的分步教程，包含一些背景信息。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"xMFC8yaVtpI",videostartat:"176",videotitle:"Home Assistant Release Party 2024.6"})}),`
`,(0,n.jsxs)(e.h2,{id:"在您的设备上使用-ai-语音助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在您的设备上使用-ai-语音助手",children:"#"}),"在您的设备上使用 AI 语音助手"]}),`
`,(0,n.jsx)(e.p,{children:"要了解如何在您的设备上使用 AI 助手，请根据您想要用来与之交互的硬件，参阅以下教程之一："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"ESP32-S3-BOX 语音助手"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"使用 ATOM Echo 的 13 美元语音助手"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android 上的 Assist"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/apple/index.html",children:"Apple 上的 Assist"})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"演示",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#演示",children:"#"}),"演示"]}),`
`,(0,n.jsx)(e.p,{children:"观看这段对 AI 马里奥角色的采访"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(i,{videoid:"eLx8_NAqptk",videotitle:"Give your voice assistant personality using the OpenAI integration"})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fassist_create_open_ai_personality.md"]={toc:[{id:"在-assist-中使用-ai-能做什么",text:"在 Assist 中使用 AI 能做什么？",depth:2},{id:"有哪些-ai-集成可用",text:"有哪些 AI 集成可用？",depth:2},{id:"创建具有-ai-个性的助手",text:"创建具有 AI 个性的助手",depth:2},{id:"教程使用-openai-设置-assist",text:"教程：使用 OpenAI 设置 Assist",depth:2},{id:"在您的设备上使用-ai-语音助手",text:"在您的设备上使用 AI 语音助手",depth:2},{id:"演示",text:"演示",depth:2}],title:"使用 AI 创建个性",headingTitle:"使用 AI 创建个性",frontmatter:{title:"使用 AI 创建个性",related:[{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"Assistant with Home Assistant Link"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"Local Assistant pipeline"},{url:"https://www.nabucasa.com"},{title:"Home Assistant Link"},{docs:"/integrations/google_generative_ai_conversation/"},{title:"Google Generative AI integration"},{docs:"/integrations/openai_conversation/"},{title:"OpenAI Conversation integration"},{docs:"/voice_control/voice_remote_expose_devices/"},{title:"Exposing entities to voice assistants"}],description:"您可以通过使用 AI 对话代理（conversation agent）为您的语音助手赋予个性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"您可以通过使用 AI 对话代理（conversation agent）为您的语音助手赋予个性。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);