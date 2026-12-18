"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ys"],{sBf(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l");function n(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"triggercmd",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#triggercmd",children:"#"}),"TRIGGERcmd"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"TRIGGERcmd"})," 集成 允许您通过 Home Assistant 在计算机上运行 ",(0,t.jsx)(s.a,{href:"https://triggercmd.com/",rel:"noopener noreferrer",target:"_blank",children:"TRIGGERcmd"})," 命令。"]}),`
`,(0,t.jsxs)(s.h2,{id:"前提条件",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsx)(s.p,{children:"要使用 TRIGGERcmd，您需要以下内容："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:["一个 ",(0,t.jsx)(s.a,{href:"https://www.triggercmd.com/user/auth/signup",rel:"noopener noreferrer",target:"_blank",children:"TRIGGERcmd 账户"})]}),`
`,(0,t.jsx)(s.li,{children:"一台运行着 TRIGGERcmd 代理程序的计算机"}),`
`,(0,t.jsxs)(s.li,{children:["有关安装和使用 TRIGGERcmd 本身的说明，请参阅 ",(0,t.jsx)(s.a,{href:"https://docs.triggercmd.com/#/./QuickStart",rel:"noopener noreferrer",target:"_blank",children:"TRIGGERcmd 快速入门指南"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["添加 TRIGGERcmd 集成后，系统会提示您输入 ",(0,t.jsx)(s.strong,{children:"user token"}),"（用户令牌）。您可以在 TRIGGERcmd 个人资料页面或说明页面的底部找到它。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 TRIGGERcmd hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=triggercmd",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=triggercmd",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"TRIGGERcmd"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"在-home-assistant-中使用-triggercmd",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中使用-triggercmd",children:"#"}),"在 Home Assistant 中使用 TRIGGERcmd"]}),`
`,(0,t.jsxs)(s.p,{children:["您的所有 TRIGGERcmd 命令都应显示为 ",(0,t.jsx)(s.strong,{children:"switch"}),"（开关）设备。您可以更改设备的房间，或者选择 ",(0,t.jsx)(s.strong,{children:"Finish"}),"（完成）以将其保留为无房间状态。"]}),`
`,(0,t.jsxs)(s.p,{children:["使用该开关将触发相应的命令。如果您启用了 ",(0,t.jsx)(s.strong,{children:"Allow parameters"}),'（允许参数），则命令将带有 "on" 或 "off" 参数运行，具体取决于您在 Home Assistant 中将开关打开还是关闭。']})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftriggercmd.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"在-home-assistant-中使用-triggercmd",text:"在 Home Assistant 中使用 TRIGGERcmd",depth:2}],title:"TRIGGERcmd",headingTitle:"TRIGGERcmd",frontmatter:{title:"TRIGGERcmd",ha_release:2024.1,ha_domain:"triggercmd",ha_integration_type:"hub",ha_category:["Computers & network"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@rvmey"],ha_platforms:["switch"],description:"如何将 TRIGGERcmd 与 Home Assistant 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 TRIGGERcmd 与 Home Assistant 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);