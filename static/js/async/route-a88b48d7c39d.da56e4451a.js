"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["21d"],{qpw(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function a(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"sense",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sense",children:"#"}),"Sense"]}),`
`,(0,i.jsxs)(e.p,{children:["将您的 ",(0,i.jsx)(e.a,{href:"https://sense.com",rel:"noopener noreferrer",target:"_blank",children:"Sense"})," 电表信息集成到 Home Assistant 中。"]}),`
`,(0,i.jsx)(e.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"二进制传感器"}),`
`,(0,i.jsx)(e.li,{children:"传感器"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Sense hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sense",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sense",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Sense"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"系统会为用电量和发电量添加传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`实时传感器：每 60 秒更新一次。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"用电量：当前实际用电功率（瓦特）。"}),`
`,(0,i.jsx)(e.li,{children:"发电量：当前实际发电功率（瓦特）。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`趋势传感器：提供每日、每周、每月和每年尺度的数据。每 5 分钟更新一次。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"用电量：用电量（kWh）。"}),`
`,(0,i.jsx)(e.li,{children:"发电量：发电量（kWh）。"}),`
`,(0,i.jsx)(e.li,{children:"输出电网：输出到电网的电量（kWh）。"}),`
`,(0,i.jsx)(e.li,{children:"输入电网：从电网输入的电量（kWh）。"}),`
`,(0,i.jsx)(e.li,{children:"净发电量：衡量太阳能总发电量与用电量的对比。"}),`
`,(0,i.jsx)(e.li,{children:"净发电量百分比：以百分比表示的净发电量。"}),`
`,(0,i.jsx)(e.li,{children:"太阳能供电百分比：直接由太阳能供电的用电量百分比。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"系统会为您的 Sense 监视器检测到的每个设备创建二进制传感器，以显示其电源状态。"}),`
`,(0,i.jsx)(e.p,{children:"系统会为您的 Sense 监视器检测到的每个设备创建传感器，以显示其用电功率（瓦特）。"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.a,{href:"/home-assistant/integrations/emulated_kasa.html",children:"Emulated Kasa"})," 集成可通过模拟 TP-Link Kasa 智能插座，将 Home Assistant 中的设备暴露给 Sense Monitor。"]})})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsense.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Sense",headingTitle:"Sense",frontmatter:{title:"Sense",ha_release:.82,ha_domain:"sense",ha_integration_type:"hub",ha_category:["Meters & monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@kbickar"],ha_platforms:["binary_sensor","sensor"],description:"将 Sense 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Sense 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);