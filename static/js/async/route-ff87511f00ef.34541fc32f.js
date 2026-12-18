"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gl"],{CMN(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"fritzbox-tools",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fritzbox-tools",children:"#"}),"FRITZ!Box Tools"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"FRITZ!Box Tools"})," 集成 集成允许您控制 ",(0,i.jsx)(s.a,{href:"https://en.fritz.com/products/fritzbox/",rel:"noopener noreferrer",target:"_blank",children:"FRITZ!Box"})," 路由器（由 FRITZ!，原 AVM 出品），并对已连接的网络设备进行在场检测。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 支持以下设备系列："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"FRITZ!Box 路由器"}),"（4xx0、5xx0、6xx0、7xx0）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"FRITZ!Repeater"}),"（600、1200/AX、2400、3000/AX）"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(l.P,{type:"important",title:"Important",children:[(0,i.jsxs)(s.p,{children:[`
FRITZ!Box 需要在 `,(0,i.jsx)(s.strong,{children:"Home Network"})," > ",(0,i.jsx)(s.strong,{children:"Network"})," > ",(0,i.jsx)(s.strong,{children:"Network settings"})," > ",(0,i.jsx)(s.strong,{children:"Access Settings in the Home Network"})," 下同时启用 TR-064（",(0,i.jsx)(s.em,{children:"Permit access for apps"}),"）和 UPnP（",(0,i.jsx)(s.em,{children:"Transmit status information over UPnP"}),"）协议，Home Assistant 才能登录并读取设备信息。"]}),(0,i.jsxs)(s.p,{children:["要使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/fritz.dial/index.html",children:"dial"})," 动作，还必须在 ",(0,i.jsx)(s.strong,{children:"Telephony"})," > ",(0,i.jsx)(s.strong,{children:"Calls"})," > ",(0,i.jsx)(s.strong,{children:"Click to Dial"})," 下启用 FRITZ!Box 的点击拨号服务。"]})]}),`
`,(0,i.jsxs)(s.h3,{id:"凭据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#凭据",children:"#"}),"凭据"]}),`
`,(0,i.jsxs)(s.h4,{id:"fritzbox",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fritzbox",children:"#"}),"FRITZ!Box"]}),`
`,(0,i.jsxs)(s.p,{children:["建议创建一个单独的用户来将 Home Assistant 连接到您的 FRITZ!Box。要创建用户，请在 FRITZ!Box 中前往 ",(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Users"})," > ",(0,i.jsx)(s.strong,{children:"Users"})," > ",(0,i.jsx)(s.strong,{children:"Add User"}),"。请确保该用户拥有 ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Settings"})," 权限。"]}),`
`,(0,i.jsxs)(l.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
如果您仍想使用预定义用户，从 FRITZ!OS 7.24 开始，如果您没有自行设置用户名，FRITZ!Box 会为管理员用户创建一个随机用户名。登录 FRITZ!Box 后，可在 `,(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Users"})," > ",(0,i.jsx)(s.strong,{children:"Users"})," 中找到。该用户名以 ",(0,i.jsx)(s.code,{children:"fritz"})," 开头，后跟四个随机数字。右侧属性中会显示 ",(0,i.jsx)(s.code,{children:"created automatically"}),"。在 FRITZ!OS 7.24 之前，默认用户名为 ",(0,i.jsx)(s.code,{children:"admin"}),"。"]}),(0,i.jsxs)(s.p,{children:["FRITZ!Powerline 设备不会验证 ",(0,i.jsx)(s.strong,{children:"Username"})," 值。只检查 ",(0,i.jsx)(s.strong,{children:"Password"})," 值，因此您可以在 ",(0,i.jsx)(s.strong,{children:"Username"})," 中输入任意值。"]})]}),`
`,(0,i.jsxs)(s.h4,{id:"fritzrepeater",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fritzrepeater",children:"#"}),"FRITZ!Repeater"]}),`
`,(0,i.jsxs)(s.p,{children:["建议为 FRITZ!Repeater 设置密码。前往 ",(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"Password"}),"，选择 ",(0,i.jsx)(s.strong,{children:"Login with the FRITZ!Repeater password"}),"，并设置密码。使用此设置时 FRITZ!Repeater 不使用用户名，因此您可以在 ",(0,i.jsx)(s.strong,{children:"Username"})," 中输入任意值。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
在 FRITZ!OS 8.50 之前，当在 `,(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"Password"})," 下选择了 ",(0,i.jsx)(s.strong,{children:"Login without password (not recommended, unprotected)"})," 时，FRITZ!Repeater 会接受任何凭据进行 API 调用。即使 FRITZ!Repeater 的网页界面受 mesh 主设备的凭据保护，情况也是如此。从 FRITZ!OS 8.50 开始，选择此选项时 FRITZ!Repeater 会阻止 API 访问。我们建议改用 ",(0,i.jsx)(s.strong,{children:"Login with the FRITZ!Repeater password"}),"。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 FRITZ!Box Tools hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fritz",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=fritz",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Tools"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：您的 FRITZ!Box 路由器的主机名或 IP 地址。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：用于连接 FRITZ!Box 路由器的端口。留空以使用默认端口。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：Home Assistant 用于连接 FRITZ!Box 的用户名（",(0,i.jsxs)(s.em,{children:["参见",(0,i.jsx)(s.a,{href:"#credentials",children:"凭据"})]}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：用于将 Home Assistant 连接到 FRITZ!Box 的用户密码（",(0,i.jsxs)(s.em,{children:["参见",(0,i.jsx)(s.a,{href:"#credentials",children:"凭据"})]}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Uses an SSL certificate"})}),"：连接 FRITZ!Box 路由器时是否使用 SSL 加密。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Enable network device tracking"})}),"：是否启用或禁用网络设备跟踪功能。禁用时，所有与网络设备相关的实体（",(0,i.jsx)(s.em,{children:"家长控制开关、设备跟踪器和 WoL 按钮"}),"）也将被移除或不创建。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(s.p,{children:"要为 FRITZ!Box Tools 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果配置了多个 FRITZ!Box Tools 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Consider home"})}),"：将已断开连接的设备视为“不在家”之前所需经过的秒数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Enable old discovery method"})}),"：在某些场景下需要启用，例如不支持 mesh 的网络（",(0,i.jsx)(s.em,{children:"FritzOS <= 6.x"}),"）、混合品牌的网络设备或 LAN 交换机。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Enable network device tracking"})}),"：是否启用或禁用网络设备跟踪功能。禁用时，所有与网络设备相关的实体（",(0,i.jsx)(s.em,{children:"家长控制开关、设备跟踪器和 WoL 按钮"}),"）也将被移除或不创建。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"FRITZ!Box Tools 集成提供以下主要功能："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备跟踪器"})," - 通过查看已连接的设备进行在场检测。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"二进制传感器"})," - 连接状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Image"})," - 访客 Wi-Fi 的二维码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Button"})," - 重启、重新连接、固件更新。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"传感器"})," - 外部 IP 地址、运行时间、CPU 温度、网络监控器和链路传感器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Switch"})," - 呼叫转移、端口转发、家长控制和 Wi-Fi 网络。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"更新"})," - 设备的固件状态。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"此集成每 30 秒从 FRITZ!Box 路由器获取一次数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"附加信息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附加信息",children:"#"}),"附加信息"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
从 FRITZ!Box 已知设备列表中移除的网络设备也会从 Home Assistant 中移除，包括其`,(0,i.jsx)(s.a,{href:"#device-tracker",children:"设备跟踪器"}),"和",(0,i.jsx)(s.a,{href:"#parental-control-switches",children:"家长控制开关"}),"实体。在家庭网络中，只有当您在 FRITZ!Box 中手动移除设备时才会发生这种情况。在访客网络中，FRITZ!Box 会在设备断开连接时立即将其移除。要保留访客设备，请在 FRITZ!Box 中的 ",(0,i.jsx)(s.strong,{children:"Home Network"})," > ",(0,i.jsx)(s.strong,{children:"Network"})," > ",(0,i.jsx)(s.strong,{children:"Network Connections"})," 下对其进行自定义，例如为其指定一个自定义名称。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"家长控制开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家长控制开关",children:"#"}),"家长控制开关"]}),`
`,(0,i.jsxs)(s.p,{children:["家长控制 switches 开关可用于启用和禁用单个设备的互联网访问。您还可以在 FRITZ!Box 的界面中，在 ",(0,i.jsx)(s.strong,{children:"Internet"})," > ",(0,i.jsx)(s.strong,{children:"Filters"})," > ",(0,i.jsx)(s.strong,{children:"Parental Controls"})," > ",(0,i.jsx)(s.strong,{children:"Device Block"})," 下查看各设备当前的阻止状态。"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备跟踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备跟踪器",children:"#"}),"设备跟踪器"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意"}),"：如果您不想自动跟踪新检测到的设备，请禁用 集成 集成系统选项 ",(0,i.jsx)(s.code,{children:"Enable new added entities"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"链路传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#链路传感器",children:"#"}),"链路传感器"]}),`
`,(0,i.jsx)(s.p,{children:"对于每个已连接的设备，该集成可以创建显示设备如何连接到您的网络的 传感器 传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Signal strength"}),"：设备连接到的 FRITZ!Box 或 mesh 中继器所接收到的 Wi-Fi 信号强度（单位为 dBm）。仅适用于 Wi-Fi 设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Download link rate"})," 和 ",(0,i.jsx)(s.strong,{children:"Upload link rate"}),"：设备与 FRITZ!Box 之间的当前链路速度，默认单位为 Mbit/s。仅适用于 Wi-Fi 设备。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Max download link rate"})," 和 ",(0,i.jsx)(s.strong,{children:"Max upload link rate"}),"：连接所支持的最高链路速度，默认单位为 Mbit/s。适用于 Wi-Fi 和 LAN 设备。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["这些是诊断类传感器，",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。只有当您的 FRITZ!Box 提供 mesh 信息时才会创建它们。如果您的 FRITZ!Box 不支持 mesh，或者您使用",(0,i.jsx)(s.a,{href:"#enable-old-discovery-method",children:"旧发现方法"}),"，则不会创建这些传感器。当设备断开连接时，其链路传感器将显示为未知。"]}),`
`,(0,i.jsxs)(s.h3,{id:"端口转发开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#端口转发开关",children:"#"}),"端口转发开关"]}),`
`,(0,i.jsx)(s.p,{children:"出于安全原因，FRITZ! 实现了仅允许从规则所涉及的主机启用/禁用端口转发规则的功能。因此，此集成只会为以您的 Home Assistant 主机为目标地址的规则创建实体。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意 1"}),"：在您的 FRITZ!Box 中的 ",(0,i.jsx)(s.strong,{children:"Internet"})," > ",(0,i.jsx)(s.strong,{children:"Permit Access"})," 下，为运行 HA 的设备启用 ",(0,i.jsx)(s.code,{children:"Permit independent port sharing for this device"})," 设置。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意 2"}),"：仅当您拥有独立的 IPv4 地址时才有效（",(0,i.jsx)(s.em,{children:"DS-Lite 下无法使用"}),"）"]}),`
`,(0,i.jsxs)(s.h3,{id:"wifi-开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wifi-开关",children:"#"}),"WiFi 开关"]}),`
`,(0,i.jsx)(s.p,{children:"会为 FRITZ!Box 提供服务的每个 SSID 创建 WiFi switches 开关。借助这些开关，可以启用和停用每个单独的 SSID。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意 1"}),"：在 mesh 设置中，WiFi 设置会被每个 mesh 中继器采用（",(0,i.jsx)(s.em,{children:(0,i.jsx)(s.strong,{children:"Home Network > Mesh > Mesh Settings > Automatically Adopting Settings from the Mesh"})}),"）"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意 2"}),"：对于 mesh 中继器，这些开关默认处于禁用状态，但可以启用。当您的 mesh 基于 mesh 主设备与 mesh 中继器之间的 WiFi 连接时，也不会为 mesh 中继器创建 WiFi 开关。"]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化和脚本示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本示例",children:"#"}),"自动化和脚本示例"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(s.p,{children:"您可以将 FRITZ!Box Tools 集成用于各种智能家居场景，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"夜间自动重新连接互联网"}),"：安排 FRITZ!Box 的重新连接或重启，以刷新您的外部 IP 地址或解决连接问题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"启用访客 Wi-Fi 时将 Wi-Fi 凭据发送到您的手机"}),"：在开启访客网络时，自动发送包含访客 Wi-Fi 密码的通知。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"控制孩子设备的互联网访问"}),"：使用家长控制开关在设定的时间启用或禁用特定设备的互联网访问。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"监控谁在家"}),"：基于已连接的设备跟踪在场情况，并在人们到达或离开时触发自动化。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"监控网络健康状况"}),"：在 FRITZ!Box 离线时收到警报，或监控网络统计信息和设备状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"自动化端口转发"}),"：根据远程访问或安全需要，启用或禁用 Home Assistant 主机的端口转发规则。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些帮助您入门的自动化和脚本示例："}),`
`,(0,i.jsxs)(s.h3,{id:"脚本重新连接--获取新-ip",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本重新连接--获取新-ip",children:"#"}),"脚本：重新连接 / 获取新 IP"]}),`
`,(0,i.jsxs)(s.p,{children:["以下 脚本 脚本可用于轻松向您的界面添加一个重新连接按钮。如果您想重启 FRITZ!Box，可以改用 ",(0,i.jsx)(s.code,{children:"fritz.reboot"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"fritz_box_reconnect"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Reconnect FRITZ!Box"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.press"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.fritzbox_7530_reconnect"})]}),`
`,(0,i.jsx)(s.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化每晚重新连接--获取新-ip",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每晚重新连接--获取新-ip",children:"#"}),"自动化：每晚重新连接 / 获取新 IP"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Reconnect FRITZ!Box"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      at"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "05:00:00"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.press"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" button.fritzbox_7530_reconnect"})]}),`
`,(0,i.jsx)(s.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化创建访客-wi-fi-时向手机发送包含-wi-fi-凭据的通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化创建访客-wi-fi-时向手机发送包含-wi-fi-凭据的通知",children:"#"}),"自动化：创建访客 Wi-Fi 时向手机发送包含 Wi-Fi 凭据的通知"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Guests Wi-Fi Turned On -> Send Password To Phone"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.fritzbox_7530_wifi_myssid"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Guest Wi-Fi is enabled"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Password: ..."'})]}),`
`,(0,i.jsx)(s.span,{className:"line"})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.p,{children:["无论如何，在报告问题时，请启用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#enabling-debug-logging",children:"调试日志记录"}),"，重启集成，一旦问题再次出现，立即停止调试日志记录（",(0,i.jsx)(s.em,{children:"调试日志文件将自动开始下载"}),"）。此外，",(0,i.jsx)(s.em,{children:"如果仍然可能"}),"，请同时下载",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"诊断数据"}),"。如果您已收集了调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,i.jsxs)(s.h3,{id:"fritzrepeater-的身份验证失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#fritzrepeater-的身份验证失败",children:"#"}),"FRITZ!Repeater 的身份验证失败"]}),`
`,(0,i.jsxs)(s.p,{children:["某些搭载较新 FRITZ!OS 版本的 FRITZ!Repeater 型号使用其自己的用户进行应用访问。如果在中继器固件更新后 Home Assistant 报告身份验证错误，请登录中继器的网页界面，并前往 ",(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Users"})," > ",(0,i.jsx)(s.strong,{children:"Users"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["在中继器上为 Home Assistant 创建一个专用用户，或在集成中使用现有的本地中继器用户（",(0,i.jsxs)(s.em,{children:["详情请参见上文",(0,i.jsx)(s.a,{href:"#credentials",children:"凭据"}),"部分"]}),"）。在 mesh 设置中，不要假定主 FRITZ!Box 上的用户在中继器上也可用。"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备在场检测未按预期工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备在场检测未按预期工作",children:"#"}),"设备在场检测未按预期工作"]}),`
`,(0,i.jsx)(s.p,{children:"检查是否属于以下情况之一："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["您看到某个设备仍显示为在场，即使它已离线或断开连接的时间超过了配置的 ",(0,i.jsx)(s.a,{href:"#consider-home",children:"consider home"})," 秒数。"]}),`
`,(0,i.jsxs)(s.li,{children:["您使用了除 Fritz!Repeater 或其他 FRITZ! 组件之外的其他网络设备（如网络交换机或 Wi-Fi 接入点），但未在家庭网络中配置为 ",(0,i.jsx)(s.a,{href:"https://en.fritz.com/service/knowledge-base/dok/FRITZ-Box-7590/3329_Mesh-with-FRITZ/",rel:"noopener noreferrer",target:"_blank",children:"mesh"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果上述情况之一适用于您的设置，请尝试在",(0,i.jsx)(s.a,{href:"#integration-options",children:"集成选项"}),"中",(0,i.jsx)(s.a,{href:"#enable-old-discovery-method",children:"启用旧发现方法"}),"。这可能会解决该问题。"]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您不再使用单独创建的 FRITZ!Box 用户，请在 FRITZ!Box 中的 ",(0,i.jsx)(s.strong,{children:"System"})," > ",(0,i.jsx)(s.strong,{children:"FRITZ!Box Users"})," > ",(0,i.jsx)(s.strong,{children:"Users"})," 下将其移除。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ffritz.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"凭据",text:"凭据",depth:3},{id:"fritzbox",text:"FRITZ!Box",depth:4},{id:"fritzrepeater",text:"FRITZ!Repeater",depth:4},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"附加信息",text:"附加信息",depth:2},{id:"家长控制开关",text:"家长控制开关",depth:3},{id:"设备跟踪器",text:"设备跟踪器",depth:3},{id:"链路传感器",text:"链路传感器",depth:3},{id:"端口转发开关",text:"端口转发开关",depth:3},{id:"wifi-开关",text:"WiFi 开关",depth:3},{id:"自动化和脚本示例",text:"自动化和脚本示例",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"脚本重新连接--获取新-ip",text:"脚本：重新连接 / 获取新 IP",depth:3},{id:"自动化每晚重新连接--获取新-ip",text:"自动化：每晚重新连接 / 获取新 IP",depth:3},{id:"自动化创建访客-wi-fi-时向手机发送包含-wi-fi-凭据的通知",text:"自动化：创建访客 Wi-Fi 时向手机发送包含 Wi-Fi 凭据的通知",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"fritzrepeater-的身份验证失败",text:"FRITZ!Repeater 的身份验证失败",depth:3},{id:"设备在场检测未按预期工作",text:"设备在场检测未按预期工作",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"FRITZ!Box Tools",headingTitle:"FRITZ!Box Tools",frontmatter:{title:"FRITZ!Box Tools",ha_release:.1,ha_domain:"fritz",related:[{docs:"/docs/configuration/customizing-entities/#disabling-or-enabling-an-entity"},{title:"启用或禁用实体"}],ha_integration_type:"hub",ha_category:["Routers & network","Network presence"],ha_iot_class:"Local Polling",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@AaronDavidSchneider","@chemelli74","@mib1185"],ha_platforms:["binary_sensor","button","device_tracker","diagnostics","image","sensor","switch","update"],description:"将 FRITZ!Box 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 FRITZ!Box 路由器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);