"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7v"],{o8g(s,e,i){i.N(e);var n=i.r("X1"),t=i.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...t.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"使用-home-assistant-link-设置语音助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-home-assistant-link-设置语音助手",children:"#"}),"使用 Home Assistant Link 设置语音助手"]}),`
`,(0,n.jsxs)(e.p,{children:["要让语音助手快速上手并获得出色的语音效果，最快的方法是使用 ",(0,n.jsx)(e.a,{href:"https://www.nabucasa.com/config/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 订阅附带的语音转文字和文字转语音语音。它们在 Nabu Casa 的服务器上处理最繁重的部分（将您的语音转换为文字，并将 Home Assistant 的回复转换为自然听起来的语音），因此您无需额外硬件即可使用 Assist。"]}),`
`,(0,n.jsx)(e.p,{children:"只有音频会被发送到云端进行处理。Assist 在您家中实际执行的所有操作，例如开灯、锁门、运行自动化，仍然在您自己的 Home Assistant 上进行。"}),`
`,(0,n.jsxs)(e.p,{children:["如果您希望将所有内容完全保留在本地，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"完全本地语音助手指南"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"使用-home-assistant-link-设置助手",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-home-assistant-link-设置助手",children:"#"}),"使用 Home Assistant Link 设置助手"]}),`
`,(0,n.jsx)(e.p,{children:"要获得处理速度最快的语音助手体验，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果您尚未执行此操作，请先",(0,n.jsx)(e.a,{href:"https://www.nabucasa.com/config/",rel:"noopener noreferrer",target:"_blank",children:"启用 Home Assistant Link"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"连接到 Home Assistant Link 后，系统已为您创建了一个语音助手。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"该语音助手使用的文字转语音和语音转文字引擎基于您的 Home Assistant 用户的区域设置。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要查看设置，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/voice_assistants/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/voice_assistants.svg",alt:"Open Settings > Voice assistants in your Home Assistant instance."})}),"，在 ",(0,n.jsx)(e.strong,{children:"Assist"})," 下选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant Link"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["故障排除：如果此处没有显示任何助手，说明您没有使用",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/default_config.html",children:"默认配置"}),"。在这种情况下，您需要在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中添加以下内容："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"assist_pipeline"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"如果预定义的语言设置符合您的需求，请跳过下一步。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"如果您想进行一些更改："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您可以根据喜好更改名称。您可以选择任何对您有意义的名称。"}),`
`,(0,n.jsx)(e.li,{children:"如果您不同意预定义的语言，请选择您想要使用的语言。"}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Conversation agent"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Speech-to-text"})," 下，选择您想要使用的语言。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Text-to-speech"})," 下，选择您希望 Assist 与您对话时使用的语言。"]}),`
`,(0,n.jsx)(e.li,{children:"根据您的语言，您可能可以选择不同的语言变体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"就这样。您现在可以对着设备说话，设备会以您定义的语言进行回答。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"后续步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,n.jsxs)(e.p,{children:["配置好 Assist 后，您就可以开始使用了。您现在可以通过设备进行对话（",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/android/index.html",children:"Android"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/apple/index.html",children:"iOS"})," 或 ",(0,n.jsx)(e.a,{href:"https://support.nabucasa.com/hc/en-us/categories/24451727188125-Home-Assistant-Voice-Preview-Edition",rel:"noopener noreferrer",target:"_blank",children:"Voice Preview edition"}),"）。"]}),`
`,(0,n.jsxs)(e.p,{children:["要获得最佳的语音交互体验，别忘了查看",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/best_practices/index.html",children:"最佳实践"}),"。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fvoice_control%2Fvoice_remote_cloud_assistant.md"]={toc:[{id:"使用-home-assistant-link-设置助手",text:"使用 Home Assistant Link 设置助手",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"使用 Home Assistant Link 设置语音助手",headingTitle:"使用 Home Assistant Link 设置语音助手",frontmatter:{title:"使用 Home Assistant Link 设置语音助手",description:"让 Assist 快速良好运行的最快方法：使用 Home Assistant Link 订阅附带的高质量语音转文字和文字转语音语音。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/voice_control/best_practices/"},{title:"Assist 最佳实践"},{docs:"/voice_control/expanding_assist/"},{title:"扩展 Assist"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"创建本地助手"},{docs:"/voice_control/voice_remote_expose_devices/"},{title:"将实体暴露给语音助手"},{url:"https://support.nabucasa.com/hc/categories/24451727188125"},{title:"Voice Preview Edition - 文档"}],search:!1},description:"让 Assist 快速良好运行的最快方法：使用 Home Assistant Link 订阅附带的高质量语音转文字和文字转语音语音。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);