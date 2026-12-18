"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1x"],{lKP(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Velbus"})," 集成 集成用于控制 ",(0,r.jsx)(e.a,{href:"https://www.velbus.eu/?lang=en",rel:"noopener noreferrer",target:"_blank",children:"Velbus"})," 模块。它可以通过 Velbus USB 接口、Velbus TCP/IP 网关或 ",(0,r.jsx)(e.a,{href:"https://github.com/velbus/velbus-manager",rel:"noopener noreferrer",target:"_blank",children:"Velbus Manager"})," 进行连接。"]}),`
`,(0,r.jsxs)(e.p,{children:["要使用 Velbus 集成，您需要在总线上有 Velbus 模块，并拥有上述接口之一。Velbus Manager 本身通过 USB 或 TCP/IP 连接到总线，而 Home Assistant 则连接到 Velbus Manager。在 Home Assistant OS 上，您可以通过 ",(0,r.jsx)(e.a,{href:"https://github.com/cereal2nd/hassio-velbus-manager",rel:"noopener noreferrer",target:"_blank",children:"Velbus Manager 应用"})," 运行它。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Velbus hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=velbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=velbus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Velbus"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置参数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置参数",children:"#"}),"配置参数"]}),`
`,(0,r.jsx)(e.p,{children:"在设置过程中，您需要选择 Home Assistant 如何连接到总线："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"USB"}),`
`,(0,r.jsx)(e.li,{children:"通过网络连接（Velbus TCP/IP 网关）"}),`
`,(0,r.jsx)(e.li,{children:"通过 Velbus Manager"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"USB 和网络设置会运行连接测试。Velbus Manager 在 API 连接成功后添加。如果设置成功，该集成将被添加到 Home Assistant。"}),`
`,(0,r.jsxs)(e.h3,{id:"usb",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#usb",children:"#"}),"USB"]}),`
`,(0,r.jsxs)(e.p,{children:[`USB 连接是一种连接 Velbus 总线的方式。您需要一个 Velbus USB 接口来连接到总线。USB 接口连接到 Home Assistant 设备的 USB 端口。
接口的 USB 设备会被自动检测并显示在列表中。
从列表中选择正确的 USB 接口，然后选择 `,(0,r.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"随后会进行连接测试以确保连接正常工作，如果连接正常，该集成将被添加到 Home Assistant。"}),`
`,(0,r.jsxs)(e.h3,{id:"tcpip",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tcpip",children:"#"}),"TCP/IP"]}),`
`,(0,r.jsx)(e.p,{children:"当 Home Assistant 直接连接到网络上的 Velbus TCP/IP 网关时使用此方式（例如 VelServ、velbus-tcp 或带有 Velbus TCP 服务的 Signum）。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"tls"})}),"：当 Velbus TCP/IP 网关需要安全连接时启用 TLS（Signum 通常如此）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"host"})}),"：Velbus TCP/IP 网关的 IP 地址或主机名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"port"})}),"：Velbus 网关的 TCP 端口（通常为 27015 或 6000，取决于产品）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"password"})}),"：网关密码（如果设备使用 Velbus TCP 身份验证）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例signum",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例signum",children:"#"}),"示例：signum"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"tls: 是"}),`
`,(0,r.jsx)(e.li,{children:"host: 您的 signum IP 地址"}),`
`,(0,r.jsx)(e.li,{children:"port: 27015"}),`
`,(0,r.jsx)(e.li,{children:"password: 您的 signum 密码（如果已配置）"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例velser",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例velser",children:"#"}),"示例：velser"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"tls: 否"}),`
`,(0,r.jsx)(e.li,{children:"host: 您的 velser IP 地址"}),`
`,(0,r.jsx)(e.li,{children:"port: 6000"}),`
`,(0,r.jsx)(e.li,{children:"password: 留空"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例其他主机上的-tcp-网关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例其他主机上的-tcp-网关",children:"#"}),"示例：其他主机上的 TCP 网关"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"tls: 取决于您的网关"}),`
`,(0,r.jsx)(e.li,{children:"host: 运行 TCP 网关的机器的 IP 地址"}),`
`,(0,r.jsx)(e.li,{children:"port: 如果保持默认值则为 27015"}),`
`,(0,r.jsx)(e.li,{children:"password: 除非在网关上已配置，否则留空"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"velbus-manager",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#velbus-manager",children:"#"}),"Velbus Manager"]}),`
`,(0,r.jsx)(e.p,{children:"Velbus Manager 通过 HTTP（REST API v2 和 WebSocket）公开安装。Home Assistant 使用此方式而非 Velbus TCP 线路协议。请先在 Manager UI 中配置总线网关（USB 或 TCP），然后再添加 Velbus 集成。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"host"})}),"：Velbus Manager 可访问的主机名或 IP 地址。在 Home Assistant OS 上，默认建议的主机为 ",(0,r.jsx)(e.code,{children:"manager"}),"，它会在 Supervisor 内部网络上解析。对于与 Manager 在同一台机器上的原生 Home Assistant Core 安装，请使用 ",(0,r.jsx)(e.code,{children:"127.0.0.1"})," 或主机的局域网地址。对于 Home Assistant Container 或 Docker，请使用主机网关 IP、Manager 容器主机名或 Home Assistant 容器可访问的其他地址；",(0,r.jsx)(e.code,{children:"127.0.0.1"})," 指向容器本身，而不是主机。对于远程 Manager 实例，请使用其主机名或 IP 地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"port"})}),"：Velbus Manager HTTP 端口（默认 ",(0,r.jsx)(e.code,{children:"4201"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"access_token"})}),"：当 Velbus Manager 启用身份验证时使用的 Bearer 令牌。仅当身份验证已禁用且 API 不会被不受信任的客户端访问时才留空；否则请在 Manager 中配置身份验证并在此处提供令牌。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例home-assistant-os-上的-velbus-manager-应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例home-assistant-os-上的-velbus-manager-应用",children:"#"}),"示例：Home Assistant OS 上的 Velbus Manager 应用"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["安装并启动 Velbus Manager 应用，并在 Manager UI 中配置 ",(0,r.jsx)(e.strong,{children:"总线连接"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["添加 Velbus 集成并选择 ",(0,r.jsx)(e.strong,{children:"通过 Velbus Manager"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`输入以下值：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["host: ",(0,r.jsx)(e.code,{children:"manager"})]}),`
`,(0,r.jsxs)(e.li,{children:["port: ",(0,r.jsx)(e.code,{children:"4201"})]}),`
`,(0,r.jsx)(e.li,{children:"access_token: 来自 Velbus Manager 的令牌（如果启用了身份验证）"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["您可以从应用侧边栏（ingress）中的 ",(0,r.jsx)(e.code,{children:"/velbus-ui/"})," 打开 Manager Web UI。"]}),`
`,(0,r.jsxs)(e.h4,{id:"示例同一台机器上的-velbus-managerhome-assistant-core",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例同一台机器上的-velbus-managerhome-assistant-core",children:"#"}),"示例：同一台机器上的 Velbus Manager（Home Assistant Core）"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["host: ",(0,r.jsx)(e.code,{children:"127.0.0.1"})," 或主机的局域网地址"]}),`
`,(0,r.jsxs)(e.li,{children:["port: ",(0,r.jsx)(e.code,{children:"4201"})]}),`
`,(0,r.jsx)(e.li,{children:"access_token: 仅当身份验证已禁用且 Manager 不会被不受信任的客户端访问时才留空"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例配合-home-assistant-container-的-velbus-manager",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例配合-home-assistant-container-的-velbus-manager",children:"#"}),"示例：配合 Home Assistant Container 的 Velbus Manager"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["host: 主机网关 IP、Manager 容器名称或局域网地址（不要使用 ",(0,r.jsx)(e.code,{children:"127.0.0.1"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:["port: ",(0,r.jsx)(e.code,{children:"4201"})]}),`
`,(0,r.jsx)(e.li,{children:"access_token: 如果启用了 Manager 身份验证或 API 可能从其他网络访问，请使用令牌"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果访问令牌被拒绝，Home Assistant 会提示您 ",(0,r.jsx)(e.strong,{children:"重新进行身份验证"})," 并输入新令牌。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
Velbus Manager 已经存储了模块配置（包括 VLP 数据）。可选的 VLP 上传步骤不用于 Manager 连接。`})}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"Velbus 集成支持以下功能："}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(e.p,{children:"每个继电器模块都会在 Home Assistant 中表示为一个开关实体。您可以打开和关闭该开关来控制继电器。"}),`
`,(0,r.jsxs)(e.h3,{id:"灯",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,r.jsx)(e.p,{children:`每个调光器模块都会在 Home Assistant 中表示为一个灯实体。您可以打开和关闭灯并设置亮度级别。
对于每个输入模块，都会创建一个灯实体来控制按键按钮的 LED。您可以打开和关闭 LED 并设置闪烁模式。`}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
输入模块的按键按钮 LED `,(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认是禁用的"}),"。可以在 Web 界面的 ",(0,r.jsx)(e.strong,{children:"配置"})," 页面的 ",(0,r.jsx)(e.strong,{children:"设备"})," 面板中启用它们。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(e.p,{children:"每个输入模块都会在 Home Assistant 中表示为一个二进制传感器实体。当输入激活时，二进制传感器为开启状态；当输入未激活时，为关闭状态。"}),`
`,(0,r.jsxs)(e.h3,{id:"事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,r.jsx)(e.p,{children:"每个物理 Velbus 按钮还有一个事件实体，其名称与该按钮的二进制传感器相同。事件实体记录按钮的按压方式，因此您可以在自动化中对短按或长按做出反应："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"short_press"}),"：按钮被按下并释放，且没有长按。这会在您释放按钮时记录。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"long_press"}),"：Velbus 模块报告了长按。这会在您仍按住按钮时立即记录。之后释放按钮不会记录另一次按压。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"由 Velbus 模块决定一次按压是否算作长按。您无法在 Home Assistant 中更改此设置。"}),`
`,(0,r.jsxs)(e.h3,{id:"选择",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,r.jsx)(e.p,{children:"每个支持程序的模块都会在 Home Assistant 中有一个选择实体。您可以选择要激活的程序。"}),`
`,(0,r.jsxs)(e.h3,{id:"气候",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气候",children:"#"}),"气候"]}),`
`,(0,r.jsx)(e.p,{children:"每个支持恒温器功能的模块都会在 Home Assistant 中表示为一个气候实体。您可以设置目标温度、模式（制热/制冷）和预设模式（离家/舒适/节能/在家）。"}),`
`,(0,r.jsxs)(e.h3,{id:"遮帘",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遮帘",children:"#"}),"遮帘"]}),`
`,(0,r.jsx)(e.p,{children:"每个百叶窗模块都会在 Home Assistant 中表示为一个遮帘实体。您可以打开和关闭百叶窗，如果模块支持，还可以设置百叶窗的位置。"}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"每个输入模块都会在 Home Assistant 中有一个按钮实体，用于触发按钮按压事件。这可用于从 Home Assistant 触发 Velbus 动作。"}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:`一些模块公开可在 Home Assistant 中使用的传感器。
已知并已实现的传感器包括：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"能耗传感器：kWh"}),`
`,(0,r.jsx)(e.li,{children:"温度传感器：°C"}),`
`,(0,r.jsx)(e.li,{children:"光照度传感器：Lux"}),`
`,(0,r.jsx)(e.li,{children:"PSU 电压传感器：电压"}),`
`,(0,r.jsx)(e.li,{children:"PSU 电流传感器：安培"}),`
`,(0,r.jsx)(e.li,{children:"PSU 负载传感器：百分比"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:`模拟输入模块（VMB4AN）将有 4 个传感器实体用于读取模拟值。
VMBMETEO 模块将有多个传感器实体用于读取温度、湿度、风速、风向和降雨量。`}),`
`,(0,r.jsxs)(e.h3,{id:"vlp-文件导入",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vlp-文件导入",children:"#"}),"VLP 文件导入"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
此步骤是可选的。`})}),`
`,(0,r.jsxs)(e.p,{children:["在 USB 或 TCP/IP 设置完成后，您可以导入从 VelbusLink 导出的 Velbus VLP 配置文件。这可以减少扫描时间并改善模块检测。当您选择 ",(0,r.jsx)(e.strong,{children:"通过 Velbus Manager"})," 连接时，将跳过此步骤。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"vlp"})}),"：要导入的 VLP 文件的路径。如果未提供，则不会导入 VLP 文件，并将执行总线扫描。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您没有 VLP 文件或不想导入它，可以跳过此步骤，集成将执行总线扫描以发现已连接的模块，但已知这不如使用 VLP 文件可靠。"}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置集成",children:"#"}),"重新配置集成"]}),`
`,(0,r.jsx)(e.p,{children:"您可以按照以下步骤重新配置 Velbus 集成："}),`
`,(0,r.jsxs)(e.h2,{id:"选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(e.p,{children:"要为 Velbus 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果配置了多个 Velbus 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"vlp"})}),"：重新配置期间要导入的 VLP 文件的路径。如果未提供，则不会导入 VLP 文件，并将执行总线扫描。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(e.h3,{id:"将-velbus-按钮链接到另一个实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-velbus-按钮链接到另一个实体",children:"#"}),"将 Velbus 按钮链接到另一个实体"]}),`
`,(0,r.jsxs)(e.p,{children:["Velbus 集成 允许您将 Velbus 按钮（例如 ",(0,r.jsx)(e.a,{href:"https://www.velbus.eu/products/view/?id=416302&lang=en",rel:"noopener noreferrer",target:"_blank",children:"VMBGPOD"}),` 模块的按钮）链接到 Home Assistant 的可控制 实体。
实际的链接可以通过两条自动化规则实现。一条规则用于使用按键按钮控制设备，另一条规则用于在 实体 状态变化时更新按键按钮的 LED 状态。`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Control light living from Velbus push_button_10"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Control light living using Velbus push_button_10"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.push_button_10"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.toggle"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living"})]}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Keep status LED push_button_10 in sync to status light living"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Update LED state of push_button_10"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" or"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" and"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.led_push_button_10"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" and"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.led_push_button_10"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              state"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.toggle"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.led_push_button_10"})]}),`
`,(0,r.jsx)(e.span,{className:"line"})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"vmb7in-与能源仪表盘",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vmb7in-与能源仪表盘",children:"#"}),"VMB7IN 与能源仪表盘"]}),`
`,(0,r.jsx)(e.p,{children:"VMB7IN 传感器可以与 Home Assistant 的能源仪表盘集成，以跟踪您的公用事业消耗。"}),`
`,(0,r.jsxs)(e.p,{children:[`在某些情况下，VMB7IN 传感器不会报告计数器正在统计什么。如果计数器与能源设备相关，一切都会开箱即用。
但如果 VMB7IN 传感器是水表或燃气表，您需要在 `,(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件中进行指定。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  customize"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sensor.eau_counter"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      device_class"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" water"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"device_class"})," 属性可以有 2 个值："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"gas：如果计数器代表燃气表"}),`
`,(0,r.jsx)(e.li,{children:"water：如果计数器代表水表"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成是事件驱动的，这意味着一旦发生变化，更新就会从 Velbus 模块推送到 Home Assistant。这确保了 Home Assistant 中实体的状态始终是最新的。"}),`
`,(0,r.jsx)(e.p,{children:"对于传感器实体，Velbus 模块会定期发送更新。这些更新的间隔可以通过 VelbusLink 软件进行配置。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["该集成永远不会重新编程 Velbus 模块。所有未在 ",(0,r.jsx)(e.a,{href:"https://github.com/velbus/moduleprotocol",rel:"noopener noreferrer",target:"_blank",children:"Velbus 模块协议"})," 中实现的更改都需要通过 VelbusLink 软件完成。"]}),`
`,(0,r.jsx)(e.li,{children:"该集成不支持升级 Velbus 模块固件。这需要通过 VelbusLink 软件完成。"}),`
`,(0,r.jsx)(e.li,{children:"对于继电器模块，该集成不支持强制开/关状态。这需要通过 VelbusLink 软件完成。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(e.p,{children:"如果您在使用 Velbus 集成时遇到问题，可以启用调试日志记录以获取有关问题的更多信息。"}),`
`,(0,r.jsxs)(e.h3,{id:"常见问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您使用 VelbusLink 软件更改了 Velbus 模块的配置，您可能需要使用 ",(0,r.jsx)(e.code,{children:"velbus.clear_cache"})," 动作清除 Velbus 缓存，以确保 Home Assistant 拥有最新的配置。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您为集成使用 VLP 文件配置，请确保 VLP 文件是最新的，并且与您的 Velbus 模块配置相匹配。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"启用调试日志记录",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试日志记录",children:"#"}),"启用调试日志记录"]}),`
`,(0,r.jsxs)(e.p,{children:["要为 Velbus 集成启用调试日志记录，您可以查看 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"Home Assistant 故障排除文档"})," 以获取更多信息。"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法连接到-velbus-接口",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到-velbus-接口",children:"#"}),"无法连接到 Velbus 接口"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状无法设置-velbus",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法设置-velbus",children:"#"}),"症状：“无法设置 Velbus”"]}),`
`,(0,r.jsx)(e.p,{children:"此错误表示 Home Assistant 无法连接到 Velbus 接口。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(e.p,{children:"请尝试以下步骤："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`对于 USB 连接：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 Velbus USB 接口已正确连接到 Home Assistant 设备。"}),`
`,(0,r.jsx)(e.li,{children:"确保没有其他应用程序（如 VelbusLink）同时使用 Velbus USB 接口。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`对于 TCP/IP 连接：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 Velbus TCP/IP 接口已通电并连接到网络。"}),`
`,(0,r.jsx)(e.li,{children:"确保 IP 地址和端口号正确。"}),`
`,(0,r.jsx)(e.li,{children:"确保防火墙或网络安全设置没有阻止与 Velbus TCP/IP 接口的连接"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"模块未被检测到",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模块未被检测到",children:"#"}),"模块未被检测到"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状某些模块未被集成检测到",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状某些模块未被集成检测到",children:"#"}),"症状：“某些模块未被集成检测到”"]}),`
`,(0,r.jsx)(e.p,{children:"此问题表示某些 Velbus 模块未被 Velbus 集成检测到。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"这可能是由以下问题之一引起的："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Velbus 模块未正确连接到 Velbus 总线。"}),`
`,(0,r.jsx)(e.li,{children:"Velbus 模块未通电。"}),`
`,(0,r.jsx)(e.li,{children:"添加新模块后未执行 Velbus 总线扫描。"}),`
`,(0,r.jsx)(e.li,{children:"Velbus 模块未被 VelbusLink 软件检测到。"}),`
`,(0,r.jsx)(e.li,{children:"Velbus 集成调试日志中存在与模块检测相关的错误消息。"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"检查 VelbusLink 软件是否正确检测到所有模块。"}),`
`,(0,r.jsx)(e.li,{children:"如果 VelbusLink 软件检测到所有模块，但它们未显示在 Home Assistant 中，请提交包含调试日志、诊断信息和您的 VLP 文件的错误报告。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"Velbus 集成支持多种 Velbus 模块。以下是不完整的支持模块列表："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"VMB1RYNOS"}),`
`,(0,r.jsx)(e.li,{children:"VMBPIRM"}),`
`,(0,r.jsx)(e.li,{children:"VMBPIRC"}),`
`,(0,r.jsx)(e.li,{children:"VMBPIRO"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP4PIR"}),`
`,(0,r.jsx)(e.li,{children:"VMB1BLS"}),`
`,(0,r.jsx)(e.li,{children:"VMBDMI-R"}),`
`,(0,r.jsx)(e.li,{children:"VMBMETEO"}),`
`,(0,r.jsx)(e.li,{children:"VMB4AN"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL1"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL2"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL4"}),`
`,(0,r.jsx)(e.li,{children:"VMBELO"}),`
`,(0,r.jsx)(e.li,{children:"VMBELPIR"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP1-2"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP2-2"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP4-2"}),`
`,(0,r.jsx)(e.li,{children:"VMBGPOD-2"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP4PIR-2"}),`
`,(0,r.jsx)(e.li,{children:"VMB1RYS"}),`
`,(0,r.jsx)(e.li,{children:"VMBIN"}),`
`,(0,r.jsx)(e.li,{children:"VMB4PB"}),`
`,(0,r.jsx)(e.li,{children:"VMBDALI"}),`
`,(0,r.jsx)(e.li,{children:"VMB4RYLD-10"}),`
`,(0,r.jsx)(e.li,{children:"VMB4RYNO-10"}),`
`,(0,r.jsx)(e.li,{children:"VMB2BLE-10"}),`
`,(0,r.jsx)(e.li,{children:"VMB8DC-20"}),`
`,(0,r.jsx)(e.li,{children:"VMB6PB-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBPIR-20"}),`
`,(0,r.jsx)(e.li,{children:"VMB8IN-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL1-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL2-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL4-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBELO-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP1-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP2-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP4-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBGPO-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBPIRO-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBDALI-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBEL4PIR-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBGP4PIR-20"}),`
`,(0,r.jsx)(e.li,{children:"VMB2BLE-20"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"不支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下 Velbus 模块目前不受该集成支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"VMBRF8S"}),`
`,(0,r.jsx)(e.li,{children:"VMBVP01"}),`
`,(0,r.jsx)(e.li,{children:"VMBCM3"}),`
`,(0,r.jsx)(e.li,{children:"VMBUSBIP"}),`
`,(0,r.jsx)(e.li,{children:"VMBKP"}),`
`,(0,r.jsx)(e.li,{children:"VMBSIG"}),`
`,(0,r.jsx)(e.li,{children:"VMBSIG-20"}),`
`,(0,r.jsx)(e.li,{children:"VMBSIG-21"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"使用 Home Assistant 内置的记录器和历史功能保存 Velbus 传感器数据的长期统计信息。"}),`
`,(0,r.jsx)(e.li,{children:"创建自动化，基于时间、状态变化或其他传感器数据来控制您的 Velbus 设备。"}),`
`,(0,r.jsx)(e.li,{children:"将 Velbus 设备与 Home Assistant 支持的其他智能家居设备和服务集成。"}),`
`,(0,r.jsx)(e.li,{children:"使用 Google Home 或 Amazon Alexa 等语音助手通过 Home Assistant 控制您的 Velbus 设备。"}),`
`,(0,r.jsx)(e.li,{children:"在 Home Assistant 中创建自定义仪表盘，以监控和控制您的 Velbus 设备。"}),`
`,(0,r.jsx)(e.li,{children:"使用 Home Assistant 的能源管理功能，通过 Velbus 能源传感器监控和优化能源消耗。"}),`
`,(0,r.jsx)(e.li,{children:"将 Velbus 按钮链接到其他 Home Assistant 实体，实现无缝控制。"}),`
`,(0,r.jsx)(e.li,{children:"使用与 Home Assistant 集成的 Velbus 恒温器模块实现气候控制自动化。"}),`
`,(0,r.jsx)(e.li,{children:"使用 Velbus 天气模块监控环境条件，并基于传感器读数创建自动化。"}),`
`,(0,r.jsx)(e.li,{children:"为特定事件设置通知，例如当 Velbus 传感器检测到移动或门被打开时。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"可以按照以下步骤移除 Velbus 集成及其实体："}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"注意：移除集成将从 Home Assistant 中删除所有 Velbus 设备及其历史记录。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvelbus.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"配置参数",text:"配置参数",depth:2},{id:"usb",text:"USB",depth:3},{id:"tcpip",text:"TCP/IP",depth:3},{id:"示例signum",text:"示例：signum",depth:4},{id:"示例velser",text:"示例：velser",depth:4},{id:"示例其他主机上的-tcp-网关",text:"示例：其他主机上的 TCP 网关",depth:4},{id:"velbus-manager",text:"Velbus Manager",depth:3},{id:"示例home-assistant-os-上的-velbus-manager-应用",text:"示例：Home Assistant OS 上的 Velbus Manager 应用",depth:4},{id:"示例同一台机器上的-velbus-managerhome-assistant-core",text:"示例：同一台机器上的 Velbus Manager（Home Assistant Core）",depth:4},{id:"示例配合-home-assistant-container-的-velbus-manager",text:"示例：配合 Home Assistant Container 的 Velbus Manager",depth:4},{id:"支持的功能",text:"支持的功能",depth:2},{id:"开关",text:"开关",depth:3},{id:"灯",text:"灯",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"事件",text:"事件",depth:3},{id:"选择",text:"选择",depth:3},{id:"气候",text:"气候",depth:3},{id:"遮帘",text:"遮帘",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"vlp-文件导入",text:"VLP 文件导入",depth:3},{id:"重新配置集成",text:"重新配置集成",depth:2},{id:"选项",text:"选项",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"示例",text:"示例",depth:2},{id:"将-velbus-按钮链接到另一个实体",text:"将 Velbus 按钮链接到另一个实体",depth:3},{id:"vmb7in-与能源仪表盘",text:"VMB7IN 与能源仪表盘",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"常见问题",text:"常见问题",depth:3},{id:"启用调试日志记录",text:"启用调试日志记录",depth:3},{id:"无法连接到-velbus-接口",text:"无法连接到 Velbus 接口",depth:3},{id:"症状无法设置-velbus",text:"症状：“无法设置 Velbus”",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"模块未被检测到",text:"模块未被检测到",depth:3},{id:"症状某些模块未被集成检测到",text:"症状：“某些模块未被集成检测到”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Velbus",headingTitle:"",frontmatter:{title:"Velbus",ha_release:.5,ha_domain:"velbus",ha_integration_type:"hub",ha_category:["Building automation"],ha_iot_class:"Local Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Cereal2nd","@brefra"],ha_platforms:["binary_sensor","button","climate","cover","diagnostics","event","light","select","sensor","switch"],description:"访问并控制您的 Velbus 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"访问并控制您的 Velbus 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);