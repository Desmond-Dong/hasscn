"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0og"],{yve(e,s,t){t.N(s);var i=t.r("X1"),n=t.r("l");function r(e){let s={a:"a",b:"b",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"状态与状态对象",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态与状态对象",children:"#"}),"状态与状态对象"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 中的每个 实体都有一个状态。状态告诉你实体当前正在做什么，例如灯是开着还是关着，或者当前温度是多少。实体还可以拥有包含更多详细信息的属性（attributes），例如灯的亮度和颜色。Home Assistant 将状态和属性一起保存在一个_状态对象_（state object）中。"}),`
`,(0,i.jsxs)(s.p,{children:["你可以在仪表盘上看到状态，并可以用它们来启动自动化或检查条件。要查看所有实体的状态和属性，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/light/state_light.png",alt:"Screenshot of the States tab showing a light with the state on and its attributes, such as brightness and color"}),`
  `,(0,i.jsx)(s.b,{children:"States"})," 标签页中的一盏灯。它的状态为 ",(0,i.jsx)(s.code,{children:"on"}),`，其属性包括亮度和颜色。
`]}),`
`,(0,i.jsxs)(s.h2,{id:"状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态",children:"#"}),"状态"]}),`
`,(0,i.jsxs)(s.p,{children:["状态保存着关于实体的主要信息。例如，灯的状态是 ",(0,i.jsx)(s.code,{children:"on"})," 或 ",(0,i.jsx)(s.code,{children:"off"}),"，温度传感器的状态是 ",(0,i.jsx)(s.code,{children:"21.5"}),"，或者人的状态是 ",(0,i.jsx)(s.code,{children:"home"}),"。每个实体恰好有一个状态，并且状态一次只保存一个值。"]}),`
`,(0,i.jsx)(s.p,{children:"有两个状态值表示实体当前没有实际值："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"unavailable"}),"：实体当前无法提供其状态。例如，Home Assistant 无法连接到设备或服务，或者实体的集成尚未设置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"unknown"}),"：实体没有其状态的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"属性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,i.jsxs)(s.p,{children:["属性保存关于实体的额外信息。例如，灯的状态是 ",(0,i.jsx)(s.code,{children:"on"}),"，而其属性包括当前的亮度和颜色。实体只有一个状态，但可以有许多属性。"]}),`
`,(0,i.jsxs)(s.p,{children:["有些属性描述的是实体本身而不是其当前状态，例如它的名称或图标。每个集成都会添加自己的属性，例如灯的亮度和颜色。实体拥有哪些属性取决于集成，并且属性可以为空（",(0,i.jsx)(s.code,{children:"null"}),"）。"]}),`
`,(0,i.jsx)(s.p,{children:"根据实体的域，可能会存在以下这些常见属性："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"friendly_name"}),": Full name of the entity. By default, if the entity belongs to a device, the name starts with the device name. Example: ",(0,i.jsx)(s.code,{children:"Thermostat Temperature"}),". To get the entity name, device name, or area name separately in a template, use ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/entity_name/index.html",children:(0,i.jsx)(s.code,{children:"entity_name"})}),", ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:(0,i.jsx)(s.code,{children:"device_name"})}),", or ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_name/index.html",children:(0,i.jsx)(s.code,{children:"area_name"})}),". For an entity without a ",(0,i.jsx)(s.a,{href:"/home-assistant/faq/unique_id/index.html",children:"unique ID"}),", ",(0,i.jsx)(s.code,{children:"entity_name"})," returns the ",(0,i.jsx)(s.code,{children:"friendly_name"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"icon"}),": Icon to use for the entity in the frontend. Example: ",(0,i.jsx)(s.code,{children:"mdi:home"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"entity_picture"}),": URL to a picture that is shown instead of the domain icon. Example: ",(0,i.jsx)(s.code,{children:"http://example.com/picture.jpg"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"assumed_state"}),": ",(0,i.jsx)(s.code,{children:"true"})," if the current state is an assumption. Only present when this is the case. For more information, refer to ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2016-02-12-classifying-the-internet-of-things/#classifiers",rel:"noopener noreferrer",target:"_blank",children:"classifying the Internet of Things"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"unit_of_measurement"}),": The unit the state is expressed in. Used for grouping graphs or understanding the entity. Example: ",(0,i.jsx)(s.code,{children:"°C"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"attribution"}),": The provider of the data. Example: ",(0,i.jsx)(s.code,{children:"Data provided by openSenseMap"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"device_class"}),": The type of device that an entity represents. Used to show device-specific information in the UI."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"supported_features"}),": A number that stands for the features the entity supports. For covers, for example, these features include opening, closing, stopping, and setting a position. For media players, they include play, pause, stop, and volume control."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"restored"}),": ",(0,i.jsx)(s.code,{children:"true"})," if the integration of the entity has not set it up, for example, because the integration failed to load or was unloaded. The state is then ",(0,i.jsx)(s.code,{children:"unavailable"}),", and the other attributes are taken from the entity registry. Only present when this is the case."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在模板中，你可以通过名称读取属性，例如 ",(0,i.jsx)(s.code,{children:"states.light.kitchen.attributes.assumed_state"}),"。当属性名包含空格时，请使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:(0,i.jsx)(s.code,{children:"state_attr"})})," 函数：",(0,i.jsx)(s.code,{children:"state_attr('sensor.livingroom', 'Battery numeric')"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"在自动化中使用状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用状态",children:"#"}),"在自动化中使用状态"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要在实体的状态或属性发生变化时启动自动化，请使用",(0,i.jsx)(s.a,{href:"/home-assistant/triggers/state/index.html",children:(0,i.jsx)(s.strong,{children:"状态变化"})}),"触发器。"]}),`
`,(0,i.jsxs)(s.li,{children:["要在自动化继续之前检查当前状态，请使用",(0,i.jsx)(s.a,{href:"/home-assistant/conditions/state/index.html",children:"状态条件"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在幕后，状态或其属性的每次变化都会触发一个 ",(0,i.jsxs)(s.a,{href:"/home-assistant/docs/configuration/events/index.html#state_changed",children:[(0,i.jsx)(s.code,{children:"state_changed"})," 事件"]}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"状态对象",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态对象",children:"#"}),"状态对象"]}),`
`,(0,i.jsx)(s.p,{children:"状态对象是实体在特定时刻的快照。它包含状态、属性、实体 ID、三个时间戳以及上下文（context）。关于实体的其他信息，例如其设备和区域，不属于状态对象。模板、自动化和前端都会读取状态对象。"}),`
`,(0,i.jsxs)(s.p,{children:["在此列表中，",(0,i.jsx)(s.code,{children:"state"})," 代表一个实体的状态对象。在模板中，你可以通过 ",(0,i.jsx)(s.code,{children:"states."})," 加上实体 ID 来获取状态对象。例如，",(0,i.jsx)(s.code,{children:"states.light.kitchen.state"})," 是灯的状态，而 ",(0,i.jsx)(s.code,{children:"states.light.kitchen.attributes"})," 是它的属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.state"}),": The current state of the entity, as text. Example: ",(0,i.jsx)(s.code,{children:"off"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.entity_id"}),": Entity ID. Format: ",(0,i.jsx)(s.code,{children:"<domain>.<object_id>"}),". Example: ",(0,i.jsx)(s.code,{children:"light.kitchen"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.domain"}),": Domain of the entity. Example: ",(0,i.jsx)(s.code,{children:"light"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.object_id"}),": Object ID of the entity. Example: ",(0,i.jsx)(s.code,{children:"kitchen"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.name"}),": Full name of the entity. By default, it includes the device name if the entity belongs to a device. This is the ",(0,i.jsx)(s.code,{children:"friendly_name"})," attribute. Example: ",(0,i.jsx)(s.code,{children:"Thermostat Temperature"}),". If the entity has no ",(0,i.jsx)(s.code,{children:"friendly_name"}),", it is the object ID with underscores replaced by spaces. For example, ",(0,i.jsx)(s.code,{children:"light.kitchen_ceiling"})," becomes ",(0,i.jsx)(s.code,{children:"kitchen ceiling"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.last_changed"}),": When the state last changed, in UTC. Not updated when only the attributes change. Example: ",(0,i.jsx)(s.code,{children:"2013-09-17 07:32:51.715874+00:00"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.last_updated"}),": When the state or the attributes last changed, in UTC. Not updated when neither the state nor the attributes changed. Example: ",(0,i.jsx)(s.code,{children:"2013-09-17 07:32:51.715874+00:00"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.last_reported"}),": When the entity last reported its state, in UTC. Updated even when neither the state nor the attributes changed. Example: ",(0,i.jsx)(s.code,{children:"2013-09-17 07:32:51.715874+00:00"}),"."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.attributes"}),": A dictionary with the ",(0,i.jsx)(s.a,{href:"#attributes",children:"attributes"})," of the entity."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"state.context"}),": The ",(0,i.jsx)(s.a,{href:"#context",children:"context"})," of the state. In templates, you read its fields directly, for example, ",(0,i.jsx)(s.code,{children:"states.light.kitchen.context.id"}),"."]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["有些实体会强制更新，例如开启了强制更新的 MQTT 传感器，或某些 KNX 传感器。对于这些实体，每次报告都算作一次变化。即使状态和属性与之前相同，",(0,i.jsx)(s.code,{children:"last_changed"})," 和 ",(0,i.jsx)(s.code,{children:"last_updated"})," 也会更新，并且会触发一个 ",(0,i.jsxs)(s.a,{href:"/home-assistant/docs/configuration/events/index.html#state_changed",children:[(0,i.jsx)(s.code,{children:"state_changed"})," 事件"]}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"last_reported"})," 仅在集成重新写入状态时才会更新。有些集成（例如 MQTT）只有在发生变化时才写入状态，除非开启了强制更新。对于它们的实体，当设备再次发送相同的值时，",(0,i.jsx)(s.code,{children:"last_reported"})," 不会变化。更多信息请参阅 MQTT 集成页面上的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/mqtt/index.html#the-last-reported-state-attribute",children:"最后报告的状态属性"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"上下文",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#上下文",children:"#"}),"上下文"]}),`
`,(0,i.jsx)(s.p,{children:"上下文将彼此关联的状态和 事件链接在一起。当你或一个 自动化使某件事发生时，Home Assistant 会创建一个新的上下文。由它产生的事件和状态变化都带有这个上下文。这样，你就可以分辨是什么导致了变化，例如是一个人还是一个自动化打开了灯。"}),`
`,(0,i.jsxs)(s.p,{children:["当自动化被触发时，它会获得一个属于自己的新上下文。此上下文的 ",(0,i.jsx)(s.code,{children:"parent_id"})," 指向触发器的上下文。要追踪通过自动化产生的一系列变化，请追踪 ",(0,i.jsx)(s.code,{children:"parent_id"}),"，而不是只比较 ",(0,i.jsx)(s.code,{children:"id"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"id"}),"：上下文的唯一标识符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"user_id"}),"：发起此次更改的用户的标识符。如果没有用户发起（例如由自动化发起），则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"parent_id"}),"：导致此上下文的上下文的标识符（如果存在）。例如，当自动化被触发时，触发器的上下文会成为它的父上下文。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下模板从开关的状态对象中读取字段。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"开关状态上次变化的时间："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states.switch.my_switch.last_changed }}"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["结果：一个日期时间，例如 ",(0,i.jsx)(s.code,{children:"2025-11-11 12:56:10.244125+00:00"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"开关上下文的 ID："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states.switch.my_switch.context.id }}"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["结果：一个文本字符串，例如 ",(0,i.jsx)(s.code,{children:"01K9SF2R36KRV5N4PTC38S6KJ2"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"最后更改开关的用户的 ID："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ states.switch.my_switch.context.user_id }}"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["结果：一个文本字符串，例如 ",(0,i.jsx)(s.code,{children:"e5407786bcf34c84b04e6c02e11391db"}),"。如果没有用户更改过开关，则为 ",(0,i.jsx)(s.code,{children:"None"}),"。"]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(r,{...e})}):r(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fstate_object.md"]={toc:[{id:"状态",text:"状态",depth:2},{id:"属性",text:"属性",depth:2},{id:"在自动化中使用状态",text:"在自动化中使用状态",depth:2},{id:"状态对象",text:"状态对象",depth:2},{id:"上下文",text:"上下文",depth:2},{id:"示例",text:"示例",depth:2}],title:"状态与状态对象",headingTitle:"状态与状态对象",frontmatter:{title:"状态与状态对象",description:"Home Assistant 中的每个实体都有一个状态，例如 on、off 或温度读数。本页介绍状态对象包含的内容以及如何使用它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/entities_domains/"},{title:"实体与域"},{docs:"/docs/configuration/events/"},{title:"事件"},{docs:"/triggers/state/"},{title:"状态变化触发器"}],search:!1},description:"Home Assistant 中的每个实体都有一个状态，例如 on、off 或温度读数。本页介绍状态对象包含的内容以及如何使用它。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:d})}}]);