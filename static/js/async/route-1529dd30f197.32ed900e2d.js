"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["b"],{ApH(e,s,t){t.N(s);var n=t.r("X1"),r=t.r("l"),i=t.r("A");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"geonet-nz-volcano",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#geonet-nz-volcano",children:"#"}),"GeoNet NZ Volcano"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"GeoNet NZ Volcano"})," 集成允许您使用新西兰 ",(0,n.jsx)(s.a,{href:"https://www.geonet.org.nz/",rel:"noopener noreferrer",target:"_blank",children:"GeoNet"}),` 提供的 GeoJSON 信息源，其中包含新西兰地区火山的相关信息。
它会根据与 Home Assistant 位置的距离进行筛选，显示这些火山的信息。`]}),`
`,(0,n.jsxs)(s.p,{children:["实体（entity）会在每次从信息源更新时自动生成并更新。每个实体将",(0,n.jsx)(s.a,{href:"https://www.geonet.org.nz/about/volcano/val",rel:"noopener noreferrer",target:"_blank",children:"火山警报级别"}),"定义为其状态。火山的纬度和经度作为属性（attribute）包含在内，以便自动显示在默认地图上。"]}),`
`,(0,n.jsx)(s.p,{children:"数据每 5 分钟更新一次。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/geonetnz_volcano/map.png"}),`
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
  `,(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/geonetnz_volcano/sensor.png"}),`
`]}),`
`,(0,n.jsxs)(i.P,{type:"note",title:"Note",children:[(0,n.jsxs)(s.p,{children:[`
本集成所使用的素材根据`,(0,n.jsx)(s.a,{href:"http://creativecommons.org/licenses/by/3.0/nz/",rel:"noopener noreferrer",target:"_blank",children:"知识共享署名 3.0 新西兰许可协议（Creative Commons Attribution 3.0 New Zealand, CC BY 3.0 NZ）"}),`提供。
对其进行修改仅出于在 Home Assistant 中展示该素材的目的。
更多信息请参阅`,(0,n.jsx)(s.a,{href:"https://www.geonet.org.nz/disclaimer",rel:"noopener noreferrer",target:"_blank",children:"创作者的免责声明"}),"和",(0,n.jsx)(s.a,{href:"https://www.geonet.org.nz/policy",rel:"noopener noreferrer",target:"_blank",children:"数据政策"}),"。"]}),(0,n.jsx)(s.p,{children:"我们感谢新西兰 GeoNet 项目及其赞助方 EQC、GNS Science 和 LINZ 为本集成提供的数据/图像。"})]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 GeoNet NZ Volcano service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_volcano",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=geonetnz_volcano",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"GeoNet NZ Volcano"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"状态属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态属性",children:"#"}),"状态属性"]}),`
`,(0,n.jsx)(s.p,{children:"除了标准属性之外，每个实体还可以使用以下状态属性："}),`









































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"latitude"}),(0,n.jsx)(s.td,{children:"火山的纬度。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"longitude"}),(0,n.jsx)(s.td,{children:"火山的经度。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"external_id"}),(0,n.jsx)(s.td,{children:"信息源中用于标识火山的外部 ID。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"activity"}),(0,n.jsx)(s.td,{children:"火山活动。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"hazards"}),(0,n.jsx)(s.td,{children:"最可能发生的灾害。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"distance"}),(0,n.jsx)(s.td,{children:"到 Home Assistant 位置的距离（单位为公里或英里）。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"last update"}),(0,n.jsx)(s.td,{children:"上次从信息源更新的时间戳。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"last update successful"}),(0,n.jsx)(s.td,{children:"上次从信息源成功更新的时间戳。"})]})]})]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgeonetnz_volcano.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"状态属性",text:"状态属性",depth:2}],title:"GeoNet NZ Volcano",headingTitle:"GeoNet NZ Volcano",frontmatter:{title:"GeoNet NZ Volcano",ha_release:.103,ha_domain:"geonetnz_volcano",ha_integration_type:"service",ha_category:["Public warnings"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@exxamalte"],ha_platforms:["sensor"],description:"如何将 GeoNet 新西兰火山警报级别信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 GeoNet 新西兰火山警报级别信息源集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);