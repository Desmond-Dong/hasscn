"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q6"],{DKo(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"添加自定义句子以触发自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加自定义句子以触发自动化",children:"#"}),"添加自定义句子以触发自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以通过扩展现有",(0,n.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/built-in-intents/",rel:"noopener noreferrer",target:"_blank",children:"意图（intent）"}),"或创建新意图，向意图识别器添加自己的句子。您还可以为现有意图",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences_yaml.html#customizing-responses",children:"自定义响应"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.p,{children:["您需要一个可正常工作的 Assist 配置。如果您还没有完成配置，请查看 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist 起步页面"}),"，为您的设置做好准备。"]}),`
`,(0,n.jsxs)(e.h3,{id:"添加自定义句子以触发自动化-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加自定义句子以触发自动化-1",children:"#"}),"添加自定义句子以触发自动化"]}),`
`,(0,n.jsx)(e.p,{children:"这是开始使用自定义句子触发自动化的最简单方法。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & Scenes in your Home Assistant instance."})})})," 下，点击右下角的 ",(0,n.jsx)(e.strong,{children:"创建自动化"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.strong,{children:"触发器"})," 下拉菜单中，选择 ",(0,n.jsx)(e.strong,{children:"句子"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"输入一个或多个您希望触发自动化的句子。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"不要使用标点符号。"}),`
`,(0,n.jsxs)(e.li,{children:[`您可以添加多个句子，它们都将触发该自动化。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/sentence_trigger_01.png",alt:"添加自定义句子"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要添加自定义响应，请选择 ",(0,n.jsx)(e.strong,{children:"添加动作"}),"。一直向下滚动，选择 ",(0,n.jsx)(e.strong,{children:"其他动作"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["然后，选择 ",(0,n.jsx)(e.strong,{children:"设置对话响应"}),`。
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assist_set-conversation-response.png",alt:"设置对话响应"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在文本框中，输入您希望从 Assist 听到的响应，然后选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/assist/assist_set-conversation-response_02.png",alt:"输入响应文本"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["您还可以使用",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/conversation/index.html#sentence-wildcards",children:"通配符"}),"。例如，触发器："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"play {album} by {artist}"})})})})}),`
`,(0,n.jsx)(e.p,{children:"可以有如下响应："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Playing {{ trigger.slots.album }} by {{ trigger.slots.artist }}"})})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["更多详情，请参考 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/set_conversation_response/index.html",children:(0,n.jsx)(e.strong,{children:"设置对话响应"})})," 动作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要测试该自动化，请前往 ",(0,n.jsx)(e.strong,{children:"概览"}),"，并在右上角打开 Assist。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"输入其中一个句子。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果没有成功，请查看",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/troubleshooting/index.html",children:"故障排除"}),"部分。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"原因之一可能是您所针对的设备尚未暴露给 Assist。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"拿起您的语音控制设备，说出自定义句子。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您的自动化现在应该已被触发。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"在-configurationyaml-中设置自定义句子",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-configurationyaml-中设置自定义句子",children:"#"}),"在 configuration.yaml 中设置自定义句子"]}),`
`,(0,n.jsxs)(e.p,{children:["要在配置文件中设置自定义句子，请按照",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/custom_sentences_yaml/index.html",children:"此教程"}),"操作。"]}),`
`,(0,n.jsxs)(e.h2,{id:"相关设备和安装教程",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关设备和安装教程",children:"#"}),"相关设备和安装教程"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/thirteen-usd-voice-remote/index.html",children:"13 美元的 Home Assistant 语音助手"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/s3_box_voice_assistant/index.html",children:"S3-BOX-3 语音助手"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/apple/index.html",children:"适用于 Apple 的 Assist"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/android/index.html",children:"适用于 Android 的 Assist"})}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fcustom_sentences.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"添加自定义句子以触发自动化-1",text:"添加自定义句子以触发自动化",depth:3},{id:"在-configurationyaml-中设置自定义句子",text:"在 configuration.yaml 中设置自定义句子",depth:3},{id:"相关设备和安装教程",text:"相关设备和安装教程",depth:2}],title:"添加自定义句子以触发自动化",headingTitle:"添加自定义句子以触发自动化",frontmatter:{title:"添加自定义句子以触发自动化",related:[{docs:"/voice_control/aliases/"},{title:"创建别名"},{docs:"/actions/set_conversation_response/"},{title:"设置对话响应动作"},{docs:"/triggers/conversation/"},{title:"句子触发器"},{docs:"/triggers/conversation/#sentence-wildcards"},{title:"句子通配符"},{docs:"voice_control/custom_sentences_yaml"},{title:"自定义响应"},{url:"https://contributors.home-assistant.io/core/internals/built-in-intents/"},{title:"查看现有意图"}],description:"您可以通过扩展现有[意图（intent）](https://contributors.home-assistant.io/core/internals/built-in-intents/)或创建新意图，向意图识别器添加自己的句子。您还可以为 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"您可以通过扩展现有[意图（intent）](https://contributors.home-assistant.io/core/internals/built-in-intents/)或创建新意图，向意图识别器添加自己的句子。您还可以为 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);