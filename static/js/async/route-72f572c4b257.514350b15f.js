"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cni"],{ssI(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"bosch-shc",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-shc",children:"#"}),"Bosch SHC"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Bosch SHC"})," 集成 允许您将 ",(0,n.jsx)(e.a,{href:"https://www.bosch-smarthome.com",rel:"noopener noreferrer",target:"_blank",children:"Bosch Smart Home Controller"}),` 连接到 Home Assistant，以控制和监控您的 Bosch Smart Home 设备。
使用场景：将门窗接触传感器与窗帘（cover）和开关结合，构建一套家庭安防与舒适设置，对家中实际发生的情况做出反应。`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"该集成支持连接到 Bosch Smart Home Controller 的设备，包括："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"门窗接触传感器和门窗接触传感器 II"}),`
`,(0,n.jsx)(e.li,{children:"运动探测器"}),`
`,(0,n.jsx)(e.li,{children:"烟雾探测器"}),`
`,(0,n.jsx)(e.li,{children:"温控器和室内温控器"}),`
`,(0,n.jsx)(e.li,{children:"Twinguard"}),`
`,(0,n.jsx)(e.li,{children:"智能插座和智能插座 Compact"}),`
`,(0,n.jsx)(e.li,{children:"灯开关"}),`
`,(0,n.jsx)(e.li,{children:"百叶窗控制"}),`
`,(0,n.jsx)(e.li,{children:"微型模块百叶窗控制和微型模块百叶帘"}),`
`,(0,n.jsx)(e.li,{children:"灯光控制微型模块调光器"}),`
`,(0,n.jsx)(e.li,{children:"Bosch Smart Home 摄像头（仅限部分控制功能）"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"设备可用的实体取决于控制器报告的能力。"}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"设置集成之前："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"确保 Bosch Smart Home Controller 和 Home Assistant 位于同一本地网络。"}),`
`,(0,n.jsx)(e.li,{children:"准备好控制器的系统密码。这是控制器初始设置期间创建的密码。"}),`
`,(0,n.jsx)(e.li,{children:"当 Home Assistant 要求输入密码时，按住控制器上的按钮，直到 LED 开始闪烁，以允许客户端注册。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在注册过程中，Home Assistant 会生成客户端证书和密钥，并将其注册到控制器。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Bosch SHC hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_shc",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bosch_shc",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Bosch SHC"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"报警控制面板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警控制面板",children:"#"}),"报警控制面板"]}),`
`,(0,n.jsxs)(e.p,{children:["您 Smart Home Controller 的入侵检测系统会以报警控制面板的形式提供。它支持 ",(0,n.jsx)(e.strong,{children:"离家布防"}),"（全面保护）、",(0,n.jsx)(e.strong,{children:"在家布防"}),"（部分保护）、",(0,n.jsx)(e.strong,{children:"自定义旁路布防"}),"（单独保护）和 ",(0,n.jsx)(e.strong,{children:"撤防"}),"。无需代码。"]}),`
`,(0,n.jsxs)(e.h3,{id:"二元传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二元传感器",children:"#"}),"二元传感器"]}),`
`,(0,n.jsx)(e.p,{children:"二元传感器平台允许您监控门窗接触传感器和电池传感器的状态。会为以下每种设备添加二元传感器设备："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"门窗接触传感器"}),`
`,(0,n.jsx)(e.li,{children:"门窗接触传感器 II"}),`
`,(0,n.jsx)(e.li,{children:"电池供电设备"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["室内气候控制还会获得 ",(0,n.jsx)(e.strong,{children:"请求供热"}),"、",(0,n.jsx)(e.strong,{children:"计划覆盖生效"}),"、",(0,n.jsx)(e.strong,{children:"供暖间歇"})," 和 ",(0,n.jsx)(e.strong,{children:"可持续通风"})," 二元传感器。"]}),`
`,(0,n.jsxs)(e.p,{children:["Twinguard 还会获得一个 ",(0,n.jsx)(e.strong,{children:"烟雾"})," 二元传感器。当该 Twinguard 是活动烟雾报警的来源时，它会开启；当报警结束时，它会关闭。"]}),`
`,(0,n.jsxs)(e.p,{children:["户外警报器会获得 ",(0,n.jsx)(e.strong,{children:"声音报警"})," 和 ",(0,n.jsx)(e.strong,{children:"视觉报警"})," 二元传感器，在警报器发声或闪烁时开启；还会获得一个 ",(0,n.jsx)(e.strong,{children:"防拆"})," 诊断二元传感器。"]}),`
`,(0,n.jsxs)(e.p,{children:["会上报电源状态的户外警报器还会获得诊断二元传感器：",(0,n.jsx)(e.strong,{children:"交流/直流错误"}),"、",(0,n.jsx)(e.strong,{children:"电池故障"}),"、",(0,n.jsx)(e.strong,{children:"电池温度异常"})," 和 ",(0,n.jsx)(e.strong,{children:"主电源中断"}),"，这些传感器会在故障存在期间开启。"]}),`
`,(0,n.jsxs)(e.p,{children:["运动探测器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"占用"})," 二元传感器，以及一个 ",(0,n.jsx)(e.strong,{children:"防拆"})," 诊断二元传感器；当设备被拆动时，该防拆传感器会开启。"]}),`
`,(0,n.jsxs)(e.p,{children:["烟雾探测系统会获得一个 ",(0,n.jsx)(e.strong,{children:"烟雾"})," 二元传感器。当系统报告烟雾报警（包括预警或已静音报警）时，它会开启；当报警结束时，它会关闭。"]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["烟雾探测器会获得一个 ",(0,n.jsx)(e.strong,{children:"测试报警"})," 按钮，用于启动设备自检。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的运动探测器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"重置防拆"})," 按钮，用于确认设备已放回原位并清除活动的防拆报警。"]}),`
`,(0,n.jsxs)(e.li,{children:["户外警报器会获得一个 ",(0,n.jsx)(e.strong,{children:"测试报警"})," 按钮，会以配置的音量触发短促报警。"]}),`
`,(0,n.jsxs)(e.li,{children:["智能插座或智能插座 Compact 会获得一个 ",(0,n.jsx)(e.strong,{children:"重置用电量值"})," 按钮，用于重置累计能耗。"]}),`
`,(0,n.jsxs)(e.li,{children:["具有调光器配置的微型模块调光器会获得 ",(0,n.jsx)(e.strong,{children:"预览最大亮度"})," 和 ",(0,n.jsx)(e.strong,{children:"预览最小亮度"})," 配置按钮，会以该亮度让所连接的负载闪烁，以帮助校准。它们",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"温控",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温控",children:"#"}),"温控"]}),`
`,(0,n.jsx)(e.p,{children:"温控平台让您监控和控制每个房间的气候控制。实体以房间命名，并显示当前温度和目标温度。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"模式"}),"：",(0,n.jsx)(e.strong,{children:"自动"})," 遵循 Bosch Smart Home 应用中的计划，",(0,n.jsx)(e.strong,{children:"制热"})," 保持手动目标温度，",(0,n.jsx)(e.strong,{children:"关闭"})," 会关闭房间。",(0,n.jsx)(e.strong,{children:"制冷"})," 仅在支持制冷的房间中可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"预设"}),"：",(0,n.jsx)(e.strong,{children:"Boost"})," 和 ",(0,n.jsx)(e.strong,{children:"Eco"})," 会临时覆盖当前模式。仅当房间支持某个预设时，该预设才可用。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当房间处于关闭状态时设置目标温度不会生效。请先将房间开启，或在同一动作中设置模式。"}),`
`,(0,n.jsxs)(e.p,{children:["供暖回路还会获得一个以该回路命名的温控实体。它会显示目标温度以及该回路是在供暖还是空闲，但不显示当前温度。",(0,n.jsx)(e.strong,{children:"自动"})," 遵循 Bosch Smart Home 应用中的计划，",(0,n.jsx)(e.strong,{children:"制热"})," 保持手动目标温度。目标温度范围遵循在该回路上设置的限制。"]}),`
`,(0,n.jsxs)(e.h3,{id:"窗帘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#窗帘",children:"#"}),"窗帘"]}),`
`,(0,n.jsx)(e.p,{children:"窗帘平台允许您控制百叶窗、遮阳篷和百叶帘。"}),`
`,(0,n.jsx)(e.p,{children:"百叶窗控制和微型模块百叶窗控制设备支持打开、关闭、停止和设置位置。微型模块百叶帘还支持打开、关闭和设置倾斜位置。"}),`
`,(0,n.jsxs)(e.h3,{id:"事件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"运动探测器或运动探测器 II 会获得一个事件实体，只要设备检测到运动就会触发。"}),`
`,(0,n.jsx)(e.li,{children:"烟雾探测器会获得一个事件实体，只要其报警状态发生变化就会触发。"}),`
`,(0,n.jsx)(e.li,{children:"通用开关或通用开关 II 会为每个按键获得一个事件实体，会触发短按、长按和长按释放。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"灯光",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"灯光控制微型模块调光器会获得一个灯光实体，支持开启和关闭以及设置亮度。"}),`
`,(0,n.jsxs)(e.li,{children:["运动探测器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"方向灯"})," 实体，支持开启和关闭以及设置亮度。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"数值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值",children:"#"}),"数值"]}),`
`,(0,n.jsx)(e.p,{children:"数值平台让您微调设备的数值设置："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["配置为脉冲开关模式的微型模块继电器会获得一个 ",(0,n.jsx)(e.strong,{children:"脉冲长度"})," 值，用于控制每次触发时继电器保持闭合的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:["门窗接触传感器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"中断功能超时"})," 值（1 至 15 分钟），用于控制活动的中断功能在自动到期前持续生效的时间。当该中断功能设置为永不过期时，此值无效。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持节能模式的智能插座或智能插座 Compact 会获得一个 ",(0,n.jsx)(e.strong,{children:"节能功率阈值"})," 值（0 至 3680 W），用于控制当功率低于该值时插座会自动关闭。"]}),`
`,(0,n.jsxs)(e.li,{children:["智能插座或智能插座 Compact 会获得一个 ",(0,n.jsx)(e.strong,{children:"节能进入持续时间"})," 值（1 至 3600 秒），用于控制插座在进入节能模式前保持在功率阈值以下的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的温控器、壁挂温控器或室内温控器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"温度偏移"})," 值，让您在设备允许的范围和步进内校正测量温度。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的智能插座或智能插座 Compact 会获得一个 ",(0,n.jsx)(e.strong,{children:"LED 亮度"})," 值（0 至 100 %），用于控制插座状态 LED 的亮度。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持校准的微型模块调光器会获得一个 ",(0,n.jsx)(e.strong,{children:"调光速度"})," 值（1 至 10），用于控制调光器改变亮度的速度。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持显示配置的温控器 II 或室内温控器 II 会获得一个 ",(0,n.jsx)(e.strong,{children:"显示亮度"})," 值（0 至 100 %）和一个 ",(0,n.jsx)(e.strong,{children:"显示开启时间"})," 值（0 至 3600 秒），用于控制显示屏的亮度以及按下按钮后保持开启的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持校准的微型模块调光器会获得一个 ",(0,n.jsx)(e.strong,{children:"最小亮度"})," 和一个 ",(0,n.jsx)(e.strong,{children:"最大亮度"})," 值（0 至 100 %），用于设置调光器输出的最低和最高亮度。"]}),`
`,(0,n.jsxs)(e.li,{children:["供暖回路会获得一个 ",(0,n.jsx)(e.strong,{children:"节能温度"})," 和一个 ",(0,n.jsx)(e.strong,{children:"舒适温度"})," 值，用于在控制器允许的范围内设置节能和舒适级别所使用的温度。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"选择",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,n.jsx)(e.p,{children:"选择平台让您在一组预定义选项之间进行选择。会为以下设备添加选择实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["户外警报器：一个 ",(0,n.jsx)(e.strong,{children:"警报器音量"})," 选择，让您在降低、中等或响亮之间选择"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的运动探测器 II：一个 ",(0,n.jsx)(e.strong,{children:"运动灵敏度"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"高"}),"、",(0,n.jsx)(e.strong,{children:"中"})," 或 ",(0,n.jsx)(e.strong,{children:"低"})," 之间选择。在 YAML 中，中等选项为 ",(0,n.jsx)(e.code,{children:"middle"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["门窗接触传感器 II Plus：一个 ",(0,n.jsx)(e.strong,{children:"振动灵敏度"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"非常高"}),"、",(0,n.jsx)(e.strong,{children:"高"}),"、",(0,n.jsx)(e.strong,{children:"中"}),"、",(0,n.jsx)(e.strong,{children:"低"})," 或 ",(0,n.jsx)(e.strong,{children:"非常低"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"very_high"}),"、",(0,n.jsx)(e.code,{children:"high"}),"、",(0,n.jsx)(e.code,{children:"medium"}),"、",(0,n.jsx)(e.code,{children:"low"})," 和 ",(0,n.jsx)(e.code,{children:"very_low"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的烟雾探测器：一个 ",(0,n.jsx)(e.strong,{children:"烟雾灵敏度"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"高"}),"、",(0,n.jsx)(e.strong,{children:"中"})," 或 ",(0,n.jsx)(e.strong,{children:"低"})," 之间选择。在 YAML 中，中等选项为 ",(0,n.jsx)(e.code,{children:"middle"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["温控器 II 和室内温控器 II：一个 ",(0,n.jsx)(e.strong,{children:"显示方向"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"正常"})," 和 ",(0,n.jsx)(e.strong,{children:"旋转 180°"})," 之间选择；以及一个 ",(0,n.jsx)(e.strong,{children:"显示温度"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"设定温度"})," 和 ",(0,n.jsx)(e.strong,{children:"测量温度"})," 之间选择。在 YAML 中，显示方向选项为 ",(0,n.jsx)(e.code,{children:"normal"})," 和 ",(0,n.jsx)(e.code,{children:"reversed"}),"，显示温度选项为 ",(0,n.jsx)(e.code,{children:"setpoint"})," 和 ",(0,n.jsx)(e.code,{children:"measured"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的智能插座和智能插座 Compact：一个 ",(0,n.jsx)(e.strong,{children:"断电后状态"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"关闭"}),"、",(0,n.jsx)(e.strong,{children:"开启"})," 或 ",(0,n.jsx)(e.strong,{children:"最后状态"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"off"}),"、",(0,n.jsx)(e.code,{children:"on"})," 和 ",(0,n.jsx)(e.code,{children:"last_state"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的微型模块继电器：一个 ",(0,n.jsx)(e.strong,{children:"开关类型"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"无"}),"、",(0,n.jsx)(e.strong,{children:"按钮开关"}),"、",(0,n.jsx)(e.strong,{children:"翘板开关"})," 或 ",(0,n.jsx)(e.strong,{children:"无开关"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"none"}),"、",(0,n.jsx)(e.code,{children:"pushbutton"}),"、",(0,n.jsx)(e.code,{children:"switch"})," 和 ",(0,n.jsx)(e.code,{children:"no_switch"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的温控器 II：一个 ",(0,n.jsx)(e.strong,{children:"阀门类型"})," 选择（",(0,n.jsx)(e.strong,{children:"常闭"})," 或 ",(0,n.jsx)(e.strong,{children:"常开"}),"）和一个 ",(0,n.jsx)(e.strong,{children:"加热器类型"})," 选择（",(0,n.jsx)(e.strong,{children:"地暖"}),"、",(0,n.jsx)(e.strong,{children:"低能耗地暖"}),"、",(0,n.jsx)(e.strong,{children:"散热器"}),"、",(0,n.jsx)(e.strong,{children:"被动对流器"}),"、",(0,n.jsx)(e.strong,{children:"主动对流器"})," 或 ",(0,n.jsx)(e.strong,{children:"集中供暖"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的室内温控器 II：一个 ",(0,n.jsx)(e.strong,{children:"传感器连接"})," 选择，让您选择如何使用端子上的外部传感器：",(0,n.jsx)(e.strong,{children:"未使用"}),"、",(0,n.jsx)(e.strong,{children:"已连接地板传感器"}),"、",(0,n.jsx)(e.strong,{children:"地板传感器用于调节"}),"、",(0,n.jsx)(e.strong,{children:"电缆温度传感器（不调节）"}),"、",(0,n.jsx)(e.strong,{children:"电缆温度传感器（调节）"}),"、",(0,n.jsx)(e.strong,{children:"已连接无电压传感器"}),"、",(0,n.jsx)(e.strong,{children:"无电位触点"})," 或 ",(0,n.jsx)(e.strong,{children:"室外温度传感器"}),"。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"not_connected"}),"、",(0,n.jsx)(e.code,{children:"floor_sensor_connected"}),"、",(0,n.jsx)(e.code,{children:"floor_sensor_used_for_regulation"}),"、",(0,n.jsx)(e.code,{children:"floor_sensor_displayed"}),"、",(0,n.jsx)(e.code,{children:"floor_sensor_displayed_and_used_for_regulation"}),"、",(0,n.jsx)(e.code,{children:"volt_free_sensor_connected"}),"、",(0,n.jsx)(e.code,{children:"volt_free_sensor_connected_and_used_for_operation"})," 和 ",(0,n.jsx)(e.code,{children:"outdoor_sensor_connected"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的微型模块继电器：一个 ",(0,n.jsx)(e.strong,{children:"执行器类型"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"常闭"}),"、",(0,n.jsx)(e.strong,{children:"常开"})," 或 ",(0,n.jsx)(e.strong,{children:"不支持"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"normally_closed"}),"、",(0,n.jsx)(e.code,{children:"normally_open"})," 和 ",(0,n.jsx)(e.code,{children:"unsupported"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的微型模块继电器：一个 ",(0,n.jsx)(e.strong,{children:"输出模式"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"已连接"}),"、",(0,n.jsx)(e.strong,{children:"任意按键按下时断开"}),"、",(0,n.jsx)(e.strong,{children:"短按时断开"}),"、",(0,n.jsx)(e.strong,{children:"长按时断开"})," 或 ",(0,n.jsx)(e.strong,{children:"不支持"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"attached"}),"、",(0,n.jsx)(e.code,{children:"detached"}),"、",(0,n.jsx)(e.code,{children:"detached_short_press"}),"、",(0,n.jsx)(e.code,{children:"detached_long_press"})," 和 ",(0,n.jsx)(e.code,{children:"unsupported"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的运动探测器 II：一个 ",(0,n.jsx)(e.strong,{children:"报警系统灵敏度"})," 选择和一个 ",(0,n.jsx)(e.strong,{children:"其他情况灵敏度"})," 选择，每个都让您在 ",(0,n.jsx)(e.strong,{children:"高"}),"、",(0,n.jsx)(e.strong,{children:"中"})," 或 ",(0,n.jsx)(e.strong,{children:"低"})," 之间选择。在 YAML 中，中等选项为 ",(0,n.jsx)(e.code,{children:"middle"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的微型模块调光器：一个 ",(0,n.jsx)(e.strong,{children:"调光相位控制"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"后沿相位切割"})," 和 ",(0,n.jsx)(e.strong,{children:"前沿相位切割"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"trailing"})," 和 ",(0,n.jsx)(e.code,{children:"leading"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["运动探测器 II：一个 ",(0,n.jsx)(e.strong,{children:"方向灯响应时间"})," 选择，让您在 ",(0,n.jsx)(e.strong,{children:"长"})," 和 ",(0,n.jsx)(e.strong,{children:"短"})," 之间选择。在 YAML 中，选项为 ",(0,n.jsx)(e.code,{children:"long"})," 和 ",(0,n.jsx)(e.code,{children:"short"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"传感器平台允许您监控温度、湿度、纯度、空气质量、功率、能耗和阀门电机状态传感器的状态。会为以下每种设备添加传感器设备："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"温控器"}),`
`,(0,n.jsx)(e.li,{children:"壁挂温控器"}),`
`,(0,n.jsx)(e.li,{children:"室内温控器 II"}),`
`,(0,n.jsx)(e.li,{children:"Twinguard"}),`
`,(0,n.jsx)(e.li,{children:"运动探测器 II"}),`
`,(0,n.jsx)(e.li,{children:"智能插座"}),`
`,(0,n.jsx)(e.li,{children:"智能插座 Compact"}),`
`,(0,n.jsx)(e.li,{children:"灯开关"}),`
`,(0,n.jsx)(e.li,{children:"微型模块灯光控制"}),`
`,(0,n.jsx)(e.li,{children:"微型模块百叶窗控制"}),`
`,(0,n.jsx)(e.li,{children:"微型模块百叶帘"}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["支持该功能的户外警报器还会提供诊断传感器：",(0,n.jsx)(e.strong,{children:"警报器电池"}),"、",(0,n.jsx)(e.strong,{children:"警报器电源"}),"（",(0,n.jsx)(e.strong,{children:"电池"}),"、",(0,n.jsx)(e.strong,{children:"太阳能"}),"、",(0,n.jsx)(e.strong,{children:"12 V"}),"、",(0,n.jsx)(e.strong,{children:"230 V"})," 或 ",(0,n.jsx)(e.strong,{children:"未知"}),"）和 ",(0,n.jsx)(e.strong,{children:"警报器太阳能充电"}),"（",(0,n.jsx)(e.strong,{children:"差"}),"、",(0,n.jsx)(e.strong,{children:"中"}),"、",(0,n.jsx)(e.strong,{children:"好"})," 或 ",(0,n.jsx)(e.strong,{children:"未知"}),"）。"]}),`
`,(0,n.jsxs)(e.p,{children:["智能插座 Compact 设备还会提供通信质量传感器。温控器提供诊断阀门位置和阀门电机状态传感器；旧版原始阀门位置传感器",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，因为阀门实体直接提供位置。"]}),`
`,(0,n.jsxs)(e.p,{children:["室内温控器 II 设备在支持的情况下会提供湿度传感器；如果连接了地板传感器，还会提供 ",(0,n.jsx)(e.strong,{children:"地板温度"})," 传感器。"]}),`
`,(0,n.jsxs)(e.p,{children:["电池供电设备还会提供诊断 ",(0,n.jsx)(e.strong,{children:"电池电量"})," 传感器（",(0,n.jsx)(e.strong,{children:"正常"}),"、",(0,n.jsx)(e.strong,{children:"低"})," 或 ",(0,n.jsx)(e.strong,{children:"极低"}),"；如果设备未报告任何内容，则为未知）。它默认禁用，因为 ",(0,n.jsx)(e.strong,{children:"电池"})," 二元传感器已经会在电池电量低时报告；如果您需要更精细的级别，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用它"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["此外，还会为整个家庭添加一个 ",(0,n.jsx)(e.strong,{children:"打开的门窗"})," 传感器，而不绑定到特定设备。其状态是当前打开的门、窗和其他开口的总数，每个打开项的名称列在 ",(0,n.jsx)(e.code,{children:"open_doors"}),"、",(0,n.jsx)(e.code,{children:"open_windows"})," 和 ",(0,n.jsx)(e.code,{children:"open_others"})," 状态属性中。"]}),`
`,(0,n.jsxs)(e.h3,{id:"开关",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,n.jsx)(e.p,{children:"开关平台允许您控制插座、灯开关，并选择摄像头功能。会为以下每种设备添加开关："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"灯开关"}),`
`,(0,n.jsx)(e.li,{children:"智能插座"}),`
`,(0,n.jsx)(e.li,{children:"智能插座 Compact"}),`
`,(0,n.jsx)(e.li,{children:"Camera Eyes"}),`
`,(0,n.jsx)(e.li,{children:"Camera 360"}),`
`,(0,n.jsx)(e.li,{children:"Camera Outdoor Gen2"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"某些设备还会获得一个额外的、特定于设备的开关。这些是配置实体，因此它们会出现在设备的配置控件下，而不是主控件中："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Camera Eyes：一个 ",(0,n.jsx)(e.strong,{children:"摄像头灯"})," 开关，用于开启或关闭其内置灯"]}),`
`,(0,n.jsxs)(e.li,{children:["Camera 360：一个 ",(0,n.jsx)(e.strong,{children:"通知"})," 开关，用于开启或关闭其通知"]}),`
`,(0,n.jsxs)(e.li,{children:["Camera Eyes：一个 ",(0,n.jsx)(e.strong,{children:"通知"})," 开关，用于开启或关闭其通知"]}),`
`,(0,n.jsxs)(e.li,{children:["Outdoor Camera Gen2：",(0,n.jsx)(e.strong,{children:"环境光"})," 和 ",(0,n.jsx)(e.strong,{children:"前灯"})," 开关，用于开启或关闭其环境光和前灯"]}),`
`,(0,n.jsxs)(e.li,{children:["运动探测器 II：",(0,n.jsx)(e.strong,{children:"宠物免疫"})," 和 ",(0,n.jsx)(e.strong,{children:"破坏检测"})]}),`
`,(0,n.jsxs)(e.li,{children:["支持该功能的运动探测器 II：",(0,n.jsx)(e.strong,{children:"自动灵敏度"})]}),`
`,(0,n.jsxs)(e.li,{children:["门窗接触传感器 II Plus：",(0,n.jsx)(e.strong,{children:"振动检测"})]}),`
`,(0,n.jsxs)(e.li,{children:["门窗接触传感器 II：两个 ",(0,n.jsx)(e.strong,{children:"中断功能"})," 开关，一个用于将接触传感器从入侵报警中排除，另一个用于防止该排除自动到期"]}),`
`,(0,n.jsxs)(e.li,{children:["烟雾探测器 II：",(0,n.jsx)(e.strong,{children:"入侵报警"}),"，用于发出或清除其自身的报警"]}),`
`,(0,n.jsxs)(e.li,{children:["支持静音运行的温控器：",(0,n.jsx)(e.strong,{children:"静音模式"})]}),`
`,(0,n.jsxs)(e.li,{children:["支持此功能的温控器 Gen2 或室内温控器 2：",(0,n.jsx)(e.strong,{children:"湿度警告"})]}),`
`,(0,n.jsxs)(e.li,{children:["支持节能模式的智能插座或智能插座 Compact：",(0,n.jsx)(e.strong,{children:"节能模式"})]}),`
`,(0,n.jsxs)(e.li,{children:["支持此功能的 Twinguard：",(0,n.jsx)(e.strong,{children:"心跳"}),"，用于启用或禁用其夜间自检通知"]}),`
`,(0,n.jsxs)(e.li,{children:["支持开关配置的微型模块继电器：",(0,n.jsx)(e.strong,{children:"交换输入"})," 和 ",(0,n.jsx)(e.strong,{children:"交换输出"})]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,n.jsxs)(e.p,{children:["Bosch Smart Home Controller 会获得一个 ",(0,n.jsx)(e.strong,{children:"软件更新"})," 实体。它会显示已安装的固件版本和可用固件版本，并在提供更新时让您启动安装。"]}),`
`,(0,n.jsxs)(e.h3,{id:"阀门",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门",children:"#"}),"阀门"]}),`
`,(0,n.jsx)(e.p,{children:"阀门平台提供一个诊断实体，显示每个温控器的当前阀门位置，从完全关闭（0%）到完全打开（100%）。"}),`
`,(0,n.jsxs)(e.h2,{id:"bosch-shc-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bosch-shc-自动化示例",children:"#"}),"Bosch SHC 自动化示例"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化门或窗保持打开时通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门或窗保持打开时通知",children:"#"}),"自动化：门或窗保持打开时通知"]}),`
`,(0,n.jsx)(e.p,{children:"如果门窗接触传感器保持打开时间过长，您会收到提醒，以免打开的窗户被忽视。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态已更改
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：前门（二元传感器）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：开启"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"至少持续"}),"：",(0,n.jsx)(e.code,{children:"00:10:00"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：我的设备 (",(0,n.jsx)(e.code,{children:"notify.my_device"}),")"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：",(0,n.jsx)(e.code,{children:"The front door has been open for 10 minutes."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"开门提醒的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Front door left open"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The front door has been open for 10 minutes."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化日落时自动关闭窗帘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化日落时自动关闭窗帘",children:"#"}),"自动化：日落时自动关闭窗帘"]}),`
`,(0,n.jsx)(e.p,{children:"将窗帘平台与太阳触发器结合，在天黑时关闭百叶窗。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：日落"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：关闭窗帘
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅百叶窗"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"日落时关闭窗帘的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close shutters at sunset"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.close_cover"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.living_room_shutter"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"Bosch Smart Home Controller 会通过持久的本地连接，在状态变化发生时将其推送到 Home Assistant。这意味着实体会近乎实时地更新，对于大多数实体，Home Assistant 不需要定期向控制器查询。"}),`
`,(0,n.jsxs)(e.p,{children:["与摄像头相关的开关和 ",(0,n.jsx)(e.strong,{children:"打开的门窗"})," 传感器是例外：它们会改为定期检查，因为控制器不会推送它们的状态变化。"]}),`
`,(0,n.jsx)(e.p,{children:"如果与控制器的连接断开，例如由于网络短暂故障或控制器重启，Home Assistant 会在控制器再次可达后自动重新连接。"}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Bosch Smart Home Controller 通过本地网络与 Home Assistant 通信。控制器本身不需要从互联网可达。"}),`
`,(0,n.jsxs)(e.li,{children:["在设置集成后与控制器配对的设备不会自动出现。转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(e.strong,{children:"Bosch SHC"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"重新加载"})," 以获取新设备。"]}),`
`,(0,n.jsx)(e.li,{children:"如果与控制器进行身份验证失败，Home Assistant 会启动重新身份验证，以便再次注册控制器。如果控制器的 IP 地址发生变化，并且通过 Zeroconf 被发现，Home Assistant 会自动更新已配置的地址。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"集成无法连接到控制器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成无法连接到控制器",children:"#"}),"集成无法连接到控制器"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,n.jsx)(e.p,{children:"设置过程报告 Home Assistant 无法连接到控制器。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 无法通过本地网络与 Bosch Smart Home Controller 建立连接。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"确保控制器已开启，并且可从您的 Home Assistant 实例通过本地网络访问。如果您是手动输入地址，请验证 IP 地址或主机名是否正确。"}),`
`,(0,n.jsxs)(e.h3,{id:"设置因配对错误而失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置因配对错误而失败",children:"#"}),"设置因配对错误而失败"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,n.jsx)(e.p,{children:"输入系统密码后，设置过程报告配对或注册错误。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Bosch Smart Home Controller 仅在处于配对模式时接受新的客户端注册。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"按住控制器上的按钮，直到 LED 开始闪烁，然后重试。"}),`
`,(0,n.jsxs)(e.h3,{id:"设置因身份验证错误而失败",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置因身份验证错误而失败",children:"#"}),"设置因身份验证错误而失败"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状"]}),`
`,(0,n.jsx)(e.p,{children:"输入系统密码后，设置过程报告身份验证失败。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 无法使用提供的凭据与 Bosch Smart Home Controller 进行身份验证。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(e.p,{children:"验证您输入的是为 Bosch Smart Home Controller 配置的系统密码。如果现有集成需要新凭据，请按照 Home Assistant 显示的重新身份验证流程再次注册控制器。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["移除集成不会删除它在您的 Home Assistant 实例上创建的客户端证书和密钥文件。如果您不再需要它们，请从 Home Assistant 配置目录中的 ",(0,n.jsx)(e.code,{children:"bosch_shc"})," 文件夹中删除它们。"]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbosch_shc.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"报警控制面板",text:"报警控制面板",depth:3},{id:"二元传感器",text:"二元传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"温控",text:"温控",depth:3},{id:"窗帘",text:"窗帘",depth:3},{id:"事件",text:"事件",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"数值",text:"数值",depth:3},{id:"选择",text:"选择",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"更新",text:"更新",depth:3},{id:"阀门",text:"阀门",depth:3},{id:"bosch-shc-自动化示例",text:"Bosch SHC 自动化示例",depth:2},{id:"自动化门或窗保持打开时通知",text:"自动化：门或窗保持打开时通知",depth:3},{id:"自动化日落时自动关闭窗帘",text:"自动化：日落时自动关闭窗帘",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"集成无法连接到控制器",text:"集成无法连接到控制器",depth:3},{id:"症状",text:"症状",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"设置因配对错误而失败",text:"设置因配对错误而失败",depth:3},{id:"症状-1",text:"症状",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"设置因身份验证错误而失败",text:"设置因身份验证错误而失败",depth:3},{id:"症状-2",text:"症状",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Bosch SHC",headingTitle:"Bosch SHC",frontmatter:{title:"Bosch SHC",ha_release:2021.6,ha_domain:"bosch_shc",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@tschamm","@mosandlt"],ha_platforms:["alarm_control_panel","binary_sensor","button","climate","cover","diagnostics","event","light","number","select","sensor","switch","update","valve"],description:"集成 Bosch SHC。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 Bosch SHC。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);