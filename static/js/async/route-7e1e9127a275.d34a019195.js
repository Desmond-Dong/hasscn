"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pbe"],{CN(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"zonneplan",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zonneplan",children:"#"}),"Zonneplan"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Zonneplan"})," 集成 集成可让您从 ",(0,r.jsx)(s.a,{href:"https://www.zonneplan.nl/",rel:"noopener noreferrer",target:"_blank",children:"Zonneplan"}),` 获取电价和燃气价格信息。Zonneplan 是一家荷兰的动态能源合同和能源服务提供商，产品包括家用电池和电动汽车充电桩。
该集成目前提供电价和燃气价格实体、您当月的用电和用气量及费用、Zonneplan 家用电池的状态、控制模式和设置，以及您的电动汽车充电桩的状态。它还提供一个动作，可返回所有已知的电价，例如用于规划电动汽车的充电时间。`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"要使用此集成，您需要一个有效的 Zonneplan 账户。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Zonneplan hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zonneplan",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zonneplan",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Zonneplan"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在设置过程中，系统会要求您输入与 Zonneplan 账户关联的电子邮箱地址。随后 Zonneplan 会向该邮箱发送一次性密码，您需要输入该密码以完成设置。"}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"Zonneplan 集成会定期从 Zonneplan 云端 API 获取数据：价格和用量每 15 分钟更新一次，每台家用电池的状态和控制模式每 5 分钟更新一次（电池设置随控制模式一同刷新），每台电动汽车充电桩的状态每分钟更新一次。价格传感器还会在每刻钟开始时更新，使用上次更新获取的价格。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"当前电价"}),"：当前小时的电价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"当前刻钟电价"}),"：当前刻钟的电价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"下一小时电价"}),"：下一小时的电价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"当前电价费率组"}),"：Zonneplan 对当前小时价格的分类：低、正常或高。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"当前可持续性评分"}),"：Zonneplan 对当前小时所供电力的可持续程度的评分，范围为 0 到 100%。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"今日最低电价"}),"：今天的最低电价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"今日最高电价"}),"：今天的最高电价。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"明日最低电价"}),"：明天的最低电价，发布后可用（通常在欧洲中部时间 13:00 左右发布）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"明日最高电价"}),"：明天的最高电价，发布后可用（通常在欧洲中部时间 13:00 左右发布）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"明日电价状态"}),"：指示明天的电价是已经 ",(0,r.jsx)(s.code,{children:"available"}),"（可用），还是仍在 ",(0,r.jsx)(s.code,{children:"incoming"}),"（接收中）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"燃气每日价格"}),"：今天的燃气价格。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本月用电量"}),"：本月至今您从电网使用的电量，单位为 kWh。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本月回馈电量"}),"：本月至今您回馈到电网的电量，单位为 kWh。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本月用气量"}),"：本月至今您使用的燃气量，单位为 m³。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本月电费"}),"：本月至今的电力输送费用，含税。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"本月燃气费"}),"：本月至今的燃气输送费用，含税。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"今日最低电价开始时间"}),"和",(0,r.jsx)(s.strong,{children:"今日最低电价结束时间"}),"传感器标记了围绕今日最低价格的连续小时区间。对应的 ",(0,r.jsx)(s.strong,{children:"tomorrow"}),"（明天）传感器在明天的价格发布后执行相同的功能。这使您可以构建针对整个低价小时区间而非单个小时的自动化。"]}),`
`,(0,r.jsxs)(s.h4,{id:"家用电池",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家用电池",children:"#"}),"家用电池"]}),`
`,(0,r.jsx)(s.p,{children:"如果您的账户拥有 Zonneplan 家用电池，该集成会为每台电池添加一个设备，并带有以下传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电池"}),"：充电状态（State of Charge），单位为 %。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"功率"}),"：电池输出的功率，单位为 W。放电时为正值，充电时为负值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电池状态"}),"：电池正在执行的操作：",(0,r.jsx)(s.code,{children:"Charging"}),"（充电中）、",(0,r.jsx)(s.code,{children:"Discharging"}),"（放电中）、",(0,r.jsx)(s.code,{children:"Operative"}),"（运行中）、",(0,r.jsx)(s.code,{children:"Standby"}),"（待机）、",(0,r.jsx)(s.code,{children:"Sleeping"}),"（休眠）、",(0,r.jsx)(s.code,{children:"Starting"}),"（启动中）、",(0,r.jsx)(s.code,{children:"Throttled"}),"（受限）、",(0,r.jsx)(s.code,{children:"Shutting down"}),"（关机中）、",(0,r.jsx)(s.code,{children:"Off"}),"（关闭）、",(0,r.jsx)(s.code,{children:"Updating"}),"（更新中）、",(0,r.jsx)(s.code,{children:"Cooling"}),"（冷却中）、",(0,r.jsx)(s.code,{children:"Preheating"}),"（预热中）、",(0,r.jsx)(s.code,{children:"Backup power active"}),"（备用电源激活）、",(0,r.jsx)(s.code,{children:"Fault"}),"（故障）、",(0,r.jsx)(s.code,{children:"Permanent fault"}),"（永久故障）或 ",(0,r.jsx)(s.code,{children:"Unknown state"}),"（未知状态）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"逆变器状态"}),"：电池逆变器正在执行的操作，其状态与",(0,r.jsx)(s.strong,{children:"电池状态"}),"相同。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"总收益"}),"：电池自安装以来的总收益。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"今日收益"}),"：电池今日至今的收益。可能为负值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"今日充电量"}),"：今日至今充入电池的能量，单位为 kWh。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"今日放电量"}),"：今日至今从电池放出的能量，单位为 kWh。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"充电循环次数"}),"：完整充电循环的次数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备用电源容量"}),"（诊断）：可为备用电源预留的最大能量，单位为 Wh。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电价低"}),"：当当前小时处于今日最便宜小时区间内时开启，该区间与最低价格开始和结束时间传感器所标记的区间相同。其他所有小时均为关闭。状态在每小时开始时更新。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"家用电池-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家用电池-1",children:"#"}),"家用电池"]}),`
`,(0,r.jsx)(s.p,{children:"每台家用电池设备还具有以下二进制传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"家庭优化激活"}),"：当家庭优化正在主动控制电池时开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电网拥堵"}),"：当电网拥堵正在限制电池时开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"负载均衡过载"}),"：当动态负载均衡正在限制电池以防止电网连接过载时开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备用电源激活"}),"：当电池为您的家庭提供备用电源时开启。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"电动汽车充电桩",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电动汽车充电桩",children:"#"}),"电动汽车充电桩"]}),`
`,(0,r.jsx)(s.p,{children:"如果您的账户拥有 Zonneplan 电动汽车充电桩，该集成会为每台充电桩添加一个设备，并带有以下二进制传感器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"连接状态"}),"：当充电桩已连接到 Zonneplan 时开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"过载保护"}),"：当充电桩限制充电以防止电网连接过载时开启。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"自动充电已暂停"}),"：在您手动停止充电会话后、自动充电保持暂停期间开启。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"选择器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,r.jsxs)(s.h4,{id:"家用电池-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家用电池-2",children:"#"}),"家用电池"]}),`
`,(0,r.jsxs)(s.p,{children:["每台家用电池设备都有一个",(0,r.jsx)(s.strong,{children:"控制模式"}),"选择器，用于设置 Zonneplan 控制电池的方式："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"自用"}),"：电池存储您自己的太阳能电力并在家中使用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"家庭优化"}),"：Zonneplan 根据您的用电情况和能源价格为电池充电和放电。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动态充电"}),"：Zonneplan 在能源市场上使用电池进行交易。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"日前套利"}),"：电池根据日前市场价格进行充电和放电。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"该选择器提供适用于您电池的可用模式，并始终包含当前模式，即使该模式被标记为不可用。日前套利需要先在 Zonneplan 应用中设置一次；在此之前，选择它会显示错误。"}),`
`,(0,r.jsxs)(s.h3,{id:"数字",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(s.h4,{id:"家用电池-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家用电池-3",children:"#"}),"家用电池"]}),`
`,(0,r.jsx)(s.p,{children:"根据电池支持的功能，每台家用电池设备具有以下数字实体："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"最大充电功率"}),"：家庭优化为电池充电的最大功率，单位为 W。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"最大放电功率"}),"：家庭优化从电池放电的最大功率，单位为 W。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"最小价差"}),"：日前套利对电池进行充电或放电前所需的日前价格最小差值，范围为 0.04 至 0.20 EUR/kWh。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备用电源储备"}),"（默认禁用）：电池为备用电源保留的能量，单位为 Wh，上限为",(0,r.jsx)(s.strong,{children:"备用电源容量"}),"。仅适用于支持备用电源的电池。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在 Zonneplan 中更改设置也会开启其对应的控制模式。为防止电池意外切换模式，功率限制只能在控制模式为",(0,r.jsx)(s.strong,{children:"家庭优化"}),"时更改，而价差只能在控制模式为",(0,r.jsx)(s.strong,{children:"日前套利"}),"时更改。在其他任何模式下更改它们都会显示错误。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.h3,{id:"不支持的设备和功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备和功能",children:"#"}),"不支持的设备和功能"]}),`
`,(0,r.jsx)(s.p,{children:"该集成尚未提供 Zonneplan 太阳能电池板的实体。电动汽车充电桩尚无法控制，仅提供上文列出的充电桩实体。对于家用电池，目前仅能更改控制模式和上文列出的数字实体；其他电池设置尚不可用。"}),`
`,(0,r.jsxs)(s.h3,{id:"用量数据延迟",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用量数据延迟",children:"#"}),"用量数据延迟"]}),`
`,(0,r.jsx)(s.p,{children:"Zonneplan 会在事后一天或更久才从您的电网运营商处收到用量数据，因此月度用量和费用传感器会有所滞后，某一天的数值在之后仍可能发生变化。在当月有数据之前，它们会保持未知状态。由于这种延迟，这些传感器不适用于能源仪表盘。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzonneplan.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"家用电池",text:"家用电池",depth:4},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"家用电池-1",text:"家用电池",depth:4},{id:"电动汽车充电桩",text:"电动汽车充电桩",depth:4},{id:"选择器",text:"选择器",depth:3},{id:"家用电池-2",text:"家用电池",depth:4},{id:"数字",text:"数字",depth:3},{id:"家用电池-3",text:"家用电池",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"不支持的设备和功能",text:"不支持的设备和功能",depth:3},{id:"用量数据延迟",text:"用量数据延迟",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Zonneplan",headingTitle:"Zonneplan",frontmatter:{title:"Zonneplan",ha_release:2026.1,ha_domain:"zonneplan",ha_integration_type:"hub",ha_category:["Energy prices","Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_platforms:["binary_sensor","diagnostics","number","select","sensor"],description:"在 Home Assistant 中获取 Zonneplan 的电价和燃气价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中获取 Zonneplan 的电价和燃气价格。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:h})}}]);