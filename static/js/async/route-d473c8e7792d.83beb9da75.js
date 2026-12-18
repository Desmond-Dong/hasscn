"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tgu"],{wL(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"ruckus",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ruckus",children:"#"}),"Ruckus"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Ruckus"})," 集成 允许您连接到 ",(0,n.jsx)(s.a,{href:"https://www.ruckusnetworks.com/",rel:"noopener noreferrer",target:"_blank",children:"Ruckus"})," 接入点。"]}),`
`,(0,n.jsxs)(s.p,{children:["支持 ",(0,n.jsx)(s.a,{href:"https://www.ruckusnetworks.com/products/network-control-and-management/controller-less/",rel:"noopener noreferrer",target:"_blank",children:"Ruckus Unleashed"}),`、
`,(0,n.jsx)(s.a,{href:"https://support.ruckuswireless.com/products/73",rel:"noopener noreferrer",target:"_blank",children:"Ruckus ZoneDirector"}),`、
`,(0,n.jsx)(s.a,{href:"https://www.ruckusnetworks.com/products/network-control-and-management/network-controllers/",rel:"noopener noreferrer",target:"_blank",children:"Ruckus SmartZone"}),`
和 `,(0,n.jsx)(s.a,{href:"https://www.ruckusnetworks.com/products/network-control-and-management/cloud-managed/",rel:"noopener noreferrer",target:"_blank",children:"Ruckus One"}),`
接入点。运行 Standalone/Solo 固件的接入点不受支持。`]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"在线检测"})," - 该平台会查看连接到接入点的设备，并为每个发现的设备创建一个 ",(0,n.jsx)(s.code,{children:"device_tracker"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["用于连接 Ruckus 控制器 Web 仪表盘的 ",(0,n.jsx)(s.strong,{children:"IP 地址 / 主机名"}),"、",(0,n.jsx)(s.strong,{children:"用户名"})," 和 ",(0,n.jsx)(s.strong,{children:"密码"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"ruckus-unleashed",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ruckus-unleashed",children:"#"}),"Ruckus Unleashed"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以输入任意接入点的 ",(0,n.jsx)(s.strong,{children:"IP 地址 / 主机名"}),` 作为主机。
如果您已配置 Unleashed 管理接口，则应改用它。`]}),`
`,(0,n.jsxs)(s.h3,{id:"ruckus-one",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ruckus-one",children:"#"}),"Ruckus One"]}),`
`,(0,n.jsxs)(s.p,{children:[`您需要使用 Ruckus One 仪表盘创建一个应用令牌（Application Token）。前往
`,(0,n.jsx)(s.strong,{children:"Administration"})," > ",(0,n.jsx)(s.strong,{children:"Settings"})," 屏幕底部，选择 ",(0,n.jsx)(s.strong,{children:"Add Token"}),` 链接。可以随意填写
`,(0,n.jsx)(s.strong,{children:"Application Name"}),"，例如 ",(0,n.jsx)(s.code,{children:"Home Assistant"}),"。",(0,n.jsx)(s.strong,{children:"Token Scope"})," 可以选择 ",(0,n.jsx)(s.strong,{children:"Read Only"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[`当 Home Assistant 提示输入 Ruckus 连接详情时，请使用 Ruckus One
仪表盘页面的完整 URL 作为主机（例如 `,(0,n.jsx)(s.code,{children:"https://asia.ruckus.cloud/5dd1000334cc2a01fcf28a740a6c95cf/t/dashboard"}),`），
使用令牌的 `,(0,n.jsx)(s.strong,{children:"Client ID"})," 作为用户名，令牌的 ",(0,n.jsx)(s.strong,{children:"Shared Secret"})," 作为密码。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Ruckus hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ruckus_unleashed",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ruckus_unleashed",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Ruckus"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Ruckus 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Ruckus 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Clients to track"})}),"：选择要跟踪的特定客户端。如果未选择任何客户端，则跟踪所有客户端。之前选择但当前处于离线状态的客户端仍会保留在列表中。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsx)(s.p,{children:"您可以通过集成选项筛选要跟踪的客户端。但是，目前无法按 Venue 或 Zone 进行筛选，因此该集成可能不适用于大型的多 Venue SmartZone 或 Ruckus One 网络。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您为接入点配置了较长的客户端不活动超时时间（Client Inactivity Timeout），那么设备需要等待这么长时间才会被检测为 ",(0,n.jsx)(s.code,{children:"not_home"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsx)(s.p,{children:`要使该平台正常工作，Ruckus 控制器或 Unleashed 接入点必须能够通过 HTTPS 访问。
如果 Home Assistant 无法连接，请确保您指定的用户能够登录 Web 仪表盘并查看 AP、WLAN 和客户端信息。`})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fruckus_unleashed.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"ruckus-unleashed",text:"Ruckus Unleashed",depth:3},{id:"ruckus-one",text:"Ruckus One",depth:3},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Ruckus",headingTitle:"Ruckus",frontmatter:{title:"Ruckus",ha_release:.117,ha_domain:"ruckus_unleashed",ha_integration_type:"hub",ha_category:["Routers & network","Network presence"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@lanrat","@ms264556","@gabe565"],ha_platforms:["device_tracker"],description:"有关如何将 Ruckus Networks 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Ruckus Networks 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);