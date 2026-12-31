"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["15l"],{Z81(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),a=n.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"elexa-guardian",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#elexa-guardian",children:"#"}),"Elexa Guardian"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Elexa Guardian"})," 集成 集成将 ",(0,r.jsx)(s.a,{href:"https://getguardian.com",rel:"noopener noreferrer",target:"_blank",children:"Elexa Guardian 水阀控制器"})," 接入 Home Assistant。"]}),`
`,(0,r.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"二进制传感器（binary sensor）"}),"：报告板载漏水检测器和接入点的状态"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮（button）"}),"：添加各种配置控制"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器（sensor）"}),"：报告设备检测到的温度和运行时间"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开关（switch）"}),"：允许您启用和禁用板载接入点"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"阀门（valve）"}),"：允许您打开和关闭阀门"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Elexa Guardian device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=guardian",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=guardian",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Elexa Guardian"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsx)(a.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
并非所有 Guardian 阀门控制器固件都支持所有动作（action）。
在提交与动作无法正常工作相关的错误报告之前，请确保已将阀门控制器升级到最新固件。`})}),`
`,(0,r.jsxs)(s.h2,{id:"配对传感器说明",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配对传感器说明",children:"#"}),"配对传感器说明"]}),`
`,(0,r.jsxs)(s.p,{children:["当配对传感器首次添加到阀门控制器时，它的多个属性（如 ",(0,r.jsx)(s.code,{children:"battery"})," 和 ",(0,r.jsx)(s.code,{children:"temperature"}),"）可能会返回不准确或无意义的值。这是因为传感器从未向阀门控制器发送过数据，可以通过移动传感器（使其发出蜂鸣声，表示数据已发送到阀门控制器）来解决。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fguardian.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"配对传感器说明",text:"配对传感器说明",depth:2}],title:"Elexa Guardian",headingTitle:"Elexa Guardian",frontmatter:{title:"Elexa Guardian",ha_release:.111,ha_domain:"guardian",ha_integration_type:"device",ha_category:["Meters & leak detection"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["binary_sensor","button","diagnostics","sensor","switch","valve"],description:"如何将 Guardian 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Guardian 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);