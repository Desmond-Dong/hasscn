"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fv"],{vm(s,e,n){n.N(e);var t=n.r("X1"),r=n.r("l");function i(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"wyoming-protocol",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wyoming-protocol",children:"#"}),"Wyoming Protocol"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.strong,{children:"Wyoming"})," 集成 集成使用",(0,t.jsx)(e.a,{href:"https://github.com/rhasspy/rhasspy3/blob/master/docs/wyoming.md",rel:"noopener noreferrer",target:"_blank",children:"小型协议"}),"将外部语音服务连接到 Home Assistant。这使 ",(0,t.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 能够使用多种本地",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/stt/index.html",children:"语音转文本"}),"、",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/tts/index.html",children:"文本转语音"}),"和",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/wake_word/index.html",children:"唤醒词检测"}),"系统，例如："]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["Speech-to-Phrase ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})]}),`
`,(0,t.jsxs)(e.li,{children:["Whisper ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})]}),`
`,(0,t.jsxs)(e.li,{children:["Piper ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})]}),`
`,(0,t.jsxs)(e.li,{children:["openWakeWord ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"安装本地语音管道",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装本地语音管道",children:"#"}),"安装本地语音管道"]}),`
`,(0,t.jsxs)(e.p,{children:["Home Assistant 的 Wyoming、Piper 和 Whisper 应用（以前称为附加组件（add-on））用于创建完全本地的语音管道。要了解如何操作，请按照",(0,t.jsx)(e.a,{href:"/home-assistant/voice_control/voice_remote_local_assistant/index.html",children:"安装本地语音管道"}),"中的步骤进行。"]}),`
`,(0,t.jsxs)(e.h2,{id:"连接外部-wyoming-服务",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接外部-wyoming-服务",children:"#"}),"连接外部 Wyoming 服务"]}),`
`,(0,t.jsx)(e.p,{children:"Wyoming 服务可以在本地网络中的另一台设备上运行。这对于资源密集型服务（如 Whisper）非常有用，可以让语音转文本处理在更强大的计算机上运行，而 Home Assistant 运行在另一台设备上。"}),`
`,(0,t.jsxs)(e.p,{children:["要连接运行在另一台设备上的服务，请添加 ",(0,t.jsx)(e.strong,{children:"Wyoming Protocol"})," 集成，并输入该 Wyoming 服务的主机名或 IP 地址和端口。"]}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Wyoming Protocol service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wyoming",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["转到 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:[`在右下角，选择
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wyoming",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Wyoming Protocol"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(i,{...s})}):i(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwyoming.md"]={toc:[{id:"安装本地语音管道",text:"安装本地语音管道",depth:2},{id:"连接外部-wyoming-服务",text:"连接外部 Wyoming 服务",depth:2},{id:"配置",text:"配置",depth:2}],title:"Wyoming Protocol",headingTitle:"Wyoming Protocol",frontmatter:{title:"Wyoming Protocol",ha_release:2023.5,ha_domain:"wyoming",ha_integration_type:"service",ha_category:["Speech","Voice assistants"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@synesthesiam"],ha_platforms:["assist_satellite","binary_sensor","conversation","diagnostics","number","select","stt","switch","tts","wake_word"],description:"将远程语音服务连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将远程语音服务连接到 Home Assistant。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:o})}}]);