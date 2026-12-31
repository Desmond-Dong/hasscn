"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hiu"],{rpV(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l"),i=r.r("A");function l(e){let s={a:"a",details:"details",h1:"h1",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"drop",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#drop",children:"#"}),"DROP"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"DROP"})," 集成通过本地 MQTT API 与 ",(0,n.jsx)(s.a,{href:"https://dropconnect.com",rel:"noopener noreferrer",target:"_blank",children:"DROP 智能水系统"}),"设备建立连接。"]}),`
`,(0,n.jsxs)(s.h3,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"目前 Home Assistant 支持以下 DROP 产品："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DROP Hub"}),"：集中式的系统状态查看与控制。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Leak Detector"}),"（漏水检测器）：报告家中检测到的漏水情况。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Softener"}),"（软水机）：通过降低水的硬度来改善水质，并带有内置断水阀。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Filter"}),"（过滤器）：通过去除污染物来改善水质，并带有内置断水阀。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Protection Valve"}),"（保护阀）：自动断水并具备缓慢漏水检测功能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pump Controller"}),"（水泵控制器）：FSG 压力开关的智能替代品。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RO Filter"}),"（反渗透过滤器）：反渗透饮用水过滤。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Salt Sensor"}),"（盐量传感器）：当软水机盐水箱中的盐量过低时发出提醒。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Alert"}),"（警报器）：同时监测集水坑中的水位以及集水泵的电力供应。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["要在 Home Assistant 中使用 DROP，您必须已经配置好 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT"})," 平台。"]}),`
`,(0,n.jsx)(s.p,{children:"要启用 DROP 集成，请使用 DROP Connect 应用将您的 DROP Hub 连接到您的 MQTT broker："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"启动 DROP Connect 应用并连接到您的 DROP Hub。"}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"System > Advanced"})," 页面的 ",(0,n.jsx)(s.strong,{children:"Hub Network Settings"})," 部分，点击 ",(0,n.jsx)(s.strong,{children:"Configure MQTT"})," 按钮。"]}),`
`,(0,n.jsx)(s.li,{children:"输入 MQTT broker 的地址、端口号、用户名和密码。"}),`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.strong,{children:"Connect"}),"，并确认 DROP Hub 已连接到 MQTT broker。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"一旦 DROP Hub 连接到您的 MQTT broker，DROP 系统中的设备就应该会被 Home Assistant 自动发现。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"打开您的 Home Assistant 实例。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"设置新发现的设备。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(i.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
DROP Hub 所使用的 MQTT broker 地址和端口必须与 Home Assistant MQTT 集成中配置的相同。`})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdrop_connect.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:3},{id:"前提条件",text:"前提条件",depth:3}],title:"DROP",headingTitle:"DROP",frontmatter:{title:"DROP",ha_domain:"drop_connect",ha_release:2024.1,ha_integration_type:"hub",ha_category:["Meters & leak detection","Water treatment"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@ChandlerSystems","@pfrazer"],ha_platforms:["binary_sensor","select","sensor","switch"],description:"有关如何将 DROP 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 DROP 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);