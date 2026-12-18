"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["6l"],{f3Z(e,i,s){s.N(i);var r=s.r("X1"),n=s.r("l"),l=s.r("A");function h(e){let i={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(i.h1,{id:"zigbee-home-automation",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-home-automation",children:"#"}),"Zigbee Home Automation"]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.strong,{children:"Zigbee Home Automation"}),"（ZHA）集成允许你使用众多兼容的硬件适配器（称为 ",(0,r.jsx)(i.em,{children:"Zigbee 协调器"}),"）之一，将许多现成的",(0,r.jsx)(i.a,{href:"https://csa-iot.org/csa-iot_products/",rel:"noopener noreferrer",target:"_blank",children:"基于 Zigbee 的设备"}),"直接无线连接到 Home Assistant。"]}),`
`,(0,r.jsxs)(i.p,{children:["本页面介绍 ",(0,r.jsx)(i.strong,{children:"Zigbee Home Automation"})," 集成。要了解更多关于 Zigbee 的信息，请参阅 ",(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html",children:"Zigbee"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"此 集成 目前支持 Home Assistant 中的以下设备类型："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/alarm_control_panel/index.html",children:"警报控制面板"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/binary_sensor/index.html",children:"二进制传感器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/button/index.html",children:"按钮"})}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"/home-assistant/integrations/climate/index.html",children:"气候"}),"（测试版）"]}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/cover/index.html",children:"卷帘"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/device_tracker/index.html",children:"设备追踪器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/event/index.html",children:"事件"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/fan/index.html",children:"风扇"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/light/index.html",children:"灯"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/lock/index.html",children:"锁"})}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"/home-assistant/integrations/number/index.html",children:"数字"}),"（模拟输入/输出）"]}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/select/index.html",children:"选择"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/sensor/index.html",children:"传感器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/siren/index.html",children:"警报器"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/switch/index.html",children:"开关"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/update/index.html",children:"更新"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/integrations/valve/index.html",children:"阀门"})}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"简介",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#简介",children:"#"}),"简介"]}),`
`,(0,r.jsx)(i.p,{children:"ZHA 集成是一个独立于硬件的 Zigbee 网关实现，可以替代大多数专有的 Zigbee 网关（或桥接器、集线器、控制器）。ZHA 会创建一个单一的 Zigbee 网络，你可以将大多数基于 Zigbee 的设备添加到其中。"}),`
`,(0,r.jsxs)(i.p,{children:["如果你还没有协调器，推荐使用 ",(0,r.jsx)(i.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZBT-2"}),"。有关所有选项，请参阅 ",(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#zigbee-adapters",children:"Zigbee 适配器"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"配置要求",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置要求",children:"#"}),"配置要求"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(i.p,{children:`
在继续配置之前，请确保已连接兼容的无线电模块并重启 Home Assistant。`})}),`
`,(0,r.jsx)(i.p,{children:"ZHA 在配置了 Zigbee 协调器后会自动创建一个 Zigbee 网络；之后你就可以添加兼容的设备了。"}),`
`,(0,r.jsxs)(i.p,{children:["强烈建议先阅读",(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰规避与网络范围/覆盖优化"}),"的指南。"]}),`
`,(0,r.jsxs)(i.h2,{id:"配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(i.p,{children:"要将 Zigbee Home Automation hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zha",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["转到 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:[`在右下角，选择
`,(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zha",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["搜索 ",(0,r.jsx)(i.strong,{children:"Zigbee Home Automation"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["在弹出的对话框中，从系统检测到的选项中选择",(0,r.jsx)(i.strong,{children:"串行设备路径"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"选择你的无线电设备所连接的那一项。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["选择",(0,r.jsx)(i.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"提交后，集成 将尝试自动检测无线电类型。"}),`
`,(0,r.jsxs)(i.li,{children:[`如果检测失败，你需要手动设置无线电类型：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["选择你的",(0,r.jsx)(i.strong,{children:"无线电类型"}),`：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"ezsp"}),"：Silicon Labs EmberZNet 协议（例如 Home Assistant ZBT-1 或 ZBT-2、Elelabs、HUSBZB-1、Telegesis）"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"deCONZ"}),"：dresden elektronik deCONZ 协议（例如 ConBee I/II、RaspBee I/II）"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"znp"}),"：Texas Instruments（例如 CC253x、CC26x2、CC13x2）"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"zigate"}),"：ZiGate 串行协议（例如 ZiGate USB-TTL、PiZiGate、ZiGate WiFi）"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"xbee"}),"：Digi XBee ZB Coordinator 固件协议（例如 Digi XBee Series 2、2C、3）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["选择",(0,r.jsx)(i.strong,{children:"提交"}),"以继续下一步。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["输入",(0,r.jsx)(i.strong,{children:"串行设备路径"}),`：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["大多数设备至少需要串行设备路径，例如 ",(0,r.jsx)(i.code,{children:"/dev/ttyUSB0"}),"，但建议使用 ",(0,r.jsx)(i.code,{children:"/dev/serial/by-id"})," 文件夹中的设备路径（例如 ",(0,r.jsx)(i.code,{children:"/dev/serial/by-id/usb-Silicon_Labs_HubZ_Smart_Home_Controller_C0F003D3-if01-port0"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:["要查找设备路径，请前往",(0,r.jsx)(i.strong,{children:"设置"})," > ",(0,r.jsx)(i.strong,{children:"连接"})," > ",(0,r.jsx)(i.strong,{children:"串行"}),"。在无线电设备的端口旁边，选择",(0,r.jsx)(i.strong,{children:"端口信息"})," [mdi:information-outline]，然后复制",(0,r.jsx)(i.strong,{children:"设备"}),"字段。更多详情，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/serial/index.html#viewing-your-serial-ports",children:"查看你的串行端口"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["设置",(0,r.jsx)(i.strong,{children:"端口速度"}),"（并非所有无线电设备都适用）。"]}),`
`,(0,r.jsxs)(i.li,{children:["设置",(0,r.jsx)(i.strong,{children:"数据流控制"}),"（并非所有无线电设备都适用）。"]}),`
`,(0,r.jsxs)(i.li,{children:["按",(0,r.jsx)(i.strong,{children:"提交"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"如果失败，弹出窗口中会显示错误。"}),`
`,(0,r.jsx)(i.li,{children:"如果 Home Assistant 无法访问 USB 设备，或者你的设备未更新到最新版本，则很可能出现错误。"}),`
`,(0,r.jsxs)(i.li,{children:["更多信息，请参阅下方的",(0,r.jsx)(i.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"zigate-或-sonoff-zbbridge-设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigate-或-sonoff-zbbridge-设备",children:"#"}),"ZiGate 或 Sonoff ZBBridge 设备"]}),`
`,(0,r.jsxs)(i.p,{children:["如果你使用 ZiGate 或 Sonoff ZBBridge 设备，则需要对 ",(0,r.jsx)(i.code,{children:"usb_path"})," 进行额外配置。"]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"额外的 ZBBridge 配置"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["ZiGate USB TTL 或 DIN：",(0,r.jsx)(i.code,{children:"/dev/ttyUSB0"})," 或 ",(0,r.jsx)(i.code,{children:"auto"})," 以自动发现 zigate"]}),`
`,(0,r.jsxs)(i.li,{children:["PiZigate：",(0,r.jsx)(i.code,{children:"pizigate:/dev/ttyS0"})]}),`
`,(0,r.jsxs)(i.li,{children:["Wi-Fi ZiGate：",(0,r.jsx)(i.code,{children:"socket://[IP]:[PORT]"}),"（例如 ",(0,r.jsx)(i.code,{children:"socket://192.168.1.10:9999"}),"）"]}),`
`,(0,r.jsxs)(i.li,{children:["Sonoff ZBBridge：",(0,r.jsx)(i.code,{children:"socket://[IP]:[PORT]"}),"（例如 ",(0,r.jsx)(i.code,{children:"socket://192.168.1.11:8888"}),"）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"全局选项",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全局选项",children:"#"}),"全局选项"]}),`
`,(0,r.jsxs)(i.p,{children:["ZHA 配置完成后，可以使用一些全局选项。要访问这些设置，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})})," 并选择",(0,r.jsx)(i.strong,{children:"选项"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"这些选项如下："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Identify on join"})}),"：当新设备加入网络时，它会执行识别过程（例如闪烁），以便你找到它。如果你正在批量添加大量设备且不需要视觉反馈，或者某个设备的识别行为具有干扰性（例如会鸣响的警报器），请关闭此选项。默认值：",(0,r.jsx)(i.code,{children:"on"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Light transition time"})}),"：更改灯状态时使用的默认过渡时间（以秒为单位）。设置为 ",(0,r.jsx)(i.code,{children:"0"})," 可禁用过渡效果。如果你希望所有灯默认都有渐亮和渐暗效果，而无需在每个自动化中设置过渡，请增大此值（例如 ",(0,r.jsx)(i.code,{children:"1"})," 或 ",(0,r.jsx)(i.code,{children:"2"}),"）。默认值：",(0,r.jsx)(i.code,{children:"0"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Smooth transition power-on"})}),"：对于较旧的非 Zigbee 3.0 灯，此选项允许从关闭状态平滑过渡到新的颜色或亮度级别，而不会先显示旧颜色。如果你的灯泡较旧（例如较旧的 IKEA 或 Philips 灯泡），在带过渡效果开启时会短暂闪烁之前的颜色，请启用此选项。仅在绝对必要时才启用此选项。如果多个灯同时开启，可能会导致临时网络拥塞。默认值：",(0,r.jsx)(i.code,{children:"off"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Prevent slider jumping during transitions"})}),"：防止亮度滑块在灯过渡期间跳到中间值。这可以避免在带过渡效果开启灯时 UI 中出现令人困惑的视觉闪烁。如果你正在调试灯的行为并希望在过渡期间看到实际的中间亮度值，请禁用此选项。默认值：",(0,r.jsx)(i.code,{children:"on"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Assume state of group"})}),"：当你开启 ZHA 组灯时，所有组成员会乐观地更新为 ",(0,r.jsx)(i.code,{children:"on"})," 状态，而不是等待轮询。如果组中有不可靠、有时不响应的灯泡，请禁用此选项，这样 UI 将反映实际状态而非假定状态。默认值：",(0,r.jsx)(i.code,{children:"on"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Consider mains-powered devices unavailable after"})}),"：市电供电设备在无活动多长时间（以秒为单位）后被视为不可用。设置为 ",(0,r.jsx)(i.code,{children:"0"})," 可禁用。如果你希望在插头或灯泡断电时更快地检测到，请降低此值（例如 ",(0,r.jsx)(i.code,{children:"3600"}),"（1 小时））。默认值：",(0,r.jsx)(i.code,{children:"7200"}),"（2 小时）。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Consider battery-powered devices unavailable after"})}),"：电池供电设备在无活动多长时间（以秒为单位）后被视为不可用。设置为 ",(0,r.jsx)(i.code,{children:"0"})," 可禁用。对于仅在触发时才报告的休眠传感器（例如门磁或温度传感器），请增大此值，以防止它们反复变为不可用。如果你希望在电池耗尽时更快收到通知，请降低此值。默认值：",(0,r.jsx)(i.code,{children:"21600"}),"（6 小时）。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:(0,r.jsx)(i.code,{children:"Refresh mains-powered devices state on startup"})}),"：在 ZHA 启动时轮询市电供电设备以刷新其状态。如果你的网络较大且启动轮询导致拥塞，或者你的设备在重启后重新连接较慢，请禁用此选项。默认值：",(0,r.jsx)(i.code,{children:"on"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"关于网络信息",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于网络信息",children:"#"}),"关于网络信息"]}),`
`,(0,r.jsxs)(i.p,{children:["网络信息页面提供有关你的 Zigbee 网络和协调器的详细信息。要打开它，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})})," 并选择",(0,r.jsx)(i.strong,{children:"网络信息"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"显示的信息如下："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"信道"}),"：网络当前使用的 Zigbee 信道。有效信道为 11 到 26（均在 2.4 GHz 频段内）。这是你唯一可以更改的字段。要编辑它，请选择铅笔 [mdi:edit] 图标。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"PAN ID"}),"：你的 Zigbee 网络的 16 位个人区域网标识符。此值在附近的 Zigbee 网络中唯一标识该网络。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"扩展 PAN ID"}),"：PAN ID 的 64 位扩展版本。此值用于在更远距离和更多设备的情况下唯一标识网络。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"协调器 IEEE"}),"：Zigbee 协调器的 IEEE 802.15.4 硬件地址（MAC 地址）。此地址是固定的，且对该协调器硬件是唯一的。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"无线电类型"}),"：协调器使用的 Zigbee 无线电协议栈。常见值有 ",(0,r.jsx)(i.code,{children:"ezsp"}),"（Silicon Labs）、",(0,r.jsx)(i.code,{children:"znp"}),"（Texas Instruments）、",(0,r.jsx)(i.code,{children:"deconz"}),"（ConBee/RaspBee）、",(0,r.jsx)(i.code,{children:"zigate"})," 和 ",(0,r.jsx)(i.code,{children:"xbee"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"串行端口"}),"：协调器所连接的串行设备的路径，例如 ",(0,r.jsx)(i.code,{children:"/dev/ttyUSB0"}),"，或网络连接适配器的 ",(0,r.jsx)(i.code,{children:"socket://"})," URL。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"波特率"}),"：串行连接的通信速度，以每秒位数为单位（例如 ",(0,r.jsx)(i.code,{children:"115200"}),"）。此字段仅对直接串行连接显示，对于基于网络/套接字（以太网）的适配器则隐藏。"]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"检查-zigbee-网络的健康状况",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查-zigbee-网络的健康状况",children:"#"}),"检查 Zigbee 网络的健康状况"]}),`
`,(0,r.jsxs)(i.p,{children:["网络健康状况页面显示你的 Zigbee 设备的连接情况以及哪些设备需要你的关注。协调器本身不包含在内。要检查 ZHA 集成本身（例如是否已设置、日志中是否有错误），请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#checking-the-health-of-an-integration",children:"检查集成的健康状况"}),"。"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["如果有设备需要你的关注，",(0,r.jsx)(i.strong,{children:"网络健康状况"}),"条目会显示数量，例如 ",(0,r.jsx)(i.strong,{children:"2 台设备需要关注"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["选择",(0,r.jsx)(i.strong,{children:"网络健康状况"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"该页面每分钟更新一次。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["在",(0,r.jsx)(i.strong,{children:"你的 Zigbee 网络"}),"下，查看有多少设备信号",(0,r.jsx)(i.strong,{children:"强"}),"、",(0,r.jsx)(i.strong,{children:"一般"}),"或",(0,r.jsx)(i.strong,{children:"弱"}),"，以及有多少设备",(0,r.jsx)(i.strong,{children:"离线"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"信号基于设备的链路质量（LQI）：低于 30 为弱，30 到 59 为一般，60 或以上为强。对于终端设备（例如大多数使用电池供电的设备），这是指它所连接的路由器的链路。"}),`
`,(0,r.jsxs)(i.li,{children:["信号强度经常变化，因此单个弱值并不是问题。有关 LQI 的含义，请参阅",(0,r.jsx)(i.a,{href:"#how-to-interpret-rssi-and-lqi-values",children:"如何解读 RSSI 和 LQI 值"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["如果有设备需要你的关注，它们会列在一张卡片中并显示设备数量，例如 ",(0,r.jsx)(i.strong,{children:"2 台设备需要关注"}),`。选择一台设备可打开其页面。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"离线"}),"：Home Assistant 已有一段时间没有收到该设备的消息。列表会显示它最后一次出现的时间。请检查设备是否有电，或更换其电池。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"设置未完成"}),"：设备已加入网络，但它没有任何实体。请移除该设备，然后重新",(0,r.jsx)(i.a,{href:"#adding-devices",children:"添加"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"你已禁用的设备不会列出。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["在",(0,r.jsx)(i.strong,{children:"值得关注"}),"下，选择",(0,r.jsx)(i.strong,{children:"信号弱"}),"或",(0,r.jsx)(i.strong,{children:"电量低"}),`以查看设备。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"信号弱"}),"：信号较弱的设备。列表会显示每台设备的 LQI，对于终端设备还会显示它所连接的路由器。这通常无害。如果设备有问题，可在该设备与其路由器之间添加一个市电供电的 Zigbee 设备。要查看连接情况，请选择",(0,r.jsx)(i.strong,{children:"显示地图"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"电量低"}),"：电池电量低于或等于 20% 的设备。请在设备离线之前更换电池。"]}),`
`,(0,r.jsx)(i.li,{children:"离线设备仅列在需要关注的设备卡片中。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"定义要使用的-zigbee-信道",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义要使用的-zigbee-信道",children:"#"}),"定义要使用的 Zigbee 信道"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(i.p,{children:`
最佳做法是_不要更改 ZHA 默认的 Zigbee 信道_。`})}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(i.p,{children:[`
`,(0,r.jsx)(i.strong,{children:"在现有网络上更改 Zigbee 信道之前"}),"，请先阅读本页的以下章节："]}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#best-practices-to-avoid-pairingconnection-difficulties",children:"避免配对/连接困难的最佳实践"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰规避与网络范围/覆盖优化"})}),`
`]}),(0,r.jsx)(i.p,{children:"这两个章节都提供了改善 Zigbee 网络性能的有用建议。"})]}),`
`,(0,r.jsxs)(i.h4,{id:"更改-zigbee-信道",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改-zigbee-信道",children:"#"}),"更改 Zigbee 信道"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["选择",(0,r.jsx)(i.strong,{children:"网络信息"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"要编辑 Zigbee 信道，请选择铅笔 [mdi:edit]。"}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"从下拉菜单中选择所需的 Zigbee 信道。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"智能"}),"：扫描所有信道，然后选择最佳信道，优先选择 ",(0,r.jsx)(i.code,{children:"15"}),"、",(0,r.jsx)(i.code,{children:"20"}),"、",(0,r.jsx)(i.code,{children:"25"}),` 而非其他所有信道。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"这是一次性操作。它不会持续监测信道并在检测到干扰时更改信道。"}),`
`,(0,r.jsx)(i.li,{children:"这很可能是最佳选项。除非你有特定理由，否则不要更改它。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.img,{src:"/home-assistant/images/integrations/zha/zha-change-channel.png",alt:"更改 Zigbee 信道"})}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["要确认，请选择",(0,r.jsx)(i.strong,{children:"更改信道"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"所有设备重新连接到新信道可能需要长达一小时的时间。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["要查看状态，请查看 ",(0,r.jsx)(i.a,{href:"#visualization-of-the-zigbee-network-topology-and-device-links",children:"Zigbee 网络拓扑的可视化"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"要加快此过程，请将你的 Zigbee 终端设备断电重启。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"zigbee-信道故障排除",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-信道故障排除",children:"#"}),"Zigbee 信道故障排除"]}),`
`,(0,r.jsx)(i.p,{children:"上述相关的故障排除部分会告诉你，如果 Wi-Fi 和 Zigbee 之间存在频率重叠问题，通常更好的做法是先只尝试在 Wi-Fi 路由器或所有 Wi-Fi 接入点上更改并设置固定的 Wi-Fi 信道（而不是直接更换到另一个 Zigbee 信道）。"}),`
`,(0,r.jsxs)(i.p,{children:["MetaGeek Support 有一篇关于信道选择的优秀参考文章：",(0,r.jsx)(i.a,{href:"https://support.metageek.com/hc/en-us/articles/203845040-ZigBee-and-WiFi-Coexistence",rel:"noopener noreferrer",target:"_blank",children:"Zigbee 和 WiFi 共存"}),"。"]}),`
`,(0,r.jsxs)(i.h3,{id:"修改设备类型",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修改设备类型",children:"#"}),"修改设备类型"]}),`
`,(0,r.jsx)(i.p,{children:"由于并非所有设备制造商都遵循 Zigbee 标准，有时设备可能会被错误分类。例如，一个开关可能被分类为灯。"}),`
`,(0,r.jsxs)(i.p,{children:["要更正设备类型（也称为 domain），请将以下内容添加到您的 ",(0,r.jsx)(i.code,{children:"configuration.yaml"})," 中并重启 Home Assistant："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(i.code,{children:[(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"zha"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_config"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    84:71:27:ff:fe:93:17:24-1"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"    # format: {ieee}-{endpoint_id}"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "switch"'}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"              # corrected device type"})]})]})})}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.code,{children:"{ieee}"})," 是设备的硬件地址，可以在 Home Assistant 界面中查看 ",(0,r.jsx)(i.em,{children:"设备信息"})," 时读取。",(0,r.jsx)(i.code,{children:"{endpoint_id}"})," 可以在设备信息中通过查看 ",(0,r.jsx)(i.em,{children:"Zigbee 设备签名"})," 找到。",(0,r.jsxs)(i.em,{children:["请务必在将 ",(0,r.jsx)(i.code,{children:"{ieee}"})," 添加到 configuration.yaml 文件时将其完全转换为_小写_，因为设备硬件地址区分大小写。"]})]}),`
`,(0,r.jsxs)(i.h3,{id:"zigbee-设备固件的-ota-更新",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-设备固件的-ota-更新",children:"#"}),"Zigbee 设备固件的 OTA 更新"]}),`
`,(0,r.jsxs)(i.p,{children:["ZHA 集成可以对 Zigbee 设备执行 OTA（空中下载）固件更新。此功能默认启用。由于它使用 Home Assistant 中标准的 ",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/update/index.html",children:"Update"})," 实体，当特定设备有可用的 OTA 固件更新时，用户会收到界面通知，并可选择启动更新或忽略该设备的特定更新。"]}),`
`,(0,r.jsx)(i.p,{children:"要查看设备的 OTA 更新，该设备必须支持 OTA 更新，且制造商必须公开提供该设备的固件镜像。ZHA 目前仅包含少数公开提供这些更新的制造商的 OTA 提供源。"}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.strong,{children:"已包含的制造商："})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"IKEA"}),`
`,(0,r.jsx)(i.li,{children:"Inovelli"}),`
`,(0,r.jsx)(i.li,{children:"Ledvance/OSRAM"}),`
`,(0,r.jsx)(i.li,{children:"Sonoff/iTead"}),`
`,(0,r.jsx)(i.li,{children:"Third Reality"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsx)(i.p,{children:`
在更新设备之前，您应该搜索是否存在任何缺点，或者是否确实需要安装可用的更新。某些固件更新可能会破坏您可能使用的功能（例如，IKEA 设备的群组绑定）。某些更新可能还需要对 ZHA 进行更改。在极少数情况下，安装固件更新甚至可能使设备变砖。`})}),`
`,(0,r.jsxs)(i.h4,{id:"高级-ota-配置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级-ota-配置",children:"#"}),"高级 OTA 配置"]}),`
`,(0,r.jsx)(i.p,{children:"少数制造商的 OTA 默认启用，目前包括 Ledvance、Sonoff、Inovelli 和 ThirdReality。其他制造商也受支持但默认禁用，因为它们的更新可能会更改或移除设备功能，可能需要您重新配置设备，或者由社区贡献且可能仅经过少量测试。"}),`
`,(0,r.jsxs)(i.p,{children:["有关其他 OTA 提供源的更多信息，请参阅 ",(0,r.jsx)(i.a,{href:"https://github.com/zigpy/zigpy/wiki/OTA-Configuration",rel:"noopener noreferrer",target:"_blank",children:"zigpy 的 OTA 配置文档"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"添加设备",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加设备",children:"#"}),"添加设备"]}),`
`,(0,r.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,r.jsx)(i.p,{children:`
添加设备时，请查看本页面的以下部分：`}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#best-practices-to-avoid-pairingconnection-difficulties",children:"避免配对/连接困难的最佳实践"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰避免和网络范围/覆盖优化"})}),`
`]}),(0,r.jsx)(i.p,{children:"这两个部分都提供了改善 Zigbee 网络性能的有用建议。"})]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.strong,{children:"要添加新的 Zigbee 设备："})}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["要打开您的 Zigbee 网络以允许新设备加入，请在屏幕右下角选择 ",(0,r.jsx)(i.strong,{children:"添加设备"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["根据制造商提供的设备说明，将您的 Zigbee 设备恢复出厂设置（例如，将灯开关切换多达 10 次；开关通常有重置按钮或重置孔）。设备可能需要几秒钟才会出现。您可以选择 ",(0,r.jsx)(i.strong,{children:"显示日志"})," 以查看更详细的输出。"]}),`
`,(0,r.jsxs)(i.li,{children:["设备加入后，它将出现在该页面上，并自动添加到您的设备中。您可以选择更改其名称并将其添加到区域（稍后可以更改）。如果网络已关闭，请选择 ",(0,r.jsx)(i.strong,{children:"重试"})," 以添加另一台设备，或返回已添加设备的列表。"]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"devices-with-several-outputs",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#devices-with-several-outputs",children:"#"}),"Devices with several outputs"]}),`
`,(0,r.jsxs)(i.p,{children:[`Some Zigbee devices have several identical outputs, such as multi-gang switches and relays, power strips, dual dimmers, dual cover modules, dual plugs, and dual valves.
For models that ZHA supports splitting, Home Assistant shows each output as a separate `,(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"child device"}),`.
The entities for each output belong to its child device, so you can give each output its own name and area.
Device triggers, such as button presses, and entities that apply to the whole device, such as firmware updates or total power use, stay on the main device.`]}),`
`,(0,r.jsx)(i.p,{children:`By default, the full entity name starts with the parent device's name.
If you assign the child device directly to an area, Home Assistant leaves out the parent device's name.`}),`
`,(0,r.jsxs)(i.h3,{id:"adding-green-power-devices",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adding-green-power-devices",children:"#"}),"Adding Green Power devices"]}),`
`,(0,r.jsx)(i.p,{children:'Zigbee Green Power 设备（例如 Philips Hue Tap 和一些 "Friends of Hue" 开关）没有电池。它们发送短消息，由附近的 Zigbee 路由设备转发给 Zigbee 协调器。'}),`
`,(0,r.jsx)(i.p,{children:"对 Green Power 设备的支持是在 Home Assistant 2026.11.0 中添加的。某些 Zigbee 协调器也可以直接接收来自 Green Power 设备的消息，通常对设备数量没有限制。使用这些协调器时，在协调器范围内的 Green Power 设备无需路由设备即可工作。以下无线电类型可直接接收 Green Power 消息："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["Ziggurat (",(0,r.jsx)(i.code,{children:"ziggurat"}),")"]}),`
`,(0,r.jsxs)(i.li,{children:["Silicon Labs (",(0,r.jsx)(i.code,{children:"ezsp"}),")"]}),`
`,(0,r.jsxs)(i.li,{children:["deCONZ (",(0,r.jsx)(i.code,{children:"deconz"}),")"]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["使用其他无线电类型（如 Texas Instruments (",(0,r.jsx)(i.code,{children:"znp"}),")、ZiGate (",(0,r.jsx)(i.code,{children:"zigate"}),") 和 XBee (",(0,r.jsx)(i.code,{children:"xbee"}),")）时，Green Power 设备只能通过转发其消息的路由设备工作。要检查您的协调器使用的无线电类型，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(i.strong,{children:"网络信息"}),"，然后查看 ",(0,r.jsx)(i.strong,{children:"无线电类型"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"大多数 Green Power 设备没有足够的电量来搜索您的 Zigbee 网络。相反，您可能需要手动选择设备的 Zigbee 信道，通常是在加入时按下按钮组合。如果您的 Green Power 设备需要手动选择信道，请先找到您的 Zigbee 网络的信道。"}),`
`,(0,r.jsx)(i.p,{children:"要查找您的 Zigbee 网络的信道："}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"网络信息"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["记下 ",(0,r.jsx)(i.strong,{children:"信道"})," 下显示的数字。"]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["检查您的 Green Power 设备是否支持此信道。如果不支持，您可以",(0,r.jsx)(i.a,{href:"#to-change-the-zigbee-channel",children:"更改 Zigbee 信道"}),"为它支持的信道，但网络中的其他设备也必须支持该信道。有关更多信息，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#about-zigbee-channels",children:"关于 Zigbee 信道"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"要添加 Green Power 设备："}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(i.strong,{children:"添加设备"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"如果您的设备需要手动选择信道，请根据制造商提供的说明将设备设置为您的 Zigbee 网络的信道。"}),`
`,(0,r.jsx)(i.li,{children:"根据制造商提供的说明将设备置于配对模式。"}),`
`,(0,r.jsx)(i.li,{children:"设备加入后，它将出现在该页面上，并自动添加到您的设备中。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"与其他 Zigbee 终端设备不同，Green Power 设备不连接到单个父路由设备。相反，每个接收到其消息的路由设备都会转发这些消息。每个路由设备只能为有限数量的 Green Power 设备执行此操作。根据制造商的不同，此限制从 5 到 40 以上不等。Philips Hue 灯和其他 Philips Hue 路由设备的限制较高。如果您拥有多个 Green Power 设备，请确保它们范围内有足够多限制较高的路由设备。"}),`
`,(0,r.jsx)(i.p,{children:"Green Power 设备的工作方式与其他 Zigbee 设备不同："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"它们始终显示为可用，因为它们只在您使用时才发送消息。"}),`
`,(0,r.jsx)(i.li,{children:"它们显示源 ID 而不是网络（NWK）地址。"}),`
`,(0,r.jsx)(i.li,{children:"您无法重新配置、绑定它们或管理它们的集群。"}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"通过-usb-或-zeroconf-发现",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-usb-或-zeroconf-发现",children:"#"}),"通过 USB 或 Zeroconf 发现"]}),`
`,(0,r.jsx)(i.p,{children:"某些设备可以被自动发现，这可以简化 ZHA 的设置过程。以下设备已经过发现测试，并提供快速的设置体验。"}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"USB 发现的设备"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Bitron"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://manuals.smabit.eu/len/av2010_10.html",rel:"noopener noreferrer",target:"_blank",children:"Bitron Video/SMaBiT BV AV2010/10"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:8B34"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"ConBee"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://phoscon.de/conbee2",rel:"noopener noreferrer",target:"_blank",children:"ConBee II"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"1CF1:0030"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://phoscon.de/conbee3",rel:"noopener noreferrer",target:"_blank",children:"ConBee III"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"0403:6015"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"ITead"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://itead.cc/product/zigbee-3-0-usb-dongle/",rel:"noopener noreferrer",target:"_blank",children:'ITead SONOFF Zigbee 3.0 USB Dongle Plus V2 Model "ZBDongle-E" (EFR32MG21 variant)'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"1A86:55D4"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://itead.cc/product/sonoff-zigbee-3-0-usb-dongle-plus",rel:"noopener noreferrer",target:"_blank",children:'ITead SONOFF Zigbee 3.0 USB Dongle Plus Model "ZBDongle-P" (CC2652P variant)'}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:EA60"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Nortek"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://www.nortekcontrol.com/products/2gig/husbzb-1-gocontrol-quickstick-combo/",rel:"noopener noreferrer",target:"_blank",children:"Nortek HUSBZB-1"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:8A2A"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"slae.sh"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://slae.sh/projects/cc2652/",rel:"noopener noreferrer",target:"_blank",children:"slae.sh CC2652RB development stick"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:EA60"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"SMLIGHT"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://smlight.tech/product/slzb-07/",rel:"noopener noreferrer",target:"_blank",children:"SMLIGHT SLZB-07"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:EA60"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Tube"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://www.tubeszb.com/",rel:"noopener noreferrer",target:"_blank",children:"Tube’s EFR32 Pro Ethernet/Serial Coordinator"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"10C4:EA60"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"ZigStar"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://zig-star.com/projects/zigbee-stick-v4/",rel:"noopener noreferrer",target:"_blank",children:"ZigStar Stick (CC2652 + CH340B variant)"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"1A86:7523"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://zig-star.com/",rel:"noopener noreferrer",target:"_blank",children:"ZigStar Coordinators"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"1A86:7523"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"Zeroconf 发现的设备"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"cod.m"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://docs.codm.de/zigbee/coordinator/",rel:"noopener noreferrer",target:"_blank",children:"cod.m Zigbee Coordinator"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"czc._tcp.local."})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"SMLIGHT"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://smlight.tech/product/slzb-06/",rel:"noopener noreferrer",target:"_blank",children:"SMLIGHT SLZB-06 POE Zigbee LAN WiFi USB Adapter"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"slzb-06.local."})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Tube"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://www.tubeszb.com/",rel:"noopener noreferrer",target:"_blank",children:"Tube's CC2652P2 USB-powered Zigbee to Ethernet Serial Coordinator"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"tube_zb_gw_cc2652p2.local."})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://www.tubeszb.com/",rel:"noopener noreferrer",target:"_blank",children:"Tube's CC2652P2 PoE-powered Zigbee to Ethernet Serial Coordinator"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"tube_zb_gw_cc2652p2_poe.local."})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://www.tubeszb.com/",rel:"noopener noreferrer",target:"_blank",children:"Tube's EFR32 Based Zigbee to Ethernet Serial Coordinator"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"tube_zb_gw_efr32.local."})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"XZG"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://xzg.xyzroe.cc/",rel:"noopener noreferrer",target:"_blank",children:"XZG - Universal Firmware for Zigbee Gateway"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"xzg.local."})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"ZigStar"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://uzg.zig-star.com",rel:"noopener noreferrer",target:"_blank",children:"ZigStar UZG Universal Zigbee Gateway (UZG-01)"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"uzg-01._tcp.local."})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"https://zig-star.com/projects/zigbee-gw-lan/",rel:"noopener noreferrer",target:"_blank",children:"ZigStar LAN/POE Coordinators"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["标识符：",(0,r.jsx)(i.code,{children:"zigstargw.local."})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:[(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#zigbee-adapters",children:"兼容硬件"}),"部分中的其他设备也可能可被发现，但是，上面仅列出了已确认可发现的设备。"]}),`
`,(0,r.jsxs)(i.h2,{id:"动作列表",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(i.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(i.h2,{id:"zigbee-群组和设备绑定",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-群组和设备绑定",children:"#"}),"Zigbee 群组和设备绑定"]}),`
`,(0,r.jsxs)(i.p,{children:["ZHA 支持创建 Zigbee 群组（不同于 Home Assistant 的 ",(0,r.jsx)(i.a,{href:"/home-assistant/integrations/group/index.html",children:"Group"})," 集成），以及将设备相互绑定。群组和设备绑定可以相互独立地设置，但也可以组合使用（例如，将一个设备绑定到另一组设备）。"]}),`
`,(0,r.jsxs)(i.h3,{id:"群组",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#群组",children:"#"}),"群组"]}),`
`,(0,r.jsx)(i.p,{children:"Zigbee 群组是两个或更多 Zigbee 灯、开关或风扇的集合。之后可以仅使用一个命令/实体来控制 Zigbee 群组。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(i.p,{children:[`
使用原生 Zigbee 群组而不是 Home Assistant 的 `,(0,r.jsx)(i.a,{href:"/home-assistant/integrations/group/index.html",children:"Group"})," 集成可以提高视觉响应速度，但如果重复发出广播命令，可能会使 Zigbee 网络泛滥。"]})}),`
`,(0,r.jsxs)(i.h4,{id:"创建-zigbee-群组",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-zigbee-群组",children:"#"}),"创建 Zigbee 群组"]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"群组"})," 并点击 ",(0,r.jsx)(i.strong,{children:"创建群组"})," 按钮。"]}),`
`,(0,r.jsx)(i.li,{children:"输入群组名称。"}),`
`,(0,r.jsxs)(i.li,{children:[`选择要包含在群组中的设备：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"在创建群组实体之前，必须至少向 Zigbee 群组添加两个设备。"}),`
`,(0,r.jsx)(i.li,{children:"群组应由相同设备类型的产品组成（全部为灯、全部为开关或全部为风扇）。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["要确认，请选择 ",(0,r.jsx)(i.strong,{children:"创建群组"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"现在您可以使用单个命令或实体控制群组中的所有设备。例如，您可以在仪表盘上添加一个开关来打开/关闭群组中的所有灯。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"绑定",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#绑定",children:"#"}),"绑定"]}),`
`,(0,r.jsx)(i.p,{children:"绑定 Zigbee 设备会将一个设备的端点连接到另一个设备（或群组）的端点。"}),`
`,(0,r.jsx)(i.p,{children:"在绑定的设备之间发送的命令会绕过 ZHA（即使 ZHA 或 Home Assistant 不工作），并直接控制目标设备。绑定设备还可以带来更快的响应时间和更流畅的控制。"}),`
`,(0,r.jsx)(i.p,{children:"在绑定设备之前，请注意以下几点："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"ZHA 默认将遥控器绑定到 Zigbee 协调器，以便将点击事件转发给 Home Assistant。"}),`
`,(0,r.jsx)(i.li,{children:"某些遥控器只能绑定到单个目标；您可能需要先将遥控器与协调器解绑，然后才能将其绑定到另一个目标。"}),`
`,(0,r.jsx)(i.li,{children:"所有遥控器对其可绑定的设备数量都有一定的上限。"}),`
`,(0,r.jsx)(i.li,{children:"并非所有设备都支持绑定，有些仅支持绑定群组，有些仅支持绑定设备；请参阅设备制造商或社区的文档以确认功能。"}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"管理-zigbee-设备的绑定",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理-zigbee-设备的绑定",children:"#"}),"管理 Zigbee 设备的绑定"]}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsx)(i.p,{children:`
本节仅概述如何进行一般性的绑定管理。它不会涵盖所有用例。`}),(0,r.jsx)(i.p,{children:"前提条件和步骤可能因设备类型、制造商以及您期望的最终结果而异。"})]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"设备"}),"，然后选择您要管理绑定的设备。"]}),`
`,(0,r.jsxs)(i.li,{children:["在 ",(0,r.jsx)(i.strong,{children:"重新配置"})," 按钮旁边的三个点 [mdi:dots-vertical] 菜单中，选择 ",(0,r.jsx)(i.strong,{children:"管理 Zigbee 设备"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["在弹出的对话框中，选择 ",(0,r.jsx)(i.strong,{children:"绑定"})," 选项卡。"]}),`
`,(0,r.jsxs)(i.li,{children:["从 ",(0,r.jsx)(i.strong,{children:"可绑定设备"}),"（或 ",(0,r.jsx)(i.strong,{children:"可绑定群组"}),"）列表中选择设备。"]}),`
`,(0,r.jsx)(i.li,{children:"如果遥控器是电池供电或低功耗的，请在发送命令之前立即按下按钮将其唤醒。"}),`
`,(0,r.jsxs)(i.li,{children:["确认 ",(0,r.jsx)(i.strong,{children:"绑定"})," 或 ",(0,r.jsx)(i.strong,{children:"解绑"}),` 操作：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["要绑定设备，请选择 ",(0,r.jsx)(i.strong,{children:"绑定"}),"（或 ",(0,r.jsx)(i.strong,{children:"绑定群组"}),"）。"]}),`
`,(0,r.jsxs)(i.li,{children:["要解绑设备，请选择 ",(0,r.jsx)(i.strong,{children:"解绑"}),"（或 ",(0,r.jsx)(i.strong,{children:"解绑群组"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"备份和迁移",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份和迁移",children:"#"}),"备份和迁移"]}),`
`,(0,r.jsx)(i.p,{children:"ZHA 集成 会自动备份您的 Zigbee 网络，使您能够从备份恢复/还原网络，或迁移到不同的 Zigbee 协调器（无线电适配器）。"}),`
`,(0,r.jsx)(i.p,{children:"恢复 Home Assistant 备份后，您可以重新配置 ZHA 或迁移到新的 Zigbee 协调器，而不会丢失任何设置或已连接的设备。如果您当前的无线电设备出现故障，或者出现了您想要迁移到的新无线电适配器类型/型号，这会很有帮助。"}),`
`,(0,r.jsxs)(i.p,{children:["也可以在配置页面的 ",(0,r.jsx)(i.strong,{children:"网络设置"})," 下手动创建备份。"]}),`
`,(0,r.jsxs)(i.h3,{id:"在-zha-内迁移到新的-zigbee-适配器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-zha-内迁移到新的-zigbee-适配器",children:"#"}),"在 ZHA 内迁移到新的 Zigbee 适配器"]}),`
`,(0,r.jsx)(i.p,{children:"如果备份是在 ZHA 内创建的，ZHA 支持在基于 Silicon Labs、Texas Instruments 或 ConBee/RaspBee 芯片的不同 Zigbee 适配器之间迁移 Zigbee 网络。"}),`
`,(0,r.jsxs)(i.h4,{id:"前提条件",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(i.p,{children:"迁移之前，请确认您满足以下要求："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"之前的适配器用于 ZHA 集成，而_不是_用于 deCONZ 或 Zigbee2MQTT。"}),`
`,(0,r.jsxs)(i.li,{children:[`无线电类型为以下之一：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["ezsp ",(0,r.jsx)(i.em,{children:"(Silicon Labs EmberZNet)"})]}),`
`,(0,r.jsxs)(i.li,{children:["znp ",(0,r.jsx)(i.em,{children:"(Texas Instruments Z-Stack ZNP)"})]}),`
`,(0,r.jsxs)(i.li,{children:["deCONZ ",(0,r.jsx)(i.em,{children:"(ConBee/RaspBee from dresden elektronik)"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["请确保其运行的是 ",(0,r.jsx)(i.a,{href:"https://github.com/dresden-elektronik/deconz-rest-plugin/wiki/Firmware-Changelog",rel:"noopener noreferrer",target:"_blank",children:"固件 0x26700700（2021-08-18 版本）"}),"或更高版本。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"要在 ZHA 内迁移到新的 Zigbee 适配器："}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsx)(i.p,{children:`
在迁移后设备加入网络之前，您将无法控制现有的 Zigbee 设备。这可能需要几分钟时间。`}),(0,r.jsx)(i.p,{children:"如果某些现有设备在一段时间后未恢复正常功能，请尝试对它们断电重启以尝试重新加入网络。"})]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"迁移"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[`插入新的 Zigbee 适配器。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`为尽量减少干扰：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"使用 USB 延长线。"}),`
`,(0,r.jsx)(i.li,{children:"使用 USB 2.0 端口或带供电的 USB 2.0 集线器。"}),`
`,(0,r.jsx)(i.li,{children:"使 Zigbee 适配器远离 USB 3.0 设备。"}),`
`,(0,r.jsxs)(i.li,{children:["此",(0,r.jsx)(i.a,{href:"https://support.nabucasa.com/hc/articles/26124431414557",rel:"noopener noreferrer",target:"_blank",children:"视频"}),"展示了干扰的影响。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["ZHA 的重新配置开始。选择 ",(0,r.jsx)(i.strong,{children:"提交"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"将执行自动备份。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["在 ",(0,r.jsx)(i.strong,{children:"迁移或更改适配器设置"})," 下，选择 ",(0,r.jsx)(i.strong,{children:"迁移到新适配器"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["从串口列表中选择新的 Zigbee 适配器，然后选择 ",(0,r.jsx)(i.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:[`选择用于迁移的备份：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"选项 1"}),"：要使用在此次迁移过程中创建的备份，请选择 ",(0,r.jsx)(i.strong,{children:"自动迁移（推荐）"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"这是完成迁移最快的方式。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"选项 2"}),"：要恢复特定的较旧备份，请选择 ",(0,r.jsx)(i.strong,{children:"高级迁移"}),`。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"这将允许您选择您选择的备份。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:["在极少数情况下，如果新无线电设备需要覆盖 IEEE 地址（唯一的 MAC 地址），您将看到 ",(0,r.jsx)(i.strong,{children:"覆盖无线电 IEEE 地址"}),` 的提示。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["勾选 ",(0,r.jsx)(i.strong,{children:"永久替换无线电 IEEE 地址"})," 复选框并选择 ",(0,r.jsx)(i.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"必须选择此选项，迁移过程才能成功完成。"}),`
`,(0,r.jsx)(i.li,{children:"覆盖 IEEE 地址可能需要一些时间。"}),`
`,(0,r.jsx)(i.li,{children:"此时旧的和新的 Zigbee 适配器具有相同的 Zigbee IEEE 地址。"}),`
`,(0,r.jsx)(i.li,{children:"除非您更改其 Zigbee IEEE 地址，否则不应在同一区域使用旧适配器。"}),`
`,(0,r.jsx)(i.li,{children:"如果您不从旧的 Zigbee 适配器迁移 Zigbee IEEE 地址，您将不得不重新连接许多设备才能使它们继续工作。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`迁移过程现已完成。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"旧适配器正在被重置。"}),`
`,(0,r.jsx)(i.li,{children:"对于 Z-Wave 和 Zigbee 组合适配器（如 HUSBZB-1 适配器），仅重置 Zigbee 无线电部分。"}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"信息"}),`：在设备重新加入网络之前，您将无法控制它们。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"通常，它们会在一小时内重新加入。"}),`
`,(0,r.jsx)(i.li,{children:"您可以通过对设备断电重启来加快此过程。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.li,{children:"您现在可以移除旧的 Zigbee 适配器。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h2,{id:"故障排除",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
为帮助解决任何小问题或兼容性问题，请附带调试日志以 issue 的形式报告 bug。`})}),`
`,(0,r.jsxs)(i.h3,{id:"限制",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,r.jsx)(i.p,{children:"ZHA 的限制列表可能并不详尽。"}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"ZHA 限制列表："}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.strong,{children:"ZHA 仅支持将一个专用 Zigbee 协调器连接到一个 Zigbee 网络："})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"Zigbee 协调器不能已被任何其他应用程序连接或使用。"}),`
`,(0,r.jsx)(i.li,{children:"当前或曾经连接到其他 Zigbee 实现的设备，需要先恢复出厂默认设置，才能与 ZHA 配对/加入。"}),`
`,(0,r.jsx)(i.li,{children:"有关重置步骤，请参阅各设备制造商的文档。"}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.strong,{children:"一个 Zigbee 设备只能连接到一个 Zigbee 协调器（只能有一个 Zigbee 网关）："})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["这是 Zigbee 协议规范中的限制，由 ",(0,r.jsx)(i.a,{href:"https://csa-iot.org/all-solutions/zigbee/",rel:"noopener noreferrer",target:"_blank",children:"CSA（Connectivity Standards Alliance，连接标准联盟）"}),"管理，适用于所有 Zigbee 实现，而不仅仅是 ZHA 实现。"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsxs)(i.strong,{children:["通过 ",(0,r.jsx)(i.code,{children:"zha.permit"})," 动作使用“安装码”或“二维码”调试 Zigbee 3.0 设备的支持："]})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["Home Assistant 的用户界面目前不支持在 ZHA 的 UI 中扫描二维码以进行 Zigbee 3.0 设备预调试的安全配置（目前，您需要使用带有 qr_code 参数的 ",(0,r.jsx)(i.code,{children:"zha.permit"})," 动作）。"]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:(0,r.jsx)(i.strong,{children:"ZHA 目前_不_支持只能使用以下内容的设备："})}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`ZSE（“Zigbee Smart Energy”）配置文件：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"这是因为“Zigbee SE”规范不属于标准 Zigbee 3.0 规范的一部分，因此在常见的 Zigbee 协调器无线适配器和模块所使用的大多数 Zigbee 协议栈中均未实现。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"了解哪些设备受支持",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解哪些设备受支持",children:"#"}),"了解哪些设备受支持"]}),`
`,(0,r.jsxs)(i.p,{children:["Home Assistant 的 ZHA 集成支持 ",(0,r.jsx)(i.a,{href:"https://csa-iot.org/all-solutions/zigbee/",rel:"noopener noreferrer",target:"_blank",children:"CSA（Connectivity Standards Alliance，连接标准联盟，前身为 Zigbee 联盟）"}),"定义的所有标准 Zigbee 设备类型。"]}),`
`,(0,r.jsx)(i.p,{children:"因此，没有官方的兼容性列表来列出哪些设备可以与 ZHA 集成开箱即用。"}),`
`,(0,r.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,r.jsxs)(i.p,{children:[`
请查看 `,(0,r.jsx)(i.a,{href:"https://zigbee.blakadder.com",rel:"noopener noreferrer",target:"_blank",children:"blakadder 的非官方 Zigbee 设备兼容性资料库"}),"。"]}),(0,r.jsx)(i.p,{children:"这个非官方列表包含独立社区成员针对多种家庭自动化网关/桥接器/集线器软件（包括 ZHA、Zigbee2MQTT 和 Tasmota/Zigbee2Tasmota 等开源 Zigbee 实现）的报告_（或特定设备的配对技巧）_。"}),(0,r.jsx)(i.p,{children:"任何人都可以通过提交设备兼容性信息来帮助维护该网站。"})]}),`
`,(0,r.jsx)(i.p,{children:"并非所有硬件制造商都完全遵循标准。这可能包括："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"实现独特的（但非标准的）功能，"}),`
`,(0,r.jsx)(i.li,{children:"在 Home Assistant 集成概览中不显示所有预期的实体（entity）。"}),`
`,(0,r.jsx)(i.li,{children:"在 Home Assistant 中完全不显示任何实体。"}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["如果您熟悉编写 Python 代码，可以通过在自定义设备处理器中添加转换/翻译代码来解决此类互操作性问题。更多信息，请参阅",(0,r.jsx)(i.a,{href:"#how-to-add-support-for-new-and-unsupported-devices",children:"如何添加对新设备和支持不佳设备的支持"}),"。"]}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(i.p,{children:[`
`,(0,r.jsx)(i.em,{children:"如果设备完全无法加入或配对"}),"，请查看本页的以下章节："]}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#best-practices-to-avoid-pairingconnection-difficulties",children:"避免配对/连接困难的最佳实践"})}),`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰避免和网络范围/覆盖优化"})}),`
`]}),(0,r.jsx)(i.p,{children:"这两个章节都提供了改善 Zigbee 网络性能的有用建议。"})]}),`
`,(0,r.jsxs)(i.h3,{id:"如何添加对新设备和支持不佳设备的支持",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何添加对新设备和支持不佳设备的支持",children:"#"}),"如何添加对新设备和支持不佳设备的支持"]}),`
`,(0,r.jsx)(i.p,{children:"如果您的 Zigbee 设备与 ZHA 集成成功配对/加入，但没有显示所有预期的实体："}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"尝试多次重新配对/重新加入该设备。"}),`
`,(0,r.jsx)(i.li,{children:"查看故障排除章节。"}),`
`,(0,r.jsxs)(i.li,{children:["在 Home Assistant ",(0,r.jsx)(i.a,{href:"/home-assistant/help/index.html",children:"社区论坛或 Discord 聊天服务器"}),"中搜索类似情况。"]}),`
`,(0,r.jsxs)(i.li,{children:[`仍然无法工作？您可能需要一个新的自定义 ZHA 设备处理器。该设备处理器向 ZHA 添加异常处理代码，以解决特定设备的问题。
要为新的自定义 ZHA 设备处理器提交设备支持请求，请参阅 `,(0,r.jsx)(i.a,{href:"#zha-device-handlers",children:"ZHA 设备处理器"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(i.h4,{id:"zha-设备处理器",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zha-设备处理器",children:"#"}),"ZHA 设备处理器"]}),`
`,(0,r.jsxs)(i.p,{children:["对于不遵循 CSA 的 ZCL（Zigbee Cluster Library，Zigbee 集群库）中定义的标准的设备，ZHA 集成依赖于一个名为“",(0,r.jsx)(i.a,{href:"https://github.com/zigpy/zha-device-handlers",rel:"noopener noreferrer",target:"_blank",children:'ZHA Device Handlers（也称为 "zha-quirk"）'}),"”的项目。"]}),`
`,(0,r.jsx)(i.p,{children:"该项目包含称为“quirks”的特定设备的 Python 脚本，可以通过即时转换自定义 Zigbee 配置或为特定设备实现制造商特定功能，来解决合规性和互操作性问题。"}),`
`,(0,r.jsxs)(i.p,{children:["其他 Zigbee 网关解决方案也有类似的概念，即为非标准设备使用自定义处理器/转换器，例如 Zigbee2MQTT（和 IoBroker）使用 ",(0,r.jsx)(i.a,{href:"https://www.zigbee2mqtt.io/advanced/support-new-devices/01_support_new_devices.html",rel:"noopener noreferrer",target:"_blank",children:"zigbee-herdsman 转换器"}),"。"]}),`
`,(0,r.jsxs)(i.p,{children:["如果您不想自己创建“quirk”，可以向 ",(0,r.jsx)(i.a,{href:"https://github.com/zigpy/zha-device-handlers/issues",rel:"noopener noreferrer",target:"_blank",children:"GitHub 上的 ZHA Device Handlers 项目仓库"}),"提交一个“设备支持请求”作为新 issue。"]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"提交新的设备支持请求："}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsx)(i.p,{children:`
如果没有设备支持请求，志愿者开发者社区可能不会知道您的特定 Zigbee 设备在 ZHA 中无法正常工作。`}),(0,r.jsx)(i.p,{children:"该项目依赖于志愿者；提交新的设备支持请求并不保证会有人为 ZHA 开发自定义 quirk。"})]}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsx)(i.li,{children:"登录 GitHub.com（需要账户）"}),`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://github.com/zigpy/zha-device-handlers/issues",rel:"noopener noreferrer",target:"_blank",children:"ZHA Device Handlers 项目 issue 页面"})]}),`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"New issue"}),` 并按照说明操作。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"新的设备支持请求需要设备签名 + 诊断信息。"}),`
`,(0,r.jsx)(i.li,{children:"您可能还需要积极协助进一步的测试，或向志愿开发者提供额外信息。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"zigbee-干扰避免和网络范围覆盖优化",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-干扰避免和网络范围覆盖优化",children:"#"}),"Zigbee 干扰避免和网络范围/覆盖优化"]}),`
`,(0,r.jsx)(i.p,{children:"无线电的干扰源可能导致连接问题、Zigbee 消息或信号收发错误，以及性能的显著下降。实施一些良好的实践可以作为获得更好信号质量和接收效果、改善覆盖范围和扩展距离的起点。"}),`
`,(0,r.jsx)(i.p,{children:"了解低功耗/低带宽 2.4 GHz 数字无线电的已知限制非常重要，以避免因干扰或 Zigbee 无线适配器或设备放置不当而引起的问题。"}),`
`,(0,r.jsxs)(i.p,{children:["所有电气设备/电器，尤其是计算机和计算机外设，都会产生 EMI/EMF/RMI（导致",(0,r.jsx)(i.a,{href:"https://en.wikipedia.org/wiki/Electromagnetic_interference",rel:"noopener noreferrer",target:"_blank",children:"电磁干扰"}),"的电磁场）。这通常被称为_射频干扰_或_信号噪声_，它会干扰 2.4 GHz 无线电上的信号传输。它可能部分降低甚至完全阻断您的 Zigbee 适配器与设备之间的无线通信。"]}),`
`,(0,r.jsx)(i.p,{children:"现实中的干扰源示例包括："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"来自 USB 3.x 端口的信号噪声，"}),`
`,(0,r.jsx)(i.li,{children:"未屏蔽的 USB 3.x 设备，"}),`
`,(0,r.jsxs)(i.li,{children:[`未屏蔽的 USB 3.x 外设电缆
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"众所周知，这些会影响低功耗/低带宽设备的 2.4 GHz 无线电接收。"}),`
`,(0,r.jsx)(i.li,{children:"您应始终将 Zigbee 适配器放置在尽可能远离任何潜在 EMI/EMF/RMI 干扰源的位置，最好使用足够长的屏蔽 USB 延长线并连接到 USB 2.0 端口。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.p,{children:["Zigbee 依赖于",(0,r.jsx)(i.a,{href:"https://en.wikipedia.org/wiki/Mesh_networking",rel:"noopener noreferrer",target:"_blank",children:"网状网络"}),"的概念，大多数使用市电供电的设备都是充当信号中继器和距离扩展器的“Zigbee 路由器”。它们共同通过在中间设备组成的 Zigbee 网络网状结构中传递数据消息，将数据传输到较远的距离，以到达更远的 Zigbee 设备。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(i.p,{children:`
要拥有健康的 Zigbee 网络，您需要许多彼此相对靠近的 Zigbee 路由器设备，以实现良好的覆盖范围和距离。`})}),`
`,(0,r.jsxs)(i.h4,{id:"优化-zigbee-协调器无线硬件的措施",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#优化-zigbee-协调器无线硬件的措施",children:"#"}),"优化 Zigbee 协调器无线硬件的措施"]}),`
`,(0,r.jsx)(i.p,{children:"性能不可靠的常见根本原因通常是 Zigbee 协调器无线适配器硬件过时，受限于陈旧的芯片、糟糕的天线设计或旧版/有 bug 的固件。您可以通过使用良好的 Zigbee 协调器无线适配器并对其进行维护来改善大多数 Zigbee 设置。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"购买并使用基于较新/现代芯片硬件的受支持 Zigbee 协调器 USB 适配器。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"考虑使用带外部天线的 Zigbee 协调器 USB 适配器，以获得更大的灵活性。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"将现有无线适配器上的 Zigbee 协调器固件更新到较新版本。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"大多数制造商通常会提供简单明了的固件更新指南。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"尝试不同的 Zigbee 协调器及其天线的物理放置位置和朝向。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"Zigbee 适配器的最佳放置位置是尽可能靠近房屋中央。"}),`
`,(0,r.jsx)(i.li,{children:"尝试将 Zigbee 协调器放置在距离墙壁、天花板和地板一定距离的位置。"}),`
`,(0,r.jsx)(i.li,{children:"尝试不同的 Zigbee 协调器适配器或其天线的朝向。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"虽然使用较旧的 Zigbee 协调器无线适配器硬件可能也能工作，但使用过时的硬件或旧固件可能会妨碍可靠运行。此外，当您遇到设备问题时，在进一步排除故障之前，通常最好先升级 Zigbee 协调器固件。"}),`
`,(0,r.jsxs)(i.h4,{id:"避免或规避-emiemfrmi-干扰的措施",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#避免或规避-emiemfrmi-干扰的措施",children:"#"}),"避免或规避 EMI/EMF/RMI 干扰的措施"]}),`
`,(0,r.jsx)(i.p,{children:"由于所有 Zigbee 协调器无线适配器对所有类型的 EMI/EMF/RMI 都非常敏感/易受影响，您应始终尝试优化 Zigbee 协调器的放置位置，并避开已知的干扰源。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"使用较长的 USB 延长线，并将 Zigbee 协调器放置在远离干扰和障碍物的位置。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"确保 USB 延长线有足够的屏蔽（较粗的电缆通常屏蔽效果更好）。"}),`
`,(0,r.jsx)(i.li,{children:"将 Zigbee 协调器放置在远离电线/电缆、电源和家用电器的地方。"}),`
`,(0,r.jsx)(i.li,{children:"延长线还使尝试适配器或天线的不同朝向变得更加容易。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsxs)(i.p,{children:["避免 USB 3.0 端口/计算机/外设，因为它们是已知的 RFI/EMI/EMF 干扰元凶。（参见参考文献 ",(0,r.jsx)(i.a,{href:"https://www.usb.org/sites/default/files/327216.pdf",rel:"noopener noreferrer",target:"_blank",children:"1"})," 和 ",(0,r.jsx)(i.a,{href:"https://www.unit3compliance.co.uk/2-4ghz-intra-system-or-self-platform-interference-demonstration/",rel:"noopener noreferrer",target:"_blank",children:"2"}),"）。"]}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"确保只将 Zigbee USB 适配器连接到 USB 2.0 端口（而不是 USB 3.x 端口）。"}),`
`,(0,r.jsx)(i.li,{children:"如果计算机只有 USB 3.x 端口，则购买一个带供电的 USB 2.0 集线器，并通过它连接 Zigbee 协调器。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"通过添加全金属外壳/机箱/护罩来屏蔽任何未屏蔽的计算机/外设/设备。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"为所有外部外设/设备使用屏蔽 USB 电缆，尤其是 USB 3.x 外设。"}),`
`,(0,r.jsx)(i.li,{children:"请注意，金属外壳可能会降低内置 Zigbee 协调器的性能。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`
`,(0,r.jsx)(i.p,{children:"避开 Wi-Fi 路由器和 Wi-Fi 接入点，或者更改 Wi-Fi 信道或 Zigbee 信道。"}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"将您的 Zigbee 协调器放置在远离任何 Wi-Fi 接入点和所有其他 Wi-Fi 干扰源的地方。"}),`
`,(0,r.jsx)(i.li,{children:"Wi-Fi 的频率范围可能与 Zigbee 重叠，请参阅上文关于定义 Zigbee 信道使用的章节。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"通过-ota-升级-zigbee-设备固件的问题",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-ota-升级-zigbee-设备固件的问题",children:"#"}),"通过 OTA 升级 Zigbee 设备固件的问题"]}),`
`,(0,r.jsx)(i.p,{children:"在进行任何 OTA 固件升级之前，建议为设备安装新电池。OTA 固件更新非常耗电，一些设备在开始升级前会检查最低电池电量。如果电池电量过低，这些设备可能会拒绝启动更新过程。但是，并非所有设备固件都包含此检查。"}),`
`,(0,r.jsx)(i.p,{children:"如果 Zigbee 固件升级未在 Zigbee 终端设备（即电池供电的产品）上启动，请注意您通常需要“唤醒设备”（例如，触发状态变化或按下按钮（如果有）），使设备进入唤醒状态，从而能够接收启动 OTA 升级的命令。原因在于电池供电的产品是所谓的“睡眠设备”，因此它们通常处于睡眠状态，只有在设备状态发生变化时才接收命令。"}),`
`,(0,r.jsx)(i.p,{children:"如果升级仍未启动，请尝试通过断开电源/电池几秒钟来手动重启设备，然后重试；再次确保在发送更新请求之前，通过触发状态变化或按下设备上的按钮来激活设备。有时，通过反复按下按钮或触发状态变化使设备保持唤醒状态，直到您在用户界面中看到第一条“Updating... ”消息，也会有所帮助。"}),`
`,(0,r.jsxs)(i.p,{children:["请注意，Zigbee 设备的 OTAU（Over-The-Air Upgrade，空中升级）通常每个设备需要大约 10 分钟；如果耗时更长，Zigbee 固件升级未启动、耗时很长甚至失败的另一个常见原因是接收效果差或 Zigbee 网络网状结构不稳定。请采取措施优化您的 Zigbee 网络，避免射频干扰，并添加许多 Zigbee 路由器设备（中继器/扩展器）以扩展距离和覆盖范围。请尽量遵循故障排除中 ",(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰避免和网络范围/覆盖优化"}),"章节中的所有最佳实践提示。"]}),`
`,(0,r.jsxs)(i.h3,{id:"zigbee-网络拓扑和设备链路的可视化",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-网络拓扑和设备链路的可视化",children:"#"}),"Zigbee 网络拓扑和设备链路的可视化"]}),`
`,(0,r.jsxs)(i.p,{children:["要在您的 Zigbee 网络拓扑中可视化设备链路，请前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(i.strong,{children:"Show map"}),"。"]}),`
`,(0,r.jsxs)(i.p,{children:["要查找离线、信号弱或电量低的设备，请使用",(0,r.jsx)(i.a,{href:"#checking-the-health-of-your-zigbee-network",children:"网络健康页面"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"网络可视化可以帮助识别连接不良的设备（即链路上的数值较低）。您需要查看 ZHA 日志以找到故障排除所需的更详细信息。"}),`
`,(0,r.jsx)(i.p,{children:"可视化显示了您已配对设备之间的多跳连接，以及它们报告的接收信号强度指示（RSSI）和链路质量指示（LQI）的累计值。"}),`
`,(0,r.jsx)(i.p,{children:"这些值的具体报告方式取决于每个设备上使用的 Zigbee 网络协议栈。当消息在网状网络矩阵中传播时，LQI 值可能在每一步都被修改。"}),`
`,(0,r.jsxs)(i.h4,{id:"为什么-zigbee-网络拓扑图中会缺少一些链路",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么-zigbee-网络拓扑图中会缺少一些链路",children:"#"}),"为什么 Zigbee 网络拓扑图中会缺少一些链路"]}),`
`,(0,r.jsx)(i.p,{children:"在 Zigbee 网络可视化图中，Zigbee 终端设备（通常是电池供电的设备）之间的链路缺失是常见的。如果设备仍在报告状态变化，这通常不是设备故障的迹象。这种情况发生在睡眠型 Zigbee 终端设备上，并不意味着设备不再连接。"}),`
`,(0,r.jsx)(i.p,{children:"一些终端设备（例如小米门窗传感器）会长时间睡眠，导致父级 Zigbee 路由器通过一项称为路由器子设备老化的功能将它们从其子设备表中移除。由于使用子设备老化并将其从子设备表中移除是 Zigbee 3.0 的一项功能，因此这并不总是发生，因为并非所有 Zigbee 路由器设备都使用子设备老化。"}),`
`,(0,r.jsx)(i.p,{children:"这就是导致设备显示链路缺失的原因。即使设备不再位于子设备表中，终端设备仍然可以通过父级 Zigbee 路由器进行通信。"}),`
`,(0,r.jsxs)(i.h4,{id:"如何解读-rssi-和-lqi-值",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何解读-rssi-和-lqi-值",children:"#"}),"如何解读 RSSI 和 LQI 值"]}),`
`,(0,r.jsx)(i.p,{children:"解读 RSSI 和 LQI 值可能很复杂，因为网络健康状况和通信质量的指标由设备自身提供，而每个设备可能以不同的方式得出其结果。除非您本人是 Zigbee 专家或有专家指导，否则请忽略这些值。它们可能具有误导性。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
重要的是不要单独评判 RSSI 或 LQI 值。在排查被丢弃的 Zigbee 消息时，您必须综合解读 RSSI 和 LQI 两者的组合。`})}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"关于 RSSI（接收信号强度指示）"}),`
`,(0,r.jsx)(i.p,{children:"RSSI（Received Signal Strength Indicator，接收信号强度指示）值是两个设备之间原始信号强度的指示值。"}),`
`,(0,r.jsx)(i.p,{children:"RSSI 值是以 -dBm 格式表示的负数，范围从 0 到 -100，表示以一毫瓦为基准的测量功率的分贝功率比。较低的负值表示干扰较少且信号良好。"}),`
`,(0,r.jsx)(i.p,{children:"该值是终端设备与距该设备第一跳之间的测量值。它不一定显示到 Zigbee 协调器的信号强度，而可能显示的是到最近的 Zigbee 路由器设备的信号强度。"}),`
`,(0,r.jsx)(i.p,{children:"一般来说："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"-60 及以上的值（即 -50、-40 等）表示信号强，丢失消息的风险非常低。"}),`
`,(0,r.jsx)(i.li,{children:"-80 及以下的值（即 -85、-90 等）表示环境“嘈杂”，您可能面临丢失消息的风险。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"关于 LQI（链路质量指数）"}),`
`,(0,r.jsx)(i.p,{children:"LQI（Link Quality Index，链路质量指数）值以正数刻度显示，但对于 Zigbee 来说可能非常难以解读，作为单独的故障排除指标不如其他指标有用。"}),`
`,(0,r.jsx)(i.p,{children:"这是因为 Zigbee 和 IEEE 802.15.4 规范并未标准化如何进行 LQI 测量。Zigbee 设备提供的 LQI 值并非由所有设备制造商和 Zigbee 协议栈使用统一标准测量，而且 LQI 通常仅测量最后一跳的链路质量，这并不总是有用的信息。"}),`
`,(0,r.jsx)(i.p,{children:"理论上，较高的正 LQI 值更好，较低的 LQI 值更差。根据您的设备，这不一定反映实际情况。良好的做法是仅将 LQI 与其他类型的指标或数据点结合使用，而不是作为独立指标。"}),`
`,(0,r.jsx)(i.p,{children:"供应商特定的示例："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"基于 Silicon Labs EmberZNet 协议栈的 Zigbee 设备使用正数显示 LQI，值越高越好，值越低越差。"}),`
`,(0,r.jsxs)(i.li,{children:[`Texas Instruments Z-Stack 通过在无线电定义的最小和最大射频功率电平之间进行线性缩放，从原始接收信号强度指数（RSSI）计算每个接收数据包的 LQI，实际上提供了一个基于接收信号强度的 LQI 值。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"如果您所处的环境嘈杂且存在相同频率范围内的干扰，这可能会产生误导，因为即使真实链路质量下降，RSSI 值也可能显示为增加。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.li,{children:"其他制造商和 Zigbee 协议栈以其他方式测量和计算 LQI 值。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.h3,{id:"报告问题",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(i.p,{children:["有关在何处以及如何报告问题的更多详情，请参阅",(0,r.jsx)(i.a,{href:"/home-assistant/help/reporting_issues/index.html",children:"报告问题页面"}),"。"]}),`
`,(0,r.jsx)(i.p,{children:"在问题跟踪器上报告与 ZHA 集成相关的潜在缺陷时，除了标准问题模板所要求的信息外，请务必提供以下 ZHA/Zigbee 特定的信息："}),`
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["该问题的调试日志，参见",(0,r.jsx)(i.a,{href:"#debug-logging",children:"调试日志"}),"。"]}),`
`,(0,r.jsx)(i.li,{children:"所使用的 Zigbee 无线电（Zigbee 协调器适配器）的确切型号和固件。"}),`
`,(0,r.jsxs)(i.li,{children:["如果问题与某个特定的 Zigbee 设备有关，请同时提供 ",(0,r.jsx)(i.strong,{children:"Zigbee 设备签名"}),"和",(0,r.jsx)(i.strong,{children:"诊断"}),`信息。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["前往 ",(0,r.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_zha/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_zha.svg",alt:"Open Settings > Connectivity > Zigbee in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:["选择 ",(0,r.jsx)(i.strong,{children:"Devices"}),"，然后从列表中选择您的设备。"]}),`
`,(0,r.jsxs)(i.li,{children:["在 ",(0,r.jsx)(i.strong,{children:"Reconfigure"})," 按钮旁边的三点 [mdi:dots-vertical] 菜单中，选择 ",(0,r.jsx)(i.strong,{children:"Download diagnostics"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["在 ",(0,r.jsx)(i.strong,{children:"Reconfigure"})," 按钮旁边的三点 [mdi:dots-vertical] 菜单中，选择 ",(0,r.jsx)(i.strong,{children:"Manage Zigbee device"}),"。"]}),`
`,(0,r.jsxs)(i.li,{children:["打开 ",(0,r.jsx)(i.strong,{children:"Signature"})," 标签页并复制签名。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,r.jsx)(i.p,{children:`
如需故障排除，请阅读本页的以下章节。它们提供了改善 Zigbee 网络性能的信息。`}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:(0,r.jsx)(i.a,{href:"/home-assistant/connectivity/zigbee/index.html#best-practices-to-avoid-pairingconnection-difficulties",children:"避免配对/连接困难的最佳实践"})}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.a,{href:"#zigbee-interference-avoidance-and-network-rangecoverage-optimization",children:"Zigbee 干扰规避与网络范围/覆盖优化"}),`
:::`]}),`
`]}),(0,r.jsxs)(i.h3,{id:"调试日志",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试日志",children:"#"}),"调试日志"]}),(0,r.jsxs)(i.p,{children:["要启用调试日志，请按照",(0,r.jsx)(i.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"中的步骤操作。"]}),(0,r.jsxs)(i.h3,{id:"添加之前已绑定到其他网桥的-philips-hue-灯泡",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加之前已绑定到其他网桥的-philips-hue-灯泡",children:"#"}),"添加之前已绑定到其他网桥的 Philips Hue 灯泡"]}),(0,r.jsx)(i.p,{children:"之前已与其他网桥或网关配对过的 Philips Hue 灯泡，在您添加 Zigbee 设备时不会加入 ZHA。灯泡必须恢复到出厂默认设置。"}),(0,r.jsx)(i.p,{children:`:::important
您必须将设备恢复出厂设置。`}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"仅仅从旧的网桥/网关上“移除”它们是不够的。"}),`
`,(0,r.jsx)(i.li,{children:`使用此方法时，请确保附近没有刚刚通电的其他 Hue 灯泡，否则在此过程中可能会将它们重置。
:::`}),`
`]}),(0,r.jsx)(i.p,{children:"可以使用以下重置方法（取决于灯泡的版本）："}),(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Zigbee 遥控器："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["下面列出了使用 ",(0,r.jsx)(i.em,{children:"Philips Hue Dimmer Switch"})," 或 ",(0,r.jsx)(i.em,{children:"Lutron Connected Bulb Remote"})," 的步骤。"]}),`
`,(0,r.jsx)(i.li,{children:"该遥控器不必与您之前的网桥配对。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"通过 Android 应用使用蓝牙："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"较新的 Philips Hue 灯泡可以使用官方 Android 应用通过蓝牙重置。"}),`
`,(0,r.jsx)(i.li,{children:"即使灯泡已经与网桥配对，这也是一个可行的选项。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Hue Thief 命令行工具"}),`：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["如果您习惯使用命令行工具，可以使用名为 ",(0,r.jsx)(i.a,{href:"https://github.com/vanviegen/hue-thief/",rel:"noopener noreferrer",target:"_blank",children:"Hue Thief"})," 的第三方工具。"]}),`
`,(0,r.jsx)(i.li,{children:"这需要一个基于 EZSP 的 Zigbee USB 适配器。"}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(i.h4,{id:"使用-zigbee-遥控器恢复出厂设置",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-zigbee-遥控器恢复出厂设置",children:"#"}),"使用 Zigbee 遥控器恢复出厂设置"]}),(0,r.jsx)(i.p,{children:"图标或按钮名称可能因遥控器的代次而异。用于重置的遥控器不必与您之前的网桥配对。"}),(0,r.jsxs)(i.details,{children:[`
`,(0,r.jsx)(i.summary,{children:"使用遥控器重置："}),(0,r.jsxs)(i.ol,{children:[`
`,(0,r.jsxs)(i.li,{children:[`确定稍后将用于执行重置的按钮（取决于遥控器的品牌）：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Philips Hue Dimmer Switch"}),`：
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["使用 ",(0,r.jsx)(i.strong,{children:"(I)/(ON)"})," 和 ",(0,r.jsx)(i.strong,{children:"(O)/(OFF)"})," 按钮。"]}),`
`,(0,r.jsx)(i.li,{children:"按钮标签或图标可能因 Hue 遥控器的代次而异。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Lutron Connected Bulb Remote："}),`
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["使用 ",(0,r.jsx)(i.strong,{children:"第 2 个（向上箭头）"})," 和 ",(0,r.jsx)(i.strong,{children:"第 4 个（关灯）"})," 按钮。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`打开您要重置的 Hue 灯泡。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"重要的是灯泡是_刚刚_通电的。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(i.li,{children:"将遥控器靠近灯泡，距离小于 10 厘米（约 4 英寸）。"}),`
`,(0,r.jsxs)(i.li,{children:[`同时按住第一步中确定的两个按钮，并在灯泡开始闪烁后继续保持按住。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsx)(i.li,{children:"预计在灯泡闪烁期间需要再按住按钮约 10 秒钟。"}),`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Lutron Connected Bulb Remote："})," 遥控器上的绿色 LED 也应开始缓慢闪烁。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`灯泡熄灭后，松开两个按钮。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:[(0,r.jsx)(i.strong,{children:"Lutron Connected Bulb Remote："})," 当遥控器上的绿色 LED 停止闪烁后，您可以松开按钮。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(i.li,{children:[`灯泡会立即重新亮起，表示恢复出厂设置已完成。
`,(0,r.jsxs)(i.ul,{children:[`
`,(0,r.jsxs)(i.li,{children:["此时灯泡已准备好按照",(0,r.jsx)(i.a,{href:"#adding-devices",children:"添加设备"}),"的正常步骤与 ZHA 配对。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsx)(i.p,{children:`:::tip
Philips Hue Dimmer Switch 遥控器左上角的绿灯亮起，表示您的灯泡已成功重置为出厂默认设置。`}),`
`]}),`
`,(0,r.jsx)(i.p,{children:"如果您无法使用上述方法重置灯泡，请将其从 Hue Bridge 中移除（如果它已被 Hue Bridge 重新发现），然后再次尝试该过程。"}),`
`,(0,r.jsxs)(i.h3,{id:"zha-在-home-assistant-或-home-assistant-container-中的启动问题",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zha-在-home-assistant-或-home-assistant-container-中的启动问题",children:"#"}),"ZHA 在 Home Assistant 或 Home Assistant Container 中的启动问题"]}),`
`,(0,r.jsx)(i.p,{children:"在 Linux 主机上，ZHA 可能会在 Home Assistant 启动或重启时无法启动，因为 Zigbee USB 设备被主机的 modemmanager 服务占用了。要解决此问题，请在主机系统上禁用 modemmanager。"}),`
`,(0,r.jsx)(i.p,{children:"要从 Debian/Ubuntu 主机上移除 modemmanager，请运行以下命令："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(i.code,{children:(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:" apt-get"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:" purge"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string)"},children:" modemmanager"})]})})})}),`
`,(0,r.jsxs)(i.h3,{id:"无法连接-usb-设备且正在使用-docker",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接-usb-设备且正在使用-docker",children:"#"}),"无法连接 USB 设备且正在使用 Docker"]}),`
`,(0,r.jsx)(i.p,{children:"如果您正在使用 Docker 且无法连接，很可能需要将设备从主机转发到 Docker 实例。这可以通过在启动字符串末尾添加设备映射来实现，或者最好使用 Docker compose。"}),`
`,(0,r.jsxs)(i.h4,{id:"docker-compose",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-compose",children:"#"}),"Docker Compose"]}),`
`,(0,r.jsxs)(i.p,{children:["为您的平台安装 Docker-Compose（Linux - ",(0,r.jsx)(i.code,{children:"sudo apt-get install docker-compose"}),"）。"]}),`
`,(0,r.jsxs)(i.p,{children:["使用以下数据创建一个 ",(0,r.jsx)(i.code,{children:"docker-compose.yml"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(i.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(i.code,{children:[(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"version"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '2'"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"services"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"  homeassistant"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"    # customizable name"})}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    container_name"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" home-assistant"})]}),`
`,(0,r.jsx)(i.span,{className:"line"}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"    # must be image for your platform, this is the rpi3 variant"})}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant/raspberrypi3-homeassistant"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    volumes"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"<DIRECTORY HOLDING HOME ASSISTANT CONFIG FILES>:/config"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/etc/localtime:/etc/localtime:ro"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    devices"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(i.span,{className:"line",children:(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-comment)"},children:"      # your usb device forwarding to the docker image"})}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/dev/ttyUSB0:/dev/ttyUSB0"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    restart"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" always"})]}),`
`,(0,r.jsxs)(i.span,{className:"line",children:[(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:"    network_mode"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(i.span,{style:{color:"var(--shiki-token-string-expression)"},children:" host"})]})]})})}),`
`,(0,r.jsxs)(i.h3,{id:"ezsp-错误及其他日志消息",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ezsp-错误及其他日志消息",children:"#"}),"EZSP 错误及其他日志消息"]}),`
`,(0,r.jsxs)(i.h4,{id:"ncp-进入失败状态",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ncp-进入失败状态",children:"#"}),"NCP 进入失败状态"]}),`
`,(0,r.jsxs)(i.p,{children:["当您在正常运行期间的日志中看到 ",(0,r.jsx)(i.code,{children:"NCP entered failed state. Requesting APP controller restart"})," 时，表示 ZHA 与 Silabs EmberZNet Zigbee 协调器的串行接口之间的通信中断了。"]}),`
`,(0,r.jsx)(i.p,{children:"Silicon Labs EmberZNet Zigbee 协调器适配器所使用的 EZSP（EmberZNet Serial Protocol）接口需要与串行端口保持稳定的连接。因此，不建议通过 Wi-Fi、WAN 或 VPN 进行连接。"}),`
`,(0,r.jsxs)(i.h3,{id:"zigbee-30-支持",children:[(0,r.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#zigbee-30-支持",children:"#"}),"Zigbee 3.0 支持"]}),`
`,(0,r.jsx)(i.p,{children:"某些协调器可能不支持具备 Zigbee 3.0 能力的固件，但它们仍然可以完全正常工作，并具备满足您需求的所有功能。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(i.p,{children:`
此类固件是否提供由硬件制造商决定。如果您的协调器出厂时带有较旧的固件版本，您或许可以手动升级固件。`})})]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,r.jsx)(i,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzha.md"]={toc:[{id:"简介",text:"简介",depth:2},{id:"配置要求",text:"配置要求",depth:2},{id:"配置",text:"配置",depth:2},{id:"zigate-或-sonoff-zbbridge-设备",text:"ZiGate 或 Sonoff ZBBridge 设备",depth:3},{id:"全局选项",text:"全局选项",depth:3},{id:"关于网络信息",text:"关于网络信息",depth:3},{id:"检查-zigbee-网络的健康状况",text:"检查 Zigbee 网络的健康状况",depth:3},{id:"定义要使用的-zigbee-信道",text:"定义要使用的 Zigbee 信道",depth:3},{id:"更改-zigbee-信道",text:"更改 Zigbee 信道",depth:4},{id:"zigbee-信道故障排除",text:"Zigbee 信道故障排除",depth:4},{id:"修改设备类型",text:"修改设备类型",depth:3},{id:"zigbee-设备固件的-ota-更新",text:"Zigbee 设备固件的 OTA 更新",depth:3},{id:"高级-ota-配置",text:"高级 OTA 配置",depth:4},{id:"添加设备",text:"添加设备",depth:2},{id:"devices-with-several-outputs",text:"Devices with several outputs",depth:3},{id:"adding-green-power-devices",text:"Adding Green Power devices",depth:3},{id:"通过-usb-或-zeroconf-发现",text:"通过 USB 或 Zeroconf 发现",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"zigbee-群组和设备绑定",text:"Zigbee 群组和设备绑定",depth:2},{id:"群组",text:"群组",depth:3},{id:"创建-zigbee-群组",text:"创建 Zigbee 群组",depth:4},{id:"绑定",text:"绑定",depth:3},{id:"管理-zigbee-设备的绑定",text:"管理 Zigbee 设备的绑定",depth:4},{id:"备份和迁移",text:"备份和迁移",depth:2},{id:"在-zha-内迁移到新的-zigbee-适配器",text:"在 ZHA 内迁移到新的 Zigbee 适配器",depth:3},{id:"前提条件",text:"前提条件",depth:4},{id:"故障排除",text:"故障排除",depth:2},{id:"限制",text:"限制",depth:3},{id:"了解哪些设备受支持",text:"了解哪些设备受支持",depth:3},{id:"如何添加对新设备和支持不佳设备的支持",text:"如何添加对新设备和支持不佳设备的支持",depth:3},{id:"zha-设备处理器",text:"ZHA 设备处理器",depth:4},{id:"zigbee-干扰避免和网络范围覆盖优化",text:"Zigbee 干扰避免和网络范围/覆盖优化",depth:3},{id:"优化-zigbee-协调器无线硬件的措施",text:"优化 Zigbee 协调器无线硬件的措施",depth:4},{id:"避免或规避-emiemfrmi-干扰的措施",text:"避免或规避 EMI/EMF/RMI 干扰的措施",depth:4},{id:"通过-ota-升级-zigbee-设备固件的问题",text:"通过 OTA 升级 Zigbee 设备固件的问题",depth:3},{id:"zigbee-网络拓扑和设备链路的可视化",text:"Zigbee 网络拓扑和设备链路的可视化",depth:3},{id:"为什么-zigbee-网络拓扑图中会缺少一些链路",text:"为什么 Zigbee 网络拓扑图中会缺少一些链路",depth:4},{id:"如何解读-rssi-和-lqi-值",text:"如何解读 RSSI 和 LQI 值",depth:4},{id:"报告问题",text:"报告问题",depth:3},{id:"调试日志",text:"调试日志",depth:3},{id:"添加之前已绑定到其他网桥的-philips-hue-灯泡",text:"添加之前已绑定到其他网桥的 Philips Hue 灯泡",depth:3},{id:"使用-zigbee-遥控器恢复出厂设置",text:"使用 Zigbee 遥控器恢复出厂设置",depth:4},{id:"zha-在-home-assistant-或-home-assistant-container-中的启动问题",text:"ZHA 在 Home Assistant 或 Home Assistant Container 中的启动问题",depth:3},{id:"无法连接-usb-设备且正在使用-docker",text:"无法连接 USB 设备且正在使用 Docker",depth:3},{id:"docker-compose",text:"Docker Compose",depth:4},{id:"ezsp-错误及其他日志消息",text:"EZSP 错误及其他日志消息",depth:3},{id:"ncp-进入失败状态",text:"NCP 进入失败状态",depth:4},{id:"zigbee-30-支持",text:"Zigbee 3.0 支持",depth:3}],title:"Zigbee Home Automation",headingTitle:"Zigbee Home Automation",frontmatter:{title:"Zigbee Home Automation",ha_release:.44,featured:!0,ha_domain:"zha",related:[{docs:"/connectivity/zigbee/"},{title:"关于 Zigbee"}],ha_integration_type:"hub",ha_category:["Wireless protocols"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@dmulcahey","@adminiuga","@puddly","@TheJulianJES"],ha_platforms:["alarm_control_panel","binary_sensor","button","climate","cover","device_tracker","diagnostics","event","fan","infrared","light","lock","number","select","sensor","siren","switch","update","valve"],description:"关于如何在 Home Assistant 中集成你的 Zigbee Home Automation（ZHA）设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成你的 Zigbee Home Automation（ZHA）设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(i,{},{default:d})}}]);