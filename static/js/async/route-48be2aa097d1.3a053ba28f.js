"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["svv"],{R2n(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function a(e){let s={a:"a",code:"code",details:"details",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Escea"})," 集成支持对本地 ",(0,n.jsx)(s.a,{href:"https://escea.com/",rel:"noopener noreferrer",target:"_blank",children:"Escea"})," 壁炉进行监控和控制。这些壁炉在新西兰制造，并在澳大利亚和新西兰各地销售。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的硬件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的硬件",children:"#"}),"支持的硬件"]}),`
`,(0,n.jsx)(s.p,{children:"该集成支持带有以太网连接的 Smart Heat 控制器、并使用本地 UDP 协议的 Escea 壁炉，包括 DF、DL、DS 和 DX 系列中的兼容型号。您的壁炉必须通过以太网连接。"}),`
`,(0,n.jsx)(s.p,{children:"不支持使用 Wi-Fi 和较新 HTTP API 的第三代（G3）控制器。兼容性取决于控制器的代数，而不仅仅是壁炉系列。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Escea device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=escea",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=escea",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Escea"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"网络设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络设置",children:"#"}),"网络设置"]}),`
`,(0,n.jsxs)(s.p,{children:["Escea 系统使用本地网络上的 UDP 来查找 Escea 设备并与之通信。为使其正常工作，UDP 端口 3300 必须可用于向壁炉广播和发送消息，同样，UDP 端口 3300 必须可用于监听响应。该集成目前监听 ",(0,n.jsx)(s.code,{children:"0.0.0.0"})," 并向所有本地 IPv4 广播地址进行广播，此设置不可配置。"]}),`
`,(0,n.jsxs)(s.h2,{id:"主控制器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主控制器",children:"#"}),"主控制器"]}),`
`,(0,n.jsx)(s.p,{children:"支持壁炉的开/关、风扇设置和目标温度设置。也支持由壁炉测量的当前室温。"}),`
`,(0,n.jsxs)(s.h2,{id:"调试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试",children:"#"}),"调试"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想排查此集成的问题，请为其设置日志记录："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml with logging for Escea"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" warning"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.escea"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    pescea"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"这将帮助您查找网络连接问题。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fescea.md"]={toc:[{id:"支持的硬件",text:"支持的硬件",depth:2},{id:"配置",text:"配置",depth:2},{id:"网络设置",text:"网络设置",depth:2},{id:"主控制器",text:"主控制器",depth:2},{id:"调试",text:"调试",depth:2}],title:"Escea",headingTitle:"",frontmatter:{title:"Escea",ha_release:2022.9,ha_domain:"escea",ha_integration_type:"device",ha_category:["Thermostats & heating"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@lazdavila"],ha_platforms:["climate"],description:"如何将 Escea 壁炉与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Escea 壁炉与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);