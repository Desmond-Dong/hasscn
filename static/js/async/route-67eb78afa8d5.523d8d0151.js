"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yhc"],{hq(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"wattwächter",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wattwächter",children:"#"}),"WattWächter"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"WattWächter"})," 集成 将 Home Assistant 连接到 ",(0,i.jsx)(s.a,{href:"https://smartcircuits.de",rel:"noopener noreferrer",target:"_blank",children:"SmartCircuits GmbH"})," 的 ",(0,i.jsx)(s.a,{href:"https://wattw%C3%A4chter.de",rel:"noopener noreferrer",target:"_blank",children:"WattWächter"})," 设备。",(0,i.jsx)(s.strong,{children:"WattWächter Plus"})," 能源监测设备通过 ",(0,i.jsx)(s.abbr,{title:"Smart Message Language",children:"SML"}),"/",(0,i.jsx)(s.abbr,{title:"Object Identification System",children:"OBIS"})," 协议从您的智能电表读取数据，并通过本地 HTTP API 提供这些数据。所有通信都保留在您的本地网络中，不涉及任何云服务。"]}),`
`,(0,i.jsxs)(s.p,{children:["同一集成还支持 ",(0,i.jsx)(s.strong,{children:"WattWächter Gas"})," 和 ",(0,i.jsx)(s.strong,{children:"WattWächter Wasser"})," 设备，它们可读取机械式燃气表或水表。"]}),`
`,(0,i.jsxs)(s.p,{children:["使用此集成可以监测您的用电量、上网电量、电压、电流和功率因数，或您的燃气和用水量。收集的数据可用于",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"WattWächter Plus"}),"：基于 ESP 的智能电表读取器，支持 SML/OBIS。连接到您电表的光学接口，并通过本地 HTTP API 提供实时能源数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"WattWächter Gas"})," 和 ",(0,i.jsx)(s.strong,{children:"WattWächter Wasser"}),"：用于机械式燃气表和水表的基于 ESP 的读取器。电表上的磁性或电感传感器统计表盘的转数。设备可在其网页界面中设置为燃气或水，并以所选介质命名。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"WattWächter 设备必须已连接到您的本地网络，并且 Home Assistant 可以访问它。"}),`
`,(0,i.jsxs)(s.li,{children:["在将设备添加到 Home Assistant 之前，请先按照 ",(0,i.jsx)(s.a,{href:"https://docs.wattw%C3%A4chter.de",rel:"noopener noreferrer",target:"_blank",children:"WattWächter 文档"}),"设置您的设备。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 WattWächter device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wattwaechter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wattwaechter",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"WattWächter"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您的 WattWächter 设备的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API token"})}),"：用于身份验证的 API 令牌（可选，仅当设备上启用了基于令牌的身份验证时才需要）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"WattWächter Plus 提供基于您的智能电表通过 SML/OBIS 协议上报数据的传感器。并非所有电表都会提供每个数值。集成中仅显示可用的传感器。"}),`
`,(0,i.jsxs)(s.h3,{id:"能源传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源传感器",children:"#"}),"能源传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总用电量（kWh）"}),"：自安装智能电表以来累计输入的电能。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"总上网电量（kWh）"}),"：累计输出的电能（回馈到电网）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"费率 1 / 2 用电量（kWh）"}),"：每个费率的用电量（如果您的电表支持双费率）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"费率 1 / 2 上网电量（kWh）"}),"：每个费率的上网电量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"绝对电能（kWh）"}),"：不区分方向的总电能（如果您的电表有上报）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无功电量 输入 / 输出（kvarh）"}),"：无功电能总量（如果您的电表有上报）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无功电能象限 I / II / III / IV（kvarh）"}),"：每个象限的无功电能（适用于上报四个象限寄存器的电表）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"功率传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功率传感器",children:"#"}),"功率传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"有功功率（W）"}),"：当前消耗或回馈的功率。负值表示上网（回馈电网）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"有功功率 L1 / L2 / L3（W）"}),"：每相的有功功率。设备会根据电表情况，为每相上报一个数值。它上报该相的净功率（负值表示上网）或仅上报其消耗部分。默认禁用。要启用它，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用或启用实体"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上网功率 L1 / L2 / L3（W）"}),"：每相的上网功率（适用于单独上报该数据的电表）。默认禁用。要启用它，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用或启用实体"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消耗功率 / 上网功率（W）"}),"：单独的输入和输出功率读数（适用于将其作为两个寄存器上报的电表）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"绝对功率（W）"}),"：不区分方向的功率（适用于上报无符号数值的电表）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"无功功率 输入 / 输出（var）"}),"：无功功率（如果您的电表有上报）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"视在功率 输入 / 输出（VA）"}),"：视在功率（如果您的电表有上报）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最大需量（kW）"}),"：最大功率需量（如果您的电表有上报）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"电压和电流传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电压和电流传感器",children:"#"}),"电压和电流传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电压 L1 / L2 / L3（V）"}),"：每相的电压。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电流 L1 / L2 / L3（A）"}),"：每相的电流。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"其他传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他传感器",children:"#"}),"其他传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电网频率（Hz）"}),"：当前电网频率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"功率因数 / 功率因数 L1 / L2 / L3"}),"：功率因数（总功率因数及每相功率因数）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"附加电表数值",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加电表数值",children:"#"}),"附加电表数值"]}),`
`,(0,i.jsx)(s.p,{children:"智能电表可以上报上述已知数值之外的其他数值。集成会为您的电表上报的每个附加 OBIS 代码创建一个传感器，并根据上报的单位推导传感器类型。电表的累计电能寄存器以及燃气表和水表的 m³ 寄存器会被记录为持续递增的总量。这些附加传感器默认禁用；请在设备页面中启用您需要的传感器。设备元数据寄存器（例如电表的序列号）不会创建传感器。"}),`
`,(0,i.jsxs)(s.h3,{id:"燃气和水传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#燃气和水传感器",children:"#"}),"燃气和水传感器"]}),`
`,(0,i.jsx)(s.p,{children:"WattWächter Gas 或 WattWächter Wasser 会为其介质创建以下传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"燃气用量（m³）"}),"：燃气表读数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"燃气流量（m³/h）"}),"：当前燃气流量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"燃气功率（kW）"}),"：当前燃气功率，由设备根据燃气流量和其网页界面中设置的能量系数（热值 × 燃气修正系数）计算得出。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"用水量（m³）"}),"：水表读数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"水流量（m³/h）"}),"：当前水流量。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当您在燃气和水之间切换设备时，集成会移除之前介质的传感器，并添加新介质的传感器。"}),`
`,(0,i.jsxs)(s.h3,{id:"诊断传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下传感器以诊断实体类别创建，并且",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Wi-Fi 信号（dBm）"}),"：设备的无线信号强度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Wi-Fi SSID"}),"：设备所连接的无线网络名称。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"固件更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件更新",children:"#"}),"固件更新"]}),`
`,(0,i.jsx)(s.p,{children:"集成会添加一个更新实体，用于报告您的 WattWächter 设备上安装的固件版本以及是否有更新版本可用。当有更新可用时，您可以查看发行说明并直接从 Home Assistant 安装。设备会自行下载并应用固件。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"集成每 2 分钟（120 秒）在本地轮询一次您的 WattWächter 设备。每次轮询会获取电表数据、系统信息和固件更新状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,i.jsx)(s.p,{children:"此集成不提供额外的动作。"}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"将您的能源数据添加到能源仪表盘",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将您的能源数据添加到能源仪表盘",children:"#"}),"将您的能源数据添加到能源仪表盘"]}),`
`,(0,i.jsxs)(s.p,{children:["WattWächter 集成提供的能源传感器可用于能源仪表盘。要添加您的数据，请按照",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘文档"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(s.p,{children:["使用",(0,i.jsx)(s.strong,{children:"总用电量"}),"传感器表示电网用电量，使用",(0,i.jsx)(s.strong,{children:"总上网电量"}),"传感器表示回馈到电网的电能。对于 WattWächter Gas，请将",(0,i.jsx)(s.strong,{children:"燃气用量"}),"传感器添加为燃气消耗。对于 WattWächter Wasser，请将",(0,i.jsx)(s.strong,{children:"用水量"}),"传感器添加为用水消耗。"]}),`
`,(0,i.jsxs)(s.h3,{id:"高功耗时收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高功耗时收到通知",children:"#"}),"高功耗时收到通知"]}),`
`,(0,i.jsx)(s.p,{children:"当您的功耗在设定时长内持续高于阈值时运行动作，例如发送通知："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/blueprint_import/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/blueprint_import.svg",alt:"Open Import blueprint in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"YAML 自动化示例"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High power consumption alert"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when power consumption exceeds 4 kW for 5 minutes."'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.<your_wattwaechter_device_name>_active_power"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    above"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 4000"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    for"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_phone"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "High power consumption"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        WattWächter reports"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ states('sensor.wattwaechter_plus_active_power') }} W."})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["请将阈值和 ",(0,i.jsx)(s.code,{children:"notify"})," 目标替换为适合您设置的值。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器可用性取决于您的智能电表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器可用性取决于您的智能电表",children:"#"}),"传感器可用性取决于您的智能电表"]}),`
`,(0,i.jsx)(s.p,{children:"并非所有智能电表都提供相同的 OBIS 代码。例如，有些电表不上报每相电压或电流。集成只能显示您的电表提供的数据。"}),`
`,(0,i.jsxs)(s.h3,{id:"在燃气和水之间切换",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在燃气和水之间切换",children:"#"}),"在燃气和水之间切换"]}),`
`,(0,i.jsxs)(s.p,{children:["之前介质的传感器会被移除，但其长期统计数据会保留。切换后，请将新介质的用量传感器添加到能源仪表盘。要删除已移除传感器的统计数据，请使用 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"修正或更换电表读数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修正或更换电表读数",children:"#"}),"修正或更换电表读数"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"燃气用量"}),"和",(0,i.jsx)(s.strong,{children:"用水量"}),"传感器会跟随设备上设置的电表读数："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"当您修正读数时，差值会计入该小时的用量，包括向下修正的情况。这与设备上显示的用量一致。"}),`
`,(0,i.jsx)(s.li,{children:"当您更换电表并在设备上将其录入为新电表时，Home Assistant 会开始一个新的周期。新电表的完整读数会计入该小时的用量。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要调整受影响的小时，请使用 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"需要智能电表-pin-解锁才能获得完整精度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要智能电表-pin-解锁才能获得完整精度",children:"#"}),"需要智能电表 PIN 解锁才能获得完整精度"]}),`
`,(0,i.jsx)(s.p,{children:"大多数智能电表需要使用能源供应商提供的 PIN 解锁后才会提供详细的电表数据。没有 PIN 的情况下，许多电表只上报整数值（无小数位），并且可能不提供每相读数。请联系您的能源供应商索取 PIN，并在您的智能电表上输入以解锁扩展数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备未被自动发现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未被自动发现",children:"#"}),"设备未被自动发现"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 WattWächter 设备与 Home Assistant 连接到同一网络。"}),`
`,(0,i.jsx)(s.li,{children:"确认设备已通电且可访问（尝试在浏览器中访问其网页界面）。"}),`
`,(0,i.jsx)(s.li,{children:"如果设备已通过 MQTT 设置，Home Assistant 不会将其提供用于发现，因为每个传感器都会重复存在。您仍然可以手动添加它。一旦您在 Home Assistant 中删除其 MQTT 设备，该设备会在下次发现时再次被提供，例如在重启 Home Assistant 之后。"}),`
`,(0,i.jsx)(s.li,{children:"您始终可以通过输入其 IP 地址手动添加设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"身份验证失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证失败",children:"#"}),"身份验证失败"]}),`
`,(0,i.jsx)(s.p,{children:"如果您在设备上设置了 API 令牌，请确保在设置过程中正确输入。"}),`
`,(0,i.jsxs)(s.h3,{id:"没有传感器数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没有传感器数据",children:"#"}),"没有传感器数据"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果设备可访问但没有显示电表传感器，可能是您的智能电表未连接或尚未发送数据。请检查设备的网页界面，确认是否正在接收 SML 数据。"}),`
`,(0,i.jsx)(s.li,{children:"光学读取头必须与您电表的光学接口正确对准。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwattwaechter.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"能源传感器",text:"能源传感器",depth:3},{id:"功率传感器",text:"功率传感器",depth:3},{id:"电压和电流传感器",text:"电压和电流传感器",depth:3},{id:"其他传感器",text:"其他传感器",depth:3},{id:"附加电表数值",text:"附加电表数值",depth:3},{id:"燃气和水传感器",text:"燃气和水传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"固件更新",text:"固件更新",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"示例",text:"示例",depth:2},{id:"将您的能源数据添加到能源仪表盘",text:"将您的能源数据添加到能源仪表盘",depth:3},{id:"高功耗时收到通知",text:"高功耗时收到通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"传感器可用性取决于您的智能电表",text:"传感器可用性取决于您的智能电表",depth:3},{id:"在燃气和水之间切换",text:"在燃气和水之间切换",depth:3},{id:"修正或更换电表读数",text:"修正或更换电表读数",depth:3},{id:"需要智能电表-pin-解锁才能获得完整精度",text:"需要智能电表 PIN 解锁才能获得完整精度",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设备未被自动发现",text:"设备未被自动发现",depth:3},{id:"身份验证失败",text:"身份验证失败",depth:3},{id:"没有传感器数据",text:"没有传感器数据",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"WattWächter",headingTitle:"WattWächter",frontmatter:{title:"WattWächter",ha_release:2026.7,ha_domain:"wattwaechter",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@smartcircuits"],ha_platforms:["diagnostics","sensor","update"],description:"将 WattWächter 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 WattWächter 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);