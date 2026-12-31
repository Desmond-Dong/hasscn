"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ur8"],{NYi(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"viessmann-vicare",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#viessmann-vicare",children:"#"}),"Viessmann ViCare"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Viessmann ViCare"})," 集成 将 Home Assistant 连接到 ",(0,n.jsx)(s.a,{href:"https://www.viessmann-climatesolutions.com",rel:"noopener noreferrer",target:"_blank",children:"Viessmann"})," 云，即 ViCare 应用所使用的同一个云。它显示您的设备上报的数值，并让您可以从 Home Assistant 控制供暖、生活热水（",(0,n.jsx)(s.abbr,{title:"domestic hot water",children:"DHW"}),"）和通风。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"您在 ViCare 应用中能看到的设备都可以添加到 Home Assistant。该集成可识别以下设备系列："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"燃气锅炉"}),"：Vitodens、Vitocrossal 和 Vitopend"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"燃油锅炉"}),"：Vitoladens、Vitorondens 和 Vitoradial"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"颗粒燃料锅炉"}),"：Vitoligno"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热泵"}),"：Vitocal，包括 Vitocaldens 等混合系统"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"燃料电池供暖"}),"：Vitovalor 和 Vitoblo"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电力储存"}),"：Vitocharge VX3"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"通风"}),"：Vitoair 和 Vitovent 机组，以及 Vitopure 空气净化器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"软水器"}),"：Vitoset Aqua"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"ViCare Smart Climate"}),"：散热器恒温器、房间传感器、地暖分配器和中继器"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"内置 Wi-Fi 的新设备直接连接到云。较旧的设备需要 Vitoconnect 网关。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 需要在 Viessmann 开发者门户中拥有自己的 API 客户端："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["使用您的 ViCare 应用账户登录 ",(0,n.jsx)(s.a,{href:"https://app.developer.viessmann-climatesolutions.com",rel:"noopener noreferrer",target:"_blank",children:"Viessmann 开发者门户"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在仪表盘的 ",(0,n.jsx)(s.strong,{children:"Clients"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add"}),` 并使用以下设置创建一个客户端：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Name"}),"：",(0,n.jsx)(s.code,{children:"HomeAssistant"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Redirect URIs"}),"：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`,(0,n.jsxs)(s.li,{children:["如果表单提供 ",(0,n.jsx)(s.strong,{children:"Google reCAPTCHA"}),"，请将其禁用。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["复制新客户端的 ",(0,n.jsx)(s.strong,{children:"Client ID"}),"。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
新客户端可能需要长达一小时才能生效。在此之前，Home Assistant 找不到任何设备。`})}),`
`,(0,n.jsxs)(s.p,{children:["当 Home Assistant 在设置过程中要求输入应用凭据时，请输入 ",(0,n.jsx)(s.strong,{children:"Client ID"}),"。",(0,n.jsx)(s.strong,{children:"Client Secret"})," 字段不会被使用，因此您可以输入任意值。"]}),`
`,(0,n.jsx)(s.p,{children:"API 访问是免费的。Viessmann 目前不提供付费方案。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Viessmann ViCare hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vicare",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vicare",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Viessmann ViCare"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"该集成为设备上报的数据点创建实体，因此实体因设备而异。单个物理设备通常具有多种类型的实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"供暖",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#供暖",children:"#"}),"供暖"]}),`
`,(0,n.jsxs)(s.p,{children:["每个供暖回路都有一个 ",(0,n.jsx)(s.strong,{children:"Heating"})," 气候实体。如果设备测量室温，它显示室温，否则显示供水温度。"]}),`
`,(0,n.jsx)(s.p,{children:"气候实体的 HVAC 模式映射到 Viessmann 的运行模式："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"off"}),"：",(0,n.jsx)(s.code,{children:"standby"}),"，关闭供暖和生活热水。没有待机功能的设备则使用 ",(0,n.jsx)(s.code,{children:"dhw"}),"（仅热水）或 ",(0,n.jsx)(s.code,{children:"forcedReduced"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"heat"}),"：",(0,n.jsx)(s.code,{children:"forcedNormal"}),"，持续以正常温度供暖。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"auto"}),"：设备支持的 ",(0,n.jsx)(s.code,{children:"dhwAndHeatingCooling"}),"、",(0,n.jsx)(s.code,{children:"dhwAndHeating"}),"、",(0,n.jsx)(s.code,{children:"heatingCooling"})," 和 ",(0,n.jsx)(s.code,{children:"heating"})," 中的第一个。这些模式遵循设备中编程的时间表，在降低温度和正常温度之间切换。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"cool"}),"：",(0,n.jsx)(s.code,{children:"cooling"}),"，适用于可以制冷的热泵。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["每个供暖回路还有一个 ",(0,n.jsx)(s.strong,{children:"Operating mode"})," 选择器，提供设备上报的所有运行模式，例如 ",(0,n.jsx)(s.strong,{children:"DHW only"}),"、",(0,n.jsx)(s.strong,{children:"DHW and heating"})," 或 ",(0,n.jsx)(s.strong,{children:"Standby"}),"。气候实体将其中多个模式映射到同一个 HVAC 模式，但选择器会直接设置每一个模式。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"climate.set_temperature"})," 动作会更改当前活动程序的温度：遵循您的时间表的降低温度或正常温度，或者如果预设处于活动状态则为该预设的温度。预设 ",(0,n.jsx)(s.em,{children:"eco"})," 和 ",(0,n.jsx)(s.em,{children:"comfort"})," 是 Viessmann 的同名程序，并在 8 小时后结束。Eco 将目标温度降低 3 °C，comfort 则加热到您配置的温度。数字实体用于设置降低、正常和 comfort 程序的温度，以及供暖曲线的斜率和偏移。"]}),`
`,(0,n.jsxs)(s.p,{children:["假期程序显示为 ",(0,n.jsx)(s.strong,{children:"Holiday"})," 和 ",(0,n.jsx)(s.strong,{children:"Holiday at home"})," 二进制传感器，并带有其开始和结束日期的传感器。"]}),`
`,(0,n.jsxs)(s.h3,{id:"热水",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水",children:"#"}),"热水"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Domestic hot water"})," 热水器实体显示热水温度并设置其目标温度。它无法打开或关闭热水。如果您的设备有 ",(0,n.jsx)(s.strong,{children:"DHW operating mode"})," 选择器，请使用它，或使用供暖回路的 ",(0,n.jsx)(s.strong,{children:"Operating mode"})," 选择器。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Activate one-time charge"})," 按钮加热热水一次，也可以在时间表之外进行。根据设备的不同，它会加热到正常温度或 ",(0,n.jsx)(s.strong,{children:"DHW secondary temperature"}),"。",(0,n.jsx)(s.strong,{children:"Deactivate one-time charge"})," 按钮可停止加热。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的设备有生活热水循环泵，您可以使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/vicare.get_circulation_schedule/index.html",children:"Get circulation schedule"})," 动作读取其每周时间表，并使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/vicare.set_circulation_schedule/index.html",children:"Set circulation schedule"})," 动作进行更改。"]}),`
`,(0,n.jsxs)(s.h3,{id:"通风",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通风",children:"#"}),"通风"]}),`
`,(0,n.jsxs)(s.p,{children:["通风机组显示为带有其风速和预设的风扇。它们的快速模式（quickmode），例如 ",(0,n.jsx)(s.strong,{children:"Intensive"}),"、",(0,n.jsx)(s.strong,{children:"Eco"}),"、",(0,n.jsx)(s.strong,{children:"Boost"})," 和 ",(0,n.jsx)(s.strong,{children:"Silent"}),"，显示为开关。一次只能激活一个快速模式，因此在打开另一个之前请先关闭当前激活的模式。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"传感器和二进制传感器涵盖温度、压力、能源和燃气消耗、压缩机和燃烧器状态等，具体取决于您的设备上报的内容。"}),`
`,(0,n.jsxs)(s.p,{children:["ViCare 房间控制的各个房间显示为名为 ",(0,n.jsx)(s.strong,{children:"Room 0"}),"、",(0,n.jsx)(s.strong,{children:"Room 1"})," 等的独立设备，每个设备都有一个温度传感器和一个湿度传感器，以及一个 ",(0,n.jsx)(s.strong,{children:"Window"})," 和一个 ",(0,n.jsx)(s.strong,{children:"Condensation risk"})," 二进制传感器。Viessmann API 不提供房间名称，因此请根据需要重命名设备并将其分配到区域。"]}),`
`,(0,n.jsx)(s.p,{children:"Vitoset Aqua 软水器具有以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Salt supply"}),"：盐可使用的天数"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Water consumption"}),"：总用水量（升）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Water consumption today"}),"：今日用水量（升）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Water flow"}),"：当前水流量（升/分钟）"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"上报其产生热量的热泵具有以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Heat production"}),"：当前热输出"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Heating heat production today"}),"：今日用于供暖的热量"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DHW heat production today"}),"：今日用于生活热水的热量"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["上报其内部泵的设备有一个 ",(0,n.jsx)(s.strong,{children:"Internal pump"})," 二进制传感器，显示泵是否正在运行。"]}),`
`,(0,n.jsx)(s.p,{children:"上报其内部泵调节幅度的设备具有以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Internal pump modulation"}),"：内部泵的当前调节幅度（百分比）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Internal pump target modulation"}),"：设备向内部泵请求的调节幅度（百分比）"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"并非每个设备都同时上报两者。有些燃气锅炉只上报目标值。"}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"viessmann-vicare-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#viessmann-vicare-自动化示例",children:"#"}),"Viessmann ViCare 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"将供暖接入 Home Assistant 后，您可以将其与其他设备结合使用，例如太阳能系统或气象站。以下是一些入门示例。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化利用太阳能盈余加热热水",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化利用太阳能盈余加热热水",children:"#"}),"自动化：利用太阳能盈余加热热水"]}),`
`,(0,n.jsx)(s.p,{children:"当您向电网输送超过 2 kW 太阳能电力持续 10 分钟时，将热水目标温度提高到 60 °C。设备仅在其热水时间表的时间段内加热热水，因此请确保时间表覆盖日照时段。在此示例中，电网功率传感器以负值表示输出。请使用第二个自动化（例如在晚上）再次降低目标温度。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您的电网功率传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低于"}),"：",(0,n.jsx)(s.code,{children:"-2000"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续"}),"：10 分钟"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：设置热水器目标温度
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您设备的 ",(0,n.jsx)(s.strong,{children:"Domestic hot water"})," 实体"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"温度"}),"：",(0,n.jsx)(s.code,{children:"60"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"用富余太阳能加热热水的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Hot water boost with solar surplus"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.grid_power"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: -2000"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: water_heater.set_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.vitocal_domestic_hot_water"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        temperature: 60"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化仅在夏季使用热水",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化仅在夏季使用热水",children:"#"}),"自动化：仅在夏季使用热水"]}),`
`,(0,n.jsx)(s.p,{children:"一旦室外持续一天保持温暖，就停止供暖，并继续供应热水。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您设备的 ",(0,n.jsx)(s.strong,{children:"Outside temperature"})," 传感器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"：",(0,n.jsx)(s.code,{children:"18"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续"}),"：24 小时"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：选择选项
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：您供暖回路的 ",(0,n.jsx)(s.strong,{children:"Operating mode"})," 选择器"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"选项"}),"：",(0,n.jsx)(s.strong,{children:"DHW only"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"仅在夏季供应热水的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Summer mode for the heating"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.vitocal_outside_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 18"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "24:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: select.select_option"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: select.vitocal_operating_mode"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        option: dhw"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化供暖离线时通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化供暖离线时通知",children:"#"}),"自动化：供暖离线时通知"]}),`
`,(0,n.jsx)(s.p,{children:"当您的供暖在 Home Assistant 中不可用一小时时收到通知，例如因为网关失去连接。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：状态
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：您设备的 ",(0,n.jsx)(s.strong,{children:"Heating"})," 气候实体"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"到"}),"：不可用"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续"}),"：1 小时"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"供暖离线时通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Heating offline"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: climate.vitocal_heating"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      to: unavailable"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "01:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The heating has been offline in Home Assistant for an hour."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化家中无人时暂停循环",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化家中无人时暂停循环",children:"#"}),"自动化：家中无人时暂停循环"]}),`
`,(0,n.jsx)(s.p,{children:"此自动化在所有人离开时保存循环时间表，关闭泵，并在有人回来后恢复已保存的时间表。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：Home"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低于"}),"：",(0,n.jsx)(s.code,{children:"1"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：Viessmann ViCare: Get circulation schedule
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：Main water heater"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"响应变量"}),"：",(0,n.jsx)(s.code,{children:"saved"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：Viessmann ViCare: Set circulation schedule
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：Main water heater"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Monday"})," 至 ",(0,n.jsx)(s.strong,{children:"Sunday"}),"：已选中，无时段"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：等待触发器
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：Home"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"：",(0,n.jsx)(s.code,{children:"0"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：Viessmann ViCare: Set circulation schedule
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：Main water heater"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"数据"}),"（YAML 模式）：热水器已保存的时间表，如示例 YAML 所示"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"无人在家时暂停循环的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pause circulation while nobody is home"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: zone.home"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 1"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: vicare.get_circulation_schedule"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.main_water_heater"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      response_variable: saved"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: vicare.set_circulation_schedule"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.main_water_heater"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        monday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        tuesday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        wednesday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        thursday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        friday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        saturday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        sunday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - wait_for_trigger:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: zone.home"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          above: 0"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: vicare.set_circulation_schedule"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.main_water_heater"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data: \"{{ saved['water_heater.main_water_heater'] }}\""})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化周末关闭循环",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化周末关闭循环",children:"#"}),"自动化：周末关闭循环"]}),`
`,(0,n.jsx)(s.p,{children:"此自动化在每周五晚上关闭周六和周日的循环泵。工作日的时间表保持不变。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：时间
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"在时间"}),"：",(0,n.jsx)(s.code,{children:"20:00:00"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"星期"}),"：Friday"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：Viessmann ViCare: Set circulation schedule
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：Main water heater"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Saturday"})," 和 ",(0,n.jsx)(s.strong,{children:"Sunday"}),"：已选中，无时段"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"周末关闭循环的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off circulation on weekends"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "20:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday: fri"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: vicare.set_circulation_schedule"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: water_heater.main_water_heater"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        saturday: []"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        sunday: []"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 60 秒轮询一次 Viessmann 云。同一网关后面的设备共享一个请求。如果有多个网关，间隔会随网关数量增加，以使总量保持在 API 限制之内：两个网关时每 120 秒一次，三个网关时每 180 秒一次。"}),`
`,(0,n.jsx)(s.p,{children:"Viessmann 允许每个 API 客户端在 24 小时内进行 1,450 次 API 调用。轮询占用了其中大部分，而您从 Home Assistant 发送的每个命令也会计入。达到限制后，Viessmann 会阻止后续请求，直到 24 小时窗口结束，在此期间实体将变为不可用。ViCare 应用使用自己的客户端，不计入 Home Assistant 的限制。"}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
请仅将您的 API 客户端用于一个 Home Assistant 安装。共享同一客户端 ID 的两个安装或其他工具也会共享其限制，并会触及该限制。`})}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"数值的时效性取决于最近一次轮询。在 ViCare 应用或设备上所做的更改会在下一次轮询时显示在 Home Assistant 中。"}),`
`,(0,n.jsx)(s.li,{children:"热水器实体仅设置目标温度。打开或关闭热水需通过运行模式选择器进行。"}),`
`,(0,n.jsx)(s.li,{children:"Viessmann API 不提供 ViCare 房间控制的房间名称。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"troubleshooting",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#troubleshooting",children:"#"}),"Troubleshooting"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"重定向 URI 无效"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-the-browser-shows-invalid-redirection-uri",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-the-browser-shows-invalid-redirection-uri",children:"#"}),'Symptom: The browser shows "Invalid redirection URI"']}),`
`,(0,n.jsx)(s.p,{children:"在添加或重新认证集成时，您会在浏览器中看到此错误："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'{"error":"invalid_request", "error_description":"Invalid redirection URI."}'})})})})}),`
`,(0,n.jsxs)(s.h4,{id:"description",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:["Viessmann does not accept the redirect URI that Home Assistant sends for your ",(0,n.jsx)(s.strong,{children:"Client ID"}),". Either the redirect URI of your API client is not set, or the ",(0,n.jsx)(s.strong,{children:"Client ID"})," belongs to a client that does not allow it. The ViCare app's client, which older guides use, only allows ",(0,n.jsx)(s.code,{children:"vicare://oauth-callback/everest"}),", which Home Assistant cannot use."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["If you used a ",(0,n.jsx)(s.strong,{children:"Client ID"})," from an older guide, create your own API client (see ",(0,n.jsx)(s.a,{href:"#prerequisites",children:"prerequisites"}),") and use its ",(0,n.jsx)(s.strong,{children:"Client ID"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["In the ",(0,n.jsx)(s.a,{href:"https://app.developer.viessmann-climatesolutions.com",rel:"noopener noreferrer",target:"_blank",children:"Viessmann developer portal"}),", set the ",(0,n.jsx)(s.strong,{children:"Redirect URIs"})," of your API client to exactly ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})," and save. It may take up to an hour to become active."]}),`
`,(0,n.jsx)(s.li,{children:"Add or re-authenticate the integration again."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"客户端未注册"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-the-browser-shows-client-not-registered",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-the-browser-shows-client-not-registered",children:"#"}),'Symptom: The browser shows "Client not registered"']}),`
`,(0,n.jsx)(s.p,{children:"在添加集成时，您会在浏览器中看到此错误："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'{"error":"invalid_request", "error_description":"Client not registered."}'})})})})}),`
`,(0,n.jsxs)(s.h4,{id:"description-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-1",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:["The ",(0,n.jsx)(s.strong,{children:"Client ID"})," sent to Viessmann does not match a client in the developer portal. This usually happens after you have set up ViCare before: Home Assistant keeps your old ",(0,n.jsx)(s.strong,{children:"Client ID"})," as an application credential and reuses it automatically, even after you remove the integration."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-1",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择三个点 [mdi:dots-vertical] 菜单并选择 ",(0,n.jsx)(s.strong,{children:"Application credentials"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Viessmann ViCare"})," 凭据，选择三个点 [mdi:dots-vertical] 菜单并选择 ",(0,n.jsx)(s.strong,{children:"Delete"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["再次添加集成。设置过程现在会再次要求输入应用凭据；请输入您在 ",(0,n.jsx)(s.a,{href:"https://app.developer.viessmann-climatesolutions.com",rel:"noopener noreferrer",target:"_blank",children:"Viessmann 开发者门户"}),"中当前客户端的 ",(0,n.jsx)(s.strong,{children:"Client ID"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"设备暂时不可用"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-the-entities-of-a-device-are-unavailable-for-a-while",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-the-entities-of-a-device-are-unavailable-for-a-while",children:"#"}),"Symptom: The entities of a device are unavailable for a while"]}),`
`,(0,n.jsxs)(s.p,{children:["The entities of a device become unavailable and come back later. The Home Assistant log shows ",(0,n.jsx)(s.code,{children:"GATEWAY_OFFLINE"}),"."]}),`
`,(0,n.jsxs)(s.h4,{id:"description-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-2",children:"#"}),"Description"]}),`
`,(0,n.jsx)(s.p,{children:"The Viessmann cloud loses contact with the gateway from time to time."}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-2",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Wait. The connection usually comes back on its own."}),`
`,(0,n.jsx)(s.li,{children:"If it does not, power cycle the gateway."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"缺少设备或值"}),`
`,(0,n.jsxs)(s.h3,{id:"symptom-a-device-has-only-a-few-entities-or-a-value-is-missing",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#symptom-a-device-has-only-a-few-entities-or-a-value-is-missing",children:"#"}),"Symptom: A device has only a few entities, or a value is missing"]}),`
`,(0,n.jsx)(s.p,{children:"Your device has only a few entities, or a value you see in the ViCare app is missing in Home Assistant."}),`
`,(0,n.jsxs)(s.h4,{id:"description-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#description-3",children:"#"}),"Description"]}),`
`,(0,n.jsxs)(s.p,{children:["The integration only creates entities for the data points that the Viessmann API reports for your device. A missing value most likely needs support in ",(0,n.jsx)(s.a,{href:"https://github.com/openviess/PyViCare",rel:"noopener noreferrer",target:"_blank",children:"PyViCare"}),", the library that reads the data for Home Assistant."]}),`
`,(0,n.jsxs)(s.h4,{id:"resolution-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#resolution-3",children:"#"}),"Resolution"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Go to ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),", open the ",(0,n.jsx)(s.strong,{children:"Viessmann ViCare"})," integration, and select ",(0,n.jsx)(s.strong,{children:"Download diagnostics"}),". The file contains the data points of all your devices, with gateway IDs and credentials replaced by placeholders."]}),`
`,(0,n.jsxs)(s.li,{children:["Open a ",(0,n.jsx)(s.a,{href:"https://github.com/openviess/PyViCare/issues/new",rel:"noopener noreferrer",target:"_blank",children:"new issue"})," in the PyViCare repository, name your device model, describe the value you are missing, and attach the diagnostics file."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成遵循标准的集成移除流程。集成移除后，您可以前往 ",(0,n.jsx)(s.a,{href:"https://app.developer.viessmann-climatesolutions.com",rel:"noopener noreferrer",target:"_blank",children:"Viessmann 开发者门户"}),"并删除您为 Home Assistant 创建的客户端，从而移除该 API 客户端（假设它仅被此集成使用）。"]}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvicare.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"供暖",text:"供暖",depth:3},{id:"热水",text:"热水",depth:3},{id:"通风",text:"通风",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"viessmann-vicare-自动化示例",text:"Viessmann ViCare 自动化示例",depth:2},{id:"自动化利用太阳能盈余加热热水",text:"自动化：利用太阳能盈余加热热水",depth:3},{id:"自动化仅在夏季使用热水",text:"自动化：仅在夏季使用热水",depth:3},{id:"自动化供暖离线时通知",text:"自动化：供暖离线时通知",depth:3},{id:"自动化家中无人时暂停循环",text:"自动化：家中无人时暂停循环",depth:3},{id:"自动化周末关闭循环",text:"自动化：周末关闭循环",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"troubleshooting",text:"Troubleshooting",depth:2},{id:"symptom-the-browser-shows-invalid-redirection-uri",text:'Symptom: The browser shows "Invalid redirection URI"',depth:3},{id:"description",text:"Description",depth:4},{id:"resolution",text:"Resolution",depth:4},{id:"symptom-the-browser-shows-client-not-registered",text:'Symptom: The browser shows "Client not registered"',depth:3},{id:"description-1",text:"Description",depth:4},{id:"resolution-1",text:"Resolution",depth:4},{id:"symptom-the-entities-of-a-device-are-unavailable-for-a-while",text:"Symptom: The entities of a device are unavailable for a while",depth:3},{id:"description-2",text:"Description",depth:4},{id:"resolution-2",text:"Resolution",depth:4},{id:"symptom-a-device-has-only-a-few-entities-or-a-value-is-missing",text:"Symptom: A device has only a few entities, or a value is missing",depth:3},{id:"description-3",text:"Description",depth:4},{id:"resolution-3",text:"Resolution",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Viessmann ViCare",headingTitle:"Viessmann ViCare",frontmatter:{title:"Viessmann ViCare",ha_release:.99,ha_domain:"vicare",ha_integration_type:"hub",ha_category:["Thermostats & heating","Heat pumps & air conditioning"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@CFenner","@lackas"],ha_platforms:["binary_sensor","button","climate","diagnostics","fan","number","select","sensor","switch","water_heater"],description:"将 Viessmann 供暖、通风和能源设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Viessmann 供暖、通风和能源设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);