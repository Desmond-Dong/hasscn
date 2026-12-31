"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hj"],{mkB(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l");function n(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"dsmr-reader",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dsmr-reader",children:"#"}),"DSMR Reader"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"DSMR Reader"})," 集成 集成允许您轻松添加 ",(0,t.jsx)(s.a,{href:"https://dsmr-reader.readthedocs.io/en/latest/",rel:"noopener noreferrer",target:"_blank",children:"DSMR Reader"}),"（Dutch Smart Meter Requirements Reader）发布到 MQTT 的所有传感器。它会为 MQTT 主题中的每个字段添加一个单独的传感器，命名为 ",(0,t.jsx)(s.code,{children:"sensor_dsmr_<mqtt_topic>"}),"。"]}),`
`,(0,t.jsxs)(s.h2,{id:"前提条件",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsx)(s.p,{children:"要使用此 DSMR Reader 传感器集成，您需要有一个正在运行的 DSMR Reader 实例，以及一个用于发送传感器数据的 MQTT 代理（broker）。"}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsx)(s.li,{children:"如果尚未添加，请在 Home Assistant 中添加 MQTT 代理集成"}),`
`,(0,t.jsx)(s.li,{children:"在 DSMR Reader 应用程序中配置 MQTT 代理"}),`
`,(0,t.jsxs)(s.li,{children:[`在 DSMR Reader 管理页面中启用以下数据源，并使用默认映射：
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Day consumption（每日消耗）：Split topic"}),`
`,(0,t.jsx)(s.li,{children:"Gas consumption（燃气消耗）：Split topic"}),`
`,(0,t.jsx)(s.li,{children:"Meter Statistics（电表统计）：Split topic"}),`
`,(0,t.jsx)(s.li,{children:"Quarter-hour peak consumption（一刻钟峰值消耗）：Split topic"}),`
`,(0,t.jsx)(s.li,{children:"Telegram：Split topic"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 DSMR Reader device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr_reader",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dsmr_reader",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"DSMR Reader"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置能源仪表盘",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置能源仪表盘",children:"#"}),"配置能源仪表盘"]}),`
`,(0,t.jsx)(s.p,{children:"最建议的做法是不要使用“total”和“daily”数据源。常规的“reading”传感器为 Home Assistant 提供最稳定的数据来源。这些 MQTT 值属于 DSMR Reader 中“Telegram: Split topic”的 MQTT 值的一部分，因此请确保启用它们。"}),`





















`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{children:"部分"}),(0,t.jsx)(s.th,{children:"需要配置的传感器"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"电网消耗"}),(0,t.jsx)(s.td,{children:"Low tariff usage、High tariff usage"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"回馈电网"}),(0,t.jsx)(s.td,{children:"Low tariff returned、High tariff returned"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{children:"燃气消耗"}),(0,t.jsx)(s.td,{children:"Gas meter usage"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"与-dsmr-集成的区别",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与-dsmr-集成的区别",children:"#"}),"与 DSMR 集成的区别"]}),`
`,(0,t.jsxs)(s.p,{children:["此集成依赖于已有的 DSMR Reader 应用程序设置。它处理由 MQTT 发布功能触发的事件，以在 Home Assistant 中创建传感器实体。此集成使用发布在 MQTT 代理上的数据，无论该应用程序是如何安装或安装在哪里。相比之下，",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/dsmr/index.html",children:"DSMR"})," 集成直接在 Home Assistant 内连接智能电表，不使用 DSMR Reader 应用程序。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdsmr_reader.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置能源仪表盘",text:"配置能源仪表盘",depth:2},{id:"与-dsmr-集成的区别",text:"与 DSMR 集成的区别",depth:2}],title:"DSMR Reader",headingTitle:"DSMR Reader",frontmatter:{title:"DSMR Reader",ha_release:.103,ha_domain:"dsmr_reader",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@sorted-bits","@glodenox","@erwindouna"],ha_platforms:["diagnostics","sensor"],description:"关于如何集成 DSMR Reader 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何集成 DSMR Reader 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);