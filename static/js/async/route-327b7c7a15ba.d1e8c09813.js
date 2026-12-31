"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cfe"],{lj(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"openevse",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openevse",children:"#"}),"OpenEVSE"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenEVSE"})," 集成 可将您的 Home Assistant 安装连接到运行 OpenEVSE Wi-Fi 固件的 ",(0,n.jsx)(s.a,{href:"https://www.openevse.com/",rel:"noopener noreferrer",target:"_blank",children:"OpenEVSE"})," 电动汽车充电桩。该集成通过家庭网络在本地与充电桩通信，因此无需互联网连接，也无需云账户即可工作。"]}),`
`,(0,n.jsxs)(s.p,{children:["使用该集成可以监控您的 ",(0,n.jsx)(s.abbr,{title:"electric vehicle",children:"EV"})," 充电会话、跟踪",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"的能耗、调整充电电流，并在自动化中对充电桩状态变化做出响应。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(s.p,{children:"OpenEVSE 集成在以下场景中非常有用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["跟踪每次充电会话消耗的电量，并将其输入",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"，以查看您家庭电动汽车充电成本随时间的变化。"]}),`
`,(0,n.jsx)(s.li,{children:"在用电高峰时段降低充电速率，在低谷电价开始时再调高。"}),`
`,(0,n.jsx)(s.li,{children:"将充电速率与太阳能电池板产生的剩余电力相匹配，让您的汽车尽可能使用清洁能源充电。"}),`
`,(0,n.jsx)(s.li,{children:"当汽车插入充电枪、充电开始或结束、或充电桩报告故障时收到通知。"}),`
`,(0,n.jsx)(s.li,{children:"当其他大功率负载（如烤箱或热泵）运行时暂停充电，以保持在电力服务的限额之内。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成支持在 ESP8266 或 ESP32 Wi-Fi 模块上运行官方 ",(0,n.jsx)(s.a,{href:"https://github.com/OpenEVSE/openevse_esp32_firmware",rel:"noopener noreferrer",target:"_blank",children:"OpenEVSE Wi-Fi 固件"}),"的 OpenEVSE 充电桩。Wi-Fi 模块提供了该集成所使用的本地 HTTP API 和 WebSocket 接口。"]}),`
`,(0,n.jsx)(s.p,{children:"OpenEVSE Advanced 系列充电桩已知可与该集成配合使用。如果您的充电桩运行 OpenEVSE Wi-Fi 固件并能在浏览器中显示本地 Web 界面，则预计可与该集成配合使用。"}),`
`,(0,n.jsxs)(s.h3,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备不受支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"没有 Wi-Fi 模块的 OpenEVSE 充电桩，因为它们没有可用于通信的网络接口。"}),`
`,(0,n.jsx)(s.li,{children:"不提供现代 HTTP API 的旧版 OpenEVSE Wi-Fi 固件。如果本地 Web 界面不显示电量总计或状态页面，请先更新固件。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"OpenEVSE 充电桩与 Home Assistant 处于同一网络中。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenEVSE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openevse",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openevse",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenEVSE"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在大多数情况下，充电桩会被自动发现并显示为新发现的设备。如果自动发现未找到您的充电桩，您可以通过输入其 IP 地址或主机名手动添加。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：OpenEVSE 充电桩在本地网络中的 IP 地址或主机名，例如 ",(0,n.jsx)(s.code,{children:"192.168.1.50"})," 或 ",(0,n.jsx)(s.code,{children:"openevse.local"}),"。这与您在浏览器中打开 OpenEVSE Web 界面所用的地址相同。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：OpenEVSE Web 界面的用户名。仅当您在充电桩上启用了身份验证时才需要。如果未设置用户名，请留空。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：OpenEVSE Web 界面的密码。仅当您在充电桩上启用了身份验证时才需要。如果未设置密码，请留空。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果充电桩上的凭据日后发生更改，Home Assistant 会提示您通过重新身份验证流程重新输入凭据，而无需移除并重新添加集成。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成为每个充电桩在 Home Assistant 中添加一个设备，并提供以下实体。部分实体",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"以保持设备页面整洁。如有需要，您可以从设备页面启用它们。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"充电与会话信息："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电状态"}),"：充电桩报告的当前状态，例如 ",(0,n.jsx)(s.code,{children:"Not connected"}),"、",(0,n.jsx)(s.code,{children:"Connected"}),"、",(0,n.jsx)(s.code,{children:"Charging"})," 或 ",(0,n.jsx)(s.code,{children:"Sleeping"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已充电时间"}),"：当前充电会话已运行的时长。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"本次会话用量"}),"：当前会话期间输送到车辆的电量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"总用电量"}),"：充电桩整个生命周期输送的电量。将其与",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"配合使用，以跟踪电动汽车充电消耗。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"车辆充电完成时间"}),"：预计充电完成的时间（当车辆报告此值时）。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"实时电气测量："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电电流"}),"：当前流向车辆的电流。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电电压"}),"：在充电桩处测得的电压。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电功率"}),"：实时输送到车辆的功率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"当前功率"}),"：充电桩的瞬时功率读数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"当前容量"}),"：充电桩配置的充电电流。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电流限制"}),"：充电桩可输送的硬性最大值。这是您通过 ",(0,n.jsx)(s.strong,{children:"Charge rate"})," 数字实体选择的限制。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"不同时间窗口的电量总计（默认禁用）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"每日用电量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"每周用电量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"每月用电量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"每年用电量"})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"来自充电桩板载传感器的温度："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"环境温度"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"IR 温度"}),"（默认禁用）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RTC 温度"}),"（默认禁用）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"ESP 温度"}),"（默认禁用）"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"车辆信息（当所连接的车辆通过充电桩报告时）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"车辆荷电状态"}),"：汽车报告的电池电量百分比。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"车辆续航里程"}),"：汽车报告的剩余行驶里程。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"功率调节器（Power shaper）传感器，当充电桩根据您家庭其他电气负载限制功率时使用（默认禁用）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Shaper 实时功率"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Shaper 可用电流"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Shaper 最大功率"})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"用于故障排除的诊断传感器，默认禁用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"服务级别"}),"：充电桩是在 Level 1（120V）、Level 2（240V）还是自动模式下运行。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最小电流"}),"和",(0,n.jsx)(s.strong,{children:"最大电流"}),"：充电桩支持的电流范围。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wi-Fi 信号"}),"：充电桩 Wi-Fi 连接的信号强度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"GFCI 跳闸次数"}),"、",(0,n.jsx)(s.strong,{children:"无接地跳闸次数"}),"、",(0,n.jsx)(s.strong,{children:"继电器卡死跳闸次数"}),"：安全事件计数器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"运行时间"}),"和",(0,n.jsx)(s.strong,{children:"可用内存"}),"：关于 Wi-Fi 模块本身的信息。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"车辆已连接"}),"：当车辆插入充电桩时开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"充电站状态"}),"：当充电站处于活动状态并准备供电时开启，禁用时关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"功率转移激活"}),"：当充电桩处于太阳能转移（eco）模式并使其输出与可用剩余电力匹配时开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Shaper 激活"}),"：当功率调节器正在主动限制充电速率以保持在家庭用电限额以下时开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"限制激活"}),"（默认禁用）：当能量、时间或会话限制当前正在执行时开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"以太网已连接"}),"（默认禁用）：当充电桩使用有线以太网连接而非 Wi-Fi 时开启。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"MQTT 已连接"}),"（默认禁用）：当充电桩具有活动的 MQTT 连接时开启。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"数字number",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Charge rate"}),"：设置充电桩可输送的最大电流，单位为安培。最小值和最大值遵循充电桩自行报告的限制，因此您无法设置超出硬件安全范围的值。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Restart"}),"：重启充电模块。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Restart Wi-Fi"}),"：重启充电桩的 Wi-Fi 模块。当充电桩从网络中掉线但其他方面仍正常供电时使用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"开关",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Current shaper"}),"：启用或禁用功率调节器功能，根据全屋电气负载动态限制充电功率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Manual override"}),"：切换充电桩上的手动覆盖，无论计划任务或自动声明状态如何，都可开始或暂停充电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Solar PV divert"}),"：启用或禁用太阳能转移（eco）模式，动态使充电输出与剩余太阳能发电量匹配。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 仅启用或禁用太阳能转移模式。它不会将来自其他 Home Assistant 集成的太阳能发电或电网进口/出口数据发送到充电桩。要使太阳能转移功能运行，请在 OpenEVSE 固件中配置实时太阳能发电或电网进口/出口数据源。有关设置说明，请参阅 ",(0,n.jsx)(s.a,{href:"https://github.com/OpenEVSE/openevse_esp32_firmware/blob/master/docs/user/solar-divert.md",rel:"noopener noreferrer",target:"_blank",children:"OpenEVSE 太阳能转移文档"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"选择select",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Override state"}),"：设置充电桩上的手动覆盖状态。选项包括 ",(0,n.jsx)(s.strong,{children:"Auto"}),"（清除覆盖）、",(0,n.jsx)(s.strong,{children:"Active"}),"（强制开始充电）和 ",(0,n.jsx)(s.strong,{children:"Disabled"}),"（强制暂停充电）。此实体需要 OpenEVSE Wi-Fi 固件 4.0.1 或更高版本。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"openevse-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openevse-自动化示例",children:"#"}),"OpenEVSE 自动化示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化汽车插入时通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化汽车插入时通知",children:"#"}),"自动化：汽车插入时通知"]}),`
`,(0,n.jsx)(s.p,{children:"每当有车辆连接到充电桩时，此自动化都会发送通知。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when EV is plugged in"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.openevse_vehicle_connected"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_my_phone"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "EV plugged in"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Your car is now connected to the charger."'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化高峰时段降低充电速率",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化高峰时段降低充电速率",children:"#"}),"自动化：高峰时段降低充电速率"]}),`
`,(0,n.jsx)(s.p,{children:"此自动化在下午 5 点到晚上 9 点之间将充电速率降低到 10A，之后恢复为 32A。请根据您的电价和充电桩的限制调整时间和电流值。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "OpenEVSE peak rate"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "17:00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.set_value"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.openevse_charge_rate"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          value"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "OpenEVSE off-peak rate"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "21:00:00"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.set_value"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" number.openevse_charge_rate"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          value"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 32"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"能源仪表盘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,n.jsxs)(s.p,{children:["将 ",(0,n.jsx)(s.strong,{children:"Total energy usage"})," 传感器作为单个设备添加到",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/home-energy-management",rel:"noopener noreferrer",target:"_blank",children:"能源仪表盘"}),"："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Individual devices"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"Add device"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["从您的 OpenEVSE 充电桩中选择 ",(0,n.jsx)(s.strong,{children:"Total energy usage"})," 传感器。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"仪表盘随后会显示您的汽车相对于家庭其他部分的能耗。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"OpenEVSE 集成使用推送模型。连接后，它会打开一个到充电桩的 WebSocket，一旦值发生变化，充电桩就会发送新数据。这意味着实体状态会在几秒钟内反映充电桩的运行情况，而无需等待轮询间隔。"}),`
`,(0,n.jsx)(s.p,{children:"作为安全保障，该集成还会每五分钟轮询一次充电桩。这可以捕获 WebSocket 连接在没有正常断开的情况下掉线的罕见情况，因此即使推送通道中断，实体也会在下一次 轮询 时刷新。"}),`
`,(0,n.jsx)(s.p,{children:"您无需自行配置任何更新间隔。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成为每个配置条目管理一个 OpenEVSE 充电桩。如果您有多个充电桩，请将每个充电桩作为单独的集成实例添加。"}),`
`,(0,n.jsx)(s.li,{children:"仅支持带有官方 Wi-Fi 固件的 OpenEVSE 充电桩。仅通过 MQTT 访问的充电桩或第三方固件变体不受支持。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Vehicle state of charge"})," 和 ",(0,n.jsx)(s.strong,{children:"Vehicle range"})," 传感器依赖于所连接的车辆通过充电桩报告此信息。许多车辆不会报告，在这种情况下，这些传感器将保持不可用状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"充电桩未被自动发现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电桩未被自动发现",children:"#"}),"充电桩未被自动发现"]}),`
`,(0,n.jsx)(s.p,{children:"自动发现使用 zeroconf（mDNS），它仅在 Home Assistant 和充电桩位于同一网段时才有效。如果您的充电桩位于不同的 VLAN 或子网中，请手动添加："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Add integration"})," 并搜索 ",(0,n.jsx)(s.strong,{children:"OpenEVSE"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"输入充电桩的 IP 地址或主机名。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"设置失败提示-failed-to-connect",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置失败提示-failed-to-connect",children:"#"}),'设置失败，提示 "Failed to connect"']}),`
`,(0,n.jsx)(s.p,{children:"此消息表示 Home Assistant 无法访问您输入的地址处的充电桩。要解决此问题："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在与 Home Assistant 同一网络的浏览器中打开充电桩的 Web 界面。如果页面无法加载，问题出在您的网络与充电桩之间，而不是 Home Assistant。"}),`
`,(0,n.jsxs)(s.li,{children:["检查您输入的地址。使用与加载 Web 界面相同的值（IP 地址或 ",(0,n.jsx)(s.code,{children:"*.local"})," 主机名）。"]}),`
`,(0,n.jsx)(s.li,{children:"确保充电桩的 Wi-Fi 信号足够强。将充电桩移近接入点，或者如果您的硬件有以太网端口，则使用以太网端口。"}),`
`,(0,n.jsx)(s.li,{children:"确认网络中没有防火墙阻止 Home Assistant 与充电桩之间的流量。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"设置失败提示-invalid-authentication",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置失败提示-invalid-authentication",children:"#"}),'设置失败，提示 "Invalid authentication"']}),`
`,(0,n.jsx)(s.p,{children:"充电桩已启用身份验证，而您输入的用户名或密码不正确。请重新输入您用于登录 OpenEVSE Web 界面的凭据。如果忘记了凭据，请从充电桩的 Web 界面重置。"}),`
`,(0,n.jsxs)(s.h3,{id:"home-assistant-要求您重新进行身份验证",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-要求您重新进行身份验证",children:"#"}),"Home Assistant 要求您重新进行身份验证"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您更改了充电桩上的用户名或密码，Home Assistant 会检测到身份验证失败并启动重新身份验证流程。在集成的通知上选择 ",(0,n.jsx)(s.strong,{children:"Reconfigure"})," 并输入新凭据。集成将重新连接，而不会丢失任何现有实体或自动化。"]}),`
`,(0,n.jsxs)(s.h3,{id:"实体显示-unavailable",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体显示-unavailable",children:"#"}),'实体显示 "Unavailable"']}),`
`,(0,n.jsx)(s.p,{children:"如果大多数实体同时变为不可用，说明集成已与充电桩失去联系。请检查以下内容："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"充电桩有电源且其状态 LED 亮起。"}),`
`,(0,n.jsx)(s.li,{children:"充电桩的 Web 界面仍可在浏览器中加载。"}),`
`,(0,n.jsx)(s.li,{children:"充电桩没有从路由器获取新的 IP 地址。使用静态 IP 或 DHCP 保留来避免此问题。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"充电桩恢复可访问后，实体将在下一条 WebSocket 消息或 轮询 周期时自动恢复。"}),`
`,(0,n.jsxs)(s.h3,{id:"某个特定传感器始终-unavailable-或显示-0",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#某个特定传感器始终-unavailable-或显示-0",children:"#"}),'某个特定传感器始终 "Unavailable" 或显示 0']}),`
`,(0,n.jsx)(s.p,{children:"某些传感器仅在充电桩具有相应硬件或所连接的车辆提供数据时才报告值："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["温度传感器（",(0,n.jsx)(s.strong,{children:"IR 温度"}),"、",(0,n.jsx)(s.strong,{children:"RTC 温度"}),"、",(0,n.jsx)(s.strong,{children:"环境温度"}),"）需要安装相应的可选温度探头。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Vehicle state of charge"}),"、",(0,n.jsx)(s.strong,{children:"Vehicle range"})," 和 ",(0,n.jsx)(s.strong,{children:"Vehicle charge completion"})," 需要车辆通过充电桩的集成提供此数据。"]}),`
`,(0,n.jsx)(s.li,{children:"功率调节器传感器仅在充电桩配置中启用了 OpenEVSE 功率调节器功能时才有意义。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果您不需要某个传感器，可以将其保持禁用状态。"}),`
`,(0,n.jsxs)(s.h3,{id:"充电电流无法设置为超过某个值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#充电电流无法设置为超过某个值",children:"#"}),"充电电流无法设置为超过某个值"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Charge rate"})," 数字实体受充电桩报告的最小和最大电流限制。这些值在充电桩的配置中设置，反映了您的硬件和电气安装的额定值。要提高最大值，请在 OpenEVSE Web 界面中更新配置，并且仅在确认您的布线和断路器支持更高电流之后进行。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopenevse.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:3},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"开关",text:"开关",depth:3},{id:"选择select",text:"选择（Select）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"openevse-自动化示例",text:"OpenEVSE 自动化示例",depth:2},{id:"自动化汽车插入时通知",text:"自动化：汽车插入时通知",depth:3},{id:"自动化高峰时段降低充电速率",text:"自动化：高峰时段降低充电速率",depth:3},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"充电桩未被自动发现",text:"充电桩未被自动发现",depth:3},{id:"设置失败提示-failed-to-connect",text:'设置失败，提示 "Failed to connect"',depth:3},{id:"设置失败提示-invalid-authentication",text:'设置失败，提示 "Invalid authentication"',depth:3},{id:"home-assistant-要求您重新进行身份验证",text:"Home Assistant 要求您重新进行身份验证",depth:3},{id:"实体显示-unavailable",text:'实体显示 "Unavailable"',depth:3},{id:"某个特定传感器始终-unavailable-或显示-0",text:'某个特定传感器始终 "Unavailable" 或显示 0',depth:3},{id:"充电电流无法设置为超过某个值",text:"充电电流无法设置为超过某个值",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenEVSE",headingTitle:"OpenEVSE",frontmatter:{title:"OpenEVSE",ha_release:.38,ha_domain:"openevse",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@c00w","@firstof9"],ha_platforms:["binary_sensor","button","diagnostics","number","select","sensor","switch"],description:"将 OpenEVSE 充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 OpenEVSE 充电桩与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);