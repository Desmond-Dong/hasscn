"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vby"],{wZ(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function o(e){let s={a:"a",br:"br",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",hr:"hr",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"esphome",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#esphome",children:"#"}),"ESPHome"]}),`
`,(0,n.jsxs)(s.h2,{id:"概述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概述",children:"#"}),"概述"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"ESPHome"})," 集成 集成允许 ",(0,n.jsx)(s.a,{href:"https://esphome.io",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"})," 设备通过",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 ESPHome API"})," 直接连接到 Home Assistant。"]}),`
`,(0,n.jsx)(s.p,{children:"ESPHome 是一个固件生成器和配置系统，能够将微控制器转变为完全可定制的智能家居设备。通过一个简单的 YAML 配置文件，ESPHome 允许用户定义传感器、执行器和外围设备等硬件组件。这些配置随后会被编译成自定义固件，并刷写到目标设备上。"}),`
`,(0,n.jsxs)(s.h3,{id:"主要特性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要特性",children:"#"}),"主要特性"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"YAML 配置"}),"：使用简洁直观的 YAML 语法指定硬件组件、传感器、执行器和集成。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自定义固件生成"}),"：ESPHome 将提供的配置编译成高度优化的、针对特定设备的固件镜像，随时可以刷写到微控制器上。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"无缝集成"}),"：刷写完成后，ESPHome 设备可以通过 ESPHome 原生 API 与 Home Assistant 无缝集成。本文档页面重点介绍",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 API"}),"，它允许设备直接与 Home Assistant 通信，实现实时自动化和监控。对于其他集成方式（如 MQTT 或 HTTP），请参阅 ",(0,n.jsx)(s.a,{href:"https://esphome.io/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 文档"}),"的相关章节。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"ESPHome 不仅支持 ESP 系列，还支持多种微控制器，包括："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"ESP32"}),"：一款功能强大的微控制器，具备 Wi-Fi 和蓝牙功能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"ESP8266"}),"：一款支持 Wi-Fi 的低成本微控制器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"BK72xx"}),"：博通集成（Beken）的一系列微控制器，常用于智能家居应用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RP2040"}),"：由 Raspberry Pi 开发的微控制器，以其灵活性和高性价比而闻名。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"RTL87xx"}),"：Realtek 的一系列微控制器，支持多种无线通信协议。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关官方支持的微控制器和设备列表，请参阅 ",(0,n.jsx)(s.a,{href:"https://devices.esphome.io/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 设备数据库"}),"。请注意，该数据库仅代表生态系统的一部分——许多其他设备和外围设备也受支持，但可能未出现在数据库中。"]}),`
`,(0,n.jsxs)(s.p,{children:["如需完整、即用型配置的灵感和示例，请查看 ",(0,n.jsx)(s.a,{href:"https://esphome.io/projects/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 现成项目"}),"。其中包括代理（proxy），可以扩展 Home Assistant 的覆盖范围。更多详情，请参阅 ",(0,n.jsx)(s.a,{href:"#about-esphome-remote-adapters-proxies",children:"ESPHome 远程适配器（代理）"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在寻找预构建的解决方案，",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Voice PE"})," 是一个很好的例子。它是一款由 ESPHome 驱动的预构建语音助手设备，提供了一种将语音控制集成到 Home Assistant 系统中的简便方式。许多预构建解决方案（如 Voice PE）都是开源且可定制的，让您可以灵活地根据需求进行调整。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关配置不受支持或自定义设备的详细信息，请查阅官方 ",(0,n.jsx)(s.a,{href:"https://esphome.io/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 文档"}),"，其中提供了在预配置设备之外扩展和自定义您的设置深入指南。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 ESPHome device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=esphome",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"ESPHome"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"所需手动输入",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需手动输入",children:"#"}),"所需手动输入"]}),`
`,(0,n.jsx)(s.p,{children:"要配置 ESPHome 设备，请输入以下信息："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"host"})}),"：ESPHome 设备的 IP 地址或主机名。",(0,n.jsx)(s.br,{})," 如果设备是自动发现的，此项将预先填好。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"port"})}),"：ESPHome 原生 API 使用的端口（默认：6053）。",(0,n.jsx)(s.br,{})," 如果设备是自动发现的，此项将预先填好。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"noise_psk"})}),"：用于加密的预共享密钥。",(0,n.jsx)(s.br,{})," 这是一个 32 字节的 base64 编码字符串。如果未启用原生加密，请留空。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"password"})}),"：设备密码（已弃用）。",(0,n.jsx)(s.br,{})," 请改用 Noise PSK（加密密钥）——密码支持将在未来的版本中移除。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 原生 API 组件文档"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 ESPHome 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 ESPHome 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"这些选项默认禁用且非必需——仅在特别需要时才设置。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Allow the device to perform Home Assistant actions"})}),"：否/是 ",(0,n.jsx)(s.br,{})," 启用后，ESPHome 设备可以执行 Home Assistant 动作，例如调用服务或发送事件。仅在您信任该设备时才启用此选项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Subscribe to logs from the device"})}),"：否/是 ",(0,n.jsx)(s.br,{})," 启用后，设备将向 Home Assistant 发送日志，您可以在日志面板中查看。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["ESPHome 集成 集成适用于运行 ESPHome 固件并通过",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 ESPHome API"})," 公开其功能的设备。该 API 专为与 Home Assistant 紧密、高效的集成而设计，使 ESPHome 设备能够以",(0,n.jsx)(s.strong,{children:"近实时"}),"方式将更新直接推送到 Home Assistant。"]}),`
`,(0,n.jsxs)(s.h2,{id:"关于-esphome-远程适配器代理",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-esphome-远程适配器代理",children:"#"}),"关于 ESPHome 远程适配器（代理）"]}),`
`,(0,n.jsx)(s.p,{children:"ESPHome 设备可以充当远程适配器，也称为代理（proxy）。它在您的设备所在位置接收信号或连接，并通过网络将其提供给 Home Assistant。这样，您就可以使用远离运行 Home Assistant 的系统的设备。"}),`
`,(0,n.jsx)(s.p,{children:"ESPHome 设备可以为以下集成提供功能："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"蓝牙"}),"集成：扩展 Home Assistant 的覆盖范围，使其能够看到并连接您家中各处的蓝牙设备。更多详情，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"蓝牙"}),"集成。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"红外"}),"集成：向红外控制的设备（如电视和空调）发送命令，并接收来自手持遥控器的信号。更多详情，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"}),"集成。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"射频"}),"集成：向使用 sub-GHz 射频频段的设备（如遥控插座和灯串）发送命令，并接收来自手持遥控器和传感器等设备的信号。更多详情，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/radio_frequency/index.html",children:"射频"}),"集成。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"串口"}),"集成：通过网络共享 ESPHome 设备的一个串口，使集成能够访问串口连接的设备，如 AV 功放或电表。更多详情，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/serial/index.html#serial-proxy",children:"串口代理"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"将 ESPHome 设备添加到 Home Assistant 后，其代理功能即可供相关集成使用。您仍需配置使用该功能的集成，例如选择共享的串口。"}),`
`,(0,n.jsx)(s.p,{children:"要设置代理，请在 ESPHome 设备的配置中添加相应的组件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://esphome.io/components/bluetooth_proxy/",rel:"noopener noreferrer",target:"_blank",children:"蓝牙代理"}),"，它也有",(0,n.jsx)(s.a,{href:"https://esphome.io/projects/?type=bluetooth",rel:"noopener noreferrer",target:"_blank",children:"现成项目"}),"，可以从浏览器安装"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://esphome.io/components/ir_rf_proxy/",rel:"noopener noreferrer",target:"_blank",children:"红外和射频代理"}),"，它也有",(0,n.jsx)(s.a,{href:"https://esphome.io/projects/?type=irrf",rel:"noopener noreferrer",target:"_blank",children:"现成项目"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://esphome.io/components/serial_proxy/",rel:"noopener noreferrer",target:"_blank",children:"串口代理"}),"，它也有",(0,n.jsx)(s.a,{href:"https://esphome.io/projects/?type=serial",rel:"noopener noreferrer",target:"_blank",children:"现成项目"})]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"更新数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新数据",children:"#"}),"更新数据"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 不是轮询传感器值或设备状态，而是使用原生 API 与每个 ESPHome 设备保持持久连接。这使得状态变化——例如温度传感器更新、按钮按下或二进制传感器触发——能够在发生时立即发送，从而降低延迟并提高自动化的响应速度。"}),`
`,(0,n.jsxs)(s.h3,{id:"其他技术细节",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他技术细节",children:"#"}),"其他技术细节"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高效通信协议"}),"：ESPHome 使用一种基于 TCP 的轻量级双向协议，专为微控制器优化。该协议在 ",(0,n.jsx)(s.a,{href:"https://github.com/esphome/aioesphomeapi",rel:"noopener noreferrer",target:"_blank",children:"aioesphomeapi"})," 中实现，这是 Home Assistant 用来处理与 ESPHome 设备实时通信的异步 Python 库。它支持低延迟更新和近乎即时的命令执行。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动重连"}),'：Home Assistant 与每个 ESPHome 设备保持持久连接，并在连接丢失时自动尝试重新连接。这包括对"嗜睡"或电池供电设备的支持，这些设备会定期从深度睡眠中唤醒。当此类设备上线时，Home Assistant 会快速重新建立连接——尤其是在 ',(0,n.jsx)(s.strong,{children:"mDNS"}),"（多播 DNS）可用时——使设备无需静态 IP 或手动配置即可被发现和连接。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"与传统的基于轮询的集成相比，这种实时行为可以实现快速、响应灵敏的自动化和流畅的用户体验。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsxs)(s.p,{children:["可用实体取决于每个设备的 ESPHome YAML 配置中定义的组件。这些实体通过",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 API 组件"}),"公开。"]}),`
`,(0,n.jsxs)(s.h3,{id:"在-home-assistant-事件总线上触发事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-事件总线上触发事件",children:"#"}),"在 Home Assistant 事件总线上触发事件"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中使用原生 API 时，您可以直接从 ESPHome 在 Home Assistant 事件总线上触发事件。更多详情，请参阅 ",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/#homeassistantevent-action",rel:"noopener noreferrer",target:"_blank",children:"homeassistant.event 动作"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,n.jsxs)(s.p,{children:["每个设备都可以根据其 ESPHome YAML 配置定义 Home Assistant 动作。更多信息，请参阅",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 API 组件"}),"文档中的",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/#actions",rel:"noopener noreferrer",target:"_blank",children:"动作"}),"部分。"]}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-检索数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-检索数据",children:"#"}),"从 Home Assistant 检索数据"]}),`
`,(0,n.jsxs)(s.p,{children:["ESPHome 可以使用",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 API"})," 和",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/#user-defined-actions",rel:"noopener noreferrer",target:"_blank",children:"用户自定义动作"}),"检索 Home Assistant 实体的状态。"]}),`
`,(0,n.jsxs)(s.h3,{id:"home-assistant-动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-动作",children:"#"}),"Home Assistant 动作"]}),`
`,(0,n.jsxs)(s.p,{children:["ESPHome 设备可以调用任何 ",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/#homeassistantaction-action",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 动作"}),"。此功能对于新添加的设备默认未启用，但可以通过选项流程按设备启用。"]}),`
`,(0,n.jsxs)(s.h3,{id:"标签扫描支持",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#标签扫描支持",children:"#"}),"标签扫描支持"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/",rel:"noopener noreferrer",target:"_blank",children:"原生 API 组件"}),"还支持向 Home Assistant 发送标签扫描事件。更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"https://esphome.io/components/api/#homeassistanttag_scanned-action",rel:"noopener noreferrer",target:"_blank",children:"homeassistant.tag_scanned 动作"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"蓝牙代理扫描模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙代理扫描模式",children:"#"}),"蓝牙代理扫描模式"]}),`
`,(0,n.jsxs)(s.p,{children:["对于在较新固件上运行",(0,n.jsx)(s.a,{href:"https://esphome.io/components/bluetooth_proxy/",rel:"noopener noreferrer",target:"_blank",children:"蓝牙代理"}),"的 ESPHome 设备，您可以选择代理扫描蓝牙设备的方式。默认为",(0,n.jsx)(s.strong,{children:"自动"}),"，推荐用于大多数设置。要更改它，请在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 中打开该设备，选择",(0,n.jsx)(s.strong,{children:"配置"}),"，然后选择",(0,n.jsx)(s.strong,{children:"蓝牙扫描模式"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动"}),"：大部分时间被动监听，仅在设备或集成需要更多详细信息时短暂切换到主动扫描。与持续主动扫描相比，这可以节省蓝牙设备上约 95% 到 96% 的与扫描相关的电池消耗，同时仍能快速发现设备和更新。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"主动"}),"：持续向设备请求完整信息。更新最快，但会消耗您周围设备更多的电量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"被动"}),"：仅监听；从不向设备请求额外信息。对您的设备电量消耗最少，但某些细节可能会缺失，因为某些集成需要主动扫描才能工作。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 首次连接到代理时，如果设备的 YAML 模式设置为被动，则遵循该模式；否则代理以",(0,n.jsx)(s.strong,{children:"自动"}),"模式启动。此后，保存在 Home Assistant 中的选择将接管运行模式，更改设备 YAML 中的 ",(0,n.jsx)(s.code,{children:"bluetooth_proxy:"})," ",(0,n.jsx)(s.code,{children:"mode:"})," 将不再影响运行模式。"]}),`
`,(0,n.jsxs)(s.h3,{id:"语音定时器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音定时器",children:"#"}),"语音定时器"]}),`
`,(0,n.jsxs)(s.p,{children:["支持 Assist 定时器的 ESPHome 语音卫星设备（如 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"}),"）会为其语音定时器公开一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/timer_list/index.html",children:"定时器列表"}),"实体。您可以通过",(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/timer-list/index.html",children:"定时器列表卡片"}),"或在自动化和脚本中查看活动定时器，并启动、暂停、增加时间或取消它们。"]}),`
`,(0,n.jsx)(s.p,{children:"语音定时器仅保存在内存中。重新加载 ESPHome 集成会清除卫星设备上活动和暂停的定时器，Home Assistant 重启时定时器也会丢失。"}),`
`,(0,n.jsxs)(s.h2,{id:"实体命名和-id",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体命名和-id",children:"#"}),"实体命名和 ID"]}),`
`,(0,n.jsx)(s.p,{children:"By default, Home Assistant shows each entity of an ESPHome device with the device name, followed by the entity name:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["The device name is the ",(0,n.jsx)(s.code,{children:"friendly_name"})," from the ",(0,n.jsx)(s.code,{children:"esphome:"})," block of the device configuration. If ",(0,n.jsx)(s.code,{children:"friendly_name"})," isn't set, Home Assistant uses ",(0,n.jsx)(s.code,{children:"name"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["The entity name is the ",(0,n.jsx)(s.code,{children:"name"})," of the component, such as a sensor."]}),`
`,(0,n.jsxs)(s.li,{children:["An entity without a name of its own, such as a component with ",(0,n.jsx)(s.code,{children:"name: None"}),", is the main entity of the device. Home Assistant shows it with the device name only."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["To keep names short, follow the ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#recommendations-on-entity-naming-and-related-elements",children:"recommendations on entity naming"}),`.
Give the device a name for what it is, and set its location with the `,(0,n.jsx)(s.a,{href:"https://esphome.io/components/esphome/#area-configuration",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"area"})}),` option instead of adding the room to the device name.
When Home Assistant first adds the device, it assigns the device to that area, and creates the area if it doesn't exist yet.
After that, you can change the area of the device in Home Assistant.`]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant generates the entity ID of a new entity from the ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-entity-id-format-for-new-entities",children:"entity ID format"}),`.
By default, the entity ID of an entity on the ESPHome device combines the area, the device name, and the entity name.
Unicode characters are transliterated to their closest ASCII equivalents.`]}),`
`,(0,n.jsxs)(s.p,{children:["Example with ",(0,n.jsx)(s.code,{children:"friendly_name"})," and ",(0,n.jsx)(s.code,{children:"area"})," set:"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"esphome"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "desk"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  friendly_name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Desk"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  area"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Living room"'})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temperature"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["The device is assigned to the ",(0,n.jsx)(s.code,{children:"Living room"}),` area.
The entity is shown as `,(0,n.jsx)(s.code,{children:"Desk Temperature"}),", and with the default entity ID format, its entity ID is ",(0,n.jsx)(s.code,{children:"sensor.living_room_desk_temperature"}),"."]}),`
`,(0,n.jsxs)(s.p,{children:["未设置 ",(0,n.jsx)(s.code,{children:"friendly_name"})," 的示例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"esphome"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "desk"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  area"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Living room"'})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temperature"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["The entity is shown as ",(0,n.jsx)(s.code,{children:"desk Temperature"}),", and with the default entity ID format, its entity ID is ",(0,n.jsx)(s.code,{children:"sensor.living_room_desk_temperature"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"包含 Unicode 字符的示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"esphome"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "klima"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  friendly_name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Klíma"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  area"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hálószoba"'})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Árvíztűrő tükörfúrógép"'})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["The entity is shown as ",(0,n.jsx)(s.code,{children:"Klíma Árvíztűrő tükörfúrógép"}),", and with the default entity ID format, its entity ID is ",(0,n.jsx)(s.code,{children:"sensor.haloszoba_klima_arvizturo_tukorfurogep"}),`.
The Unicode characters are transliterated rather than replaced with underscores.`]}),`
`,(0,n.jsxs)(s.h3,{id:"sub-devices",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sub-devices",children:"#"}),"Sub-devices"]}),`
`,(0,n.jsxs)(s.p,{children:["An ESPHome device can group its entities into ",(0,n.jsx)(s.a,{href:"https://esphome.io/components/esphome/#sub-devices",rel:"noopener noreferrer",target:"_blank",children:"sub-devices"})," with the ",(0,n.jsx)(s.code,{children:"devices"}),` option.
Home Assistant adds each sub-device as a device of its own, depending on its `,(0,n.jsx)(s.code,{children:"relation"}),":"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"child"}),": The sub-device is a part of the ESPHome device, such as one zone of a controller. Home Assistant adds it as a ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#parent-and-child-devices",children:"child device"})," of the ESPHome device. Its entities are shown with the name of the ESPHome device in front, unless the sub-device has its own area. The same applies to the default entity IDs of these entities."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"via"}),": The sub-device is a separate device that Home Assistant reaches through the ESPHome device, such as a sensor connected over radio frequency. Home Assistant adds it as a separate device connected through the ESPHome device."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If you set ",(0,n.jsx)(s.code,{children:"area_id"})," for a sub-device, Home Assistant assigns the sub-device to that area when it first adds it."]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"查看实时日志",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看实时日志",children:"#"}),"查看实时日志"]}),`
`,(0,n.jsxs)(s.p,{children:["要对 ESPHome 设备进行故障排除，无论您使用的是 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"ESPHome Device Builder"})})," 还是 ",(0,n.jsx)(s.strong,{children:"ESPHome CLI"}),"，都可以轻松查看实时日志。日志包含详细信息，例如 Wi-Fi 连接状态、错误和调试消息，可以帮助您识别和解决设备问题。"]}),`
`,(0,n.jsxs)(s.h4,{id:"使用-esphome-device-builder",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-esphome-device-builder",children:"#"}),"使用 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"ESPHome Device Builder"})})]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"ESPHome Device Builder"})})," 应用中，找到您正在使用的设备。"]}),`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.strong,{children:"LOGS"})," 按钮打开日志视图。"]}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"使用-esphome-cli",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-esphome-cli",children:"#"}),"使用 ",(0,n.jsx)(s.strong,{children:"ESPHome CLI"})]}),`
`,(0,n.jsxs)(s.p,{children:["如果您使用的是 ",(0,n.jsx)(s.strong,{children:"ESPHome CLI"}),"，请按照 ",(0,n.jsx)(s.a,{href:"https://esphome.io/guides/cli/#logs-command",rel:"noopener noreferrer",target:"_blank",children:"logs 命令"}),"的说明访问日志。"]}),`
`,(0,n.jsxs)(s.h3,{id:"从设备获取日志",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从设备获取日志",children:"#"}),"从设备获取日志"]}),`
`,(0,n.jsx)(s.p,{children:"如果您希望设备发送日志而无需您主动监控，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要让设备向 Home Assistant 发送日志，请在",(0,n.jsx)(s.a,{href:"#options",children:"选项流程"}),"中启用 ",(0,n.jsx)(s.code,{children:"Subscribe to logs from the device"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["这些日志将以等效级别记录在 ",(0,n.jsx)(s.code,{children:"homeassistant.components.esphome"})," 日志记录器下。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"要调整日志级别，有两种选择："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["或使用",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"工具"}),"中的",(0,n.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#actions-tab",children:"动作选项卡"}),"调用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/logger/index.html#action-set-level",children:(0,n.jsx)(s.code,{children:"logger.set_level"})})," 动作来指定所需的级别："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" logger.set_level"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  homeassistant.components.esphome"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"重新配置和设备更换",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置和设备更换",children:"#"}),"重新配置和设备更换"]}),`
`,(0,n.jsx)(s.p,{children:"此集成支持重新配置，即使在设备已经设置完成后，您也可以进行更改——例如更新 IP 地址。"}),`
`,(0,n.jsxs)(s.h3,{id:"名称冲突解决",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#名称冲突解决",children:"#"}),"名称冲突解决"]}),`
`,(0,n.jsxs)(s.p,{children:["如果 Home Assistant 检测到多个设备具有相同的",(0,n.jsx)(s.a,{href:"https://esphome.io/components/esphome/#configuration-variables",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"名称"})}),"，它将自动启动",(0,n.jsx)(s.strong,{children:"名称冲突解决"}),"。此过程旨在帮助您用新硬件无缝替换故障或退役的设备，同时根据需要保留您现有的配置。"]}),`
`,(0,n.jsx)(s.p,{children:"此过程为您提供两个选项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"迁移"}),"：将现有实体配置转移到新设备。这会保留您的所有设置、实体名称和历史记录。当您更换硬件但保留相同的 YAML 配置时，请使用此选项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"覆盖"}),`：用新设备替换现有配置。
`,(0,n.jsx)(s.strong,{children:"注意："})," 这将",(0,n.jsx)(s.strong,{children:"擦除旧设备的所有现有设置"}),"，包括实体名称、自定义设置，历史记录也将丢失。仅当新设备完全不同且您不需要之前设置中的任何内容时才使用此选项。"]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
如果您在新设备上使用相同的 YAML 文件，请选择`,(0,n.jsx)(s.strong,{children:"迁移"}),"。如果这是一个完全不同的设备（即使它共享相同的名称），",(0,n.jsx)(s.strong,{children:"覆盖"}),"是更安全的选择。"]})}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h3,{id:"名称冲突解决的要求",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#名称冲突解决的要求",children:"#"}),"名称冲突解决的要求"]}),`
`,(0,n.jsx)(s.p,{children:"要触发名称冲突解决，必须满足以下所有条件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["新设备必须运行 ",(0,n.jsx)(s.strong,{children:"ESPHome 2025.4.0 或更高版本"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["新设备必须使用相同的",(0,n.jsx)(s.a,{href:"https://esphome.io/components/esphome/#configuration-variables",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"名称"})}),"（而不仅仅是友好名称）。"]}),`
`,(0,n.jsxs)(s.li,{children:["原始（旧）设备必须处于",(0,n.jsx)(s.strong,{children:"离线"}),"状态。"]}),`
`]}),`
`,(0,n.jsx)(s.hr,{}),`
`,(0,n.jsxs)(s.h3,{id:"如何触发名称冲突解决",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何触发名称冲突解决",children:"#"}),"如何触发名称冲突解决"]}),`
`,(0,n.jsx)(s.p,{children:"您可以通过多种方式触发名称冲突解决："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["连接具有相同名称和",(0,n.jsx)(s.strong,{children:"静态 IP 地址"}),"的新设备将自动启动修复流程。"]}),`
`,(0,n.jsxs)(s.li,{children:["使用 UI 中的",(0,n.jsx)(s.strong,{children:"重新配置"}),"选项指向托管同名设备的不同 IP。"]}),`
`,(0,n.jsxs)(s.li,{children:["配置使用相同名称的",(0,n.jsx)(s.strong,{children:"新发现的设备"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["通过集成设置",(0,n.jsx)(s.strong,{children:"手动添加"}),"具有相同名称的设备。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.p,{children:["每个 ESPHome 设备必须有一个",(0,n.jsx)(s.strong,{children:"唯一的名称"}),"。此名称对于 mDNS 通告非常重要，可确保设备能够被正确发现、在上线或从深度睡眠中唤醒时（对于支持深度睡眠的设备）快速重新连接，并正确关联到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/?addon=5c53de3b_esphome&repository_url=https%3A%2F%2Fgithub.com%2Fesphome%2Fhome-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"ESPHome Device Builder"})})," 应用。如果 mDNS 不可用，它对于 ",(0,n.jsx)(s.strong,{children:"DHCP 发现"}),"也至关重要。"]}),`
`,(0,n.jsx)(s.p,{children:"使用重复的名称可能导致连接问题、发现失败，以及集成和 Home Assistant 应用（以前称为附加组件）的意外行为。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程；无需额外步骤。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fesphome.md"]={toc:[{id:"概述",text:"概述",depth:2},{id:"主要特性",text:"主要特性",depth:3},{id:"配置",text:"配置",depth:2},{id:"所需手动输入",text:"所需手动输入",depth:3},{id:"选项",text:"选项",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"关于-esphome-远程适配器代理",text:"关于 ESPHome 远程适配器（代理）",depth:2},{id:"更新数据",text:"更新数据",depth:2},{id:"其他技术细节",text:"其他技术细节",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"在-home-assistant-事件总线上触发事件",text:"在 Home Assistant 事件总线上触发事件",depth:3},{id:"动作",text:"动作",depth:3},{id:"从-home-assistant-检索数据",text:"从 Home Assistant 检索数据",depth:3},{id:"home-assistant-动作",text:"Home Assistant 动作",depth:3},{id:"标签扫描支持",text:"标签扫描支持",depth:3},{id:"蓝牙代理扫描模式",text:"蓝牙代理扫描模式",depth:3},{id:"语音定时器",text:"语音定时器",depth:3},{id:"实体命名和-id",text:"实体命名和 ID",depth:2},{id:"sub-devices",text:"Sub-devices",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"查看实时日志",text:"查看实时日志",depth:3},{id:"使用-esphome-device-builder",text:"使用 **ESPHome Device Builder**",depth:4},{id:"使用-esphome-cli",text:"使用 **ESPHome CLI**",depth:4},{id:"从设备获取日志",text:"从设备获取日志",depth:3},{id:"重新配置和设备更换",text:"重新配置和设备更换",depth:2},{id:"名称冲突解决",text:"名称冲突解决",depth:3},{id:"名称冲突解决的要求",text:"名称冲突解决的要求",depth:3},{id:"如何触发名称冲突解决",text:"如何触发名称冲突解决",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ESPHome",headingTitle:"ESPHome",frontmatter:{title:"ESPHome",featured:!0,ha_release:.85,ha_domain:"esphome",ha_integration_type:"device",ha_category:["Boards & hardware interfaces"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@jesserockz","@kbx81","@bdraco","@arturpragacz"],ha_platforms:["alarm_control_panel","assist_satellite","binary_sensor","button","camera","climate","cover","date","datetime","diagnostics","event","fan","infrared","light","lock","media_player","number","radio_frequency","select","sensor","switch","text","time","timer_list","update","valve","water_heater"],description:"通过原生 ESPHome API 支持 ESPHome 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过原生 ESPHome API 支持 ESPHome 设备。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);