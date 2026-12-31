"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rzi"],{bi(e,s,i){i.N(s);var r=i.r("X1"),t=i.r("l");function a(e){let s={a:"a",br:"br",code:"code",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",p:"p",ul:"ul",video:"video",...t.R(),...e.components},i=s["lite-youtube"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"voice-第-8-章今日家中的-assist",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#voice-第-8-章今日家中的-assist",children:"#"}),"Voice 第 8 章——今日家中的 Assist"]}),`
`,(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/art.png",alt:"Voice chapter 8 - Assist in the home today"}),`
`,(0,r.jsxs)(s.p,{children:["相信您可能已经读到，我们今天正式发布了 ",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"}),"。这是 Home Assistant 自研语音助手 ",(0,r.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 过去数年开源软件进展的集大成之作。一大批专注的开发者一直在共同努力添加并打磨它的众多功能，如果您已经有一段时间没有试用过 Assist，那么不妨借这次发布的机会重新上手，看看我们取得的进展。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"})," 的发布正是为了在这些工作基础上继续前行，延续我们已有的势头，并加速实现我们的目标——不仅要匹敌现有语音助手的能力，更要超越它们。我们进行了一小批 Voice Preview Edition 的早期生产（预览版的预览 😉），并尽可能把它们交到我们众多语言负责人和语音开发者手中——他们的努力已经初见成效，仅在过去一个月里语言支持就在不断改进！"]}),`
`,(0,r.jsx)(s.p,{children:"我想在这篇语音篇章中重点介绍您今天可以用 Assist 做的所有事情。我还想谈谈我们的开发现状、存在的局限，以及您的支持最能发挥作用的领域。"}),`
`,(0,r.jsxs)(s.h3,{id:"目录",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#目录",children:"#"}),"目录"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"#assist-in-the-home-today",children:"Assist 在家庭中的现状"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#origins-of-assist",children:"Assist 的起源"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#commands",children:"命令"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#timers",children:"计时器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#exposing-devices-and-aliases",children:"公开设备与别名"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#room-context",children:"房间上下文"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#wake-words",children:"唤醒词"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"#speech-processing",children:"语音处理"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#language-support",children:"语言支持"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#text-to-speech",children:"文本转语音"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#speech-to-text",children:"语音转文本"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#ai-and-assist",children:"AI 与 Assist"})}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#conclusion",children:"结语"})}),`
`]}),`
`,`
`,(0,r.jsxs)(s.h2,{id:"assist-在家庭中的现状",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-在家庭中的现状",children:"#"}),"Assist 在家庭中的现状"]}),`
`,(0,r.jsxs)(s.h3,{id:"assist-的起源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#assist-的起源",children:"#"}),"Assist 的起源"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/assist.png",style:{border:"0",boxShadow:"none"},alt:"Early Assist being used in chat"}),"通过聊天使用的早期版本 Assist——如今已今非昔比"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 的语音控制可以追溯到比大多数人想象的更早的时候，我们今天使用的一些基础工作早在 ",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2017-07-29-release-50/index.html",children:"2017 年就已添加"}),"。重大转折点出现在我们重新聚焦努力方向、宣布 2023 年为",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2022-12-20-year-of-voice/index.html",children:"语音之年"}),"之时。这是一项旨在聚焦开发、寻找社区能产生最大影响领域的行动。在语音之年期间，",(0,r.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 被添加到语音功能中，意图得到改进，语言不断增加，唤醒词被创建出来，我们还建立了出色的本地和云端语音运行方案。语音之年之后不久，更多功能被添加进来，包括集成的 AI、计时器，以及更好的唤醒词。语音之年让一切开始滚动起来，而 Voice Preview Edition 将延续这一势头。"]}),`
`,(0,r.jsxs)(s.h3,{id:"命令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令",children:"#"}),"命令"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"}),' 是让 Home Assistant 将命令（"打开灯"）转换为动作(',(0,r.jsx)(s.code,{children:"light.turn_on"}),")的底层技术。命令，或者我们称之为",(0,r.jsx)(s.em,{children:"意图"}),"，让您几乎可以控制智能家居的方方面面，包括开、关、播放、暂停、下一个、打开、关闭等等。我们还有一些意图可以为您提供有用的信息，比如时间、天气、温度等。最后，还有许多其他实用的杂项功能，比如将物品添加到购物清单和设置计时器。如果您感兴趣，",(0,r.jsx)(s.a,{href:"https://developers.home-assistant.io/docs/intent_builtin/",rel:"noopener noreferrer",target:"_blank",children:"这里有完整列表"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"计时器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器",children:"#"}),"计时器"]}),`
`,(0,r.jsxs)(s.div,{style:{textAlign:"center"},children:[`
  `,(0,r.jsx)(s.video,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/timer.webm",autoPlay:!0,muted:!0,loop:!0,playsInline:!0,children:`
    Your browser does not support the video tag.
  `}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["当我们",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io/t/poll-what-do-you-use-your-voice-assistant-for-what-do-you-expect-it-to-do-multiple-selections/693669",rel:"noopener noreferrer",target:"_blank",children:"询问社区"}),"时，计时器是最受期待的功能之一。您不仅可以设置计时器、暂停、增加、减少或取消它，还可以设置命令",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2024-06-26-voice-chapter-7/index.html#timers-control-devices",children:"在指定时间后触发"}),'，例如"15 分钟后关掉电视"。您也可以不喊唤醒词，直接说"停止"来让计时器闹铃静音。在 Voice Preview Edition 上，当您设置计时器时，LED 灯环会在最后几秒进行倒计时，并在结束时闪烁。']}),`
`,(0,r.jsxs)(s.h3,{id:"公开设备与别名",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#公开设备与别名",children:"#"}),"公开设备与别名"]}),`
`,(0,r.jsx)(s.p,{children:"这一点让我们与其他语音助手截然不同：我们允许您选择向语音助手公开哪些设备，从而有效地隐藏其他设备。例如，您可以选择不公开门锁，而只公开知道门是否关闭的传感器。这让您完全掌控语音在您家中能做什么。我们还引入了别名功能，让您可以为设备设置多个名称，从而能更自然地与 Assist 对话。"}),`
`,(0,r.jsxs)(s.h3,{id:"房间上下文",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#房间上下文",children:"#"}),"房间上下文"]}),`
`,(0,r.jsx)(s.p,{children:'如果您告诉 Assist 硬件它所在的房间，并确保其他设备按房间组织好，您就可以直接说"关灯"，无需指定任何内容，它就会关闭您所在房间的灯。此功能同样适用于媒体播放器（播放/暂停/下一个）和计时器。'}),`
`,(0,r.jsxs)(s.h3,{id:"唤醒词",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#唤醒词",children:"#"}),"唤醒词"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/wake-word.webp",style:{maxWidth:"100%",height:"auto",display:"inline-block"},alt:"Timer animation video"}),(0,r.jsx)(s.br,{}),"我们的社区正在通过 ",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2024-10-24-wake-word-collective/",target:"_blank",children:"我们的工具"})," 捐献少量时间来改进唤醒词。",(0,r.jsx)(s.br,{}),`
`]}),(0,r.jsxs)(s.p,{children:["唤醒词是启动语音助手开始监听并处理命令的独特短语。唤醒词最初必须通过 openWakeWord 等附加组件在 Home Assistant 上处理，这意味着 Assist 硬件需要持续向 Home Assistant 传输音频。语音之年之后不久，",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2024-02-21-voice-chapter-6/index.html#microwakeword",children:"microWakeWord"})," 发布了，它将唤醒词处理移到了设备端，从而实现更快的响应。得益于我们的社区使用我们",(0,r.jsx)(s.a,{href:"/home-assistant/blog/2024-10-24-wake-word-collective/index.html",children:"快速简便的工具"}),'捐献自己的语音样本，它正在快速改进。唤醒词列表在不断增长，设备端选项包括"Okay Nabu"（默认且最可靠）、"Hey Jarvis"和"Hey Mycroft"。这两个唤醒词引擎都由 Home Assistant 社区构建并且开源，为世界提供了两个出色的免费开放唤醒词引擎！']}),`
`,(0,r.jsxs)(s.h2,{id:"语音处理",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音处理",children:"#"}),"语音处理"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/voice-pipeline.png",alt:"Timer animation video"}),`光彩夺目的 Assist 流水线
`]}),(0,r.jsxs)(s.p,{children:["Assist 无法直接理解口语，需要某种东西将音频转换为文本——这一切合起来就称为 Assist 流水线。这种语音处理非常消耗 CPU 资源，因此无法在语音助手硬件上完成，有时您的 Home Assistant 系统甚至也无法胜任。我们迈出的重要一步是在 ",(0,r.jsx)(s.a,{href:"/home-assistant/cloud/index.html",children:"Home Assistant Link"}),"（前身为 Home Assistant Cloud）中添加了语音转文本和文本转语音功能，让低配置的 Home Assistant 硬件可以将语音处理卸载到云端。Home Assistant Link 不会存储这些数据，也不会用它们进行训练——没有比我们更注重隐私的云了。它也是处理语音最准确、最节能的方式。我们在本地语音处理上投入了大量精力，构建了相关附加组件以及它们与 Home Assistant 通信所使用的新协议，但它们非常依赖社区的语言支持。"]}),`
`,(0,r.jsxs)(s.h3,{id:"语言支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语言支持",children:"#"}),"语言支持"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/language-support.png",style:{border:"0",boxShadow:"none"},alt:"Our language checker"}),"使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/voice-pe/#language-support",target:"_blank",children:"我们的检测工具"})," 查看您的语言是否受支持。"]}),`
`,(0,r.jsxs)(s.p,{children:["Assist 的目标是支持比其他语音助手更多的语言，这对我们的社区来说是一项巨大的工程——我们需要更多帮助。语言支持的第一步是把命令（意图）做对，我们目前已有",(0,r.jsx)(s.a,{href:"https://ohf-voice.github.io/intents/",rel:"noopener noreferrer",target:"_blank",children:"超过 25 种主要语言"}),"可以立即使用。得益于我们的",(0,r.jsx)(s.a,{href:"https://ohf-voice.github.io/wake-word-collective/",rel:"noopener noreferrer",target:"_blank",children:"唤醒词集体工具"}),"，我们的唤醒词在理解不同口音方面也在不断进步。"]}),`
`,(0,r.jsxs)(s.h3,{id:"文本转语音",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转语音",children:"#"}),"文本转语音"]}),`
`,(0,r.jsxs)(s.p,{children:["我们构建了自己的文本转语音系统 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/piper/index.html",children:"Piper"}),"，它现在支持超过 30 种语言。这是一个快速的、本地神经网络驱动的文本转语音系统，音质出色，并且可以在低配置硬件上运行（它针对 Pi4 进行了优化！）。它是用我们社区成员的声音构建的，如果您没有看到您的母语，",(0,r.jsx)(s.a,{href:"https://github.com/rhasspy/piper/blob/master/TRAINING.md",rel:"noopener noreferrer",target:"_blank",children:"请添加您的声音"}),"！"]}),`
`,(0,r.jsxs)(s.h3,{id:"语音转文本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音转文本",children:"#"}),"语音转文本"]}),`
`,(0,r.jsxs)(s.p,{children:["有一个领域比其他任何领域都更拖累我们的语言支持，那就是本地语音转文本。构建完整的语音转文本模型需要大量计算资源和数 TB 的样本，这目前超出了我们的能力范围。我们使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/whisper/index.html",children:"Whisper"})," 进行本地语音转文本处理，这是 OpenAI 的一个开源项目，我们很感激它的存在。对于某些语言，它运行良好，不需要太多系统资源；但对于其他语言，您需要相当强大的系统才能获得可接受的结果。在我们看来，只有大约 15 种语言可以在合理的硬件（Intel N100 或更好）上本地运行——这就是为什么在您开始畅想完美的全本地设置之前，我们建议先查看",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/#language-support",rel:"noopener noreferrer",target:"_blank",children:"语言支持"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["我们一直在为低配置硬件寻找新的解决方案，目前正在构建另一个使用复杂度低得多的句子识别工具。它甚至可以在 Raspberry Pi 4 上运行，但只能识别预定义的句子，所以如果您偏离了脚本，可能需要调用 AI 来帮助 Assist 理解您的需求。我们的语言负责人正在努力整理所需的翻译，但如果您想了解更多，请访问 ",(0,r.jsx)(s.a,{href:"https://github.com/rhasspy/rhasspy-speech",rel:"noopener noreferrer",target:"_blank",children:"Rhasspy Speech"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"总体而言，即使您的语言受支持，使用 Home Assistant Link 几乎总能获得更好的效果。请使用免费试用来看看哪种方式最适合您。另外，两者也可以同时使用，我们知道有人设置了一个自动化，在断网时将 Assist 流水线切换到全本地设置。"}),`
`,(0,r.jsxs)(s.h3,{id:"ai-与-assist",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ai-与-assist",children:"#"}),"AI 与 Assist"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[(0,r.jsx)(i,{videoid:"vThoxRIxHyI",videotitle:"Assist working with AI"}),"我们的默认本地对话代理与 AI 相结合，兼顾自然语言和速度"]}),`
`,(0,r.jsxs)(s.p,{children:["我们完胜竞争对手的另一个方面是将 AI 集成到语音助手中。您可以从一些最大的云端 AI 提供商中选择，如 ChatGPT、Google Gemini 和 Claude（需要付费账户）。如果您拥有配备足够显存的现代图形处理器，也可以通过 ",(0,r.jsx)(s.a,{href:"https://ollama.com/",rel:"noopener noreferrer",target:"_blank",children:"Ollama"})," 在本地运行，从而打造最强大的离线语音设置。"]}),`
`,(0,r.jsx)(s.p,{children:'我们的意图（Assist 内置的句子）在理解大多数命令方面越来越好，但 AI 以自然语言处理命令，这意味着即使设备的名称稍有偏差，它仍然可以弄清楚您的意思。它还提供了在内置意图之外提问的能力。例如，如果您告诉它"这里有点冷"，它可能会调高恒温器的温度，但也可能放弃任何家居控制，只是告诉您穿件外套——结果尚不稳定。更有用的是它综合多个传感器并提供上下文的能力。例如，您可以向它索要空气质量报告，它可以查看 CO2 水平，并告诉您打开一扇它观察到是关着的窗户。所有这些都是实验性的，让 AI 控制您的家并不适合每个人，但重要的是您拥有选择权。'}),`
`,(0,r.jsxs)(s.h2,{id:"结语",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#结语",children:"#"}),"结语"]}),`
`,(0,r.jsx)(s.p,{children:"过去几个月里，Assist 迎来了如此多的新创新和改进，这证明了拥有优秀硬件来承载我们软件的力量。Voice Preview Edition 是当今最好的开源语音硬件，即使目前只有几百人拥有它，它也已经带来了显著的变化。无论是编写代码、改进语言支持、制作蓝图，还是仅仅报告错误。当它进入数千人手中时，我们将积累的势头将改变游戏规则——这就是为什么我们宣布开放语音助手的时代已经到来。"}),`
`,(0,r.jsxs)(s.p,{children:['在评论区，总有一些人说"但我不使用语音，（这个或那个）的改进呢"。好消息是，改进 Assist 和 Home Assistant 的其他功能已经在同步进行（请查看',(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2024-11-15-roadmap-2024h2/",rel:"noopener noreferrer",target:"_blank",children:"我们的路线图"}),"以了解我们优先事项的全貌）。归根结底，我们的开发工作只有一小部分用于语音，而我们的预算大概只相当于 Amazon 语音团队花在披萨派对上的钱 😆。一个很好的附带效果是，我们在语音方面解决的问题也让 Home Assistant 的其他部分受益，例如，我们的 AI 集成就是由语音驱动的。"]}),`
`,(0,r.jsx)(s.p,{children:"我们真心认为语音是完善智能家居生态系统不可或缺的一部分。它对于提升所有家庭成员控制家居的无障碍性尤为重要。这个领域需要真正的选择，最重要的是那些让您拥有完全控制权并在隐私方面拥有真正选择权的产品。"}),`
`,(0,r.jsxs)(s.h3,{id:"home-assistant-voice-preview-现已在各大零售商处发售",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-voice-preview-现已在各大零售商处发售",children:"#"}),"Home Assistant Voice Preview 现已在各大零售商处发售，"]}),`
`,(0,r.jsxs)(s.div,{style:{textAlign:"center",marginBottom:"20px"},children:[`
  `,(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/vpe-packaging.png",alt:"Voice Preview Edition with packaging"}),`
`]}),`
`,(0,r.jsxs)(s.div,{style:{textAlign:"center",marginBottom:"20px"},children:[`
  `,(0,r.jsxs)(s.a,{href:"/home-assistant/voice-pe/",children:[`
    `,(0,r.jsx)(s.img,{src:"/home-assistant/images/blog/2024-12-voice-chapter-8/buy-now.png",style:{border:"0",boxShadow:"none"},alt:"buy now"}),`
  `]}),`
`]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2024-12-19-voice-chapter-8-assist-in-the-home.md"]={toc:[{id:"目录",text:"目录",depth:3},{id:"assist-在家庭中的现状",text:"Assist 在家庭中的现状",depth:2},{id:"assist-的起源",text:"Assist 的起源",depth:3},{id:"命令",text:"命令",depth:3},{id:"计时器",text:"计时器",depth:3},{id:"公开设备与别名",text:"公开设备与别名",depth:3},{id:"房间上下文",text:"房间上下文",depth:3},{id:"唤醒词",text:"唤醒词",depth:3},{id:"语音处理",text:"语音处理",depth:2},{id:"语言支持",text:"语言支持",depth:3},{id:"文本转语音",text:"文本转语音",depth:3},{id:"语音转文本",text:"语音转文本",depth:3},{id:"ai-与-assist",text:"AI 与 Assist",depth:3},{id:"结语",text:"结语",depth:2},{id:"home-assistant-voice-preview-现已在各大零售商处发售",text:"Home Assistant Voice Preview 现已在各大零售商处发售，",depth:3}],title:"Voice 第 8 章——今日家中的 Assist",headingTitle:"Voice 第 8 章——今日家中的 Assist",frontmatter:{title:"Voice 第 8 章——今日家中的 Assist",description:"了解如今使用 Assist 能做的所有事情，以及我们的开发现状、存在的局限，以及你可以提供帮助的地方。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"了解如今使用 Assist 能做的所有事情，以及我们的开发现状、存在的局限，以及你可以提供帮助的地方。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},i.d(s,{},{default:n})}}]);