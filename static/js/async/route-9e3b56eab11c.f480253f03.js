"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2pg"],{Ysn(e,i,s){s.N(i);var r=s.r("X1"),n=s.r("l"),t=s.r("A");function a(e){let i={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"fibaro",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fibaro",children:"#"}),"Fibaro"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"Fibaro"})," 集成 允许您将 Home Assistant 连接到 Fibaro Home Center、Nice Yubii Home 或 Zooz Z-Box Hub，从而实现对已连接设备的控制和监控，以及场景的执行。Home Assistant 使用本地连接连接到集线器。"]}),`
`,(0,r.jsxs)(i.h2,{id:"支持的集线器型号",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的集线器型号",children:"#"}),"支持的集线器型号"]}),`
`,(0,r.jsx)(i.p,{children:"Fibaro Home Center 2、Home Center Lite、Home Center 3、Home Center 3 Lite、Nice Yubii Home、Yubii Home Pro 和 Zooz Z-Box Hub。"}),`
`,(0,r.jsxs)(i.h2,{id:"功能",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"控制连接到集线器的设备并同步设备的状态（支持哪些设备及其功能请参见各平台）。"}),`
`,(0,r.jsx)(i.li,{children:"在配置 Fibaro 集成时会自动添加实体（entity），当 Fibaro 集线器中的设备发生变化后，Home Assistant 重启时也会自动添加。"}),`
`,(0,r.jsx)(i.li,{children:"支持多个集线器。"}),`
`,(0,r.jsx)(i.li,{children:"可以激活在 Fibaro 集线器中定义的场景。"}),`
`,(0,r.jsx)(i.li,{children:"使用事件实体，基于设备上的按钮按下事件来触发您的 Home Assistant 自动化（automation）。"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 Fibaro hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fibaro",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fibaro",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"Fibaro"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(i.p,{children:[`
建议为您的 Fibaro 控制器分配一个静态 IP 地址。这样可以确保其 IP 地址不会改变，因此即使控制器重启后使用了不同的 IP 地址，您也无需更改 `,(0,r.jsx)(i.code,{children:"url"}),"。有关如何设置的详细信息，请参阅路由器的说明书。如果您需要 Fibaro 的 MAC 地址，请查看设备底部的标签。"]})}),`
`,(0,r.jsxs)(i.h2,{id:"支持的平台",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的平台",children:"#"}),"支持的平台"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"Binary sensor"}),`
`,(0,r.jsx)(i.li,{children:"Climate"}),`
`,(0,r.jsx)(i.li,{children:"Cover"}),`
`,(0,r.jsx)(i.li,{children:"Event"}),`
`,(0,r.jsx)(i.li,{children:"Light"}),`
`,(0,r.jsx)(i.li,{children:"Lock"}),`
`,(0,r.jsx)(i.li,{children:"Scene"}),`
`,(0,r.jsx)(i.li,{children:"Sensor"}),`
`,(0,r.jsx)(i.li,{children:"Switch"}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"故障排除",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(i.h3,{id:"在-z-wave-设备上启用事件",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-z-wave-设备上启用事件",children:"#"}),"在 Z-Wave 设备上启用事件"]}),`
`,(0,r.jsx)(i.p,{children:`事件平台使用 Z-Wave 设备发送的中央场景事件。
对于开关设备，这可以开箱即用。`}),`
`,(0,r.jsx)(i.p,{children:"对于带有用于连接开关的开关或输入端的继电器设备，您通常需要更改 Z-Wave 参数“Scenes sent”，因为这些事件默认通常是禁用的。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffibaro.md"]={toc:[{id:"支持的集线器型号",text:"支持的集线器型号",depth:2},{id:"功能",text:"功能",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的平台",text:"支持的平台",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"在-z-wave-设备上启用事件",text:"在 Z-Wave 设备上启用事件",depth:3}],title:"Fibaro",headingTitle:"Fibaro",frontmatter:{title:"Fibaro",ha_release:.83,ha_domain:"fibaro",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@rappenze"],ha_platforms:["binary_sensor","climate","cover","diagnostics","event","light","lock","scene","sensor","switch"],description:"在 Home Assistant 中设置 Fibaro Home Center 和 Yubii Home 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Fibaro Home Center 和 Yubii Home 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:h})}}]);