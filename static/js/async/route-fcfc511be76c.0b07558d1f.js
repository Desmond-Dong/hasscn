"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kpq"],{dX(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"calendar",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#calendar",children:"#"}),"Calendar"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"日历（Calendar）"}),"集成 提供日历实体，允许其他集成将日历集成到 Home Assistant 中。日历显示在日历仪表盘上，并可用于自动化。"]}),`
`,(0,n.jsxs)(l.P,{type:"note",title:"Note",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"构建块集成"})]}),(0,n.jsx)(e.p,{children:"此 calendar 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,n.jsx)(e.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 calendar 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,n.jsx)(e.p,{children:"如果您的某个集成具有此构建块，本页面将记录 calendar 构建块所提供的功能。"})]}),`
`,(0,n.jsxs)(e.h2,{id:"日历入门",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历入门",children:"#"}),"日历入门"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 的日历支持主要面向自动化使用场景。它允许您基于事件触发自动化，并访问日历集成提供的事件信息，而无论实际的日历数据存储在哪里。当某个集成支持时，Home Assistant 还可以在外部日历中创建、编辑和删除事件，从而实现对日历的读写交互。"}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 并非旨在取代功能齐全的个人日历。相反，它与外部日历平台协同工作，并以强大的自动化能力对其进行补充。"}),`
`,(0,n.jsx)(e.p,{children:"根据您的需求，您可以从以下几种方式中选择："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["使用现有的外部日历：探索内置的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html#calendar",children:"日历集成"}),"，将 Home Assistant 连接到您偏好的日历平台，并将其事件用于自动化。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["运行您自己的功能齐全、注重隐私的日历平台：像 ",(0,n.jsx)(e.a,{href:"https://apps.nextcloud.com/apps/calendar",rel:"noopener noreferrer",target:"_blank",children:"Nextcloud Calendar"})," 或其他",(0,n.jsx)(e.a,{href:"https://github.com/awesome-selfhosted/awesome-selfhosted",rel:"noopener noreferrer",target:"_blank",children:"自托管日历平台"}),"这样的解决方案提供完整的日历功能，并通过 CalDAV 公开日历。您可以使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/caldav/index.html",children:"CalDAV 集成"}),"将它们与 Home Assistant 集成，同时在 Home Assistant 之外保留完整的日历管理。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["使用简单的本地事件存储进行自动化：",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/local_calendar/index.html",children:"本地日历集成（Local Calendar）"}),"提供了一个完全本地的日历，专为自动化工作流程设计。它并不旨在作为通用的个人日历使用。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"查看和管理日历",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看和管理日历",children:"#"}),"查看和管理日历"]}),`
`,(0,n.jsx)(e.p,{children:"每个日历在 Home Assistant 中都表示为它自己的实体，可以在日历仪表盘上查看和管理。您可以在 Home Assistant 实例的主侧边栏中找到日历仪表盘。"}),`
`,(0,n.jsxs)(e.p,{children:["一些日历集成允许 Home Assistant 直接从 Home Assistant 管理您的日历。在这种情况下，您可以通过选择日历仪表盘右下角的 ",(0,n.jsx)(e.strong,{children:"添加事件（Add event）"})," 按钮来添加新事件。"]}),`
`,(0,n.jsx)(e.p,{children:"日历仪表盘可以让您快速查看即将发生的事件并进行简单的事件编辑，从而更轻松地构建和排查依赖日历数据的自动化。"}),`
`,(0,n.jsxs)(e.p,{children:["另请参阅下方的",(0,n.jsx)(e.a,{href:"#actions",children:"动作（Actions）"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"日历卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历卡片",children:"#"}),"日历卡片"]}),`
`,(0,n.jsxs)(e.p,{children:["要在仪表盘上直接显示日历事件，Home Assistant 提供了",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/calendar/index.html",children:"日历卡片（calendar card）"}),"。该卡片显示来自一个或多个日历实体的即将发生的事件，并提供对您日程安排的快速一览视图。"]}),`
`,(0,n.jsxs)(e.h2,{id:"日历状态",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历状态",children:"#"}),"日历状态"]}),`
`,(0,n.jsx)(e.p,{children:"状态显示是否存在活动事件。每一项都显示您在 Home Assistant 界面中看到的标签，其后是 Home Assistant 存储的状态。如果您编写模板或在 YAML 中编辑自动化，请使用存储的状态。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"开启（On）"}),"（",(0,n.jsx)(e.code,{children:"on"}),"）：日历有一个活动事件。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"关闭（Off）"}),"（",(0,n.jsx)(e.code,{children:"off"}),"）：日历没有活动事件。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"此外，实体还可能具有以下状态："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不可用（Unavailable）"}),"（",(0,n.jsx)(e.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["日历",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger.html",children:"触发器（Triggers）"}),"可基于事件的开始或结束启用自动化。有关完整详情，请查看",(0,n.jsx)(e.a,{href:"/home-assistant/getting-started/automation/index.html",children:"教程：创建您的第一个自动化"}),"或",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/index.html",children:"自动化（Automation）"}),"文档。"]}),`
`,(0,n.jsx)(e.p,{children:"日历触发器是基于日历事件进行自动化的最佳方式。日历实体也可以用于基于其状态进行自动化，但这些方式功能有限，且属性仅表示下一个事件。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/calendar/trigger.png",alt:"截图 触发器"})}),`
`,(0,n.jsx)(e.p,{children:"YAML 中日历触发器的示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Possible values: start, end"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # The calendar entity_id"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar.personal"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Optional time offset to fire a set time before or after event start/end"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      offset"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" -00:15:00"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["日历触发器通常不应使用自动化模式 ",(0,n.jsx)(e.code,{children:"single"}),"，以确保在多个事件同时开始时触发器能够触发。例如，请改用 ",(0,n.jsx)(e.code,{children:"queued"})," 或 ",(0,n.jsx)(e.code,{children:"parallel"}),"。请注意，日历每 15 分钟读取一次。测试时，请确保您规划的事件距离当前时间不少于 15 分钟，否则您的触发器可能不会触发。"]}),`
`,(0,n.jsxs)(e.p,{children:["有关可用于条件或动作的其他触发器数据，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#calendar-triggers",children:"自动化触发器变量：日历"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化方案",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化方案",children:"#"}),"自动化方案"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用日历触发器的几个示例方式。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Example: Calendar Event Notification "}),`
`,(0,n.jsx)(e.p,{children:"此示例自动化包括："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["针对日历实体 ",(0,n.jsx)(e.code,{children:"calendar.personal"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"在任何日历事件开始时。"}),`
`,(0,n.jsx)(e.li,{children:"发送包含事件标题和开始时间的通知。"}),`
`,(0,n.jsx)(e.li,{children:"允许多个事件同时开始。"}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Calendar notification"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar.personal"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" persistent_notification.create"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            Event {{ trigger.calendar_event.summary }} @"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            {{ trigger.calendar_event.start }}"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Example: Calendar Event Light Schedule "}),`
`,(0,n.jsx)(e.p,{children:"此示例包括："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["针对日历实体 ",(0,n.jsx)(e.code,{children:" calendar.device_automation"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["当事件摘要包含 ",(0,n.jsx)(e.code,{children:"Front Lights"})," 时。"]}),`
`,(0,n.jsxs)(e.li,{children:["在事件开始和结束时打开和关闭名为 ",(0,n.jsx)(e.code,{children:"light.front"})," 的灯。"]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front Light Schedule"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" start"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar.device_automation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" end"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" calendar.device_automation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        value_template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ 'Front Lights' in trigger.calendar_event.summary }}\""})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"\"{{ trigger.event == 'start' }}\""})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        then"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.front"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        else"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_off"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.front"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"触发器列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,n.jsxs)(e.h2,{id:"条件列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#条件列表",children:"#"}),"条件列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的条件。有关来自其他集成的条件，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/index.html",children:"条件参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcalendar.md"]={toc:[{id:"日历入门",text:"日历入门",depth:2},{id:"查看和管理日历",text:"查看和管理日历",depth:2},{id:"日历卡片",text:"日历卡片",depth:2},{id:"日历状态",text:"日历状态",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"自动化方案",text:"自动化方案",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"条件列表",text:"条件列表",depth:2},{id:"动作列表",text:"动作列表",depth:2}],title:"Calendar",headingTitle:"Calendar",frontmatter:{title:"Calendar",ha_release:.33,ha_domain:"calendar",ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中集成日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成日历的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);