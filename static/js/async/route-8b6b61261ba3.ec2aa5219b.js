"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3fp"],{g1i(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"wallbox",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wallbox",children:"#"}),"Wallbox"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Wallbox"})," 集成 会从 ",(0,i.jsx)(s.a,{href:"https://my.wallbox.com",rel:"noopener noreferrer",target:"_blank",children:"MyWallbox Portal"}),` 拉取您的 Wallbox 充电站的数据。
使用此集成可以通过 `,(0,i.jsx)(s.strong,{children:"Wallbox"})," 充电桩监控汽车的充电情况，并修改 ",(0,i.jsx)(s.strong,{children:"充电功率"}),"、",(0,i.jsx)(s.strong,{children:"电价"}),"、",(0,i.jsx)(s.strong,{children:"太阳能充电"})," 和 ",(0,i.jsx)(s.strong,{children:"暂停/恢复"})," 等设置。此集成收集的用电量数据可用于 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Wallbox device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wallbox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wallbox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Wallbox"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Station Serial Number"})}),"：充电桩的序列号。您可以在 Wallbox App 或 Wallbox Portal 中找到它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：此集成仅支持常规/电子邮件登录，不支持 Apple 或 Google 账户。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"该 集成 会添加以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"已充电量（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"已充绿色能源（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"已充电网电量（kWh）"}),`
`,(0,i.jsx)(s.li,{children:"已增加续航（km）"}),`
`,(0,i.jsx)(s.li,{children:"充电功率（kW）"}),`
`,(0,i.jsx)(s.li,{children:"充电速度"}),`
`,(0,i.jsx)(s.li,{children:"充电时间"}),`
`,(0,i.jsx)(s.li,{children:"费用（[default currency]）"}),`
`,(0,i.jsx)(s.li,{children:"当前模式"}),`
`,(0,i.jsx)(s.li,{children:"电站价格（[default currency]/kWh）"}),`
`,(0,i.jsx)(s.li,{children:"电价（[default currency]/kWh）"}),`
`,(0,i.jsx)(s.li,{children:"最大可用功率（A）"}),`
`,(0,i.jsx)(s.li,{children:"电池电量（%）"}),`
`,(0,i.jsx)(s.li,{children:"状态描述"}),`
`,(0,i.jsx)(s.li,{children:"最大充电电流（A）"}),`
`,(0,i.jsx)(s.li,{children:"最大 ICP 电流（A）"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsx)(s.p,{children:"该 集成 会添加以下数字实体："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"最大充电电流（A）"}),`
`,(0,i.jsx)(s.li,{children:"最大 ICP 电流；这是可用于负载均衡的最大电流（A）"}),`
`,(0,i.jsx)(s.li,{children:"电价（[default currency]/kWh）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"仅当所提供的用户名具有修改最大充电电流的足够权限时，才会加载该数字 实体。"}),`
`,(0,i.jsxs)(s.h2,{id:"锁lock",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁lock",children:"#"}),"锁（Lock）"]}),`
`,(0,i.jsx)(s.p,{children:"该 集成 会添加一个锁 实体，允许您锁定充电桩。此功能仅对具有管理员权限的用户有效。"}),`
`,(0,i.jsxs)(s.h2,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,i.jsxs)(s.p,{children:["该 集成 会添加一个选择 实体 来控制太阳能充电选项，允许您在 ",(0,i.jsx)(s.strong,{children:"Eco 模式"}),"、",(0,i.jsx)(s.strong,{children:"完全太阳能"})," 或 ",(0,i.jsx)(s.strong,{children:"禁用太阳能充电"})," 之间进行选择。"]}),`
`,(0,i.jsxs)(s.h2,{id:"开关switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,i.jsx)(s.p,{children:"该 集成 会添加一个开关 实体，允许您暂停/恢复充电过程。"}),`
`,(0,i.jsxs)(s.h2,{id:"按钮button",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮button",children:"#"}),"按钮（Button）"]}),`
`,(0,i.jsxs)(s.p,{children:["该 集成 会添加一个 ",(0,i.jsx)(s.strong,{children:"恢复计划"})," 按钮 实体。按下它可以恢复充电桩的预设计划和 EcoSmart 模式（在手动停止之后），其功能与 Wallbox 移动应用中的 ",(0,i.jsx)(s.strong,{children:"恢复计划"})," 操作相同。"]}),`
`,(0,i.jsxs)(s.p,{children:["此操作需要具有管理员权限的用户。如果配置的用户缺少该权限，按下按钮将失败并报错，同时会产生一个修复问题。详情请参阅 ",(0,i.jsx)(s.a,{href:"#insufficient-rights",children:"权限不足"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"对于拥有 1 个充电桩的用户，数据每 90 秒刷新一次；对于拥有多个 Wallbox 的用户，此刷新间隔会乘以充电桩的数量。请注意，此更新间隔是与 Wallbox 协商确定的，以避免使其基础设施过载。不建议更改此刷新频率。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设置错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置错误",children:"#"}),"设置错误"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"此集成只能使用常规登录方式。"}),`
`,(0,i.jsx)(s.li,{children:"不支持 Google 或 Apple 登录。"}),`
`,(0,i.jsx)(s.li,{children:"您可以在 Wallbox App 或 Wallbox Portal 的充电桩（Chargers）部分找到充电桩的序列号。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"连接失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接失败",children:"#"}),"连接失败"]}),`
`,(0,i.jsx)(s.p,{children:"用户经常反映其充电桩的 Wi-Fi 接收存在问题；如有可能，请使用有线连接。同时请确认充电桩正在与 Wallbox Portal 通信。"}),`
`,(0,i.jsxs)(s.h3,{id:"权限不足",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#权限不足",children:"#"}),"权限不足"]}),`
`,(0,i.jsx)(s.p,{children:"此集成需要管理员凭据才能正常运行。请在 Wallbox 门户中为该用户分配适当的权限。"}),`
`,(0,i.jsxs)(s.h3,{id:"其他问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他问题",children:"#"}),"其他问题"]}),`
`,(0,i.jsx)(s.p,{children:"请务必首先检查 Wallbox Portal 是否正在接收数据，因为此集成使用相同的 API。许多问题都与充电桩的连接性有关。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwallbox.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"数字number",text:"数字（Number）",depth:2},{id:"锁lock",text:"锁（Lock）",depth:2},{id:"选择select",text:"选择（Select）",depth:2},{id:"开关switch",text:"开关（Switch）",depth:2},{id:"按钮button",text:"按钮（Button）",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置错误",text:"设置错误",depth:3},{id:"连接失败",text:"连接失败",depth:3},{id:"权限不足",text:"权限不足",depth:3},{id:"其他问题",text:"其他问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Wallbox",headingTitle:"Wallbox",frontmatter:{title:"Wallbox",ha_release:2021.6,ha_domain:"wallbox",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@hesselonline"],ha_platforms:["button","lock","number","select","sensor","switch"],description:"将 Wallbox 电动汽车充电桩的传感器集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Wallbox 电动汽车充电桩的传感器集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);