"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["r1q"],{ooD(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"geosphere-austria",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#geosphere-austria",children:"#"}),"GeoSphere Austria"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"GeoSphere Austria"})," 集成 使用奥地利气象服务 ",(0,t.jsx)(s.a,{href:"https://www.geosphere.at",rel:"noopener noreferrer",target:"_blank",children:"GeoSphere Austria"})," 发布的气象数据。"]}),`
`,(0,t.jsxs)(s.p,{children:["通过此集成（integration），可以获取奥地利境内多达 228 个不同 GeoSphere 气象站的数据。该集成使用 ",(0,t.jsx)(s.a,{href:"https://dataset.api.hub.geosphere.at/v1/docs/index.html",rel:"noopener noreferrer",target:"_blank",children:"datahub-api"}),"。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 GeoSphere Austria service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zamg",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zamg",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"GeoSphere Austria"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:"天气（Weather）"})," - 显示当前温度、湿度、气压和风速，但不支持天气状况（conditions），而这是 ",(0,t.jsx)(s.code,{children:"weather"})," 平台的一项关键功能。"]}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.a,{href:"#sensor",children:"传感器"})})}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(s.p,{children:"此集成提供以下传感器："}),`





































































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"名称"}),(0,t.jsx)(s.th,{children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Temperature"}),(0,t.jsx)(s.td,{children:"温度，单位 °C"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Temperature Average"}),(0,t.jsx)(s.td,{children:"平均温度，单位 °C"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Humidity"}),(0,t.jsx)(s.td,{children:"湿度，单位 %"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Dew Point"}),(0,t.jsx)(s.td,{children:"露点，单位 °C"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Dew Point Average"}),(0,t.jsx)(s.td,{children:"平均露点，单位 °C"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Pressure"}),(0,t.jsx)(s.td,{children:"站点气压，单位 hPa"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Pressure at Sea Level"}),(0,t.jsx)(s.td,{children:"海平面气压，单位 hPa"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Wind Speed"}),(0,t.jsx)(s.td,{children:"风速，单位 km/h"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Top Wind Speed"}),(0,t.jsx)(s.td,{children:"最大风速，单位 km/h"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Wind Bearing"}),(0,t.jsx)(s.td,{children:"风向，单位 °"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Top Wind Bearing"}),(0,t.jsx)(s.td,{children:"最大风速时的风向，单位 °"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Sun Last 10 Minutes"}),(0,t.jsx)(s.td,{children:"过去 10 分钟的日照时长，单位 秒"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Precipitation"}),(0,t.jsx)(s.td,{children:"降水量，单位 mm"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Snow"}),(0,t.jsx)(s.td,{children:"积雪，单位 cm"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"Global Radiation"}),(0,t.jsx)(s.td,{children:"过去 10 分钟的总辐射，单位 W/m²"})]})]})]}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsx)(s.p,{children:`
并非每个气象站都支持所有传感器。`})})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzamg.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"GeoSphere Austria",headingTitle:"GeoSphere Austria",frontmatter:{title:"GeoSphere Austria",ha_release:.35,ha_domain:"zamg",ha_integration_type:"service",ha_category:["Weather & alerts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@killer0071234"],ha_platforms:["sensor","weather"],description:"在 Home Assistant 中集成 GeoSphere Austria（前身为 ZAMG）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 GeoSphere Austria（前身为 ZAMG）的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);