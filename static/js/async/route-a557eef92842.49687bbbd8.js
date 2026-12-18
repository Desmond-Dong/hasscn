"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zt"],{uT8(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"vistapool",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vistapool",children:"#"}),"Vistapool"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Vistapool"})," 集成将 Home Assistant 连接到",(0,r.jsx)(e.strong,{children:"兼容 Vistapool 的泳池控制器"}),"，包括 AquaRite、Vistapool、Sugar Valley、Poolwatch、Kripsol 和 Dagen 设备。"]}),`
`,(0,r.jsx)(e.p,{children:"它通过实时推送更新（无需轮询）与官方 Vistapool 云 API 通信，让您可以即时查看和控制泳池设备。"}),`
`,(0,r.jsxs)(e.h3,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsx)(e.p,{children:"Vistapool 将您的泳池控制器变成一个实时数据源和一个可以与家中其他部分联动的遥控器。设置完成后，您可以随时关注水质情况，在需要处理问题时收到通知，并自动化日常任务。典型用途包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在仪表盘上查看水温、pH、ORP（氧化还原电位）和氯产量。"}),`
`,(0,r.jsx)(e.li,{children:"当 pH 或氯偏离健康范围时收到通知。"}),`
`,(0,r.jsx)(e.li,{children:"通过任意自动化让泳池灯循环切换其内置的颜色秀。"}),`
`,(0,r.jsx)(e.li,{children:"将泳池状态与家中其他设备结合，例如在高负载电器运行时关闭过滤泵。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当您的泳池控制器的 Wi-Fi 模块加入网络时，Home Assistant 会自动检测到它并提示您设置该集成。您只需输入 Vistapool 云账户凭据即可完成。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Vistapool hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vistapool",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vistapool",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Vistapool"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Vistapool Username"})}),"：您的 Vistapool 云账户的电子邮箱地址。与该账户关联的所有泳池都会自动添加。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：您的 Vistapool 云账户的密码。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"一台受支持的兼容 Vistapool 的泳池控制器"}),`
`,(0,r.jsx)(e.li,{children:"一个已连接互联网的 Wi-Fi 模块"}),`
`,(0,r.jsx)(e.li,{children:"控制器必须已关联到您的 Vistapool 云账户"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"任何兼容 Vistapool 云平台的泳池控制器，包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"AquaRite"}),`
`,(0,r.jsx)(e.li,{children:"Vistapool"}),`
`,(0,r.jsx)(e.li,{children:"Sugar Valley"}),`
`,(0,r.jsx)(e.li,{children:"Poolwatch"}),`
`,(0,r.jsx)(e.li,{children:"Kripsol"}),`
`,(0,r.jsx)(e.li,{children:"Dagen"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Vistapool"})," 集成提供以下实体。"]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下开关实体，按其控制的对象分组。"}),`
`,(0,r.jsxs)(e.h4,{id:"泳池设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#泳池设备",children:"#"}),"泳池设备"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration"}),"（过滤）：打开或关闭过滤泵。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Relay 1"}),"、",(0,r.jsx)(e.strong,{children:"Relay 2"}),"、",(0,r.jsx)(e.strong,{children:"Relay 3"}),"、",(0,r.jsx)(e.strong,{children:"Relay 4"}),"：切换控制器上的四个通用继电器输出。当控制器当前正在驱动该继电器时，即使开关上次被设置为相反状态，该开关也会显示为开启。这对于需要反映实际继电器状态（而不仅仅是最后发送的命令）的自动化非常有用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"电解水解电池",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电解水解电池",children:"#"}),"电解/水解电池"]}),`
`,(0,r.jsx)(e.p,{children:"如果您的控制器安装了水解或电解模块，则可以使用这些功能。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electrolysis cover"}),"（电解盖板）：启用盖板模式下的产量降低（在泳池盖板关闭时降低电池输出）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electrolysis boost"}),"（电解增强）：启用冲击氯化的增强投加。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"模式切换",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模式切换",children:"#"}),"模式切换"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Heating climate"}),"（加热气候模式）：将加热切换到气候模式。仅当您的控制器支持 Heat 模式时可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Smart mode freeze"}),"（智能模式防冻）：在 Smart 过滤模式下启用防冻保护。仅当您的控制器支持 Smart 模式时可用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下按钮。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Sync time"}),"（同步时间）：将控制器的时钟设置为 Home Assistant 当前的本地时间。控制器使用自己的时钟运行过滤间隔和灯光计划，而该时钟会随时间漂移，因此您的计划可能会偏差几分钟。选择此按钮可使时钟重新同步。它显示在设备页面的 ",(0,r.jsx)(e.strong,{children:"Configuration"}),"（配置）部分下。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"LED next color"}),"（LED 下一颜色）：将 LED 灯具切换到下一个颜色。该集成会短暂关闭泳池灯然后重新打开（如果灯原本是关闭的，则仅打开它）。物理灯具会将这次断电重启解释为颜色切换信号，就像 Vistapool 应用 ",(0,r.jsx)(e.strong,{children:"Illumination"}),"（照明）屏幕中 ",(0,r.jsx)(e.strong,{children:"LED Color"})," 下的 ",(0,r.jsx)(e.strong,{children:"Next"})," 按钮一样。仅当您的控制器报告有 LED 灯具时可用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsx)(e.p,{children:"以下自动化展示了如何将泳池状态接入家中其他部分。请将实体 ID 替换为您的控制器所提供的实体 ID。"}),`
`,(0,r.jsx)(e.p,{children:"当氯产量下降时通知，这通常意味着盐位或电池需要处理："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pool: low chlorine production"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_pool_electrolysis"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 30"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.persistent_notification"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Pool chlorine low"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The salt cell is producing less than 5 gr/h. Check salt level or clean the cell."'})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当 pH 偏离健康范围时通知："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pool: pH out of range"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_pool_ph"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 7.0"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_pool_ph"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 7.6"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.persistent_notification"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Pool pH out of range"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: \"pH is {{ states('sensor.my_pool_ph') }}. Healthy range is 7.0 to 7.6.\""})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"每天日落时将泳池灯切换到下一个颜色："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Pool: advance LED color at sunset"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.sunset"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.my_pool_led_next_color"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Water temperature"}),"（水温）：当前泳池水温"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH"}),"：当前 pH 水平（如果安装了 pH 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"ORP / Rx"}),"：以 mV 为单位的氧化还原电位（如果安装了 Rx 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Chlorine (Cl)"}),"：氯水平（如果安装了 Cl 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"CD"}),"：电导率水平（如果安装了 CD 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"UV"}),"：UV 模块读数（如果安装了 UV 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electrolysis / Hydrolysis"}),"：以 gr/h 为单位的当前产量水平"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration intel time"}),"：Intel 模式下的每日运行时间"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Wi-Fi signal strength"}),"：控制器 RSSI（诊断类，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下二进制传感器，按其报告的内容分组。"}),`
`,(0,r.jsxs)(e.h4,{id:"泳池设备状态",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#泳池设备状态",children:"#"}),"泳池设备状态"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration"}),"：过滤泵是否正在运行"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Backwash"}),"：反冲洗循环是否正在进行"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Heating"}),"：加热继电器是否开启"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH acid pump"}),"：酸投加泵当前是否处于活动状态（如果安装了 pH 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH base pump"}),"：碱投加泵当前是否处于活动状态（如果安装了 pH 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Chlorine pump"}),"：氯投加泵当前是否处于活动状态（如果安装了氯模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Redox pump"}),"：氧化还原投加泵当前是否处于活动状态（如果安装了氧化还原模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hidro cover reduction"}),"：由于盖板关闭，电池是否正在以降低的输出运行（如果安装了水解/电解模块）"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"报警和故障",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警和故障",children:"#"}),"报警和故障"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH pump alarm"}),"：pH 泵投加报警（如果安装了 pH 模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hidro flow"}),"：电池上的流量报警（如果安装了水解/电解模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Hidro FL2"}),"：氯模块报告的次级流量报警（如果同时安装了水解/电解模块和氯模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electrolysis low"})," / ",(0,r.jsx)(e.strong,{children:"Hydrolysis low"}),"：产量已降至配置的阈值以下。名称反映您的控制器报告的是哪种电池技术（如果安装了水解/电解模块）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Dosing tank"}),"：至少一个已安装的投药箱报告液位过低（如果安装了任何化学投加模块）"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"诊断实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断实体",children:"#"}),"诊断实体"]}),`
`,(0,r.jsx)(e.p,{children:"这些实体默认禁用，可让您通过模板判断控制器上安装了哪些模块。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"Conductivity module"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"Chlorine module"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"Redox module"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"pH module"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"Hidro module"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"IO module"})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要使用任何诊断实体，请在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})})," 中启用它们。"]}),`
`,(0,r.jsxs)(e.h2,{id:"灯光",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,r.jsx)(e.p,{children:"该集成将通过控制器接线的泳池灯作为标准 Home Assistant 实体公开，因此您可以从任何仪表盘、语音助手或自动化中控制它。控制器将灯视为简单的开/关输出。API 不报告亮度和颜色，因此也不会公开。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pool light"}),"：打开或关闭泳池灯。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您的控制器支持灯光计划，您还可以让它按计划运行灯光。请参阅",(0,r.jsx)(e.a,{href:"#selects",children:"选择项"}),"下的 ",(0,r.jsx)(e.strong,{children:"Light mode"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成提供以下可调数值，按其配置的内容分组。每个数值都作为配置实体公开，因此它们显示在设备页面的 ",(0,r.jsx)(e.strong,{children:"Configuration"}),"（配置）部分下，而不是主控制区中。"]}),`
`,(0,r.jsxs)(e.h4,{id:"化学设定点",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#化学设定点",children:"#"}),"化学设定点"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Redox setpoint"}),"：以 mV 为单位的目标氧化还原电位（500–800）。如果安装了氧化还原模块则可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH minimum"}),"：pH 目标窗口的下限（6.00–8.00）。如果安装了 pH 模块则可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"pH maximum"}),"：pH 目标窗口的上限（6.00–8.00）。如果安装了 pH 模块则可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Electrolysis setpoint"}),"：以 g/h 为单位的目标电池产量。最大值从电池硬件报告的最大值读取，因此滑块会自动适应不同尺寸的电池。如果安装了水解或电解模块则可用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"温度目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#温度目标",children:"#"}),"温度目标"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Intel temperature"}),"：INTEL 过滤模式使用的目标温度（5–40 °C）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Heating minimum temperature"}),"、",(0,r.jsx)(e.strong,{children:"Heating maximum temperature"}),"：HEAT 模式温度范围的下限和上限（各为 5–40 °C）。仅当您的控制器支持 HEAT 模式时可用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Smart minimum temperature"}),"、",(0,r.jsx)(e.strong,{children:"Smart maximum temperature"}),"：SMART 模式温度范围的下限和上限（各为 5–40 °C）。仅当您的控制器支持 SMART 模式时可用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择项",children:"#"}),"选择项"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成提供以下选择实体，按其控制的对象分组。每个都作为配置实体公开，因此它们显示在设备页面的 ",(0,r.jsx)(e.strong,{children:"Configuration"}),"（配置）部分下，而不是主控制区中。"]}),`
`,(0,r.jsxs)(e.h4,{id:"过滤模式和速度",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#过滤模式和速度",children:"#"}),"过滤模式和速度"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pump mode"}),"：过滤泵如何决定何时运行。选项包括 ",(0,r.jsx)(e.code,{children:"manual"}),"、",(0,r.jsx)(e.code,{children:"auto"}),"、",(0,r.jsx)(e.code,{children:"heat"}),"（加热激活时运行）、",(0,r.jsx)(e.code,{children:"smart"}),"（Smart 过滤模式）和 ",(0,r.jsx)(e.code,{children:"intel"}),"（Intel 过滤模式）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Pump speed"}),"：泵在手动模式下运行时使用的速度。选项包括 ",(0,r.jsx)(e.code,{children:"slow"}),"、",(0,r.jsx)(e.code,{children:"medium"})," 和 ",(0,r.jsx)(e.code,{children:"high"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"定时器速度",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定时器速度",children:"#"}),"定时器速度"]}),`
`,(0,r.jsx)(e.p,{children:"控制器有三个独立的定时器槽位。每个槽位允许您选择该槽位激活时泵应使用的速度。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration timer speed 1"}),"：第一个定时器槽位使用的速度。选项包括 ",(0,r.jsx)(e.code,{children:"slow"}),"、",(0,r.jsx)(e.code,{children:"medium"})," 和 ",(0,r.jsx)(e.code,{children:"high"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration timer speed 2"}),"：同上，用于第二个槽位。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration timer speed 3"}),"：同上，用于第三个槽位。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"灯光计划",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光计划",children:"#"}),"灯光计划"]}),`
`,(0,r.jsx)(e.p,{children:"如果您的控制器支持灯光计划，您可以让它按自己的计划运行泳池灯，而无需手动切换灯光。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Light mode"}),"：泳池灯的驱动方式。选择 ",(0,r.jsx)(e.code,{children:"off"})," 或 ",(0,r.jsx)(e.code,{children:"on"})," 可直接控制，或选择 ",(0,r.jsx)(e.code,{children:"auto"})," 将控制权交还给控制器的计划。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Light schedule frequency"}),"：计划重复的频率。选项包括 ",(0,r.jsx)(e.code,{children:"daily"})," 和 ",(0,r.jsx)(e.code,{children:"weekly"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"时间",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,r.jsxs)(e.p,{children:["上述三个定时器槽位中的每一个都在开始时间和结束时间之间运行。这些时间实体让您可以直接从 Home Assistant 调整过滤计划，因此无需打开 Vistapool 应用即可调整槽位。每个都作为配置实体公开，因此它们显示在设备页面的 ",(0,r.jsx)(e.strong,{children:"Configuration"}),"（配置）部分下，而不是主控制区中。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration interval 1 start"}),"、",(0,r.jsx)(e.strong,{children:"Filtration interval 1 end"}),"：第一个定时器槽位的开始和结束时间。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration interval 2 start"}),"、",(0,r.jsx)(e.strong,{children:"Filtration interval 2 end"}),"：同上，用于第二个槽位。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Filtration interval 3 start"}),"、",(0,r.jsx)(e.strong,{children:"Filtration interval 3 end"}),"：同上，用于第三个槽位。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果您的控制器支持灯光计划，还有两个时间实体用于设置当 ",(0,r.jsx)(e.strong,{children:"Light mode"})," 设置为 ",(0,r.jsx)(e.code,{children:"auto"})," 时泳池灯的运行窗口。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Light schedule start"}),"、",(0,r.jsx)(e.strong,{children:"Light schedule end"}),"：灯光计划的开始和结束时间。该窗口可以跨午夜，例如从 22:00 到 01:00。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:["Vistapool 使用实时",(0,r.jsx)(e.strong,{children:"云推送"}),"。Home Assistant 只需订阅一次 Vistapool 云，控制器就会在每次变化发生时进行流式传输，因此仪表盘和自动化会在物理事件发生后一两秒内做出反应，无需固定的轮询间隔。"]}),`
`,(0,r.jsxs)(e.p,{children:["当连接断开时，集成会以指数退避方式自动重新连接。连接断开期间实体会显示为",(0,r.jsx)(e.strong,{children:"不可用"}),"，并在流恢复后立即恢复。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"该集成需要有效的互联网连接，因为它通过 Vistapool 云 API 通信"}),`
`,(0,r.jsx)(e.li,{children:"传感器的可用性取决于控制器上实际安装了哪些模块"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"实体显示不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体显示不可用",children:"#"}),"实体显示“不可用”"]}),`
`,(0,r.jsx)(e.p,{children:"请检查您的互联网连接，并在 Vistapool 应用中确认控制器在线。连接恢复后，集成将自动重新连接。"}),`
`,(0,r.jsxs)(e.h3,{id:"出现重新认证通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#出现重新认证通知",children:"#"}),"出现重新认证通知"]}),`
`,(0,r.jsx)(e.p,{children:"Vistapool 不再接受您存储的密码。选择该通知以重新输入密码并恢复连接。您的用户名保持不变。"}),`
`,(0,r.jsxs)(e.h3,{id:"实体未更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体未更新",children:"#"}),"实体未更新"]}),`
`,(0,r.jsxs)(e.p,{children:["该集成使用实时云推送。如果更新停止，请尝试从 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 重新加载集成。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvistapool.md"]={toc:[{id:"使用场景",text:"使用场景",depth:3},{id:"配置",text:"配置",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"开关",text:"开关",depth:3},{id:"泳池设备",text:"泳池设备",depth:4},{id:"电解水解电池",text:"电解/水解电池",depth:4},{id:"模式切换",text:"模式切换",depth:4},{id:"按钮",text:"按钮",depth:3},{id:"示例",text:"示例",depth:4},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"泳池设备状态",text:"泳池设备状态",depth:4},{id:"报警和故障",text:"报警和故障",depth:4},{id:"诊断实体",text:"诊断实体",depth:4},{id:"灯光",text:"灯光",depth:2},{id:"数字",text:"数字",depth:3},{id:"化学设定点",text:"化学设定点",depth:4},{id:"温度目标",text:"温度目标",depth:4},{id:"选择项",text:"选择项",depth:3},{id:"过滤模式和速度",text:"过滤模式和速度",depth:4},{id:"定时器速度",text:"定时器速度",depth:4},{id:"灯光计划",text:"灯光计划",depth:4},{id:"时间",text:"时间",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"实体显示不可用",text:"实体显示“不可用”",depth:3},{id:"出现重新认证通知",text:"出现重新认证通知",depth:3},{id:"实体未更新",text:"实体未更新",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Vistapool",headingTitle:"Vistapool",frontmatter:{title:"Vistapool",ha_release:2026.6,ha_domain:"vistapool",ha_integration_type:"hub",ha_category:["Pools & spas"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@fdebrus"],ha_platforms:["binary_sensor","button","diagnostics","light","number","select","sensor","switch","time"],description:"通过 Vistapool 云 API 监控和控制兼容 Vistapool 的泳池控制器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Vistapool 云 API 监控和控制兼容 Vistapool 的泳池控制器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);