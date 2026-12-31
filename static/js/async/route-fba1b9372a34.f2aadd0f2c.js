"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["j3s"],{OO(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function h(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"nexblue",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nexblue",children:"#"}),"NexBlue"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"NexBlue"})," 集成 通过 NexBlue 云服务将 NexBlue EV 充电桩和智能电表连接到 Home Assistant。它提供充电桩状态、充电测量数据、能耗以及诊断信息。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持与您的 NexBlue 账户关联的 NexBlue EV 充电桩和 NexBlue Zen 智能电表。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"要使用 NexBlue 集成，您需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一个 NexBlue 账户。"}),`
`,(0,i.jsx)(s.li,{children:"至少一台与您的 NexBlue 账户关联的受支持的 NexBlue 充电桩或智能电表。"}),`
`,(0,i.jsx)(s.li,{children:"如果您使用充电桩，则需要一台在线的充电桩以接收当前的充电桩数据。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 NexBlue hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nexblue",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nexblue",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"NexBlue"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"配置参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：用于登录您的 NexBlue 账户的电子邮件地址或用户名。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：您的 NexBlue 账户的密码。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"本地-modbus-tcp",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地-modbus-tcp",children:"#"}),"本地 Modbus TCP"]}),`
`,(0,i.jsxs)(s.p,{children:["兼容的 NexBlue 充电桩也可以使用 Home Assistant 内置的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/modbus/index.html",children:"Modbus"})," 集成进行本地配置。这是一个独立的 YAML 配置，不会为 NexBlue 云集成添加本地控制或发现功能。"]}),`
`,(0,i.jsxs)(s.p,{children:["有关支持的型号、固件要求、设置说明和配置示例，请参阅 ",(0,i.jsx)(s.a,{href:"https://github.com/NexBlue-AB/home-assistant-nexblue/tree/main/examples/modbus",rel:"noopener noreferrer",target:"_blank",children:"NexBlue Modbus TCP YAML 示例"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"对于多台充电桩，请为每台充电桩使用保留的 IP 地址，而不是依赖自动分配的 mDNS 主机名后缀。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"NexBlue 集成为您账户中的每台充电桩提供传感器、二进制传感器、充电开关和电流限制控制。它还为受支持的智能电表提供家庭用电量传感器。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成提供以下充电桩信息："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电状态"}),"：当前的充电桩状态，例如准备充电、正在充电、充电完成或等待可用电力。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电功率"}),"：当前以千瓦（kW）为单位的充电功率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"会话电量"}),"：当前充电会话期间使用的电量，以千瓦时（kWh）为单位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"累计电量"}),"：充电桩输送的总电量，以千瓦时（kWh）为单位。此传感器可用于 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 能源仪表盘"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电流和电压"}),"：充电桩上报时 L1、L2 和 L3 的测量值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最大充电电流"}),"：已配置的最大充电电流。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电缆额定值"}),"和",(0,i.jsx)(s.strong,{children:"熔断器"}),"：充电桩上报的电气限制。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电桩诊断"}),"：电缆锁模式、访问级别、充电阶段、网络状态和 LED 亮度。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"对于每台受支持的智能电表，该集成提供以千瓦时（kWh）为单位的今日、本月和今年家庭用电量传感器。这些值是来自 NexBlue 的周期总量，而不是持续递增的电量读数。"}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该集成提供以下二进制传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电缆锁状态"}),"：充电电缆是否被充电桩锁定。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"已启用充电"}),"：充电桩上是否已启用充电。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"该集成为每台充电桩提供一个充电开关："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"打开开关以开始充电。"}),`
`,(0,i.jsx)(s.li,{children:"关闭开关以停止充电。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果充电桩处于离线状态或拒绝命令，Home Assistant 会报告命令失败。"}),`
`,(0,i.jsxs)(s.h3,{id:"数字",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"电流限制"}),"控件可在受支持的充电桩上调整 6 至 32 A 之间的动态充电电流限制。它只能在活动充电会话期间更改，并且不会更改已配置的最大充电电流。"]}),`
`,(0,i.jsx)(s.p,{children:"动态限制在充电会话结束后仍然保留，并在充电桩重启时被清除。如果充电桩未上报动态电流限制，则该控件不可用。"}),`
`,(0,i.jsxs)(s.h2,{id:"nexblue-与自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nexblue-与自动化",children:"#"}),"NexBlue 与自动化"]}),`
`,(0,i.jsx)(s.p,{children:"在此初始版本中，NexBlue 不提供集成特定的触发器、条件或动作。您仍然可以将其传感器实体与标准的 Home Assistant 自动化一起使用，例如在充电完成时发送通知。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"NexBlue 集成使用云轮询。充电桩数据每分钟更新一次，智能电表用电量数据每五分钟更新一次。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成需要 Home Assistant 与 NexBlue 云服务之间的互联网连接。"}),`
`,(0,i.jsx)(s.li,{children:"家庭用电量统计目前适用于 NexBlue Zen 智能电表，但不适用于 Zen CT 设备。"}),`
`,(0,i.jsx)(s.li,{children:"离线的充电桩仍然可见，但其实体将变为不可用，直到充电桩可以再次被访问。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"未显示任何充电桩",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未显示任何充电桩",children:"#"}),"未显示任何充电桩"]}),`
`,(0,i.jsx)(s.p,{children:"请确保充电桩在 NexBlue 应用中可见，并且已分配给用于配置该集成的同一 NexBlue 账户。"}),`
`,(0,i.jsxs)(s.h3,{id:"充电桩实体不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩实体不可用",children:"#"}),"充电桩实体不可用"]}),`
`,(0,i.jsx)(s.p,{children:"请检查充电桩在 NexBlue 应用中是否在线。如果在线，请验证 Home Assistant 是否可以访问互联网，并尝试重新加载 NexBlue 集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnexblue.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:3},{id:"本地-modbus-tcp",text:"本地 Modbus TCP",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"数字",text:"数字",depth:3},{id:"nexblue-与自动化",text:"NexBlue 与自动化",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未显示任何充电桩",text:"未显示任何充电桩",depth:3},{id:"充电桩实体不可用",text:"充电桩实体不可用",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"NexBlue",headingTitle:"NexBlue",frontmatter:{title:"NexBlue",ha_release:2026.9,ha_domain:"nexblue",ha_integration_type:"hub",ha_category:["EV charging"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@nexblue-maintainer"],ha_platforms:["binary_sensor","number","sensor","switch"],description:"将 NexBlue EV 充电桩和智能电表与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 NexBlue EV 充电桩和智能电表与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);