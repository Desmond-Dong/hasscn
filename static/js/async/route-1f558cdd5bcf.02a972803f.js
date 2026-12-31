"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rnt"],{Qn(s,n,e){e.N(n);var i=e.r("X1"),r=e.r("l"),l=e.r("A");function a(s){let n={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(n.h1,{id:"与",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与",children:"#"}),"与"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"与"}),"条件会将多个条件组合在一起，只有当所有条件都通过时才会通过。可在",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/or/index.html",children:(0,i.jsx)(n.strong,{children:"或"})}),"或",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/not/index.html",children:(0,i.jsx)(n.strong,{children:"非"})}),"条件中使用它。例如，如果天气非常炎热，或者同时温暖且潮湿，自动化就会继续执行。"]}),`
`,(0,i.jsxs)(n.h2,{id:"在用户界面中使用此条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此条件",children:"#"}),"在用户界面中使用此条件"]}),`
`,(0,i.jsx)(n.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此条件的设置。您只需选择要检查的内容，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsx)(n.p,{children:"要在自动化中使用此条件："}),`
`,(0,i.jsxs)(n.ol,{children:[`
`,(0,i.jsxs)(n.li,{children:["转到 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["打开一个现有自动化，或选择 ",(0,i.jsx)(n.strong,{children:"创建自动化"})," > ",(0,i.jsx)(n.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["在",(0,i.jsx)(n.strong,{children:"与如果"}),"部分中，选择",(0,i.jsx)(n.strong,{children:"添加条件"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:["选择",(0,i.jsx)(n.strong,{children:"积木"}),"，然后选择",(0,i.jsx)(n.strong,{children:"与"}),`。
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["要在",(0,i.jsx)(n.strong,{children:"或"}),"或",(0,i.jsx)(n.strong,{children:"非"}),"条件中添加",(0,i.jsx)(n.strong,{children:"与"}),"，请在该条件内选择",(0,i.jsx)(n.strong,{children:"添加条件"}),"，然后选择",(0,i.jsx)(n.strong,{children:"积木"})," > ",(0,i.jsx)(n.strong,{children:"与"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:["在",(0,i.jsx)(n.strong,{children:"与"}),"条件内，选择",(0,i.jsx)(n.strong,{children:"添加条件"}),`，并添加必须全部通过的条件。
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:["你可以添加任何条件，包括其他",(0,i.jsx)(n.strong,{children:"与"}),"、",(0,i.jsx)(n.strong,{children:"或"}),"和",(0,i.jsx)(n.strong,{children:"非"}),"条件。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:["选择",(0,i.jsx)(n.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"界面中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.strong,{children:"与"}),"条件没有自己的选项。它会检查你在其中添加的条件。"]}),`
`,(0,i.jsxs)(n.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(n.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(n.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(n.code,{children:"condition: and"}),"，并将条件放在 ",(0,i.jsx)(n.code,{children:"conditions"})," 下。一个基本示例如下所示："]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: and"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.living_room_temperature"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})})]})})}),`
`]}),`
`,(0,i.jsx)(n.p,{children:"如果 Alex 在家且客厅温度低于 20 °C，则此条件通过。"}),`
`,(0,i.jsxs)(n.p,{children:["还有一种更简短的形式，将条件放在 ",(0,i.jsx)(n.code,{children:"and"})," 下："]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  and:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      state: "home"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.living_room_temperature"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 20"})})]})})}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"condition"})}),"（",(0,i.jsx)(n.code,{children:"string"}),"，必需）：条件类型。对于此条件，请使用 ",(0,i.jsx)(n.code,{children:"and"}),"。在简短形式中，省略 ",(0,i.jsx)(n.code,{children:"condition"}),"，并使用 ",(0,i.jsx)(n.code,{children:"and"})," 代替 ",(0,i.jsx)(n.code,{children:"conditions"}),"。"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:(0,i.jsx)(n.code,{children:"conditions"})}),"（",(0,i.jsx)(n.code,{children:"list"}),"，必需）：必须全部通过的条件。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"须知",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsx)(n.li,{children:"条件会按顺序检查。一旦其中一个条件不通过，其余条件就不会再检查。"}),`
`,(0,i.jsxs)(n.li,{children:["自动化中",(0,i.jsx)(n.strong,{children:"与如果"}),"部分中的条件，以及",(0,i.jsx)(n.a,{href:"/home-assistant/building-blocks/if/index.html",children:(0,i.jsx)(n.strong,{children:"如果-那么"})}),"等积木中的条件，本身就必须全部通过。在这些地方不需要再添加",(0,i.jsx)(n.strong,{children:"与"}),"条件。"]}),`
`,(0,i.jsxs)(n.li,{children:["如果至少有一个条件通过就要通过，请使用",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/or/index.html",children:(0,i.jsx)(n.strong,{children:"或"})}),"。如果所有条件都不通过才通过，请使用",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/not/index.html",children:(0,i.jsx)(n.strong,{children:"非"})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"亲自尝试",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自尝试",children:"#"}),"亲自尝试"]}),`
`,(0,i.jsxs)(n.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(n.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，打开一个自动化，并添加这个条件。分别在满足条件和不满足条件的情况下触发自动化，观察它是继续执行还是停止。"]}),`
`,(0,i.jsxs)(n.h2,{id:"更多示例",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(n.p,{children:"此条件用于控制自动化运行的真实场景。复制任意示例，并根据您的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(n.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(n.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(n.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(n.kbd,{children:"Cmd"}),"+",(0,i.jsx)(n.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(n.h3,{id:"自动化炎热时或温暖且潮湿时打开风扇",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化炎热时或温暖且潮湿时打开风扇",children:"#"}),"自动化：炎热时，或温暖且潮湿时打开风扇"]}),`
`,(0,i.jsx)(n.p,{children:"当客厅温度或湿度发生变化时，如果温度高于 26 °C，此自动化会打开风扇。如果温度高于 24 °C 且湿度同时高于 70%，它也会打开风扇。"}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"触发器"}),`：状态变化
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：客厅温度（",(0,i.jsx)(n.code,{children:"sensor.living_room_temperature"}),"）、客厅湿度（",(0,i.jsx)(n.code,{children:"sensor.living_room_humidity"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：或
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：数值状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：客厅温度（",(0,i.jsx)(n.code,{children:"sensor.living_room_temperature"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"高于"}),"：26"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：与
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：数值状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：客厅温度（",(0,i.jsx)(n.code,{children:"sensor.living_room_temperature"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"高于"}),"：24"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：数值状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：客厅湿度（",(0,i.jsx)(n.code,{children:"sensor.living_room_humidity"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"高于"}),"：70"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：打开风扇
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：客厅风扇（",(0,i.jsx)(n.code,{children:"fan.living_room"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"用于打开风扇的 YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on fan when hot, or warm and humid"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - sensor.living_room_temperature"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - sensor.living_room_humidity"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: or"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: sensor.living_room_temperature"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          above: 26"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: and"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: sensor.living_room_temperature"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              above: 24"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: numeric_state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: sensor.living_room_humidity"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              above: 70"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: fan.turn_on"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: fan.living_room"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.h3,{id:"自动化夜间在并非所有门都已上锁时发送提醒",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间在并非所有门都已上锁时发送提醒",children:"#"}),"自动化：夜间在并非所有门都已上锁时发送提醒"]}),`
`,(0,i.jsxs)(n.p,{children:["在 22:00，如果前门或后门未上锁，此自动化会发送提醒。如果直接在",(0,i.jsx)(n.a,{href:"/home-assistant/conditions/not/index.html",children:(0,i.jsx)(n.strong,{children:"非"})}),"条件中放入两扇门，只有两扇门都未上锁时才会通过。在",(0,i.jsx)(n.strong,{children:"非"}),"条件内使用",(0,i.jsx)(n.strong,{children:"与"}),"条件后，只要有一扇门未上锁，它就会通过。"]}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"触发器"}),"：时间：22:00"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：非
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：与
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：前门（",(0,i.jsx)(n.code,{children:"lock.front_door"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：已锁定"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"条件"}),`：状态
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"实体"}),"：后门（",(0,i.jsx)(n.code,{children:"lock.back_door"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"状态"}),"：已锁定"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(n.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(n.li,{children:[(0,i.jsx)(n.strong,{children:"消息"}),"：并非所有门都已上锁。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"门提醒的 YAML 示例"}),`
`,(0,i.jsxs)(n.details,{children:[`
`,(0,i.jsx)(n.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(n.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(n.code,{children:[(0,i.jsxs)(n.span,{className:"line",children:[(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me when not all doors are locked"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "22:00:00"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: not"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        - condition: and"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"          conditions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: lock.front_door"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              state: "locked"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"            - condition: state"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"              entity_id: lock.back_door"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'              state: "locked"'})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(n.span,{className:"line",children:(0,i.jsx)(n.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Not all doors are locked."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(n.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(n.p,{children:["要找出条件未通过的原因，可以在自动化编辑器中实时检查该条件，并查看本次运行的跟踪信息。详情请参阅",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(n.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(n.p,{children:["如果这些方法都没有帮助，Home Assistant 社区可以快速为你提供帮助：加入 ",(0,i.jsx)(n.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(n.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖并附上你正在使用的条件以及你期望的结果，或者在",(0,i.jsx)(n.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(n.p,{children:`
当你用通俗的语言描述自己的需求时，像 ChatGPT 或 Claude 这样的 AI 助手也能解释条件，或为你推荐合适的条件。`})}),`
`,(0,i.jsxs)(n.h2,{id:"相关条件",children:[(0,i.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关条件",children:"#"}),"相关条件"]}),`
`,(0,i.jsx)(n.p,{children:"探索相关条件："}),`
`,(0,i.jsxs)(n.ul,{children:[`
`,(0,i.jsxs)(n.li,{children:[`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.a,{href:"/home-assistant/conditions/or/index.html",children:"Or（或）"}),"：测试其条件中是否至少有一个通过。"]}),`
`]}),`
`,(0,i.jsxs)(n.li,{children:[`
`,(0,i.jsxs)(n.p,{children:[(0,i.jsx)(n.a,{href:"/home-assistant/conditions/not/index.html",children:"Not"}),"：测试其所有条件是否均不通过。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...r.R(),...s.components};return n?(0,i.jsx)(n,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fand.md"]={toc:[{id:"在用户界面中使用此条件",text:"在用户界面中使用此条件",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"须知",text:"须知",depth:2},{id:"亲自尝试",text:"亲自尝试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化炎热时或温暖且潮湿时打开风扇",text:"自动化：炎热时，或温暖且潮湿时打开风扇",depth:3},{id:"自动化夜间在并非所有门都已上锁时发送提醒",text:"自动化：夜间在并非所有门都已上锁时发送提醒",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"与",headingTitle:"与",frontmatter:{title:"与",condition:"and",domain:"homeassistant",description:"测试其所有条件是否都通过。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["or","not"],search:!1},description:"测试其所有条件是否都通过。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},e.d(n,{},{default:c})}}]);