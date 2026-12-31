"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["edq"],{IOM(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"watttime",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watttime",children:"#"}),"WattTime"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"WattTime"})," 集成 允许用户从 ",(0,t.jsx)(s.a,{href:"https://www.watttime.org",rel:"noopener noreferrer",target:"_blank",children:"WattTime"})," 获取某个经纬度的实时排放数据。"]}),`
`,(0,t.jsxs)(s.h2,{id:"注册账户",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注册账户",children:"#"}),"注册账户"]}),`
`,(0,t.jsxs)(s.p,{children:["在设置此集成之前，您需要一个 WattTime 账户。注册通过 ",(0,t.jsx)(s.a,{href:"https://docs.watttime.org/",rel:"noopener noreferrer",target:"_blank",children:"WattTime API"})," 完成。最简单的注册方式是在命令行中使用 cURL："]}),`
`,(0,t.jsx)(t.Fragment,{children:(0,t.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,t.jsxs)(s.code,{children:[(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "POST"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://api.watttime.org/register"'}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     -H"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Content-Type: application/json'"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,t.jsxs)(s.span,{className:"line",children:[(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"     -d"}),(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{"})]}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'       "username": "<USERNAME>",'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'       "password": "<PASSWORD>",'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'       "email": "<EMAIL>",'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'       "org": "<ORG>"'})}),`
`,(0,t.jsx)(s.span,{className:"line",children:(0,t.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"     }'"})})]})})}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.code,{children:"org"})," 的值可以是任意内容，无需代表真实的组织。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 WattTime service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=watttime",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=watttime",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"WattTime"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsxs)(s.p,{children:[`
可用的传感器取决于您拥有的 WattTime 订阅类型。您可以通过`,(0,t.jsx)(s.a,{href:"https://www.watttime.org/contact/",rel:"noopener noreferrer",target:"_blank",children:"他们的网站"}),"联系 WattTime 升级您的订阅。"]})}),`




















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"名称"}),(0,t.jsx)(s.th,{children:"订阅级别"}),(0,t.jsx)(s.th,{children:"含义"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Marginal Operating Emissions Rate"}),(0,t.jsx)(s.td,{children:"Pro"}),(0,t.jsx)(s.td,{children:"当前测得的每兆瓦时（MWh）二氧化碳磅数"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Relative Marginal Emissions Intensity"}),(0,t.jsx)(s.td,{children:"All"}),(0,t.jsx)(s.td,{children:"过去两周内观测到的最低（最清洁）与最高 MOER 值之间的百分比"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["您可以在 ",(0,t.jsx)(s.a,{href:"https://docs.watttime.org/",rel:"noopener noreferrer",target:"_blank",children:"WattTime API 文档"}),"和 ",(0,t.jsx)(s.a,{href:"https://watttime.org/solutions/load-shifting/",rel:"noopener noreferrer",target:"_blank",children:"WattTime 解决方案页面"}),"上了解更多关于 WattTime 收集的数据的信息。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwatttime.md"]={toc:[{id:"注册账户",text:"注册账户",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"WattTime",headingTitle:"WattTime",frontmatter:{title:"WattTime",ha_release:2021.1,ha_domain:"watttime",ha_integration_type:"service",ha_category:["Energy"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中设置 WattTime 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 WattTime 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);