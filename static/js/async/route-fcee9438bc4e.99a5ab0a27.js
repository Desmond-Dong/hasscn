"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cj"],{Ail(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function a(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"ukraine-alarm",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ukraine-alarm",children:"#"}),"Ukraine Alarm"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"Ukraine Alarm"})," 集成 使用 siren.pp.ua API（",(0,i.jsx)(r.a,{href:"https://www.ukrainealarm.com/",rel:"noopener noreferrer",target:"_blank",children:"Ukraine Alarm"})," 网络服务的公共封装）来提供防空警报通知。该 集成 会为您在乌克兰所选区域创建 8 个二进制传感器："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Air"}),`
`,(0,i.jsx)(r.li,{children:"Air (red)"}),`
`,(0,i.jsx)(r.li,{children:"Air (yellow)"}),`
`,(0,i.jsx)(r.li,{children:"Artillery"}),`
`,(0,i.jsx)(r.li,{children:"Chemical"}),`
`,(0,i.jsx)(r.li,{children:"Nuclear"}),`
`,(0,i.jsx)(r.li,{children:"Urban Fights"}),`
`,(0,i.jsx)(r.li,{children:"Unknown"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"空袭警报级别",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空袭警报级别",children:"#"}),"空袭警报级别"]}),`
`,(0,i.jsx)(r.p,{children:"该服务会报告空袭警报的危险级别，其中红色为较严重级别，黄色为较轻级别："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["只要该区域有空袭警报处于活动状态，无论是否报告了级别，",(0,i.jsx)(r.strong,{children:"Air"})," 都会开启。"]}),`
`,(0,i.jsxs)(r.li,{children:["当红色级别的空袭警报处于活动状态时，",(0,i.jsx)(r.strong,{children:"Air (red)"})," 会开启。"]}),`
`,(0,i.jsxs)(r.li,{children:["当黄色级别的空袭警报处于活动状态时，",(0,i.jsx)(r.strong,{children:"Air (yellow)"})," 会开启。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"该服务可能会同时报告一个区域的两种级别，此时两个传感器都会开启。该服务会为每种警报类型附加级别，但只有空袭警报的级别才有意义，因此其他传感器不受其影响。"}),`
`,(0,i.jsx)(r.p,{children:"警报检查间隔设置为 10 秒，以避免 API 过载，同时仍能足够快速地做出反应。"}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Ukraine Alarm service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ukraine_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ukraine_alarm",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Ukraine Alarm"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"限制",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,i.jsx)(r.p,{children:"为避免达到 API 速率限制，您最多可以监控 5 个区域。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fukraine_alarm.md"]={toc:[{id:"空袭警报级别",text:"空袭警报级别",depth:2},{id:"配置",text:"配置",depth:2},{id:"限制",text:"限制",depth:2}],title:"Ukraine Alarm",headingTitle:"Ukraine Alarm",frontmatter:{title:"Ukraine Alarm",ha_release:2022.6,ha_domain:"ukraine_alarm",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@PaulAnnekov"],ha_platforms:["binary_sensor"],description:"有关如何在 Home Assistant 中集成 Ukraine Alarm 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Ukraine Alarm 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);