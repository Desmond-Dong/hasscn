"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8r8"],{s0Y(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"victron-gx",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#victron-gx",children:"#"}),"Victron GX"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Victron GX 集成"}),"通过 MQTT 连接到 ",(0,i.jsx)(s.a,{href:"https://www.victronenergy.com/",rel:"noopener noreferrer",target:"_blank",children:"Victron Energy"})," GX 设备，为您的 Victron 系统提供实时监控和控制，包括逆变器、太阳能充电器、电池系统、电网电表和 ",(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"此集成支持运行 Venus OS 并启用了 MQTT 的 Victron Energy 设备，包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Cerbo GX"}),`
`,(0,i.jsx)(s.li,{children:"Venus GX"}),`
`,(0,i.jsx)(s.li,{children:"Color Control GX"}),`
`,(0,i.jsx)(s.li,{children:"MultiPlus 逆变器"}),`
`,(0,i.jsx)(s.li,{children:"Quattro 逆变器"}),`
`,(0,i.jsx)(s.li,{children:"太阳能充电控制器"}),`
`,(0,i.jsx)(s.li,{children:"电池监视器"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电站"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一台运行 Venus OS 并启用了 MQTT 的 Victron Energy GX 设备。"}),`
`,(0,i.jsx)(s.li,{children:"您的 Home Assistant 实例与 Victron 设备之间的网络连接。"}),`
`,(0,i.jsx)(s.li,{children:"对于不支持令牌配对的安全安装：您在 Victron 设备上配置的 MQTT 密码。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Victron GX hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_gx",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_gx",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Victron GX"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当 Home Assistant 发现您的 Victron GX 设备时，它首先尝试通过端口 ",(0,i.jsx)(s.code,{children:"8883"})," 使用 TLS 连接。如果 TLS 不可用，它会尝试通过端口 ",(0,i.jsx)(s.code,{children:"1883"})," 进行未加密连接。"]}),`
`,(0,i.jsx)(s.p,{children:"如果需要身份验证且您的设备支持 MQTT 令牌配对，Home Assistant 会提示您启用配对模式："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"使用以下任一方法启用配对模式："}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 GX 设备上，前往 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(s.strong,{children:"Integrations"}),"（集成）> ",(0,i.jsx)(s.strong,{children:"MQTT Devices"}),"（MQTT 设备）> ",(0,i.jsx)(s.strong,{children:"Pairing mode"}),"（配对模式）。"]}),`
`,(0,i.jsx)(s.li,{children:"在没有内置屏幕的 GX 设备上，快速按两次内置按钮。"}),`
`]}),`
`,(0,i.jsxs)(s.ol,{start:"2",children:[`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中，于 120 秒内选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"（提交）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会自动请求并存储令牌凭据。如果您的设备不支持令牌配对，请在提示时输入在 GX 设备上配置的密码。"}),`
`,(0,i.jsx)(s.p,{children:"手动设置集成时，您需要根据 Victron 设备的安全配置文件提供连接详细信息。"}),`
`,(0,i.jsxs)(s.p,{children:["在 Victron 设备上，前往 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(s.strong,{children:"General"}),"（常规），检查 ",(0,i.jsx)(s.strong,{children:"Local Network Security Profile"}),"（本地网络安全配置文件）设置。它可以是 ",(0,i.jsx)(s.strong,{children:"Unsecured"}),"（不安全）、",(0,i.jsx)(s.strong,{children:"Weak"}),"（弱）或 ",(0,i.jsx)(s.strong,{children:"Secured"}),"（安全）。如果设置为 ",(0,i.jsx)(s.strong,{children:"Weak"})," 或 ",(0,i.jsx)(s.strong,{children:"Secured"}),"，您在配置此选项时必须已指定密码。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您的 Victron 设备的主机名或 IP 地址。默认值为 ",(0,i.jsx)(s.code,{children:"venus.local"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：MQTT 端口号。不安全连接使用 ",(0,i.jsx)(s.code,{children:"1883"}),"，安全连接使用 ",(0,i.jsx)(s.code,{children:"8883"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：对于不安全和弱/安全配置文件，请留空。仅当 Venus OS 已 root 且启用了 SSH 访问时才使用 ",(0,i.jsx)(s.code,{children:"root"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：对于不安全配置文件，请留空。如果将安全配置文件设置为 ",(0,i.jsx)(s.strong,{children:"Weak"})," 或 ",(0,i.jsx)(s.strong,{children:"Secured"}),"，请输入您在设置时定义的密码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"SSL"})}),"：安全连接（端口 8883）请启用。不安全连接（端口 1883）请禁用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"重新身份验证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新身份验证",children:"#"}),"重新身份验证"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的 MQTT 密码发生更改，或 Victron 设备上的安全配置文件被更新，Home Assistant 会提示您重新进行身份验证："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，找到 ",(0,i.jsx)(s.strong,{children:"Victron GX"})," 集成。它会显示 ",(0,i.jsx)(s.strong,{children:"Re-authenticate"}),"（重新身份验证）消息。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"（重新配置）按钮或 ",(0,i.jsx)(s.strong,{children:"Re-authenticate"}),"（重新身份验证）提示。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入您更新后的 ",(0,i.jsx)(s.strong,{children:"Password"}),"（密码）。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"（提交）。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"成功后，集成会自动重新加载。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"实体仅在从设备接收到新值时才会更新。该集成使用根据指标类型自动选择的更新节奏。"}),`
`,(0,i.jsxs)(s.h2,{id:"减少-recorder-存储",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#减少-recorder-存储",children:"#"}),"减少 Recorder 存储"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder 集成"}),"将状态变化存储在数据库中，因此 Victron GX 实体可能会生成大量历史数据。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您不需要每个实体，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services > Integrations in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(s.strong,{children:"Victron GX"}),"，选择 ",(0,i.jsx)(s.strong,{children:"Entities"}),"（实体），然后禁用您不使用的实体。"]}),`
`,(0,i.jsxs)(s.p,{children:["您还可以通过使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/recorder/index.html#configure-filter",children:"Recorder 过滤器"}),"排除特定的高频变化的 Victron GX 实体来减少 Recorder 数据的增长。如果您需要保留更多数据，可以在 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 文件中设置 Recorder 选项，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/recorder/index.html#commit_interval",children:(0,i.jsx)(s.code,{children:"commit_interval"})})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/recorder/index.html#purge_keep_days",children:(0,i.jsx)(s.code,{children:"purge_keep_days"})}),"，以适合您的设置。"]}),`
`,(0,i.jsx)(s.p,{children:"例如，要将一个 Victron GX 实体从 Recorder 中排除："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"recorder"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  exclude"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.victron_venus_system_heartbeat"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"该集成会自动发现并为系统上所有受支持的 Victron 设备创建实体。可用的具体实体取决于您的特定 Victron 硬件配置。"}),`
`,(0,i.jsxs)(s.h3,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Victron GX"})," 集成提供以下类型的实体："]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"用于监控系统指标的只读传感器，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池电压、电流、功率、温度和充电状态"}),`
`,(0,i.jsx)(s.li,{children:"太阳能电池板电压、电流、功率和每日发电量"}),`
`,(0,i.jsx)(s.li,{children:"电网电压、电流、功率和能耗"}),`
`,(0,i.jsx)(s.li,{children:"逆变器输入和输出功率、频率和状态"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电器状态、功率和会话能量"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(s.p,{children:"各种系统状态的状态指示器，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"报警和警告"}),`
`,(0,i.jsx)(s.li,{children:"连接状态"}),`
`,(0,i.jsx)(s.li,{children:"继电器状态"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（number）"]}),`
`,(0,i.jsx)(s.p,{children:"用于微调设备参数的可调数值设置，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池充电电流限制"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）的电网设定点"]}),`
`,(0,i.jsx)(s.li,{children:"最低充电状态限制"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电器电流限制"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（select）"]}),`
`,(0,i.jsx)(s.p,{children:"用于控制设备行为的可配置选项，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"逆变器模式（开启、关闭、仅充电器、仅逆变器）"}),`
`,(0,i.jsx)(s.li,{children:"太阳能充电器模式"}),`
`,(0,i.jsx)(s.li,{children:"继电器功能配置"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电器充电模式（自动、手动或定时充电）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）模式（带或不带相位补偿的优化模式，或外部控制）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Dynamic Energy Storage System",children:"DESS"}),"（动态储能系统）模式（auto/VRM、buy、sell、off 或 Node-RED）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）定时充电时段日期"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"设备跟踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器",children:"#"}),"设备跟踪器"]}),`
`,(0,i.jsx)(s.p,{children:"配备 GPS 的 Victron 设备（例如带有内置或连接的 GPS 模块的设备）会作为设备跟踪器实体公开，提供："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"纬度和经度"}),`
`,(0,i.jsx)(s.li,{children:"海拔、航向和速度（如果可用）"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(s.p,{children:"用于启用或禁用设备功能的切换控件，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"electric vehicle",children:"EV"}),"（电动汽车）充电器启动/停止"]}),`
`,(0,i.jsx)(s.li,{children:"发电机自动启动和手动启动"}),`
`,(0,i.jsxs)(s.li,{children:["发电机静音时段和条件启动触发器（",(0,i.jsx)(s.abbr,{title:"state of charge",children:"SoC"}),"（充电状态）、温度、电压）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）禁用充电和禁用馈电"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）仅电池关键负载和定时充电时段启用"]}),`
`,(0,i.jsx)(s.li,{children:"GX 设备、Multi RS 和太阳能充电器上的继电器状态"}),`
`,(0,i.jsx)(s.li,{children:"数字输入反转和可切换输出状态"}),`
`,(0,i.jsx)(s.li,{children:"PV 直流过压馈电"}),`
`,(0,i.jsx)(s.li,{children:"VE.Bus PowerAssist、忽略交流输入和电网失电报警设置"}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,i.jsx)(s.p,{children:"可配置的每日时间设置，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.abbr,{title:"Energy Storage System",children:"ESS"}),"（储能系统）BatteryLife 定时充电开始时间"]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Reboot device"}),`（重启设备）
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：重启 GX 设备。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Venus OS 固件"}),"更新实体显示您的 GX 设备已安装和可用的固件版本。当有可用更新时，您可以从 Home Assistant 安装它并监控安装进度。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成通过 MQTT 推送接收更新，并应用根据指标类型自动选择的去抖动间隔。这意味着快速变化的值可能会出现短暂的延迟。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"电池电量低时发送通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池电量低时发送通知",children:"#"}),"电池电量低时发送通知"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以使用此自动化在电池充电状态低于某个阈值时接收通知。将 ",(0,i.jsx)(s.code,{children:"sensor.battery_soc"})," 替换为您实际的电池电量实体。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when battery is low"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.battery_soc"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        below"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Low battery warning"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            Your Victron battery charge is at"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ states('sensor.battery_soc') }}%."})})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接",children:"#"}),"无法连接"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间连接失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间连接失败",children:"#"}),"症状：设置期间连接失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"集成无法建立与您的 Victron 设备的连接。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"确认您的 Victron 设备已开机并连接到您的网络。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"检查主机名或 IP 地址是否正确。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"确保您的 Victron 设备上已启用 MQTT。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"通过打开终端并运行以下命令，从 Home Assistant 测试连接性："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"nc"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -zv"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"VICTRON_I"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"P"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"MQTT_POR"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"T"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["将 ",(0,i.jsx)(s.code,{children:"<VICTRON_IP>"})," 替换为您设备的 IP 地址，将 ",(0,i.jsx)(s.code,{children:"<MQTT_PORT>"})," 替换为 MQTT 端口（通常为 ",(0,i.jsx)(s.code,{children:"1883"})," 或 ",(0,i.jsx)(s.code,{children:"8883"}),"）。如果出现超时或错误，则说明存在网络连接问题。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果 Venus OS 已 root（启用了 SSH 访问）："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["使用端口 ",(0,i.jsx)(s.code,{children:"8883"})]}),`
`,(0,i.jsx)(s.li,{children:"启用 SSL"}),`
`,(0,i.jsxs)(s.li,{children:["使用用户名 ",(0,i.jsx)(s.code,{children:"root"})]}),`
`,(0,i.jsx)(s.li,{children:"使用您为保护实例而定义的密码"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"身份验证失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证失败",children:"#"}),"身份验证失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间出现身份验证错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间出现身份验证错误",children:"#"}),"症状：设置期间出现身份验证错误"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"提供的凭据不正确。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"如果启用了身份验证，请仔细检查用户名和密码。"}),`
`,(0,i.jsxs)(s.li,{children:["这些是在 Victron 设备上配置的设备凭据，而不是 ",(0,i.jsx)(s.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 门户凭据。"]}),`
`,(0,i.jsxs)(s.li,{children:["在您的 Victron 设备上，检查 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(s.strong,{children:"General"}),"（常规）> ",(0,i.jsx)(s.strong,{children:"Local Network Security Profile"}),"（本地网络安全配置文件）中的安全配置文件设置。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"令牌配对失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#令牌配对失败",children:"#"}),"令牌配对失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设置期间配对失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置期间配对失败",children:"#"}),"症状：设置期间配对失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 无法从 Victron GX 设备请求令牌凭据。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"在 GX 设备上启用配对模式。"}),`
`,(0,i.jsx)(s.li,{children:"在 120 秒内在 Home Assistant 中提交配对表单。"}),`
`,(0,i.jsx)(s.li,{children:"如果配对模式已过期，请重新启用它并重试表单。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"没有传感器出现",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#没有传感器出现",children:"#"}),"没有传感器出现"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状集成已设置但未创建任何实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成已设置但未创建任何实体",children:"#"}),"症状：集成已设置但未创建任何实体"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"集成无法从 MQTT 主题发现或创建实体。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认您的 Victron 设备正在发布 MQTT 主题。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(s.strong,{children:"System"}),"（系统）> ",(0,i.jsx)(s.strong,{children:"Logs"}),"（日志）下检查 Home Assistant 日志，查看是否有任何错误消息。"]}),`
`,(0,i.jsx)(s.li,{children:"确保 Victron 设备上的 MQTT 服务正在运行且配置正确。"}),`
`,(0,i.jsxs)(s.li,{children:["尝试在集成设置中增加 ",(0,i.jsx)(s.strong,{children:"Elevated tracing"}),"（增强跟踪）选项以获取更详细的日志。"]}),`
`]}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvictron_gx.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新身份验证",text:"重新身份验证",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"减少-recorder-存储",text:"减少 Recorder 存储",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"传感器",text:"传感器",depth:4},{id:"二进制传感器",text:"二进制传感器",depth:4},{id:"数字number",text:"数字（number）",depth:4},{id:"选择select",text:"选择（select）",depth:4},{id:"设备跟踪器",text:"设备跟踪器",depth:4},{id:"开关",text:"开关",depth:4},{id:"时间",text:"时间",depth:4},{id:"按钮",text:"按钮",depth:4},{id:"更新",text:"更新",depth:4},{id:"已知限制",text:"已知限制",depth:2},{id:"示例",text:"示例",depth:2},{id:"电池电量低时发送通知",text:"电池电量低时发送通知",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接",text:"无法连接",depth:3},{id:"症状设置期间连接失败",text:"症状：设置期间连接失败",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"身份验证失败",text:"身份验证失败",depth:3},{id:"症状设置期间出现身份验证错误",text:"症状：设置期间出现身份验证错误",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"令牌配对失败",text:"令牌配对失败",depth:3},{id:"症状设置期间配对失败",text:"症状：设置期间配对失败",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"没有传感器出现",text:"没有传感器出现",depth:3},{id:"症状集成已设置但未创建任何实体",text:"症状：集成已设置但未创建任何实体",depth:4},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Victron GX",headingTitle:"Victron GX",frontmatter:{title:"Victron GX",ha_release:2026.5,ha_domain:"victron_gx",related:[{url:"https://www.victronenergy.com/communication-centres/cerbo-gx"},{title:"Cerbo GX 通信中心"},{url:"https://github.com/tomer-w/victron_mqtt"},{title:"Victron MQTT Python 库"},{url:"https://tomer-w.github.io/victron_mqtt/"},{title:"支持的实体文档"}],ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tomer-w"],ha_platforms:["binary_sensor","button","device_tracker","diagnostics","number","select","sensor","switch","time","update"],description:"使用 MQTT 将 Victron Energy GX 设备连接到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 MQTT 将 Victron Energy GX 设备连接到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);