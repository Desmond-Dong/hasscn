"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lch"],{NJ(e,s,d){d.N(s);var r=d.r("X1"),i=d.r("l");function n(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,r.jsx)(s.p,{children:"事件是 Home Assistant 宣告某事已发生的方式。例如，一盏灯被打开、一个自动化运行了，或者 Home Assistant 完成了启动。集成和 Home Assistant 的其他部分会在事件总线上触发这些事件，而 Home Assistant 的任何部分都可以监听它们。"}),`
`,(0,r.jsx)(s.p,{children:"您可以通过两种方式使用事件："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要在特定事件发生时启动自动化，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:(0,r.jsx)(s.strong,{children:"手动事件接收"})}),"触发器。对于许多常见事件，使用更具体的触发器会更容易设置。例如，当灯打开时使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:(0,r.jsx)(s.strong,{children:"状态改变"})}),"触发器，或者当 Home Assistant 启动时使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/homeassistant/index.html",children:(0,r.jsx)(s.strong,{children:"Home Assistant"})}),"触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:["要在事件发生时查看它们，或者自己触发一个事件，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),"。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#events-tab",children:"事件选项卡"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"事件与动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件与动作",children:"#"}),"事件与动作"]}),`
`,(0,r.jsx)(s.p,{children:"事件告诉您某事已经发生，例如一盏灯被打开了。动作则使某事发生，例如打开一盏灯。"}),`
`,(0,r.jsx)(s.p,{children:"在自动化中，事件可以作为触发器，但不能作为条件。条件检查某事当前是否为真，而事件在它发生的那一刻就结束了。由事件启动的自动化按以下顺序运行："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"触发器：一个事件发生。"}),`
`,(0,r.jsx)(s.li,{children:"条件（可选）：自动化检查是否应该继续，例如，基于事件中的数据。"}),`
`,(0,r.jsx)(s.li,{children:"动作：自动化使某事发生。"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["动作可以创建它们自己的事件。当执行诸如 ",(0,r.jsx)(s.code,{children:"light.turn_on"})," 之类的动作时，Home Assistant 会触发一个 ",(0,r.jsx)(s.code,{children:"call_service"})," 事件。如果灯随后打开，则会跟随一个 ",(0,r.jsx)(s.code,{children:"state_changed"})," 事件。自动化中的其他步骤，例如延迟或条件，不会触发这些事件。要从自动化或脚本中触发事件，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/event/index.html",children:(0,r.jsx)(s.strong,{children:"触发手动事件"})}),"动作。"]}),`
`,(0,r.jsxs)(s.p,{children:["可视化自动化编辑器中的大多数触发器都建立在事件之上。例如，",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:(0,r.jsx)(s.strong,{children:"状态改变"})}),"触发器会监听您所选实体的 ",(0,r.jsx)(s.code,{children:"state_changed"})," 事件。当某物具有状态时，例如灯、门传感器或人的位置，请使用",(0,r.jsx)(s.strong,{children:"状态改变"}),"触发器。它比您自己监听事件更容易设置。"]}),`
`,(0,r.jsxs)(s.p,{children:["当没有可监听的状态时，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:(0,r.jsx)(s.strong,{children:"手动事件接收"})}),"触发器："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["发生了不改变状态的事情，例如按下按钮。许多集成将这些表示为",(0,r.jsx)(s.a,{href:"#event-entities",children:"事件实体"}),"，但有些集成会在事件总线上触发事件。例如，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/deconz/index.html#finding-your-events",children:"deCONZ 事件"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["一个脚本或自动化使用",(0,r.jsx)(s.strong,{children:"触发手动事件"}),"动作触发您自己的事件，而另一个自动化对其做出反应。"]}),`
`,(0,r.jsx)(s.li,{children:"Home Assistant 本身发生了变化，例如添加了用户或集成完成加载。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"状态改变事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态改变事件",children:"#"}),"状态改变事件"]}),`
`,(0,r.jsxs)(s.p,{children:["每当实体的状态或属性发生变化时，Home Assistant 都会触发一个 ",(0,r.jsx)(s.code,{children:"state_changed"})," 事件。此事件包含该实体之前的状态和新状态。"]}),`
`,(0,r.jsxs)(s.p,{children:["状态改变事件只是事件总线上的一种事件类型。其他类型，例如",(0,r.jsx)(s.a,{href:"#core-events",children:"核心事件"}),"，帮助集成协同工作。"]}),`
`,(0,r.jsxs)(s.h3,{id:"事件实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体",children:"#"}),"事件实体"]}),`
`,(0,r.jsxs)(s.p,{children:["状态改变事件与",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/event/index.html",children:"事件实体"}),"不同。事件实体是一种表示已发生事情的实体，例如按下按钮。与所有其他实体一样，它也会产生状态改变事件。"]}),`
`,(0,r.jsx)(s.p,{children:"两者各有自己的触发器："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要从事件总线上的事件启动自动化，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event/index.html",children:(0,r.jsx)(s.strong,{children:"手动事件接收"})}),"触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:["要在事件实体（例如门铃）检测到特定类型的事件时启动自动化，请使用",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:(0,r.jsx)(s.strong,{children:"事件接收"})}),"触发器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"每个事件中的字段",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个事件中的字段",children:"#"}),"每个事件中的字段"]}),`
`,(0,r.jsx)(s.p,{children:"所有事件都共享以下基本字段："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"event_type"}),"：事件的类型。示例：",(0,r.jsx)(s.code,{children:"call_service"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"origin"}),"：事件的来源。",(0,r.jsx)(s.code,{children:"REMOTE"}),"（从 API 传入，例如 webhook）或 ",(0,r.jsx)(s.code,{children:"LOCAL"}),"（其他所有情况）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"time_fired"}),"：事件触发的时间。示例：",(0,r.jsx)(s.code,{children:"2022-01-28T12:19:53.736380+00:00"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"context"}),"：包含",(0,r.jsx)(s.a,{href:"https://contributors.home-assistant.io/data/reference/data-model/",rel:"noopener noreferrer",target:"_blank",children:"上下文"}),"的字典。示例：",(0,r.jsx)(s.code,{children:'{"id": "123", "parent_id": null, "user_id": "abc"}'}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["此外，所有事件都包含一个带有事件特定信息的 ",(0,r.jsx)(s.code,{children:"data"})," 字典。这些将在下面描述。"]}),`
`,(0,r.jsxs)(s.h2,{id:"核心事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#核心事件",children:"#"}),"核心事件"]}),`
`,(0,r.jsxs)(s.h3,{id:"area_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#area_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"area_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当区域被创建、更新或移除，或者区域被重新排序时，会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"}),"、",(0,r.jsx)(s.code,{children:"remove"})," 或 ",(0,r.jsx)(s.code,{children:"reorder"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"area_id"}),"：区域的标识符。当区域被重新排序时为 ",(0,r.jsx)(s.code,{children:"null"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"call_service",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#call_service",children:"#"}),(0,r.jsx)(s.code,{children:"call_service"})]}),`
`,(0,r.jsx)(s.p,{children:"当服务动作被执行时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"domain"}),"：动作的域。示例：",(0,r.jsx)(s.code,{children:"light"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"service"}),"：被执行的服务动作。示例：",(0,r.jsx)(s.code,{children:"turn_on"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"service_data"}),"：包含调用参数的字典。示例：",(0,r.jsx)(s.code,{children:'{"brightness": 120}'}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"category_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#category_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"category_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当分类被创建、更新或移除时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"})," 或 ",(0,r.jsx)(s.code,{children:"remove"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"scope"}),"：分类的使用位置。示例：",(0,r.jsx)(s.code,{children:"automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"category_id"}),"：分类的标识符。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"component_loaded",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#component_loaded",children:"#"}),(0,r.jsx)(s.code,{children:"component_loaded"})]}),`
`,(0,r.jsx)(s.p,{children:"当新的集成被加载并初始化后会触发此事件。"}),`
`,(0,r.jsx)(s.p,{children:"在 Home Assistant 启动期间加载的每个集成都会触发此事件，但自动化引擎最后启动。这意味着您无法在启动期间使用此事件来运行自动化，因为自动化引擎会错过这些事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"component"}),"：刚刚完成初始化的集成的域。示例：",(0,r.jsx)(s.code,{children:"light"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"core_config_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#core_config_updated",children:"#"}),(0,r.jsx)(s.code,{children:"core_config_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当核心配置被更新时会触发此事件，例如，当位置被更改时。在 Home Assistant 启动期间也会触发此事件。"}),`
`,(0,r.jsxs)(s.p,{children:["当您更改配置时，事件数据包含已更改的设置，例如 ",(0,r.jsx)(s.code,{children:"latitude"})," 和 ",(0,r.jsx)(s.code,{children:"longitude"}),"。当事件在启动期间触发时，它不包含额外的数据。"]}),`
`,(0,r.jsxs)(s.h3,{id:"data_entry_flow_progressed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#data_entry_flow_progressed",children:"#"}),(0,r.jsx)(s.code,{children:"data_entry_flow_progressed"})]}),`
`,(0,r.jsx)(s.p,{children:"当数据输入流程发生变化时会触发此事件。前端使用它来重新加载流程状态。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"handler"}),"：流程处理器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"flow_id"}),"：流程的标识。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"refresh"}),"：始终为 ",(0,r.jsx)(s.code,{children:"true"}),"。告诉前端重新加载流程。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"device_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#device_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"device_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当设备被添加、更新或移除时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"})," 或 ",(0,r.jsx)(s.code,{children:"remove"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"device_id"}),"：设备的标识符。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"changes"}),"：仅用于 ",(0,r.jsx)(s.code,{children:"update"}),"。包含已更改字段之前值的字典。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"device"}),"：仅用于 ",(0,r.jsx)(s.code,{children:"remove"}),"。包含被移除设备数据的字典。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"entity_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#entity_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"entity_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当实体被添加到实体注册表、在其中更新或从中移除时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"})," 或 ",(0,r.jsx)(s.code,{children:"remove"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：实体的标识符。示例：",(0,r.jsx)(s.code,{children:"light.kitchen"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"changes"}),"：仅用于 ",(0,r.jsx)(s.code,{children:"update"}),"。包含已更改字段之前值的字典。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"old_entity_id"}),"：仅用于 ",(0,r.jsx)(s.code,{children:"update"}),"，且仅在实体 ID 已更改时。之前的实体 ID。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"floor_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#floor_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"floor_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当楼层被创建、更新或移除，或者楼层被重新排序时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"}),"、",(0,r.jsx)(s.code,{children:"remove"})," 或 ",(0,r.jsx)(s.code,{children:"reorder"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"floor_id"}),"：楼层的标识符。当楼层被重新排序时不包含。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"homeassistant_start-homeassistant_started",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homeassistant_start-homeassistant_started",children:"#"}),(0,r.jsx)(s.code,{children:"homeassistant_start"}),", ",(0,r.jsx)(s.code,{children:"homeassistant_started"})]}),`
`,(0,r.jsx)(s.p,{children:"这些事件在 Home Assistant 启动期间按以下顺序触发："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"homeassistant_start"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"homeassistant_started"})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这些事件不包含额外的数据。"}),`
`,(0,r.jsxs)(s.p,{children:["要在 Home Assistant 启动时触发自动化，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/homeassistant/index.html",children:"Home Assistant 触发器"}),"，而不是监听这些事件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"homeassistant_stop-homeassistant_final_write-homeassistant_close",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homeassistant_stop-homeassistant_final_write-homeassistant_close",children:"#"}),(0,r.jsx)(s.code,{children:"homeassistant_stop"}),", ",(0,r.jsx)(s.code,{children:"homeassistant_final_write"}),", ",(0,r.jsx)(s.code,{children:"homeassistant_close"})]}),`
`,(0,r.jsx)(s.p,{children:"这些事件在 Home Assistant 关闭期间按以下顺序触发："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"homeassistant_stop"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"homeassistant_final_write"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"homeassistant_close"})}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这些事件不包含额外的数据。"}),`
`,(0,r.jsxs)(s.p,{children:["您不能在自动化中使用 ",(0,r.jsx)(s.code,{children:"homeassistant_final_write"})," 和 ",(0,r.jsx)(s.code,{children:"homeassistant_close"}),"，因为在它们触发时自动化引擎已经停止。"]}),`
`,(0,r.jsxs)(s.p,{children:["要在 Home Assistant 停止时触发自动化，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/homeassistant/index.html",children:"Home Assistant 触发器"}),"，而不是监听这些事件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"label_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#label_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"label_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当标签被创建、更新或移除时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"})," 或 ",(0,r.jsx)(s.code,{children:"remove"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"label_id"}),"：标签的标识符。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"logbook_entry",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#logbook_entry",children:"#"}),(0,r.jsx)(s.code,{children:"logbook_entry"})]}),`
`,(0,r.jsx)(s.p,{children:"当条目被添加到日志簿时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"name"}),"：实体的名称。示例：",(0,r.jsx)(s.code,{children:"Kitchen light"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"message"}),"：消息。示例：",(0,r.jsx)(s.code,{children:"was turned on"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"domain"}),"：可选，条目的域。示例：",(0,r.jsx)(s.code,{children:"light"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：可选，被记录实体的标识符。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"repairs_issue_registry_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#repairs_issue_registry_updated",children:"#"}),(0,r.jsx)(s.code,{children:"repairs_issue_registry_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当修复问题被创建、更新或移除时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"action"}),"：发生了什么变化。",(0,r.jsx)(s.code,{children:"create"}),"、",(0,r.jsx)(s.code,{children:"update"})," 或 ",(0,r.jsx)(s.code,{children:"remove"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"domain"}),"：创建该问题的集成的域。示例：",(0,r.jsx)(s.code,{children:"homeassistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"issue_id"}),"：问题的标识符。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"service_registered",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#service_registered",children:"#"}),(0,r.jsx)(s.code,{children:"service_registered"})]}),`
`,(0,r.jsx)(s.p,{children:"当新的服务动作在 Home Assistant 中被注册后会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"domain"}),"：提供此动作的集成的域。示例：",(0,r.jsx)(s.code,{children:"light"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"service"}),"：服务动作的名称。示例：",(0,r.jsx)(s.code,{children:"turn_on"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"service_removed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#service_removed",children:"#"}),(0,r.jsx)(s.code,{children:"service_removed"})]}),`
`,(0,r.jsx)(s.p,{children:"当服务动作从 Home Assistant 中被移除后会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"domain"}),"：提供此动作的集成的域。示例：",(0,r.jsx)(s.code,{children:"light"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"service"}),"：服务动作的名称。示例：",(0,r.jsx)(s.code,{children:"turn_on"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"state_changed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#state_changed",children:"#"}),(0,r.jsx)(s.code,{children:"state_changed"})]}),`
`,(0,r.jsxs)(s.p,{children:["当实体的状态或属性发生变化时会触发此事件。它包含实体标识符以及实体的 ",(0,r.jsx)(s.code,{children:"new_state"})," 和 ",(0,r.jsx)(s.code,{children:"old_state"}),"，均为",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/topics/state_object/",rel:"noopener noreferrer",target:"_blank",children:"状态对象"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：已更改实体的标识符。示例：",(0,r.jsx)(s.code,{children:"light.kitchen"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"old_state"}),"：实体更改之前的状态。如果状态是首次设置，则为 ",(0,r.jsx)(s.code,{children:"null"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"new_state"}),"：实体的新状态。如果状态已被移除，则为 ",(0,r.jsx)(s.code,{children:"null"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"state_reported",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#state_reported",children:"#"}),(0,r.jsx)(s.code,{children:"state_reported"})]}),`
`,(0,r.jsx)(s.p,{children:"当实体再次报告其状态，但状态及其属性均未改变时会触发此事件。例如，传感器发送与之前相同的温度。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：实体的标识符。示例：",(0,r.jsx)(s.code,{children:"sensor.outdoor_temperature"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"new_state"}),"：实体的当前状态，作为",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/topics/state_object/",rel:"noopener noreferrer",target:"_blank",children:"状态对象"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"last_reported"}),"：状态被报告的时间。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"old_last_reported"}),"：在此之前状态被报告的时间。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您不能在",(0,r.jsx)(s.strong,{children:"手动事件接收"}),"触发器中使用此事件。要在状态改变时启动自动化，请改用 ",(0,r.jsx)(s.code,{children:"state_changed"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"themes_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#themes_updated",children:"#"}),(0,r.jsx)(s.code,{children:"themes_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"在主题被设置或重新加载后会触发此事件。它不包含额外的数据。"}),`
`,(0,r.jsxs)(s.h3,{id:"user_added",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#user_added",children:"#"}),(0,r.jsx)(s.code,{children:"user_added"})]}),`
`,(0,r.jsx)(s.p,{children:"当用户被添加后会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"user_id"}),"：新用户的标识。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"user_updated",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#user_updated",children:"#"}),(0,r.jsx)(s.code,{children:"user_updated"})]}),`
`,(0,r.jsx)(s.p,{children:"当用户被更新后会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"user_id"}),"：被更新用户的标识。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"user_removed",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#user_removed",children:"#"}),(0,r.jsx)(s.code,{children:"user_removed"})]}),`
`,(0,r.jsx)(s.p,{children:"当用户被移除后会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"user_id"}),"：被移除用户的标识。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自动化脚本和场景事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化脚本和场景事件",children:"#"}),"自动化、脚本和场景事件"]}),`
`,(0,r.jsxs)(s.h3,{id:"automation_reloaded",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automation_reloaded",children:"#"}),(0,r.jsx)(s.code,{children:"automation_reloaded"})]}),`
`,(0,r.jsxs)(s.p,{children:["集成：",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/index.html",children:(0,r.jsx)(s.code,{children:"automation"})})]}),`
`,(0,r.jsx)(s.p,{children:"当自动化被重新加载并因此可能已更改时会触发此事件。"}),`
`,(0,r.jsx)(s.p,{children:"此事件不包含额外的数据。"}),`
`,(0,r.jsxs)(s.h3,{id:"automation_triggered",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#automation_triggered",children:"#"}),(0,r.jsx)(s.code,{children:"automation_triggered"})]}),`
`,(0,r.jsxs)(s.p,{children:["集成：",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/index.html",children:(0,r.jsx)(s.code,{children:"automation"})})]}),`
`,(0,r.jsx)(s.p,{children:"当自动化被触发时会触发此事件。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"name"}),"：自动化的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：自动化的标识符。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"source"}),"：可选，启动自动化的触发器的描述。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"item_id"}),"：可选，自动化的 ",(0,r.jsx)(s.code,{children:"id"}),"。在 UI 中创建的自动化始终具有 ",(0,r.jsx)(s.code,{children:"id"}),"。YAML 中的自动化只有在您设置了它时才有。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"run_id"}),"：可选，此次运行的 ID，由自动化的追踪使用。与 ",(0,r.jsx)(s.code,{children:"item_id"})," 一起设置。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"scene_reloaded",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scene_reloaded",children:"#"}),(0,r.jsx)(s.code,{children:"scene_reloaded"})]}),`
`,(0,r.jsxs)(s.p,{children:["集成：",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html",children:(0,r.jsx)(s.code,{children:"homeassistant"})})]}),`
`,(0,r.jsx)(s.p,{children:"当场景被重新加载并因此可能已更改时会触发此事件。"}),`
`,(0,r.jsx)(s.p,{children:"此事件不包含额外的数据。"}),`
`,(0,r.jsxs)(s.h3,{id:"script_started",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#script_started",children:"#"}),(0,r.jsx)(s.code,{children:"script_started"})]}),`
`,(0,r.jsxs)(s.p,{children:["集成：",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/script/index.html",children:(0,r.jsx)(s.code,{children:"script"})})]}),`
`,(0,r.jsx)(s.p,{children:"当脚本运行时会触发此事件。脚本可以由用户或自动化启动。由此产生的变化可以被追踪，因为所有相关的事件都将与此事件共享相同的上下文。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"name"}),"：被运行脚本的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"entity_id"}),"：被运行脚本的标识符。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"item_id"}),"：脚本的 ID，由其追踪使用。例如，",(0,r.jsx)(s.code,{children:"script.morning_routine"})," 对应 ",(0,r.jsx)(s.code,{children:"morning_routine"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"run_id"}),"：此次运行的 ID，由脚本的追踪使用。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fevents.md"]={toc:[{id:"事件与动作",text:"事件与动作",depth:2},{id:"状态改变事件",text:"状态改变事件",depth:2},{id:"事件实体",text:"事件实体",depth:3},{id:"每个事件中的字段",text:"每个事件中的字段",depth:2},{id:"核心事件",text:"核心事件",depth:2},{id:"area_registry_updated",text:"`area_registry_updated`",depth:3},{id:"call_service",text:"`call_service`",depth:3},{id:"category_registry_updated",text:"`category_registry_updated`",depth:3},{id:"component_loaded",text:"`component_loaded`",depth:3},{id:"core_config_updated",text:"`core_config_updated`",depth:3},{id:"data_entry_flow_progressed",text:"`data_entry_flow_progressed`",depth:3},{id:"device_registry_updated",text:"`device_registry_updated`",depth:3},{id:"entity_registry_updated",text:"`entity_registry_updated`",depth:3},{id:"floor_registry_updated",text:"`floor_registry_updated`",depth:3},{id:"homeassistant_start-homeassistant_started",text:"`homeassistant_start`, `homeassistant_started`",depth:3},{id:"homeassistant_stop-homeassistant_final_write-homeassistant_close",text:"`homeassistant_stop`, `homeassistant_final_write`, `homeassistant_close`",depth:3},{id:"label_registry_updated",text:"`label_registry_updated`",depth:3},{id:"logbook_entry",text:"`logbook_entry`",depth:3},{id:"repairs_issue_registry_updated",text:"`repairs_issue_registry_updated`",depth:3},{id:"service_registered",text:"`service_registered`",depth:3},{id:"service_removed",text:"`service_removed`",depth:3},{id:"state_changed",text:"`state_changed`",depth:3},{id:"state_reported",text:"`state_reported`",depth:3},{id:"themes_updated",text:"`themes_updated`",depth:3},{id:"user_added",text:"`user_added`",depth:3},{id:"user_updated",text:"`user_updated`",depth:3},{id:"user_removed",text:"`user_removed`",depth:3},{id:"自动化脚本和场景事件",text:"自动化、脚本和场景事件",depth:2},{id:"automation_reloaded",text:"`automation_reloaded`",depth:3},{id:"automation_triggered",text:"`automation_triggered`",depth:3},{id:"scene_reloaded",text:"`scene_reloaded`",depth:3},{id:"script_started",text:"`script_started`",depth:3}],title:"事件",headingTitle:"事件",frontmatter:{title:"事件",description:"事件是集成和 Home Assistant 的各个部分相互告知某事已发生的方式，也是您基于它们触发自动化的方式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/triggers/event/"},{title:"Manual event received trigger"},{docs:"/integrations/event/"},{title:"Event integration"}],search:!1},description:"事件是集成和 Home Assistant 的各个部分相互告知某事已发生的方式，也是您基于它们触发自动化的方式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},d.d(s,{},{default:t})}}]);