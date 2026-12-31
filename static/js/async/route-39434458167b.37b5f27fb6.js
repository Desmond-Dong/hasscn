"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n69"],{z77(s,e,r){r.N(e);var t=r.r("X1"),n=r.r("l"),i=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"global-disaster-alert-and-coordination-system-gdacs",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#global-disaster-alert-and-coordination-system-gdacs",children:"#"}),"Global Disaster Alert and Coordination System (GDACS)"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.strong,{children:"GDACS"})," 集成 集成让您可以使用由 ",(0,t.jsx)(e.a,{href:"https://www.gdacs.org/",rel:"noopener noreferrer",target:"_blank",children:"GDACS"}),` 提供的 GeoRSS 信息源，其中包含全球重大干旱、地震、洪水、热带气旋、海啸和火山活动的信息。
它会从信息源获取警报，并根据与 Home Assistant 位置的距离进行筛选后显示这些警报的信息。
筛选条件在配置中设置，包括类别、半径（公里或英里，取决于 Home Assistant 中设置的单位系统）、纬度和经度。`]}),`
`,(0,t.jsxs)(e.p,{children:["实体会随着信息源的每次更新自动生成、更新和删除。每个实体都定义了纬度和经度，会自动显示在默认地图上，或者通过定义来源 ",(0,t.jsx)(e.code,{children:"gdacs"})," 显示在地图卡片上。距离作为每个实体的状态提供，并转换为所配置的单位系统（公里或英里）。"]}),`
`,(0,t.jsxs)(e.p,{className:"img",children:[`
  `,(0,t.jsx)(e.img,{src:"/home-assistant/images/screenshots/gdacs-alerts-feed-map.png"}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"数据每 5 分钟更新一次。"}),`
`,(0,t.jsx)(i.P,{type:"note",title:"Note",children:(0,t.jsxs)(e.p,{children:[`
本集成使用的资料由`,(0,t.jsx)(e.a,{href:"https://www.gdacs.org/",rel:"noopener noreferrer",target:"_blank",children:"全球灾害预警与协调系统（GDACS）"}),"——联合国与欧盟委员会之间的合作框架——根据 ",(0,t.jsx)(e.a,{href:"https://creativecommons.org/licenses/by/4.0/",rel:"noopener noreferrer",target:"_blank",children:"Creative Commons Attribution 4.0 International (CC BY 4.0) 许可协议"}),`提供。
这些资料仅为了在 Home Assistant 中展示而进行了修改。
更多信息请参阅`,(0,t.jsx)(e.a,{href:"https://www.gdacs.org/About/termofuse.aspx",rel:"noopener noreferrer",target:"_blank",children:"创建者的免责声明和使用条款"}),"。"]})}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Global Disaster Alert and Coordination System (GDACS) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gdacs",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["转到 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:[`在右下角，选择
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=gdacs",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Global Disaster Alert and Coordination System (GDACS)"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"状态属性",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,t.jsx)(e.p,{children:"除了标准属性之外，每个实体还可以使用以下状态属性："}),`





































































`,(0,t.jsxs)(e.table,{children:[(0,t.jsx)(e.thead,{children:(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.th,{children:"属性"}),(0,t.jsx)(e.th,{children:"描述"})]})}),(0,t.jsxs)(e.tbody,{children:[(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"latitude"}),(0,t.jsx)(e.td,{children:"警报位置的纬度。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"longitude"}),(0,t.jsx)(e.td,{children:"警报位置的经度。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"source"}),(0,t.jsxs)(e.td,{children:[(0,t.jsx)(e.code,{children:"gdacs"}),"，可与 ",(0,t.jsx)(e.code,{children:"geo_location"})," 自动化触发器配合使用。"]})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"external_id"}),(0,t.jsx)(e.td,{children:"信息源中用于标识警报的外部 ID。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"title"}),(0,t.jsx)(e.td,{children:"此条目的标题。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"description"}),(0,t.jsx)(e.td,{children:"此条目的描述。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"event type"}),(0,t.jsx)(e.td,{children:"此警报对应的事件类型（干旱、地震、洪水、热带气旋、海啸、火山）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"alert level"}),(0,t.jsx)(e.td,{children:"警报级别（红色、橙色、绿色）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"country"}),(0,t.jsx)(e.td,{children:"警报适用的国家。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"duration in week"}),(0,t.jsx)(e.td,{children:"警报持续的整周数（仅在超过一周时显示）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"from date"}),(0,t.jsx)(e.td,{children:"此警报开始的日期和时间。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"to date"}),(0,t.jsx)(e.td,{children:"此警报结束的日期和时间（如果仍在进行中则为当前时间）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"population"}),(0,t.jsx)(e.td,{children:"受影响人口。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"severity"}),(0,t.jsx)(e.td,{children:"警报的严重程度。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"vulnerability"}),(0,t.jsx)(e.td,{children:"脆弱性评分（文本或数字）。"})]})]})]}),`
`,(0,t.jsx)(e.p,{children:"某些属性值取决于具体情境，不同事件类型之间的值可能无法直接比较。"}),`
`,(0,t.jsxs)(e.h2,{id:"传感器",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(e.p,{children:"本集成会自动创建一个传感器，显示当前由本集成管理的实体数量。此外，该传感器还具有一些实用的属性，用于指示从信息源获取的数据的时效性。"}),`
`,(0,t.jsxs)(e.p,{className:"img",children:[`
  `,(0,t.jsx)(e.img,{src:"/home-assistant/images/screenshots/gdacs-alerts-sensor.png"}),`
`]}),`





































`,(0,t.jsxs)(e.table,{children:[(0,t.jsx)(e.thead,{children:(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.th,{children:"属性"}),(0,t.jsx)(e.th,{children:"描述"})]})}),(0,t.jsxs)(e.tbody,{children:[(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"status"}),(0,t.jsx)(e.td,{children:'上次从信息源更新的状态（"OK" 或 "ERROR"）。'})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"last update"}),(0,t.jsx)(e.td,{children:"上次从信息源更新的时间戳。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"last update successful"}),(0,t.jsx)(e.td,{children:"上次从信息源成功更新的时间戳。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"last timestamp"}),(0,t.jsx)(e.td,{children:"信息源中最新条目的时间戳。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"created"}),(0,t.jsx)(e.td,{children:"上次更新期间创建的实体数量（可选）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"updated"}),(0,t.jsx)(e.td,{children:"上次更新期间更新的实体数量（可选）。"})]}),(0,t.jsxs)(e.tr,{children:[(0,t.jsx)(e.td,{children:"removed"}),(0,t.jsx)(e.td,{children:"上次更新期间移除的实体数量（可选）。"})]})]})]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgdacs.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"状态属性",text:"状态属性",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Global Disaster Alert and Coordination System (GDACS)",headingTitle:"Global Disaster Alert and Coordination System (GDACS)",frontmatter:{title:"Global Disaster Alert and Coordination System (GDACS)",ha_release:.106,ha_domain:"gdacs",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@exxamalte"],ha_platforms:["diagnostics","geo_location","sensor"],description:"将全球灾害预警与协调系统（GDACS）信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将全球灾害预警与协调系统（GDACS）信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);