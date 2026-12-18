"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xef"],{QYl(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",img:"img",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"美国地质调查局地震灾害计划（U.S. Geological Survey Earthquake Hazards，USGS）"}),"集成可让您集成由",(0,n.jsx)(e.a,{href:"https://earthquake.usgs.gov/",rel:"noopener noreferrer",target:"_blank",children:"美国地质调查局"}),"提供的 GeoJSON 数据源，其中包含地震等地震事件的信息。它会从数据源中获取事件，并根据与 Home Assistant 所在位置的距离进行筛选，显示这些事件的信息。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/usgs-earthquake-hazards-program-feed-entities.png"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"实体（entity）会在每次从数据源更新时自动生成、更新和删除。每个实体都定义了纬度和经度，并会自动显示在地图上。以公里为单位的距离可作为每个实体的状态（state）获取。"}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/screenshots/usgs-earthquake-hazards-program-feed-map.png"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"数据每 5 分钟更新一次。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(e.p,{children:["要集成美国地质调查局地震灾害计划数据源，请将以下几行添加到您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"geo_location"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" usgs_earthquakes_feed"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    feed_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "past_day_all_earthquakes"'})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"feed_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 美国地质调查局地震灾害计划提供 20 个涵盖不同时间范围和震级的数据源。您必须从下面列出的数据源类型中选择一个。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"minimum_magnitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的地震的最小震级。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.0"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"radius"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 以 Home Assistant 坐标为中心、以公里为单位的半径范围，该范围内的地震事件将被包含。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50.0"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"latitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 作为事件考虑范围中心的坐标的纬度。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在您的 `configuration.yaml` 中定义的纬度"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"longitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 作为事件考虑范围中心的坐标的经度。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在您的 `configuration.yaml` 中定义的经度"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"支持的数据源类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的数据源类型",children:"#"}),"支持的数据源类型"]}),`

























































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"描述"}),(0,n.jsx)(e.th,{children:"数据源类型"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一小时 - 显著地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_hour_significant_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一小时 - M4.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_hour_m45_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一小时 - M2.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_hour_m25_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一小时 - M1.0+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_hour_m10_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一小时 - 所有地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_hour_all_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一天 - 显著地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_day_significant_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一天 - M4.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_day_m45_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一天 - M2.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_day_m25_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一天 - M1.0+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_day_m10_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去一天 - 所有地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_day_all_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 7 天 - 显著地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_week_significant_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 7 天 - M4.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_week_m45_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 7 天 - M2.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_week_m25_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 7 天 - M1.0+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_week_m10_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 7 天 - 所有地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_week_all_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 30 天 - 显著地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_month_significant_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 30 天 - M4.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_month_m45_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 30 天 - M2.5+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_month_m25_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 30 天 - M1.0+ 地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_month_m10_earthquakes"})})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"过去 30 天 - 所有地震"}),(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"past_month_all_earthquakes"})})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"状态属性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,n.jsx)(e.p,{children:"除了标准属性之外，每个实体还可以使用以下状态属性："}),`

















































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"属性"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"latitude"}),(0,n.jsx)(e.td,{children:"地震的纬度。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"longitude"}),(0,n.jsx)(e.td,{children:"地震的经度。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"source"}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.code,{children:"usgs_earthquakes_feed"}),"，可与 ",(0,n.jsx)(e.code,{children:"geo_location"})," 自动化触发器配合使用。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"external_id"}),(0,n.jsx)(e.td,{children:"数据源中用于标识该地震的外部 ID。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"place"}),(0,n.jsx)(e.td,{children:"事件附近命名地理区域的文字描述。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"magnitude"}),(0,n.jsx)(e.td,{children:"报告的地震震级。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"time"}),(0,n.jsx)(e.td,{children:"该事件发生的日期和时间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"updated"}),(0,n.jsx)(e.td,{children:"该事件最近一次更新的日期和时间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"status"}),(0,n.jsx)(e.td,{children:'表示该事件是否已经过人工审核："automatic"（自动）、"reviewed"（已审核）、"deleted"（已删除）'})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:"type"}),(0,n.jsx)(e.td,{children:'地震事件的类型："earthquake"（地震）或 "quarry"（采石场爆破）。'})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"完整配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#完整配置",children:"#"}),"完整配置"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"geo_location"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" usgs_earthquakes_feed"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    feed_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "past_month_all_earthquakes"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    radius"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    minimum_magnitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.0"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    latitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 35.899722"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    longitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" -120.432778"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"卡片示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片示例",children:"#"}),"卡片示例"]}),`
`,(0,n.jsxs)(e.p,{children:["假设您使用 ",(0,n.jsx)(e.code,{children:"feed_type: past_week_all_earthquakes"})," 配置了此服务，您可以在仪表盘中使用以下卡片创建相应的地图卡片："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"geo_location_sources"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"usgs_earthquakes_feed"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"zone.home"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Nearby Earthquakes Last Week"})]})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fusgs_earthquakes_feed.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的数据源类型",text:"支持的数据源类型",depth:3},{id:"状态属性",text:"状态属性",depth:2},{id:"完整配置",text:"完整配置",depth:2},{id:"卡片示例",text:"卡片示例",depth:2}],title:"U.S. Geological Survey Earthquake Hazards (USGS)",headingTitle:"",frontmatter:{title:"U.S. Geological Survey Earthquake Hazards (USGS)",ha_release:.84,ha_domain:"usgs_earthquakes_feed",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_quality_scale:"legacy",ha_codeowners:["@exxamalte"],ha_platforms:["geo_location"],description:"将美国地质调查局地震灾害计划（U.S. Geological Survey Earthquake Hazards Program）数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将美国地质调查局地震灾害计划（U.S. Geological Survey Earthquake Hazards Program）数据源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);