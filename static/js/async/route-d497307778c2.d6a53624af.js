"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wbx"],{HyR(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"homevolt",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homevolt",children:"#"}),"Homevolt"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Homevolt"})," 集成 集成让 Home Assistant 能够通过网络从您的 Homevolt 电池读取本地数据，无需云端。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Homevolt device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homevolt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=homevolt",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Homevolt"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:`必须在 Homevolt 设备上显式启用 API 访问；请联系 Tibber 客户支持以激活 API。
配置需要设备的 IP 地址，以及设备上设置的密码（如有）。`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：您的 Homevolt 设备的 IP 地址或主机名。您可以在路由器中或通过设备的发现功能找到它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：您的 Homevolt 设备的密码（如果设备受密码保护）。如果未设置密码，请留空。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"该 集成 集成会创建设备报告的传感器，包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"功率（W）和电能（Wh/kWh）"}),`
`,(0,r.jsx)(s.li,{children:"电压（V）和电流（A）"}),`
`,(0,r.jsx)(s.li,{children:"温度（°C）和频率（Hz）"}),`
`,(0,r.jsx)(s.li,{children:"电池百分比（%）"}),`
`,(0,r.jsx)(s.li,{children:"信号强度（dB）"}),`
`,(0,r.jsx)(s.li,{children:"文本、计数或计划状态值"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"开关",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(s.p,{children:"该 集成 集成会创建以下开关："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本地模式（Local mode）"}),"：启用或禁用本地控制模式。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"选择器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"电池模式（Battery mode）"})," 选择器用于更改电池的运行模式。它仅在 ",(0,r.jsx)(s.strong,{children:"本地模式"})," 开关启用时可用。"]}),`
`,(0,r.jsx)(s.p,{children:"可用模式："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"空闲（Idle）"}),`
`,(0,r.jsx)(s.li,{children:"逆变器充电（Inverter charge）"}),`
`,(0,r.jsx)(s.li,{children:"逆变器放电（Inverter discharge）"}),`
`,(0,r.jsx)(s.li,{children:"频率备用（Frequency reserve）"}),`
`,(0,r.jsx)(s.li,{children:"太阳能充电（Solar charge）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数字输入",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字输入",children:"#"}),"数字输入"]}),`
`,(0,r.jsx)(s.p,{children:"该 集成 集成提供以下功率控制项："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"功率设定点（Power setpoint）"}),"：设置电池功率目标。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电网进口限制（Grid import limit）"}),"：设置从电网导入的最大功率。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电网出口限制（Grid export limit）"}),"：设置向电网导出的最大功率。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"每个控制项接受 0 到 11,000 W 的值，以 100 W 为增量。"}),`
`,(0,r.jsxs)(s.p,{children:["这些控制项仅在启用 ",(0,r.jsx)(s.strong,{children:"本地模式"})," 时可用。",(0,r.jsx)(s.strong,{children:"功率设定点"})," 在 ",(0,r.jsx)(s.strong,{children:"逆变器充电"})," 和 ",(0,r.jsx)(s.strong,{children:"逆变器放电"})," 模式下可用。",(0,r.jsx)(s.strong,{children:"电网进口限制"})," 和 ",(0,r.jsx)(s.strong,{children:"电网出口限制"})," 在 ",(0,r.jsx)(s.strong,{children:"频率备用"})," 模式下可用。数字控制项在 ",(0,r.jsx)(s.strong,{children:"空闲"})," 和 ",(0,r.jsx)(s.strong,{children:"太阳能充电"})," 模式下不可用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每 15 秒 轮询 一次 Homevolt 电池。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Failed to connect"}),"：确认 IP 地址正确、设备已通电，并且设备在您的网络中可访问。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Invalid authentication"}),"：核实设备密码，如果未配置密码，请将其移除。"]}),`
`,(0,r.jsxs)(s.li,{children:["数字控制项不可用：启用 ",(0,r.jsx)(s.strong,{children:"本地模式"})," 并选择支持所需控制项的 ",(0,r.jsx)(s.strong,{children:"电池模式"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhomevolt.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"开关",text:"开关",depth:2},{id:"选择器",text:"选择器",depth:2},{id:"数字输入",text:"数字输入",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Homevolt",headingTitle:"Homevolt",frontmatter:{title:"Homevolt",ha_domain:"homevolt",ha_release:2026.3,ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@danielhiversen","@liudger"],ha_platforms:["diagnostics","number","select","sensor","switch"],description:"将 Homevolt 电池本地连接，以便在 Home Assistant 中公开传感器和控制项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Homevolt 电池本地连接，以便在 Home Assistant 中公开传感器和控制项。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);