"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8g"],{YXL(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"solaredge-modbus",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#solaredge-modbus",children:"#"}),"SolarEdge Modbus"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SolarEdge Modbus"})," 集成 集成通过逆变器内置的 Modbus TCP 接口，将 Home Assistant 经由您自己的网络连接到 SolarEdge 太阳能逆变器。整个过程不涉及任何账户、API 密钥或云服务，因此即使您的互联网连接中断，太阳能发电数据仍会持续传入 Home Assistant。"]}),`
`,(0,n.jsxs)(e.p,{children:["由于它直接与逆变器通信，读数每隔几秒就会更新一次，而不是每隔几分钟。这使它成为",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"以及响应光伏板当前发电情况的自动化的理想数据来源。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您更愿意使用 SolarEdge 的云服务，例如查看每块光伏板的运行状况，请改用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/solaredge/index.html",children:"SolarEdge"})," 集成。两者可以同时使用。"]}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(e.p,{children:"直接读取逆变器，而不是通过 SolarEdge 的云端，在以下几个方面尤其值得："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实时查看发电情况。"})," 数值每隔几秒更新一次，速度足以观察云层掠过屋顶的过程，并且在互联网连接不可用时数据仍会持续更新。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["将太阳能数据添加到",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"。"]})," 包括发电量，以及（如果装有电表）从电网获取和回馈电网的电量，以及（如果装有电池）充入和放出的电量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"使用自发电运行电器。"})," 创建自动化，在发电量足够高时启动洗碗机、洗衣机或汽车充电器，而不是在固定时间运行。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"及时发现异常。"})," 逆变器停止发电可能数周都难以察觉；而这里的故障是一个状态，您可以在当天就为其创建自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"更改装置的运行方式。"})," 设置输出限制、电池充电方式以及逆变器的最大输出功率，无需安装人员上门，也无需使用 SolarEdge 应用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"本集成已在以下逆变器上测试过，或被报告可以正常工作："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"SE3800"}),`
`,(0,n.jsx)(e.li,{children:"SE4K"}),`
`,(0,n.jsx)(e.li,{children:"SE5000H"}),`
`,(0,n.jsx)(e.li,{children:"SE8000H"}),`
`,(0,n.jsx)(e.li,{children:"SE10K"}),`
`,(0,n.jsx)(e.li,{children:"SE10000H"}),`
`,(0,n.jsx)(e.li,{children:"SE15K"}),`
`,(0,n.jsx)(e.li,{children:"SE17K"}),`
`,(0,n.jsx)(e.li,{children:"SE4000-ER-01-NED"}),`
`,(0,n.jsx)(e.li,{children:"SE3000H-RW000NNN2"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"上述列表涵盖单相和三相逆变器。任何提供 Modbus TCP 的 SolarEdge 逆变器都应该可以工作，无论是否在列表中。"}),`
`,(0,n.jsxs)(e.p,{children:["您的逆变器会以部件号的形式报告自身信息，例如 ",(0,n.jsx)(e.code,{children:"SE17K-RW0T0BNN4"}),"。连字符前面的部分是型号，其余部分描述了其制造地区和所配备的选项。因此，与列表中型号相同的逆变器工作方式相同，与连字符后面的内容无关。"]}),`
`,(0,n.jsx)(e.p,{children:"Modbus TCP 在具有网络连接的逆变器上可用。如果您在逆变器上找不到该设置，更新逆变器固件通常会添加此功能。"}),`
`,(0,n.jsx)(e.p,{children:"没有网络端口的逆变器可以通过 RS485 访问，既可以连接到运行 Home Assistant 的机器上的串行端口，也可以通过 Modbus TCP 网桥（例如串口转网络适配器）进行访问。"}),`
`,(0,n.jsxs)(e.h2,{id:"不支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"以下设备不受支持："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"SolarEdge EV 充电桩，例如 SE-EV-SA-US-40P。它们会作为 Modbus 设备应答，但不提供任何测量数据。Home Assistant 会在设置过程中发现此类设备时通知您。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"逆变器通过网络或 RS485 访问，无论哪种方式，都必须先在逆变器本身上启用 Modbus。具体操作方式取决于您的逆变器是否有显示屏。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"无显示屏的逆变器"}),`
`,(0,n.jsx)(e.p,{children:"较新的逆变器没有显示屏，需要使用 SolarEdge 的 SetApp 进行配置。您不需要该应用或安装人员账户：逆变器会通过其自身的接入点提供相同的设置页面。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["将逆变器的红色 ON/OFF/P 开关拨到 ",(0,n.jsx)(e.strong,{children:"P"})," 位置并保持不到五秒，然后松开。逆变器将启动其自身的 Wi-Fi 接入点。"]}),`
`,(0,n.jsx)(e.li,{children:"连接到该接入点。其网络名称和密码印在逆变器上的标签上。"}),`
`,(0,n.jsxs)(e.li,{children:["在浏览器中打开 ",(0,n.jsx)(e.code,{children:"http://172.16.0.1"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["进入 ",(0,n.jsx)(e.strong,{children:"Site Communication"}),"，并启用 ",(0,n.jsx)(e.strong,{children:"Modbus (TCP)"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果您安装了 SetApp 移动应用，同样的设置位于该应用的 ",(0,n.jsx)(e.strong,{children:"Site Communication"})," 下。"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"带显示屏的较旧逆变器"}),`
`,(0,n.jsx)(e.p,{children:"据报道，以下较旧型号使用不同的菜单操作步骤和 Modbus TCP 端口。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SE4000-ER-01-NED"}),"（固件 ",(0,n.jsx)(e.code,{children:"0003.2537"}),"）："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"按住逆变器的按钮，仅在菜单打开后立即松开。请在四秒内松开；按住四秒会进入配对模式。"}),`
`,(0,n.jsx)(e.li,{children:"短按按钮进行滚动，按住 1–2 秒进行选择。"}),`
`,(0,n.jsxs)(e.li,{children:["进入 ",(0,n.jsx)(e.strong,{children:"Communication"})," > ",(0,n.jsx)(e.strong,{children:"LAN Conf"})," > ",(0,n.jsx)(e.strong,{children:"Modbus TCP"}),"，并选择端口 ",(0,n.jsx)(e.code,{children:"502"}),"。启用 Modbus TCP 后，显示屏会显示所选端口。根据该型号的两份报告，无需菜单密码。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SE3000H-RW000NNN2"}),"（固件 ",(0,n.jsx)(e.code,{children:"0003.2537"}),"）："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["按住最右侧的 ",(0,n.jsx)(e.strong,{children:"OK"})," 按钮约五秒，直到出现密码提示。"]}),`
`,(0,n.jsxs)(e.li,{children:["输入密码 ",(0,n.jsx)(e.code,{children:"12312312"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["进入 ",(0,n.jsx)(e.strong,{children:"Communication"})," > ",(0,n.jsx)(e.strong,{children:"LAN Conf"})," > ",(0,n.jsx)(e.strong,{children:"Modbus TCP"}),"，并选择端口 ",(0,n.jsx)(e.code,{children:"502"}),"。选择端口即可启用 Modbus TCP。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"其他带显示屏的逆变器"}),`
`,(0,n.jsx)(e.p,{children:"对于其他带显示屏的型号，请按照以下步骤操作："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["按住右侧的 ",(0,n.jsx)(e.strong,{children:"OK"})," 按钮以打开菜单。"]}),`
`,(0,n.jsxs)(e.li,{children:["依次按 ",(0,n.jsx)(e.strong,{children:"Up"}),"、",(0,n.jsx)(e.strong,{children:"Down"}),"、",(0,n.jsx)(e.strong,{children:"OK"}),"、",(0,n.jsx)(e.strong,{children:"Up"}),"、",(0,n.jsx)(e.strong,{children:"Down"}),"、",(0,n.jsx)(e.strong,{children:"OK"}),"、",(0,n.jsx)(e.strong,{children:"Up"}),"、",(0,n.jsx)(e.strong,{children:"Down"})," 输入密码 ",(0,n.jsx)(e.code,{children:"12312312"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["进入 ",(0,n.jsx)(e.strong,{children:"Communication"})," > ",(0,n.jsx)(e.strong,{children:"LAN"}),"，并启用 ",(0,n.jsx)(e.strong,{children:"Modbus TCP"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["对于大多数 SolarEdge 逆变器，启用 Modbus TCP 会将端口设置为 ",(0,n.jsx)(e.code,{children:"1502"}),"。上述较旧的 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 型号使用端口 ",(0,n.jsx)(e.code,{children:"502"}),"。逆变器的设备 ID 为 ",(0,n.jsx)(e.code,{children:"1"}),"，除非您自行更改过。"]}),`
`,(0,n.jsx)(e.p,{children:"对于网络连接，您还需要逆变器的主机名或 IP 地址。在路由器中为其分配固定地址，可以确保 Home Assistant 始终指向正确的设备。"}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
SolarEdge 可能会在未来的固件版本中停止支持通过 Wi-Fi 使用 Modbus。使用以太网电缆将逆变器连接到网络是更可靠的选择。`})}),`
`,(0,n.jsxs)(e.p,{children:["对于 RS485 连接，请在相同的通信设置中将逆变器 RS485 端口的协议设置为 ",(0,n.jsx)(e.strong,{children:"SunSpec (Non-SE Logger)"}),"，记下其波特率（",(0,n.jsx)(e.code,{children:"115200"}),"，除非已更改），并确认总线连接到您机器的哪个串行端口。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 SolarEdge Modbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solaredge_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=solaredge_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"SolarEdge Modbus"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["设置开始时需要选择逆变器的连接方式：",(0,n.jsx)(e.strong,{children:"Modbus TCP"})," 或 ",(0,n.jsx)(e.strong,{children:"Serial port (Modbus RTU)"}),"。已发现的逆变器会跳过该问题：它已通过网络自行宣告了存在。"]}),`
`,(0,n.jsx)(e.p,{children:"对于网络连接："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：您的 SolarEdge 逆变器的主机名或 IP 地址，或其所连接的 Modbus TCP 网桥的主机名或 IP 地址。例如，",(0,n.jsx)(e.code,{children:"192.168.1.100"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Port"})}),"：逆变器监听 Modbus 请求的端口。大多数 SolarEdge 逆变器的默认值为 ",(0,n.jsx)(e.code,{children:"1502"}),"。此处报告的较旧型号 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 使用 ",(0,n.jsx)(e.code,{children:"502"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Device ID"})}),"：逆变器的 Modbus 设备 ID，即在逆变器本身上配置的值。SolarEdge 的默认值为 ",(0,n.jsx)(e.code,{children:"1"}),"。只有当您的逆变器被分配了其他 ID 时才需要更改，例如多台逆变器共用一条连接的情况。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"对于串行连接："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Serial port"})}),"：逆变器 RS485 总线所连接的串行端口。例如，",(0,n.jsx)(e.code,{children:"/dev/ttyUSB0"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Baud rate"})}),"：RS485 总线的波特率，即在逆变器上配置的值。SolarEdge 的默认值为 ",(0,n.jsx)(e.code,{children:"115200"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Device ID"})}),"：逆变器的 Modbus 设备 ID，即在逆变器本身上配置的值。SolarEdge 的默认值为 ",(0,n.jsx)(e.code,{children:"1"}),"。链在同一条总线上的每台逆变器都需要各自独立的 ID。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["上述配置之后也可以通过 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 进行调整，选择 [mdi:dots-vertical] 并选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:"您的逆变器会作为一个设备添加，连接到它的任何电表或电池也会作为其下属的独立设备添加。Home Assistant 会在设置过程中读取序列号并使用它们来识别硬件，因此将逆变器移至其他地址不会创建第二个设备，更换电表也不会让新电表继承旧电表的历史记录。"}),`
`,(0,n.jsxs)(e.h3,{id:"逆变器传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逆变器传感器",children:"#"}),"逆变器传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Power"}),"：逆变器当前馈入您家中的交流功率。如果配有直流耦合电池，其中可能包含电池放电的功率。在将其用于太阳能发电之前，请参阅",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Energy"}),"：逆变器自安装以来输送的总交流电能。如果配有直流耦合电池，其中可能包含电池放出的电能。在将其用于太阳能发电之前，请参阅",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Current"}),"：逆变器正在输出的交流电流。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Current phase A"}),"、",(0,n.jsx)(e.strong,{children:"Current phase B"}),"、",(0,n.jsx)(e.strong,{children:"Current phase C"}),"：每相的电流。仅为按相报告数据的逆变器添加。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC power"}),"：来自太阳能光伏板的功率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC current"}),"：来自太阳能光伏板的电流。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Temperature"}),"：逆变器散热器的温度。逆变器在休眠时不报告温度，因此夜间该值为未知。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Status"}),"：逆变器正在执行的操作：",(0,n.jsx)(e.strong,{children:"Off"}),"、",(0,n.jsx)(e.strong,{children:"Sleeping"}),"、",(0,n.jsx)(e.strong,{children:"Starting"}),"、",(0,n.jsx)(e.strong,{children:"Producing"}),"、",(0,n.jsx)(e.strong,{children:"Throttled"}),"、",(0,n.jsx)(e.strong,{children:"Shutting down"}),"、",(0,n.jsx)(e.strong,{children:"Fault"})," 或 ",(0,n.jsx)(e.strong,{children:"Standby"}),"。在自动化和模板中，状态以其自身的值而非此处显示的名称表示，因此 ",(0,n.jsx)(e.strong,{children:"Shutting down"})," 对应 ",(0,n.jsx)(e.code,{children:"shutting_down"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"以下传感器会被添加，但处于禁用状态。它们对于故障排除或详细了解您的装置非常有用，但由于数量众多，因此在您需要之前不会造成干扰。要使用某个传感器，请在实体（entity）的设置中启用它。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Voltage"}),"，以及按相的 ",(0,n.jsx)(e.strong,{children:"Voltage phase A-B"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase B-C"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase C-A"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase A-N"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase B-N"})," 和 ",(0,n.jsx)(e.strong,{children:"Voltage phase C-N"}),"：交流电压。您的逆变器报告其中哪些取决于其接线方式。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC voltage"}),"：来自太阳能光伏板的电压。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Frequency"}),"：逆变器所连接电网的频率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Apparent power"}),"、",(0,n.jsx)(e.strong,{children:"Reactive power"})," 和 ",(0,n.jsx)(e.strong,{children:"Power factor"}),"：逆变器输出与电网之间的关系。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"电表传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电表传感器",children:"#"}),"电表传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["电表测量流经它的电量，这是逆变器无法看到的：您的家庭从电网获取的电量以及回馈给电网的电量。连接到逆变器的每个电表都会获得一个以其在逆变器上位置命名的设备，即 ",(0,n.jsx)(e.strong,{children:"Meter 1"})," 到 ",(0,n.jsx)(e.strong,{children:"Meter 3"}),"，并拥有各自的传感器。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Power"}),"：电表当前测量的数值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Energy imported"})," 和 ",(0,n.jsx)(e.strong,{children:"Energy exported"}),"：自电表安装以来的累计总量。这些是",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"上用于电网的传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Current"}),"：流经电表的电流。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Per phase"}),"：电表测量的每一相的功率和电流。分相电表有两相而不是三相。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"以下传感器会被添加，但处于禁用状态，与逆变器的传感器相同。要使用某个传感器，请在实体的设置中启用它。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Voltage"}),"，以及按相的 ",(0,n.jsx)(e.strong,{children:"Voltage phase A-N"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase B-N"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase C-N"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase A-B"}),"、",(0,n.jsx)(e.strong,{children:"Voltage phase B-C"})," 和 ",(0,n.jsx)(e.strong,{children:"Voltage phase C-A"}),"：交流电压。存在哪些取决于电表：三角形接法的电表没有中性线，因此无法相对中性线进行测量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Frequency"}),"：电表所在电网的频率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Apparent power"}),"、",(0,n.jsx)(e.strong,{children:"Reactive power"})," 和 ",(0,n.jsx)(e.strong,{children:"Power factor"}),"：电表测量值与电网之间的关系。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Energy imported"})," 和 ",(0,n.jsx)(e.strong,{children:"Energy exported"})," 按相：电表测量的每一相的累计总量。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"电池传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池传感器",children:"#"}),"电池传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["连接到逆变器的电池会获得一个以其在逆变器上位置命名的设备，即 ",(0,n.jsx)(e.strong,{children:"Battery 1"})," 到 ",(0,n.jsx)(e.strong,{children:"Battery 3"}),"，显示其存储的电量及其当前的操作。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"State of energy"}),"：电池的电量百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Available energy"}),"：电池中当前的电量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Energy imported"})," 和 ",(0,n.jsx)(e.strong,{children:"Energy exported"}),"：充入和放出电池的累计总量。这些是",(0,n.jsx)(e.a,{href:"#energy-dashboard",children:"能源仪表盘"}),"上用于电池的传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Status"}),"：电池正在执行的操作：",(0,n.jsx)(e.strong,{children:"Off"}),"、",(0,n.jsx)(e.strong,{children:"Standby"}),"、",(0,n.jsx)(e.strong,{children:"Initializing"}),"、",(0,n.jsx)(e.strong,{children:"Charging"}),"、",(0,n.jsx)(e.strong,{children:"Discharging"}),"、",(0,n.jsx)(e.strong,{children:"Fault"}),"、",(0,n.jsx)(e.strong,{children:"Preserving charge"}),"、",(0,n.jsx)(e.strong,{children:"Idle"})," 或 ",(0,n.jsx)(e.strong,{children:"Power saving"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"State of health"}),"：电池原始容量的剩余百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC power"})," 和 ",(0,n.jsx)(e.strong,{children:"DC current"}),"：电池与逆变器之间流动的功率和电流。充电时为负值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Temperature"}),"：电池组的平均温度。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"以下传感器会被添加，但处于禁用状态。要使用某个传感器，请在实体的设置中启用它。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Usable capacity"})," 和 ",(0,n.jsx)(e.strong,{children:"Rated energy"}),"：按配置电池可容纳的电量，以及其出厂时的额定容量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"DC voltage"}),"：电池与逆变器之间的电压。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Maximum charge power"})," 和 ",(0,n.jsx)(e.strong,{children:"Maximum discharge power"}),"，以及它们的峰值对应值：电池允许的持续和瞬时功率。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Maximum temperature"}),"：电池组中最热的电芯温度。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"储能荷电状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#储能荷电状态",children:"#"}),"储能荷电状态"]}),`
`,(0,n.jsx)(e.p,{children:"并非所有逆变器都允许 Home Assistant 通过 Modbus 读取其电池数据。一些 Home Hub 逆变器将这些寄存器保留给自己，因此不会为它们显示电池设备。其中一些会以另一种方式报告其储能信息，此时会在逆变器本身上添加一个单独的传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage state of charge"}),"：所连接储能系统的电量百分比。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这就是通过这种方式能获得的全部信息。没有配套的容量、健康状态或功率数据，因为逆变器在此处不报告这些内容。"}),`
`,(0,n.jsx)(e.p,{children:"仅当您的安装人员将逆变器设置为支持 IEEE 1547-2018 的电网配置文件，且未发现电池设备时，它才会显示。如果存在电池设备，则会改用该设备：它报告的信息要多得多，并且与电池自身的序列号绑定。"}),`
`,(0,n.jsx)(e.p,{children:"未连接电池的逆变器在此处报告 0%，因此当逆变器在启动时报告该值时，该传感器会被省略。"}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Problem（故障）"}),"：当逆变器报告故障时开启，这样自动化可以在当天就通知你，而不是等到月底。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Charging（充电中）"}),"：电池正在充电时开启。Home Assistant 的电池充电触发器和条件查看的是这个实体而不是状态传感器，所以要用它们时应使用这个实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"On grid（并网）"}),"：逆变器是否连接到电网。仅为会报告此信息的逆变器固件添加。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"数字number",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,n.jsx)(e.p,{children:"逆变器保存着一些自身的设置，本集成既可以读取也可以修改它们。它们位于逆变器的配置之下，而不是与其测量数据放在一起。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Backup reserve（备用电量）"}),"：停电时为电池保留的电量百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage charge limit（储能充电限制）"}),"和 ",(0,n.jsx)(e.strong,{children:"Storage discharge limit（储能放电限制）"}),"：电池允许的充放电速度。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Site export limit（站点输出限制）"}),"：站点可以向电网回馈的最大电量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"External production maximum（外部发电最大值）"}),"：站点上其他发电设备可以提供的电量，逆变器需要知道这个值才能将站点保持在输出限制之内。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Active power limit（有功功率限制）"}),"：逆变器可使用的容量百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Power factor setpoint（功率因数设定值）"}),"：逆变器瞄准的功率因数（cos phi）。默认禁用，因为这是安装人员的设置，站点很少需要更改。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"选择select",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage control mode（储能控制模式）"}),"：电池的行为方式。",(0,n.jsx)(e.strong,{children:"Maximize self-consumption（最大化自用）"}),"将你自己的发电留在家里，",(0,n.jsx)(e.strong,{children:"Time of use（分时）"}),"遵循在逆变器上设置的时间表，",(0,n.jsx)(e.strong,{children:"Backup only（仅备用）"}),"将电池留作停电时使用，",(0,n.jsx)(e.strong,{children:"Remote control（远程控制）"}),"则把决定权交给下方写入命令模式的任何对象。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage default mode（储能默认模式）"}),"和 ",(0,n.jsx)(e.strong,{children:"Storage command mode（储能命令模式）"}),"：告知电池执行的操作，以及远程命令超时后回退到的模式。选项范围包括从太阳能或电网充电，到放电以供自用或输出到电网。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage AC charge policy（储能交流充电策略）"}),"：电池是否可以以及可以从电网（而非太阳能板）充电多少。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Export limitation（输出限制）"}),"：站点如何限制其向电网回馈的电量。",(0,n.jsx)(e.strong,{children:"Production control（发电控制）"}),"限制逆变器本身；基于电表的选项在并网点进行测量，需要电表，因此仅在连接了电表时才会提供。逆变器当前设置的值始终会提供，即使缺少相应的硬件，因为寄存器中记录的就是这个值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Export limit type（输出限制类型）"}),"：输出限制按每相计算还是按总量计算。默认禁用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"开关switch",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,n.jsxs)(e.p,{children:["这些开关是输出控制上的标志。安装人员会设置它们来描述站点的情况，它们",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"External production（外部发电）"}),"：告知逆变器站点上存在它自己无法看到的发电设备，以便它将整个站点保持在输出限制之内。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Negative site limit（负站点限制）"}),"：允许站点限制低于零，这会将其从最大输出转变为最小输入。它需要并网点有电表才有意义。"]}),`
`]}),`
`,(0,n.jsxs)(d.P,{type:"important",title:"Important",children:[(0,n.jsx)(e.p,{children:`
这些设置存储在逆变器的闪存中，闪存设计为偶尔写入而非持续写入。每隔几分钟写入一次的自动化会将其磨损。只在真正发生变化时才修改它们。`}),(0,n.jsx)(e.p,{children:"它们还可能影响你的安装被允许执行的操作。输出限制尤其通常是与你电网运营商协议的一部分，更改它们可能使你的站点超出协议范围，或改变你的计费方式。"})]}),`
`,(0,n.jsxs)(e.h2,{id:"能源仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以在",(0,n.jsx)(e.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"能源仪表盘"}),"中使用本集成的传感器。"]}),`
`,(0,n.jsxs)(d.P,{type:"important",title:"Important",children:[(0,n.jsxs)(e.p,{children:[`
如果你的电池是直流耦合的，即与太阳能板连接在逆变器的同一侧，那么逆变器的 `,(0,n.jsx)(e.strong,{children:"Energy（电量）"}),"和 ",(0,n.jsx)(e.strong,{children:"Power（功率）"}),"传感器不会单独测量太阳能发电。电池放电可能被计入逆变器的输出，而直接用于给电池充电的太阳能电量则不会经过其交流输出。因此，将这些传感器选为太阳能发电可能会把电池放电算作太阳能发电，并漏掉储存在电池中的太阳能电量。"]}),(0,n.jsx)(e.p,{children:"本集成不会为这种配置计算单独的太阳能发电传感器。仅减去电池放电并不能计入直接用于给电池充电的太阳能电量。"})]}),`
`,(0,n.jsx)(e.p,{children:"如果你的逆变器没有直流耦合电池，请按以下方式添加其太阳能发电："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Solar panels（太阳能板）"}),"下，选择 ",(0,n.jsx)(e.strong,{children:"Add solar production（添加太阳能发电）"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Solar production energy（太阳能发电量）"}),"，选择逆变器的 ",(0,n.jsx)(e.strong,{children:"Energy（电量）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Solar production power（太阳能发电功率）"}),"，选择逆变器的 ",(0,n.jsx)(e.strong,{children:"Power（功率）"}),"传感器。此项为可选，实时功率流卡片和 ",(0,n.jsx)(e.strong,{children:"Now（现在）"}),"标签页使用它来实时显示你的发电情况。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Save（保存）"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 从实体出现的那一刻起就为 ",(0,n.jsx)(e.strong,{children:"Energy（电量）"}),"传感器记录长期统计信息，因此仪表盘也会填入你在此添加它之前的日子。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Electricity grid（电网）"}),"部分需要电表，因为逆变器测量的是它的发电量，而不是你的家庭从电网取用或回馈的电量。如果有一块 SolarEdge 电表连接到逆变器，本集成也能提供这些数据："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Electricity grid（电网）"}),"下，选择 ",(0,n.jsx)(e.strong,{children:"Add grid connection（添加电网连接）"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Grid consumption（电网消耗）"}),"，选择电表的 ",(0,n.jsx)(e.strong,{children:"Energy imported（输入电量）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Return to grid（回馈电网）"}),"，选择电表的 ",(0,n.jsx)(e.strong,{children:"Energy exported（输出电量）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Save（保存）"}),"。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"没有电表的话，也可以用其他能源监测器（例如读取你电表的设备）来填写这些内容。"}),`
`,(0,n.jsxs)(e.p,{children:["电池同样以相同方式添加到 ",(0,n.jsx)(e.strong,{children:"Home battery storage（家庭电池储能）"}),"下："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Home battery storage（家庭电池储能）"}),"下，选择 ",(0,n.jsx)(e.strong,{children:"Add battery system（添加电池系统）"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Energy charged into the battery（充入电池的电量）"}),"，选择电池的 ",(0,n.jsx)(e.strong,{children:"Energy imported（输入电量）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Energy discharged from the battery（电池放出的电量）"}),"，选择其 ",(0,n.jsx)(e.strong,{children:"Energy exported（输出电量）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Battery state of charge sensor（电池电量状态传感器）"}),"，选择其 ",(0,n.jsx)(e.strong,{children:"State of energy（能量状态）"}),"传感器。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Save（保存）"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"solaredge-modbus-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#solaredge-modbus-自动化示例",children:"#"}),"SolarEdge Modbus 自动化示例"]}),`
`,(0,n.jsx)(e.p,{children:"你的逆变器对你的太阳能发电的了解，远比任何月度报告要多。以下是一些帮助你入门的想法。"}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化逆变器报告故障时收到通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化逆变器报告故障时收到通知",children:"#"}),"自动化：逆变器报告故障时收到通知"]}),`
`,(0,n.jsx)(e.p,{children:"屋顶上的太阳能装置很容易被遗忘，而一台停止发电的逆变器会在每个晴天让你损失金钱。此自动化在逆变器报告故障的那一刻发送通知，让你当天就能知道，而不是等到下一张账单。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：Solaredge se10000h problem 传感器"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"到"}),"：On"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"故障通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Solar inverter fault"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.solaredge_se10000h_problem"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          The solar inverter reports a fault and has stopped producing."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化用自己的太阳能电力运行洗碗机",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化用自己的太阳能电力运行洗碗机",children:"#"}),"自动化：用自己的太阳能电力运行洗碗机"]}),`
`,(0,n.jsx)(e.p,{children:"不在乎何时运行的电器是用自己的发电而非出售它的最便宜方式。此自动化在你的太阳能板持续发电超过 2 kW 十分钟后启动洗碗机，这个时长足以确认这不是云层遮挡造成的短暂间隙。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：数值状态超过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：Solaredge se10000h power"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"高于"}),"：",(0,n.jsx)(e.code,{children:"2000"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"至少持续"}),"：",(0,n.jsx)(e.code,{children:"00:10:00"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：打开开关
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：洗碗机开关"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"用太阳能运行洗碗机的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Dishwasher on solar power"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.solaredge_se10000h_power"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 2000"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.dishwasher"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SolarEdge Modbus"})," 集成每 10 秒轮询一次逆变器及其连接的任何设备。逆变器的设置则改为每 5 分钟读取一次：它们只有在有东西写入时才会变化，而每次读取都会占用一个本就稀缺的连接槽位。"]}),`
`,(0,n.jsx)(e.p,{children:"每 15 分钟，Home Assistant 还会询问逆变器连接了哪些设备。如果检测到电表或电池被添加或移除，它会自动重新加载集成。"}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 为每个地址保留一个 Modbus 连接，并在使用它的集成之间共享。如果多台逆变器在同一地址上以不同的设备 ID 应答，例如因为它们通过一个 Modbus TCP 桥接器串联，它们会共享一个连接，而不是各自打开自己的连接。"}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中的 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/modbus/index.html",children:"Modbus"})," 设置与此是分开的。它会打开自己到逆变器的连接，这会占用逆变器接受的客户端数量。"]}),`
`,(0,n.jsx)(e.p,{children:"如果安装中的某一部分没有应答轮询，只有它的实体会变为不可用：一台无响应的电表或电池不会影响逆变器的传感器。Home Assistant 不会一直显示最后已知的读数并当作当前值。"}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"逆变器有哪些设置取决于具体安装。储能设置需要电池，输出设置需要逆变器已启用它们；缺失的部分不会被添加。"}),`
`,(0,n.jsx)(e.li,{children:"SolarEdge 没有公开控制寄存器的文档，而且并非每个固件都以相同方式暴露它们。某个设置的作用由逆变器决定，它会拒绝不接受的数据。"}),`
`,(0,n.jsx)(e.li,{children:"在 Home Assistant 运行期间接入或断开的电表或电池，最多需要 15 分钟才会出现或消失，因为询问逆变器连接情况就是这个频率。识别到变化会重新加载集成，因此其实体会短暂不可用。如果你等不及，自己重新加载会更快。"}),`
`,(0,n.jsxs)(e.li,{children:["Modbus 只提供逆变器自身测量的数据。每个优化器或每块太阳能板的数据只能通过 SolarEdge 的云服务获取，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/solaredge/index.html",children:"SolarEdge"})," 集成使用的就是它。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage state of charge（储能电量状态）"}),"传感器在启动时确定。如果当时电池读数恰好为 0%，则与没有电池的逆变器无法区分，因此不会添加该传感器。等电池充过电后重新加载集成即可添加它。"]}),`
`,(0,n.jsx)(e.li,{children:"逆变器同时接受的 Modbus TCP 连接数量有限。如果网络上的另一个系统已经在轮询逆变器，Home Assistant 可能无法连接。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"无法连接到逆变器"}),`
`,(0,n.jsxs)(e.h3,{id:"症状设置失败或实体停止更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置失败或实体停止更新",children:"#"}),"症状：设置失败，或实体停止更新"]}),`
`,(0,n.jsx)(e.p,{children:"设置集成超时，或者一个原本正常工作的条目变为不可用并一直如此。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"集成轮询的地址上没有任何东西应答。逆变器可能已断开网络，其上的 Modbus 可能已被关闭，或者另一个系统可能占用了它需要的连接。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"确保逆变器已通电并且在你的网络上可访问，例如在路由器中查找它。"}),`
`,(0,n.jsx)(e.li,{children:"检查逆变器上的 Modbus TCP 是否仍然启用。逆变器固件更新或安装人员的到访可能会再次将其关闭。"}),`
`,(0,n.jsxs)(e.li,{children:["检查端口。大多数 SolarEdge 逆变器使用 ",(0,n.jsx)(e.code,{children:"1502"}),"；此处报告的较旧的 SE4000-ER-01-NED 和 SE3000H-RW000NNN2 型号使用 ",(0,n.jsx)(e.code,{children:"502"}),"。Modbus 设备通常使用 ",(0,n.jsx)(e.code,{children:"502"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"检查是否有另一个系统已经在轮询逆变器，并在测试期间将其停止。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在 RS485 连接上，对照逆变器的设置检查波特率和设备 ID，并确认其 RS485 端口使用的是 SunSpec 协议，而不是在与 SolarEdge 记录仪通信。"}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置提示设备未响应为 SolarEdge 逆变器"}),`
`,(0,n.jsxs)(e.h3,{id:"症状表单报告该设备不是-solaredge-逆变器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状表单报告该设备不是-solaredge-逆变器",children:"#"}),"症状：表单报告该设备不是 SolarEdge 逆变器"]}),`
`,(0,n.jsx)(e.p,{children:"设置在该地址上连接到了某个设备，然后报告它不是 SolarEdge 逆变器。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"该地址和设备 ID 上有设备应答，但它没有将自己标识为 SolarEdge 逆变器。你网络上的另一个 Modbus 设备同样可能应答。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["检查设备 ID，SolarEdge 逆变器上为 ",(0,n.jsx)(e.code,{children:"1"}),"。同一地址上的另一个 Modbus 设备可能以不同的 ID 应答。"]}),`
`,(0,n.jsx)(e.li,{children:"检查主机是否属于逆变器，而不是属于另一个接管了其地址的设备。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"设置提示这是另一台逆变器"}),`
`,(0,n.jsxs)(e.h3,{id:"症状重新配置时报告这是另一台逆变器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状重新配置时报告这是另一台逆变器",children:"#"}),"症状：重新配置时报告这是另一台逆变器"]}),`
`,(0,n.jsx)(e.p,{children:"重新配置条目或重新设置条目时，报告应答的逆变器不是该条目所属的那台。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 通过序列号而不是地址来识别你的逆变器。此消息意味着该地址现在属于另一台逆变器，通常是因为地址在你的网络上被重新分配了。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"查找逆变器当前的地址，并顺便为它设置一个固定地址。"}),`
`,(0,n.jsxs)(e.li,{children:["在集成条目上选择 ",(0,n.jsx)(e.strong,{children:"Reconfigure（重新配置）"}),"并输入新地址。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"逆变器配有电池，但没有电池设备"}),`
`,(0,n.jsxs)(e.h3,{id:"症状连接了电池但没有出现电池设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状连接了电池但没有出现电池设备",children:"#"}),"症状：连接了电池，但没有出现电池设备"]}),`
`,(0,n.jsx)(e.p,{children:"逆变器连接了电池，但 Home Assistant 没有为它显示电池设备。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"并非每台逆变器都通过 Modbus 提供其电池寄存器。一些 Home Hub 逆变器无论连接了什么都将这些寄存器保留给自己，对此没有可配置的解决办法。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["检查逆变器是否有 ",(0,n.jsx)(e.strong,{children:"Storage state of charge（储能电量状态）"}),"传感器。这是",(0,n.jsx)(e.a,{href:"#storage-state-of-charge",children:"储能电量状态"}),"下描述的回退方案，而电量状态就是这类逆变器报告的全部电池信息。"]}),`
`,(0,n.jsx)(e.li,{children:"如果该传感器也缺失，检查集成启动时电池是否为 0%。等电池充过电后重新加载集成。"}),`
`,(0,n.jsx)(e.li,{children:"否则，询问你的安装人员逆变器是否可以运行支持 IEEE 1547-2018 的电网配置文件，这会使这些寄存器可用。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"查看逆变器报告的内容",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看逆变器报告的内容",children:"#"}),"查看逆变器报告的内容"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成的诊断信息包含逆变器报告的关于自身以及所连接硬件（包括电表和电池）的全部内容，无论是否有对应的实体。要下载诊断信息，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择该集成，然后使用 [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"Download diagnostics"}),"。序列号会被隐去。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`,(0,n.jsx)(e.p,{children:"Modbus TCP 设置在逆变器上保持启用状态。如果没有其他用途，您可以在逆变器自身的设置中将其关闭。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsolaredge_modbus.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"逆变器传感器",text:"逆变器传感器",depth:3},{id:"电表传感器",text:"电表传感器",depth:3},{id:"电池传感器",text:"电池传感器",depth:3},{id:"储能荷电状态",text:"储能荷电状态",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"选择select",text:"选择（Select）",depth:3},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"能源仪表盘",text:"能源仪表盘",depth:2},{id:"solaredge-modbus-自动化示例",text:"SolarEdge Modbus 自动化示例",depth:2},{id:"自动化逆变器报告故障时收到通知",text:"自动化：逆变器报告故障时收到通知",depth:3},{id:"自动化用自己的太阳能电力运行洗碗机",text:"自动化：用自己的太阳能电力运行洗碗机",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置失败或实体停止更新",text:"症状：设置失败，或实体停止更新",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状表单报告该设备不是-solaredge-逆变器",text:"症状：表单报告该设备不是 SolarEdge 逆变器",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状重新配置时报告这是另一台逆变器",text:"症状：重新配置时报告这是另一台逆变器",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状连接了电池但没有出现电池设备",text:"症状：连接了电池，但没有出现电池设备",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"查看逆变器报告的内容",text:"查看逆变器报告的内容",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SolarEdge Modbus",headingTitle:"SolarEdge Modbus",frontmatter:{title:"SolarEdge Modbus",ha_release:2026.1,ha_domain:"solaredge_modbus",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@frenck"],ha_platforms:["binary_sensor","diagnostics","number","select","sensor","switch"],description:"有关如何通过 Modbus TCP 将 SolarEdge 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何通过 Modbus TCP 将 SolarEdge 太阳能逆变器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);