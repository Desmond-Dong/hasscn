"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tcg"],{nZT(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"sunsynk",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sunsynk",children:"#"}),"Sunsynk"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Sunsynk"})," 集成 集成从 ",(0,r.jsx)(e.a,{href:"https://www.sunsynk.org",rel:"noopener noreferrer",target:"_blank",children:"Sunsynk"})," 云获取数据并显示在 Home Assistant 中。"]}),`
`,(0,r.jsxs)(e.p,{children:["Sunsynk 生产混合太阳能逆变器和电池。逆变器将其数据发送到 Sunsynk 云。您可以在 Sunsynk Connect 应用程序和 ",(0,r.jsx)(e.a,{href:"https://sunsynk.net",rel:"noopener noreferrer",target:"_blank",children:"Sunsynk Connect"})," 网站上查看这些数据。本集成读取的是相同的数据。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"一台通过 Wi-Fi 或以太网数据记录器连接到 Sunsynk 云的 Sunsynk 逆变器。"}),`
`,(0,r.jsx)(e.li,{children:"一个 Sunsynk Connect 账户。请使用与 Sunsynk Connect 应用程序中相同的电子邮件地址和密码。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 可以在您的网络上找到 Sunsynk 数据记录器。该数据记录器的主机名为 ",(0,r.jsx)(e.code,{children:"e-linter"}),"。找到后，Home Assistant 会显示一张 ",(0,r.jsx)(e.strong,{children:"Sunsynk"})," 发现卡片。选择 ",(0,r.jsx)(e.strong,{children:"添加"})," 并输入您的账户信息。您也可以手动添加该集成。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Sunsynk hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sunsynk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sunsynk",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Sunsynk"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Username"})}),"：您的 Sunsynk Connect 账户的电子邮件地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：您的 Sunsynk Connect 账户的密码。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["该集成会添加账户中的所有逆变器。每台逆变器都是 Home Assistant 中的一个设备，名称为 ",(0,r.jsx)(e.strong,{children:"Inverter"})," 加上序列号，或您在 Sunsynk Connect 中设置的别名。电池是第二个设备，与其逆变器关联，名称为 ",(0,r.jsx)(e.strong,{children:"Battery"})," 加上逆变器的序列号。如果您不想要某台逆变器，可以禁用该设备。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"该集成支持所有向 Sunsynk 云发送数据的 Sunsynk 逆变器。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsx)(e.p,{children:"该集成为每台逆变器创建以下传感器。这些传感器为只读。"}),`
`,(0,r.jsxs)(e.h3,{id:"太阳能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳能",children:"#"}),"太阳能"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Solar power"}),"（W）：太阳能电池板当前产生的功率。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Solar energy today"}),"（kWh）：太阳能电池板今天产生的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Solar energy total"}),"（kWh）：太阳能电池板自安装以来产生的总电能。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"电网",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电网",children:"#"}),"电网"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid power"}),"（W）：当前在电网与逆变器之间流动的功率。符号与 Sunsynk Connect 应用程序中相同。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid import today"}),"（kWh）：今天从电网获取的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid import total"}),"（kWh）：自安装以来从电网获取的总电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid export today"}),"（kWh）：今天输送到电网的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid export total"}),"（kWh）：自安装以来输送到电网的总电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Grid frequency"}),"（Hz）：电网频率。此传感器",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"电池",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池",children:"#"}),"电池"]}),`
`,(0,r.jsx)(e.p,{children:"电池在 Home Assistant 中是一个独立的设备，与其逆变器关联。仅当逆变器报告已连接电池时，集成才会创建它。如果您之后添加了电池，请重新加载该集成。Sunsynk 云为逆变器的所有电池组报告一组数值。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Power"}),"（W）：当前在电池与逆变器之间流动的功率。符号与 Sunsynk Connect 应用程序中相同。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"State of charge"}),"（%）：电池的电量水平。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Charge today"}),"（kWh）：今天充入电池的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Charge total"}),"（kWh）：自安装以来充入电池的总电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Discharge today"}),"（kWh）：今天从电池放出的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Discharge total"}),"（kWh）：自安装以来从电池放出的总电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Voltage"}),"（V）、",(0,r.jsx)(e.strong,{children:"Current"}),"（A）和 ",(0,r.jsx)(e.strong,{children:"Temperature"}),"（°C）：这些传感器默认禁用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"负载",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#负载",children:"#"}),"负载"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load power"}),"（W）：您的家庭当前使用的功率。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load energy today"}),"（kWh）：您的家庭今天使用的电能。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Load energy total"}),"（kWh）：您的家庭自安装以来使用的总电能。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"该集成每 5 分钟轮询一次 Sunsynk 云。每台逆变器独立轮询。如果某台逆变器的云没有响应，则只有该逆变器的实体会变为不可用。"}),`
`,(0,r.jsxs)(e.p,{children:["逆变器每 5 分钟向云发送一次新数据，因此更短的轮询间隔不会获得更新的数据。要立即读取某台逆变器的数据，请对其中的一个实体使用 ",(0,r.jsx)(e.code,{children:"homeassistant.update_entity"})," 动作。"]}),`
`,(0,r.jsxs)(e.h2,{id:"动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,r.jsx)(e.p,{children:"此集成不提供额外的动作。"}),`
`,(0,r.jsxs)(e.h2,{id:"sunsynk-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sunsynk-自动化示例",children:"#"}),"Sunsynk 自动化示例"]}),`
`,(0,r.jsx)(e.p,{children:`此集成的传感器在能源仪表盘和自动化中非常有用。
以下是一些入门示例。`}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"能源仪表盘",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘",children:"#"}),"能源仪表盘"]}),`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"中使用这些传感器："]}),`





























`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"能源仪表盘设置"}),(0,r.jsx)(e.th,{children:"传感器"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"电网消耗"}),(0,r.jsx)(e.td,{children:"Grid import total"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"回馈电网"}),(0,r.jsx)(e.td,{children:"Grid export total"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"太阳能产量"}),(0,r.jsx)(e.td,{children:"Solar energy total"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"充入电池的电能"}),(0,r.jsx)(e.td,{children:"Battery: Charge total"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"从电池放出的电能"}),(0,r.jsx)(e.td,{children:"Battery: Discharge total"})]})]})]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化电池电量低时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电池电量低时通知",children:"#"}),"自动化：电池电量低时通知"]}),`
`,(0,r.jsx)(e.p,{children:"当电池电量低于 20% 时发送通知。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：Battery 1234567890 state of charge"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"低于"}),"：",(0,r.jsx)(e.code,{children:"20"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),"：发送通知"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"电池电量低通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the battery is low"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.battery_1234567890_state_of_charge"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.notify"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: \"The battery is at {{ states('sensor.battery_1234567890_state_of_charge') }}%.\""})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化利用多余太阳能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化利用多余太阳能",children:"#"}),"自动化：利用多余太阳能"]}),`
`,(0,r.jsx)(e.p,{children:"当太阳能电池板产生超过 3 kW 的功率持续 10 分钟时，打开热水器。当太阳能功率降至 1 kW 以下时，再次关闭它。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),"：数值状态：Solar power 高于 3000 持续 10 分钟"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),"：打开热水器开关"]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"利用多余太阳能的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Use excess solar power"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.inverter_1234567890_solar_power"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 3000"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      id: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.inverter_1234567890_solar_power"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 1000"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 10"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      id: "off"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - action: "switch.turn_{{ trigger.id }}"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.water_heater"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"该集成仅读取数据。它无法更改逆变器上的设置。"}),`
`,(0,r.jsx)(e.li,{children:"数据来自 Sunsynk 云。如果逆变器失去互联网连接，数据将不会更新。"}),`
`,(0,r.jsx)(e.li,{children:"Sunsynk 限制了 API 请求的数量。请勿在其他频繁轮询 API 的工具中使用同一账户。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"集成无法连接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成无法连接",children:"#"}),"集成无法连接"]}),`
`,(0,r.jsxs)(e.p,{children:["请确保 Home Assistant 具有互联网连接，并且 ",(0,r.jsx)(e.a,{href:"https://sunsynk.net",rel:"noopener noreferrer",target:"_blank",children:"Sunsynk Connect"})," 处于在线状态。"]}),`
`,(0,r.jsxs)(e.h3,{id:"密码不再有效",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#密码不再有效",children:"#"}),"密码不再有效"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更改了 Sunsynk Connect 账户的密码，集成将无法登录，其实体会变为不可用。请移除该集成，然后使用新密码重新添加。"}),`
`,(0,r.jsxs)(e.h3,{id:"数值与-sunsynk-connect-应用程序不一致",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值与-sunsynk-connect-应用程序不一致",children:"#"}),"数值与 Sunsynk Connect 应用程序不一致"]}),`
`,(0,r.jsx)(e.p,{children:"集成和应用程序从云读取相同的数据。由于集成每 5 分钟轮询一次，可能会存在细微差异。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsunsynk.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"太阳能",text:"太阳能",depth:3},{id:"电网",text:"电网",depth:3},{id:"电池",text:"电池",depth:3},{id:"负载",text:"负载",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"动作",text:"动作",depth:2},{id:"sunsynk-自动化示例",text:"Sunsynk 自动化示例",depth:2},{id:"能源仪表盘",text:"能源仪表盘",depth:3},{id:"自动化电池电量低时通知",text:"自动化：电池电量低时通知",depth:3},{id:"自动化利用多余太阳能",text:"自动化：利用多余太阳能",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"集成无法连接",text:"集成无法连接",depth:3},{id:"密码不再有效",text:"密码不再有效",depth:3},{id:"数值与-sunsynk-connect-应用程序不一致",text:"数值与 Sunsynk Connect 应用程序不一致",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Sunsynk",headingTitle:"Sunsynk",frontmatter:{title:"Sunsynk",ha_release:2026.1,ha_domain:"sunsynk",ha_integration_type:"hub",ha_category:["Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@jamesridgway"],ha_platforms:["sensor"],description:"如何在 Home Assistant 中集成 Sunsynk 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 Sunsynk 逆变器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);