"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6xc"],{XG(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components},r=s["lite-youtube"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"esp32-s3-设备端唤醒词来了---语音第六章",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esp32-s3-设备端唤醒词来了---语音第六章",children:"#"}),"ESP32-S3 设备端唤醒词来了 - 语音：第六章"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"简而言之："})," 我们新增了设备端唤醒词检测（microWakeWord）！它比在 Home Assistant 中处理唤醒词更快、更具可扩展性。我们将继续支持在 Home Assistant 中进行唤醒词处理。此外还有更多新内容：句子触发器支持更多自定义选项、新增了控制更多设备的意图（intent），以及更好的错误消息和调试工具。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(r,{videoid:"NQIv3nsu7dE",videotitle:"Voice - Chapter 6 Livestream"}),`
观看完整的语音篇第 6 章直播
`]}),`
`,(0,n.jsx)(s.p,{children:"2023 年的[语音之年]为用户用自己的语言控制 Home Assistant 打下了坚实的基础。"}),`
`,(0,n.jsxs)(s.p,{children:["我们将继续改进 ",(0,n.jsx)(s.a,{href:"/voice_control/",children:"Assist"}),"，包括："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"[句子触发器]的更多自定义选项"}),`
`,(0,n.jsx)(s.li,{children:"更好的错误消息和[调试工具]"}),`
`,(0,n.jsx)(s.li,{children:"新增用于控制阀门、吸尘器和媒体播放器的[意图]"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:['哦，还有"最后一件事"：',(0,n.jsx)(s.strong,{children:"ESPHome 中的设备端开源唤醒词检测！"})," 🥳🥳🥳"]}),`
`,(0,n.jsxs)(s.p,{children:["观看这段视频，了解新的 ",(0,n.jsx)(s.a,{href:"https://github.com/kahrendt/microWakeWord",rel:"noopener noreferrer",target:"_blank",children:"microWakeWord"})," 系统在 ",(0,n.jsx)(s.a,{href:"https://www.espressif.com/en/news/ESP32-S3-BOX-3",rel:"noopener noreferrer",target:"_blank",children:"ESP32-S3-BOX-3"})," 上运行，与另一个在 Home Assistant 内部进行唤醒词检测的系统对比："]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(r,{videoid:"oSKBWtBJyDE",videotitle:"On-device wake word is here! Demonstrating microWakeWord on the ESP32-S3-BOX-3 in Home Assistant."}),`
设备端与流式唤醒词
`]}),`
`,`
`,(0,n.jsxs)(s.h2,{id:"microwakeword",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#microwakeword",children:"#"}),"microWakeWord"]}),`
`,(0,n.jsxs)(s.p,{children:["得益于 ",(0,n.jsx)(s.a,{href:"https://www.kevinahrendt.com/",rel:"noopener noreferrer",target:"_blank",children:"Kevin Ahrendt"})," 创作的出色的 ",(0,n.jsx)(s.a,{href:"https://github.com/kahrendt/microWakeWord",rel:"noopener noreferrer",target:"_blank",children:"microWakeWord"}),"，ESPHome 现在可以在 ",(0,n.jsx)(s.a,{href:"https://www.espressif.com/en/news/ESP32-S3-BOX-3",rel:"noopener noreferrer",target:"_blank",children:"ESP32-S3-BOX-3"}),` 等设备上执行唤醒词检测。
你现在就可以`,(0,n.jsx)(s.a,{href:"/voice_control/s3_box_voice_assistant/",children:"将其安装到你的 S3-BOX-3 上"}),"进行尝试。"]}),`
`,(0,n.jsxs)(s.p,{children:["在[第 4 章]中，我们使用 ",(0,n.jsx)(s.a,{href:"https://github.com/dscripka/openWakeWord",rel:"noopener noreferrer",target:"_blank",children:"openWakeWord"}),` 添加了唤醒词检测。遗憾的是，openWakeWord 的体积太大，无法在 S3-BOX-3 这类低功耗设备上运行。
因此我们选择在 Home Assistant 内部运行唤醒词检测。`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2024-02-21-voice-chapter-6/challenge.png",className:"no-shadow"})}),`
`,(0,n.jsxs)(s.p,{children:["在 HA 中进行唤醒词检测，可以让 ",(0,n.jsx)(s.a,{href:"/voice_control/thirteen-usd-voice-remote/",children:"M5 ATOM Echo 开发套件"}),`这类微型设备只负责传输音频，而让所有处理都在其他地方完成。这非常棒，因为它可以让使用简单 ESP32 芯片的低功耗设备变身语音助手，即使它们不具备检测唤醒词所需的算力。
缺点是添加更多语音助手需要在 HA 中占用更多 CPU 资源，并产生更多网络流量。`]}),`
`,(0,n.jsxs)(s.p,{children:["于是 microWakeWord 应运而生。Kevin Ahrendt 在 ",(0,n.jsx)(s.a,{href:"https://selfhosted.show/",rel:"noopener noreferrer",target:"_blank",children:"Self Hosted"})," 播客上收听了对 Home Assistant 创始人 Paulus Schoutsen 的采访后，基于",(0,n.jsx)(s.a,{href:"https://towardsdatascience.com/a-simple-guide-to-the-versions-of-the-inception-network-7fc52b863202",rel:"noopener noreferrer",target:"_blank",children:"谷歌的 Inception 神经网络"}),"创建了一个模型。作为 ",(0,n.jsx)(s.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 的现有贡献者，Kevin 成功让这个新模型在 S3-BOX-3 内部的 ESP32-S3 芯片上运行起来！",(0,n.jsx)(s.em,{children:"（它也适用于现已停产的 S3-BOX 和 S3-BOX-Lite）"})]}),`
`,(0,n.jsxs)(s.p,{children:["Kevin 为 microWakeWord 的发布训练了",(0,n.jsx)(s.a,{href:"https://github.com/esphome/micro-wake-word-models/tree/main/models",rel:"noopener noreferrer",target:"_blank",children:"三个模型"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:'"okay nabu"'}),`
`,(0,n.jsx)(s.li,{children:'"hey jarvis"'}),`
`,(0,n.jsx)(s.li,{children:'"alexa"'}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["你现在可以按照 ",(0,n.jsx)(s.a,{href:"/voice_control/s3_box_voice_assistant/",children:"ESP32-S3-BOX 教程"}),'亲自尝试。更改默认的 "okay nabu" 唤醒词需要调整你的 ',(0,n.jsx)(s.a,{href:"https://beta.esphome.io/components/micro_wake_word.html",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 配置"}),"并重新编译固件，这可能耗时较长，并且需要一台内存超过 2GB 的机器。"]}),`
`,(0,n.jsx)(s.p,{children:"我们感谢 Kevin 开发了 microWakeWord，并让它成为开放之家的一部分！"}),`
`,(0,n.jsxs)(s.h2,{id:"句子触发器响应",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#句子触发器响应",children:"#"}),"句子触发器响应"]}),`
`,(0,n.jsxs)(s.p,{children:["为 Assist 添加自定义句子就像向自动化添加",(0,n.jsx)(s.a,{href:"/docs/automation/trigger/#sentence-trigger",children:"句子触发器"}),"一样简单。这让你可以用任何想要的句子来触发 Home Assistant 中的任意动作。"]}),`
`,(0,n.jsxs)(s.p,{children:["现在，借助 HA 2024.2 中新的[对话响应]动作，你还可以自定义回复给你的语音或文字内容。使用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#sentence-triggers",children:"模板"}),"，你的响应可以引用家中当前的状态。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2024-02-21-voice-chapter-6/assist-custom-response-editor.png",className:"no-shadow"})}),`
`,(0,n.jsxs)(s.p,{children:["你还可以在句子触发器中引用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#sentence-wildcards",children:"通配符"}),"。例如，句子触发器："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"play {album} by {artist}"})})})})}),`
`,(0,n.jsx)(s.p,{children:"可以有这样的响应："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"Playing {{ trigger.slots.album }} by {{ trigger.slots.artist }}"})})})})}),`
`,(0,n.jsx)(s.p,{children:"同时调用媒体服务。"}),`
`,(0,n.jsxs)(s.p,{children:[`你现在就可以在我们的自动化编辑器中体验句子触发器和自定义对话响应，点击这里：
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"打开你的 Home Assistant 实例并显示你的自动化。"})})]}),`
`,(0,n.jsxs)(s.h2,{id:"改进的错误和调试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#改进的错误和调试",children:"#"}),"改进的错误和调试"]}),`
`,(0,n.jsx)(s.p,{children:'Assist 用户对"抱歉，我没能理解这句话"这句话再熟悉不过了。出现这个通用错误消息的原因有很多，例如：'}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["句子没有匹配到任何已知的",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/intents",rel:"noopener noreferrer",target:"_blank",children:"意图"})]}),`
`,(0,n.jsx)(s.li,{children:"设备/区域名称不匹配"}),`
`,(0,n.jsx)(s.li,{children:"某个区域中没有特定类型的设备（灯、窗户等）"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"从 HA 2024.2 开始，Assist 会针对上述每种情况提供不同的错误消息。"}),`
`,(0,n.jsx)(s.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-02/assist-errors.png",alt:"Screenshot showing the new errors Assist will return in case the intention is understood, but something else is missing."}),`
`,(0,n.jsxs)(s.p,{children:["现在，如果遇到错误，你就知道该从哪里入手排查了！首先要检查的是你的设备是否已",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html",children:"暴露给 Assist"}),"。某些类型的设备（如灯）默认已暴露。其他设备（如锁）则没有，必须手动暴露。"]}),`
`,(0,n.jsxs)(s.p,{children:["设备暴露之后，请确保已添加合适的",(0,n.jsx)(s.a,{href:"/home-assistant/voice_control/aliases.html",children:"别名"}),"，这样 Assist 就能准确知道你会如何称呼它们。设备和区域可以有多个别名，甚至可以是多种语言的，因此可以满足每个人的偏好。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果仍然遇到问题，",(0,n.jsx)(s.a,{href:"/voice_control/troubleshooting/#test-a-sentence-per-language-without-voice-without-executing-commands",children:"Assist 调试工具"}),"也得到了改进。使用该工具，你可以看到 Assist 是如何解析一个句子的，包括缺失的部分。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2024-02-21-voice-chapter-6/debug_tool.png",className:"no-shadow"})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/developer_assist/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/developer_assist.svg",alt:"打开你的 Home Assistant 实例并显示你的 Assist 开发者工具。"})})}),`
`,(0,n.jsxs)(s.p,{children:["我们的社区",(0,n.jsx)(s.a,{href:"https://developers.home-assistant.io/docs/voice/language-leaders",rel:"noopener noreferrer",target:"_blank",children:"语言负责人"}),"正在努力为 Assist 翻译句子。如果你有希望添加的新句子建议，请在",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/intents",rel:"noopener noreferrer",target:"_blank",children:"意图仓库"}),"上创建 issue，或发邮件至 ",(0,n.jsx)(s.a,{href:"mailto:voice@nabucasa.com",children:"voice@nabucasa.com"})," 联系我们"]}),`
`,(0,n.jsxs)(s.h2,{id:"感谢",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#感谢",children:"#"}),"感谢"]}),`
`,(0,n.jsxs)(s.p,{children:["感谢 Home Assistant 社区订阅 ",(0,n.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud），以支持语音以及 Home Assistant、ESPHome 和其他项目的整体开发。"]}),`
`,(0,n.jsx)(s.p,{children:"感谢我们的语言负责人将句子支持扩展到各种不同的语言。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/blog/2024-02-21-voice-chapter-6/ha-support.png",alt:"Thank you for supporting the Home Assistant project"}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2024-02-21-voice-chapter-6.md"]={toc:[{id:"microwakeword",text:"microWakeWord",depth:2},{id:"句子触发器响应",text:"句子触发器响应",depth:2},{id:"改进的错误和调试",text:"改进的错误和调试",depth:2},{id:"感谢",text:"感谢",depth:2}],title:"ESP32-S3 设备端唤醒词来了 - 语音：第六章",headingTitle:"ESP32-S3 设备端唤醒词来了 - 语音：第六章",frontmatter:{title:"ESP32-S3 设备端唤醒词来了 - 语音：第六章",description:"本章带来了设备端唤醒词检测（microWakeWord）、句子触发器自定义、更多用于控制设备的意图，以及更好的错误消息。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"本章带来了设备端唤醒词检测（microWakeWord）、句子触发器自定义、更多用于控制设备的意图，以及更好的错误消息。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:a})}}]);