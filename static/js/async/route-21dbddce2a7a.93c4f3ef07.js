"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["95b"],{gsS(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"total-connect",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#total-connect",children:"#"}),"Total Connect"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Total Connect"})," 集成 集成提供与支持 Resideo Total Connect 2.0 的报警系统的连接。"]}),`
`,(0,r.jsx)(s.p,{children:"该集成允许基于报警系统状态创建自动化。例如：当报警系统布防时，打开室外灯。"}),`
`,(0,r.jsx)(s.p,{children:"该集成还可以对报警面板进行布防或撤防。例如：当我到家时，撤防报警面板。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"此集成支持带有与 Total Connect 2.0 服务兼容的“通信模块”的报警面板。需要通过第三方报警监控公司拥有有效账户。面板可能以 Resideo、Honeywell、Ademco 或其他第三方报警公司的品牌销售。"}),`
`,(0,r.jsx)(s.p,{children:"已知可正常工作的设备型号包括："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"ProSeries（ProA7、ProA7Plus）"}),`
`,(0,r.jsx)(s.li,{children:"Lyric（AIO、Gateway）"}),`
`,(0,r.jsx)(s.li,{children:"Lynx Touch（L5100、L5200、L5210、L7000）"}),`
`,(0,r.jsx)(s.li,{children:"Lynx Plus（L3000）"}),`
`,(0,r.jsx)(s.li,{children:"VISTA（15P、20P、21iP）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"不支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"以下设备不受支持："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"较旧的 Lynx 型号（非 Touch 或 Plus）"}),`
`,(0,r.jsx)(s.li,{children:"其他没有 Total Connect 兼容通信模块的面板"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["登录 ",(0,r.jsx)(s.a,{href:"https://totalconnect2.com",rel:"noopener noreferrer",target:"_blank",children:"Total Connect 网站"}),"并创建一个专门用于 Home Assistant 的“标准”Total Connect 用户账户。该账户不应拥有完整的管理员权限。"]}),`
`,(0,r.jsx)(s.p,{children:"为该用户授予对您的位置的访问权限，并分配一个用户代码，通常是一个 4 位数字。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Total Connect hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=totalconnect",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=totalconnect",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Total Connect"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Auto Bypass Low Battery（自动旁路低电量）："})," 如果启用，当 TotalConnect 区域报告低电量时会立即被旁路。此选项很有用，因为区域往往在深夜报告低电量。此选项的缺点是，当报警系统布防时，被旁路的区域将不会被监控。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Require Code（需要代码）："})," 如果启用，您必须输入用户代码才能对报警系统进行布防或撤防。"]}),`
`,(0,r.jsxs)(s.h2,{id:"报警控制面板",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警控制面板",children:"#"}),"报警控制面板"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成为每个 Total Connect 位置提供一个报警控制面板。它使用您在 Total Connect 中的位置名称。例如，如果您在 Total Connect 中的位置名称为“Home”，Home Assistant 将使用 ",(0,r.jsx)(s.code,{children:"alarm_control_panel.home"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"二进制传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成为每个 Total Connect 区域提供一个二进制传感器。要在 Home Assistant 中查看故障区域，您的 Total Connect 账户必须启用“Sensor Activities（传感器活动）”。您的报警监控公司可能会收取额外费用来启用此功能。如果可用，可以在 Total Connect 2 网页门户的 ",(0,r.jsx)(s.strong,{children:"Notifications"})," > ",(0,r.jsx)(s.strong,{children:"Sensor Activities"})," 中找到，或者在 Total Connect 移动应用的 ",(0,r.jsx)(s.strong,{children:"More"})," > ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Notifications"})," > ",(0,r.jsx)(s.strong,{children:"Sensor Activities"})," 中找到。为您想要监控的每个区域启用此功能。未监控的区域在 Home Assistant 中将显示为 ",(0,r.jsx)(s.code,{children:"Closed"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 设备类别 ",(0,r.jsx)(s.code,{children:"door"})," 被分配给 Total Connect 的进出区域、周界区域和移动区域，以及大多数报警面板按钮。如果区域被打开（在 Total Connect 中为故障或触发状态），传感器将显示为 ",(0,r.jsx)(s.code,{children:"True"}),"；如果关闭，则显示为 ",(0,r.jsx)(s.code,{children:"False"}),"。设备类别 ",(0,r.jsx)(s.code,{children:"smoke"})," 被分配给 Total Connect 的烟雾探测器以及响应类型设置为“Fire No Verification”的报警面板按钮。如果检测到烟雾或按下相应按钮，传感器将显示为 ",(0,r.jsx)(s.code,{children:"True"}),"。设备类别 ",(0,r.jsx)(s.code,{children:"gas"})," 被分配给 Total Connect 的一氧化碳探测器。如果检测到一氧化碳，传感器将显示为 ",(0,r.jsx)(s.code,{children:"True"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成为每个可旁路的区域提供一个旁路按钮。报警面板的 ",(0,r.jsx)(s.strong,{children:"Bypass All"})," 按钮将旁路所有故障或异常区域。报警面板的 ",(0,r.jsx)(s.strong,{children:"Clear Bypass"})," 按钮将清除所有被旁路的区域。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"诊断传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,r.jsx)(s.p,{children:"以下诊断传感器可用："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["区域和报警面板的低电量（Low Battery）传感器在电量低时将为 ",(0,r.jsx)(s.code,{children:"On"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["区域和报警面板的防拆（Tamper）传感器在被拆动状态下将为 ",(0,r.jsx)(s.code,{children:"On"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["报警面板的电源（Power）传感器在主电源连接时将为 ",(0,r.jsx)(s.code,{children:"On"}),"，在使用备用电池运行时将为 ",(0,r.jsx)(s.code,{children:"Off"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alarm: Disarmed Daytime"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.home"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "disarmed"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sun.is_up"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.on_disarmed_day_time"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alarm: Armed Away"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.home"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "armed_away"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.on_armed_away"})]}),`
`,(0,r.jsx)(s.span,{className:"line"}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alarm: Arm Home Instant at Sunset"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sun.sunset"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" totalconnect.arm_home_instant"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alarm_control_panel.home"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"删除集成后，请前往 Total Connect 并删除您为 Home Assistant 创建的用户账户。"}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"您的报警面板会联系 Total Connect 2.0 服务器以提供状态更新。这是一个“轮询集成”，每 30 秒联系一次 Total Connect 2.0 服务器以获取报警面板和传感器的状态。Home Assistant 无法与报警面板进行本地通信。"}),`
`,(0,r.jsxs)(s.h2,{id:"限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,r.jsx)(s.p,{children:"轮询窗口为 30 秒。如果您的门在 30 秒内打开后又关闭，可能在 Home Assistant 中不可见。不建议基于门窗短期状态的自动化。"}),`
`,(0,r.jsxs)(s.p,{children:["Total Connect API 提供的区域类型信息有限。许多区域仅被描述为“周界”，因此在 Home Assistant 中显示为 ",(0,r.jsx)(s.code,{children:"door"}),"。您可能需要手动调整一些实体。"]}),`
`,(0,r.jsx)(s.p,{children:"一些报警面板集成了 Z-Wave、摄像头、智能锁或车库门开启器，这些附加设备可以通过 Total Connect 应用进行控制。此集成尚不支持感知或控制这些附加设备。"}),`
`,(0,r.jsx)(s.p,{children:"此集成无法“触发”报警面板或使警报响起。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"连接错误或服务不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接错误或服务不可用",children:"#"}),"连接错误或服务不可用"]}),`
`,(0,r.jsxs)(s.p,{children:["该集成依赖于 Total Connect 2.0 服务器和您的互联网连接。请验证您的互联网是否正常工作，并检查 ",(0,r.jsx)(s.a,{href:"https://status.resideo.com/",rel:"noopener noreferrer",target:"_blank",children:"https://status.resideo.com/"})," 以了解服务器中断情况。"]}),`
`,(0,r.jsxs)(s.h3,{id:"未知-resultcodearmingstatezonetype-或-zonestatus",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未知-resultcodearmingstatezonetype-或-zonestatus",children:"#"}),"未知 ResultCode、ArmingState、ZoneType 或 ZoneStatus"]}),`
`,(0,r.jsxs)(s.p,{children:["Total Connect API 并未完整记录每个报警面板的所有模式，因此该集成是基于开发人员自己的硬件测试开发的。新的或不同的硬件可能会在 Home Assistant 日志中产生未知的 ResultCode、ArmingState、ZoneType、ZoneStatus 或类似消息。如果遇到这种情况，请为启用此集成的 ",(0,r.jsx)(s.code,{children:"total-connect-client"})," ",(0,r.jsx)(s.a,{href:"https://github.com/craigjmidwinter/total-connect-client/issues",rel:"noopener noreferrer",target:"_blank",children:"提交 issue"}),"。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftotalconnect.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"报警控制面板",text:"报警控制面板",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"诊断传感器",text:"诊断传感器",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"限制",text:"限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"连接错误或服务不可用",text:"连接错误或服务不可用",depth:3},{id:"未知-resultcodearmingstatezonetype-或-zonestatus",text:"未知 ResultCode、ArmingState、ZoneType 或 ZoneStatus",depth:3}],title:"Total Connect",headingTitle:"Total Connect",frontmatter:{title:"Total Connect",ha_release:.42,ha_domain:"totalconnect",ha_integration_type:"hub",ha_category:["Alarm systems"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@austinmroczek"],ha_platforms:["alarm_control_panel","binary_sensor","button","diagnostics"],description:"将支持 Resideo Total Connect 2.0 的报警系统集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将支持 Resideo Total Connect 2.0 的报警系统集成到 Home Assistant 中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);