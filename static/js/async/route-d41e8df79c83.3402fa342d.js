"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qf"],{KQk(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"hydro-québec-peak-events",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hydro-québec-peak-events",children:"#"}),"Hydro-Québec Peak Events"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Hydro-Québec 峰值事件"}),"集成用于跟踪由加拿大魁北克省电力公司 ",(0,n.jsx)(s.a,{href:"https://www.hydroquebec.com/",rel:"noopener noreferrer",target:"_blank",children:"Hydro-Québec"})," 发布的冬季峰值需求事件（",(0,n.jsx)(s.em,{children:"événements de pointe"}),"）。"]}),`
`,(0,n.jsx)(s.p,{children:"峰值事件发生在魁北克的冬季（12 月 1 日至 3 月 31 日）。当寒冷天气导致电力需求升高时，Hydro-Québec 会发布这些事件。参加了峰值节省优惠（例如冬季信用选项或 Rate Flex D）的用户会在这些事件期间减少用电量，作为回报，他们将获得账单抵扣或更低的费率。此集成公开事件时间表，以便您的自动化能够为峰值事件做好准备并作出响应。例如，您可以在事件开始前预热房屋，并在事件进行期间调低恒温器。"}),`
`,(0,n.jsxs)(s.p,{children:["该集成使用 ",(0,n.jsx)(s.a,{href:"https://www.hydroquebec.com/documents-data/open-data/",rel:"noopener noreferrer",target:"_blank",children:"Hydro-Québec 的公开开放数据"}),"。它不会连接到您的 Hydro-Québec 账户，也不需要任何凭据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Hydro-Québec Peak Events service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hydroquebec_peak",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hydroquebec_peak",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Hydro-Québec Peak Events"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Offer"})}),"：您所参加的 Hydro-Québec 峰值节省优惠。该列表从 Hydro-Québec 开放数据中获取当前季度的数据，包括住宅和商业优惠。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"要跟踪多个优惠，请再次添加该集成并选择另一个优惠。每个已配置的优惠都会显示为独立的设备，并拥有自己的一组实体。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"对于每个已配置的优惠，该集成提供以下实体。事件由 Hydro-Québec 在发生前几小时发布，通常是前一天。"}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"峰值事件进行中"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当峰值事件正在进行时为开启。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"今日上午峰值事件"}),"和",(0,n.jsx)(s.strong,{children:"今日下午峰值事件"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当今天安排了上午或下午的峰值事件时为开启。适用于具有固定事件时间窗口的住宅优惠，此类优惠中每天变化的只是是否发生事件。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"明日上午峰值事件"}),"和",(0,n.jsx)(s.strong,{children:"明日下午峰值事件"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当明天安排了上午或下午的峰值事件时为开启。例如，您可以在晚上决定是否在夜间为汽车充电或提前预热。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"峰值事件开始"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：正在进行的峰值事件或下一个即将发生事件的开始时间。当没有安排事件时，状态为 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"峰值事件结束"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：正在进行的峰值事件或下一个即将发生事件的结束时间。当没有安排事件时，状态为 ",(0,n.jsx)(s.code,{children:"unknown"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"hydro-québec-峰值事件自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hydro-québec-峰值事件自动化示例",children:"#"}),"Hydro-Québec 峰值事件自动化示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化在峰值事件前后运行动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在峰值事件前后运行动作",children:"#"}),"自动化：在峰值事件前后运行动作"]}),`
`,(0,n.jsx)(s.p,{children:"此蓝图在三个时刻运行动作：峰值事件开始前的可配置时间、事件开始时以及事件结束时。例如，自动化可以在事件开始前预热房屋，在事件开始时调低恒温器，并在事件结束时恢复正常温度。Hydro-Québec 建议在事件开始前约两小时进行预热。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 15 分钟轮询一次 Hydro-Québec 的开放数据。在两次更新之间，当事件开始或结束时以及午夜时分，实体也会自动刷新，以确保信息保持最新。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"事件的可用性、时间和提前期完全由 Hydro-Québec 决定。该集成按发布的数据进行显示。在冬季（12 月至 3 月）之外，大多数优惠不会发布任何事件。"}),`
`,(0,n.jsx)(s.li,{children:"此集成仅涵盖 Hydro-Québec 峰值事件。它与 Hilo 需求响应计划无关，后者是一项独立的服务，有自己的资格要求和时间安排。"}),`
`,(0,n.jsx)(s.li,{children:"该集成仅提供事件时间表。它不会报告您的用电量或您获得的抵扣；这些信息可在您的 Hydro-Québec 账户中查看。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhydroquebec_peak.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"hydro-québec-峰值事件自动化示例",text:"Hydro-Québec 峰值事件自动化示例",depth:2},{id:"自动化在峰值事件前后运行动作",text:"自动化：在峰值事件前后运行动作",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Hydro-Québec Peak Events",headingTitle:"Hydro-Québec Peak Events",frontmatter:{title:"Hydro-Québec Peak Events",ha_release:2026.11,ha_domain:"hydroquebec_peak",related:[{url:"https://www.hydroquebec.com/residential/energy-wise/offers-to-save-this-winter/"},{title:"Hydro-Québec 冬季节省优惠"},{url:"https://www.hydroquebec.com/documents-data/open-data/"},{title:"Hydro-Québec 开放数据"},{url:"https://donnees.hydroquebec.com/explore/dataset/evenements-pointe/information/"},{title:"峰值需求事件 – 冬季数据集"}],ha_integration_type:"service",ha_category:["Energy prices"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@Beat-YT"],ha_platforms:["binary_sensor","sensor"],description:"将 Hydro-Québec 峰值事件集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Hydro-Québec 峰值事件集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);