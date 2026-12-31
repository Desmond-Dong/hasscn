"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vfu"],{ltk(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"qnap",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#qnap",children:"#"}),"QNAP"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"QNAP"})," 集成 允许从您的 ",(0,i.jsx)(s.a,{href:"https://www.qnap.com/en-us/",rel:"noopener noreferrer",target:"_blank",children:"QNAP NAS"})," 获取各种统计数据。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 QNAP device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=qnap",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=qnap",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"QNAP"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"集成实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成实体",children:"#"}),"集成实体"]}),`
`,(0,i.jsx)(s.p,{children:"QNAP 集成将添加以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"系统：状态、系统温度"}),`
`,(0,i.jsx)(s.li,{children:"CPU：使用率、温度"}),`
`,(0,i.jsx)(s.li,{children:"内存：使用率、可用、已用、总量"}),`
`,(0,i.jsx)(s.li,{children:"卷：使用率、已用"}),`
`,(0,i.jsx)(s.li,{children:"文件夹：使用率、已用"}),`
`,(0,i.jsx)(s.li,{children:"硬盘：SMART 状态、使用率"}),`
`,(0,i.jsx)(s.li,{children:"网络：带宽、状态"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"qnap-设备支持",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#qnap-设备支持",children:"#"}),"QNAP 设备支持"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成适用于大多数（但并非全部）QNAP 设备。完整且最新的",(0,i.jsx)(s.a,{href:"https://github.com/colinodell/python-qnapstats#device-support",rel:"noopener noreferrer",target:"_blank",children:"兼容设备列表可在此处找到"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 使用的 QNAP 账户不支持双因素认证。如果该账户启用了双因素认证，集成将无法进行身份验证。"}),`
`,(0,i.jsx)(s.p,{children:"对于 QTS 5，Home Assistant 所使用的 QNAP 账户需要满足以下条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"请确保您已登录设备的网页界面并完成所有协议、警告、向导或设置步骤，因为 QNAP API 可能会阻止请求，直到这些步骤完成为止。"}),`
`,(0,i.jsx)(s.li,{children:"QNAP 账户必须拥有系统监控（System Monitoring）的访问权限。这可以通过管理员身份实现，或由管理员分配系统监控权限（在 QTS 中：ControlPanel > Privilege > Delegated Administration > System Monitoring）。"}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fqnap.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成实体",text:"集成实体",depth:2},{id:"qnap-设备支持",text:"QNAP 设备支持",depth:3}],title:"QNAP",headingTitle:"QNAP",frontmatter:{title:"QNAP",ha_release:.38,ha_domain:"qnap",ha_integration_type:"device",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@disforw"],ha_platforms:["diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 QNAP 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 QNAP 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);