"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8zs"],{Qw(e,s,t){t.N(s);var i=t.r("X1"),a=t.r("l");function n(e){let s={a:"a",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",link:"link","lite-youtube":"lite-youtube",option:"option",p:"p",script:"script",select:"select",span:"span",strong:"strong",style:"style",ul:"ul",...a.R(),...e.components},t=s["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"assist---通过-home-assistant-与您的智能家居对话",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist---通过-home-assistant-与您的智能家居对话",children:"#"}),"Assist - 通过 Home Assistant 与您的智能家居对话"]}),`
`,(0,i.jsxs)(s.p,{children:["Assist 是内置在 Home Assistant 中的语音助手。它让您可以用自然语言控制智能家居，并且可以完全在您自己的硬件上运行，因此您的语音指令保持私密。Assist 可在 Home Assistant Companion 应用中使用，也可在专用语音硬件（如 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"}),"）上使用，还可以在您使用 ",(0,i.jsx)(s.a,{href:"https://www.esphome.io/components/voice_assistant/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 自行构建的设备上使用。"]}),`
`,(0,i.jsxs)(s.p,{children:["在仪表盘右上角寻找 Assist 图标 ",(0,i.jsx)(s.img,{src:"/home-assistant/images/assist/assist-icon.svg",alt:"Assist icon",style:{height:"32px"},className:"no-shadow"}),"，即可立即试用。"]}),`
`,(0,i.jsx)(s.p,{children:"Assist 构建在开放的语音基础之上，并由我们社区贡献的知识提供支持。它可以在本地工作，或者如果您愿意，也可以使用最新的大型语言模型来处理更对话式的请求。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(t,{videoid:"XF53wUbeLxA",videotitle:"Voice at Home Assistant"})}),`
`,(0,i.jsxs)(s.h2,{id:"入门",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入门",children:"#"}),"入门"]}),`
`,(0,i.jsx)(s.p,{children:"当您配置专为 Home Assistant 制作的语音助手硬件时，它会使用向导帮助您配置系统并开始使用语音。"}),`
`,(0,i.jsxs)(s.p,{children:["我们推荐的语音助手硬件是 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的硬件不支持我们的向导，请不要担心。以下是根据您计划处理语音的方式（本地处理，或使用 Home Assistant Link 语音服务）提供的两份详细指南："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"我计划在本地处理我的语音"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"我计划使用 Home Assistant Link"}),"（推荐，因为它最简单）"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"assist-的工作原理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-的工作原理",children:"#"}),"Assist 的工作原理"]}),`
`,(0,i.jsxs)(s.p,{children:["当您对 Assist 说话或输入内容时，一个",(0,i.jsx)(s.a,{href:"#assistants",children:"助手（assistant）"}),"会处理您的请求。该助手使用",(0,i.jsx)(s.a,{href:"#conversation-agents",children:"对话代理（conversation agent）"}),"来理解请求并决定要做什么。"]}),`
`,(0,i.jsxs)(s.h3,{id:"助手",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#助手",children:"#"}),"助手"]}),`
`,(0,i.jsxs)(s.p,{children:["助手是 Assist 的一种配置，拥有自己的名称、语言和",(0,i.jsx)(s.a,{href:"#conversation-agents",children:"对话代理"}),"。助手还可以使用 speech-to-text 来理解口头请求，并使用 text-to-speech 来大声回复。例如，",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 同时提供这两者。您也可以在您自己的硬件上",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"在本地运行这两者"}),"。您可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})," 下设置多个助手。例如，您可以有一个英语助手和一个德语助手。"]}),`
`,(0,i.jsxs)(s.h3,{id:"对话代理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对话代理",children:"#"}),"对话代理"]}),`
`,(0,i.jsxs)(s.p,{children:["对话代理理解您的请求并决定要做什么。",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/conversation/index.html",children:"内置对话代理"}),"名为 ",(0,i.jsx)(s.strong,{children:"Home Assistant"}),"。它在本地运行，能够理解",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/builtin_sentences/index.html",children:"内置句子"}),"和您自己的",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"自定义句子"}),'。例如，它能理解"打开厨房的灯"。']}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/integrations/category/ai_voice/ai_models/",rel:"noopener noreferrer",target:"_blank",children:"AI 集成"}),"添加了使用 AI 的对话代理。例如，",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/openai_conversation/index.html",children:"OpenAI"})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/ollama/index.html",children:"Ollama"})," 会添加此类对话代理。这些对话代理能理解措辞更自由的请求，并且可以使用 AI 工具。例如，借助 AI 工具，对话代理可以告诉您客厅的温度。有关 Home Assistant 提供的 AI 工具，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html",children:"LLM 集成"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您在助手中开启了 ",(0,i.jsx)(s.strong,{children:"Prefer handling commands locally"}),'（优先在本地处理指令），内置对话代理会先尝试处理每条指令。只有它无法理解的指令才会发送给 AI 对话代理。如果内置对话代理找不到相关实体，关于您家中状态的问题也会发送给 AI 对话代理。例如，当厨房没有任何灯暴露给 Assist 时，询问"厨房有灯开着吗？"。']}),`
`,(0,i.jsxs)(s.h3,{id:"语音卫星设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音卫星设备",children:"#"}),"语音卫星设备"]}),`
`,(0,i.jsxs)(s.p,{children:["语音卫星设备（voice satellite）是一种带有麦克风的设备，用于与 Assist 对话。例如，",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"})," 就是一个语音卫星设备。其他示例还有模拟电话以及您使用 ESPHome 自行构建的设备。有关更多选项，请参阅",(0,i.jsx)(s.a,{href:"#expand-and-experiment",children:"扩展与实验"}),"。许多语音卫星设备在您说出",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/about_wake_word/index.html",children:"唤醒词（wake word）"}),'（例如"Okay Nabu"）时开始监听。']}),`
`,(0,i.jsxs)(s.p,{children:["与浏览器或 Home Assistant Companion app 不同，语音卫星设备不会登录到用户账户。因此它的",(0,i.jsx)(s.a,{href:"#assistants",children:"助手"}),"无法使用",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/llm/index.html#sets-of-ai-tools",children:"仅对管理员有效"}),"的 AI 工具。例如，它可以打开灯，但无法读取您的日志。如果该助手的对话代理也选择了 ",(0,i.jsx)(s.strong,{children:"Home Assistant"})," 这套 AI 工具，那么来自语音卫星设备的每个请求都会失败。在这种情况下，语音卫星设备也无法打开灯。"]}),`
`,(0,i.jsxs)(s.h2,{id:"扩展与实验",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扩展与实验",children:"#"}),"扩展与实验"]}),`
`,(0,i.jsxs)(s.p,{children:["一旦您的设置启动并运行，并遵循了",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/best_practices.html",children:"最佳实践"}),"，请查看我们为",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/expanding_assist.html",children:"扩展您的 Assist 设置"}),"找到的所有可能性，并进一步尝试不同的设置，例如",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/about_wake_word/index.html",children:"唤醒词"}),"。您想与超级马里奥对话吗？或者其他角色？如果您想让 Assist 以有趣的方式回应，您可以创建一个具有 ",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/assist_create_open_ai_personality/index.html",children:"AI 个性"}),"的助手。"]}),`
`,(0,i.jsx)(s.p,{children:"要进一步改进您的设置，请尝试构建其他语音助手卫星设备，让您可以在所有房间中添加带唤醒词的 Assist："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在您的 Android 手机上启用",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/android/index.html#using-wake-word-detection-on-android",children:"唤醒词检测"}),'，通过说"Hey Jarvis"或"Hey Nabu"来免提激活 Assist，即使手机处于锁定状态也可以。']}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["您可以使用 ",(0,i.jsx)(s.a,{href:"https://www.esphome.io/components/voice_assistant/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 基于廉价的 ESP32 微控制器创建您自己出色的语音助手卫星设备，就像 ",(0,i.jsx)(s.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"@piitaya"})," 用他的 3D 打印 R5 机器人所做的那样。按照我们的教程，",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"只需 13 美元即可创建您自己的设备"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["另一个替代的语音卫星设备解决方案是实验性的 ",(0,i.jsx)(s.a,{href:"https://github.com/OHF-Voice/linux-voice-assistant",rel:"noopener noreferrer",target:"_blank",children:"Linux-Voice-Assistant"})," 项目，它使用 ",(0,i.jsx)(s.a,{href:"https://www.esphome.io/components/voice_assistant/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 协议。它允许您构建一个基于 Linux 的语音助手智能音箱，可在任何能够处理本地设备端音频处理的 x64 或 ARM64 硬件上运行。这种方式为自定义提供了更大的灵活性。由于它运行在完整的 Linux 系统上，它还让您可以在同一卫星设备上使用多得多的本地计算资源来运行附加功能和其他集成。在 HAOS 上，如果您的 Home Assistant 机器连接了麦克风和扬声器，您可以使用 ",(0,i.jsx)(s.a,{href:"https://github.com/OHF-Voice/apps/tree/main/assist_satellite",rel:"noopener noreferrer",target:"_blank",children:"Assist Satellite"})," 应用运行它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果您对不总是监听的语音助手感兴趣，可以考虑在模拟电话上使用 Assist。它只在您拿起听筒时才会监听，且回复只有您能听到。按照我们的教程创建您自己的",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/worlds-most-private-voice-assistant/index.html",children:"模拟电话语音助手"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的语言和句子",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的语言和句子",children:"#"}),"支持的语言和句子"]}),`
`,(0,i.jsx)(s.p,{children:"Assist 旨在支持比其他语音助手更多的语言，但这仍是一项进行中的工作，我们需要您的帮助。"}),`
`,(0,i.jsx)(s.link,{rel:"stylesheet",href:"https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/css/nice-select2.css",integrity:"sha384-LPh4ytLNuALl70+0CMnq0sP1tXQpGPWbSCH8/zknn1okTVRKHvyDGUg80R568fXO",crossOrigin:"anonymous"}),`
`,(0,i.jsx)(s.script,{src:"https://cdn.jsdelivr.net/gh/bluzky/nice-select2@2.1.0/dist/js/nice-select2.js",integrity:"sha384-efeEfE1PkalgBRHHJ3qv56R1qnZhbbpil0g7lyf+5MOqiWYw579wZUNTTwjH5jjn",crossOrigin:"anonymous"}),`
`,(0,i.jsxs)(s.div,{className:"language-card",children:[`
	`,(0,i.jsx)(s.div,{className:"form-title h3",children:"在此查看支持的语言"}),`
	`,(0,i.jsxs)(s.div,{className:"input-wrapper",children:[`
		`,(0,i.jsxs)(s.select,{id:"language-select",children:[`
			`,(0,i.jsx)(s.option,{"data-display":"Select",children:"选择您的语言"}),`
			`,(0,i.jsx)(s.option,{value:"af-ZA",children:"南非荷兰语"}),`
			`,(0,i.jsx)(s.option,{value:"sq-AL",children:"阿尔巴尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"am-ET",children:"阿姆哈拉语"}),`
			`,(0,i.jsx)(s.option,{value:"ar-JO",children:"阿拉伯语"}),`
			`,(0,i.jsx)(s.option,{value:"hy-AM",children:"亚美尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"az-AZ",children:"阿塞拜疆语"}),`
			`,(0,i.jsx)(s.option,{value:"eu-ES",children:"巴斯克语"}),`
			`,(0,i.jsx)(s.option,{value:"bn-IN",children:"孟加拉语"}),`
			`,(0,i.jsx)(s.option,{value:"bs-BA",children:"波斯尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"bg-BG",children:"保加利亚语"}),`
			`,(0,i.jsx)(s.option,{value:"my-MM",children:"缅甸语"}),`
			`,(0,i.jsx)(s.option,{value:"yue-CN",children:"粤语"}),`
			`,(0,i.jsx)(s.option,{value:"ca-ES",children:"加泰罗尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"zh-HK",children:"中文（粤语）"}),`
			`,(0,i.jsx)(s.option,{value:"zh-CN",children:"中文（普通话）"}),`
			`,(0,i.jsx)(s.option,{value:"hr-HR",children:"克罗地亚语"}),`
			`,(0,i.jsx)(s.option,{value:"cs-CZ",children:"捷克语"}),`
			`,(0,i.jsx)(s.option,{value:"da-DK",children:"丹麦语"}),`
			`,(0,i.jsx)(s.option,{value:"nl-BE",children:"荷兰语"}),`
			`,(0,i.jsx)(s.option,{value:"en-US",children:"英语"}),`
			`,(0,i.jsx)(s.option,{value:"et-EE",children:"爱沙尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"fil-PH",children:"菲律宾语"}),`
			`,(0,i.jsx)(s.option,{value:"fi-FI",children:"芬兰语"}),`
			`,(0,i.jsx)(s.option,{value:"fr-FR",children:"法语"}),`
			`,(0,i.jsx)(s.option,{value:"gl-ES",children:"加利西亚语"}),`
			`,(0,i.jsx)(s.option,{value:"ka-GE",children:"格鲁吉亚语"}),`
			`,(0,i.jsx)(s.option,{value:"de-DE",children:"德语"}),`
			`,(0,i.jsx)(s.option,{value:"el-GR",children:"希腊语"}),`
			`,(0,i.jsx)(s.option,{value:"gu-IN",children:"古吉拉特语"}),`
			`,(0,i.jsx)(s.option,{value:"he-IL",children:"希伯来语"}),`
			`,(0,i.jsx)(s.option,{value:"hi-IN",children:"印地语"}),`
			`,(0,i.jsx)(s.option,{value:"hu-HU",children:"匈牙利语"}),`
			`,(0,i.jsx)(s.option,{value:"is-IS",children:"冰岛语"}),`
			`,(0,i.jsx)(s.option,{value:"id-ID",children:"印尼语"}),`
			`,(0,i.jsx)(s.option,{value:"ga-IE",children:"爱尔兰语"}),`
			`,(0,i.jsx)(s.option,{value:"it-IT",children:"意大利语"}),`
			`,(0,i.jsx)(s.option,{value:"ja-JP",children:"日语"}),`
			`,(0,i.jsx)(s.option,{value:"jv-ID",children:"爪哇语"}),`
			`,(0,i.jsx)(s.option,{value:"kn-IN",children:"卡纳达语"}),`
			`,(0,i.jsx)(s.option,{value:"kk-KZ",children:"哈萨克语"}),`
			`,(0,i.jsx)(s.option,{value:"km-KH",children:"高棉语"}),`
			`,(0,i.jsx)(s.option,{value:"ko-KR",children:"韩语"}),`
			`,(0,i.jsx)(s.option,{value:"lo-LA",children:"老挝语"}),`
			`,(0,i.jsx)(s.option,{value:"lv-LV",children:"拉脱维亚语"}),`
			`,(0,i.jsx)(s.option,{value:"lt-LT",children:"立陶宛语"}),`
			`,(0,i.jsx)(s.option,{value:"lb-LU",children:"卢森堡语"}),`
			`,(0,i.jsx)(s.option,{value:"mk-MK",children:"马其顿语"}),`
			`,(0,i.jsx)(s.option,{value:"ms-MY",children:"马来语"}),`
			`,(0,i.jsx)(s.option,{value:"ml-IN",children:"马拉雅拉姆语"}),`
			`,(0,i.jsx)(s.option,{value:"mt-MT",children:"马耳他语"}),`
			`,(0,i.jsx)(s.option,{value:"mr-IN",children:"马拉地语"}),`
			`,(0,i.jsx)(s.option,{value:"mn-MN",children:"蒙古语"}),`
			`,(0,i.jsx)(s.option,{value:"ne-NP",children:"尼泊尔语"}),`
			`,(0,i.jsx)(s.option,{value:"nb-NO",children:"挪威语（书面语）"}),`
			`,(0,i.jsx)(s.option,{value:"ps-AF",children:"普什图语"}),`
			`,(0,i.jsx)(s.option,{value:"fa-IR",children:"波斯语"}),`
			`,(0,i.jsx)(s.option,{value:"pl-PL",children:"波兰语"}),`
			`,(0,i.jsx)(s.option,{value:"pt-BR",children:"葡萄牙语"}),`
			`,(0,i.jsx)(s.option,{value:"ro-RO",children:"罗马尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"ru-RU",children:"俄语"}),`
			`,(0,i.jsx)(s.option,{value:"sr-RS",children:"塞尔维亚语"}),`
			`,(0,i.jsx)(s.option,{value:"wuu-CN",children:"上海话"}),`
			`,(0,i.jsx)(s.option,{value:"si-LK",children:"僧伽罗语"}),`
			`,(0,i.jsx)(s.option,{value:"sk-SK",children:"斯洛伐克语"}),`
			`,(0,i.jsx)(s.option,{value:"sl-SI",children:"斯洛文尼亚语"}),`
			`,(0,i.jsx)(s.option,{value:"so-SO",children:"索马里语"}),`
			`,(0,i.jsx)(s.option,{value:"es-ES",children:"西班牙语"}),`
			`,(0,i.jsx)(s.option,{value:"su-ID",children:"巽他语"}),`
			`,(0,i.jsx)(s.option,{value:"sw-KE",children:"斯瓦希里语"}),`
			`,(0,i.jsx)(s.option,{value:"sw-TZ",children:"斯瓦希里语"}),`
			`,(0,i.jsx)(s.option,{value:"sv-SE",children:"瑞典语"}),`
			`,(0,i.jsx)(s.option,{value:"ta-IN",children:"泰米尔语"}),`
			`,(0,i.jsx)(s.option,{value:"te-IN",children:"泰卢固语"}),`
			`,(0,i.jsx)(s.option,{value:"th-TH",children:"泰语"}),`
			`,(0,i.jsx)(s.option,{value:"tr-TR",children:"土耳其语"}),`
			`,(0,i.jsx)(s.option,{value:"uk-UA",children:"乌克兰语"}),`
			`,(0,i.jsx)(s.option,{value:"ur-IN",children:"乌尔都语"}),`
			`,(0,i.jsx)(s.option,{value:"uz-UZ",children:"乌兹别克语"}),`
			`,(0,i.jsx)(s.option,{value:"vi-VN",children:"越南语"}),`
			`,(0,i.jsx)(s.option,{value:"cy-GB",children:"威尔士语"}),`
			`,(0,i.jsx)(s.option,{value:"zu-ZA",children:"祖鲁语"}),`
		`]}),`
	`]}),`
	`,(0,i.jsxs)(s.div,{className:"supported-cards",children:[`
		`,(0,i.jsxs)(s.div,{className:"supported-card local warning","data-state":"3",children:[`
			`,(0,i.jsxs)(s.div,{className:"heading",children:[`
				`,(0,i.jsx)(s.span,{children:"本地"}),`
			`]}),`
			`,(0,i.jsxs)(s.div,{className:"state-bar",children:[`
				`,(0,i.jsx)(s.span,{}),(0,i.jsx)(s.span,{}),(0,i.jsx)(s.span,{}),`
			`]}),`
			`,(0,i.jsx)(s.div,{className:"info state-0",children:"不支持"}),`
			`,(0,i.jsx)(s.div,{className:"info state-1",children:"需要更多工作"}),`
			`,(0,i.jsx)(s.div,{className:"info state-2",children:"可用"}),`
			`,(0,i.jsx)(s.div,{className:"info state-3",children:"完全支持"}),`
		`]}),`
		`,(0,i.jsxs)(s.div,{className:"supported-card cloud check","data-state":"-1",children:[`
			`,(0,i.jsxs)(s.div,{className:"heading",children:[`
				`,(0,i.jsx)(s.span,{children:"Home Assistant Link"}),`
			`]}),`
			`,(0,i.jsxs)(s.div,{className:"state-bar",children:[`
				`,(0,i.jsx)(s.span,{}),(0,i.jsx)(s.span,{}),(0,i.jsx)(s.span,{}),`
			`]}),`
			`,(0,i.jsx)(s.div,{className:"info state-0",children:"不支持"}),`
			`,(0,i.jsx)(s.div,{className:"info state-1",children:"需要更多工作"}),`
			`,(0,i.jsx)(s.div,{className:"info state-2",children:"可用"}),`
			`,(0,i.jsx)(s.div,{className:"info state-3",children:"完全支持"}),`
		`]}),`
	`]}),`
`]}),`
`,(0,i.jsx)(s.style,{children:`
.nice-select {
	--grid-width: 6;
	box-shadow: 0 4px 12px 0px rgba(0, 35, 50, 0.2);
	border: unset;
	border-radius: 40px;
	line-height: 40px;
	height: 40px;
	width: 100%;
	max-width: calc(var(--grid-width) * var(--grid-m));

	.list {
		margin: 0;
	}
}

.language-card {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background-color: #ffffff;
	border-radius: 20px;
	padding: 30px 20px 40px 20px;
	height: calc(var(--grid-m) * 16);
	text-align: center;

	.input-wrapper{
		select{
			visibility: hidden;
			position: absolute;
		}
	}

	.supported-cards {
		display: flex;
		gap: 20px 40px;
		flex-wrap: wrap;
		width: 100%;
		margin-top: 40px;
		justify-content: center;
	}

	.supported-card {
		border-radius: 12px;
		align-items: center;
		color: #002332;
		display: flex;
		flex-direction: column;
		gap: 8px;
		height: 74px;
		/* margin-top: 19px; */
		max-width: 170px;
		margin: 0 12px;
		opacity: 1;
		position: relative;
		transition: border-color 0.2s, background-color 0.2s, opacity 0.2s;
		width: 100%;
		.heading {
			align-items: center;
			display: flex;
			gap: 12px;
			line-height: 1;
		}

		.heading span {
			font-size: 1rem;
			font-weight: 600;
		}

		.info {
			display: none;
			color: #4f606e;
			font-size: 0.75rem;
		}

		.state-bar {
			height: 4px;
			position: relative;
			display: flex;
			max-width: 166px;
			width: 100%;
			gap: 4px;
			margin: 10px 0;
		}

		.state-bar span {
			flex-grow: 1;
			flex-basis: 0;
			height: 4px;
			border-radius: 4px;
			position: relative;
			background-color: #e2e2e5;
		}

		.state-bar span:after {
			content: "";
			position: absolute;
			inset: 0;
			opacity: 0;
			transition: opacity 0.5s ease-out;
		}

		&[data-state="1"] .state-bar span:nth-child(1):after,
		&[data-state="2"] .state-bar span:nth-child(1):after,
		&[data-state="3"] .state-bar span:nth-child(1):after {
			background: linear-gradient(90deg, #ba1b1b 0%, #ff6b02 100%);
			opacity: 1;
		}

		&[data-state="2"] .state-bar span:nth-child(2):after,
		&[data-state="3"] .state-bar span:nth-child(2):after {
			background: linear-gradient(90deg, #ff6b02 0%, #fe0 100%);
			opacity: 1;
		}

		&[data-state="3"] .state-bar span:nth-child(3):after {
			background: linear-gradient(90deg, #fe0 0%, #16f3be 100%);
			opacity: 1;
		}

		.state-bar:before {
			content: "";
			background-color: #ffffff;
			width: 28px;
			height: 28px;
			border-radius: 50%;
			position: absolute;
			top: -12px;
			left: -12px;
			border: 1px solid #e2e2e5;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		.state-bar:after {
			content: "";
			background-color: red;
			width: 8px;
			height: 8px;
			border-radius: 50%;
			position: absolute;
			top: -2px;
			left: -2px;
			transition: left 0.5s ease-out, background-color 0.5s ease-out;
			z-index: 1;
		}

		&[data-state="0"] .info.state-0 {
			display: block;
		}

		&[data-state="0"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 0));
		}

		&[data-state="0"] .state-bar:after {
			background-color: #ba1b1b;
			left: calc(-4px + ((100% / 3) * 0));
		}

		&[data-state="1"] .info.state-1 {
			display: block;
		}

		&[data-state="1"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
			background-color: #ff6b02;
			left: calc(-4px + ((100% / 3) * 1));
		}

		&[data-state="1"] .state-bar:after {
		}

		&[data-state="2"] .info.state-2 {
			display: block;
		}

		&[data-state="2"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 2));
		}

		&[data-state="2"] .state-bar:after {
			background-color: #fe0;
			left: calc(-4px + ((100% / 3) * 2));
		}

		&[data-state="3"] .info.state-3 {
			display: block;
		}

		&[data-state="3"] .state-bar:before {
			left: calc(-14px + ((100% / 3) * 3));
		}

		&[data-state="3"] .state-bar:after {
			background-color: #16f3be;
			left: calc(-4px + ((100% / 3) * 3));
		}
	}
}
`}),`
`,(0,i.jsx)(s.script,{children:`
document.addEventListener("DOMContentLoaded", function () {
	registerNiceSelect();
	registerLanguageSelectChange();
});

let languageSelect = null;
function registerNiceSelect() {
	languageSelect = NiceSelect.bind(
		document.querySelector("select#language-select"),
		{ searchable: true }
	);
}

function registerLanguageSelectChange() {
	const browserLocale = navigator.language || navigator.userLanguage;

	updateLanguageSupports(browserLocale);

	document
		.querySelector("#language-select")
		.addEventListener("change", function (e) {
			updateLanguageSupports(e.target.value);
		});
}

function updateLanguageSupports(locale = null) {
	let data = {
		"af-ZA": [0, 0],
		"am-ET": [0, 0],
		"ar-JO": [0, 2],
		"az-AZ": [0, 0],
		"bg-BG": [0, 2],
		"bn-IN": [0, 0],
		"bs-BA": [0, 0],
		"ca-ES": [0, 3],
		"cs-CZ": [0, 1],
		"cy-GB": [0, 0],
		"da-DK": [0, 2],
		"de-DE": [3, 3],
		"el-GR": [0, 1],
		"en-US": [3, 3],
		"es-ES": [3, 3],
		"et-EE": [0, 1],
		"eu-ES": [0, 1],
		"fa-IR": [0, 1],
		"fi-FI": [0, 3],
		"fil-PH": [0, 0],
		"fr-FR": [0, 3],
		"ga-IE": [0, 0],
		"gl-ES": [0, 2],
		"gu-IN": [0, 0],
		"he-IL": [0, 2],
		"hi-IN": [0, 0],
		"hr-HR": [0, 3],
		"hu-HU": [0, 3],
		"hy-AM": [0, 0],
		"id-ID": [0, 1],
		"is-IS": [0, 1],
		"it-IT": [2, 2],
		"ja-JP": [0, 0],
		"jv-ID": [0, 0],
		"ka-GE": [0, 1],
		"kk-KZ": [0, 0],
		"km-KH": [0, 0],
		"kn-IN": [0, 0],
		"ko-KR": [0, 1],
		"lb-LU": [0, 0],
		"lo-LA": [0, 0],
		"lt-LT": [0, 1],
		"lv-LV": [0, 1],
		"mk-MK": [0, 0],
		"ml-IN": [0, 1],
		"mn-MN": [0, 0],
		"mr-IN": [0, 0],
		"ms-MY": [0, 1],
		"mt-MT": [0, 0],
		"my-MM": [0, 0],
		"nb-NO": [0, 3],
		"ne-NP": [0, 0],
		"nl-BE": [0, 3],
		"pl-PL": [0, 3],
		"ps-AF": [0, 0],
		"pt-BR": [3, 3],
		"ro-RO": [0, 3],
		"ru-RU": [2, 2],
		"si-LK": [0, 0],
		"sk-SK": [0, 1],
		"sl-SI": [0, 2],
		"so-SO": [0, 0],
		"sq-AL": [0, 0],
		"sr-RS": [0, 1],
		"su-ID": [0, 0],
		"sv-SE": [0, 2],
		"sw-KE": [0, 0],
		"sw-TZ": [0, 0],
		"ta-IN": [0, 0],
		"te-IN": [0, 1],
		"th-TH": [0, 1],
		"tr-TR": [0, 1],
		"uk-UA": [0, 2],
		"ur-IN": [0, 0],
		"uz-UZ": [0, 0],
		"vi-VN": [0, 1],
		"wuu-CN": [0, 0],
		"yue-CN": [0, 0],
		"zh-CN": [0, 1],
		"zh-HK": [0, 2],
		"zu-ZA": [0, 0]
	};

	let elems = document.querySelectorAll(".supported-cards .supported-card");
	if (!elems) return;

	let supports = data[locale];
	let foundLocale = locale;
	if (!supports) {
		Object.keys(data).forEach((key) => {
			if (key.split("-")[0] === locale.split("-")[0]) {
				supports = data[key];
				foundLocale = key;
			}
		});
	}
	if (!supports) return;

	document.querySelector("#language-select").value = foundLocale;
	languageSelect.update();

	elems.forEach((elem) => elem.setAttribute("data-state", "-1"));

	elems.forEach((elem, index) => {
		// set data-state to the value of the value
		elem.setAttribute("data-state", supports[index]);
	});
}
`}),`
`,(0,i.jsxs)(s.p,{children:["Assist 已经支持广泛的",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/translate/voice/languages/",rel:"noopener noreferrer",target:"_blank",children:"语言"}),"。使用",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/builtin_sentences.html",children:"内置句子"}),"来控制实体和区域，或者",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/custom_sentences/index.html",children:"创建您自己的句子"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["Assist 没有理解您的句子？",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/contribute-voice.html",children:"为它做出贡献"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:"Assist 于 Home Assistant 2023.2 中推出。"})})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Findex.md"]={toc:[{id:"入门",text:"入门",depth:2},{id:"assist-的工作原理",text:"Assist 的工作原理",depth:2},{id:"助手",text:"助手",depth:3},{id:"对话代理",text:"对话代理",depth:3},{id:"语音卫星设备",text:"语音卫星设备",depth:3},{id:"扩展与实验",text:"扩展与实验",depth:2},{id:"支持的语言和句子",text:"支持的语言和句子",depth:2}],title:"Assist - 通过 Home Assistant 与您的智能家居对话",headingTitle:"Assist - 通过 Home Assistant 与您的智能家居对话",frontmatter:{title:"Assist - 通过 Home Assistant 与您的智能家居对话",description:"Assist 是内置在 Home Assistant 中的语音助手。它可以完全在您自己的硬件上运行，因此您的语音指令保持私密。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/voice_control/android/"},{title:"Android 上的 Assist"},{docs:"/voice_control/apple/"},{title:"Apple 设备上的 Assist"},{docs:"/voice_control/thirteen-usd-voice-remote/"},{title:"使用 ESPHome 设备制作 13 美元的语音遥控器"},{docs:"/voice_control/best_practices/"},{title:"Assist 的最佳实践"},{url:"https://www.nabucasa.com/config/assist/"},{title:"Home Assistant Link"},{url:"https://support.nabucasa.com/hc/categories/24451727188125"},{title:"Voice Preview Edition"}],search:!1},description:"Assist 是内置在 Home Assistant 中的语音助手。它可以完全在您自己的硬件上运行，因此您的语音指令保持私密。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:r})}}]);