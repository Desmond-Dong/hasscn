"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bcl"],{PAg(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components},r=s["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"设置完全本地的语音助手",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置完全本地的语音助手",children:"#"}),"设置完全本地的语音助手"]}),`
`,(0,i.jsx)(s.p,{children:"Assist 可以完全在您自己的硬件上运行。您的语音指令永远不会离开您的家：麦克风听到您说话，本地语音转文本引擎将您的语音转换为文本，Home Assistant 判断您想要什么，然后本地文本转语音引擎将答案说出来。本指南将引导您完成这些设置。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您不想自己运行所有这些组件，最简单的方法是使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 中自带的语音转文本和文本转语音语音。这两种方案都运行良好，您以后可以在它们之间切换。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"要让 Assist 能够与您的 Home Assistant 设置对话，您的设置需要能够聆听、理解并作出回应。"}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant 中，Assist 流水线由多个组件组成，它们共同构成一个语音助手。对于每个组件，您可以从不同的选项中进行选择。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"要聆听和回应，需要您的手机安装 Home Assistant 应用，或者一个语音激活设备。"}),`
`,(0,i.jsx)(s.li,{children:"要理解，需要集成语音转文本和文本转语音软件。"}),`
`,(0,i.jsx)(s.li,{children:"要运行所有这些，需要运行 Home Assistant Operating System。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"语音转文本和文本转语音的一些选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音转文本和文本转语音的一些选项",children:"#"}),"语音转文本和文本转语音的一些选项"]}),`
`,(0,i.jsx)(s.p,{children:"有一些可以完全本地运行的语音转文本和文本转语音选项。不会向外部服务器发送任何数据进行处理。"}),`
`,(0,i.jsxs)(s.h3,{id:"语音转文本引擎",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音转文本引擎",children:"#"}),"语音转文本引擎"]}),`
`,(0,i.jsxs)(s.p,{children:["目前有两种在本地运行语音转文本的选项：",(0,i.jsx)(s.strong,{children:"Speech-to-Phrase"})," 和 ",(0,i.jsx)(s.strong,{children:"Whisper"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"speech-to-phrase",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#speech-to-phrase",children:"#"}),"Speech-to-Phrase"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://github.com/OHF-voice/speech-to-phrase",rel:"noopener noreferrer",target:"_blank",children:"Speech-to-Phrase"})," 是一个封闭式语音模型。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"它只转录它所知道的内容。"}),`
`,(0,i.jsx)(s.li,{children:"即使在 Home Assistant Green 或 Raspberry Pi 4 上，转录速度也极快（不到一秒）。"}),`
`,(0,i.jsxs)(s.li,{children:[`仅支持 Assist 语音指令的一个子集。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["更开放的项目（如购物清单、为计时器命名和广播）",(0,i.jsx)(s.em,{children:"无法"}),"开箱即用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["Speech-to-Phrase 支持",(0,i.jsx)(s.a,{href:"https://github.com/OHF-voice/speech-to-phrase?tab=readme-ov-file#supported-languages",rel:"noopener noreferrer",target:"_blank",children:"多种语言"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"这些特性使它成为家庭控制的绝佳选择！"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"whisper",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#whisper",children:"#"}),"Whisper"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://github.com/openai/whisper",rel:"noopener noreferrer",target:"_blank",children:"Whisper"})," 是一个开放式语音模型。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"它会尝试转录所有内容。"}),`
`,(0,i.jsxs)(s.li,{children:[`代价是处理速度较慢：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在 Raspberry Pi 4 上，处理传入的语音指令大约需要 8 秒。"}),`
`,(0,i.jsx)(s.li,{children:"在 Intel NUC 上，不到一秒即可完成。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["支持",(0,i.jsx)(s.a,{href:"https://github.com/openai/whisper#available-models-and-languages",rel:"noopener noreferrer",target:"_blank",children:"多种语言"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`Whisper 仅在以下情况下才是绝佳选择：
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"您家中拥有强大的硬件。"}),`
`,(0,i.jsx)(s.li,{children:"您计划将语音设置扩展到简单的家庭控制之外。例如，将您的助手与基于 LLM 的代理配对。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"文本转语音引擎",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转语音引擎",children:"#"}),"文本转语音引擎"]}),`
`,(0,i.jsxs)(s.p,{children:["对于文本转语音，我们开发了 ",(0,i.jsx)(s.a,{href:"https://github.com/OHF-Voice/piper1-gpl",rel:"noopener noreferrer",target:"_blank",children:"Piper"}),"。Piper 是一个快速的本地神经文本转语音系统，音质出色，并针对 Raspberry Pi 4 进行了优化。它支持",(0,i.jsx)(s.a,{href:"https://rhasspy.github.io/piper-samples/",rel:"noopener noreferrer",target:"_blank",children:"多种语言"}),"。在 Raspberry Pi 上使用中等质量模型时，它可以在一秒内生成 1.6 秒的语音。"]}),`
`,(0,i.jsx)(s.p,{children:"请务必检查所选选项在您的语言中的表现，因为质量可能差异很大。"}),`
`,(0,i.jsxs)(s.h2,{id:"安装本地-assist-流水线",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装本地-assist-流水线",children:"#"}),"安装本地 Assist 流水线"]}),`
`,(0,i.jsx)(s.p,{children:"要以最快的方式启动您的本地 Assist 流水线，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"安装用于将文本转换为语音以及反向转换的应用。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["安装您选择的语音转文本应用，可以是 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Speech-to-Phrase in your Home Assistant instance."})})," 或 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Whisper in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["安装用于文本转语音的 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Piper in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"启动这些应用。"}),`
`,(0,i.jsxs)(s.li,{children:["应用启动后，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),` 下的集成页面。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["您现在应该会看到 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/wyoming/index.html",children:"Wyoming 集成"}),`已发现这两个服务。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/assist/piper-whisper-install-new-02.png",alt:"Whisper 和 Piper 集成"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["对于每个集成，选择 ",(0,i.jsx)(s.strong,{children:"添加"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["现在，您已经集成了所选的本地语音转文本引擎（",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Speech-to-Phrase in your Home Assistant instance."})})," 或 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Whisper in your Home Assistant instance."})}),"）以及文本转语音引擎（",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Piper in your Home Assistant instance."})}),"）。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"设置您的助手。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open 设置 > 语音助手 in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"添加助手"}),`。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/assist/piper-whisper-install-05.png",alt:"为您的语音助手输入名称"})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"故障排除：如果您在这里没有看到任何助手，说明您没有使用默认配置。在这种情况下，您需要在 configuration.yaml 文件中添加以下内容："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"assist_pipeline"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"输入名称。您可以选择任何对您有意义的名称。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"选择您想要使用的语言。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.strong,{children:"对话代理"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"Home Assistant"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.strong,{children:"语音转文本"})," 下，选择您在上一步中选择的语音转文本引擎（",(0,i.jsx)(s.strong,{children:"Whisper"})," 或 ",(0,i.jsx)(s.strong,{children:"Speech-to-Phrase"}),"）。选择语言。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.strong,{children:"文本转语音"})," 下，选择 ",(0,i.jsx)(s.strong,{children:"Piper"}),"。选择语言。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"根据您的语言，您可能可以选择不同的语言变体。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"就这样。您已确保您的语音指令可以在您的设备上本地处理。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果您还没有这样做，请",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_expose_devices/index.html#exposing-entities-to-a-voice-assistant",children:"将您的实体暴露给 Assist"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"否则，您将无法通过语音控制它们。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"为您的设置微调-whisper-和-piper",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为您的设置微调-whisper-和-piper",children:"#"}),"为您的设置微调 Whisper 和 Piper"]}),`
`,(0,i.jsx)(s.p,{children:`您想调整配置以获得更好的性能或准确性吗？
请观看下方视频中的一些选项说明。由 Rhasspy、Piper 和 Wyoming 的创建者 Mike Hansen 讲解。`}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(r,{videoid:"Tk-pnm7FY7c",videostartat:"1589",videotitle:"Configure your local Assist pipeline for your setup"})}),`
`,(0,i.jsxs)(s.p,{children:["这些选项也在应用本身中有文档说明。前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Whisper in your Home Assistant instance."})})," 或 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Piper in your Home Assistant instance."})})," 应用并打开 ",(0,i.jsx)(s.strong,{children:"文档"})," 页面。"]}),`
`,(0,i.jsxs)(s.p,{children:["另外，请务必查看",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/using_tts_in_automation/index.html",children:"在自动化中使用 Piper"})," 的具体教程。"]}),`
`,(0,i.jsxs)(s.h2,{id:"了解更多关于-speech-to-phrase-的信息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多关于-speech-to-phrase-的信息",children:"#"}),"了解更多关于 Speech-to-Phrase 的信息"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以查看 ",(0,i.jsx)(s.a,{href:"/home-assistant/blog/2025-02-13-voice-chapter-9-speech-to-phrase/index.html",children:"Voice Chapter 9"}),"，了解我们为什么推出 Speech-to-Phrase，以及为什么它是家庭控制的绝佳选择。"]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(r,{videoid:"k6VvzDSI8RU",videotitle:"Voice Chapter 9"})}),`
`,(0,i.jsxs)(s.h2,{id:"后续步骤",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要获得最佳的语音交互体验，请查看",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/best_practices/index.html",children:"最佳实践"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`配置好 Assist 后，您就可以开始使用了。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["通过已连接的设备与 Assist 对话，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android"}),"、",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/apple/index.html",children:"iOS"})," 或 ",(0,i.jsx)(s.a,{href:"https://support.nabucasa.com/hc/en-us/categories/24451727188125-Home-Assistant-Voice-Preview-Edition",rel:"noopener noreferrer",target:"_blank",children:"Voice Preview edition"}),")。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fvoice_remote_local_assistant.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"语音转文本和文本转语音的一些选项",text:"语音转文本和文本转语音的一些选项",depth:2},{id:"语音转文本引擎",text:"语音转文本引擎",depth:3},{id:"speech-to-phrase",text:"Speech-to-Phrase",depth:4},{id:"whisper",text:"Whisper",depth:4},{id:"文本转语音引擎",text:"文本转语音引擎",depth:3},{id:"安装本地-assist-流水线",text:"安装本地 Assist 流水线",depth:2},{id:"为您的设置微调-whisper-和-piper",text:"为您的设置微调 Whisper 和 Piper",depth:2},{id:"了解更多关于-speech-to-phrase-的信息",text:"了解更多关于 Speech-to-Phrase 的信息",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"设置完全本地的语音助手",headingTitle:"设置完全本地的语音助手",frontmatter:{title:"设置完全本地的语音助手",description:"在您自己的硬件上完全运行 Assist：本地进行语音识别、意图处理和文本转语音，不涉及任何云端。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/voice_control/best_practices/"},{title:"Assist 的最佳实践"},{docs:"/voice_control/expanding_assist/"},{title:"扩展 Assist"},{docs:"/voice_control/voice_remote_expose_devices/"},{title:"将实体暴露给语音助手"},{url:"https://support.nabucasa.com/hc/categories/24451727188125"},{title:"Voice Preview Edition - 文档"}],search:!1},description:"在您自己的硬件上完全运行 Assist：本地进行语音识别、意图处理和文本转语音，不涉及任何云端。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);