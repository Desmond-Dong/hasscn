"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0e5"],{axW(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"a-better-routeplannerabrp",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-better-routeplannerabrp",children:"#"}),"A Better Routeplanner（ABRP）"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"A Better Routeplanner (ABRP)"})," 集成 可将您的 ABRP 账户连接到 Home Assistant，让您能在一个地方监控您的电动汽车。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(s.p,{children:"使用此集成来跟踪电池电量和续航里程，然后在仪表盘和自动化中使用这些数据。"}),`
`,(0,n.jsx)(s.p,{children:"您还可以通过动作将数据从 Home Assistant 发送到 ABRP，例如来自车辆自身集成的荷电状态，以便 ABRP 从正确的起点规划路线。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成适用于 ",(0,n.jsx)(s.a,{href:"https://abetterrouteplanner.com/",rel:"noopener noreferrer",target:"_blank",children:"A Better Routeplanner"})," 云服务支持且已添加到您的 ABRP 车库中的电动汽车。"]}),`
`,(0,n.jsx)(s.p,{children:"ABRP 支持 Tesla、Rivian、Hyundai、Kia、BMW、Audi、Mercedes-Benz、Ford、Volkswagen、Polestar 和 Volvo 等品牌的许多车型。"}),`
`,(0,n.jsx)(s.p,{children:"此集成不会直接连接到您的车辆。它使用 ABRP 已经拥有的您车辆的遥测数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"非电动汽车。"}),`
`,(0,n.jsx)(s.li,{children:"未添加到您的 ABRP 车库中的车辆。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个 ",(0,n.jsx)(s.a,{href:"https://abetterrouteplanner.com/",rel:"noopener noreferrer",target:"_blank",children:"A Better Routeplanner"})," 账户。"]}),`
`,(0,n.jsx)(s.li,{children:"您的 ABRP 车库中至少有一辆车。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 集成已加载。它包含在 ",(0,n.jsx)(s.code,{children:"default_config:"})," 中，而该配置默认启用。如果您从 configuration.yaml 中移除了 ",(0,n.jsx)(s.code,{children:"default_config:"}),"，请改为添加 ",(0,n.jsx)(s.code,{children:"cloud:"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 A Better Routeplanner（ABRP） hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=abrp",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=abrp",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"A Better Routeplanner（ABRP）"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在设置期间，您需要登录 ABRP，并且您的 ABRP 车库中的每辆车都会添加到 Home Assistant。登录使用 Home Assistant Link 提供的账户关联功能。此服务免费，且不需要 Home Assistant Link 订阅，因此您不需要 API 凭据或开发者应用。"}),`
`,(0,n.jsx)(s.p,{children:"要监控来自多个 ABRP 账户的车辆，请为每个账户添加一次集成。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"您的 ABRP 车库中的每辆车都会作为一个 Home Assistant 设备添加。"}),`
`,(0,n.jsx)(s.p,{children:"遥测实体会在数据可用时添加。如果 ABRP 尚未收到某个特定指标，该实体会在首次更新后出现。"}),`
`,(0,n.jsxs)(s.h3,{id:"设备卡片型号名称",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备卡片型号名称",children:"#"}),"设备卡片型号名称"]}),`
`,(0,n.jsx)(s.p,{children:"当 ABRP 有目录匹配时，设备卡片会显示友好的车辆名称。如果没有匹配项，Home Assistant 会回退到 ABRP 的原始类型代码标识符。"}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"SoC"}),"：电池电量百分比。有关详细信息，请参阅",(0,n.jsx)(s.a,{href:"#state-of-charge-and-state-of-energy",children:"荷电状态与能量状态"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"SoE"}),"：估计的电池能量，默认以千瓦时（kWh）显示。有关详细信息，请参阅",(0,n.jsx)(s.a,{href:"#state-of-charge-and-state-of-energy",children:"荷电状态与能量状态"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"续航里程"}),"：估计的剩余续航里程。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"功率"}),"：当前充电或放电功率。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"HVAC 功率"}),"：用于加热和空调的功率。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"充电状态"}),"：车辆是否正在充电以及如何充电。可能的状态包括："]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"充电状态"}),"：车辆是否正在充电以及如何充电。有关详细信息，请参阅",(0,n.jsx)(s.a,{href:"#ac-and-dc-charging",children:"交流充电和直流充电"}),"。可能的状态包括："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电（交流）"}),"：车辆正在使用交流充电器充电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电（直流）"}),"：车辆正在使用直流快充充电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电"}),"：车辆正在充电，但充电类型未知。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已连接电源"}),"：车辆已连接到充电器，但未充电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未充电"}),"：车辆未充电，且未报告为已插电。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"电压"}),"：电池组电压。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"电流"}),"：电池组电流。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"电池温度"}),"：电池组温度。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"最低电池温度"}),"：电池电芯的最低温度。此传感器",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"最高电池温度"}),"：电池电芯的最高温度。此传感器",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"车内温度"}),"：车辆内部温度。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"外部温度"}),"：车外空气温度。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"驾驶状态"}),"：车辆所处的挡位。可能的状态包括："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"驻车"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"倒车"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"空挡"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"前进"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"里程表"}),"：累计行驶距离。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"校准参考消耗量"}),"：ABRP 为车辆校准后的",(0,n.jsx)(s.a,{href:"https://abrp.featurebase.app/articles/3305478-reference-consumption",rel:"noopener noreferrer",target:"_blank",children:"参考消耗量"}),"，以每单位距离的能量表示。这是根据实时数据调整的稳态基线，而不是实时消耗量。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"健康状态"}),"：估计的电池健康百分比。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"电池容量"}),"：估计的可用电池容量。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"荷电状态与能量状态",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#荷电状态与能量状态",children:"#"}),"荷电状态与能量状态"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"SoC"})," 和 ",(0,n.jsx)(s.strong,{children:"SoE"})," 传感器都描述电池有多满，但测量方式不同。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"SoC"}),"（荷电状态）是电池电量占可用电池总容量的百分比。值 ",(0,n.jsx)(s.code,{children:"80"})," 表示可用电池已充满 80%。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"SoE"}),"（能量状态）是电池中剩余的能量，以千瓦时（kWh）为单位。值 ",(0,n.jsx)(s.code,{children:"45"})," 表示大约有 45 kWh 可用。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["对于简单的电池电量自动化，例如电量低时发送通知，请使用 ",(0,n.jsx)(s.strong,{children:"SoC"}),"。当您想要能量数值而不是百分比时，请使用 ",(0,n.jsx)(s.strong,{children:"SoE"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"ABRP 从您车辆的数据源报告这些值，因此车辆可能报告其中一个而不报告另一个。传感器会在 ABRP 收到其第一个值后出现。"}),`
`,(0,n.jsxs)(s.h4,{id:"交流充电和直流充电",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交流充电和直流充电",children:"#"}),"交流充电和直流充电"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"充电状态"}),"传感器报告您的车辆是否正在充电。当 ABRP 知道充电类型时，该传感器也会报告该类型。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电（交流）"}),"：车辆正在使用交流电（AC）充电，例如通过壁挂式充电盒或公共交流充电点。车辆的车载充电器将交流电转换为电池所需的直流电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电（直流）"}),"：车辆正在使用直流电（DC）充电，来自直流快充。充电器直接向电池提供直流电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电"}),"：车辆正在充电，但 ABRP 不知道充电类型。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["其他状态 ",(0,n.jsx)(s.strong,{children:"已连接电源"})," 和 ",(0,n.jsx)(s.strong,{children:"未充电"})," 并不描述充电类型。ABRP 从您车辆的数据源报告状态，因此可用状态取决于您的车辆共享的内容。"]}),`
`,(0,n.jsx)(s.p,{children:"您可以在自动化中使用充电状态，例如在车辆开始直流快充时收到通知。"}),`
`,(0,n.jsxs)(s.h3,{id:"设备追踪器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"位置"}),"：车辆最后已知的 GPS 位置。它在车辆首次报告位置时添加，并列在设备页面的 ",(0,n.jsx)(s.strong,{children:"诊断"})," 下。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"控制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制",children:"#"}),"控制"]}),`
`,(0,n.jsx)(s.p,{children:"此集成不控制您的车辆。它不提供启动充电、停止充电、气候控制或上锁和解锁等车辆控制动作。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"a-better-routeplanner-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-better-routeplanner-自动化示例",children:"#"}),"A Better Routeplanner 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"借助 Home Assistant 中的车辆电池数据，您可以在自动化中对电量水平作出反应。以下是一些帮助您入门的想法。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化电池电量低于-20-时通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电池电量低于-20-时通知",children:"#"}),"自动化：电池电量低于 20% 时通知"]}),`
`,(0,n.jsx)(s.p,{children:"当车辆电池电量低于 20% 时在手机上收到通知，以便记得充电。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态跨越阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您车辆的 SoC 传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低于"}),"：",(0,n.jsx)(s.code,{children:"20"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：我的手机"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"低电量通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify low battery"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_ev_soc"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_phone"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: \"Battery low: {{ states('sensor.my_ev_soc') }}% remaining.\""})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化高于-80-时关闭充电插座",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化高于-80-时关闭充电插座",children:"#"}),"自动化：高于 80% 时关闭充电插座"]}),`
`,(0,n.jsxs)(s.p,{children:["当车辆电池电量超过 80% 后，通过关闭为充电器供电的智能插座或开关来停止充电。该自动化在 ",(0,n.jsx)(s.strong,{children:"SoC"})," 值升高超过 80 时运行，因此恰好 80% 的读数不会关闭插座。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态跨越阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您车辆的 SoC 传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"：",(0,n.jsx)(s.code,{children:"80"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：关闭开关
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：充电插座的开关"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"电量超过 80% 时关闭充电插座的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Stop charging above 80%"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_ev_soc"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 80"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_off"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.garage_ev_outlet"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化将来自另一个集成的荷电状态发送到-abrp",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化将来自另一个集成的荷电状态发送到-abrp",children:"#"}),"自动化：将来自另一个集成的荷电状态发送到 ABRP"]}),`
`,(0,n.jsx)(s.p,{children:"如果车辆自身的集成报告电池电量，请在每次变化时将其转发给 ABRP，以便路线规划始终从当前值开始。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：状态
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：来自车辆集成的电池电量传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"至"}),"：任意状态（忽略属性变化）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"条件"}),`：模板
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"值模板"}),"：",(0,n.jsx)(s.code,{children:"{{ is_number(trigger.to_state.state) }}"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送遥测
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"车辆"}),"：您在 ABRP 中的车辆"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"荷电状态"}),"：",(0,n.jsx)(s.code,{children:"{{ trigger.to_state.state | float }}"}),"。数字字段不接受模板，因此请在动作上选择 ",(0,n.jsx)(s.strong,{children:"在 YAML 中编辑"})," 来输入它。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"向 ABRP 发送充电状态的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Send battery level to ABRP"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_ev_battery_level"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      to:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      value_template: "{{ is_number(trigger.to_state.state) }}"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: abrp.send_telemetry"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        vehicle: 0d462c0c4c0b064b1a91cdbd1ffcbd31"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        soc: "{{ trigger.to_state.state | float }}"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"当 ABRP 收到车辆更新时，遥测会从 ABRP 近实时推送。如果实时流连接断开，集成会自动重新连接。"}),`
`,(0,n.jsx)(s.p,{children:"每个传感器显示 ABRP 拥有的您车辆的最新值。某些遥测（例如功率和电压）仅在您的车辆主动报告时变化，通常是在行驶或充电时。"}),`
`,(0,n.jsx)(s.p,{children:"当 ABRP 收到您车辆的新位置时，设备追踪器会更新。"}),`
`,(0,n.jsxs)(s.p,{children:["该集成还会每小时检查您的 ABRP 车库。新车辆（包括与您共享的车辆）会自动添加，其传感器会在车辆首次报告数据时出现。如果您在 ABRP 中重命名车辆，其设备名称也会更新，除非您在 Home Assistant 中重命名了该设备。离开您车库的车辆会自动移除。有关详细信息，请参阅",(0,n.jsx)(s.a,{href:"#removing-a-vehicle",children:"移除车辆"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.h3,{id:"车辆控制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆控制",children:"#"}),"车辆控制"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成不控制您的车辆。它可以向 ABRP 发送遥测数据，但不能向车辆发送命令。要向您的车辆发送命令，请使用您车辆的制造商集成，例如 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/tesla_fleet/index.html",children:"Tesla Fleet"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/volvo/index.html",children:"Volvo"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/renault/index.html",children:"Renault"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/nissan_leaf/index.html",children:"Nissan Leaf"})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/subaru/index.html",children:"Subaru"}),"。可用命令（例如充电、气候控制或上锁）取决于制造商集成和您的车辆。"]}),`
`,(0,n.jsxs)(s.h3,{id:"遥测可用性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥测可用性",children:"#"}),"遥测可用性"]}),`
`,(0,n.jsx)(s.p,{children:"数据的新鲜度和准确性取决于 ABRP 和您车辆制造商的数据源。车辆获得哪些传感器取决于 ABRP 为其收到的数据，因此某些车辆永远不会获得某些传感器。某些实体仅在收到第一个值后出现。"}),`
`,(0,n.jsxs)(s.h3,{id:"车辆位置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆位置",children:"#"}),"车辆位置"]}),`
`,(0,n.jsx)(s.p,{children:"位置按 ABRP 报告的方式显示。对于没有与 ABRP 直接连接的车辆，位置可能来自 ABRP 手机应用，因此设备追踪器会改为显示您手机的位置。"}),`
`,(0,n.jsxs)(s.h3,{id:"车辆品牌和型号",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆品牌和型号",children:"#"}),"车辆品牌和型号"]}),`
`,(0,n.jsx)(s.p,{children:"如果 ABRP 无法提供车辆的品牌和型号，其设备会改为显示 ABRP 的原始车辆类型代码。当品牌和型号可用时，每小时的车库检查会更新设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"路线规划",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#路线规划",children:"#"}),"路线规划"]}),`
`,(0,n.jsx)(s.p,{children:"路线规划详情（例如目的地和充电停靠点）不会公开。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"我的某辆车缺少一个传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的某辆车缺少一个传感器",children:"#"}),"我的某辆车缺少一个传感器"]}),`
`,(0,n.jsx)(s.p,{children:"如果缺少某个传感器，通常是因为 ABRP 尚未收到该指标。"}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"驾驶车辆或开始充电。"}),`
`,(0,n.jsx)(s.li,{children:"等待 ABRP 收到新的遥测数据。"}),`
`,(0,n.jsx)(s.li,{children:"再次检查 Home Assistant。新实体会自动添加。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"身份验证错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证错误",children:"#"}),"身份验证错误"]}),`
`,(0,n.jsx)(s.p,{children:"如果 ABRP 不再接受您的登录，实体会变为不可用，Home Assistant 会要求您重新登录。"}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["确认您可以在 ",(0,n.jsx)(s.a,{href:"https://abetterrouteplanner.com/",rel:"noopener noreferrer",target:"_blank",children:"A Better Routeplanner"})," 网站上登录您的账户。"]}),`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"需要处理"})," 下，在 ",(0,n.jsx)(s.strong,{children:"A Better Routeplanner"})," 卡片上选择 ",(0,n.jsx)(s.strong,{children:"重新配置"}),"，然后确认。"]}),`
`,(0,n.jsxs)(s.li,{children:["使用同一个 ABRP 账户登录。如果您使用其他账户登录，重新身份验证会停止。要重试，请选择条目旁边的三点 [mdi:dots-vertical] 菜单，选择 ",(0,n.jsx)(s.strong,{children:"重新加载"}),"，然后再次选择 ",(0,n.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"登录后，集成会重新加载，您的实体会再次更新。"}),`
`,(0,n.jsxs)(s.h3,{id:"设置因有关-default_config-的消息而停止",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置因有关-default_config-的消息而停止",children:"#"}),"设置因有关 default_config 的消息而停止"]}),`
`,(0,n.jsxs)(s.p,{children:["如果设置停止并要求您在启用 ",(0,n.jsx)(s.code,{children:"default_config"})," 的情况下运行 Home Assistant，则表示 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 集成未加载。将 ",(0,n.jsx)(s.code,{children:"default_config:"})," 或 ",(0,n.jsx)(s.code,{children:"cloud:"})," 添加到您的 configuration.yaml，重启 Home Assistant，然后再次添加该集成。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器状态似乎过时",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器状态似乎过时",children:"#"}),"传感器状态似乎过时"]}),`
`,(0,n.jsx)(s.p,{children:"当车辆停放且未报告数据时，这是预期行为。每个传感器会继续显示 ABRP 拥有的最新值。"}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 显示的数据与 A Better Routeplanner 应用和网站相同，因此您可以进行比较。如果该值在 ABRP 中看起来同样旧，则表示您的车辆尚未发送新的遥测数据，Home Assistant 中没有需要修复的内容。"}),`
`,(0,n.jsxs)(s.h3,{id:"实体显示为不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体显示为不可用",children:"#"}),"实体显示为不可用"]}),`
`,(0,n.jsxs)(s.p,{children:["当集成无法再与 ABRP 进行身份验证时，实体会变为不可用。要解决此问题，请按照",(0,n.jsx)(s.a,{href:"#authentication-errors",children:"身份验证错误"}),"中的步骤操作。如果 Home Assistant 启动时无法访问 ABRP，实体将保持不可用，直到集成连接成功。它会自动重试。在普通连接中断期间，实体会在集成重新连接时保留其最新值。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果问题仍然存在，请启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重现该问题，并在问题报告中包含日志。"]}),`
`,(0,n.jsxs)(s.h2,{id:"社区说明",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#社区说明",children:"#"}),"社区说明"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您需要帮助，请使用 ",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 社区论坛"}),"，并在可能时分享调试日志和详细信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]}),`
`,(0,n.jsxs)(s.h3,{id:"移除车辆",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除车辆",children:"#"}),"移除车辆"]}),`
`,(0,n.jsx)(s.p,{children:"当车辆离开您的 ABRP 车库时，Home Assistant 会自动移除其设备和实体。当您从车库中移除该车辆，或车主停止与您共享它时，就会发生这种情况。"}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会在集成加载时以及之后每小时检查您的车库，因此移除最多可能需要大约一小时。如果在检查期间无法访问 ABRP，则不会移除任何内容。"}),`
`,(0,n.jsx)(s.p,{children:"如果您从 ABRP 车库中移除了所有车辆，Home Assistant 不会自动移除它们。在这种情况下，请移除该 ABRP 账户的集成条目。"}),`
`,(0,n.jsx)(s.p,{children:"如果您设置了多个 ABRP 账户，并且某辆车与其中多个账户共享，则该车辆只会从它离开车库的那个账户中移除。"}),`
`,(0,n.jsx)(s.p,{children:"如果该车辆回到您的车库，它会在下一次车库检查时再次添加。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fabrp.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"设备卡片型号名称",text:"设备卡片型号名称",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"荷电状态与能量状态",text:"荷电状态与能量状态",depth:4},{id:"交流充电和直流充电",text:"交流充电和直流充电",depth:4},{id:"设备追踪器",text:"设备追踪器",depth:3},{id:"控制",text:"控制",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"a-better-routeplanner-自动化示例",text:"A Better Routeplanner 自动化示例",depth:2},{id:"自动化电池电量低于-20-时通知",text:"自动化：电池电量低于 20% 时通知",depth:3},{id:"自动化高于-80-时关闭充电插座",text:"自动化：高于 80% 时关闭充电插座",depth:3},{id:"自动化将来自另一个集成的荷电状态发送到-abrp",text:"自动化：将来自另一个集成的荷电状态发送到 ABRP",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"车辆控制",text:"车辆控制",depth:3},{id:"遥测可用性",text:"遥测可用性",depth:3},{id:"车辆位置",text:"车辆位置",depth:3},{id:"车辆品牌和型号",text:"车辆品牌和型号",depth:3},{id:"路线规划",text:"路线规划",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"我的某辆车缺少一个传感器",text:"我的某辆车缺少一个传感器",depth:3},{id:"身份验证错误",text:"身份验证错误",depth:3},{id:"设置因有关-default_config-的消息而停止",text:"设置因有关 default_config 的消息而停止",depth:3},{id:"传感器状态似乎过时",text:"传感器状态似乎过时",depth:3},{id:"实体显示为不可用",text:"实体显示为不可用",depth:3},{id:"社区说明",text:"社区说明",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"移除车辆",text:"移除车辆",depth:3}],title:"A Better Routeplanner（ABRP）",headingTitle:"A Better Routeplanner（ABRP）",frontmatter:{title:"A Better Routeplanner（ABRP）",ha_categories:["vehicles_transport.cars_evs"],ha_release:2026.11,ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@mtandersson"],ha_domain:"abrp",ha_platforms:["device_tracker","diagnostics","sensor"],ha_integration_type:"hub",ha_quality_scale:"silver",related:[{docs:"/integrations/tesla_fleet/"},{title:"Tesla Fleet"},{docs:"/integrations/volvo/"},{title:"Volvo"},{docs:"/integrations/renault/"},{title:"Renault"},{docs:"/integrations/nissan_leaf/"},{title:"Nissan Leaf"},{docs:"/integrations/subaru/"},{title:"Subaru"}],ha_category:["Cars & EVs"],description:"有关如何将 A Better Routeplanner 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 A Better Routeplanner 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);