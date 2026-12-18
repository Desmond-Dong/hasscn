"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n5"],{wU(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function l(e){let s={a:"a",blockquote:"blockquote",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"libre-hardware-monitor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#libre-hardware-monitor",children:"#"}),"Libre Hardware Monitor"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Libre Hardware Monitor"})," 集成 使用你的 ",(0,i.jsx)(s.a,{href:"https://github.com/LibreHardwareMonitor/LibreHardwareMonitor",rel:"noopener noreferrer",target:"_blank",children:"Libre Hardware Monitor"})," 安装作为传感器数据来源，以便在 Home Assistant 中显示系统信息。"]}),`
`,(0,i.jsx)(s.p,{children:"Libre Hardware Monitor 是 Open Hardware Monitor 的一个分支，是一款免费软件，可以监控计算机的温度传感器、风扇转速、电压、负载和时钟频率。"}),`
`,(0,i.jsx)(s.p,{children:"使用此集成，你可以随时随地关注你的计算机，例如在游戏或运行高负载任务时。你还可以在数值超过阈值时收到通知，例如 GPU 温度过高。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"Libre Hardware Monitor 检测到的任何硬件均受支持，例如 CPU、GPU、主板、内存、存储驱动器和网络适配器。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在要监控的系统（主机）上安装 Libre Hardware Monitor 0.9.5 或更高版本。不支持更早的版本。你可以从 ",(0,i.jsx)(s.a,{href:"https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases",rel:"noopener noreferrer",target:"_blank",children:"Libre Hardware Monitor 发布页面"})," 下载最新版本。"]}),`
`,(0,i.jsx)(s.li,{children:"设置期间 Libre Hardware Monitor 必须处于运行状态。"}),`
`,(0,i.jsxs)(s.li,{children:["在 Libre Hardware Monitor 中，确保 ",(0,i.jsx)(s.strong,{children:"Options"})," > ",(0,i.jsx)(s.strong,{children:"Remote web server"})," > ",(0,i.jsx)(s.strong,{children:"Run"}),` 处于启用状态。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"可选：为 Web 服务器设置身份验证。你可能需要重启服务器才能使设置生效。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"确保在主机系统的防火墙上打开入站端口（默认为 8085）。"}),`
`,(0,i.jsxs)(s.li,{children:["在 Libre Hardware Monitor 中，前往 ",(0,i.jsx)(s.strong,{children:"File"})," > ",(0,i.jsx)(s.strong,{children:"Hardware"}),"，勾选你想要监控的设备。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"打开端口在-windows-防火墙上",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开端口在-windows-防火墙上",children:"#"}),"打开端口（在 Windows 防火墙上）"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Windows 中，导航到 ",(0,i.jsx)(s.strong,{children:"控制面板"})," > ",(0,i.jsx)(s.strong,{children:"系统和安全"})," > ",(0,i.jsx)(s.strong,{children:"Windows Defender 防火墙"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"高级设置"}),"，并在左侧窗格中选中 ",(0,i.jsx)(s.strong,{children:"入站规则"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["右键点击 ",(0,i.jsx)(s.strong,{children:"入站规则"}),"，选择 ",(0,i.jsx)(s.strong,{children:"新建规则"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加你需要打开的端口，选择 ",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在下一个窗口中，添加协议（TCP）和端口号（默认为 8085），选择 ",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在下一个窗口中，选择 ",(0,i.jsx)(s.strong,{children:"允许连接"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["根据需要选择网络类型，选择 ",(0,i.jsx)(s.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["为规则命名，选择 ",(0,i.jsx)(s.strong,{children:"完成"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Libre Hardware Monitor device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=libre_hardware_monitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=libre_hardware_monitor",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Libre Hardware Monitor"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Host"})}),"：运行 Libre Hardware Monitor 的系统的 IP 地址或主机名。这是你想要监控的系统。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Port"})}),"：Libre Hardware Monitor API 的端口。默认为 8085。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,i.jsx)(s.p,{children:"仅当需要身份验证时，集成才会提供以下配置选项："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：用于访问 Libre Hardware Monitor 服务器的用户名。请注意，这",(0,i.jsx)(s.strong,{children:"不是"}),"你的 Windows 用户名。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：用于访问 Libre Hardware Monitor 服务器的密码。请注意，这",(0,i.jsx)(s.strong,{children:"不是"}),"你的 Windows 密码。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"该集成会镜像 Libre Hardware Monitor 为被监控系统显示的所有硬件和传感器。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["每个硬件组件（例如 CPU 或某个驱动器）都会成为 Home Assistant 中的一个设备。设备名称以计算机名称开头，例如 ",(0,i.jsx)(s.code,{children:"[MY-PC] NVIDIA GeForce RTX 4080"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"该硬件的每个传感器都会成为一个传感器实体，例如温度、负载、时钟频率、风扇转速、电压、功率和数据大小。"}),`
`,(0,i.jsxs)(s.li,{children:["每个传感器都有 ",(0,i.jsx)(s.strong,{children:"Min value"})," 和 ",(0,i.jsx)(s.strong,{children:"Max value"})," 属性，显示 Libre Hardware Monitor 记录的最低值和最高值。"]}),`
`,(0,i.jsxs)(s.li,{children:["当你在 Libre Hardware Monitor 中添加或移除硬件（",(0,i.jsx)(s.strong,{children:"File"})," > ",(0,i.jsx)(s.strong,{children:"Hardware"}),"）时，对应的设备会自动添加到 Home Assistant 或从中移除。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果你不需要设备的所有传感器，可以在 UI 中禁用相应的实体。"}),`
`,(0,i.jsxs)(s.h2,{id:"自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下是一些自动化示例，用于在需要你关注某些情况时收到通知。"}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化gpu-温度过高时收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化gpu-温度过高时收到通知",children:"#"}),"自动化：GPU 温度过高时收到通知"]}),`
`,(0,i.jsx)(s.p,{children:"当 GPU 温度超过 95 °C 时，此自动化会向你的手机发送通知。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：温度越过阈值
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：GPU Core（",(0,i.jsx)(s.code,{children:"sensor.my_pc_nvidia_geforce_rtx_4080_gpu_core_temperature"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"阈值类型"}),"：高于（95 °C）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消息"}),"：你的 GPU 温度已超过 95 °C。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"GPU 温度警报的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the GPU exceeds safe temperature"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: temperature.crossed_threshold"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.my_pc_nvidia_geforce_rtx_4080_gpu_core_temperature"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        threshold:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          type: above"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          value:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            number: 95"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            unit_of_measurement: "°C"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your GPU temperature is above 95 °C."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化驱动器即将存满时收到通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化驱动器即将存满时收到通知",children:"#"}),"自动化：驱动器即将存满时收到通知"]}),`
`,(0,i.jsxs)(s.p,{children:["当 NVMe 驱动器的可用空间低于 100 GiB 时，此自动化会向你的手机发送通知。",(0,i.jsx)(s.strong,{children:"Below"})," 值使用传感器显示的单位，默认为 GiB。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：数值状态
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：Free disk space（",(0,i.jsx)(s.code,{children:"sensor.my_pc_samsung_ssd_990_pro_2tb_free_space_data"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"低于"}),"：100"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消息"}),"：你的 NVMe 驱动器剩余可用空间不足 100 GiB。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"磁盘空间不足警报的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a drive is almost full"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_pc_samsung_ssd_990_pro_2tb_free_space_data"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 100"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your NVMe drive has less than 100 GiB of free space left."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 10 秒从 Libre Hardware Monitor 轮询 一次数据。"}),`
`,(0,i.jsxs)(s.p,{children:["当被监控系统不可达时（例如已关机），其传感器会变为 ",(0,i.jsx)(s.code,{children:"unavailable"}),"。一旦系统重新可达，它们会恢复更新。如果你希望在连接丢失时收到通知，可以创建一个在传感器变为 ",(0,i.jsx)(s.code,{children:"unavailable"})," 时触发的自动化。"]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果 Home Assistant 在被监控系统离线时启动，集成会显示错误状态。一旦系统重新可达，它会自动恢复。"}),`
`,(0,i.jsx)(s.li,{children:"与被监控系统的连接丢失不会记录为错误，因为计算机通常不会一直在线。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设置期间出现连接问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间出现连接问题",children:"#"}),"设置期间出现连接问题"]}),`
`,(0,i.jsxs)(s.p,{children:[`检查 Libre Hardware Monitor 远程 Web 服务器是否正在运行且可访问。
在一台`,(0,i.jsx)(s.strong,{children:"不是"}),"运行 Libre Hardware Monitor 的设备上（智能手机即可），打开浏览器并访问 ",(0,i.jsx)(s.code,{children:"http://<IP address>:<Port>"}),`。
确保你可以在那里查看并刷新数据。`]}),`
`,(0,i.jsxs)(s.h3,{id:"libre-hardware-monitor-版本不受支持",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#libre-hardware-monitor-版本不受支持",children:"#"}),"Libre Hardware Monitor 版本不受支持"]}),`
`,(0,i.jsx)(s.p,{children:"在集成设置期间，表单可能会显示以下消息："}),`
`,(0,i.jsxs)(s.blockquote,{children:[`
`,(0,i.jsx)(s.p,{children:"你的 Libre Hardware Monitor 版本已不再受支持。请更新到 0.9.5 或更高版本。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"请注意，0.9.5 之前的 Libre Hardware Monitor 版本无法提供稳定的传感器数据。该集成不支持这些版本。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["从 ",(0,i.jsx)(s.a,{href:"https://github.com/LibreHardwareMonitor/LibreHardwareMonitor/releases",rel:"noopener noreferrer",target:"_blank",children:"Libre Hardware Monitor 发布页面"})," 下载 0.9.5 或更高版本。"]}),`
`,(0,i.jsx)(s.li,{children:"在要监控的系统上，关闭 Libre Hardware Monitor。"}),`
`,(0,i.jsx)(s.li,{children:"安装或解压新版本，然后重新启动 Libre Hardware Monitor。"}),`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.strong,{children:"Options"})," > ",(0,i.jsx)(s.strong,{children:"Remote web server"})," > ",(0,i.jsx)(s.strong,{children:"Run"})," 是否仍处于启用状态。你可能需要重新启用它。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 Home Assistant 中重新设置该集成。如果之前已设置过，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,i.jsx)(s.strong,{children:"Libre Hardware Monitor"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"重新加载"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"集成停止工作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成停止工作",children:"#"}),"集成停止工作"]}),`
`,(0,i.jsx)(s.p,{children:"确保你正在监控的系统的 IP 地址没有变化。理想情况下，在路由器中为该系统设置静态 IP 地址。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flibre_hardware_monitor.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"打开端口在-windows-防火墙上",text:"打开端口（在 Windows 防火墙上）",depth:3},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"自动化gpu-温度过高时收到通知",text:"自动化：GPU 温度过高时收到通知",depth:3},{id:"自动化驱动器即将存满时收到通知",text:"自动化：驱动器即将存满时收到通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设置期间出现连接问题",text:"设置期间出现连接问题",depth:3},{id:"libre-hardware-monitor-版本不受支持",text:"Libre Hardware Monitor 版本不受支持",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"集成停止工作",text:"集成停止工作",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Libre Hardware Monitor",headingTitle:"Libre Hardware Monitor",frontmatter:{title:"Libre Hardware Monitor",ha_release:2025.1,ha_domain:"libre_hardware_monitor",ha_integration_type:"device",ha_category:["Monitoring"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Sab44"],ha_platforms:["diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Libre Hardware Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Libre Hardware Monitor 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);