"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["p7s"],{Gwz(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"spin-ev-charger",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#spin-ev-charger",children:"#"}),"Spin EV Charger"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Spin EV Charger"})," 集成 集成通过低功耗蓝牙将 Home Assistant 连接到 ",(0,n.jsx)(s.a,{href:"https://www.exicom.in/",rel:"noopener noreferrer",target:"_blank",children:"Exicom"})," Spin 电动汽车充电桩。"]}),`
`,(0,n.jsxs)(s.p,{children:["充电桩通过 Home Assistant 的 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 协议栈直接读取，不涉及任何云服务或厂商账户。"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以用它来在",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"中追踪车辆的能耗、通过自动化启动和停止充电（例如在低谷电价时段充电），并在充电桩报告问题时收到通知。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(s.p,{children:"Spin EV Charger 集成适用于以下场景："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["追踪每次充电会话的能耗，并将充电桩添加到",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"，以了解电动汽车充电随时间推移的成本。"]}),`
`,(0,n.jsx)(s.li,{children:"在低谷电价开始时启动充电，并在高峰电价开始前停止充电。"}),`
`,(0,n.jsx)(s.li,{children:"在烤箱或热泵等其他大功率负载运行时暂停充电，以避免超出电力服务的容量限制。"}),`
`,(0,n.jsx)(s.li,{children:"在车辆插入充电枪、充电会话结束或充电桩报告问题时收到通知。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备已验证可与该集成配合使用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Exicom Spin AC 壁挂式充电桩"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["充电桩会将其序列号作为蓝牙名称进行广播，格式为 ",(0,n.jsx)(s.code,{children:"123456789012_ab12"}),"。某些设备广播时会带一个前导空格，Home Assistant 在匹配时会忽略它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["充电桩信号范围内需有一个蓝牙适配器或 ",(0,n.jsx)(s.a,{href:"https://esphome.io/projects/?type=bluetooth",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 蓝牙代理"}),"。代理必须启用主动连接，因为充电桩是通过 GATT 连接读取的，而不是通过其广播。"]}),`
`,(0,n.jsxs)(s.li,{children:["设置期间不要有其他蓝牙客户端连接到充电桩。充电桩一次只接受",(0,n.jsx)(s.strong,{children:"一个蓝牙客户端"}),"，因此在添加集成之前请关闭厂商的手机应用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Spin EV Charger device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=exicom_spin_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=exicom_spin_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Spin EV Charger"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会发现在信号范围内并正在广播的充电桩。如果您的充电桩没有被自动提供，请手动添加集成并从发现的设备列表中选择它。设置过程会连接到充电桩并从中读取一个值，因此超出信号范围或已被其他客户端占用的充电桩无法添加。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Bluetooth connection"})}),"：集成如何使用充电桩唯一的蓝牙连接槽位。",(0,n.jsx)(s.strong,{children:"每次轮询时重新连接"}),"（默认）会在轮询之间释放槽位，使厂商手机应用保持可用。",(0,n.jsx)(s.strong,{children:"保持连接"}),"则为 Home Assistant 独占该槽位，使轮询更快、更不易失败，但会将包括手机应用在内的所有其他客户端锁定在充电桩之外。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"更改此选项会重新加载集成。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"该集成会创建以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"State（状态）"}),"：充电桩正在执行的操作。取值为 ",(0,n.jsx)(s.em,{children:"Available"}),"、",(0,n.jsx)(s.em,{children:"Starting up"}),"、",(0,n.jsx)(s.em,{children:"Starting"}),"、",(0,n.jsx)(s.em,{children:"Charging"}),"、",(0,n.jsx)(s.em,{children:"Paused by vehicle"}),"、",(0,n.jsx)(s.em,{children:"Paused by charger"}),"、",(0,n.jsx)(s.em,{children:"Finishing"}),"、",(0,n.jsx)(s.em,{children:"Idle"}),"、",(0,n.jsx)(s.em,{children:"Fault"})," 或 ",(0,n.jsx)(s.em,{children:"Out of service"})," 之一。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Power（功率）"}),"：当前正在输出的功率，单位为瓦特（W）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Current（电流）"}),"：当前正在输出的电流，单位为安培（A）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Session energy（会话电量）"}),"：当前或最近一次充电会话期间输送的电量，单位为千瓦时（kWh）。新会话开始时该值会重置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Lifetime energy（累计电量）"}),"：充电桩在其使用寿命内输送的总电量，单位为千瓦时（kWh）。将充电桩添加到",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"时请使用此传感器。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Plug（插枪）"}),"：车辆插入充电枪时为开启。充电桩在启动中或停止服务时无法判断，因此此时该传感器为关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Problem（问题）"}),"：充电桩报告至少一个活动告警（如市电故障或地线断开）时为开启。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Charging（充电）"}),"：启动和停止充电会话。会话处于打开状态时该开关为开启，包括被车辆或充电桩暂停的会话，因为暂停的会话无需命令即可恢复。必须插入车辆才能开始充电。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"spin-ev-charger-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#spin-ev-charger-自动化示例",children:"#"}),"Spin EV Charger 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"该集成通过本地方式与充电桩通信，因此读取或控制充电桩的自动化在没有互联网连接的情况下也能正常工作。以下是一些入门示例。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化在低谷电价时段充电",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在低谷电价时段充电",children:"#"}),"自动化：在低谷电价时段充电"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的电价在夜间更便宜，可以让车辆保持插枪状态，并在低谷时段开始时启动充电。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：时间：22:00"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"条件"}),"：状态：",(0,n.jsx)(s.strong,{children:"Plug"}),` 二进制传感器为开启
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：充电桩的 Plug 传感器（",(0,n.jsx)(s.code,{children:"binary_sensor.ev_charger_plug"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：打开开关
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：充电桩的 Charging 开关（",(0,n.jsx)(s.code,{children:"switch.ev_charger_charging"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"低谷电价时段充电的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start EV charging at off-peak hours"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "22:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.ev_charger_plug"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.ev_charger_charging"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化充电桩报告问题时收到通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化充电桩报告问题时收到通知",children:"#"}),"自动化：充电桩报告问题时收到通知"]}),`
`,(0,n.jsxs)(s.p,{children:["当充电桩报告告警（如市电故障）时，",(0,n.jsx)(s.strong,{children:"Problem"})," 二进制传感器会开启。收到通知后，您可以在需要用车之前检查充电桩。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：状态：",(0,n.jsx)(s.strong,{children:"Problem"}),` 二进制传感器变为开启
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：充电桩的 Problem 传感器（",(0,n.jsx)(s.code,{children:"binary_sensor.ev_charger_problem"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的通知实体（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"消息"}),"：",(0,n.jsx)(s.code,{children:"The EV charger reports a problem."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"问题通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the EV charger reports a problem"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.ev_charger_problem"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The EV charger reports a problem."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化充电会话结束时收到通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化充电会话结束时收到通知",children:"#"}),"自动化：充电会话结束时收到通知"]}),`
`,(0,n.jsx)(s.p,{children:"充电会话关闭时，通知会告知您该会话输送了多少电量。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：状态：",(0,n.jsx)(s.strong,{children:"Charging"}),` 开关变为关闭
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：充电桩的 Charging 开关（",(0,n.jsx)(s.code,{children:"switch.ev_charger_charging"}),"）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：发送包含 ",(0,n.jsx)(s.strong,{children:"Session energy"}),` 传感器值的通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您的通知实体（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"消息"}),"：",(0,n.jsx)(s.code,{children:"Charging finished after {{ states('sensor.ev_charger_session_energy') }} kWh."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"会话摘要通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when EV charging ends"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: switch.ev_charger_charging"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Charging finished after"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.ev_charger_session_energy') }} kWh."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成通过蓝牙轮询充电桩。轮询间隔取决于充电桩的当前状态："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"充电会话处于打开状态时每 60 秒一次，包括被车辆或充电桩暂停的会话，因为这些会话无需命令即可恢复。"}),`
`,(0,n.jsx)(s.li,{children:"其他情况下每 5 分钟一次，以便在轮询之间释放的槽位能让手机应用获得较长时间的不受竞争的使用。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在发出命令约 2 秒后，充电桩也会被再次读取，以便其有时间报告新状态。该间隔不可配置。当充电桩无法访问时（例如超出信号范围或其他蓝牙客户端占用了其槽位），实体会变为不可用。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.h3,{id:"蓝牙连接",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙连接",children:"#"}),"蓝牙连接"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["充电桩一次只接受",(0,n.jsx)(s.strong,{children:"一个蓝牙客户端"}),"。当 Home Assistant 与其通信时，厂商手机应用无法连接，反之亦然。",(0,n.jsx)(s.strong,{children:"Bluetooth connection"})," 选项决定了在轮询间隙哪一方获胜。"]}),`
`,(0,n.jsxs)(s.li,{children:["每个充电桩都需要在其所连接的蓝牙适配器或代理上占用一个空闲的主动连接槽位。设置为",(0,n.jsx)(s.strong,{children:"每次轮询时重新连接"}),"的充电桩仅在被读取时占用槽位，而设置为",(0,n.jsx)(s.strong,{children:"保持连接"}),"的充电桩在配置期间始终占用一个槽位。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"充电桩控制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩控制",children:"#"}),"充电桩控制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"不支持设置充电电流。"}),`
`,(0,n.jsx)(s.li,{children:"没有插入车辆时充电桩拒绝开始充电，没有打开的会话时拒绝停止充电。充电桩不会说明拒绝的原因，因此 Home Assistant 对每次拒绝都显示相同的错误。"}),`
`,(0,n.jsx)(s.li,{children:"命令需要占用充电桩的蓝牙槽位，与轮询相同。当厂商手机应用占用槽位时，命令会失败。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"设置期间未找到充电桩"}),`
`,(0,n.jsxs)(s.h3,{id:"症状未通过蓝牙找到-spin-ev-充电桩",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状未通过蓝牙找到-spin-ev-充电桩",children:"#"}),"症状：“未通过蓝牙找到 Spin EV 充电桩”"]}),`
`,(0,n.jsx)(s.p,{children:"设置过程报告未找到充电桩。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"检查充电桩是否已通电。"}),`
`,(0,n.jsx)(s.li,{children:"关闭厂商手机应用，并停止任何其他可能连接到充电桩的工具。"}),`
`,(0,n.jsxs)(s.li,{children:["确认充电桩出现在 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Connectivity"})," > ",(0,n.jsx)(s.strong,{children:"Bluetooth"})," > ",(0,n.jsx)(s.strong,{children:"Advertisement monitor"})," 中，名称格式为 ",(0,n.jsx)(s.code,{children:"123456789012_ab12"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"将 ESPHome 蓝牙代理移近充电桩，或将本地蓝牙适配器放置在其附近。"}),`
`,(0,n.jsx)(s.li,{children:"确保代理已启用主动连接。仅支持被动模式的适配器可以看到充电桩的广播，但无法从中读取数据。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"无法连接到充电桩"}),`
`,(0,n.jsxs)(s.h3,{id:"症状连接失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状连接失败",children:"#"}),"症状：“连接失败”"]}),`
`,(0,n.jsx)(s.p,{children:"设置过程找到了充电桩，但无法从中读取数据。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"另一个蓝牙客户端已经占用了充电桩唯一的槽位，或者充电桩处于信号范围边缘。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"关闭厂商手机应用并重试。"}),`
`,(0,n.jsxs)(s.li,{children:["检查 ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"Connectivity"})," > ",(0,n.jsx)(s.strong,{children:"Bluetooth"})," > ",(0,n.jsx)(s.strong,{children:"Connection monitor"}),"，确认适配器或代理有空闲的主动连接槽位。"]}),`
`,(0,n.jsx)(s.li,{children:"移动充电桩、代理或适配器，使它们彼此更靠近。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"充电桩拒绝开始或停止充电"}),`
`,(0,n.jsxs)(s.h3,{id:"症状充电桩拒绝了命令",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状充电桩拒绝了命令",children:"#"}),"症状：“充电桩拒绝了命令”"]}),`
`,(0,n.jsxs)(s.p,{children:["打开或关闭 ",(0,n.jsx)(s.strong,{children:"Charging"})," 开关时报告充电桩拒绝了命令。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["要开始充电，请检查车辆是否已插枪，以及 ",(0,n.jsx)(s.strong,{children:"State"})," 传感器是否未显示 ",(0,n.jsx)(s.em,{children:"Starting up"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["要停止充电，请检查 ",(0,n.jsx)(s.strong,{children:"State"})," 传感器是否显示会话正在进行中。如果没有打开的会话，则没有可停止的内容。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"传感器变为不可用"}),`
`,(0,n.jsxs)(s.h3,{id:"症状所有充电桩传感器均显示为不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状所有充电桩传感器均显示为不可用",children:"#"}),"症状：所有充电桩传感器均显示为不可用"]}),`
`,(0,n.jsx)(s.p,{children:"充电桩已成功设置，但其传感器后来变为不可用。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"检查厂商手机应用或其他客户端是否连接到充电桩。它占用了 Home Assistant 所需的槽位。"}),`
`,(0,n.jsx)(s.li,{children:"验证连接充电桩的适配器或代理是否仍有空闲的主动连接槽位。"}),`
`,(0,n.jsx)(s.li,{children:"如果充电桩是通过处于信号范围边缘的代理连接的，请将代理移近，或优先使用以太网连接的代理。"}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.strong,{children:"Bluetooth connection"})," 选项设置为 ",(0,n.jsx)(s.strong,{children:"Stay connected"}),"，这样可以保持占用槽位，而不是在每次轮询时进行竞争。"]}),`
`]}),`
`]}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fexicom_spin_ble.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"spin-ev-charger-自动化示例",text:"Spin EV Charger 自动化示例",depth:2},{id:"自动化在低谷电价时段充电",text:"自动化：在低谷电价时段充电",depth:3},{id:"自动化充电桩报告问题时收到通知",text:"自动化：充电桩报告问题时收到通知",depth:3},{id:"自动化充电会话结束时收到通知",text:"自动化：充电会话结束时收到通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"蓝牙连接",text:"蓝牙连接",depth:3},{id:"充电桩控制",text:"充电桩控制",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状未通过蓝牙找到-spin-ev-充电桩",text:"症状：“未通过蓝牙找到 Spin EV 充电桩”",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"症状连接失败",text:"症状：“连接失败”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状充电桩拒绝了命令",text:"症状：“充电桩拒绝了命令”",depth:3},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状所有充电桩传感器均显示为不可用",text:"症状：所有充电桩传感器均显示为不可用",depth:3},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Spin EV Charger",headingTitle:"Spin EV Charger",frontmatter:{title:"Spin EV Charger",ha_release:2026.11,ha_domain:"exicom_spin_ble",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Dr-Blank"],ha_platforms:["binary_sensor","diagnostics","sensor","switch"],description:"如何通过低功耗蓝牙（BLE）将 Exicom Spin 电动汽车充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何通过低功耗蓝牙（BLE）将 Exicom Spin 电动汽车充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);