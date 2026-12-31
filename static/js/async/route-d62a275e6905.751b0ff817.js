"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ds"],{geD(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"sleep-as-android",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sleep-as-android",children:"#"}),"Sleep as Android"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Sleep as Android"})," 集成 将 Sleep as Android 应用连接到 Home Assistant，让您可以基于闹钟或睡眠周期事件触发自动化。"]}),`
`,(0,n.jsxs)(s.h2,{id:"关于-sleep-as-android",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-sleep-as-android",children:"#"}),"关于 Sleep as Android"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://sleep.urbandroid.org/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"Sleep as Android"})})," 是一款具有睡眠周期追踪功能的智能闹钟，并拥有众多其他功能来分析和改善睡眠习惯。它仅适用于 Android 设备，可从 ",(0,n.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.urbandroid.sleep",rel:"noopener noreferrer",target:"_blank",children:"Google Play"})," 下载。"]}),`
`,(0,n.jsxs)(s.h2,{id:"如何使用此集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,n.jsx)(s.p,{children:"Sleep as Android 集成允许您触发与睡眠相关的自动化。您可以在睡眠追踪开始或停止时触发动作，例如调暗灯光或调整恒温器设置。闹钟事件让您可以对贪睡或关闭闹钟做出响应——例如启动晨间例程，或在闹钟被跳过时发送通知。此外，您还可以对特定睡眠阶段或声音检测（例如打鼾或婴儿啼哭）做出反应，或监测睡眠呼吸暂停等关键状况。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成使用 webhook 从 Sleep as Android 接收事件。默认情况下，webhook 触发器只能从与 Home Assistant 处于同一网络的设备访问。如果您想在离开家庭网络时也能接收事件，必须启用远程访问，可以通过添加",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程 URL"})," 或使用 ",(0,n.jsx)(s.a,{href:"https://www.nabucasa.com/config/webhooks/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 来实现。"]}),`
`,(0,n.jsx)(s.p,{children:"设置集成的步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"最好在您想要连接到 Sleep as Android 集成的设备上打开 Home Assistant 并开始设置。"}),`
`,(0,n.jsx)(s.li,{children:"在设置过程中会显示一个 URL。记下该 URL 并将其复制到剪贴板。"}),`
`,(0,n.jsxs)(s.li,{children:["打开 Sleep as Android 应用，前往 [mdi:cog] ",(0,n.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,n.jsx)(s.strong,{children:"Services"}),"（服务）> ",(0,n.jsx)(s.strong,{children:"Automation"}),"（自动化）> ",(0,n.jsx)(s.strong,{children:"Webhooks"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"打开开关以启用 webhook，并将剪贴板中的 webhook URL 粘贴到 URL 字段中。"}),`
`]}),`
`,(0,n.jsxs)(d.P,{type:"note",title:"Note",children:[(0,n.jsx)(s.p,{children:`
要在离家时接收来自 Sleep as Android 的更新，您的 Home Assistant 实例必须可以远程访问。
您可以通过为 Home Assistant 配置远程 URL 或使用 Home Assistant Link 来启用此功能。`}),(0,n.jsx)(s.p,{children:`在设置 Sleep as Android 集成时，如果当时远程访问可用，webhook 将使用您的外部或云端 URL 创建。
如果您的实例在设置期间无法远程访问，webhook 将改用您的内部 URL。
在这种情况下，一旦配置了远程访问，您需要手动更新 webhook 以使用您的远程 URL。`})]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
如果您滚动到顶部并选择 `,(0,n.jsx)(s.strong,{children:"Events"}),"（事件），可以单独选择或取消选择 Sleep as Android 应用应触发的事件。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Sleep as Android service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sleep_as_android",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sleep_as_android",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Sleep as Android"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Next alarm"}),"（下一个闹钟）：即将到来的闹钟的计划时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Alarm label"}),"（闹钟标签）：分配给下一个闹钟的标签或描述。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsx)(s.p,{children:"该集成提供多种事件实体，用于显示来自 Sleep as Android 的最新事件。"}),`
`,(0,n.jsxs)(s.h3,{id:"闹钟",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#闹钟",children:"#"}),"闹钟"]}),`
`,(0,n.jsx)(s.p,{children:"与闹钟功能相关的事件。"}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alert_dismiss"})}),(0,n.jsx)(s.td,{children:"闹钟已关闭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"alert_start"})}),(0,n.jsx)(s.td,{children:"闹钟已开始"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"rescheduled"})}),(0,n.jsx)(s.td,{children:"闹钟已重新安排"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"skip_next"})}),(0,n.jsx)(s.td,{children:"闹钟已跳过"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"snooze_clicked"})}),(0,n.jsx)(s.td,{children:"贪睡中"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"snooze_canceled"})}),(0,n.jsx)(s.td,{children:"贪睡已取消"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"智能唤醒",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能唤醒",children:"#"}),"智能唤醒"]}),`
`,(0,n.jsx)(s.p,{children:"与智能唤醒功能相关的事件。"}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"before_smart_period"})}),(0,n.jsx)(s.td,{children:"智能唤醒前 45 分钟"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"smart_period"})}),(0,n.jsx)(s.td,{children:"智能唤醒已开始"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"用户通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户通知",children:"#"}),"用户通知"]}),`
`,(0,n.jsx)(s.p,{children:"与用户通知相关的事件。"}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"wake_up_check"})}),(0,n.jsx)(s.td,{children:"起床检查"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"show_skip_next_alarm"})}),(0,n.jsx)(s.td,{children:"跳过下一个闹钟"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"time_to_bed_alarm_alert"})}),(0,n.jsx)(s.td,{children:"就寝时间"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"睡眠健康",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#睡眠健康",children:"#"}),"睡眠健康"]}),`
`,(0,n.jsx)(s.p,{children:"与睡眠健康相关的事件。"}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"antisnoring"})}),(0,n.jsx)(s.td,{children:"防打鼾已触发"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"apnea_alarm"})}),(0,n.jsx)(s.td,{children:"检测到睡眠呼吸暂停"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"摇篮曲",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摇篮曲",children:"#"}),"摇篮曲"]}),`
`,(0,n.jsx)(s.p,{children:"与摇篮曲（Lullaby）功能相关的事件。"}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"start"})}),(0,n.jsx)(s.td,{children:"摇篮曲开始播放"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"stop"})}),(0,n.jsx)(s.td,{children:"摇篮曲停止播放"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"volume_down"})}),(0,n.jsx)(s.td,{children:"摇篮曲开始降低音量"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"睡眠阶段",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#睡眠阶段",children:"#"}),"睡眠阶段"]}),`
`,(0,n.jsx)(s.p,{children:"进入新睡眠阶段时的事件。"}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"awake"})}),(0,n.jsx)(s.td,{children:"已醒来"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"deep_sleep"})}),(0,n.jsx)(s.td,{children:"深度睡眠"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"light_sleep"})}),(0,n.jsx)(s.td,{children:"浅度睡眠"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"not_awake"})}),(0,n.jsx)(s.td,{children:"已入睡"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"rem"})}),(0,n.jsx)(s.td,{children:"REM 睡眠"})]})]})]}),`
`,(0,n.jsx)(d.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
基于睡眠阶段事件进行自动化时请务必谨慎，尤其是深度和浅度睡眠，因为它们在整晚可能会触发大量事件，并且它们可能与最终的睡眠图表不完全对应，因为 Sleep as Android 只有使用整晚数据才能可靠地检测睡眠阶段。`})}),`
`,(0,n.jsxs)(s.h3,{id:"睡眠追踪",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#睡眠追踪",children:"#"}),"睡眠追踪"]}),`
`,(0,n.jsx)(s.p,{children:"与睡眠追踪功能相关的事件。"}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"paused"})}),(0,n.jsx)(s.td,{children:"追踪已暂停"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"resumed"})}),(0,n.jsx)(s.td,{children:"追踪已恢复"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"started"})}),(0,n.jsx)(s.td,{children:"追踪已开始"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"stopped"})}),(0,n.jsx)(s.td,{children:"追踪已停止"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"声音识别",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#声音识别",children:"#"}),"声音识别"]}),`
`,(0,n.jsx)(s.p,{children:"在睡眠追踪期间检测到特定声音时触发的事件。"}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"baby"})}),(0,n.jsx)(s.td,{children:"婴儿啼哭"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"cough"})}),(0,n.jsx)(s.td,{children:"咳嗽或打喷嚏"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"laugh"})}),(0,n.jsx)(s.td,{children:"笑声"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"snore"})}),(0,n.jsx)(s.td,{children:"打鼾"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"talk"})}),(0,n.jsx)(s.td,{children:"说话"})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"时差预防",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时差预防",children:"#"}),"时差预防"]}),`
`,(0,n.jsx)(s.p,{children:"在睡眠追踪期间检测到特定声音时触发的事件。"}),`

















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"事件类型"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"jet_lag_start"})}),(0,n.jsx)(s.td,{children:"时差预防已开始"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"jet_lag_stop"})}),(0,n.jsx)(s.td,{children:"时差预防已停止"})]})]})]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(s.p,{children:"以下是一个自动化示例：当您的 Sleep as Android 闹钟开始响铃时，您的卧室窗帘将自动打开。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Open window blinds on Alarm"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"event.sleep_as_android_alarm_clock"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    attribute"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_type"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alert_start"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    not_from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unavailable"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" person.user1"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" home"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.open_cover"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.bedroom_blinds"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"通过-home-assistant-控制-sleep-as-android",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-home-assistant-控制-sleep-as-android",children:"#"}),"通过 Home Assistant 控制 Sleep as Android"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Sleep as Android"})," 应用可以通过其 ",(0,n.jsx)(s.a,{href:"https://sleep.urbandroid.org/docs/devs/intent_api.html",rel:"noopener noreferrer",target:"_blank",children:"Intent API"})," 进行自动化，让您可以执行以下操作："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"启用或禁用闹钟"}),`
`,(0,n.jsx)(s.li,{children:"贪睡或关闭闹钟"}),`
`,(0,n.jsx)(s.li,{children:"开始、停止或暂停睡眠追踪"}),`
`,(0,n.jsx)(s.li,{children:"停止摇篮曲播放"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["得益于支持",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/notifications/notification-commands#broadcast-intent",rel:"noopener noreferrer",target:"_blank",children:"广播 intent"})," 的 ",(0,n.jsx)(s.strong,{children:"Home Assistant Companion App for Android"}),"，您可以直接从 Home Assistant 触发这些操作。"]}),`
`,(0,n.jsx)(s.p,{children:"为了更加便捷，您可以导入以下蓝图。它支持几乎所有 Sleep as Android 的操作，因此您无需编写任何自定义脚本即可自动化您的睡眠例程："}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"每当触发事件时，此集成都会从 Sleep as Android 应用接收推送更新。如果没有事件发生，显示的数据可能会过时。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果在事件推送时 Home Assistant 无法访问，例如您在离家且没有远程访问的情况下，Sleep as Android 集成将错过该更新。应用不会重试发送。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"该集成不支持控制 Sleep as Android 应用，例如设置闹钟时间或关闭闹钟。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Sleep as Android"})," 集成通过您的 Sleep as Android 应用向 webhook 推送来接收更新。如果遇到问题，请验证您的 Home Assistant 是否可以从手机访问。"]}),`
`,(0,n.jsxs)(s.p,{children:["无论如何，在报告问题时，请启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启集成，并在问题再次出现时立即停止调试日志记录（",(0,n.jsx)(s.em,{children:"调试日志文件将自动开始下载"}),"）。此外，如果仍然可行，请同时下载",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics.html",children:"诊断"}),"数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成可以通过以下步骤移除："}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),"。"]}),`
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
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["打开 Sleep as Android 应用，前往 [mdi:cog] ",(0,n.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,n.jsx)(s.strong,{children:"Services"}),"（服务）> ",(0,n.jsx)(s.strong,{children:"Automation"}),"（自动化）> ",(0,n.jsx)(s.strong,{children:"Webhooks"}),"。关闭 webhook 并移除该 URL。"]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsleep_as_android.md"]={toc:[{id:"关于-sleep-as-android",text:"关于 Sleep as Android",depth:2},{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"事件",text:"事件",depth:2},{id:"闹钟",text:"闹钟",depth:3},{id:"智能唤醒",text:"智能唤醒",depth:3},{id:"用户通知",text:"用户通知",depth:3},{id:"睡眠健康",text:"睡眠健康",depth:3},{id:"摇篮曲",text:"摇篮曲",depth:3},{id:"睡眠阶段",text:"睡眠阶段",depth:3},{id:"睡眠追踪",text:"睡眠追踪",depth:3},{id:"声音识别",text:"声音识别",depth:3},{id:"时差预防",text:"时差预防",depth:3},{id:"自动化",text:"自动化",depth:2},{id:"通过-home-assistant-控制-sleep-as-android",text:"通过 Home Assistant 控制 Sleep as Android",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Sleep as Android",headingTitle:"Sleep as Android",frontmatter:{title:"Sleep as Android",ha_release:2025.9,ha_domain:"sleep_as_android",ha_integration_type:"service",ha_category:["Health & wellbeing"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@tr4nt0r"],ha_platforms:["diagnostics","event","sensor"],description:"将 Sleep as Android 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Sleep as Android 与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);