"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["exa"],{CSB(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),o=s.r("A");function a(e){let r={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"home-assistant-处理唤醒词的方式",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-处理唤醒词的方式",children:"#"}),"Home Assistant 处理唤醒词的方式"]}),`
`,(0,i.jsxs)(r.h2,{id:"挑战",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#挑战",children:"#"}),"挑战"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"唤醒词必须被极快地处理：语音助手不能在说出唤醒词 5 秒后才开始监听。"}),`
`,(0,i.jsx)(r.li,{children:"误报的空间很小。"}),`
`,(0,i.jsx)(r.li,{children:"唤醒词处理基于计算密集型的 AI 模型。"}),`
`,(0,i.jsx)(r.li,{children:"语音卫星设备通常没有太多算力，因此唤醒词引擎需要硬件专家来优化模型，使其流畅运行。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"方案",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方案",children:"#"}),"方案"]}),`
`,(0,i.jsx)(r.p,{children:"为了避免受限于特定硬件，唤醒词检测在 Home Assistant 内部完成。语音卫星设备持续采样房间中的音频以监听语音。当它检测到语音时，卫星设备会将音频发送到 Home Assistant，由其检查是否说出了唤醒词，并处理随后的命令。"}),`
`,(0,i.jsx)(r.p,{children:"这意味着任何能传输音频流的设备都可以变成语音卫星，即使它的性能不足以在本地运行唤醒词检测。这也让我们的开发者社区可以试验唤醒词模型，而无需将模型缩小到能在低功耗语音卫星设备上运行。"}),`
`,(0,i.jsx)(o.P,{type:"note",title:"Note",children:(0,i.jsxs)(r.p,{children:[`
`,(0,i.jsx)(r.strong,{children:"移动设备的例外"}),"：像 Android 手机这样的移动设备通过 ",(0,i.jsx)(r.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion App"})," 使用 microWakeWord 在设备上进行唤醒词检测。这可以延长电池续航，并确保即使网络连接不可靠或不可用时，唤醒词检测也能正常工作。只有在检测到唤醒词后，设备才会将音频发送到 Home Assistant。了解更多关于 ",(0,i.jsx)(r.a,{href:"/home-assistant/voice_control/android/index.html#about-wake-word-detection-on-android",children:"Android 上的 Assist"}),"。"]})}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-architecture.png"}),`
唤醒词架构概览
`]}),`
`,(0,i.jsxs)(r.h3,{id:"这种方案的缺点",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#这种方案的缺点",children:"#"}),"这种方案的缺点"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"不同设备捕获的音频质量不同。带有多个麦克风和音频处理芯片的免提扬声器可以非常清晰地捕获语音。而只有一个麦克风且没有后处理的设备呢？就没那么好了。我们通过 Home Assistant 内部的音频后处理来弥补较差的音频质量，用户也可以使用更好的语音转文本模型来提高准确性，例如 Home Assistant Link 中附带的模型。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["每个卫星设备在传输音频流时都需要 Home Assistant 内部的持续资源。目前，用户可以让 5 个语音卫星设备同时传输音频流，而不会让 Raspberry Pi 4 不堪重负。为了扩展规模，我们更新了 ",(0,i.jsx)(r.a,{href:"https://github.com/rhasspy/wyoming",rel:"noopener noreferrer",target:"_blank",children:"Wyoming 协议"}),"，允许用户在外部服务器上运行唤醒词检测。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"关于-openwakeword-应用",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-openwakeword-应用",children:"#"}),"关于 openWakeWord 应用"]}),`
`,(0,i.jsxs)(r.p,{children:["Home Assistant 的唤醒词利用了 David Scripka 开发的一个名为 ",(0,i.jsx)(r.a,{href:"https://github.com/dscripka/openWakeWord",rel:"noopener noreferrer",target:"_blank",children:"openWakeWord"})," 的新项目。该项目具有实际可用的准确性，可以在普通硬件上运行，而且任何人都可以",(0,i.jsx)(r.a,{href:"/voice_control/create_wake_word/",children:"训练自己唤醒词的基础模型"}),"。"]}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/pick-wake-word.png"}),`
用户可以为每个已配置的语音助手选择要监听的唤醒词
`]}),`
`,(0,i.jsxs)(r.h3,{id:"挑战-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#挑战-1",children:"#"}),"挑战"]}),`
`,(0,i.jsx)(r.p,{children:"openWakeWord 的创建基于 4 个目标："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"足够快，可用于实际使用。"}),`
`,(0,i.jsx)(r.li,{children:"足够准确，可用于实际使用。"}),`
`,(0,i.jsx)(r.li,{children:"拥有简单的模型架构和推理过程。"}),`
`,(0,i.jsx)(r.li,{children:"训练新模型几乎不需要手动收集数据。"}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"训练模型",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#训练模型",children:"#"}),"训练模型"]}),`
`,(0,i.jsxs)(r.p,{children:["openWakeWord 围绕一个由 Google 训练并使用文本转语音系统 ",(0,i.jsx)(r.a,{href:"https://github.com/rhasspy/piper/",rel:"noopener noreferrer",target:"_blank",children:"Piper"})," 微调的开源音频嵌入模型构建。Piper 为每个唤醒词生成数千个音频片段，创建不同说话人的变体。然后对这些音频片段进行增强，使其听起来像是在多种类型的房间中、在距麦克风特定距离处、以不同语速说出的。最后，在将这些片段送入训练过程以生成唤醒词模型之前，会将它们与音乐、环境声音和对话等背景噪声混合。"]}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/open-wake-word-architecture.png"}),`
openWakeWord 训练流程概览。
`]}),`
`,(0,i.jsxs)(r.h3,{id:"支持的语言",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的语言",children:"#"}),"支持的语言"]}),`
`,(0,i.jsx)(r.p,{children:"openWakeWord 目前仅支持英语唤醒词。这是因为其他语言仍然缺乏具有众多不同说话人的模型。随着每种语言有更多多说话人模型可用，可以为其他语言训练类似的模型。"}),`
`,(0,i.jsxs)(r.h3,{id:"docker-中的-openwakeword",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-中的-openwakeword",children:"#"}),"Docker 中的 openWakeWord"]}),`
`,(0,i.jsxs)(r.p,{children:["如果你没有运行 Home Assistant OS，openWakeWord 也可以作为 ",(0,i.jsx)(r.a,{href:"https://github.com/rhasspy/wyoming-openwakeword#docker-image",rel:"noopener noreferrer",target:"_blank",children:"Docker 容器"}),"使用。容器运行后，你需要添加 Wyoming 集成（integration），并将其指向该容器的 IP 地址和端口（通常为 10400）。"]}),`
`,(0,i.jsxs)(r.h2,{id:"其他唤醒词引擎",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他唤醒词引擎",children:"#"}),"其他唤醒词引擎"]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 自带默认设置，但允许用户配置语音助手的每个部分。这也适用于唤醒词。"}),`
`,(0,i.jsxs)(r.p,{children:["你可以将其他唤醒词引擎作为集成（integration）添加，或者将它们作为独立程序运行，通过 ",(0,i.jsx)(r.a,{href:"https://github.com/rhasspy/wyoming",rel:"noopener noreferrer",target:"_blank",children:"Wyoming 协议"}),"与 Home Assistant 通信。"]}),`
`,(0,i.jsxs)(r.p,{className:"img",children:[`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2023-10-12-year-of-the-voice-chapter-4/wake-word-integration.png"}),`
唤醒词如何集成到 Home Assistant 中
`]}),`
`,(0,i.jsxs)(r.p,{children:["举个例子，我们还提供了 ",(0,i.jsx)(r.strong,{children:"Porcupine (v1)"})," 唤醒词引擎。它支持英语、法语、西班牙语和德语的 29 个唤醒词。这些唤醒词包括 ",(0,i.jsx)(r.em,{children:"Computer"}),"、",(0,i.jsx)(r.em,{children:"Framboise"}),"、",(0,i.jsx)(r.em,{children:"Manzana"})," 和 ",(0,i.jsx)(r.em,{children:"Stachelschwein"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"关于设备端唤醒词处理microwakeword",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于设备端唤醒词处理microwakeword",children:"#"}),"关于设备端唤醒词处理（microWakeWord）"]}),`
`,(0,i.jsxs)(r.p,{children:["由 ",(0,i.jsx)(r.a,{href:"https://www.kevinahrendt.com/",rel:"noopener noreferrer",target:"_blank",children:"Kevin Ahrendt"})," 创建的 ",(0,i.jsx)(r.a,{href:"https://github.com/kahrendt/microWakeWord",rel:"noopener noreferrer",target:"_blank",children:"microWakeWord"})," 可以在 ESP32-S3-BOX-3 和 Android 手机等设备上实现设备端唤醒词检测。"]}),`
`,(0,i.jsx)(r.p,{children:"由于 openWakeWord 太大，无法在 S3-BOX-3 等低功耗设备上运行，因此 openWakeWord 在 Home Assistant 服务器上运行唤醒词检测。"}),`
`,(0,i.jsxs)(r.p,{children:["在 Home Assistant 上进行唤醒词检测，可以让 ",(0,i.jsx)(r.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"M5 ATOM Echo Development Kit"}),` 等低功耗设备只需传输音频流，而让所有处理在其他地方进行。
缺点是添加更多语音助手需要 Home Assistant 使用更多 CPU，并产生更多网络流量。`]}),`
`,(0,i.jsxs)(r.p,{children:["于是有了 ",(0,i.jsx)(r.em,{children:"microWakeWord"}),"；这是一个基于 ",(0,i.jsx)(r.a,{href:"https://towardsdatascience.com/a-simple-guide-to-the-versions-of-the-inception-network-7fc52b863202",rel:"noopener noreferrer",target:"_blank",children:"Google 的 Inception 神经网络"}),"的更轻量级模型。由于这个新模型不那么庞大，它可以在带有 ESP32 芯片的低功耗设备上运行，例如 S3-BOX-3 内部的 ESP32-S3 芯片，也可以在 Android 手机上运行。",(0,i.jsx)(r.em,{children:"（对于 ESPHome 设备，它也适用于现已停产的 S3-BOX 和 S3-BOX-Lite）"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["目前，已为 microWakeWord 训练了",(0,i.jsx)(r.a,{href:"https://github.com/esphome/micro-wake-word-models/tree/main/models",rel:"noopener noreferrer",target:"_blank",children:"三个模型"}),"："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.em,{children:"okay nabu"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.em,{children:"hey jarvis"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.em,{children:"alexa"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"试试吧",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#试试吧",children:"#"}),"试试吧！"]}),`
`,(0,i.jsx)(r.p,{children:"有几种简单的方式可以开始使用唤醒词："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["按照",(0,i.jsx)(r.a,{href:"/voice_control/thirteen-usd-voice-remote/",children:"13 美元语音助手"}),"的指南操作。本教程使用小巧的 ATOM Echo，通过 openWakeWord 检测唤醒词。"]}),`
`,(0,i.jsxs)(r.li,{children:["按照指南设置 ",(0,i.jsx)(r.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"ESP32-S3-BOX-3 语音助手"}),"。本教程使用带显示屏的更大的 S3-BOX-3 设备。它可以使用 openWakeWord 检测唤醒词，也可以使用 microWakeWord 进行设备端唤醒词检测。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android 版 Home Assistant Companion App"}),' 支持使用 microWakeWord 进行设备端唤醒词检测。即使手机已锁定或应用在后台运行，"Hey Nabu"、"Hey Jarvis" 和 "Hey Mycroft" 等唤醒词也能正常工作。']}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fabout_wake_word.md"]={toc:[{id:"挑战",text:"挑战",depth:2},{id:"方案",text:"方案",depth:2},{id:"这种方案的缺点",text:"这种方案的缺点",depth:3},{id:"关于-openwakeword-应用",text:"关于 openWakeWord 应用",depth:2},{id:"挑战-1",text:"挑战",depth:3},{id:"训练模型",text:"训练模型",depth:3},{id:"支持的语言",text:"支持的语言",depth:3},{id:"docker-中的-openwakeword",text:"Docker 中的 openWakeWord",depth:3},{id:"其他唤醒词引擎",text:"其他唤醒词引擎",depth:2},{id:"关于设备端唤醒词处理microwakeword",text:"关于设备端唤醒词处理（microWakeWord）",depth:2},{id:"试试吧",text:"试试吧！",depth:2}],title:"Home Assistant 处理唤醒词的方式",headingTitle:"Home Assistant 处理唤醒词的方式",frontmatter:{title:"Home Assistant 处理唤醒词的方式",related:[{docs:"/voice_control/thirteen-usd-voice-remote/"},{title:"创建一个 13 美元的语音助手"},{docs:"/voice_control/create_wake_word/"},{title:"创建你自己的唤醒词"},{docs:"/voice_control/voice_remote_cloud_assistant/"},{title:"使用 Home Assistant Link 创建助手"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"创建本地助手"},{docs:"/voice_control/best_practices/)"},{title:"Assist 的最佳实践"}],description:"- 唤醒词必须被极快地处理：语音助手不能在说出唤醒词 5 秒后才开始监听。 - 误报的空间很小。 - 唤醒词处理基于计算密集型的 AI 模型。 - 语音卫星设备通常没有太多算力，因此唤醒词引擎需要硬件专家来优化模型，使其流畅运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"- 唤醒词必须被极快地处理：语音助手不能在说出唤醒词 5 秒后才开始监听。 - 误报的空间很小。 - 唤醒词处理基于计算密集型的 AI 模型。 - 语音卫星设备通常没有太多算力，因此唤醒词引擎需要硬件专家来优化模型，使其流畅运行。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);