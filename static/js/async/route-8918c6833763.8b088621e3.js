"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["v7"],{Ofa(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"opnsense",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#opnsense",children:"#"}),"OPNsense"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://opnsense.org/",rel:"noopener noreferrer",target:"_blank",children:"OPNsense"})," 是一个基于 FreeBSD 的开源防火墙和路由平台。Home Assistant 目前支持以下设备类型："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#presence-detection",children:"设备存在检测"})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 OPNsense hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opnsense",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=opnsense",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"OPNsense"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"URL"})}),"：路由器 API 的完整 URL。例如，",(0,r.jsx)(s.code,{children:"https://router.local:443/api"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API secret"})}),"：与您的 API 密钥配对并用于身份验证的密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Verify SSL"})}),"：是否验证路由器的 SSL 证书。除非您的路由器在可信环境中使用自签名证书，否则请保持启用。禁用证书验证会降低安全性，因为 Home Assistant 将无法再确认其连接的是正确的路由器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Tracker interfaces"})}),"：可选择限制用于设备扫描的接口。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["API 密钥和 API 密钥值需要通过 Web 界面从您的 OPNsense 路由器获取。有关此过程的更多信息，请参阅 OPNsense ",(0,r.jsx)(s.a,{href:"https://docs.opnsense.org/development/how-tos/api.html#creating-keys",rel:"noopener noreferrer",target:"_blank",children:"文档"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"API 用户需要以下权限："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"GUI Name: Diagnostics: ARP Table"}),`
`,(0,r.jsx)(s.li,{children:"GUI Name: Status: Interfaces"}),`
`,(0,r.jsx)(s.li,{children:"GUI Name: System: Firmware"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"设备存在检测",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备存在检测",children:"#"}),"设备存在检测"]}),`
`,(0,r.jsx)(s.p,{children:"此平台通过查看连接到 OPNsense 路由器的设备来检测设备存在。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopnsense.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"设备存在检测",text:"设备存在检测",depth:2}],title:"OPNsense",headingTitle:"OPNsense",frontmatter:{title:"OPNsense",ha_release:.105,ha_domain:"opnsense",ha_integration_type:"hub",ha_category:["Network presence","Routers & network"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@HarlemSquirrel","@Snuffy2"],ha_platforms:["device_tracker"],description:"如何配置 OPNsense 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何配置 OPNsense 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);