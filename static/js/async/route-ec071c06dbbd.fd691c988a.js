"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9fe"],{vlr(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l");function i(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"world-air-quality-index-waqi",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#world-air-quality-index-waqi",children:"#"}),"World Air Quality Index (WAQI)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"世界空气质量指数（WAQI）"}),"集成将查询",(0,t.jsx)(s.a,{href:"https://aqicn.org/city/beijing/",rel:"noopener noreferrer",target:"_blank",children:"世界空气质量指数"}),"服务，以检查一组特定地点的 AQI 值。生成的指数将作为传感器输出添加到 Home Assistant 中。"]}),`
`,(0,t.jsxs)(s.h2,{id:"设置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,t.jsxs)(s.p,{children:["此传感器需要 API 令牌。请在 ",(0,t.jsx)(s.a,{href:"https://aqicn.org/data-platform/token/#/",rel:"noopener noreferrer",target:"_blank",children:"AQICN API 令牌"}),"获取。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 World Air Quality Index (WAQI) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=waqi",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=waqi",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"World Air Quality Index (WAQI)"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"报告的数值是该地点的整体空气质量指数。该指数的数值可解释如下："}),`








































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"AQI"}),(0,t.jsx)(s.th,{style:{textAlign:"center"},children:"状态"}),(0,t.jsx)(s.th,{children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"0 - 50"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"优"})}),(0,t.jsx)(s.td,{children:"空气质量被认为令人满意，空气污染几乎不构成风险或没有风险"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"51 - 100"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"良"})}),(0,t.jsx)(s.td,{children:"空气质量可以接受；然而，对于极少数对空气污染异常敏感的人群，某些污染物可能会带来中等程度的健康隐患"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"101 - 150"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"对敏感人群不健康"})}),(0,t.jsx)(s.td,{children:"敏感群体的成员可能会出现健康影响。一般公众不太可能受到影响"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"151 - 200"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"不健康"})}),(0,t.jsx)(s.td,{children:"所有人都可能开始出现健康影响；敏感群体的成员可能会出现更严重的健康影响"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"201 - 300"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"非常不健康"})}),(0,t.jsx)(s.td,{children:"紧急状况的健康警告。全体人群都更有可能受到影响"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"301+"}),(0,t.jsx)(s.td,{style:{textAlign:"center"},children:(0,t.jsx)(s.strong,{children:"危险"})}),(0,t.jsx)(s.td,{children:"健康警报：所有人都可能出现更严重的健康影响"})]})]})]}),`
`,(0,t.jsxs)(s.p,{children:["有关 AQI 的更多信息，请参阅 ",(0,t.jsx)(s.a,{href:"https://www.airnow.gov/aqi/aqi-basics/",rel:"noopener noreferrer",target:"_blank",children:"EPA 的 AirNOW 网站"}),"。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwaqi.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2}],title:"World Air Quality Index (WAQI)",headingTitle:"World Air Quality Index (WAQI)",frontmatter:{title:"World Air Quality Index (WAQI)",ha_release:.34,ha_domain:"waqi",ha_integration_type:"service",ha_category:["Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中设置世界空气质量指数（World Air Quality Index）传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置世界空气质量指数（World Air Quality Index）传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);