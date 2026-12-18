"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v5"],{k2(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function l(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Assist pipeline"})," 集成 集成为 Home Assistant 中的 ",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 语音助手提供了基础。"]}),`
`,(0,n.jsxs)(e.p,{children:[`对于大多数用户来说，无需手动安装此集成。Assist pipeline 集成是默认配置的一部分，如果其他集成需要，会自动进行设置。
如果您没有使用默认的 集成，则需要在 `,(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中添加以下内容。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"assist_pipeline"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["更多信息，请参考",(0,n.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"配置管道"}),"的步骤说明。"]}),`
`,(0,n.jsxs)(e.h2,{id:"调试录音",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试录音",children:"#"}),"调试录音"]}),`
`,(0,n.jsx)(e.p,{children:"如果 Assist 无法理解您或对唤醒词没有反应，您可以保存语音命令的音频，并收听 Home Assistant 实际接收到的内容。"}),`
`,(0,n.jsxs)(e.p,{children:[`:::important
`,(0,n.jsx)(e.strong,{children:"存在录制私人对话和磁盘空间耗尽的风险"})]}),`
`,(0,n.jsx)(e.p,{children:"如果 Home Assistant 自身监听唤醒词，调试录音会保存它在等待唤醒词期间麦克风拾取到的所有内容，而不仅仅是您的命令。Home Assistant 从不删除这些录音，因此它们会一直占用磁盘空间，直到您手动删除。"}),`
`,(0,n.jsx)(e.p,{children:"为避免这种情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"仅在重现问题时开启调试录音。"}),`
`,(0,n.jsxs)(e.li,{children:["完成后，",(0,n.jsx)(e.a,{href:"#turning-off-debug-recording",children:"关闭调试录音"}),`并删除录音文件夹。
:::`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"录制语音命令以进行调试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#录制语音命令以进行调试",children:"#"}),"录制语音命令以进行调试"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["您可以",(0,n.jsxs)(e.a,{href:"/home-assistant/docs/configuration/index.html#editing-configurationyaml",children:["编辑 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件"]}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant OS 上：已安装 ",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-app",children:"Samba 应用"}),"，以便您可以从其他计算机打开录音。"]}),`
`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中，在 ",(0,n.jsx)(e.code,{children:"assist_pipeline"})," 下添加 ",(0,n.jsx)(e.code,{children:"debug_recording_dir"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"assist_pipeline"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  debug_recording_dir"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /share/assist_pipeline"})]})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant OS 上，请使用 ",(0,n.jsx)(e.code,{children:"/share"})," 中的文件夹。这是 Samba 应用中的 ",(0,n.jsx)(e.strong,{children:"share"})," 文件夹。"]}),`
`,(0,n.jsx)(e.li,{children:"在其他安装类型上，请使用可以从 Home Assistant 外部访问的文件夹。"}),`
`,(0,n.jsx)(e.li,{children:"如果文件夹不存在，Home Assistant 会自动创建。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"重现问题：对出现问题的设备说出唤醒词和您的命令。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开录音所在的文件夹。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["每个语音命令都有自己的文件夹：",(0,n.jsx)(e.code,{children:"<debug_recording_dir>/<device ID>/<assistant name>/<number>"}),"。如果命令并非来自设备，则没有 ",(0,n.jsx)(e.code,{children:"<device ID>"})," 文件夹。"]}),`
`,(0,n.jsxs)(e.li,{children:["要查找设备 ID，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/devices/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/devices.svg",alt:"Open Settings > Devices & services > Devices in your Home Assistant instance."})})," 并选择该设备。ID 是 URL 的最后一部分。"]}),`
`,(0,n.jsxs)(e.li,{children:["文件夹编号不是日期。要找到最新的录音，请按 ",(0,n.jsx)(e.strong,{children:"Date modified"}),"（修改日期）排序。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"收听录音。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"01_stt-*.wav"}),"：发送到语音转文本（speech-to-text）的音频。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"00_wake-*.wav"}),"：Home Assistant 为监听唤醒词而收听的音频。仅当 Home Assistant（而非设备本身）检测到唤醒词时才会保存。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：您可以听到唤醒词检测和语音转文本所接收到的内容。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["完成后，请",(0,n.jsx)(e.a,{href:"#turning-off-debug-recording",children:"关闭调试录音"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"关闭调试录音",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭调试录音",children:"#"}),"关闭调试录音"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中，删除 ",(0,n.jsx)(e.code,{children:"debug_recording_dir"})," 这一行。"]}),`
`,(0,n.jsx)(e.li,{children:"重启 Home Assistant。"}),`
`,(0,n.jsx)(e.li,{children:"删除录音所在的文件夹。"}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fassist_pipeline.md"]={toc:[{id:"调试录音",text:"调试录音",depth:2},{id:"录制语音命令以进行调试",text:"录制语音命令以进行调试",depth:3},{id:"关闭调试录音",text:"关闭调试录音",depth:3}],title:"Assist pipeline",headingTitle:"",frontmatter:{title:"Assist pipeline",ha_release:2023.5,ha_domain:"assist_pipeline",related:[{docs:"/docs/configuration/"},{title:"配置文件"},{docs:"/voice_control/voice_remote_local_assistant/"},{title:"配置语音管道"},{docs:"/voice_control/"},{title:"Assist"}],ha_integration_type:"system",ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_codeowners:["@synesthesiam","@arturpragacz"],ha_platforms:["select"],description:"Assist pipeline 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Assist pipeline 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);