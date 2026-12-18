"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rkb"],{vf3(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function h(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"bitvis-power-hub",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bitvis-power-hub",children:"#"}),"Bitvis Power Hub"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Bitvis Power Hub"})," 集成 集成可从 ",(0,r.jsx)(e.a,{href:"https://bitvis.se/",rel:"noopener noreferrer",target:"_blank",children:"Bitvis Power Hub"})," 设备读取实时用电数据。Power Hub 连接到智能电表上的 ",(0,r.jsx)(e.abbr,{title:"Home Area Network",children:"HAN"})," 端口（欧洲智能电表上的标准端口），并通过本地网络使用 UDP 将测量数据推送到 Home Assistant。"]}),`
`,(0,r.jsx)(e.p,{children:"由于数据由设备直接推送，因此无需云连接或轮询。"}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在添加该集成之前，请确保："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您的 Bitvis Power Hub 已连接到本地网络。"}),`
`,(0,r.jsx)(e.li,{children:"您的路由器或防火墙允许 Power Hub 通过端口 58220 向 Home Assistant 发送 UDP 流量。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
Bitvis Power Hub 和 Home Assistant 必须位于同一网络子网中，否则必须将您的路由器/防火墙配置为在两者之间转发 UDP 流量。`})}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Bitvis Power Hub device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bitvis",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bitvis",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Bitvis Power Hub"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 Bitvis Power Hub 在本地网络中的主机名或 IP 地址。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"根据您的智能电表的功能，提供以下传感器："}),`
`,(0,r.jsxs)(e.h3,{id:"功率",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功率",children:"#"}),"功率"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向有功功率"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：从电网消耗的总有功功率（kW）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向有功功率"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：输送到电网的总有功功率（kW）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向有功功率 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每相消耗的有功功率（kW）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向有功功率 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每相输送的有功功率（kW）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向无功功率"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：消耗的总无功功率（kvar）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向无功功率"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：输送的总无功功率（kvar）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向无功功率 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每相消耗的无功功率（kvar）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向无功功率 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：每相输送的无功功率（kvar）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"电压和电流",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电压和电流",children:"#"}),"电压和电流"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"电压 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：相电压（V）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"电流 L1/L2/L3"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：相电流（A）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"电能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电能",children:"#"}),"电能"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向有功电能"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：从电网消耗的累计有功电能（kWh）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向有功电能"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：输送到电网的累计有功电能（kWh）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"正向无功电能"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：消耗的累计无功电能（kvarh）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"反向无功电能"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：输送的累计无功电能（kvarh）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"诊断传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsx)(e.p,{children:"还提供以下诊断传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"运行时间"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：设备上次启动的估计时间。时间戳。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"Wi-Fi 信号强度"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：接收信号强度（dBm）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"成功解析的 HAN 消息"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：成功解析的 HAN 端口消息计数器。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"HAN 缓冲区溢出"})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"描述"}),"：HAN 端口缓冲区溢出事件计数器。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(e.p,{children:"Power Hub 协议是未经身份验证的 UDP。本地网络上的任何主机都可以使用该设备的 MAC 地址发送数据报并注入读数。该集成将 UDP 监听器绑定在所有网络接口上。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(h,{...s})}):h(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbitvis.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"功率",text:"功率",depth:3},{id:"电压和电流",text:"电压和电流",depth:3},{id:"电能",text:"电能",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Bitvis Power Hub",headingTitle:"Bitvis Power Hub",frontmatter:{title:"Bitvis Power Hub",ha_release:2026.1,ha_domain:"bitvis",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@MandusBorjesson","@real-tintin","@simontegelid"],ha_platforms:["sensor"],description:"通过适用于 Home Assistant 的 Bitvis Power Hub 集成从智能电表读取实时用电数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过适用于 Home Assistant 的 Bitvis Power Hub 集成从智能电表读取实时用电数据。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);