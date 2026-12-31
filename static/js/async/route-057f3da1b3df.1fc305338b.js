"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yw9"],{GTS(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),o=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",div:"div",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:["Point 网关可实现与 ",(0,r.jsx)(e.a,{href:"https://minut.com/",rel:"noopener noreferrer",target:"_blank",children:"Minut Point"})," 的集成。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在将该集成添加到 Home Assistant 之前，您需要获取 Minut Point 的应用程序凭据。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://web.minut.com/settings/api-clients",rel:"noopener noreferrer",target:"_blank",children:"API-client | Minut"})," 仪表盘并",(0,r.jsx)(e.strong,{children:"创建客户端"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["为您的客户端输入一个",(0,r.jsx)(e.strong,{children:"名称"}),"（这只是一个标识符）。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"重定向 URI"})," 字段中输入 ",(0,r.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["获取新客户端的 ",(0,r.jsx)(e.strong,{children:"ClientID"})," 和 ",(0,r.jsx)(e.strong,{children:"ClientSecret"}),"，并将其保存在安全的地方。在 Home Assistant 中完成集成设置时需要用到它们。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.div,{className:"note",children:[`
`,(0,r.jsxs)(e.p,{children:["如果您是 Kickstarter 支持者，您需要发送电子邮件至 ",(0,r.jsx)(e.a,{href:"mailto:hello@minut.com",children:"hello@minut.com"})," 以获取 ",(0,r.jsx)(e.strong,{children:"ClientID"})," 和 ",(0,r.jsx)(e.strong,{children:"ClientSecret"}),"。别忘了说明",(0,r.jsx)(e.strong,{children:"重定向 URI"})," 应为 ",(0,r.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Minut Point hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=point",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=point",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Minut Point"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"设备类型",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类型",children:"#"}),"设备类型"]}),`
`,(0,r.jsx)(e.p,{children:"该集成支持 Home Assistant 中的以下设备类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#alarm",children:"警报器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#sensor",children:"传感器"})}),`
`]}),`
`,(0,r.jsx)(o.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
Point 只是偶尔处于活动状态，因此`,(0,r.jsx)(e.a,{href:"#sensor",children:"传感器"}),"大约每小时才更新一次。不过，",(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"}),"通过",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/blog/2016-02-12-classifying-the-internet-of-things/#cloud-pushing-new-state",rel:"noopener noreferrer",target:"_blank",children:"云端推送"}),"进行更新，因此变化几乎是即时的。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"警报器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报器",children:"#"}),"警报器"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Point 移动应用程序中配置的每个住宅都会显示为一个单独的警报控制面板。这些面板允许对 Point 住宅警报系统进行",(0,r.jsx)(e.strong,{children:"布防"}),"和",(0,r.jsx)(e.strong,{children:"撤防"}),"。"]}),`
`,(0,r.jsx)(o.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
Point 仅支持布防/撤防操作，因此仅实现了 `,(0,r.jsx)(e.code,{children:"Arm Away"}),"（离家布防）。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(e.p,{children:"每个 Point 会暴露以下二进制传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"alarm"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示识别到警报声，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"battery"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示电量低，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"button_press"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示按钮被按下，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"cold"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示寒冷，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"connectivity"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示已连接，",(0,r.jsx)(e.code,{children:"Off"})," 表示已断开"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"dry"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示过于干燥，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"glass"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到玻璃破碎的声音，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"heat"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示炎热，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"light"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到光线，",(0,r.jsx)(e.code,{children:"Off"})," 表示无光线"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"moisture"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到湿气（潮湿），",(0,r.jsx)(e.code,{children:"Off"})," 表示无湿气（干燥）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"motion"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到移动，",(0,r.jsx)(e.code,{children:"Off"})," 表示无移动"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"noise"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到噪音，",(0,r.jsx)(e.code,{children:"Off"})," 表示噪音水平已恢复正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"sound"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示检测到声音，",(0,r.jsx)(e.code,{children:"Off"})," 表示无声音（安静）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"tamper"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示 Point 被移除，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"tamper_old"}),"：",(0,r.jsx)(e.code,{children:"On"})," 表示 Point 被移除或安装，",(0,r.jsx)(e.code,{children:"Off"})," 表示正常（仅部分“旧”设备支持）"]}),`
`]}),`
`,(0,r.jsx)(o.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
二进制传感器 `,(0,r.jsx)(e.strong,{children:"button_press"}),"、",(0,r.jsx)(e.strong,{children:"sound"})," 和 ",(0,r.jsx)(e.strong,{children:"tamper"})," 会短暂切换为 ",(0,r.jsx)(e.code,{children:"On"}),"，然后又切换回 ",(0,r.jsx)(e.code,{children:"Off"}),"。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,r.jsxs)(e.p,{children:["以下示例展示了如何为 ",(0,r.jsx)(e.strong,{children:"button_press"})," 二进制传感器实现一个自动化。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml Automation entry"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Point button press"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.point_button_press"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Change this accordingly"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Point button press"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Point button was pressed."})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"webhook-事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-事件",children:"#"}),"Webhook 事件"]}),`
`,(0,r.jsxs)(e.p,{children:["以",(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"}),"形式显示的事件会作为 webhook 发送到 Home Assistant，其 ",(0,r.jsx)(e.code,{children:"event_type"})," 设置为 ",(0,r.jsx)(e.code,{children:"point_webhook_received"}),"。下面是一个使用此类 webhook 的示例，请注意 ",(0,r.jsx)(e.code,{children:"trigger.event.data.event.device_id"}),"，它对应发送该事件的 Point 设备的 ID。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml Automation entry"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Point button press (webhook)"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" point_webhook_received"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      value_template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.event.data.event.type == 'short_button_press' }}\""})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Point button press (webhook)"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Button press on Point {{ trigger.event.data.event.device_id }}"'})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"每个 Point 会暴露以下传感器："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"temperature"}),"：温度，单位为 °C。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"humidity"}),"：空气湿度百分比。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"sound_level"}),"：声级，单位为 dBA"]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpoint.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"设备类型",text:"设备类型",depth:2},{id:"警报器",text:"警报器",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"自动化示例",text:"自动化示例",depth:3},{id:"webhook-事件",text:"Webhook 事件",depth:3},{id:"传感器",text:"传感器",depth:2}],title:"Minut Point",headingTitle:"",frontmatter:{title:"Minut Point",ha_release:.83,ha_domain:"point",related:[{docs:"/integrations/application_credentials/"},{title:"应用程序凭据"}],ha_integration_type:"hub",ha_category:["Alarm systems","Sensors"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@fredrike"],ha_platforms:["alarm_control_panel","binary_sensor","sensor"],description:"将 Minut Point 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Minut Point 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);