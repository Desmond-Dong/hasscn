"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0f"],{nc0(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"škoda",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#škoda",children:"#"}),"Škoda"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Škoda"})," 集成 集成可让您在 Home Assistant 中监控您的 ",(0,i.jsx)(s.a,{href:"https://www.skoda-auto.com",rel:"noopener noreferrer",target:"_blank",children:"Škoda"})," 车辆并控制其部分功能。它通过官方 Škoda B2C 公共 API 从 Škoda Connect 获取车辆信息。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.h3,{id:"监控车辆状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监控车辆状态",children:"#"}),"监控车辆状态"]}),`
`,(0,i.jsx)(s.p,{children:"随时了解里程、燃油或电池电量以及预计续航里程。在仪表盘和自动化中使用这些信息，或跟踪车辆随时间的使用情况。"}),`
`,(0,i.jsxs)(s.h3,{id:"监控和控制充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#监控和控制充电",children:"#"}),"监控和控制充电"]}),`
`,(0,i.jsx)(s.p,{children:"跟踪电池的充电状态、电动续航里程、充电功率、充电状态以及预计充满所需时间。在充电开始、结束或意外中断时收到通知。"}),`
`,(0,i.jsx)(s.p,{children:"可以从 Home Assistant 启动或停止充电，例如只在电价便宜时充电。您还可以更改充电上限，例如仅在长途出行前充至 100%。该集成无法安排充电计划。"}),`
`,(0,i.jsxs)(s.h3,{id:"控制空调和监控辅助加热",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制空调和监控辅助加热",children:"#"}),"控制空调和监控辅助加热"]}),`
`,(0,i.jsx)(s.p,{children:"查看目标车内温度，以及在温控运行时预计达到目标温度的时间。对于支持的车辆，您还可以监控辅助加热模式及其预计完成时间。"}),`
`,(0,i.jsx)(s.p,{children:"启动或停止空调并更改目标温度，例如在出发前为车辆加热或制冷。对于支持的车辆，您还可以启动或停止主动通风。该集成无法启动或停止辅助加热。部分燃油车辆不提供目标温度功能。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的车辆",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的车辆",children:"#"}),"支持的车辆"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["可通过 ",(0,i.jsx)(s.strong,{children:"Škoda Connect"})," 和 ",(0,i.jsx)(s.a,{href:"https://public.api.connect.skoda-auto.cz/docs",rel:"noopener noreferrer",target:"_blank",children:"Škoda 公共 API"})," 使用的车辆。"]}),`
`]}),`
`,(0,i.jsxs)(d.P,{type:"important",title:"Important",children:[(0,i.jsx)(s.p,{children:`
可用实体取决于车辆的车型、动力系统、配置以及有效的 Škoda Connect 服务。例如，燃油传感器仅适用于燃油发动机和混合动力车辆，而充电传感器仅适用于支持充电的车辆。`}),(0,i.jsxs)(s.p,{children:["在设置集成之前，请先在 ",(0,i.jsx)(s.a,{href:"https://go.skoda.eu/myskoda",rel:"noopener noreferrer",target:"_blank",children:"MyŠkoda 应用"}),"中激活 Škoda Connect。当 Škoda Connect 服务到期后，与该服务关联的实体将不再可用。您可以在 ",(0,i.jsx)(s.a,{href:"https://shop.skoda-connect.com/",rel:"noopener noreferrer",target:"_blank",children:"Škoda Connect Shop"})," 中续订服务。"]})]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 Škoda Connect 处于激活状态，并且您的账户中至少注册了一辆车。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.a,{href:"https://go.skoda.eu/api-keys",rel:"noopener noreferrer",target:"_blank",children:"MyŠkoda 应用"}),"中，前往 ",(0,i.jsx)(s.strong,{children:"Profile"}),"（个人资料）> ",(0,i.jsx)(s.strong,{children:"Smart Home"}),"（智能家居），为要添加的车辆生成一个 API 密钥。密钥显示时请立即复制，因为之后无法再次查看。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到车辆的 17 位",(0,i.jsx)(s.strong,{children:"车辆识别码（VIN）"}),"。它可以在 MyŠkoda 应用、车辆登记文件以及车辆本身上找到。"]}),`
`]}),`
`,(0,i.jsx)(d.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
API 密钥按车辆发放。如果您想添加多辆车，请为每辆车分别生成一个 API 密钥。`})}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Škoda device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=skoda",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=skoda",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Škoda"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Vehicle VIN (17 characters)"})}),"：您车辆的 17 位车辆识别码（VIN）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：在 MyŠkoda 应用中 ",(0,i.jsx)(s.strong,{children:"Profile"}),"（个人资料）> ",(0,i.jsx)(s.strong,{children:"Smart Home"}),"（智能家居）下生成的 API 密钥。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Škoda"})," 集成提供以下实体。可用实体取决于车辆的配置和动力系统。"]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Lock（车锁）"}),"：车辆是否未上锁。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Doors（车门）"}),"：是否有车门打开。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Windows（车窗）"}),"：是否有车窗打开。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Sunroof（天窗）"}),"：天窗是否打开，适用于带天窗的车辆。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Trunk（后备箱）"}),"：后备箱是否打开。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Hood（引擎盖）"}),"：引擎盖是否打开。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Lights（车灯）"}),"：车灯是否开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charging cable（充电线）"}),"：充电线是否已插入，适用于支持充电的车辆。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Air conditioning（空调）"}),"：空调是否正在运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auxiliary heating（辅助加热）"}),"：辅助加热是否正在运行，适用于配备该功能的车辆。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"空调climate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Air conditioning（空调）"}),"：启动或停止空调，并设置目标车内温度，范围为 16 至 30 °C，步长 0.5 °C，适用于支持远程温控的车辆。显示车辆是在加热、制冷还是通风。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"当车辆未接入充电线时，允许空调使用车辆电池运行。如果在空调关闭时更改目标温度，新温度将在下次启动时使用。如果不知道目标温度，车辆将使用其自身设置。"}),`
`,(0,i.jsxs)(s.h3,{id:"设备追踪器device-tracker",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器device-tracker",children:"#"}),"设备追踪器（Device tracker）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Parking position（停车位置）"}),"：车辆停放的位置。设备追踪器以车辆命名，并使用车辆的渲染图作为其图片。车辆行驶时，位置未知。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsx)(s.p,{children:"数字实体仅为车辆支持远程更改的设置创建。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charge limit（充电上限）"}),"：停止充电时的电池电量，范围为 50 至 100%，步长 10%，适用于支持充电的车辆。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"车辆会在短暂延迟后应用新值。更改后，数字实体将显示请求的值，直到下一次数据更新报告实际值。"}),`
`,(0,i.jsxs)(s.h3,{id:"传感器sensor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Mileage（里程）"}),"：总行驶距离，来自里程表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Fuel level（燃油液位）"}),"：当前燃油液位（%），适用于燃油或混合动力车辆。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Battery state of charge（电池充电状态）"}),"：当前电池电量（%），适用于带电池的车辆（BEV 或 PHEV）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Total range（总续航）"}),"：所有动力系统综合的预计续航里程。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Electric range（电动续航）"}),"：仅电动模式的预计续航里程，适用于带电池的车辆（BEV 或 PHEV）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Air conditioning remaining time（空调剩余时间）"}),"：温控运行时，预计达到目标车内温度的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charging power（充电功率）"}),"：当前充电功率，在车辆正在充电时。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charging state（充电状态）"}),"：",(0,i.jsx)(s.code,{children:"charging"}),"、",(0,i.jsx)(s.code,{children:"connect_cable"}),"、",(0,i.jsx)(s.code,{children:"ready_for_charging"}),"、",(0,i.jsx)(s.code,{children:"conserving"}),"、",(0,i.jsx)(s.code,{children:"discharging"})," 或 ",(0,i.jsx)(s.code,{children:"charging_interrupted"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Time to full charge（充满所需时间）"}),"：充电时，预计电池达到充电上限的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charge type（充电类型）"}),"：",(0,i.jsx)(s.code,{children:"ac"}),"、",(0,i.jsx)(s.code,{children:"dc"}),"、",(0,i.jsx)(s.code,{children:"off"})," 或 ",(0,i.jsx)(s.code,{children:"not_charging"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auxiliary heating mode（辅助加热模式）"}),"：辅助加热启动时的模式（加热或通风），适用于配备该功能的车辆。它不显示辅助加热是否正在运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Auxiliary heating remaining duration（辅助加热剩余时长）"}),"：辅助加热运行时，预计完成的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Target cabin temperature（目标车内温度）"}),"：在车辆/MyŠkoda 应用中为温控/辅助空调配置的车内温度（如支持）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"诊断传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Registration plate（车牌）"}),"：车辆的车牌号（如果在 MyŠkoda 中设置）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,i.jsx)(s.p,{children:"开关仅为车辆支持远程执行的命令创建。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Charging（充电）"}),"：启动或停止充电。车辆充电时为开启状态。只有在充电线连接时才能开始充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Active ventilation（主动通风）"}),"：启动或停止主动通风，适用于支持的车辆。当车辆报告通风或预热时为开启状态。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"车辆会在短暂延迟后应用命令。切换后，开关将显示请求的状态，直到下一次数据更新报告实际状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"在仪表盘上显示车辆渲染图",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在仪表盘上显示车辆渲染图",children:"#"}),"在仪表盘上显示车辆渲染图"]}),`
`,(0,i.jsx)(s.p,{children:"设备追踪器使用车辆的渲染图作为其图片，例如在地图上。要在仪表盘上显示完整的渲染图："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在仪表盘中添加",(0,i.jsx)(s.a,{href:"/home-assistant/dashboards/picture-entity/index.html",children:"图片实体卡片"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Entity"}),"（实体）中，选择您车辆的设备追踪器。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开 ",(0,i.jsx)(s.strong,{children:"Show entity picture"}),"（显示实体图片）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"充电中断时收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电中断时收到通知",children:"#"}),"充电中断时收到通知"]}),`
`,(0,i.jsx)(s.p,{children:"如果充电在车辆充满之前意外停止，则发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Notify me if charging is interrupted"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.your_vehicle_charging_state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "charging_interrupted"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_phone_john_doe"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 🚘 Škoda"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Charging was interrupted."'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Škoda"})," 集成每 5 分钟轮询一次当前车辆状态。"]}),`
`,(0,i.jsx)(s.p,{children:"Škoda 公共 API 对每个车辆识别码（VIN）实施速率限制。如果达到限制，集成会在再次尝试获取数据之前进行等待。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成可以启动和停止充电、主动通风和空调，并可以更改充电上限和目标车内温度。它无法控制辅助加热、安排充电计划，也无法锁定或解锁车辆。"}),`
`,(0,i.jsx)(s.li,{children:"可用传感器取决于车辆的车型、动力系统、配置以及 Škoda Connect 许可证的有效性。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体变为不可用或设置时出现速率限制错误",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体变为不可用或设置时出现速率限制错误",children:"#"}),"实体变为不可用，或设置时出现速率限制错误"]}),`
`,(0,i.jsx)(s.p,{children:"Škoda 公共 API 对每个车辆识别码（VIN）实施速率限制。如果达到限制，请等待速率限制窗口重置。现有的集成条目会自动重试。如果在添加集成时发生错误，请在限制重置后重新提交配置表单。"}),`
`,(0,i.jsxs)(s.h3,{id:"重新认证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新认证",children:"#"}),"重新认证"]}),`
`,(0,i.jsx)(s.p,{children:"如果 API 密钥过期或被撤销，集成将无法再从车辆获取数据，Home Assistant 会要求您重新认证："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 MyŠkoda 应用的 ",(0,i.jsx)(s.strong,{children:"Profile"}),"（个人资料）> ",(0,i.jsx)(s.strong,{children:"Smart Home"}),"（智能家居）下，或通过 ",(0,i.jsx)(s.a,{href:"https://go.skoda.eu/api-keys",rel:"noopener noreferrer",target:"_blank",children:"Škoda API 密钥门户"}),"生成新的 API 密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并打开要求您重新认证的 Škoda 条目。"]}),`
`,(0,i.jsx)(s.li,{children:"输入新的 API 密钥。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 会针对车辆检查新密钥并重新加载集成。您无需移除并重新添加车辆。"}),`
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
`]}),`
`,(0,i.jsxs)(s.p,{children:["移除集成后，如果您不再需要相关的 API 密钥，可以选择在 MyŠkoda 应用中或通过",(0,i.jsx)(s.a,{href:"https://go.skoda.eu/api-keys",rel:"noopener noreferrer",target:"_blank",children:"网页门户"}),"撤销它。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fskoda.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"监控车辆状态",text:"监控车辆状态",depth:3},{id:"监控和控制充电",text:"监控和控制充电",depth:3},{id:"控制空调和监控辅助加热",text:"控制空调和监控辅助加热",depth:3},{id:"支持的车辆",text:"支持的车辆",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"设备追踪器device-tracker",text:"设备追踪器（Device tracker）",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"在仪表盘上显示车辆渲染图",text:"在仪表盘上显示车辆渲染图",depth:3},{id:"充电中断时收到通知",text:"充电中断时收到通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"实体变为不可用或设置时出现速率限制错误",text:"实体变为不可用，或设置时出现速率限制错误",depth:3},{id:"重新认证",text:"重新认证",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Škoda",headingTitle:"Škoda",frontmatter:{title:"Škoda",ha_release:2026.11,ha_iot_class:"Cloud Polling",ha_codeowners:["@TomVSB","@DavidMagyarics","@dvx76"],ha_domain:"skoda",ha_integration_type:"device",ha_config_flow:!0,ha_categories:["vehicles_transport.cars_evs"],ha_platforms:["binary_sensor","climate","device_tracker","number","sensor","switch"],ha_quality_scale:"bronze",related:[{url:"https://public.api.connect.skoda-auto.cz/docs"},{title:"Škoda 公共 API 文档"}],ha_category:["Cars & EVs"],description:"在 Home Assistant 中设置 Škoda 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Škoda 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);