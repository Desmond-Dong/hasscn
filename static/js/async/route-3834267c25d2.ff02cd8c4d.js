"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xby"],{ohK(s,e,r){r.N(e);var t=r.r("X1"),n=r.r("l");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"lutron-homeworks",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lutron-homeworks",children:"#"}),"Lutron Homeworks"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.a,{href:"https://www.lutron.com/",rel:"noopener noreferrer",target:"_blank",children:"Lutron"})," 是一家美国的照明控制公司。Lutron Homeworks Series 4 & 8 系统相对较老（约 2003 年），使用 RS-232 连接与家庭自动化系统通信。Home Assistant 中的 ",(0,t.jsx)(e.code,{children:"homeworks"})," 集成负责与这些系统的主控制器通信。通信通过以太网转串口转换器（例如 NPort）进行。"]}),`
`,(0,t.jsx)(e.p,{children:"仅支持 Homeworks 系统的一部分——灯具和键盘面板。"}),`
`,(0,t.jsxs)(e.p,{children:["Lutron 多年来创建了许多系统，每个系统都有自己独特的接口协议。Homeworks 系统有三种——QS、Series 4 & 8 和原始版本。此平台仅适用于 Series 4 & 8。还有另一个集成 ",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/lutron/index.html",children:"lutron"})," 用于处理 Lutron RadioRA 2 系统。"]}),`
`,(0,t.jsxs)(e.p,{children:["Homeworks 键盘面板的按钮是瞬时开关。按钮被按下然后释放，这意味着没有“状态”。按钮会生成 ",(0,t.jsx)(e.code,{children:"homeworks_button_press"})," 和 ",(0,t.jsx)(e.code,{children:"homeworks_button_release"})," 事件。这些事件包含被按下按钮的“id”、“name”和“button”。“id”由“name”派生而来，“button”是按钮在键盘面板上的编号（从 1 开始）。还可以添加二进制传感器实体来指示键盘面板的 LED 是否点亮，以及按钮实体，用于触发绑定到键盘面板按钮的动作。"]}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Lutron Homeworks hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homeworks",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homeworks",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Lutron Homeworks"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"从控制器自动提取设备信息的协议没有文档说明。灯具和键盘面板需要手动添加。这需要在添加集成后对其进行配置来完成。"}),`
`,(0,t.jsxs)(e.h2,{id:"动作列表",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,t.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function i(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(o,{...s})}):o(s)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhomeworks.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Lutron Homeworks",headingTitle:"Lutron Homeworks",frontmatter:{title:"Lutron Homeworks",ha_release:.85,ha_domain:"homeworks",ha_integration_type:"hub",ha_category:["Lighting systems"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_platforms:["binary_sensor","button","light"],description:"如何在 Home Assistant 中使用 Lutron Homeworks Series 4 & 8。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中使用 Lutron Homeworks Series 4 & 8。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:i})}}]);