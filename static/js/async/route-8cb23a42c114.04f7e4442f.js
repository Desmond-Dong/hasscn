"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1og"],{MUa(s,e,i){i.N(e);var r=i.r("X1"),t=i.r("l");function n(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"justnimbus",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#justnimbus",children:"#"}),"JustNimbus"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"JustNimbus"}),` 集成 会查询 JustNimbus 网页仪表盘所使用的 JustNimbus API。
该集成允许您收集并保存数据，以获取水袋（water bag）使用情况的历史概览。`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.p,{children:["要配置并使用此集成，您需要拥有一个 ",(0,r.jsx)(e.a,{href:"https://justnimbus.com/regenwatersysteem/",rel:"noopener noreferrer",target:"_blank",children:"JustNimbus 水袋"}),"（荷兰语），并且需要订阅网页仪表盘功能。在此配置中，您需要从 URL 中获取客户端 ID 和邮政编码。例如：",(0,r.jsx)(e.code,{children:"https://dashboard.justnimbus.com/user/view.php?system=<client_id>&zip=<zip_code>"}),"。如需更多帮助，请参阅 ",(0,r.jsx)(e.a,{href:"https://dashboard.justnimbus.com/user/view.php",rel:"noopener noreferrer",target:"_blank",children:"JustNimbus 帮助页面"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 JustNimbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=justnimbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=justnimbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"JustNimbus"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"传感器类型",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器类型",children:"#"}),"传感器类型"]}),`
`,(0,r.jsx)(e.p,{children:"配置完成后，该集成将为每个已配置的客户端 ID 创建七个传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["水泵压力，单位为 ",(0,r.jsx)(e.code,{children:"bar"})]}),`
`,(0,r.jsxs)(e.li,{children:["水泵类型，",(0,r.jsx)(e.code,{children:"text"})]}),`
`,(0,r.jsxs)(e.li,{children:["蓄水箱温度，单位为 ",(0,r.jsx)(e.code,{children:"°C"})]}),`
`,(0,r.jsxs)(e.li,{children:["蓄水箱内容量，单位为 ",(0,r.jsx)(e.code,{children:"L"}),"（升）"]}),`
`,(0,r.jsxs)(e.li,{children:["蓄水箱容量，单位为 ",(0,r.jsx)(e.code,{children:"L"}),"（升）"]}),`
`,(0,r.jsxs)(e.li,{children:["节约用水量，单位为 ",(0,r.jsx)(e.code,{children:"L"}),"（升）"]}),`
`,(0,r.jsxs)(e.li,{children:["用水量，单位为 ",(0,r.jsx)(e.code,{children:"L"}),"（升）"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(n,{...s})}):n(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fjustnimbus.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器类型",text:"传感器类型",depth:2}],title:"JustNimbus",headingTitle:"JustNimbus",frontmatter:{title:"JustNimbus",ha_release:2022.9,ha_domain:"justnimbus",ha_integration_type:"device",ha_category:["Water"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@kvanzuijlen"],ha_platforms:["sensor"],description:"在 Home Assistant 中配置 JustNimbus 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中配置 JustNimbus 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);