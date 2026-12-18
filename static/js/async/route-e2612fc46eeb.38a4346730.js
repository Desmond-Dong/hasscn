"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5yk"],{LA(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"greencell",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#greencell",children:"#"}),"Greencell"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Greencell"})," 集成 集成可让你通过 MQTT 将 Greencell 电动汽车充电设备连接到 Home Assistant。它会监控设备状态并测量电压、电流和功率等电气参数，提供实时遥测数据和充电会话数据，用于仪表盘和自动化。你还可以从 Home Assistant 启动和停止充电。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["目前，该集成仅支持 ",(0,i.jsx)(s.a,{href:"https://greencell.global/habuden",rel:"noopener noreferrer",target:"_blank",children:"HabuDen"})," 设备。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Greencell GC App"}),`
`,(0,i.jsx)(s.li,{children:"Greencell GC 账户"}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#to-add-a-device-to-the-greencell-gc-app",children:"已将设备添加到 Greencell App"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#configure-your-device-using-the-gc-app",children:"已在 Greencell App 中配置设备"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"将设备添加到-greencell-gc-app",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设备添加到-greencell-gc-app",children:"#"}),"将设备添加到 Greencell GC App"]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该应用通过低功耗蓝牙（BLE）连接，因此在设置过程中请将手机靠近设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"将设备添加到-greencell-gc-app-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设备添加到-greencell-gc-app-1",children:"#"}),"将设备添加到 Greencell GC App"]}),`
`,(0,i.jsxs)(s.p,{children:["添加设备的说明可在",(0,i.jsx)(s.a,{href:"https://docs.greencell.global/manuals/GC-HabuDen-Installation.pdf",rel:"noopener noreferrer",target:"_blank",children:"官方安装指南（PDF）"}),"中找到。请参阅从",(0,i.jsx)(s.strong,{children:"第 24 页"}),"开始的第 8 章。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用-gc-app-配置设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-gc-app-配置设备",children:"#"}),"使用 GC App 配置设备"]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在将设备添加到 Home Assistant 中的 Greencell 集成之前，必须先",(0,i.jsx)(s.a,{href:"#adding-a-device-to-the-greencell-gc-app",children:"将其添加到 Greencell GC App"})]}),`
`,(0,i.jsx)(s.li,{children:"该应用通过低功耗蓝牙（BLE）连接，因此在设置过程中请将手机靠近设备。"}),`
`,(0,i.jsx)(s.li,{children:"设备配置并添加完成后，日常使用不再需要该应用。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"使用-greencell-gc-app-配置设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-greencell-gc-app-配置设备",children:"#"}),"使用 Greencell GC App 配置设备"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["打开 GC App，确保设备已",(0,i.jsx)(s.strong,{children:"添加到你的账户"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["进入设备的",(0,i.jsx)(s.strong,{children:"设置"}),`（点击设备卡片右上角的齿轮图标）。
应用会显示`,(0,i.jsx)(s.strong,{children:"设置"}),"界面："]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/greencell/main_menu_screen_greencell_hass.jpeg",alt:"高级设置菜单"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在",(0,i.jsx)(s.strong,{children:"设置"}),"中，打开 ",(0,i.jsx)(s.strong,{children:"Home Assistant"}),`。
如果设备从未添加到 Home Assistant，或该集成之前被禁用，你将看到默认界面：`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/greencell/default_screen_greencell_hass.jpeg",alt:"默认 Home Assistant 集成界面"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["通过开关启用该集成。然后点击",(0,i.jsx)(s.strong,{children:"更改配置数据"}),"以打开 MQTT 设置界面："]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/greencell/device_configuration_screen_greencell_hass.jpeg",alt:"设备配置界面"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"填写 MQTT 连接详情："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"MQTT 服务器地址"})," – 你的 MQTT 代理（broker）的主机名或 IP（例如 ",(0,i.jsx)(s.code,{children:"mqtt.local"})," 或 ",(0,i.jsx)(s.code,{children:"192.168.1.10"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"MQTT 代理端口"})," – 代理的 TCP 端口（例如 ",(0,i.jsx)(s.code,{children:"1883"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"用户名"})," ",(0,i.jsx)(s.em,{children:"（可选）"})," – 如果你的代理需要身份验证，则填写 MQTT 用户名。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"密码"})," ",(0,i.jsx)(s.em,{children:"（可选）"})," – 上述用户的 MQTT 密码。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["点击",(0,i.jsx)(s.strong,{children:"保存"}),`。设备会存储设置并尝试连接到 MQTT 代理。
应用会显示进度界面：`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/greencell/waiting_for_connection_screen_greencell_hass.jpeg",alt:"等待连接界面"})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"连接结果"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"已连接"})," – 设备已成功连接到 MQTT 代理。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"连接中 → 约 30 秒后出错"})," – 会显示以下情况之一："]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"网络错误"})," – 设备无法连接到 MQTT 代理（地址/端口错误、代理宕机，或网络/防火墙问题）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"身份验证错误"})," – 设备已连接到服务器，但身份验证失败（用户名/密码错误）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Greencell device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=greencell",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=greencell",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Greencell"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"集成模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成模式",children:"#"}),"集成模式"]}),`
`,(0,i.jsxs)(s.p,{children:["Greencell 提供三个与 Home Assistant 集成的级别，以满足不同用户的需求。要更改集成模式，请在 Greencell GC App 中打开 Home Assistant 设置。有关如何在应用中找到此设置，请参阅",(0,i.jsx)(s.a,{href:"#to-configure-a-device-using-the-greencell-gc-app",children:"配置章节"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"DISABLE"}),"：集成已禁用 – 设备不连接到 MQTT 代理，所有实体均被禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"READ"}),"：只读 – 设备发送测量数据（电压、电流、功率）和状态，并忽略在相关主题上收到的命令，",(0,i.jsx)(s.code,{children:"QUERY"})," 命令除外。",(0,i.jsx)(s.strong,{children:"充电"}),"开关会显示充电状态，但你无法用它来启动或停止充电。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EXECUTE"}),"：完全访问 – 设备发送测量数据，并响应在相关主题上收到的命令（",(0,i.jsx)(s.code,{children:"START"}),"、",(0,i.jsx)(s.code,{children:"STOP"}),"、",(0,i.jsx)(s.code,{children:"SET_CURRENT"}),"、",(0,i.jsx)(s.code,{children:"QUERY"}),"）。所有受支持的实体均已启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Greencell"})," 集成 集成提供以下实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电功率"}),"：EVSE 的瞬时充电功率（W）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L1 相电流"}),"：L1 相的电流测量值（A）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L2 相电流"}),"：L2 相的电流测量值（A）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L3 相电流"}),"：L3 相的电流测量值（A）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L1 相电压"}),"：L1 相的电压测量值（V）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L2 相电压"}),"：L2 相的电压测量值（V）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"L3 相电压"}),"：L3 相的电压测量值（V）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EVSE 状态"}),`：EVSE 的当前状态。可能的值：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"UNAVAILABLE"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"IDLE"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"CONNECTED"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"WAITING_FOR_CAR"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"CHARGING"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"FINISHED"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"ERROR_CAR"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"ERROR_EVSE"})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"充电"}),"：启动或停止充电。当设备正在充电或等待车辆开始充电时，开关处于开启状态。控制充电需要设备以 ",(0,i.jsx)(s.strong,{children:"EXECUTE"})," ",(0,i.jsx)(s.a,{href:"#integration-modes",children:"集成模式"}),"运行。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"将新设备添加到-home-assistant",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将新设备添加到-home-assistant",children:"#"}),"将新设备添加到 Home Assistant"]}),`
`,(0,i.jsx)(s.p,{children:"要将新设备添加到 Home Assistant，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["将 Greencell 设备添加到 Greencell GC App，并以 ",(0,i.jsx)(s.strong,{children:"DISABLE"})," 以外的模式配置设备。"]}),`
`,(0,i.jsx)(s.li,{children:"通过 MQTT 集成将 MQTT 代理添加到 Home Assistant。"}),`
`,(0,i.jsx)(s.li,{children:"设备应会被自动发现，并创建所有可用实体。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"该集成尚不支持设置充电电流。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法设置设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置设备",children:"#"}),"无法设置设备"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状没有设备响应发现请求",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状没有设备响应发现请求",children:"#"}),"症状：“没有设备响应发现请求”"]}),`
`,(0,i.jsx)(s.p,{children:"在尝试设置集成时，表单显示消息“没有设备响应发现请求”。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"在 30 秒内没有设备响应 Greencell 集成发送的广播发现消息。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保设备已连接到 Wi-Fi 网络。"}),`
`,(0,i.jsx)(s.li,{children:"确认设备已在 GC App 中配置，并且 Home Assistant 集成已启用。"}),`
`,(0,i.jsxs)(s.li,{children:[`检查 MQTT 代理设置：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"地址/主机名和端口正确。"}),`
`,(0,i.jsx)(s.li,{children:"凭据（用户名/密码）正确（如需要）。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"确认你的 HA 主机可以访问该代理（防火墙、Docker 网络、VLAN）。"}),`
`,(0,i.jsx)(s.li,{children:"确保没有软件（防火墙/IPS）阻止对代理的访问。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"我的设备不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的设备不可用",children:"#"}),"我的设备不可用"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"配置成功后，设备停止上报并变为不可用。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查设备是否已通电。"}),`
`,(0,i.jsx)(s.li,{children:"确保设备保持连接到 Wi-Fi（信号强度、AP 漫游）。"}),`
`,(0,i.jsxs)(s.li,{children:["在 GC App 中确认设备显示",(0,i.jsx)(s.strong,{children:"已连接"}),"，并且 HA 集成已启用。"]}),`
`,(0,i.jsx)(s.li,{children:"检查 MQTT 代理日志中的断开连接/身份验证失败情况，并确认设备正在发布主题。"}),`
`,(0,i.jsx)(s.li,{children:"如果以上方法无效，请联系 Greencell 支持。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"无法启动或停止充电",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法启动或停止充电",children:"#"}),"无法启动或停止充电"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状设备不允许-home-assistant-执行命令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备不允许-home-assistant-执行命令",children:"#"}),"症状：“设备不允许 Home Assistant 执行命令”"]}),`
`,(0,i.jsxs)(s.p,{children:["当你打开或关闭",(0,i.jsx)(s.strong,{children:"充电"}),"开关时，Home Assistant 显示消息“设备不允许 Home Assistant 执行命令。请在设备设置中启用它。”"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["设备以 ",(0,i.jsx)(s.strong,{children:"READ"})," ",(0,i.jsx)(s.a,{href:"#integration-modes",children:"集成模式"}),"运行，因此会忽略来自 Home Assistant 的启动和停止命令。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.p,{children:["在 Greencell GC App 中，打开 Home Assistant 设置并将集成模式更改为 ",(0,i.jsx)(s.strong,{children:"EXECUTE"}),"。有关如何在应用中找到此设置，请参阅",(0,i.jsx)(s.a,{href:"#to-configure-a-device-using-the-greencell-gc-app",children:"配置章节"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"我的设备显示车辆错误或evse-错误状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的设备显示车辆错误或evse-错误状态",children:"#"}),"我的设备显示“车辆错误”或“EVSE 错误”状态"]}),`
`,(0,i.jsxs)(s.h4,{id:"描述-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["设备状态传感器指示",(0,i.jsx)(s.strong,{children:"车辆错误"}),"或 ",(0,i.jsx)(s.strong,{children:"EVSE 错误"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查你的车辆是否有报告的充电错误或通知。"}),`
`,(0,i.jsx)(s.li,{children:"在 GC App 中，查看设备报告的具体错误。"}),`
`,(0,i.jsx)(s.li,{children:"联系 Greencell 支持，并附上上述收集到的错误详情。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"诊断",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断",children:"#"}),"诊断"]}),`
`,(0,i.jsx)(s.p,{children:"该集成提供诊断信息以帮助排除故障。要下载诊断数据："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择 Greencell 集成。"}),`
`,(0,i.jsxs)(s.li,{children:["打开三点 [mdi:dots-vertical] 菜单，然后选择",(0,i.jsx)(s.strong,{children:"下载诊断数据"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["下载的文件包括设备当前运行的",(0,i.jsx)(s.a,{href:"#integration-modes",children:"集成模式"}),"，以及通过 MQTT 接收到的最新值：电流、电压、功率和 EVSE 状态。设备的序列号会被脱敏，显示为 ",(0,i.jsx)(s.code,{children:"**REDACTED**"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"如果你就集成问题联系 Greencell 支持，请将此文件附在你的消息中。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"该集成遵循标准的集成移除流程。"}),`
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
`,(0,i.jsx)(s.p,{children:"删除集成后，请前往制造商的应用，并从那里也移除 Home Assistant 集成。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgreencell.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"将设备添加到-greencell-gc-app",text:"将设备添加到 Greencell GC App",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"将设备添加到-greencell-gc-app-1",text:"将设备添加到 Greencell GC App",depth:3},{id:"使用-gc-app-配置设备",text:"使用 GC App 配置设备",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"使用-greencell-gc-app-配置设备",text:"使用 Greencell GC App 配置设备",depth:3},{id:"配置",text:"配置",depth:2},{id:"集成模式",text:"集成模式",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"将新设备添加到-home-assistant",text:"将新设备添加到 Home Assistant",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置设备",text:"无法设置设备",depth:3},{id:"症状没有设备响应发现请求",text:"症状：“没有设备响应发现请求”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"我的设备不可用",text:"我的设备不可用",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"无法启动或停止充电",text:"无法启动或停止充电",depth:3},{id:"症状设备不允许-home-assistant-执行命令",text:"症状：“设备不允许 Home Assistant 执行命令”",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"我的设备显示车辆错误或evse-错误状态",text:"我的设备显示“车辆错误”或“EVSE 错误”状态",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"诊断",text:"诊断",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Greencell",headingTitle:"Greencell",frontmatter:{title:"Greencell",ha_release:2026.7,ha_domain:"greencell",ha_integration_type:"device",ha_category:["EV charging"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@BrzezowskiGC"],ha_platforms:["diagnostics","sensor","switch"],description:"关于如何在 Home Assistant 中使用 Greencell EVSE 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用 Greencell EVSE 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);