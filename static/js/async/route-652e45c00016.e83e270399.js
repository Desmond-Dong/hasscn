"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["far"],{XfV(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"aerosmart",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aerosmart",children:"#"}),"aerosmart"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"aerosmart"})," 集成 可让您监视和控制一套 aerosmart 通风与热泵组合安装。Home Assistant 通过 Modbus TCP 网关或直接连接的串行 Modbus RTU 端口在本地连接，无需云服务。"]}),`
`,(0,i.jsx)(e.p,{children:"该集成将通风控制器和热泵控制器表示为一个设备。它提供运行值、过滤器信息和控制器状态。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"该集成支持这样的 aerosmart 安装：它通过一个 Modbus 连接（TCP 或串行 RTU）将预期的寄存器映射暴露为两个 Modbus 单元："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["通风控制器，通常位于单元地址 ",(0,i.jsx)(e.code,{children:"1"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["热泵和热水控制器，通常位于单元地址 ",(0,i.jsx)(e.code,{children:"2"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"由于没有可用的制造商官方寄存器规范，寄存器映射源自一台实际安装设备。其他安装可能使用不同的地址或返回不同的值。"}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"对于网络设置，通过一个将控制器的串行 Modbus 通信转换为 Modbus TCP 的网关连接控制器，并确保 Home Assistant 可以访问其主机和端口。"}),`
`,(0,i.jsx)(e.li,{children:"对于串行设置，将 aerosmart Modbus 总线连接到 Home Assistant 可用的串行端口。"}),`
`,(0,i.jsxs)(e.li,{children:["查找每个控制器的 Modbus 单元地址。通风的默认地址是 ",(0,i.jsx)(e.code,{children:"1"}),"，热泵的默认地址是 ",(0,i.jsx)(e.code,{children:"2"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 aerosmart device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aerosmart",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aerosmart",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"aerosmart"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"连接类型"})}),"：选择 ",(0,i.jsx)(e.strong,{children:"网络"})," 以使用 Modbus TCP 网关，或选择 ",(0,i.jsx)(e.strong,{children:"串行端口"})," 以使用 Modbus RTU。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"主机"})}),"：Modbus TCP 网关的主机名或 IP 地址。例如，",(0,i.jsx)(e.code,{children:"192.168.1.100"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"端口"})}),"：Modbus 网关的 TCP 端口。默认值为 ",(0,i.jsx)(e.code,{children:"502"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"串行端口"})}),"：连接到 aerosmart Modbus 总线的串行端口。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"波特率"})}),"：串行 Modbus RTU 连接的速度。默认值为 ",(0,i.jsx)(e.code,{children:"9600"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"通风单元"})}),"：通风控制器的 Modbus 单元地址。默认值为 ",(0,i.jsx)(e.code,{children:"1"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"热泵单元"})}),"：热泵和热水控制器的 Modbus 单元地址。默认值为 ",(0,i.jsx)(e.code,{children:"2"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"该集成提供针对整套安装的控制项和传感器实体。"}),`
`,(0,i.jsxs)(e.h3,{id:"控制项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制项",children:"#"}),"控制项"]}),`
`,(0,i.jsx)(e.p,{children:"您可以从 aerosmart 设备页面、仪表盘、脚本和自动化中控制以下设置："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"室温设定点，范围为 14 至 26 °C。"}),`
`,(0,i.jsx)(e.li,{children:"生活热水温度设定点，范围为 20 至 55 °C。"}),`
`,(0,i.jsx)(e.li,{children:"通风模式：手动档位 0、1、2 或 3；自动；或派对。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"每次更改后，Home Assistant 会从控制器读回该值。如果控制器未确认所请求的值，Home Assistant 会报告错误，并且不会将该更改显示为已接受。"}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"传感器报告的信息包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"送风、排风、室外、房间、热泵和热水温度。"}),`
`,(0,i.jsx)(e.li,{children:"送风和排风风扇速度以及风量值。"}),`
`,(0,i.jsx)(e.li,{children:"热泵状态、压力输入以及当前状态的剩余时间。"}),`
`,(0,i.jsx)(e.li,{children:"过滤器运行小时数、使用寿命和体积值。"}),`
`,(0,i.jsx)(e.li,{children:"运行小时计数器和控制器信息。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(e.p,{children:"二进制传感器报告的状态包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"热泵高压和低压故障。"}),`
`,(0,i.jsx)(e.li,{children:"温度传感器、风扇、电加热器和热水系统故障。"}),`
`,(0,i.jsx)(e.li,{children:"过滤器更换信号和汇总的控制器故障。"}),`
`,(0,i.jsx)(e.li,{children:"空间供暖、热水和电加热器的公用事业公司锁定。"}),`
`,(0,i.jsx)(e.li,{children:"供暖、热水、除霜、风扇和夏季旁通请求。"}),`
`,(0,i.jsx)(e.li,{children:"已安装的功能，包括过滤器、制冷、传感器和电加热器。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"故障、请求、触点和锁定状态默认启用，并可在自动化中用作触发器或条件。静态的已安装功能实体默认禁用。如果您需要在仪表盘或自动化中使用其中任何实体，可以在 aerosmart 设备页面启用它们。"}),`
`,(0,i.jsxs)(e.h2,{id:"aerosmart-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aerosmart-自动化示例",children:"#"}),"aerosmart 自动化示例"]}),`
`,(0,i.jsxs)(e.p,{children:["在自动化中使用 aerosmart 传感器和二进制传感器，以便对安装中的变化做出反应。在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 中创建自动化，并使用下面的触发器和动作。"]}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化当-co2-水平过高时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当-co2-水平过高时通知",children:"#"}),"自动化：当 CO2 水平过高时通知"]}),`
`,(0,i.jsx)(e.p,{children:"当测得的二氧化碳水平升至 1000 ppm 以上时，此自动化会发送通知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：数值状态跨越阈值
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：Aerosmart CO2（",(0,i.jsx)(e.code,{children:"sensor.aerosmart_co2"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"高于"}),"：",(0,i.jsx)(e.code,{children:"1000"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"消息"}),"：",(0,i.jsx)(e.code,{children:"The aerosmart CO2 level is above 1000 ppm"}),"."]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"CO2 过高通知的 YAML 示例"}),`
`,(0,i.jsx)(e.p,{children:"请将实体 ID 替换为您 aerosmart 安装和通知设备中的实体 ID。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when aerosmart CO2 is high"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.aerosmart_co2"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 1000"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The aerosmart CO2 level is above 1000 ppm."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成每 60 秒 轮询 一次运行值和控制器时钟。它每 10 分钟轮询一次过滤器计数器和其它变化缓慢的值。"}),`
`,(0,i.jsx)(e.p,{children:"对两个单元的请求会串行执行，因为某些串口转 Modbus TCP 网关需要在请求之间留出静默时间。如果一个子系统没有响应，只有它的实体会变为不可用。已响应子系统的值仍保持可用。"}),`
`,(0,i.jsx)(e.p,{children:"在设置过程中，集成会等待来自两个控制器单元的首次更新。因此，较慢的网关可能使设置延迟超过 30 秒。如果初始更新失败，Home Assistant 会重试设置。设置完成后，集成会按常规间隔轮询值。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"寄存器映射源自一台实际安装设备，而不是制造商的官方规范。实体名称和单位可能不匹配每一套 aerosmart 安装。"}),`
`,(0,i.jsx)(e.li,{children:"该集成会为整个安装创建一个 Home Assistant 设备，即使通风控制器和热泵控制器使用不同的 Modbus 单元。"}),`
`,(0,i.jsx)(e.li,{children:"当其他 Modbus 客户端共享同一网关或串行总线时，它们可能会干扰通信。"}),`
`,(0,i.jsx)(e.li,{children:"每个值都单独读取，因为参考控制器会拒绝较大的组合寄存器读取。因此，通过较慢的网关完成一次完整更新可能需要超过 30 秒。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"集成在设置期间无法连接"}),`
`,(0,i.jsxs)(e.h3,{id:"症状设置报告连接失败",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置报告连接失败",children:"#"}),"症状：设置报告连接失败"]}),`
`,(0,i.jsx)(e.p,{children:"在您提交连接和单元详细信息后，设置表单报告 Home Assistant 无法连接。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"对于网络设置，确认网关已通电且可从 Home Assistant 访问，然后检查其主机和 TCP 端口。"}),`
`,(0,i.jsx)(e.li,{children:"对于串行设置，确认所选的串行端口和波特率与 Modbus 总线匹配。"}),`
`,(0,i.jsx)(e.li,{children:"检查两个控制器的单元地址。"}),`
`,(0,i.jsx)(e.li,{children:"如果有其他 Modbus 客户端共享同一网关或串行总线，请暂时停止它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"实体间歇性变为不可用"}),`
`,(0,i.jsxs)(e.h3,{id:"症状部分或全部实体变为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状部分或全部实体变为不可用",children:"#"}),"症状：部分或全部实体变为不可用"]}),`
`,(0,i.jsx)(e.p,{children:"较慢的网关、繁忙的串行线路或其他客户端可能导致轮询周期超时。一个子系统中的故障只会影响该子系统中的实体。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["检查 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})," 中是否有 Modbus 超时或响应不匹配。"]}),`
`,(0,i.jsx)(e.li,{children:"确保没有外部客户端过于频繁地轮询同一网关。"}),`
`,(0,i.jsx)(e.li,{children:"确认网关能够隔离不同的 TCP 客户端，或者仅使用 Home Assistant 作为客户端。"}),`
`,(0,i.jsx)(e.li,{children:"等待下一个轮询周期。该集成会自动重新连接并重试。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"某个实体显示意外值"}),`
`,(0,i.jsxs)(e.h3,{id:"症状某个值与安装不匹配",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状某个值与安装不匹配",children:"#"}),"症状：某个值与安装不匹配"]}),`
`,(0,i.jsx)(e.p,{children:"寄存器映射可能与参考安装所使用的映射不同。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"从 aerosmart 设备页面下载诊断信息。"}),`
`,(0,i.jsx)(e.li,{children:"将原始值与 aerosmart 控制器显示的值进行比较。"}),`
`,(0,i.jsx)(e.li,{children:"在向集成所有者报告不匹配时，请包含受影响的实体和诊断信息。"}),`
`]}),`
`]}),`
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
`,(0,i.jsx)(e.p,{children:"当集成被卸载时，Home Assistant 会释放其对共享 Modbus 连接的使用。"})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faerosmart.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"控制项",text:"控制项",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"aerosmart-自动化示例",text:"aerosmart 自动化示例",depth:2},{id:"自动化当-co2-水平过高时通知",text:"自动化：当 CO2 水平过高时通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置报告连接失败",text:"症状：设置报告连接失败",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"症状部分或全部实体变为不可用",text:"症状：部分或全部实体变为不可用",depth:3},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状某个值与安装不匹配",text:"症状：某个值与安装不匹配",depth:3},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"aerosmart",headingTitle:"aerosmart",frontmatter:{title:"aerosmart",ha_release:2026.11,ha_categories:["climate.fans_ventilation","climate.heat_pumps_air_conditioning"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@kayloehmann"],ha_domain:"aerosmart",ha_platforms:["binary_sensor","number","select","sensor"],ha_integration_type:"device",ha_quality_scale:"bronze",ha_category:["Fans & ventilation","Heat pumps & air conditioning"],description:"有关如何将 aerosmart 通风与热泵系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 aerosmart 通风与热泵系统集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);