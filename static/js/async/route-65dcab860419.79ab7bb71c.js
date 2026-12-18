"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8uj"],{dv(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"模板中的触发器数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板中的触发器数据",children:"#"}),"模板中的触发器数据"]}),`
`,(0,i.jsxs)(s.p,{children:["当触发器启动自动化时，触发器会向自动化传递关于发生了什么的数据，例如哪个实体发生了变化，以及它的旧状态和新状态。你可以在条件和动作的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"中使用这些触发器数据。例如，你可以关闭触发自动化的那盏灯，或者在通知中放入触发它的传感器的名称。"]}),`
`,(0,i.jsxs)(s.h2,{id:"模板变量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板变量",children:"#"}),"模板变量"]}),`
`,(0,i.jsxs)(s.p,{children:["触发器数据位于 ",(0,i.jsx)(s.code,{children:"trigger"})," 变量中。要在模板中使用触发器数据的某个属性，请写 ",(0,i.jsx)(s.code,{children:"trigger."})," 后跟属性名称，例如 ",(0,i.jsx)(s.code,{children:"{{ trigger.to_state.state }}"}),"。每种类型的触发器传递的属性不同。完整列表请参阅",(0,i.jsx)(s.a,{href:"#trigger-properties",children:"触发器属性"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"自动化还有另外两个变量："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this"}),"：自动化",(0,i.jsx)(s.a,{href:"#state-of-the-automation",children:"自身的状态"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"context"}),"：",(0,i.jsx)(s.a,{href:"#context-of-the-run",children:"运行的上下文"}),"。仅在动作中可用。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"{{ trigger.platform }}"})," 是触发器的类型，例如 ",(0,i.jsx)(s.code,{children:"state"})," 或 ",(0,i.jsx)(s.code,{children:"calendar"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"{{ trigger.to_state.name }}"})," 是触发状态触发器的实体的名称"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"{{ this.attributes.friendly_name }}"})," 是自动化的名称"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"查看某次运行的触发器数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看某次运行的触发器数据",children:"#"}),"查看某次运行的触发器数据"]}),`
`,(0,i.jsx)(s.p,{children:"要了解触发器传递哪些属性，可以查看一次真实运行的触发器数据："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在自动化编辑器中，当触发器响应时，选择其所在行上的 ",(0,i.jsx)(s.strong,{children:"Triggered"})," 消息。",(0,i.jsx)(s.strong,{children:"Triggering event detail"})," 对话框会显示触发器数据。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#checking-what-triggered-an-automation",children:"检查是什么触发了自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在一次运行的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#traces",children:"追踪"}),"中，选择该触发器。在 ",(0,i.jsx)(s.strong,{children:"Step details"})," 下的 ",(0,i.jsx)(s.strong,{children:"Changed variables"})," 中会显示触发器数据。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当你使用 ",(0,i.jsx)(s.strong,{children:"Run actions"})," 运行自动化的动作，或使用 ",(0,i.jsx)(s.strong,{children:"Trigger automation"})," 动作启动自动化时，没有触发器数据。",(0,i.jsx)(s.code,{children:"trigger.platform"})," 为 ",(0,i.jsx)(s.code,{children:"None"}),"，使用其他触发器属性的模板会失败。要使用真实的触发器数据测试自动化，请",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"触发器属性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器属性",children:"#"}),"触发器属性"]}),`
`,(0,i.jsxs)(s.p,{children:["模板变量 ",(0,i.jsx)(s.code,{children:"trigger"})," 包含启动自动化的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html",children:"触发器"}),"的数据。所有触发器都包含一些共享属性，每种类型的触发器还会添加自己的属性。"]}),`
`,(0,i.jsxs)(s.h3,{id:"所有触发器的属性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有触发器的属性",children:"#"}),"所有触发器的属性"]}),`
`,(0,i.jsx)(s.p,{children:"所有触发器都包含以下属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：触发器的类型，例如 ",(0,i.jsx)(s.code,{children:"state"})," 或 ",(0,i.jsx)(s.code,{children:"calendar"}),"。对于键中包含点的触发器，例如",(0,i.jsx)(s.a,{href:"#entity-triggers",children:"实体触发器"}),"，它是完整的触发器键，例如 ",(0,i.jsx)(s.code,{children:"light.turned_on"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.alias"}),"：触发器的别名，如果触发器没有别名则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.id"}),"：触发器的 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-id",children:(0,i.jsx)(s.code,{children:"id"})}),"。如果你没有设置 ",(0,i.jsx)(s.code,{children:"id"}),"，则与 ",(0,i.jsx)(s.code,{children:"trigger.idx"})," 相同。要根据哪个触发器启动了自动化而执行不同的操作，请使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/trigger/index.html",children:(0,i.jsx)(s.strong,{children:"Triggered by"})})," 条件。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.idx"}),"：触发器在触发器列表中的位置，以字符串表示。第一个触发器是 ",(0,i.jsx)(s.code,{children:'"0"'}),"，因此要与字符串比较，例如 ",(0,i.jsx)(s.code,{children:'trigger.idx == "0"'}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["大多数触发器还包含 ",(0,i.jsx)(s.code,{children:"trigger.description"}),"，这是一段描述是什么触发了自动化的简短文本，例如 ",(0,i.jsx)(s.code,{children:"state of light.kitchen"}),"。",(0,i.jsx)(s.a,{href:"#sentence-triggers",children:"句子"}),"触发器和",(0,i.jsx)(s.a,{href:"#persistent-notification-triggers",children:"持久通知"}),"触发器不包含 ",(0,i.jsx)(s.code,{children:"trigger.description"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体触发器",children:"#"}),"实体触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["实体触发器对一个或多个实体的变化做出响应，例如 ",(0,i.jsx)(s.strong,{children:"Light turned on"}),"。在 YAML 中，实体触发器使用实体的域名和触发器的名称，例如 ",(0,i.jsx)(s.code,{children:"trigger: light.turned_on"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"以下是实体触发器可用的属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：完整的触发器键，例如 ",(0,i.jsx)(s.code,{children:"light.turned_on"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：发生变化的实体的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：实体的上一个[状态对象]。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：实体的新[状态对象]。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.for"}),"：实体必须在新状态下保持多长时间的 Timedelta 对象，如果触发器没有持续时间则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.description"}),"：",(0,i.jsx)(s.code,{children:"state of"})," 后跟实体 ID，例如 ",(0,i.jsx)(s.code,{children:"state of light.kitchen"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"其他一些具有完整触发器键的触发器包含不同的属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["本页描述的",(0,i.jsx)(s.a,{href:"#calendar-triggers",children:"日历"}),"、",(0,i.jsx)(s.a,{href:"#moon-triggers",children:"月亮"}),"和",(0,i.jsx)(s.a,{href:"#sun-triggers",children:"太阳"}),"触发器"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/timer.remaining_time_reached/index.html#trigger-variables",children:(0,i.jsx)(s.strong,{children:"Timer remaining time reached"})}),"，在其自己的页面上描述"]}),`
`,(0,i.jsxs)(s.li,{children:["待办事项触发器，例如 ",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/todo.item_added/index.html#trigger-variables",children:(0,i.jsx)(s.strong,{children:"To-do item added"})}),"，在其自己的页面上描述"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"日历触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日历触发器",children:"#"}),"日历触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/integrations/calendar/index.html#automation",children:[(0,i.jsx)(s.strong,{children:"Calendar"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"calendar"}),"。对于 ",(0,i.jsx)(s.strong,{children:"Calendar event started"})," 和 ",(0,i.jsx)(s.strong,{children:"Calendar event ended"})," 触发器，它是完整的触发器键：",(0,i.jsx)(s.code,{children:"calendar.event_started"})," 或 ",(0,i.jsx)(s.code,{children:"calendar.event_ended"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：触发器事件类型，为 ",(0,i.jsx)(s.code,{children:"start"})," 或 ",(0,i.jsx)(s.code,{children:"end"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：日历的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.offset"}),"：包含事件偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event"}),"：匹配到的日历事件对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.summary"}),"：日历事件的标题或摘要。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.start"}),"：日历事件的开始日期或日期和时间，为 ISO 8601 字符串，例如 ",(0,i.jsx)(s.code,{children:"2026-10-17"})," 或 ",(0,i.jsx)(s.code,{children:"2026-10-17T11:30:00-07:00"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.end"}),"：日历事件的结束日期或日期和时间，为 ISO 8601 字符串，例如 ",(0,i.jsx)(s.code,{children:"2026-10-18"})," 或 ",(0,i.jsx)(s.code,{children:"2026-10-17T11:45:00-07:00"}),"。对于全天事件，结束日期是事件最后一天的次日。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.all_day"}),"：如果事件跨越整天则为 ",(0,i.jsx)(s.code,{children:"true"}),"，否则为 ",(0,i.jsx)(s.code,{children:"false"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.description"}),"：日历事件的详细描述（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.location"}),"：日历事件的位置信息（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.status"}),"：日历事件的状态，为 ",(0,i.jsx)(s.code,{children:"confirmed"})," 或 ",(0,i.jsx)(s.code,{children:"tentative"}),"（如果有）。这是事件本身的状态，而不是你对邀请的回复。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.uid"}),"：日历事件的唯一 ID（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.rrule"}),"：重复日历事件的重复规则，例如 ",(0,i.jsx)(s.code,{children:"FREQ=WEEKLY;BYDAY=MO"}),"（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.calendar_event.recurrence_id"}),"：重复日历事件中此次发生的 ID（如果有）。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"start"})," 和 ",(0,i.jsx)(s.code,{children:"end"})," 中的时区取决于日历集成。"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备触发器",children:"#"}),"设备触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/device/index.html",children:[(0,i.jsx)(s.strong,{children:"Device"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.p,{children:["设备触发器建立在另一种类型的触发器之上，例如",(0,i.jsx)(s.a,{href:"#state-triggers",children:"状态"}),"、",(0,i.jsx)(s.a,{href:"#numeric-state-triggers",children:"数值状态"}),"、",(0,i.jsx)(s.a,{href:"#event-triggers",children:"事件"}),"或",(0,i.jsx)(s.a,{href:"#zone-triggers",children:"地理位置区域"}),"触发器。它包含该触发器的属性，但 ",(0,i.jsx)(s.code,{children:"trigger.platform"})," 除外："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：对于大多数设备触发器为 ",(0,i.jsx)(s.code,{children:"device"}),"。一些集成使用不同的值。例如，MQTT 设备触发器使用 ",(0,i.jsx)(s.code,{children:"mqtt"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"事件触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件触发器",children:"#"}),"事件触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["当配置的事件类型的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/events/index.html",children:"事件"}),"触发时，事件触发器会做出响应。"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/event/index.html",children:[(0,i.jsx)(s.strong,{children:"Manual event received"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"event"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：匹配到的事件对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.event_type"}),"：事件类型。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.data"}),"：可选的事件数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.context"}),"：事件的上下文。例如，",(0,i.jsx)(s.code,{children:"trigger.event.context.user_id"})," 是导致该事件的用户的 ID（如果有）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"地理位置触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置触发器",children:"#"}),"地理位置触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/geo_location/index.html",children:[(0,i.jsx)(s.strong,{children:"Geolocation"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"geo_location"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：地理位置实体的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：实体的上一个[状态对象]。如果实体刚刚创建则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：实体的新[状态对象]。如果实体已被移除则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：触发器事件类型，为 ",(0,i.jsx)(s.code,{children:"enter"})," 或 ",(0,i.jsx)(s.code,{children:"leave"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.source"}),"：创建触发器事件的地理位置平台。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.zone"}),"：地理位置区域的状态对象。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"home-assistant-触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-触发器",children:"#"}),"Home Assistant 触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["对于自动化，推荐使用 Home Assistant 触发器，而不是 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/events/index.html#homeassistant_start-homeassistant_started",children:"homeassistant_start 或 homeassistant_stop 事件"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"具有完整触发器键的 Home Assistant 触发器包含以下属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/homeassistant.restart_required/index.html",children:(0,i.jsx)(s.strong,{children:"Restart required"})}),"（",(0,i.jsx)(s.code,{children:"homeassistant.restart_required"}),"）：",(0,i.jsx)(s.code,{children:"trigger.sources"}),"，按域名列出请求重启的集成。",(0,i.jsx)(s.code,{children:"trigger.description"})," 为 ",(0,i.jsx)(s.code,{children:"Home Assistant restart required"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/triggers/homeassistant.host_reboot_required/index.html",children:(0,i.jsx)(s.strong,{children:"Host reboot required"})}),"（",(0,i.jsx)(s.code,{children:"homeassistant.host_reboot_required"}),"）：没有更多属性。",(0,i.jsx)(s.code,{children:"trigger.description"})," 为 ",(0,i.jsx)(s.code,{children:"host reboot required"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/homeassistant/index.html",children:[(0,i.jsx)(s.strong,{children:"Home Assistant"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"homeassistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：触发器事件类型，为 ",(0,i.jsx)(s.code,{children:"start"})," 或 ",(0,i.jsx)(s.code,{children:"shutdown"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"月亮触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#月亮触发器",children:"#"}),"月亮触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/moon.phase_changed/index.html",children:(0,i.jsx)(s.strong,{children:"Moon phase changed"})})," 触发器可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"moon.phase_changed"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.phase"}),"：新的月相，例如 ",(0,i.jsx)(s.code,{children:"full_moon"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.previous_phase"}),"：上一个月相，例如 ",(0,i.jsx)(s.code,{children:"waxing_gibbous"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.description"}),"：",(0,i.jsx)(s.code,{children:"moon phase changed"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"mqtt-触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mqtt-触发器",children:"#"}),"MQTT 触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/mqtt/index.html",children:[(0,i.jsx)(s.strong,{children:"MQTT message received"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"mqtt"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.topic"}),"：接收到载荷的主题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.payload"}),"：载荷。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.payload_json"}),"：解析为 JSON 的载荷。仅在载荷是有效 JSON 时可用。它可以是字典、列表或单个值，例如数字。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.qos"}),"：载荷的 QoS。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数值状态触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数值状态触发器",children:"#"}),"数值状态触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/numeric_state/index.html",children:[(0,i.jsx)(s.strong,{children:"Numeric state crossed threshold"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"numeric_state"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：触发器监视的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.below"}),"：低于阈值（如果有）。如果阈值由实体设置，则为该实体的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.above"}),"：高于阈值（如果有）。如果阈值由实体设置，则为该实体的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：实体的上一个[状态对象]。如果实体刚刚创建则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：触发触发器的新[状态对象]。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.for"}),"：状态满足高于/低于条件多长时间的 Timedelta 对象，如果触发器没有持续时间则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"持久通知触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#持久通知触发器",children:"#"}),"持久通知触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/persistent_notification/index.html",children:[(0,i.jsx)(s.strong,{children:"Persistent notification"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"persistent_notification"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.update_type"}),"：持久通知更新的类型：",(0,i.jsx)(s.code,{children:"added"}),"、",(0,i.jsx)(s.code,{children:"removed"})," 或 ",(0,i.jsx)(s.code,{children:"updated"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.notification"}),"：触发持久通知触发器的通知对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.notification.notification_id"}),"：通知 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.notification.title"}),"：通知的标题（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.notification.message"}),"：通知的消息。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.notification.created_at"}),"：指示通知创建时间的 DateTime 对象，为 UTC 时间。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"句子触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#句子触发器",children:"#"}),"句子触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/conversation/index.html",children:[(0,i.jsx)(s.strong,{children:"Sentence"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"conversation"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.sentence"}),"：你所说或所输入的句子的文本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.slots"}),"：包含匹配到的槽位值的对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.details"}),"：按名称包含匹配到的槽位详细信息的对象，例如",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/conversation/index.html#sentence-wildcards",children:"通配符"}),`。每个详细信息包含：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"name"}),"：槽位的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"text"}),"：匹配到的文本。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"value"}),"：输出值。更多信息请参阅",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/translate/voice/template-syntax/#lists",rel:"noopener noreferrer",target:"_blank",children:"列表"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.device_id"}),"：捕获命令的设备 ID（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.satellite_id"}),"：捕获命令的卫星设备的实体 ID（如果有）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.user_input"}),"：包含命令详细信息的对象，例如 ",(0,i.jsx)(s.code,{children:"text"}),"、",(0,i.jsx)(s.code,{children:"language"}),"、",(0,i.jsx)(s.code,{children:"conversation_id"}),"、",(0,i.jsx)(s.code,{children:"agent_id"}),"、",(0,i.jsx)(s.code,{children:"device_id"})," 和 ",(0,i.jsx)(s.code,{children:"satellite_id"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"状态触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态触发器",children:"#"}),"状态触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/state/index.html",children:[(0,i.jsx)(s.strong,{children:"State changed"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"state"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：触发器监视的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：实体的上一个[状态对象]。如果实体刚刚创建则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：触发触发器的新[状态对象]。如果实体已被移除则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.for"}),"：状态在新状态下保持多长时间的 Timedelta 对象，如果触发器没有持续时间则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.attribute"}),"：触发器监视的属性，如果触发器监视状态则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"太阳触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳触发器",children:"#"}),"太阳触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#sun-trigger",children:[(0,i.jsx)(s.strong,{children:"Sun"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"sun"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：刚刚发生的事件：",(0,i.jsx)(s.code,{children:"sunset"})," 或 ",(0,i.jsx)(s.code,{children:"sunrise"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.offset"}),"：包含事件偏移量的 Timedelta 对象。如果触发器没有偏移量，则偏移量为零。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["具有完整触发器键的太阳触发器，例如 ",(0,i.jsx)(s.strong,{children:"Sunrise"}),"（",(0,i.jsx)(s.code,{children:"sun.sunrise"}),"），则具有以下属性："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：完整的触发器键，例如 ",(0,i.jsx)(s.code,{children:"sun.sunrise"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.description"}),"：",(0,i.jsx)(s.code,{children:"sun event"})," 后跟事件，例如 ",(0,i.jsx)(s.code,{children:"sun event sunrise"})," 或 ",(0,i.jsx)(s.code,{children:"sun event golden_hour_started"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.type"}),"：仅用于 ",(0,i.jsx)(s.strong,{children:"Dawn"}),"（",(0,i.jsx)(s.code,{children:"sun.dawn"}),"）和 ",(0,i.jsx)(s.strong,{children:"Dusk"}),"（",(0,i.jsx)(s.code,{children:"sun.dusk"}),"）。你设置的暮光类型：",(0,i.jsx)(s.code,{children:"civil"}),"、",(0,i.jsx)(s.code,{children:"nautical"})," 或 ",(0,i.jsx)(s.code,{children:"astronomical"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.period"}),"：仅用于黄金时刻和蓝色时刻触发器，例如 ",(0,i.jsx)(s.strong,{children:"Golden hour started"}),"（",(0,i.jsx)(s.code,{children:"sun.golden_hour_started"}),"）。你设置的时段：",(0,i.jsx)(s.code,{children:"any"}),"、",(0,i.jsx)(s.code,{children:"morning"})," 或 ",(0,i.jsx)(s.code,{children:"evening"}),"。它是触发器的选项，而不是它响应时的时刻。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Sun elevation changed"}),"（",(0,i.jsx)(s.code,{children:"sun.elevation_changed"}),"）和 ",(0,i.jsx)(s.strong,{children:"Sun elevation crossed threshold"}),"（",(0,i.jsx)(s.code,{children:"sun.elevation_crossed_threshold"}),"）具有不同的属性，因为它们是 ",(0,i.jsx)(s.code,{children:"sun.sun"})," 的",(0,i.jsx)(s.a,{href:"#entity-triggers",children:"实体触发器"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"标签触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#标签触发器",children:"#"}),"标签触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/tag/index.html",children:[(0,i.jsx)(s.strong,{children:"Tag"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"tag"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：",(0,i.jsx)(s.code,{children:"tag_scanned"})," 事件对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.data.tag_id"}),"：捕获到的标签 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.data.name"}),"：标签的名称，如果标签没有名称则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event.data.device_id"}),"：捕获标签的设备 ID，如果未知则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"模板触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板触发器",children:"#"}),"模板触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/template/index.html",children:[(0,i.jsx)(s.strong,{children:"Template"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"template"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：导致变化的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：导致变化的实体的上一个[状态对象]。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：导致模板发生变化的实体的新[状态对象]。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.for"}),"：模板为真多长时间的 Timedelta 对象，如果触发器没有持续时间则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果模板因时间而变化，例如因为它使用了 ",(0,i.jsx)(s.code,{children:"now()"}),"，则 ",(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"、",(0,i.jsx)(s.code,{children:"trigger.from_state"})," 和 ",(0,i.jsx)(s.code,{children:"trigger.to_state"})," 为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"时间触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间触发器",children:"#"}),"时间触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/time/index.html",children:[(0,i.jsx)(s.strong,{children:"Time"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"time"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.now"}),"：触发时间触发器的 DateTime 对象，为你所在的本地时区。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：",(0,i.jsx)(s.strong,{children:"Date and/or time"})," 辅助元素或设置时间的传感器的实体 ID，如果触发器使用固定时间则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"时间模式触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间模式触发器",children:"#"}),"时间模式触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/time_pattern/index.html",children:[(0,i.jsx)(s.strong,{children:"Time pattern"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"time_pattern"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.now"}),"：触发时间模式触发器的 DateTime 对象，为你所在的本地时区。如果触发器每秒响应一次，例如使用 ",(0,i.jsx)(s.code,{children:'seconds: "*"'}),"，则 ",(0,i.jsx)(s.code,{children:"trigger.now"})," 为 UTC 时间。在这种情况下要获取本地时间，请使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/as_local/index.html",children:(0,i.jsx)(s.code,{children:"as_local(trigger.now)"})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"webhook-触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-触发器",children:"#"}),"Webhook 触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/triggers/webhook/index.html",children:[(0,i.jsx)(s.strong,{children:"Webhook"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"webhook"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.webhook_id"}),"：被触发的 webhook ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.json"}),"：请求的 JSON 数据（如果请求具有 JSON 内容类型）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.data"}),"：请求的表单数据（如果请求没有 JSON 内容类型）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.query"}),"：请求的 URL 查询参数。如果请求没有查询参数则为空。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"地理位置区域触发器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置区域触发器",children:"#"}),"地理位置区域触发器"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是",(0,i.jsxs)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#zone-trigger",children:[(0,i.jsx)(s.strong,{children:"Zone"})," 触发器"]}),"可用的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.platform"}),"：",(0,i.jsx)(s.code,{children:"zone"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.entity_id"}),"：触发器监视的实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.from_state"}),"：实体的上一个[状态对象]。如果实体刚刚创建则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.to_state"}),"：实体的新[状态对象]。如果实体已被移除则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.zone"}),"：地理位置区域的状态对象。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"trigger.event"}),"：触发器观察到的事件：",(0,i.jsx)(s.code,{children:"enter"})," 或 ",(0,i.jsx)(s.code,{children:"leave"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["具有完整触发器键的地理位置区域触发器，例如 ",(0,i.jsx)(s.strong,{children:"Zone entered"}),"（",(0,i.jsx)(s.code,{children:"zone.entered"}),"），是",(0,i.jsx)(s.a,{href:"#entity-triggers",children:"实体触发器"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"自动化的状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化的状态",children:"#"}),"自动化的状态"]}),`
`,(0,i.jsxs)(s.p,{children:["模板变量 ",(0,i.jsx)(s.code,{children:"this"})," 包含自动化被触发那一刻、新运行开始之前的自动化[状态对象]。你也可以在 ",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-variables",children:(0,i.jsx)(s.code,{children:"trigger_variables"})})," 中使用 ",(0,i.jsx)(s.code,{children:"this"}),"。在动作运行期间，",(0,i.jsx)(s.code,{children:"this"})," 不会改变，即使自动化的状态发生了变化。要了解是谁或什么导致了这次运行，请参阅",(0,i.jsx)(s.a,{href:"#context-of-the-run",children:"运行的上下文"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["以下是 ",(0,i.jsx)(s.code,{children:"this"})," 最有用的属性："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this.attributes.last_triggered"}),"：本次运行之前自动化上次运行的时间，如果自动化从未运行过则为 ",(0,i.jsx)(s.code,{children:"None"}),"。只有当自动化的条件满足时，运行才会被计入。可以用它来限制自动化执行操作的频率，例如，最多每小时发送一次通知。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this.entity_id"}),"：自动化的实体 ID。用它来引用自动化本身，例如在蓝图中，因为你事先不知道实体 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this.attributes.friendly_name"}),"：自动化的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this.attributes.current"}),"：已经存在的自动化运行的数量。在 ",(0,i.jsx)(s.strong,{children:"Queued"})," 模式下，这包括在队列中等待的运行。仅当自动化的",(0,i.jsx)(s.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"模式"}),"为 ",(0,i.jsx)(s.strong,{children:"Parallel"})," 或 ",(0,i.jsx)(s.strong,{children:"Queued"})," 时才有用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"this.attributes.id"}),"：自动化的 ID（如果有）。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"运行的上下文",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行的上下文",children:"#"}),"运行的上下文"]}),`
`,(0,i.jsxs)(s.p,{children:["模板变量 ",(0,i.jsx)(s.code,{children:"context"})," 包含当前运行的上下文。你可以在自动化的动作和脚本中使用 ",(0,i.jsx)(s.code,{children:"context"}),"。",(0,i.jsx)(s.code,{children:"context"})," 在自动化或脚本的 ",(0,i.jsx)(s.code,{children:"variables"})," 部分中不可用，在自动化的条件中也不可用。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"context"})," 具有以下属性："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"context.id"}),"：运行的 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"context.parent_id"}),"：在自动化中，触发自动化的事件的上下文 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"context.user_id"}),"：启动运行的用户的 ID（如果有）。在自动化中，",(0,i.jsx)(s.code,{children:"context.user_id"})," 始终为空。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要了解是哪个用户导致自动化运行，请改用触发器的上下文。例如，对于状态触发器使用 ",(0,i.jsx)(s.code,{children:"trigger.to_state.context.user_id"}),"，对于事件触发器使用 ",(0,i.jsx)(s.code,{children:"trigger.event.context.user_id"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"当一个人改变位置时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当一个人改变位置时通知",children:"#"}),"当一个人改变位置时通知"]}),`
`,(0,i.jsx)(s.p,{children:"该通知使用实体的旧状态和新状态，以及触发器的 ID。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: device_tracker.paulus"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      id: paulus_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.notify"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Paulus just changed from {{ trigger.from_state.state }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          to {{ trigger.to_state.state }}"})}),`
`,(0,i.jsx)(s.span,{className:"line"}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          This was triggered by {{ trigger.id }}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"向主题中指定的通知器发送-mqtt-消息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向主题中指定的通知器发送-mqtt-消息",children:"#"}),"向主题中指定的通知器发送 MQTT 消息"]}),`
`,(0,i.jsx)(s.p,{children:"MQTT 主题的最后一部分选择通知器，载荷即为消息。"}),`
`,`
`,`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: mqtt"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      topic: "/notify/+"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        notify.{{ trigger.topic.split('/')[-1] }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "{{ trigger.payload }}"'})})]})})}),`
`]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"关闭忘记关掉的灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭忘记关掉的灯",children:"#"}),"关闭忘记关掉的灯"]}),`
`,(0,i.jsx)(s.p,{children:"一个触发器监视多盏灯。动作会关闭触发自动化的那盏灯。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    # Multiple entities for which you want to perform the same action."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - light.bedroom_closet"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - light.kiddos_closet"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - light.linen_closet"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      # Trigger when someone leaves one of those lights on for 10 minutes."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        # Turn off whichever entity triggered the automation."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        entity_id: "{{ trigger.entity_id }}"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"当特定的人扫描标签时关灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当特定的人扫描标签时关灯",children:"#"}),"当特定的人扫描标签时关灯"]}),`
`,(0,i.jsx)(s.p,{children:"触发器只对特定用户的标签扫描做出响应。条件会检查事件数据中被扫描标签的 ID。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    # When an NFC tag is scanned by Home Assistant..."})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: tag_scanned"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      # ...By certain people"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      context:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        user_id:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - 06cbf6deafc54cf0b2ffa49552a396ba"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - 2df8a2a6e0be4d5d962aad2d39ed4c9c"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    # Check NFC tag (ID) is the one by the front door"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ trigger.event.data.tag_id"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"           == '8b6d6755-b4d5-4c23-818b-cf224d221ab7' }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    # Turn off various lights"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.kitchen"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.bedroom"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - light.living_room"})})]})})}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Ftrigger-data.md"]={toc:[{id:"模板变量",text:"模板变量",depth:2},{id:"查看某次运行的触发器数据",text:"查看某次运行的触发器数据",depth:2},{id:"触发器属性",text:"触发器属性",depth:2},{id:"所有触发器的属性",text:"所有触发器的属性",depth:3},{id:"实体触发器",text:"实体触发器",depth:3},{id:"日历触发器",text:"日历触发器",depth:3},{id:"设备触发器",text:"设备触发器",depth:3},{id:"事件触发器",text:"事件触发器",depth:3},{id:"地理位置触发器",text:"地理位置触发器",depth:3},{id:"home-assistant-触发器",text:"Home Assistant 触发器",depth:3},{id:"月亮触发器",text:"月亮触发器",depth:3},{id:"mqtt-触发器",text:"MQTT 触发器",depth:3},{id:"数值状态触发器",text:"数值状态触发器",depth:3},{id:"持久通知触发器",text:"持久通知触发器",depth:3},{id:"句子触发器",text:"句子触发器",depth:3},{id:"状态触发器",text:"状态触发器",depth:3},{id:"太阳触发器",text:"太阳触发器",depth:3},{id:"标签触发器",text:"标签触发器",depth:3},{id:"模板触发器",text:"模板触发器",depth:3},{id:"时间触发器",text:"时间触发器",depth:3},{id:"时间模式触发器",text:"时间模式触发器",depth:3},{id:"webhook-触发器",text:"Webhook 触发器",depth:3},{id:"地理位置区域触发器",text:"地理位置区域触发器",depth:3},{id:"自动化的状态",text:"自动化的状态",depth:2},{id:"运行的上下文",text:"运行的上下文",depth:2},{id:"示例",text:"示例",depth:2},{id:"当一个人改变位置时通知",text:"当一个人改变位置时通知",depth:3},{id:"向主题中指定的通知器发送-mqtt-消息",text:"向主题中指定的通知器发送 MQTT 消息",depth:3},{id:"关闭忘记关掉的灯",text:"关闭忘记关掉的灯",depth:3},{id:"当特定的人扫描标签时关灯",text:"当特定的人扫描标签时关灯",depth:3}],title:"模板中的触发器数据",headingTitle:"模板中的触发器数据",frontmatter:{title:"模板中的触发器数据",description:"查看每种类型的触发器传递给自动化模板的数据，以及自动化的状态和运行上下文。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"查看每种类型的触发器传递给自动化模板的数据，以及自动化的状态和运行上下文。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);