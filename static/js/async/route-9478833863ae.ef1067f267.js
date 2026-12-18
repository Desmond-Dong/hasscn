"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qqk"],{qr9(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"elvia",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#elvia",children:"#"}),"Elvia"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Elvia"}),` 集成 将导入您的历史电网用电数据。
只要电网由 Elvia 运营，无论您订阅的是哪家供应商，都可以使用 Elvia 集成。如果您不确定这是否适用于您，请登录 `,(0,r.jsx)(s.a,{href:"https://www.elvia.no/logg-inn/",rel:"noopener noreferrer",target:"_blank",children:"Min side"})," 进行检查。如果您在那里能看到电表，就可以使用它。"]}),`
`,(0,r.jsxs)(s.p,{children:["与大多数其他集成不同，此集成不提供任何实体（entity）。导入的数据可以在",(0,r.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"和 ",(0,r.jsx)(s.a,{href:"/home-assistant/dashboards/statistics-graph/index.html",children:"statistics-graph 卡片"}),"中使用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"要使用此集成，您需要创建一个 API 令牌（token）。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["首先登录您的 ",(0,r.jsx)(s.a,{href:"https://www.elvia.no/logg-inn/",rel:"noopener noreferrer",target:"_blank",children:"Min side"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"登录后，选择您的主账户（通常是带有您名字的那个）。"}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Tilganger"})," 标签页。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Tilgang til data"})," 部分下，选择 ",(0,r.jsx)(s.strong,{children:"Opprett token for målerverdier i API"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在对话框中，选择您要为其导入数值的电表（",(0,r.jsx)(s.a,{href:"#multiple-meters-for-a-single-api-token",children:"关于多个电表的说明见下文"}),'），为其命名（例如 "Home Assistant integrasjon"），然后使用 ',(0,r.jsx)(s.strong,{children:"Opprett"})," 按钮创建您的令牌。"]}),`
`,(0,r.jsx)(s.li,{children:"复制对话框中显示的令牌，并将其粘贴到集成配置中。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Elvia service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=elvia",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=elvia",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Elvia"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,r.jsx)(s.p,{children:`此集成每小时会获取一次新数据。
首次运行时，将导入过去三年的数据。`}),`
`,(0,r.jsxs)(s.p,{children:["此集成计划每小时更新一次，因此与 ",(0,r.jsx)(s.a,{href:"https://www.elvia.no/logg-inn/",rel:"noopener noreferrer",target:"_blank",children:"Min side"})," 和 Elvia 的移动应用相比，您在 Home Assistant 中看到更新数据时会有些延迟。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您对实时监控感兴趣，那么此集成不适合您。在这种情况下，您需要使用像 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/tibber/index.html",children:"Tibber"})," 这样的实时计量集成。"]}),`
`,(0,r.jsxs)(s.h2,{id:"单个-api-令牌对应多个电表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#单个-api-令牌对应多个电表",children:"#"}),"单个 API 令牌对应多个电表"]}),`
`,(0,r.jsx)(s.p,{children:`虽然您在创建令牌时可以选择多个电表，但此集成每次配置只允许使用 1 个电表。
因此，如果您将同一个令牌用于多个电表，则必须多次添加此集成，并在每次添加时选择不同的电表。`})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Felvia.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"更新",text:"更新",depth:2},{id:"单个-api-令牌对应多个电表",text:"单个 API 令牌对应多个电表",depth:2}],title:"Elvia",headingTitle:"Elvia",frontmatter:{title:"Elvia",ha_release:2024.2,ha_domain:"elvia",ha_integration_type:"service",ha_category:["Meters & monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@ludeeus"],description:"Elvia 集成的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Elvia 集成的文档。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);