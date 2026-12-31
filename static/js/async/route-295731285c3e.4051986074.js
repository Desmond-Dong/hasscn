"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o1w"],{Gm(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"p1-monitor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#p1-monitor",children:"#"}),"P1 Monitor"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"P1 Monitor"})," 集成 集成允许您从 ",(0,i.jsx)(e.a,{href:"https://www.ztatz.nl/p1-monitor/",rel:"noopener noreferrer",target:"_blank",children:"P1 Monitor"})," 设备收集数据并在 Home Assistant 中使用。"]}),`
`,(0,i.jsx)(e.p,{children:"P1 Monitor 是一款可以安装在 Raspberry Pi 或其他基于 Linux 的系统上的软件。它通过串口（P1）读取智能电表的数据，例如您的用电量，也包括燃气表或水表的数据。"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
如果您使用的不是 `,(0,i.jsx)(e.strong,{children:"P1 Monitor"})," 软件，您可能要找的是 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/dsmr/index.html",children:"DSMR Smart Meter"})," 集成，它可以直接连接兼容 DSMR 的智能电表。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 P1 Monitor device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=p1_monitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=p1_monitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"P1 Monitor"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：您的 P1 Monitor 实例的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"：您的 P1 Monitor 实例的端口号。默认端口为 ",(0,i.jsx)(e.code,{children:"80"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成将每 5 秒轮询一次您的 P1 Monitor 实例，以更新 Home Assistant 中的数据。"}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.p,{children:["P1 Monitor 平台主要提供可在您的",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/energy",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"中使用的传感器。"]}),`
`,(0,i.jsxs)(e.h3,{id:"smartmeter",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#smartmeter",children:"#"}),"SmartMeter"]}),`
`,(0,i.jsx)(e.p,{children:"读取您的用电量/发电量读数，查看您当前的用电量以及您当前所处的电价时段。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"燃气消耗量（m3）"}),`
`,(0,i.jsx)(e.li,{children:"用电功率 / 发电功率（W）"}),`
`,(0,i.jsx)(e.li,{children:"低/高峰时段用电量（kWh）"}),`
`,(0,i.jsx)(e.li,{children:"低/高峰时段发电量（kWh）"}),`
`,(0,i.jsx)(e.li,{children:"电价时段（低/高峰）"}),`
`]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
默认情况下，燃气消耗实体（entity）处于禁用状态。要使用它，您需要先启用它。`})}),`
`,(0,i.jsxs)(e.h3,{id:"phases",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#phases",children:"#"}),"Phases"]}),`
`,(0,i.jsx)(e.p,{children:"查看每个相位的电压、电流和用电/发电功率。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"L1/2/3 相位电压（V）"}),`
`,(0,i.jsx)(e.li,{children:"L1/2/3 相位电流（A）"}),`
`,(0,i.jsx)(e.li,{children:"L1/2/3 相位消耗功率（W）"}),`
`,(0,i.jsx)(e.li,{children:"L1/2/3 相位产出功率（W）"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"watermeter",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#watermeter",children:"#"}),"WaterMeter"]}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
要使用水表，您需要运行至少 `,(0,i.jsx)(e.strong,{children:"1.1.0"})," 版本的 P1 Monitor。"]})}),`
`,(0,i.jsx)(e.p,{children:"查看您每天消耗多少水、总消耗量以及统计到的脉冲数。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"用水量 - 每天（升）"}),`
`,(0,i.jsx)(e.li,{children:"用水量 - 总计（m3）"}),`
`,(0,i.jsx)(e.li,{children:"脉冲计数"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"settings",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#settings",children:"#"}),"Settings"]}),`
`,(0,i.jsx)(e.p,{children:"您可以使用在 P1 Monitor 中设置的价格，用于 Home Assistant 中的计算。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"燃气消耗价格"}),`
`,(0,i.jsx)(e.li,{children:"低/高峰时段用电价格"}),`
`,(0,i.jsx)(e.li,{children:"低/高峰时段发电价格"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化用电量过高时收到提醒",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用电量过高时收到提醒",children:"#"}),"自动化：用电量过高时收到提醒"]}),`
`,(0,i.jsx)(e.p,{children:"此示例在 P1 Monitor 报告用电功率超过 4 kW 并持续两分钟时发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "P1 Monitor high power consumption"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.p1_monitor_power_consumption"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 4000"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "P1 Monitor reports sustained power consumption above 4 kW."'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"该集成遵循标准的集成移除流程，无需执行任何额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fp1_monitor.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"smartmeter",text:"SmartMeter",depth:3},{id:"phases",text:"Phases",depth:3},{id:"watermeter",text:"WaterMeter",depth:3},{id:"settings",text:"Settings",depth:3},{id:"示例",text:"示例",depth:2},{id:"自动化用电量过高时收到提醒",text:"自动化：用电量过高时收到提醒",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"P1 Monitor",headingTitle:"P1 Monitor",frontmatter:{title:"P1 Monitor",ha_release:2021.9,ha_domain:"p1_monitor",ha_integration_type:"device",ha_category:["Meters & monitoring","Meters & leak detection"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@klaasnicolaas"],ha_platforms:["diagnostics","sensor"],description:"关于如何在 Home Assistant 中集成 P1 Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 P1 Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);