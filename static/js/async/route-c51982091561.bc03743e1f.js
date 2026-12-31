"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["aw"],{x1(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"event",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#event",children:"#"}),"Event"]}),`
`,(0,i.jsx)(s.p,{children:"事件是当某件事情发生时发出的信号，例如，当用户按下门铃这样的物理按钮，或者按下遥控器上的按钮时。"}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Event"})," 集成 提供用于表示来自物理设备的这些瞬时信号的 实体。"]}),`
`,(0,i.jsx)(s.p,{children:"这些事件并不以传统方式捕获状态。例如，门铃没有“开”或“关”这样的状态，而是被短暂按下。某些事件在发出的事件类型上可能有变化。例如，遥控器可能会发出单击、双击或长按事件。"}),`
`,(0,i.jsx)(s.p,{children:"事件实体捕获这些来自物理世界的事件，并将它们作为实体在 Home Assistant 中提供。"}),`
`,(0,i.jsxs)(l.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
`,(0,i.jsx)(s.strong,{children:"构建块集成"})]}),(0,i.jsx)(s.p,{children:"此 event 是一个构建块集成，无法直接添加到您的 Home Assistant 中，而是由其他集成使用和提供。"}),(0,i.jsx)(s.p,{children:"构建块集成与连接设备或服务的典型集成不同。相反，其他将设备或服务集成到 Home Assistant 中的集成会使用此 event 构建块来提供实体、服务以及其他功能，供您在自动化或仪表盘中使用。"}),(0,i.jsx)(s.p,{children:"如果您的某个集成具有此构建块，本页面将记录 event 构建块所提供的功能。"})]}),`
`,(0,i.jsxs)(s.h2,{id:"事件状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件状态",children:"#"}),"事件状态"]}),`
`,(0,i.jsxs)(s.p,{children:["事件实体的 状态 是一个时间戳，显示检测到最后一个事件的日期和时间。Home Assistant 以 UTC 存储该时间戳，例如 ",(0,i.jsx)(s.code,{children:"2026-01-01T12:00:00.123+00:00"}),"。Home Assistant 界面会以您本地的日期和时间格式显示它。"]}),`
`,(0,i.jsx)(s.p,{children:"此外，该实体还可能具有以下状态。每一项显示界面标签，其后是存储的状态："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"不可用"}),"（",(0,i.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"未知"}),"（",(0,i.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"事件类型",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件类型",children:"#"}),"事件类型"]}),`
`,(0,i.jsx)(s.p,{children:"除了最后一个事件的时间戳之外，事件实体还会记录最后发出的事件类型。这使您可以根据事件类型触发不同的自动化动作。"}),`
`,(0,i.jsxs)(s.p,{children:["例如，如果您的遥控器能够发出这些不同的事件类型，您可以在遥控器按钮被按一次与按两次时触发不同的动作。如果按钮使用按钮设备类别并支持标准的",(0,i.jsx)(s.strong,{children:"多次按压"}),"事件类型，您还可以使用",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"}),"触发器，并将",(0,i.jsx)(s.strong,{children:"按压次数"}),"设置为",(0,i.jsx)(s.strong,{children:"双击"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"在 UI 中创建自动化时，事件类型会以下拉列表的形式提供，具体取决于您使用的事件实体。这意味着您不必记住或查找不同的事件类型。"}),`
`,(0,i.jsxs)(s.p,{children:["对于按钮和门铃，Home Assistant 有标准的事件类型。如果集成使用标准事件类型并设置了匹配的设备类别，界面会以易读的名称显示它们，例如按钮的",(0,i.jsx)(s.strong,{children:"长按开始"}),"或门铃的",(0,i.jsx)(s.strong,{children:"响铃"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"设备类别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别",children:"#"}),"设备类别"]}),`
`,(0,i.jsxs)(s.p,{children:["设备类别告诉 Home Assistant 事件实体报告的是哪种信号，例如门铃按压。Home Assistant 使用设备类别来选择图标、默认名称，以及",(0,i.jsx)(s.a,{href:"#event-types",children:"事件类型"}),"的易读名称，例如",(0,i.jsx)(s.strong,{children:"响铃"}),"。Google Home、Alexa 和 Apple Home 使用设备类别来识别门铃。"]}),`
`,(0,i.jsxs)(s.p,{children:["提供事件实体的集成会设置设备类别。当您使用",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板辅助元素"}),"自行创建事件实体时，由您选择设备类别。"]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化和模板中的设备类别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["自动化：按钮设备类别有自己的",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"}),"、",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮按住"}),"和",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮按住结束"}),"触发器，门铃设备类别有",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/doorbell.rang/index.html",children:"门铃响起"}),"触发器。每个触发器只对其设备类别的事件实体作出反应。按钮设备类别还有自己的",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/button.is_being_held/index.html",children:"按钮正被按住"}),"条件。运动设备类别不会改变事件实体在自动化中的工作方式。"]}),`
`,(0,i.jsxs)(s.li,{children:["模板：设备类别是实体的 ",(0,i.jsx)(s.code,{children:"device_class"})," 属性。使用存储的值，例如 ",(0,i.jsx)(s.code,{children:"doorbell"}),"。例如，您可以",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"可用设备类别列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,i.jsx)(s.p,{children:"没有设备类别的事件实体是通用事件，显示 [mdi:eye-check]。"}),`
`,(0,i.jsx)(s.p,{children:"每一项显示您在 Home Assistant 界面中看到的名称，其后是 Home Assistant 存储的设备类别。如果该设备类别有自己的触发器或条件，它们会列在该项下方。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["[mdi:gesture-tap-button] ",(0,i.jsx)(s.strong,{children:"按钮"}),"（",(0,i.jsx)(s.code,{children:"button"}),`）：用于按钮，例如遥控器上的按钮。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["触发器：",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.pressed/index.html",children:"按钮按下"})]}),`
`,(0,i.jsxs)(s.li,{children:["触发器：",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.held/index.html",children:"按钮按住"})]}),`
`,(0,i.jsxs)(s.li,{children:["触发器：",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/button.hold_ended/index.html",children:"按钮按住结束"})]}),`
`,(0,i.jsxs)(s.li,{children:["条件：",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/button.is_being_held/index.html",children:"按钮正被按住"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["[mdi:doorbell] ",(0,i.jsx)(s.strong,{children:"门铃"}),"（",(0,i.jsx)(s.code,{children:"doorbell"}),`）：用作门铃的按钮。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["触发器：",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/doorbell.rang/index.html",children:"门铃响起"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["[mdi:motion-sensor] ",(0,i.jsx)(s.strong,{children:"运动"}),"（",(0,i.jsx)(s.code,{children:"motion"}),"）：用于运动传感器检测到的运动。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"触发器列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器列表",children:"#"}),"触发器列表"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成目前尚未提供任何已记录在案的触发器。请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/index.html",children:"触发器参考"}),"以查看来自其他集成的触发器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"事件自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件自动化示例",children:"#"}),"事件自动化示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化门铃响起时发送通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化门铃响起时发送通知",children:"#"}),"自动化：门铃响起时发送通知"]}),`
`,(0,i.jsx)(s.p,{children:"使用此自动化，每当有人按门铃时，您的手机上就会收到一条消息。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：事件接收
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：前门门铃（",(0,i.jsx)(s.code,{children:"event.front_door_doorbell"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),"：响铃"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"门铃响铃通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Notify me when the doorbell rings"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: event.received"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.front_door_doorbell"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          event_type:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - ring"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          message: "Someone is at the front door."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化遥控器被双击时打开场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化遥控器被双击时打开场景",children:"#"}),"自动化：遥控器被双击时打开场景"]}),`
`,(0,i.jsx)(s.p,{children:"使用此自动化，当遥控器按钮被按两次时激活一个场景。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：事件接收
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：客厅遥控器（",(0,i.jsx)(s.code,{children:"event.living_room_remote_on_button"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"事件类型"}),"：双击"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),"：激活场景"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"遥控器双击时激活场景的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Activate movie scene on remote double press"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: event.received"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.living_room_remote_on_button"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        options:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          event_type:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            - double_short_release"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: scene.turn_on"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: scene.living_room_movie"})})]})})}),`
`]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fevent.md"]={toc:[{id:"事件状态",text:"事件状态",depth:2},{id:"事件类型",text:"事件类型",depth:2},{id:"设备类别",text:"设备类别",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3},{id:"触发器列表",text:"触发器列表",depth:2},{id:"事件自动化示例",text:"事件自动化示例",depth:2},{id:"自动化门铃响起时发送通知",text:"自动化：门铃响起时发送通知",depth:3},{id:"自动化遥控器被双击时打开场景",text:"自动化：遥控器被双击时打开场景",depth:3}],title:"Event",headingTitle:"Event",frontmatter:{title:"Event",ha_release:2023.8,ha_domain:"event",related:[{docs:"/triggers/event.received/"},{title:"事件接收触发器"},{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中使用事件（event）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中使用事件（event）实体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);