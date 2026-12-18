"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7at"],{PcF(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function a(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"faa-delays",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#faa-delays",children:"#"}),"FAA Delays"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"FAA Delays"})," 集成 集成基于 ",(0,r.jsx)(e.a,{href:"https://nasstatus.faa.gov/",rel:"noopener noreferrer",target:"_blank",children:"FAA's National Airspace System Status"})," 收集并显示美国机场的延误信息。"]}),`
`,(0,r.jsx)(e.p,{children:"测量的数据包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"地面延误"}),`
`,(0,r.jsx)(e.li,{children:"地面停止"}),`
`,(0,r.jsx)(e.li,{children:"到达/出发延误"}),`
`,(0,r.jsx)(e.li,{children:"关闭"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 FAA Delays service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=faa_delays",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=faa_delays",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"FAA Delays"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的机场",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的机场",children:"#"}),"支持的机场"]}),`
`,(0,r.jsxs)(e.p,{children:["输入的机场必须是美国机场的有效 IATA 机场代码。您可以在 ",(0,r.jsx)(e.a,{href:"https://airnav.com/airports/",rel:"noopener noreferrer",target:"_blank",children:"Airnav"})," 上查找 FAA 标识符来找到此代码。"]}),`
`,(0,r.jsxs)(e.h2,{id:"附加延误信息",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加延误信息",children:"#"}),"附加延误信息"]}),`
`,(0,r.jsx)(e.p,{children:"添加的每个机场将提供 5 个二进制传感器，每种延误类型对应一个。每个传感器中都有以属性形式列出的附加信息，具体取决于延误类型。每种延误类型都具有下面列出的属性："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`地面延误
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"平均延误时间"}),`
`,(0,r.jsx)(e.li,{children:"延误原因"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`地面停止
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"停止的预计结束时间"}),`
`,(0,r.jsx)(e.li,{children:"延误原因"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`到达/出发延误
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"最小延误时间"}),`
`,(0,r.jsx)(e.li,{children:"最大延误时间"}),`
`,(0,r.jsx)(e.li,{children:"延误趋势（增加/减少）"}),`
`,(0,r.jsx)(e.li,{children:"延误原因"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`关闭
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"关闭开始时间（begin）"}),`
`,(0,r.jsx)(e.li,{children:"关闭结束时间（end）"}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffaa_delays.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的机场",text:"支持的机场",depth:2},{id:"附加延误信息",text:"附加延误信息",depth:2}],title:"FAA Delays",headingTitle:"FAA Delays",frontmatter:{title:"FAA Delays",ha_release:2021.3,ha_domain:"faa_delays",ha_integration_type:"service",ha_category:["Flights"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@ntilley905"],ha_platforms:["binary_sensor"],description:"关于如何在 Home Assistant 中使用 FAA Delays 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 FAA Delays 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:l})}}]);