"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c0x"],{mZ(e,s,n){n.N(s);var r=n.r("X1"),t=n.r("l"),i=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"GeoNet NZ Quakes"})," 集成 集成让您可以使用新西兰 ",(0,r.jsx)(s.a,{href:"https://www.geonet.org.nz/",rel:"noopener noreferrer",target:"_blank",children:"GeoNet"})," 提供的 GeoJSON 数据源，其中包含过去 7 天内新西兰区域发生的地震信息。它会从数据源中获取事件，并根据与 Home Assistant 位置的距离进行筛选，显示这些事件的信息。"]}),`
`,(0,r.jsxs)(s.p,{children:["实体会随着数据源的每次更新自动生成、更新和删除。每个实体都定义了纬度和经度，会自动显示在默认地图上，或者通过定义来源 ",(0,r.jsx)(s.code,{children:"geonetnz_quakes"})," 显示在地图卡片上。距离作为每个实体的状态提供，并转换为 Home Assistant 中配置的单位（公里或英里）。"]}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[`
  `,(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/geonetnz-quakes-feed-map.png"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"数据每 5 分钟更新一次。"}),`
`,(0,r.jsxs)(i.P,{type:"note",title:"Note",children:[(0,r.jsxs)(s.p,{children:[`
本集成使用的素材根据`,(0,r.jsx)(s.a,{href:"https://creativecommons.org/licenses/by/3.0/nz/",rel:"noopener noreferrer",target:"_blank",children:"知识共享署名 3.0 新西兰许可协议（Creative Commons Attribution 3.0 New Zealand, CC BY 3.0 NZ）"}),"提供。仅出于在 Home Assistant 中展示素材的目的对其进行了修改。更多信息请参阅",(0,r.jsx)(s.a,{href:"https://www.geonet.org.nz/disclaimer",rel:"noopener noreferrer",target:"_blank",children:"创建者的免责声明"}),"和",(0,r.jsx)(s.a,{href:"https://www.geonet.org.nz/policy",rel:"noopener noreferrer",target:"_blank",children:"数据政策"}),"。"]}),(0,r.jsx)(s.p,{children:"我们感谢新西兰 GeoNet 项目及其赞助方 EQC、GNS Science 和 LINZ 提供本集成中使用的数据/图像。"})]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 GeoNet NZ Quakes service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_quakes",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_quakes",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"GeoNet NZ Quakes"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"状态属性",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,r.jsx)(s.p,{children:"除了标准属性之外，每个实体还可以使用以下状态属性："}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"属性"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"latitude"}),(0,r.jsx)(s.td,{children:"地震的纬度。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"longitude"}),(0,r.jsx)(s.td,{children:"地震的经度。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"source"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"geonetnz_quakes"}),"，可与 ",(0,r.jsx)(s.code,{children:"geo_location"})," 自动化触发器配合使用。"]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"external_id"}),(0,r.jsx)(s.td,{children:"数据源中用于标识地震的外部 ID。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"title"}),(0,r.jsx)(s.td,{children:"此条目的标题。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"mmi"}),(0,r.jsx)(s.td,{children:"在新西兰区域内距最近地点计算出的 MMI 震动强度。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"magnitude"}),(0,r.jsx)(s.td,{children:"地震的概算震级。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"depth"}),(0,r.jsx)(s.td,{children:"地震的深度（公里）。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"time"}),(0,r.jsx)(s.td,{children:"地震的发震日期和时间。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"locality"}),(0,r.jsx)(s.td,{children:"到最近地点的距离和方向。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"quality"}),(0,r.jsx)(s.td,{children:"此信息的质量：best、good、caution、deleted。"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"报告的 MMI 可能低于请求的最小 MMI。本集成将请求的 MMI 值传递给数据源，并显示获取到的所有条目，不再按 MMI 进行进一步筛选。"}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"本集成会自动创建一个传感器，显示当前由本集成管理的实体数量。此外，该传感器还具有一些有用的属性，用于指示从数据源获取的数据的时效性。"}),`
`,(0,r.jsxs)(s.p,{className:"img",children:[`
  `,(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/geonetnz-quakes-sensor.png"}),`
`]}),`





































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"属性"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"status"}),(0,r.jsx)(s.td,{children:'上次从数据源更新的状态（"OK" 或 "ERROR"）。'})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"last update"}),(0,r.jsx)(s.td,{children:"上次从数据源更新的时间戳。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"last update successful"}),(0,r.jsx)(s.td,{children:"上次从数据源成功更新的时间戳。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"last timestamp"}),(0,r.jsx)(s.td,{children:"数据源中最新条目的时间戳。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"created"}),(0,r.jsx)(s.td,{children:"上次更新期间创建的实体数量（可选）。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"updated"}),(0,r.jsx)(s.td,{children:"上次更新期间更新的实体数量（可选）。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"removed"}),(0,r.jsx)(s.td,{children:"上次更新期间移除的实体数量（可选）。"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"完整配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整配置",children:"#"}),"完整配置"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"geonetnz_quakes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  radius"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  mmi"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  minimum_magnitude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4.5"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  latitude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" -41.2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  longitude"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 174.7"})]})]})})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeonetnz_quakes.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"状态属性",text:"状态属性",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"完整配置",text:"完整配置",depth:2}],title:"GeoNet NZ Quakes",headingTitle:"",frontmatter:{title:"GeoNet NZ Quakes",ha_release:.98,ha_domain:"geonetnz_quakes",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@exxamalte"],ha_platforms:["diagnostics","geo_location","sensor"],description:"如何将 GeoNet New Zealand Quakes 数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 GeoNet New Zealand Quakes 数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);