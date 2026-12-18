"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["21n"],{Czj(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"启用唤醒词",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用唤醒词",children:"#"}),"启用唤醒词"]}),`
`,(0,i.jsxs)(s.p,{children:["本教程介绍如何在 Home Assistant 中",(0,i.jsx)(s.em,{children:"启用"}),"唤醒词，并不介绍如何",(0,i.jsx)(s.em,{children:"使用"}),"它。"]}),`
`,(0,i.jsxs)(s.p,{children:["要在 openWakeWord 中",(0,i.jsx)(s.em,{children:"使用"}),"唤醒词，您需要一个带有麦克风的语音卫星设备（voice satellite）。该卫星设备会采集音频并将其流式传输到 Home Assistant，由 openWakeWord 检测所配置的唤醒词。"]}),`
`,(0,i.jsxs)(s.p,{children:["一个低成本的选择是 ",(0,i.jsx)(s.a,{href:"https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit",rel:"noopener noreferrer",target:"_blank",children:"M5Stack ATOM Echo Development Kit"}),"。要完成设置，请按照",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"$13 语音助手 for Home Assistant"}),"操作。如果您想使用连接到 Linux 计算机的麦克风，实验性的 ",(0,i.jsx)(s.a,{href:"https://github.com/OHF-Voice/linux-voice-assistant",rel:"noopener noreferrer",target:"_blank",children:"Linux-Voice-Assistant"})," 可以将其变成语音卫星设备。在 Home Assistant Operating System 主机上，实验性的 ",(0,i.jsx)(s.a,{href:"https://github.com/OHF-Voice/apps/tree/main/assist_satellite",rel:"noopener noreferrer",target:"_blank",children:"Assist Satellite app"})," 提供相同的功能。更多信息请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/index.html#expand-and-experiment",children:"语音卫星设备选项"}),"。请注意，Home Assistant Voice Preview Edition 目前不支持自定义唤醒词。"]}),`
`,(0,i.jsxs)(s.h2,{id:"启用唤醒词-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用唤醒词-1",children:"#"}),"启用唤醒词"]}),`
`,(0,i.jsx)(s.p,{children:"启用唤醒词包括 2 个步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["安装 ",(0,i.jsx)(s.strong,{children:"openWakeWord"})," 应用（app，以前称为加载项（add-on））。"]}),`
`,(0,i.jsx)(s.li,{children:"为特定的语音助手启用唤醒词。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 2023.10 或更高版本，且使用 Home Assistant Operating System 安装"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"Home Assistant Link"})," 或手动配置的",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"本地 Assist 管道"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"安装-openwakeword-应用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-openwakeword-应用",children:"#"}),"安装 openWakeWord 应用"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > openWakeWord in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"Install"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Start"})," 该应用。"]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Discovered"})," 下，您现在应该能看到 ",(0,i.jsx)(s.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(s.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Configure"})," 和 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["结果：您已成功安装 ",(0,i.jsx)(s.strong,{children:"openWakeWord"})," 应用和 ",(0,i.jsx)(s.strong,{children:"Wyoming"})," 集成。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"为您的语音助手启用唤醒词",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为您的语音助手启用唤醒词",children:"#"}),"为您的语音助手启用唤醒词"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})})]}),`
`,(0,i.jsxs)(s.li,{children:[`选择助手：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"要为现有助手启用唤醒词，请选择该助手并继续执行步骤 6。"}),`
`,(0,i.jsxs)(s.li,{children:["要创建新助手：选择 ",(0,i.jsx)(s.strong,{children:"Add assistant"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"为您的助手命名，例如您将要使用的唤醒词。"}),`
`,(0,i.jsxs)(s.li,{children:[`选择您用来与 Home Assistant 对话的语言。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果 ",(0,i.jsx)(s.strong,{children:"Text-to-speech"})," 和 ",(0,i.jsx)(s.strong,{children:"Speech-to-text"})," 部分没有提供语言选择器，则表示您尚未设置 Assist 管道。"]}),`
`,(0,i.jsxs)(s.li,{children:["请设置 ",(0,i.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或手动配置的 ",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"Assist 管道"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Text-to-speech"})," 下，选择您希望 Home Assistant 与您对话时使用的语言和语音。"]}),`
`,(0,i.jsxs)(s.li,{children:["要定义唤醒词引擎，请在对话框右上角选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Add streaming wake word"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果您没有看到三个点 [mdi:dots-vertical] 菜单，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，确保已添加 ",(0,i.jsx)(s.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(s.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(s.li,{children:["结果：在页面底部，您现在会看到一个新部分 ",(0,i.jsx)(s.strong,{children:"Streaming wake word engine"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果您没有看到三个点 [mdi:dots-vertical] 菜单，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，确保已添加 ",(0,i.jsx)(s.strong,{children:"Wyoming"})," 集成的 ",(0,i.jsx)(s.strong,{children:"openWakeWord"})," 组件。"]}),`
`,(0,i.jsxs)(s.li,{children:["结果：在页面底部，您现在会看到一个新部分 ",(0,i.jsx)(s.strong,{children:"Streaming wake word engine"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"openwakeword"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"ok nabu"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您创建了新助手，请选择 ",(0,i.jsx)(s.strong,{children:"Create"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您编辑了现有助手，请选择 ",(0,i.jsx)(s.strong,{children:"Update"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"结果：您现在拥有一个会监听唤醒词的语音助手。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["首次运行时，建议使用 ",(0,i.jsx)(s.strong,{children:"ok nabu"}),`，以测试设置是否正常。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["完成所有设置后，您可以",(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/create_wake_word/index.html",children:"创建自己的唤醒词"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"相关主题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关主题",children:"#"}),"相关主题"]}),`
`,(0,i.jsxs)(s.h3,{id:"关于唤醒词和助手",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于唤醒词和助手",children:"#"}),"关于唤醒词和助手"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/create_wake_word/index.html",children:"创建您自己的唤醒词"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/about_wake_word/index.html",children:"关于唤醒词"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_cloud_assistant/index.html",children:"使用 Home Assistant Link 创建助手"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant.html",children:"创建本地助手"})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"使用唤醒词的额外硬件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用唤醒词的额外硬件",children:"#"}),"使用唤醒词的额外硬件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://shop.m5stack.com/products/atom-echo-smart-speaker-dev-kit",rel:"noopener noreferrer",target:"_blank",children:"M5Stack ATOM Echo Development Kit"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"教程：$13 语音助手 for Home Assistant"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.aliexpress.us/item/1005005920207976.html",rel:"noopener noreferrer",target:"_blank",children:"ESP32-S3-BOX-3"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"教程：ESP32-S3-BOX-3 语音助手"})}),`
`]}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Finstall_wake_word_add_on.md"]={toc:[{id:"启用唤醒词-1",text:"启用唤醒词",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"安装-openwakeword-应用",text:"安装 openWakeWord 应用",depth:3},{id:"为您的语音助手启用唤醒词",text:"为您的语音助手启用唤醒词",depth:3},{id:"相关主题",text:"相关主题",depth:2},{id:"关于唤醒词和助手",text:"关于唤醒词和助手",depth:3},{id:"使用唤醒词的额外硬件",text:"使用唤醒词的额外硬件",depth:3}],title:"启用唤醒词",headingTitle:"启用唤醒词",frontmatter:{title:"启用唤醒词",description:"本教程介绍如何在 Home Assistant 中*启用*唤醒词，并不介绍如何*使用*它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"本教程介绍如何在 Home Assistant 中*启用*唤醒词，并不介绍如何*使用*它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);