"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1sq"],{fp(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l");function n(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"instituto-português-do-mar-e-atmosfera-ipma",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#instituto-português-do-mar-e-atmosfera-ipma",children:"#"}),"Instituto Português do Mar e Atmosfera (IPMA)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"IPMA"})," 集成 使用 ",(0,t.jsx)(s.a,{href:"https://www.ipma.pt/",rel:"noopener noreferrer",target:"_blank",children:"Instituto Português do Mar e Atmosfera"})," 作为当前和预报气象数据的来源。"]}),`
`,(0,t.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`传感器（sensor）
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"您所在地区的火灾风险"}),`
`,(0,t.jsx)(s.li,{children:"您所在地区的紫外线指数"}),`
`,(0,t.jsx)(s.li,{children:"您所在地区的天气警报"}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.li,{children:"天气（weather）（当前状态和预报）"}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 Instituto Português do Mar e Atmosfera (IPMA) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ipma",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ipma",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"Instituto Português do Mar e Atmosfera (IPMA)"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.p,{children:["天气实体提供 ",(0,t.jsx)(s.em,{children:"每小时"}),"（72小时）和 ",(0,t.jsx)(s.em,{children:"每日"}),"（10天）两种预报。"]}),`
`,(0,t.jsxs)(s.h2,{id:"天气警报传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天气警报传感器",children:"#"}),"天气警报传感器"]}),`
`,(0,t.jsxs)(s.p,{children:["天气警报传感器显示您所在地区当前生效的最严重的 IPMA 天气警报。其状态为 ",(0,t.jsx)(s.code,{children:"green"}),"、",(0,t.jsx)(s.code,{children:"yellow"}),"、",(0,t.jsx)(s.code,{children:"orange"})," 或 ",(0,t.jsx)(s.code,{children:"red"})," 之一，其中 ",(0,t.jsx)(s.code,{children:"green"})," 表示当前没有生效的警报。IPMA 已发布但尚未开始的警报不会被纳入考虑。"]}),`
`,(0,t.jsx)(s.p,{children:"当有警报生效时，传感器具有以下属性："}),`

































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"属性"}),(0,t.jsx)(s.th,{children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"awarenessTypeName"})}),(0,t.jsxs)(s.td,{children:["警报类型，例如 ",(0,t.jsx)(s.code,{children:"Precipitação"})," 或 ",(0,t.jsx)(s.code,{children:"Vento"}),"。"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"awarenessLevelID"})}),(0,t.jsx)(s.td,{children:"警报级别。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"text"})}),(0,t.jsx)(s.td,{children:"来自 IPMA 的警报描述。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"startTime"})}),(0,t.jsx)(s.td,{children:"警报开始时间，UTC。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"endTime"})}),(0,t.jsx)(s.td,{children:"警报结束时间，UTC。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:(0,t.jsx)(s.code,{children:"idAreaAviso"})}),(0,t.jsxs)(s.td,{children:["地区的 IPMA 代码，例如 Leiria 的 ",(0,t.jsx)(s.code,{children:"LRA"}),"。"]})]})]})]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fipma.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"天气警报传感器",text:"天气警报传感器",depth:2}],title:"Instituto Português do Mar e Atmosfera (IPMA)",headingTitle:"Instituto Português do Mar e Atmosfera (IPMA)",frontmatter:{title:"Instituto Português do Mar e Atmosfera (IPMA)",ha_release:.72,ha_domain:"ipma",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@dgomes"],ha_platforms:["diagnostics","sensor","weather"],description:"关于如何将 Instituto Português do Mar e Atmosfera 天气状况集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Instituto Português do Mar e Atmosfera 天气状况集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);