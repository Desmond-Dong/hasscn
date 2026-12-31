"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["imr"],{sa(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function a(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"sofar",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sofar",children:"#"}),"Sofar"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sofar"})," 集成 通过 Modbus 将 Home Assistant 连接到 Sofar Solar 逆变器。您可以通过网络（Modbus TCP）访问逆变器，可以是直接连接，也可以通过 Modbus TCP 网桥连接；或者通过连接到其 RS485 端子的串行端口（Modbus RTU）访问。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用场景",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sofar"})," 集成将逆变器自身的测量数据引入 Home Assistant，使太阳能系统成为您可以构建自动化的对象，而不是只能在厂商应用中查看的东西："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["将太阳能发电量显示在",(0,i.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"上。将逆变器自身的发电、购电、售电和电池能量总量输入 Home Assistant 的能源仪表盘，这些数据是在逆变器处实测的，而非估算值。"]}),`
`,(0,i.jsx)(e.li,{children:"利用太阳能盈余运行电器。当逆变器报告的发电量超过家庭用电量时启动洗碗机或洗衣机，并根据发电量的升降调整汽车充电器的功率。"}),`
`,(0,i.jsx)(e.li,{children:"围绕电池进行自动化。使用电池的荷电状态来决定何时运行大功率负载、何时为晚间保留电量，以及何时发出储备电量即将耗尽的警告。"}),`
`,(0,i.jsx)(e.li,{children:"在问题发生的当天就发现它。故障二进制传感器、故障事件和系统状态传感器可以将静默的欠发电串或跳闸的逆变器转化为通知，而不是让您在月度收益中几周后才发现问题。"}),`
`,(0,i.jsx)(e.li,{children:"关注硬件状况。逆变器、散热器和组件温度，以及电池健康状态和充放电循环次数，可以显示安装系统的老化情况。"}),`
`,(0,i.jsx)(e.li,{children:"远程停止和恢复逆变器。在进行电网作业或执行禁止售电规定时，将逆变器置于等待状态，然后再恢复，无需亲自前往设备处。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"该集成支持使用新一代 Modbus 寄存器映射的 Sofar 逆变器，包括 HYD 混合逆变器和 KTL-X 及 KTLM 光伏逆变器。在设置过程中，集成会读取逆变器的序列号以检测其类型以及适用于它的寄存器。"}),`
`,(0,i.jsx)(e.p,{children:"该集成可直接识别以下序列号前缀："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"SP1"}),"、",(0,i.jsx)(e.code,{children:"SP2"}),"、",(0,i.jsx)(e.code,{children:"ZP1"})," 和 ",(0,i.jsx)(e.code,{children:"ZP2"}),"，对应三相 HYD 混合型号。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"SM2E"})," 和 ",(0,i.jsx)(e.code,{children:"ZM2E"}),"，对应单相 HYD 混合型号。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"SH1"}),"，对应 HYD5-8KTL-3P 混合型号。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"SH3E"}),"、",(0,i.jsx)(e.code,{children:"SS2E"}),"、",(0,i.jsx)(e.code,{children:"ZS2E"}),"、",(0,i.jsx)(e.code,{children:"SQ1ES1"})," 和 ",(0,i.jsx)(e.code,{children:"SS1"}),"，对应 KTL-X、KTLM 及相关光伏型号。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"SA1"}),"、",(0,i.jsx)(e.code,{children:"SB1"}),"、",(0,i.jsx)(e.code,{children:"SC1"}),"、",(0,i.jsx)(e.code,{children:"SD1"}),"、",(0,i.jsx)(e.code,{children:"SF4"}),"、",(0,i.jsx)(e.code,{children:"SL1"})," 和 ",(0,i.jsx)(e.code,{children:"SJ2"}),"，对应其他新一代光伏型号。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果序列号以其他前缀开头，集成会改为询问逆变器它提供哪些寄存器。根据该应答，它会判断逆变器是单相还是三相、是混合型还是纯光伏型，以及它有多少路光伏组串。这意味着您通常也可以设置不在上面列表中的新一代型号。"}),`
`,(0,i.jsx)(e.p,{children:"某些序列号前缀也被较旧的 Sofar 型号使用，因此仅凭 marketed 型号名称或序列号前缀并不总能确定寄存器代际。如果逆变器有应答，但其序列号和所提供的寄存器都无法识别为受支持的型号，则设置将失败。"}),`
`,(0,i.jsxs)(e.h2,{id:"不支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"使用旧版 Modbus 寄存器映射的较旧 Sofar 逆变器不受支持。这些设备使用的寄存器范围与新一代逆变器不同，即使它们的序列号前缀相似或相同。"}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"根据您连接逆变器的方式，您需要以下之一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Modbus TCP"}),"：逆变器拥有自己的 Modbus TCP 端口，或者其 RS485 端口连接到支持 Modbus TCP 的 Modbus TCP 网桥或数据记录器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"串行端口（Modbus RTU）"}),"：逆变器的 RS485 端子连接到 Home Assistant 主机上的 USB 转 RS485 适配器。或者，带有 RS485 接口的 ESPHome 串行代理也可以通过网络与 Home Assistant 共享该端口。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果逆变器有相关设置，还需要在逆变器上启用 Modbus。"}),`
`,(0,i.jsxs)(e.p,{children:["有关每种连接方式的帮助，例如设置 ESPHome 串行代理、Modbus 网关或串行设备服务器，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/connectivity/modbus/index.html#setting-up-a-device-integration-that-uses-modbus",children:"设置使用 Modbus 的设备集成"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Sofar device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sofar",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sofar",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Sofar"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["添加集成时，请选择访问逆变器的方式：",(0,i.jsx)(e.strong,{children:"Modbus TCP"})," 或 ",(0,i.jsx)(e.strong,{children:"串行端口（Modbus RTU）"}),"。后续的设置取决于您的选择。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：逆变器的主机名或 IP 地址，或其所连接的 Modbus TCP 网桥的主机名或 IP 地址。仅在网络连接时显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"：要连接的 Modbus TCP 端口。默认值为 ",(0,i.jsx)(e.code,{children:"502"}),"。仅在网络连接时显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Serial port"})}),"：逆变器 RS485 总线所连接的串行端口。由 ESPHome 串行代理通过网络共享的端口会与本地端口一起列出。仅在串行连接时显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Baud rate"})}),"：RS485 总线的速率，与逆变器上设置的值一致。默认值为 ",(0,i.jsx)(e.code,{children:"9600"}),"，与 Sofar 默认值相同。仅在串行连接时显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Modbus unit ID"})}),"：逆变器的 Modbus 单元 ID，也称为其 Modbus 设备地址。默认值为 ",(0,i.jsx)(e.code,{children:"1"}),"。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
当连接设置兼容时，Home Assistant 可以在多个集成之间共享 Modbus 连接。如果另一个集成已使用相同的串行端口或网桥但设置不同（例如不同的波特率），则设置将因连接错误而失败。`})}),`
`,(0,i.jsx)(e.p,{children:"在设置过程中，集成还会检测逆变器是否具有用于离网备用输出的 EPS（应急电源）接线，并且只有在具有该接线时才会轮询其寄存器。同样，它会检测混合逆变器是否具有 BTS 电池塔。如果稍后集成重新加载时（例如重启后）电池塔没有应答，其电池包将被保留。"}),`
`,(0,i.jsxs)(e.h2,{id:"重新配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(e.p,{children:"您可以在不删除并重新添加集成的情况下更新连接设置。例如，在以下情况下："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"逆变器在 DHCP 租约变更后获得了新的 IP 地址。"}),`
`,(0,i.jsx)(e.li,{children:"您更换了其所连接的 Modbus TCP 网桥。"}),`
`,(0,i.jsx)(e.li,{children:"您将其重新接线到另一个串行端口。"}),`
`,(0,i.jsx)(e.li,{children:"您在网络连接和串行连接之间切换。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"要更新连接设置："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并找到 ",(0,i.jsx)(e.strong,{children:"Sofar"})," 集成。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择三点菜单 [mdi:dots-vertical] 并选择 ",(0,i.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择今后访问逆变器的方式：",(0,i.jsx)(e.strong,{children:"Modbus TCP"})," 或 ",(0,i.jsx)(e.strong,{children:"串行端口（Modbus RTU）"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["输入连接设置。对于网络连接，这些设置是 ",(0,i.jsx)(e.strong,{children:"Host"}),"、",(0,i.jsx)(e.strong,{children:"Port"})," 和 ",(0,i.jsx)(e.strong,{children:"Modbus unit ID"}),"。对于串行连接，这些设置是 ",(0,i.jsx)(e.strong,{children:"Serial port"}),"、",(0,i.jsx)(e.strong,{children:"Baud rate"})," 和 ",(0,i.jsx)(e.strong,{children:"Modbus unit ID"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果您保持相同的连接类型，当前设置会自动填入。"}),`
`,(0,i.jsxs)(e.li,{children:["如果您切换连接类型，只有 ",(0,i.jsx)(e.strong,{children:"Modbus unit ID"})," 会被保留。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"提交"})," 以保存新设置。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"集成会再次读取序列号，只有在新设置指向同一台逆变器时才会接受，因此重新配置不会意外将条目指向另一台设备并带走其历史记录。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sofar"})," 集成提供以下实体。"]}),`
`,(0,i.jsx)(e.p,{children:"逆变器的功率限制、其被动模式设定值以及其电池截止值各自跨越多个寄存器，且逆变器只接受一次性写入，因此它们是动作（action）而非实体。所有这些操作都需要管理员权限。"}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"有功功率限制已启用"}),"：逆变器当前是否正在应用有功功率限制，而不是不受限制地发电。由",(0,i.jsx)(e.a,{href:"/home-assistant/actions/sofar.set_active_power_limit/index.html",children:"设置有功功率限制"}),"动作设置，即使此开关关闭，该动作仍会写入限制值，但在重新启用之前逆变器会忽略它。默认禁用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"故障"}),"：每个故障类别对应一个诊断二进制传感器，例如电网、电池、热学或通信。如果该类别中任何底层故障位当前处于活动状态，则该传感器开启。故障按类别而非按厂商寄存器分组，因为单个寄存器可能同时包含来自多个类别的故障。汇流箱、组串保险丝、输入保险丝和 AFCI（电弧故障断路器）故障",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，因为光伏和混合逆变器没有这些硬件。集成的诊断下载包含当前所有活动故障的完整解码列表。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"RTC 同步"}),"：将当前日期和时间写入逆变器的时钟。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"IV 曲线扫描"}),"：启动对光伏组串 I-V 曲线的扫描。仅对带电池储能的逆变器显示。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"故障"}),"：按名称报告逆变器在其自身故障日志中记录的每个故障，例如 ",(0,i.jsx)(e.strong,{children:"电网过压"})," 或 ",(0,i.jsx)(e.strong,{children:"交流输出硬件过流"}),"。您可以用它来启动自动化。每个故障会显示其 ",(0,i.jsx)(e.strong,{children:"类别"}),"、",(0,i.jsx)(e.strong,{children:"故障 ID"}),"（即逆变器手册中列出的故障代码）以及 ",(0,i.jsx)(e.strong,{children:"发生时间"}),`（逆变器记录该故障的时间）。它不会报告故障何时清除。仅对保留故障日志的逆变器显示。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"故障日志比 Sofar 应用中的报警历史更详细。它还会记录逆变器自行清除的短暂故障，因此您可能会在这里看到应用中未显示的故障。"}),`
`,(0,i.jsx)(e.li,{children:"在 Home Assistant 无法连接到逆变器期间记录的近期故障，会在连接恢复后报告。添加集成时日志中已存在的故障不会被报告。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"发生时间"})," 使用逆变器自身的时钟。如果时间看起来不对，请选择 ",(0,i.jsx)(e.strong,{children:"RTC 同步"})," 按钮来校正时钟。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"选择器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择器",children:"#"}),"选择器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"充电器使用模式"}),"：电池充电器的工作模式，例如自用、分时或馈电优先。仅对带电池储能的逆变器显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"EPS 模式"}),"：关闭和开启 EPS/备用输出，以及是否允许其仅靠电池电力冷启动。仅对已接线 EPS/备用电源的逆变器显示。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sofar"})," 集成从逆变器读取大量传感器。仅添加与您的逆变器类型和配置相关的传感器。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"系统状态"}),"：逆变器的运行状态，包括故障状态。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"温度"}),"：逆变器、散热器和组件温度。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备信息"}),"：上次实时时钟同步的状态。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电网和输出测量"}),"：频率，以及在逆变器输出端和公共连接点（PCC）处的有功、无功和视在功率。还包括逆变器报告的家庭总负载和外部太阳能发电量。对于多相逆变器，还提供每相的电压、电流、功率和功率因数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"离网（EPS/备用）测量"}),"：EPS/备用输出的同类读数。仅对已接线 EPS/备用电源的逆变器显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"光伏组串"}),"：每个太阳能板组串的功率，如需更多细节还包括电压和电流。逆变器支持的每个组串都有自己的设备，通过逆变器连接。仅对支持光伏的逆变器显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电池"}),"：连接到逆变器电池输入端的每块电池的电压、电流、功率、温度、荷电状态、健康状态和充放电循环次数（按逆变器的测量值），以及合并的功率、荷电状态和健康状态总量。每块电池都有自己的设备（例如 ",(0,i.jsx)(e.strong,{children:"Battery 1"}),"），通过逆变器连接，并在其报告电压后添加。如果 Home Assistant 在某块电池因达到放电截止值而休眠时启动，它会读取 0 V，其传感器会在电池唤醒时自行出现，无需重新加载集成。合并总量始终显示。仅对带电池储能的逆变器显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电池包"}),"：BTS 电池塔（例如 BTS 5K）中每个电池包的剩余容量、满充容量、充放电循环次数、最高和最低单体电压，以及 MOSFET 和内部温度（按电池塔的报告值）。电池塔整体是逆变器某个电池输入端上的一块电池，其中堆叠的每个模块是一个电池包。每个电池包都有自己的设备，通过逆变器连接，并以其在塔中的组和位置命名，例如 ",(0,i.jsx)(e.strong,{children:"Battery pack 2.1"}),"。该设备显示电池包的型号、",(0,i.jsx)(e.abbr,{title:"battery management system",children:"BMS"}),` 版本和序列号。电池包的传感器在其首次应答后添加，在其不应答时不可用。仅对带 BTS 电池塔的混合逆变器显示。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"每个单体的电压和电池包的四个单体温度也可用。只有电池包实际具有的单体才会有传感器。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电池配置"}),"：在逆变器上配置的电池参数，例如容量、协议、单体类型以及电压和电流限制。这包括电池停止充电的荷电状态、并网和离网时停止放电的水平，以及离网放电恢复的水平。仅对带电池储能的逆变器显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"能量总量"}),"：购电、售电、负载消耗、太阳能发电以及电池充/放电能量，包括今日和累计值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"当前设置"}),"：当前存储在逆变器上的馈电限制、有功功率限制和被动模式设定值，以便您读回以下动作所设置的值。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"大多数人需要的读数默认启用。每相详细信息、无功功率总量、每日能量计数器、电池配置、电池包单体传感器和当前设置默认禁用。要使用其中某项，请从实体设置中启用它。"}),`
`,(0,i.jsxs)(e.h3,{id:"开关",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(e.p,{children:"该集成添加一个以逆变器本身命名的开关，用于远程停止和恢复其运行。将其关闭会使逆变器进入等待状态，而不是切断其电源。"}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"sofar-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sofar-自动化示例",children:"#"}),"Sofar 自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"您的逆变器对太阳能发电的测量数据远比任何月度报告显示的要多。以下是一些帮助您入门的思路。"}),`
`,(0,i.jsxs)(e.p,{children:["下方的实体 ID 以逆变器命名，因此请将 ",(0,i.jsx)(e.code,{children:"sofar"})," 替换为您自己逆变器的名称。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化逆变器报告故障时发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化逆变器报告故障时发送通知",children:"#"}),"自动化：逆变器报告故障时发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"安装在屋顶的设备很容易被遗忘，而一台停止发电的逆变器会在每个晴天让您损失金钱。此自动化会在逆变器报告故障或脱离正常并网运行状态时立即发送通知，让您当天就能发现，而不是几周后在月度发电报告中才得知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：Sofar 电网故障传感器、Sofar 光伏故障传感器、Sofar 电池故障传感器、Sofar 热故障传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"从"}),"：Off"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：Sofar 系统状态传感器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：Recoverable fault、Permanent fault"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"故障通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Sofar inverter fault"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - binary_sensor.sofar_grid_fault"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - binary_sensor.sofar_pv_fault"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - binary_sensor.sofar_battery_fault"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - binary_sensor.sofar_thermal_fault"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.sofar_system_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      to:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - "recoverable_fault"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - "permanent_fault"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Sofar inverter fault"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The inverter reported a fault. Check the Fault entity's"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          history, or download the integration's diagnostics, to see"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          which fault it was."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化利用太阳能余电运行电器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化利用太阳能余电运行电器",children:"#"}),"自动化：利用太阳能余电运行电器"]}),`
`,(0,i.jsx)(e.p,{children:"对运行时间不敏感的电器是使用自发电而非出售的最省钱方式。此自动化会在逆变器持续 10 分钟发电量超过家庭用电量后启动洗碗机，这段时间足以确认这不是云层遮挡造成的短暂波动。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：模板，当 ",(0,i.jsx)(e.strong,{children:"PV power total"})," 持续 10 分钟高于 ",(0,i.jsx)(e.strong,{children:"Active power load system"})," 1.5 kW 以上时为真"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开开关
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：洗碗机"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"利用太阳能余电运行电器的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dishwasher on surplus solar"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: template"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ states('sensor.sofar_pv_power_total') | float(0)"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"           - states('sensor.sofar_active_power_load_system') | float(0)"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"           > 1.5 }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.dishwasher"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化电池备用电量不足时发出警告",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电池备用电量不足时发出警告",children:"#"}),"自动化：电池备用电量不足时发出警告"]}),`
`,(0,i.jsx)(e.p,{children:"电池在傍晚最有价值，此时光伏板已停止发电而电网电价昂贵。此自动化会在电池电量降至容量的五分之一以下时通知您，以便您决定是保留剩余电量还是让大功率负载继续运行。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：数值状态超过阈值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：Sofar 电池总荷电状态"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"低于"}),"：",(0,i.jsx)(e.code,{children:"20"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"低电量警告的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Sofar battery reserve low"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.sofar_battery_state_of_charge_total"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Home battery is low"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The battery is below 20%. Heavy loads will start drawing"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          from the grid."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sofar"})," 集成 每 5 秒轮询一次逆变器的实时读数。很少变化的值（例如设备信息和电池配置）则每 60 秒轮询一次，以保持每次轮询的时间较短。BTS 电池塔的电池组每 5 分钟轮询一次，每次轮询一个电池组。"]}),`
`,(0,i.jsx)(e.p,{children:"光伏逆变器在没有阳光时会关机，因此其实体在夜间不可用。如果 Home Assistant 在逆变器关机时启动，只要 Modbus TCP 桥接器或串口可达，集成仍会正常加载。其实体将保持不可用状态，直到逆变器再次响应。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Serial connections use 8 data bits, no parity, and 1 stop bit (8N1), which is what Sofar inverters use on their RS485 port. Only the baud rate can be changed."}),`
`,(0,i.jsxs)(e.li,{children:["Data logger sticks that speak Solarman V5 on port ",(0,i.jsx)(e.code,{children:"8899"})," instead of Modbus TCP, such as the LSW-3 Wi-Fi stick shipped with many Sofar inverters, aren't supported. Instead, wire the inverter's RS485 terminals to a Modbus TCP bridge, a USB-to-RS485 adapter on your Home Assistant host, or an ESPHome serial proxy."]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些步骤没有帮助，请",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/core/issues/new?template=bug_report.yml&integration_name=Sofar&integration_link=https%3A%2F%2Fwww.home-assistant.io%2Fintegrations%2Fsofar",rel:"noopener noreferrer",target:"_blank",children:"在 GitHub 上提交 issue"}),"，并附上与您的症状对应的详细信息。"]}),`
`,(0,i.jsxs)(e.h3,{id:"无法连接到逆变器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到逆变器",children:"#"}),"无法连接到逆变器"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"Make sure the inverter is powered on. If it's connected through a Modbus TCP bridge or an ESPHome serial proxy, make sure that device is also powered on and reachable on your network."}),`
`,(0,i.jsxs)(e.li,{children:["For a network connection, confirm the host and port are correct, and that nothing else is holding open the same Modbus connection. A Solarman V5 data logger stick, such as the LSW-3, can't be used, as described under ",(0,i.jsx)(e.a,{href:"#known-limitations",children:"Known limitations"}),"."]}),`
`,(0,i.jsx)(e.li,{children:"For a serial connection, confirm the serial port is correct."}),`
`,(0,i.jsx)(e.li,{children:"Check that Modbus is enabled on the inverter, if it has a setting for this."}),`
`,(0,i.jsxs)(e.li,{children:["If it still fails, include the connection type, the connection settings, and the Modbus unit ID in the issue report. If the integration is already added, also enable ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"debug logging"}),", reproduce the failure, and include the log."]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"逆变器没有响应",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器没有响应",children:"#"}),"逆变器没有响应"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"如果设置过程报告适配器可达但其背后的逆变器没有响应，说明 Home Assistant 已连接到 Modbus TCP 桥接器或串口，但逆变器没有回复。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"光伏逆变器在没有阳光时会关机。如果您在天黑后进行设置，请在白天重试。"}),`
`,(0,i.jsxs)(e.li,{children:["确认 ",(0,i.jsx)(e.strong,{children:"Modbus unit ID"})," 与逆变器上设置的一致。默认值为 ",(0,i.jsx)(e.code,{children:"1"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"对于串口连接，或连接到逆变器 RS485 端口的 Modbus TCP 桥接器，请确认波特率与逆变器上设置的一致。检查 RS485 接线：如果 A 和 B 接反了，逆变器不会响应。"}),`
`,(0,i.jsx)(e.li,{children:"检查逆变器上是否启用了 Modbus（如果它有此设置）。"}),`
`,(0,i.jsx)(e.li,{children:"如果仍然没有响应，请在 issue 报告中附上连接类型、连接设置和 Modbus unit ID。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"逆变器无法被识别",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器无法被识别",children:"#"}),"逆变器无法被识别"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"集成通过逆变器的序列号或其报告所服务的寄存器来识别逆变器。如果设置失败并报出无法识别的逆变器错误，说明两者都不匹配受支持的型号。该逆变器可能使用较旧的寄存器映射，或者您的型号可能尚不受支持。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.p,{children:["由于设置未完成，集成尚未添加，因此不会显示 ",(0,i.jsx)(e.strong,{children:"Download diagnostics"})," 选项。请在 issue 报告中附上逆变器序列号的前 10 个字符以及其标签上的型号名称。这两者结合起来可以确定逆变器使用的寄存器映射。序列号的其余部分无需提供。"]}),`
`,(0,i.jsxs)(e.h3,{id:"您的逆变器缺少实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您的逆变器缺少实体",children:"#"}),"您的逆变器缺少实体"]}),`
`,(0,i.jsxs)(e.h4,{id:"描述-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"如果集成设置成功，但您期望的实体不存在，例如混合逆变器上的电池或 EPS/备用电源传感器，说明逆变器报告它不提供这些寄存器。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"如果 Home Assistant 在夜间重启后电池传感器缺失，或显示为不再提供，则电池在 Home Assistant 启动时可能正处于放电截止后的休眠状态。电池再次充电后它们会自动恢复，因此请先检查这一点。"}),`
`,(0,i.jsx)(e.p,{children:"如果实体仍然缺失，请下载 诊断 数据并将其附在 issue 报告中。其中列出了逆变器报告支持的寄存器块，可以据此判断该型号确实缺少相应硬件，还是集成读取有误。"}),`
`,(0,i.jsxs)(e.p,{children:["要下载数据，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并找到 ",(0,i.jsx)(e.strong,{children:"Sofar"})," 集成。选择三点菜单 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(e.strong,{children:"Download diagnostics"}),"。"]}),`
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
`]}),`
`,(0,i.jsxs)(e.h3,{id:"移除电池或电池组",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除电池或电池组",children:"#"}),"移除电池或电池组"]}),`
`,(0,i.jsx)(e.p,{children:"电池和电池组作为独立设备显示在逆变器之下。物理移除的电池会一直显示在列表中，直到您删除其设备。逆变器仍在报告的电池和电池组无法删除。重新连接的电池或电池组会在下次更新时重新添加。逆变器和它的光伏组串无法单独删除，因为光伏组串来自逆变器型号而非某个读数。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(e.strong,{children:"Sofar"})," 集成卡片。"]}),`
`,(0,i.jsx)(e.li,{children:"在设备列表中找到您要移除的电池或电池组。"}),`
`,(0,i.jsxs)(e.li,{children:["在其旁边，选择三点菜单 [mdi:dots-vertical]。然后选择 ",(0,i.jsx)(e.strong,{children:"Delete"}),"。"]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsofar.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"事件",text:"事件",depth:3},{id:"选择器",text:"选择器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"sofar-自动化示例",text:"Sofar 自动化示例",depth:2},{id:"自动化逆变器报告故障时发送通知",text:"自动化：逆变器报告故障时发送通知",depth:3},{id:"自动化利用太阳能余电运行电器",text:"自动化：利用太阳能余电运行电器",depth:3},{id:"自动化电池备用电量不足时发出警告",text:"自动化：电池备用电量不足时发出警告",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到逆变器",text:"无法连接到逆变器",depth:3},{id:"逆变器没有响应",text:"逆变器没有响应",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"逆变器无法被识别",text:"逆变器无法被识别",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"您的逆变器缺少实体",text:"您的逆变器缺少实体",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"移除电池或电池组",text:"移除电池或电池组",depth:3}],title:"Sofar",headingTitle:"Sofar",frontmatter:{title:"Sofar",ha_release:2026.9,ha_domain:"sofar",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@darkrain-nl"],ha_platforms:["binary_sensor","button","diagnostics","event","select","sensor","switch"],description:"关于如何通过 Modbus TCP 或串行 RS485 连接将 Sofar 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何通过 Modbus TCP 或串行 RS485 连接将 Sofar 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);