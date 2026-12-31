"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["s7y"],{ms(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"my-pv",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#my-pv",children:"#"}),"my-PV"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"my-PV"})," 集成 让您可以从 Home Assistant 控制和监控 ",(0,r.jsx)(e.a,{href:"https://www.my-pv.com/",rel:"noopener noreferrer",target:"_blank",children:"my-PV"})," 生产的设备。my-PV 制造的电力电子设备可将多余的太阳能电力转化为热能，例如驱动热水箱中的加热元件。"]}),`
`,(0,r.jsx)(e.p,{children:"该集成通过您的本地网络直接与设备通信。无需云账户。"}),`
`,(0,r.jsxs)(e.h2,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在仪表盘或能源相关卡片上监控水箱温度、加热功率和光伏（PV）功率。"}),`
`,(0,r.jsx)(e.li,{children:"从 Home Assistant 更改热水目标温度，例如在晴天储存更多热量。"}),`
`,(0,r.jsx)(e.li,{children:"通过 自动化 开启或关闭热水加热，或启用或禁用增压模式，例如在您外出度假时。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下设备受此集成支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"AC ELWA 2"}),`
`,(0,r.jsx)(e.li,{children:"AC•THOR 系列"}),`
`,(0,r.jsx)(e.li,{children:"HEA•THOR IoT"}),`
`,(0,r.jsx)(e.li,{children:"SOL•THOR"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"不支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"以下设备不受此集成支持："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"AC ELWA-E"}),`
`,(0,r.jsx)(e.li,{children:"ELWA 浸入式加热器"}),`
`,(0,r.jsx)(e.li,{children:"WiFi Meter"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您尝试添加不受支持的设备，设置将停止，并显示设备不受支持的消息。"}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"my-PV 设备必须与 Home Assistant 连接到同一网络，如果设备未被自动发现，您需要知道其 IP 地址或主机名。"}),`
`,(0,r.jsxs)(e.li,{children:["根据固件版本，您的设备可能需要密码。如果您未设置自定义密码，请改用",(0,r.jsx)(e.strong,{children:"设备密钥"}),"。您可以在 my-PV 设备的 [mdi:information-outline] ",(0,r.jsx)(e.strong,{children:"Info"})," 菜单中找到设备密钥。对于 HEA•THOR IoT，设备密钥印在设备标签上。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"您可以通过 my-PV 设备的网页界面更改密码。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 my-PV device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=my_pv",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=my_pv",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"my-PV"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 可以使用 DHCP 和 zeroconf 自动发现网络上的 my-PV 设备。被发现的设备会显示在 ",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"})," 下，您可以在其中选择 ",(0,r.jsx)(e.strong,{children:"添加"})," 来进行设置。如果您的设备未被发现，您可以手动添加。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：my-PV 设备的 IP 地址或主机名。您可以在路由器或设备的网页界面中找到它。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：my-PV 设备的密码或设备密钥。仅当您的设备需要身份验证时才会要求输入。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成为每台 my-PV 设备添加一个设备。设备信息包括型号、序列号、固件和硬件版本，以及指向设备网页界面的链接。"}),`
`,(0,r.jsx)(e.p,{children:"创建哪些实体取决于您的设备型号、其固件以及配置方式。该集成仅为设备报告的值创建实体。"}),`
`,(0,r.jsxs)(e.h3,{id:"热水器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,r.jsxs)(e.p,{children:["当设备配置为热水加热并连接了温度传感器时，会创建一个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/water_heater/index.html",children:"热水器"}),"实体。它提供："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"当前温度"}),"：温度传感器测量的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标温度"}),"：热水目标温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"运行模式"}),"：",(0,r.jsx)(e.code,{children:"Off"})," 或 ",(0,r.jsx)(e.code,{children:"Electric"}),"。您还可以使用开启和关闭动作。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"空调climate",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),`
`,(0,r.jsxs)(e.p,{children:["当设备配置为空间加热并连接了温度传感器时，会创建一个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/climate/index.html",children:"空调（climate）"}),"实体。它提供："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"当前温度"}),"：温度传感器测量的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标温度"}),"：空间目标温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HVAC 模式"}),"：",(0,r.jsx)(e.code,{children:"Off"})," 或 ",(0,r.jsx)(e.code,{children:"Heat"}),"。您还可以使用开启和关闭动作。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"热水加热"}),"：当设备配置为热水加热但未连接温度传感器时，会创建一个以设备命名的开关，而不是热水器实体。用它来开启或关闭加热。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"增压模式"}),"：在提供简单开/关设置的设备上启用或禁用增压模式。这不会启动或停止增压加热本身；它只是设置设备是否允许增压。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"增压模式"}),"：在可以通过不同输出进行增压的设备上，选择增压目标：",(0,r.jsx)(e.code,{children:"Off"}),"（禁用增压模式）、",(0,r.jsx)(e.code,{children:"On"}),"（主负载，通常是加热元件）、",(0,r.jsx)(e.code,{children:"Relay"}),"、",(0,r.jsx)(e.code,{children:"SELV relay"})," 或 ",(0,r.jsx)(e.code,{children:"AUX relay"}),"。可用选项取决于您的设备。与开关一样，这是配置增压模式，不会启动或停止增压加热本身。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"增压目标温度"}),"：增压期间热水被加热到的温度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最小迟滞"}),"：温度必须低于目标温度多少才会重新开始加热。默认禁用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最大迟滞"}),"：温度必须高于目标温度多少才会停止加热。默认禁用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备状态"}),"：设备正在做什么：",(0,r.jsx)(e.code,{children:"Standby"}),"、",(0,r.jsx)(e.code,{children:"Heat"}),"、",(0,r.jsx)(e.code,{children:"Boost"}),"、",(0,r.jsx)(e.code,{children:"Heating finished"}),"、",(0,r.jsx)(e.code,{children:"No connection / Disabled"}),"、",(0,r.jsx)(e.code,{children:"Failure"})," 或 ",(0,r.jsx)(e.code,{children:"Block active"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"功率"}),"：设备当前用于加热的功率。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度 1"})," 到 ",(0,r.jsx)(e.strong,{children:"温度 4"}),"：连接的传感器测量的温度。如果只有一个传感器可用，实体名称为 ",(0,r.jsx)(e.strong,{children:"Temperature"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"L1 相电流"})," 到 ",(0,r.jsx)(e.strong,{children:"L3 相电流"}),"：每相的电流。在单相设备上，实体名称为 ",(0,r.jsx)(e.strong,{children:"Current"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"L1 相电压"})," 到 ",(0,r.jsx)(e.strong,{children:"L3 相电压"}),"：每相的电压。在单相设备上，实体名称为 ",(0,r.jsx)(e.strong,{children:"Voltage"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"PV 功率"})," 和 ",(0,r.jsx)(e.strong,{children:"PV 电压"}),"：直接连接到设备的太阳能电池板的功率和电压，适用于支持此功能的设备。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"以下诊断传感器默认禁用："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备温度"}),"：设备功率级的内部温度。"]}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"市电频率"})}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"网络模式"}),"：",(0,r.jsx)(e.code,{children:"LAN"}),"、",(0,r.jsx)(e.code,{children:"WLAN"})," 或 ",(0,r.jsx)(e.code,{children:"AP"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"运行时间"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"Wi-Fi 信号强度"})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重启"}),"：重启 my-PV 设备。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"固件"}),"：显示设备上安装的固件版本以及可用的最新版本。当有较新版本可用时，您可以从 Home Assistant 安装它。在安装更新期间，实体会显示其进度。设备大约每天检查一次新固件。仅当设备同时报告其已安装和最新固件版本时才会创建此实体。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsx)(e.p,{children:"以下是一些帮助您入门的想法。请将实体 ID 替换为您自己设备的实体 ID。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化在晴朗的下午提高热水温度",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在晴朗的下午提高热水温度",children:"#"}),"自动化：在晴朗的下午提高热水温度"]}),`
`,(0,r.jsx)(e.p,{children:"在晴天，太阳能电力通常多于您的需求。通过在中午左右提高目标温度，您的热水箱可以将更多能量以热量的形式储存起来。此示例使用天气实体，因此您需要在 Home Assistant 中设置一个天气集成。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：时间：在 12:00"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"条件"}),"：实体状态：您的天气实体为 ",(0,r.jsx)(e.code,{children:"Sunny"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：热水器：设置目标温度
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：您的 my-PV 热水器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"温度"}),"：65"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"温度单位为您的 Home Assistant 所使用的单位。此示例假设为摄氏度。如果您的 Home Assistant 使用华氏度，请改用 149。请确保该值在您设备的温度范围内。"}),`
`,(0,r.jsx)(e.p,{children:"目标温度将保持在新值，直到您更改它。要恢复到您常用的温度，请创建第二个自动化将其设置回去，例如在 18:00。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"在晴朗的下午提高热水温度的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Raise hot water temperature on sunny afternoons"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "12:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: weather.home"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "sunny"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: water_heater.set_temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.my_pv_ac_thor_9s"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 65"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化外出时关闭热水加热",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化外出时关闭热水加热",children:"#"}),"自动化：外出时关闭热水加热"]}),`
`,(0,r.jsxs)(e.p,{children:["当您外出度假时，无需保持热水箱温暖。此示例使用一个开关型 辅助元素 来告诉 Home Assistant 您已外出。要创建一个，请前往 ",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"})," > ",(0,r.jsx)(e.strong,{children:"辅助元素"}),"，选择 ",(0,r.jsx)(e.strong,{children:"创建辅助元素"})," > ",(0,r.jsx)(e.strong,{children:"开关（Toggle）"}),"，并将其命名为例如 ",(0,r.jsx)(e.code,{children:"Vacation mode"}),"。离开时打开该开关。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：实体状态：",(0,r.jsx)(e.code,{children:"Vacation mode"})," 变为 ",(0,r.jsx)(e.code,{children:"On"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：热水器：关闭
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：您的 my-PV 热水器"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要在您返回时重新开启加热，请创建第二个自动化，在 ",(0,r.jsx)(e.code,{children:"Vacation mode"})," 变为 ",(0,r.jsx)(e.code,{children:"Off"})," 时触发，并对您的 my-PV 热水器使用 ",(0,r.jsx)(e.strong,{children:"热水器：开启"})," 动作。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"外出时关闭热水加热的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off hot water heating when away"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: input_boolean.vacation_mode"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: water_heater.turn_off"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.my_pv_ac_thor_9s"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"my-PV"})," 集成每 5 秒轮询一次设备。如果设备报告收到的请求过多，该集成会保留最后已知的值，并将轮询间隔放慢至每 10 秒。"]}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,r.jsx)(e.p,{children:"如果您设备的 IP 地址或主机名发生更改，您可以在不移除集成的情况下更新它。如果设备在新 IP 地址上被发现，Home Assistant 会自动更新它。"}),`
`,(0,r.jsx)(e.p,{children:"要手动更改："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"my-PV"})," 集成。"]}),`
`,(0,r.jsxs)(e.li,{children:["在条目旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"输入新的 IP 地址或主机名。如果设备要求输入 Home Assistant 尚未拥有的密码，系统会要求您输入。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"新地址必须属于同一设备。如果您输入了另一台 my-PV 设备的地址，重新配置将停止，并显示序列号不匹配的消息。"}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体在集成设置时创建。如果您更改了设备的配置，例如连接额外的温度传感器或在热水和空间加热之间切换，请重新加载集成以更新实体。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法找到或连接到设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法找到或连接到设备",children:"#"}),"无法找到或连接到设备"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"检查设备是否已通电并连接到您的网络，以及您是否可以通过浏览器打开其网页界面。"}),`
`,(0,r.jsx)(e.li,{children:"确保 Home Assistant 和设备在同一网络上。除非您的网络转发 mDNS，否则发现功能无法跨 VLAN 或子网工作。"}),`
`,(0,r.jsx)(e.li,{children:"在路由器中为设备分配固定的 IP 地址，这样其地址就不会更改。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"身份验证失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身份验证失败",children:"#"}),"身份验证失败"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["检查您输入的是否为在设备上设置的自定义密码。如果未设置自定义密码，请使用 [mdi:information-outline] ",(0,r.jsx)(e.strong,{children:"Info"})," 菜单中的设备密钥，对于 HEA•THOR IoT，则使用设备标签上的设备密钥。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您在设置后更改了设备上的密码，Home Assistant 会通知您需要重新进行身份验证。按照 ",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"})," 下的通知操作，并输入新密码。所有实体和设置都会保留。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"更改设置时出现请求过多",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改设置时出现请求过多",children:"#"}),"更改设置时出现“请求过多”"]}),`
`,(0,r.jsx)(e.p,{children:"设备限制了接受请求的频率。请等待几秒钟后重试。"}),`
`,(0,r.jsxs)(e.h3,{id:"缺少实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缺少实体",children:"#"}),"缺少实体"]}),`
`,(0,r.jsx)(e.p,{children:"实体仅为设备报告的值创建。请在 my-PV 设备的网页界面中检查配置，然后重新加载集成。某些诊断实体默认禁用，需要先启用。"}),`
`,(0,r.jsxs)(e.h3,{id:"设备不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备不可用",children:"#"}),"设备不可用"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Home Assistant 与设备失去连接，其实体将变为不可用。一旦设备响应，它们就会再次变为可用。检查设备是否已通电并且仍具有相同的 IP 地址。如果地址已更改，请按照",(0,r.jsx)(e.a,{href:"#reconfiguration",children:"重新配置"}),"中的说明进行更新。"]}),`
`,(0,r.jsxs)(e.h3,{id:"报告问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,r.jsxs)(e.p,{children:["报告问题时，请包含该集成的诊断信息。前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"my-PV"})," 集成，选择条目旁边的三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(e.strong,{children:"下载诊断数据"}),"。密码、IP 地址、MAC 地址和序列号将从诊断文件中移除。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(d,{...s})}):d(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmy_pv.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"热水器",text:"热水器",depth:3},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"开关",text:"开关",depth:3},{id:"选择",text:"选择",depth:3},{id:"数字",text:"数字",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"更新",text:"更新",depth:3},{id:"示例",text:"示例",depth:2},{id:"自动化在晴朗的下午提高热水温度",text:"自动化：在晴朗的下午提高热水温度",depth:3},{id:"自动化外出时关闭热水加热",text:"自动化：外出时关闭热水加热",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法找到或连接到设备",text:"无法找到或连接到设备",depth:3},{id:"身份验证失败",text:"身份验证失败",depth:3},{id:"更改设置时出现请求过多",text:"更改设置时出现“请求过多”",depth:3},{id:"缺少实体",text:"缺少实体",depth:3},{id:"设备不可用",text:"设备不可用",depth:3},{id:"报告问题",text:"报告问题",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"my-PV",headingTitle:"my-PV",frontmatter:{title:"my-PV",ha_release:2026.1,ha_domain:"my_pv",ha_integration_type:"device",ha_category:["Solar & batteries","Water heaters","Thermostats & heating"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@my-pv","@rrooggiieerr"],ha_platforms:["button","climate","diagnostics","number","select","sensor","switch","update","water_heater"],description:"将 my-PV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 my-PV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);