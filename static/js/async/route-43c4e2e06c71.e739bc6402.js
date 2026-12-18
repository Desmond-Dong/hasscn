"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1gs"],{QVq(e,s,t){t.N(s);var r=t.r("X1"),n=t.r("l"),a=t.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"recollect-waste",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#recollect-waste",children:"#"}),"ReCollect Waste"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"ReCollect Waste"})," 集成 集成允许您从 ",(0,r.jsx)(s.a,{href:"https://recollect.net/waste-haulers/",rel:"noopener noreferrer",target:"_blank",children:"ReCollect Waste"})," 跟踪下一次预定的垃圾收集时间以及垃圾类型。"]}),`
`,(0,r.jsx)(s.p,{children:"要使用此集成，您必须知道您的 ReCollect Place ID 和 Service ID。通常，使用 ReCollect 的城市/市政当局会提供一种订阅包含收集日期的日历的方式。如果您查看该日历的 iCal URL，Place ID 和 Service ID 就嵌入在其中："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(s.code,{children:(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"webcal://recollect.a.ssl.fastly.net/api/places/PLACE_ID/services/SERVICE_ID/events.en-US.ics"})})})})}),`
`,(0,r.jsx)(s.p,{children:"从 ReCollect Waste 拉取数据的默认频率是每天一次（86400 秒）。"}),`
`,(0,r.jsx)(a.P,{type:"warning",title:"Warning",children:(0,r.jsxs)(s.p,{children:[`
ReCollect Waste 传感器使用 ReCollect API `,(0,r.jsx)(s.strong,{children:"URL"})," 来获取数据，而不是 ReCollect 的官方 API。请自行承担使用风险。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 ReCollect Waste service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=recollect_waste",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=recollect_waste",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"ReCollect Waste"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frecollect_waste.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"ReCollect Waste",headingTitle:"ReCollect Waste",frontmatter:{title:"ReCollect Waste",ha_release:.87,ha_domain:"recollect_waste",ha_integration_type:"service",ha_category:["Local services"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["calendar","diagnostics","sensor"],description:"在 Home Assistant 中设置 ReCollect Waste 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 ReCollect Waste 传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:i})}}]);