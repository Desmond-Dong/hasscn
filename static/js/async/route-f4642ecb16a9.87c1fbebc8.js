"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g8x"],{oO7(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"地理位置区域",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置区域",children:"#"}),"地理位置区域"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Zone"})," 条件用于检查人员、设备跟踪器或其他具有位置信息的 实体是否位于某个",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/zone/index.html",children:"地理位置区域"}),"中。你可以在一个条件中检查多个实体和多个地理位置区域。例如，该条件可以检查 Sam 是在工作还是在健身房。"]}),`
`,(0,i.jsxs)(e.p,{children:["这是一个较旧的条件。当你选择",(0,i.jsx)(e.strong,{children:"添加条件"}),"时，它已不再出现在列表中，但使用它的自动化仍会继续工作。对于新的自动化，请使用 ",(0,i.jsx)(e.strong,{children:"Zone"})," 组中的条件，例如",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"是否在地理位置区域中"}),"。本页面帮助你阅读和修改已经在使用 ",(0,i.jsx)(e.strong,{children:"Zone"})," 条件的自动化。"]}),`
`,(0,i.jsxs)(e.h2,{id:"为新自动化选择地理位置区域条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为新自动化选择地理位置区域条件",children:"#"}),"为新自动化选择地理位置区域条件"]}),`
`,(0,i.jsx)(e.p,{children:"对于新的自动化，请改用以下条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["人员或设备跟踪器是否在某个地理位置区域中：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"是否在地理位置区域中"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["配合",(0,i.jsx)(e.strong,{children:"至少持续"}),"，它还可以检查他们在那里待了多久。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["人员或设备跟踪器是否不在某个地理位置区域中：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.not_in_zone/index.html",children:"是否不在地理位置区域中"})]}),`
`,(0,i.jsxs)(e.li,{children:["某个人或设备跟踪器是否在多个地理位置区域之一中：使用一个 ",(0,i.jsx)(e.strong,{children:"Or"})," 块，为每个地理位置区域添加一个",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"是否在地理位置区域中"}),"条件"]}),`
`,(0,i.jsxs)(e.li,{children:["是否有人在某个地理位置区域中：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.occupancy_is_detected/index.html",children:"检测到地理位置区域有人占用"})]}),`
`,(0,i.jsxs)(e.li,{children:["非人员或设备跟踪器的实体是否在某个地理位置区域中：没有更新的条件可以检查这一点。请继续在 YAML 中使用 ",(0,i.jsx)(e.strong,{children:"Zone"})," 条件。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-ui-中编辑此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-ui-中编辑此条件",children:"#"}),"在 UI 中编辑此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["当你打开一个使用 ",(0,i.jsx)(e.strong,{children:"Zone"})," 条件的自动化时，编辑器会显示其选项："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Entity with location"})}),"（必需）：要检查的人员、设备跟踪器或其他具有位置信息的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Zone"})}),"（必需）：实体必须位于的地理位置区域。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"编辑器只显示一个实体和一个地理位置区域。要检查多个实体或地理位置区域，请在 YAML 中编辑该条件。"}),`
`,(0,i.jsxs)(e.p,{children:["要切换到更新的条件，请删除 ",(0,i.jsx)(e.strong,{children:"Zone"})," 条件，然后从 ",(0,i.jsx)(e.strong,{children:"Zone"})," 组中添加一个。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，该条件使用 ",(0,i.jsx)(e.code,{children:"condition: zone"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: zone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: person.sam"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  zone: zone.home"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"当 Sam 在家时，此条件通过。"}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Entity with location"})," 对应 ",(0,i.jsx)(e.code,{children:"entity_id"}),"，",(0,i.jsx)(e.strong,{children:"Zone"})," 对应 ",(0,i.jsx)(e.code,{children:"zone"}),"。在 YAML 中，两者也都接受列表。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"condition"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：条件类型。对于此条件，请使用 ",(0,i.jsx)(e.code,{children:"zone"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"entity_id"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，必需）：要检查的实体或实体列表。请使用人员、设备跟踪器或其他具有 ",(0,i.jsx)(e.code,{children:"latitude"})," 和 ",(0,i.jsx)(e.code,{children:"longitude"})," 属性的实体。使用列表时，每个实体都必须位于其中一个地理位置区域中。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"zone"})}),"（",(0,i.jsx)(e.code,{children:"[string, list]"}),"，必需）：要检查的地理位置区域或地理位置区域列表。使用列表时，只要实体位于其中任意一个地理位置区域中，条件即通过。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"以下示例在 Sam 在工作或在健身房时通过："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: zone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  entity_id: person.sam"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  zone:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - zone.work"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - zone.gym"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"了解更多",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"使用多个实体时，只有当每个实体都位于其中一个地理位置区域中时，条件才通过。它们不必位于同一个地理位置区域中。"}),`
`,(0,i.jsxs)(e.li,{children:["对于人员和设备跟踪器，该条件使用其 ",(0,i.jsx)(e.code,{children:"in_zones"})," 属性中记录的所在地理位置区域。对于其他实体，以及没有该属性的设备跟踪器，它使用其 ",(0,i.jsx)(e.code,{children:"latitude"})," 和 ",(0,i.jsx)(e.code,{children:"longitude"})," 属性以及 GPS 精度。"]}),`
`,(0,i.jsx)(e.li,{children:"如果实体不可用或未知，则不算作位于地理位置区域中，因此条件不会通过。"}),`
`,(0,i.jsx)(e.li,{children:"没有位置信息的人员不算作位于地理位置区域中。"}),`
`,(0,i.jsx)(e.li,{children:"如果地理位置区域或实体不存在，或者除人员以外的实体没有位置信息，则条件会因错误而失败。该错误会显示在追踪（trace）中。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.p,{children:["这些示例展示了使用 ",(0,i.jsx)(e.strong,{children:"Zone"})," 条件的自动化，以及在新自动化中应改用什么。"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化当门打开且-sam-在家时打开走廊灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当门打开且-sam-在家时打开走廊灯",children:"#"}),"自动化：当门打开且 Sam 在家时打开走廊灯"]}),`
`,(0,i.jsx)(e.p,{children:"当前门打开时，此自动化会打开走廊灯，但仅当 Sam 在家时才会执行。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：前门（",(0,i.jsx)(e.code,{children:"binary_sensor.front_door"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：打开"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：Zone
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"具有位置的实体"}),"：Sam（",(0,i.jsx)(e.code,{children:"person.sam"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"地理位置区域"}),"：家（",(0,i.jsx)(e.code,{children:"zone.home"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：走廊灯（",(0,i.jsx)(e.code,{children:"light.hallway"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在新的自动化中，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"是否在地理位置区域中"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"Sam 在家时走廊灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Hallway light when the door opens and Sam is home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: zone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.sam"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      zone: zone.home"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.hallway"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化当-sam-在工作或在健身房时提醒其购买食品杂货",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当-sam-在工作或在健身房时提醒其购买食品杂货",children:"#"}),"自动化：当 Sam 在工作或在健身房时提醒其购买食品杂货"]}),`
`,(0,i.jsx)(e.p,{children:"在 17:00，此自动化会向 Sam 发送购买食品杂货的提醒，但仅当 Sam 在工作或在健身房时才会执行。此条件检查两个地理位置区域，因此需要用 YAML 编写。"}),`
`,(0,i.jsxs)(e.p,{children:["在新的自动化中，请改用一个 ",(0,i.jsx)(e.strong,{children:"Or"})," 块，为每个地理位置区域添加一个",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"是否在地理位置区域中"}),"条件。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"食品杂货提醒的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Grocery reminder after work or the gym"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "17:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: zone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.sam"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      zone:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - zone.work"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - zone.gym"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Don\'t forget to buy groceries on your way home."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.in_zone/index.html",children:"位于地理位置区域中"}),"：测试一个或多个人或设备追踪器是否位于某个地理位置区域中。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.not_in_zone/index.html",children:"不在地理位置区域中"}),"：测试一个或多个人员或设备跟踪器是否不在某个地理位置区域中。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/zone.occupancy_is_detected/index.html",children:"检测到地理区域有人"}),"：测试一个或多个地理区域是否有人。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fzone.md"]={toc:[{id:"为新自动化选择地理位置区域条件",text:"为新自动化选择地理位置区域条件",depth:2},{id:"在-ui-中编辑此条件",text:"在 UI 中编辑此条件",depth:2},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化当门打开且-sam-在家时打开走廊灯",text:"自动化：当门打开且 Sam 在家时打开走廊灯",depth:3},{id:"自动化当-sam-在工作或在健身房时提醒其购买食品杂货",text:"自动化：当 Sam 在工作或在健身房时提醒其购买食品杂货",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"地理位置区域",headingTitle:"地理位置区域",frontmatter:{title:"地理位置区域",condition:"zone",domain:"zone",description:"较旧的条件，用于测试人员、设备跟踪器或其他具有位置信息的实体是否位于某个地理位置区域（zone）中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["zone.in_zone","zone.not_in_zone","zone.occupancy_is_detected"],search:!1},description:"较旧的条件，用于测试人员、设备跟踪器或其他具有位置信息的实体是否位于某个地理位置区域（zone）中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);