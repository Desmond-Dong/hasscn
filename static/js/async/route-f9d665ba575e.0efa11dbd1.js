"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["oxvy"],{stG(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"kaco-rs485",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kaco-rs485",children:"#"}),"KACO RS485"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"KACO RS485"})," 集成通过 RS485 串行总线将 Home Assistant 连接到 ",(0,i.jsx)(e.a,{href:"https://kaco-newenergy.com/",rel:"noopener noreferrer",target:"_blank",children:"KACO new energy"})," Powador 太阳能逆变器，并显示它们的发电情况。这些逆变器没有网络端口，也没有云服务，因此串行总线是读取它们数据的唯一途径。"]}),`
`,(0,i.jsx)(e.p,{children:"最多可有 32 台逆变器共享一条总线，并且它们会被一起设置。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(e.p,{children:"这一代 Powador 逆变器早于网络连接技术。如果没有串行总线，查看它们发电情况的唯一方法就是走到每台逆变器前读取其显示屏。KACO RS485 集成为你读取总线：它将每台逆变器的发电量显示在能源（Energy）仪表盘上，让你在有盈余时运行电器，并在逆变器停止发电的当天通知你。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"使用 KACO 串行协议的 KACO Powador xi 逆变器。该集成是针对 Powador 6400xi 和 8000xi 开发的。其他 xi 型号，如 2500xi、3600xi、4200xi 和 5000xi，预计也能正常工作。"}),`
`,(0,i.jsxs)(e.p,{children:["较新的 KACO 逆变器，包括 blueplanet、TL3 和 NX3 系列，在同一条线路上使用不同的协议。本集成不支持它们；请改用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/kaco_modbus/index.html",children:"KACO Modbus"})," 集成。如果在设置过程中只有这些设备应答，Home Assistant 会报告它们所在的地址。如果它们与受支持的逆变器共享一条总线，它们将被静默跳过。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["逆变器与 Home Assistant 之间的 RS485 连接。可以是插入运行 Home Assistant 的机器上的 USB RS485 适配器，也可以是配置为串行代理的 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 设备，这样逆变器可以位于网络中的其他位置。"]}),`
`,(0,i.jsxs)(e.li,{children:["每台逆变器都需要在 1 到 32 范围内有自己独立的地址。该地址在逆变器本身的显示屏菜单中的 ",(0,i.jsx)(e.strong,{children:"Inverter address"}),`（逆变器地址）下设置。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["对于同时提供 RS232 和 RS485 的逆变器，必须先将 ",(0,i.jsx)(e.strong,{children:"Interface"}),"（接口）菜单项设置为 RS485。"]}),`
`,(0,i.jsxs)(e.li,{children:["不要将其与 ",(0,i.jsx)(e.strong,{children:"Sym-Bus"})," 地址混淆，后者是同一菜单中的另一项设置，编号同样为 1 到 32，用于逆变器之间的相位平衡。设置该项在此处没有任何作用。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"不得有其他设备轮询该总线。RS485 只允许一个控制器，第二个控制器会破坏所有设备的通信。如果你连接了 KACO 数据记录器（例如 Powador-proLOG），请先断开该控制器。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 KACO RS485 hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kaco_rs485",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kaco_rs485",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"KACO RS485"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 会要求提供串行端口，然后扫描总线上的逆变器。扫描会检查全部 32 个地址，因此在逆变器较少的总线上需要一些时间：每个没有连接设备的地址都会消耗一次应答超时。"}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
这些逆变器由其太阳能板供电。黄昏之后，它们会完全停止应答，因此请在白天进行设置。`})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"：逆变器所连接的串行端口。列表中显示 Home Assistant 检测到的端口，包括 USB 适配器和 ESPHome 串行代理。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"扫描发现的每台逆变器都会被添加。若要排除某台逆变器，请在设置完成后禁用其设备，这也会将其从轮询周期中移除。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:["总线上的每台逆变器都会成为独立的设备，以其报告的型号和地址命名，例如 ",(0,i.jsx)(e.strong,{children:"KACO Powador 6400xi (1)"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"AC power（交流功率）"}),"：逆变器当前馈入电网的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"DC power（直流功率）"}),"：来自太阳能板的功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Temperature（温度）"}),"：逆变器内部温度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Daily yield（日发电量）"}),"：自午夜以来产生的电能，单位为瓦时。这是应添加到",(0,i.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"的数据；参见下文的",(0,i.jsx)(e.a,{href:"#add-production-to-the-energy-dashboard",children:"将发电量添加到能源仪表盘"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Total yield（总发电量）"}),"：逆变器整个生命周期的电能计数器，单位为千瓦时。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Daily peak power（日峰值功率）"}),"：今天达到的最高交流功率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Total operating hours（总运行小时数）"}),"：逆变器整个生命周期的运行时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Status（状态）"}),"：逆变器当前正在执行的操作，例如 MPP 跟踪、等待，或其某种故障状态。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["以下传感器",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"AC voltage（交流电压）"})," 和 ",(0,i.jsx)(e.strong,{children:"AC current（交流电流）"}),"：在电网侧测量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"DC voltage（直流电压）"})," 和 ",(0,i.jsx)(e.strong,{children:"DC current（直流电流）"}),"：在太阳能板侧测量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Daily operating hours（日运行小时数）"}),"：逆变器今天的运行时长。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Fault（故障）"}),"：当逆变器报告其某种故障状态（如电网故障或过温关机）时开启。等待或夜间关机等正常操作状态不会使其开启。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"在逆变器跳闸时获得通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在逆变器跳闸时获得通知",children:"#"}),"在逆变器跳闸时获得通知"]}),`
`,(0,i.jsx)(e.p,{children:"要在 UI 中创建此自动化："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(e.strong,{children:"Create automation"}),"（创建自动化）> ",(0,i.jsx)(e.strong,{children:"Create new automation"}),"（创建新自动化）。"]}),`
`,(0,i.jsxs)(e.li,{children:["为你逆变器的 ",(0,i.jsx)(e.strong,{children:"Fault"}),"（故障）二进制传感器添加一个状态触发器，条件是变为 ",(0,i.jsx)(e.code,{children:"on"}),"，这表示出现故障。"]}),`
`,(0,i.jsxs)(e.li,{children:["添加一个通知动作，选择你的通知目标，并输入消息。可用选项请参见",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/notify/index.html#list-of-actions",children:"通知动作"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"保存自动化。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["如果你使用 YAML 管理自动化，可以选择将以下示例添加到 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 中。请将两个逆变器实体 ID 和 ",(0,i.jsx)(e.code,{children:"notify.my_device"})," 替换为你自己的。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when a KACO inverter trips"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.kaco_powador_6400xi_1_fault"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.to_state.name }}: {{ state_translated('sensor.kaco_powador_6400xi_1_status') }}\""})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"将发电量添加到能源仪表盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将发电量添加到能源仪表盘",children:"#"}),"将发电量添加到能源仪表盘"]}),`
`,(0,i.jsxs)(e.p,{children:["按照",(0,i.jsx)(e.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"集成你的太阳能板"}),"的说明，将每台逆变器的 ",(0,i.jsx)(e.strong,{children:"Daily yield"}),"（日发电量）添加为太阳能发电来源。"]}),`
`,(0,i.jsxs)(e.p,{children:["请使用 ",(0,i.jsx)(e.strong,{children:"Daily yield"}),"（日发电量）而不是 ",(0,i.jsx)(e.strong,{children:"Total yield"}),"（总发电量）。两者都是从逆变器本身读取的电能计数器，因此都不需要黎曼求和，但它们的分辨率相差一千倍。日发电量以瓦时为单位报告。总发电量以不带小数的整千瓦时为单位报告，因此在 6400xi 上，它大约每小时的充足日照才前进一次，这会将仪表盘的每小时柱状图量化为 1 kWh，并使早晨的爬升曲线变得平缓。"]}),`
`,(0,i.jsx)(e.p,{children:"总发电量确实能在 Home Assistant 宕机后保留数据，而日计数器会丢失 Home Assistant 错过的任何一天的数据。如果这对你来说比日内分辨率更重要，请改用总发电量。"}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"KACO RS485"})," 集成会在每个轮询周期结束后等待约 30 秒再开始下一个周期。每个周期会轮询到期需要读取的已启用逆变器，一次一台。因此读取之间的时间间隔也取决于周期所需的时间。停止响应的逆变器会被较低频率地轮询。"]}),`
`,(0,i.jsx)(e.p,{children:"请求之间包含一秒的停顿，包括逆变器之间，以避免干扰应答。响应时间、超时和重试都会增加周期时长。禁用一台逆变器会将其从轮询中移除，并缩短其余设备的周期。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(e.p,{children:"这些逆变器不报告序列号，因此 Home Assistant 通过其串行端口来标识总线。这意味着："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"同一端口只能添加一次。"}),`
`,(0,i.jsxs)(e.li,{children:["如果适配器或代理发生更改，你必须移除该集成并重新添加。本地 USB 适配器通过其稳定的 ",(0,i.jsx)(e.code,{children:"/dev/serial/by-id"})," 路径存储，因此将其重新插入不同的插槽没有问题。"]}),`
`,(0,i.jsx)(e.li,{children:"只有设置期间发现的逆变器会被轮询。如果你向总线添加逆变器或更改逆变器的地址，请移除该集成并重新添加。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"无法从 Home Assistant 更改逆变器设置。该集成只读取。"}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你报告问题，请附上",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"诊断"}),"下载文件。其中包含串行端口、逆变器列表以及每台逆变器的最后一次读数。"]}),`
`,(0,i.jsxs)(e.h3,{id:"设置期间没有逆变器应答",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间没有逆变器应答",children:"#"}),"设置期间没有逆变器应答"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"检查一天中的时间。这些逆变器在黄昏后完全静默，在阳光重新照射到太阳能板之前不会应答任何请求。"}),`
`,(0,i.jsx)(e.li,{children:"检查 A 和 B 线是否接反，这是最常见的接线故障，也会产生同样的静默。"}),`
`,(0,i.jsx)(e.li,{children:"检查每台逆变器是否在其显示屏菜单中设置了地址。"}),`
`,(0,i.jsx)(e.li,{children:"断开同一总线上的任何数据记录器。两个控制器无法共享该总线。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"一台逆变器不可用而其他逆变器正常",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一台逆变器不可用而其他逆变器正常",children:"#"}),"一台逆变器不可用而其他逆变器正常"]}),`
`,(0,i.jsx)(e.p,{children:"该逆变器停止应答轮询。夜间出现这种情况是正常的，它会在早晨自行恢复。在白天，请检查其地址是否仍然设置且唯一：两台共享同一地址的逆变器会互相干扰应答，导致两者都无法被可靠读取。"}),`
`,(0,i.jsxs)(e.h3,{id:"无法打开端口",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法打开端口",children:"#"}),"无法打开端口"]}),`
`,(0,i.jsx)(e.p,{children:"对于 USB 适配器，请检查它是否仍然插着。对于 ESPHome 串行代理，请检查设备是否在线。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkaco_rs485.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"在逆变器跳闸时获得通知",text:"在逆变器跳闸时获得通知",depth:3},{id:"将发电量添加到能源仪表盘",text:"将发电量添加到能源仪表盘",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间没有逆变器应答",text:"设置期间没有逆变器应答",depth:3},{id:"一台逆变器不可用而其他逆变器正常",text:"一台逆变器不可用而其他逆变器正常",depth:3},{id:"无法打开端口",text:"无法打开端口",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"KACO RS485",headingTitle:"KACO RS485",frontmatter:{title:"KACO RS485",ha_release:2026.11,ha_domain:"kaco_rs485",ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@g4bri3lDev"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"关于如何通过 RS485 将 KACO Powador 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何通过 RS485 将 KACO Powador 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);