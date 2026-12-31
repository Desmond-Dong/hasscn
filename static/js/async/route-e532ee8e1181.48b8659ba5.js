"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n2k"],{eGB(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"intesis-modbus",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#intesis-modbus",children:"#"}),"Intesis Modbus"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Intesis Modbus"})," 集成 可让你控制连接到 ",(0,r.jsx)(s.a,{href:"https://www.intesis.com",rel:"noopener noreferrer",target:"_blank",children:"Intesis"})," Modbus 网关的空调。该网关连接到空调自身的控制总线，并通过 Modbus RTU 提供该设备。Home Assistant 通过串行连接在本地与网关通信，无需云服务。"]}),`
`,(0,r.jsx)(s.p,{children:"使用场景：在 Home Assistant 中打开和关闭空调，并更改其模式、目标温度和风速，例如在夜间或没人在家时调低温度。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"以下设备已知受该集成支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Intesis INMBSMHI001R000，用于单个三菱重工室内机的 Modbus RTU 网关"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"不支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"以下设备不受该集成支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"用于其他空调品牌的 Intesis Modbus 网关（INMBSDAI001R000、INMBSPAN001R000、INMBSTOS001R000、INMBSLGE001R000、INMBSHIT001R000 和 INMBSSAM001R000）。该集成会在设置期间识别它们，并停止运行，同时显示一条指明该品牌的消息。"}),`
`,(0,r.jsx)(s.li,{children:"用于多个室内机的 Intesis Modbus 网关，例如 INMBSMHI048O000 和 INMBSMHI128O000"}),`
`,(0,r.jsxs)(s.li,{children:["使用 IntesisHome 云的 Intesis 网关。对于这些网关，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/intesishome/index.html",children:"IntesisHome"})," 集成。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"先决条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 串行代理在网络中访问该设备。更多详情，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/connectivity/serial/index.html#setting-up-a-serial-connection-in-home-assistant",children:"设置串行连接"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"网关的 EIA-485 端口已连接到 RS-485 适配器。"}),`
`,(0,r.jsxs)(s.li,{children:[`你了解网关上的 DIP 开关是如何设置的。网关只在上电时读取这些开关，因此更改后请将其断电再重新上电。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Modbus 从站地址"}),"（SW3）：1 到 63 之间的数字。出厂默认为 1。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"波特率"}),"（SW3 和 SW4）：出厂默认为 9600。网关始终使用 8 个数据位、无奇偶校验和 2 个停止位。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度格式"}),"（SW4）：摄氏度、十分之一摄氏度或华氏度。该集成会检测此设置。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"终端电阻"}),"（SW4）：当网关位于 RS-485 线路末端时，请将其开启。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Intesis Modbus device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=intesis_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=intesis_modbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Intesis Modbus"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Serial port"})}),"：网关所连接的 RS-485 适配器的串口。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Baud rate"})}),"：网关 DIP 开关上设置的速度。出厂默认为 ",(0,r.jsx)(s.code,{children:"9600"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Modbus unit ID"})}),"：网关 DIP 开关上设置的 Modbus 从站地址。出厂默认为 ",(0,r.jsx)(s.code,{children:"1"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Unit has a swing vane"})}),"：室内机是否有电动导风板。网关无法报告此信息，因此该选项会根据网关上次报告的导风板位置预填。对于没有导风板的设备，请将其关闭，温控实体将不提供摆风模式。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Intesis Modbus"})," 集成提供以下实体。"]}),`
`,(0,r.jsxs)(s.h3,{id:"气候",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"空调"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：控制连接到网关的室内机。你可以打开和关闭它，并设置模式、目标温度、风速和摆风模式。它还会显示设备测得的当前温度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"模式"}),"：制热/制冷、制热、除湿、仅送风和制冷。制热/制冷是设备的自动模式，会根据需要制热或制冷以达到目标温度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"风速"}),"：自动、低、中和高。具有四档风速的设备还提供强劲。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"摆风模式"}),"：摆风和位置 1 到 4。仅当你在设置期间选择了 ",(0,r.jsx)(s.strong,{children:"设备有摆风导风板"})," 时可用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：目标温度限制在设备报告的温度范围内，通常为 16 °C 到 30 °C。无论网关使用何种温度格式，Home Assistant 始终以摄氏度与网关配合工作，并以你 Home Assistant 设置中的单位显示温度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"intesis-modbus-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#intesis-modbus-自动化示例",children:"#"}),"Intesis Modbus 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:`由于空调是一个普通的温控实体，你可以在任何适用于恒温器的自动化中使用它。
这里有一个入门想法。`}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化夜间调低温度",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间调低温度",children:"#"}),"自动化：夜间调低温度"]}),`
`,(0,r.jsx)(s.p,{children:"夜间减少房间供暖可以节省能源。此自动化每天傍晚调低空调的目标温度。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),"：时间：22:00"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：设置恒温器目标温度
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：客厅空调（",(0,r.jsx)(s.code,{children:"climate.living_room_air_conditioner"}),"）"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标温度"}),"：18"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"夜间降低温度的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Lower the living room temperature at night"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "22:00:00"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: climate.set_temperature"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: climate.living_room_air_conditioner"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 18"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Intesis Modbus"})," 集成每 15 秒 轮询 一次网关。在 Home Assistant 中更改设置后，该集成会立即再次读取网关。"]}),`
`,(0,r.jsx)(s.p,{children:"使用空调遥控器所做的更改会在下一次轮询后显示在 Home Assistant 中。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"网关不会报告设备当前是在制热还是制冷。温控实体显示所选模式，但不显示当前活动。"}),`
`,(0,r.jsx)(s.li,{children:"该集成不会发现网关。你需要手动添加每个网关。"}),`
`,(0,r.jsx)(s.li,{children:"该集成不支持通过 Modbus TCP 访问的网关。"}),`
`,(0,r.jsx)(s.li,{children:"该集成绝不会更改网关的 Modbus 从站地址或波特率。请使用 DIP 开关更改它们。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"无法设置网关"}),`
`,(0,r.jsxs)(s.h3,{id:"症状failed-to-connect",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状failed-to-connect",children:"#"}),"症状：“Failed to connect”"]}),`
`,(0,r.jsx)(s.p,{children:"尝试设置该集成时，表单会显示消息 “Failed to connect”。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 未在所选串口上收到网关的应答。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确保网关已通电。"}),`
`,(0,r.jsx)(s.li,{children:"检查 RS-485 接线。如果 A 线和 B 线接反，网关将不会应答。"}),`
`,(0,r.jsxs)(s.li,{children:["确保 ",(0,r.jsx)(s.strong,{children:"波特率"})," 和 ",(0,r.jsx)(s.strong,{children:"Modbus 单元 ID"})," 与网关的 DIP 开关一致。"]}),`
`,(0,r.jsx)(s.li,{children:"如果网关位于 RS-485 线路末端，请确保终端电阻已开启。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"症状the-serial-port-is-already-in-use-with-other-settings",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-serial-port-is-already-in-use-with-other-settings",children:"#"}),"症状：“The serial port is already in use with other settings”"]}),`
`,(0,r.jsx)(s.p,{children:"尝试设置该集成时，表单会显示此消息。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"另一个集成已使用同一串口，但连接设置不兼容。同一条 RS-485 线路上的所有设备都必须使用兼容的 Modbus 帧格式和串行设置。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["将 ",(0,r.jsx)(s.strong,{children:"波特率"})," 与线路上其他设备匹配，并相应设置网关的 DIP 开关。将另一个集成配置为使用 Modbus RTU，采用 8 个数据位、无奇偶校验和 2 个停止位。如果这些设备无法共享这些设置，请为网关使用单独的 RS-485 适配器。"]}),`
`,(0,r.jsxs)(s.h3,{id:"症状the-gateway-is-still-starting-up",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-gateway-is-still-starting-up",children:"#"}),"症状：“The gateway is still starting up”"]}),`
`,(0,r.jsx)(s.p,{children:"尝试设置该集成时，表单会显示网关仍在启动的消息。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"网关在上电后大约需要两分钟才能报告任何值。在此之前，该集成无法检测网关使用的温度格式。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"等待几分钟，然后再次提交表单。"}),`
`,(0,r.jsxs)(s.h3,{id:"症状this-is-a--gateway",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状this-is-a--gateway",children:"#"}),"症状：“This is a ... gateway”"]}),`
`,(0,r.jsx)(s.p,{children:"设置会停止，并显示一条指明另一空调品牌的消息。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"网关自报为某个该集成尚不支持的品牌的型号。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.p,{children:["没有变通方法。请参阅",(0,r.jsx)(s.a,{href:"#supported-devices",children:"支持的设备"}),"列表。"]}),`
`,(0,r.jsxs)(s.h3,{id:"症状the-device-at-this-unit-id-did-not-identify-itself-as-a-supported-intesis-gateway",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-device-at-this-unit-id-did-not-identify-itself-as-a-supported-intesis-gateway",children:"#"}),"症状：“The device at this unit ID did not identify itself as a supported Intesis gateway”"]}),`
`,(0,r.jsx)(s.p,{children:"尝试设置该集成时，表单会显示此消息。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["此单元 ID 上有一个设备应答，但它不是受支持的网关。这会在用于多个室内机的网关中发生，或者当 ",(0,r.jsx)(s.strong,{children:"Modbus 单元 ID"})," 属于同一线路上的另一个设备时发生。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["确保 ",(0,r.jsx)(s.strong,{children:"Modbus 单元 ID"})," 是网关的地址，然后再次提交表单。"]}),`
`,(0,r.jsxs)(s.li,{children:["检查你的网关是否在",(0,r.jsx)(s.a,{href:"#supported-devices",children:"支持的设备"}),"列表中。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"空调显示为不可用"}),`
`,(0,r.jsxs)(s.h3,{id:"症状网关上电后空调显示为不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状网关上电后空调显示为不可用",children:"#"}),"症状：网关上电后空调显示为不可用"]}),`
`,(0,r.jsx)(s.p,{children:"在停电后或网关重新上电后，空调的实体会不可用。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["网关大约需要两分钟启动。在此期间，它尚不会报告空调。",(0,r.jsx)(s.strong,{children:"错误"})," 传感器会保持可用并显示 ",(0,r.jsx)(s.em,{children:"正在初始化"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"等待几分钟。实体将自行变为可用。"}),`
`,(0,r.jsxs)(s.h3,{id:"症状温控实体不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状温控实体不可用",children:"#"}),"症状：温控实体不可用"]}),`
`,(0,r.jsx)(s.p,{children:"温控实体不可用，可能是始终不可用，也可能是偶尔不可用。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"网关停止应答，或者有应答但无法连接到空调。Home Assistant 会继续尝试，一旦网关再次报告空调，该实体就会再次变为可用。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-6",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确保网关已通电。"}),`
`,(0,r.jsx)(s.li,{children:"检查 RS-485 接线和终端电阻。"}),`
`,(0,r.jsx)(s.li,{children:"确保 RS-485 适配器仍连接到运行 Home Assistant 的系统。"}),`
`,(0,r.jsx)(s.li,{children:"检查网关与室内机之间的接线，并确保室内机已通电。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fintesis_modbus.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"气候",text:"气候",depth:3},{id:"intesis-modbus-自动化示例",text:"Intesis Modbus 自动化示例",depth:2},{id:"自动化夜间调低温度",text:"自动化：夜间调低温度",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状failed-to-connect",text:"症状：“Failed to connect”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状the-serial-port-is-already-in-use-with-other-settings",text:"症状：“The serial port is already in use with other settings”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状the-gateway-is-still-starting-up",text:"症状：“The gateway is still starting up”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状this-is-a--gateway",text:"症状：“This is a ... gateway”",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状the-device-at-this-unit-id-did-not-identify-itself-as-a-supported-intesis-gateway",text:"症状：“The device at this unit ID did not identify itself as a supported Intesis gateway”",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"症状网关上电后空调显示为不可用",text:"症状：网关上电后空调显示为不可用",depth:3},{id:"描述-5",text:"描述",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"症状温控实体不可用",text:"症状：温控实体不可用",depth:3},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Intesis Modbus",headingTitle:"Intesis Modbus",frontmatter:{title:"Intesis Modbus",ha_release:2026.12,ha_domain:"intesis_modbus",ha_categories:["climate.heat_pumps_air_conditioning"],ha_iot_class:"Local Polling",ha_codeowners:["@TimoPtr"],ha_config_flow:!0,ha_integration_type:"device",ha_platforms:["climate","diagnostics","sensor"],ha_quality_scale:"bronze",related:[{url:"https://www.intesis.com"},{title:"Intesis"},{docs:"/integrations/serial/#setting-up-a-serial-connection-in-home-assistant"},{title:"在 Home Assistant 中设置串行连接"},{docs:"/integrations/climate/"},{title:"气候"}],ha_category:["Heat pumps & air conditioning"],description:"有关如何将连接到 Intesis Modbus 网关的空调集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将连接到 Intesis Modbus 网关的空调集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);