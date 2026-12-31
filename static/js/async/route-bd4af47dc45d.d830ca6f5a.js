"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zrs"],{ErA(e,s,t){t.N(s);var n=t.r("X1"),r=t.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"geojson",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#geojson",children:"#"}),"GeoJSON"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"GeoJSON"}),` 集成允许您从 GeoJSON 数据源中摄取事件。它会从数据源中检索事件，并显示按与 Home Assistant 位置的距离过滤后的事件信息。
GeoJSON 数据源中的所有条目都必须定义一个 `,(0,n.jsx)(s.code,{children:"geometry"}),"，通常是一个包含地理坐标的点或多边形。此外，该平台会在条目的 ",(0,n.jsx)(s.code,{children:"properties"})," 中查找 ",(0,n.jsx)(s.code,{children:"title"})," 键，并将其用作实体的名称。"]}),`
`,(0,n.jsx)(s.p,{children:"每次从 GeoJSON 数据源更新时，实体都会自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态。"}),`
`,(0,n.jsx)(s.p,{children:"数据每 5 分钟更新一次。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 GeoJSON service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geo_json_events",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geo_json_events",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"GeoJSON"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"状态属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,n.jsx)(s.p,{children:"除了标准属性之外，每个实体还可以使用以下状态属性："}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"latitude"}),(0,n.jsx)(s.td,{children:"事件的纬度。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"longitude"}),(0,n.jsx)(s.td,{children:"事件的经度。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"source"}),(0,n.jsxs)(s.td,{children:[(0,n.jsx)(s.code,{children:"geo_json_events"}),"，可与 ",(0,n.jsx)(s.code,{children:"geo_location"})," 自动化触发器配合使用。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"external_id"}),(0,n.jsx)(s.td,{children:"数据源中用于标识该事件的外部 ID。"})]})]})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeo_json_events.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"状态属性",text:"状态属性",depth:2}],title:"GeoJSON",headingTitle:"GeoJSON",frontmatter:{title:"GeoJSON",ha_release:.79,ha_domain:"geo_json_events",ha_integration_type:"service",ha_category:["Web & data connectors","Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@exxamalte"],ha_platforms:["geo_location"],description:"关于如何将 GeoJSON 数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 GeoJSON 数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);