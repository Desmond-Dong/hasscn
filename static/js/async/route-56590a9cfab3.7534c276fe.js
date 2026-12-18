"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[59],{f3(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"太阳",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳",children:"#"}),"太阳"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"太阳"}),"条件检查当前时间是在日出或日落之前还是之后。您可以通过偏移量将这些时间提前或延后。例如，该条件可以在日落前一小时开始通过。"]}),`
`,(0,i.jsxs)(e.p,{children:["这是一个较早的条件。当您选择",(0,i.jsx)(e.strong,{children:"添加条件"}),"时，它已不在列表中，但使用它的自动化仍会继续工作。对于新的自动化，请使用",(0,i.jsx)(e.strong,{children:"太阳"}),"组中的条件，例如",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_up/index.html",children:"太阳已升起"}),"或",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.elevation/index.html",children:"太阳高度角"}),"。本页面帮助您阅读和修改已经使用",(0,i.jsx)(e.strong,{children:"太阳"}),"条件的自动化。"]}),`
`,(0,i.jsxs)(e.h2,{id:"为新自动化选择太阳条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为新自动化选择太阳条件",children:"#"}),"为新自动化选择太阳条件"]}),`
`,(0,i.jsx)(e.p,{children:"对于新的自动化，请改用以下条件："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["白天，从日出到日落：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_up/index.html",children:"太阳已升起"})]}),`
`,(0,i.jsxs)(e.li,{children:["夜间，从日落到日出：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_set/index.html",children:"太阳已落下"})]}),`
`,(0,i.jsxs)(e.li,{children:["日出或日落前后，代替偏移量：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.elevation/index.html",children:"太阳高度角"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"角度比固定的时间偏移量更能随季节跟随室外的光线变化。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["从日落到午夜：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_set/index.html",children:"太阳已落下"}),"，配合一个将",(0,i.jsx)(e.strong,{children:"晚于"}),"设置为 12:00 的",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/time/index.html",children:"时间"}),`条件
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["从午夜到日出：",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_set/index.html",children:"太阳已落下"}),"，配合一个将",(0,i.jsx)(e.strong,{children:"早于"}),"设置为 12:00 的",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/time/index.html",children:"时间"}),`条件
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这适用于太阳在 12:00 之前升起并在 12:00 之后落下的任何地方。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-ui-中编辑此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-ui-中编辑此条件",children:"#"}),"在 UI 中编辑此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["当您打开一个使用",(0,i.jsx)(e.strong,{children:"太阳"}),"条件的自动化时，编辑器会显示其选项："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Condition type"})}),"（必需）：条件是检查事件之前的时间、事件之后的时间，还是两个事件之间的时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"After"})}),"（可选）：用于",(0,i.jsx)(e.strong,{children:"晚于"}),"和",(0,i.jsx)(e.strong,{children:"介于之间"}),"。条件从此事件开始通过。选择",(0,i.jsx)(e.strong,{children:"日出"}),"或",(0,i.jsx)(e.strong,{children:"日落"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"After offset"})}),"（可选）：调整",(0,i.jsx)(e.strong,{children:"晚于"}),"的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Before"})}),"（可选）：用于",(0,i.jsx)(e.strong,{children:"早于"}),"和",(0,i.jsx)(e.strong,{children:"介于之间"}),"。条件在此事件之前通过。选择",(0,i.jsx)(e.strong,{children:"日出"}),"或",(0,i.jsx)(e.strong,{children:"日落"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Before offset"})}),"（可选）：调整",(0,i.jsx)(e.strong,{children:"早于"}),"的时间。默认情况下没有偏移量。正的时长会使时间延后，负的时长会使时间提前。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要切换到较新的条件，请删除",(0,i.jsx)(e.strong,{children:"太阳"}),"条件，然后从",(0,i.jsx)(e.strong,{children:"太阳"}),"组中添加一个。"]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此条件",children:"#"}),"在 YAML 中使用此条件"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接使用 YAML，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。关于如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"Automations in YAML"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，该条件使用 ",(0,i.jsx)(e.code,{children:"condition: sun"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  condition: sun"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  after: sunset"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  after_offset: "-01:00:00"'})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这会在日落前一小时到午夜之间通过。"}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.p,{children:["YAML 中的选项与 UI 中相同。您无需设置",(0,i.jsx)(e.strong,{children:"条件类型"}),"，而是设置 ",(0,i.jsx)(e.code,{children:"before"}),"、",(0,i.jsx)(e.code,{children:"after"})," 或两者。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"condition"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：条件类型。对于此条件，请使用 ",(0,i.jsx)(e.code,{children:"sun"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"after"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：条件开始通过的事件。使用 ",(0,i.jsx)(e.code,{children:"sunrise"})," 或 ",(0,i.jsx)(e.code,{children:"sunset"}),"。您必须设置 ",(0,i.jsx)(e.code,{children:"after"}),"、",(0,i.jsx)(e.code,{children:"before"})," 或两者。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"after_offset"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,i.jsx)(e.code,{children:"00:00:00"}),"）：调整 ",(0,i.jsx)(e.code,{children:"after"})," 的时间。使用 ",(0,i.jsx)(e.code,{children:"HH:MM:SS"}),"、秒数，或包含 ",(0,i.jsx)(e.code,{children:"days"}),"、",(0,i.jsx)(e.code,{children:"hours"}),"、",(0,i.jsx)(e.code,{children:"minutes"})," 和 ",(0,i.jsx)(e.code,{children:"seconds"})," 的时长。负值会使时间提前，例如 ",(0,i.jsx)(e.code,{children:'"-01:00:00"'}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"before"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：条件通过到的事件。使用 ",(0,i.jsx)(e.code,{children:"sunrise"})," 或 ",(0,i.jsx)(e.code,{children:"sunset"}),"。您必须设置 ",(0,i.jsx)(e.code,{children:"after"}),"、",(0,i.jsx)(e.code,{children:"before"})," 或两者。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"before_offset"})}),"（",(0,i.jsx)(e.code,{children:"[string, integer, map]"}),"，可选，默认 ",(0,i.jsx)(e.code,{children:"00:00:00"}),"）：调整 ",(0,i.jsx)(e.code,{children:"before"})," 的时间。使用与 ",(0,i.jsx)(e.code,{children:"after_offset"})," 相同的格式。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"了解更多",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`该条件使用当天的日出和日落时间。一天从午夜开始，到午夜结束。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果只设置了",(0,i.jsx)(e.strong,{children:"早于"}),"，条件从午夜到该时间之间通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果只设置了",(0,i.jsx)(e.strong,{children:"晚于"}),"，条件从该时间到午夜之间通过。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["将",(0,i.jsx)(e.strong,{children:"晚于"}),"设置为日出、",(0,i.jsx)(e.strong,{children:"早于"}),"设置为日落时，条件在白天通过。"]}),`
`,(0,i.jsxs)(e.li,{children:["将",(0,i.jsx)(e.strong,{children:"晚于"}),"设置为日落、",(0,i.jsx)(e.strong,{children:"早于"}),"设置为日出时，条件在夜间通过。在这种组合下，条件从日落到午夜，以及从午夜到日出之间通过。"]}),`
`,(0,i.jsxs)(e.li,{children:[`下图显示了每种组合何时通过。在此示例中，日出时间为 06:00，日落时间为 18:00。绿色区域显示条件通过的时间。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/docs/scripts/sun-conditions.svg",alt:"图表显示太阳条件何时通过，日出时间为 06:00，日落时间为 18:00"})]}),`
`,(0,i.jsxs)(e.li,{children:["在极地附近，有些日子没有日出或日落。在这些日子里，使用缺失事件的条件不会通过。",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_up/index.html",children:"太阳已升起"}),"和",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.elevation/index.html",children:"太阳高度角"}),"在这些日子里也能正常工作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.p,{children:["这些示例展示了使用",(0,i.jsx)(e.strong,{children:"太阳"}),"条件的自动化，以及在新自动化中应改用什么。"]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化夜间有移动时打开门廊灯",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间有移动时打开门廊灯",children:"#"}),"自动化：夜间有移动时打开门廊灯"]}),`
`,(0,i.jsx)(e.p,{children:"当门廊移动传感器检测到移动时，此自动化会打开门廊灯，但仅在日落和日出之间。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：门廊移动（",(0,i.jsx)(e.code,{children:"binary_sensor.porch_motion"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"到"}),"：已检测到"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：太阳
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件类型"}),"：介于之间"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"晚于"}),"：日落"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"早于"}),"：日出"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开灯
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：门廊灯（",(0,i.jsx)(e.code,{children:"light.porch"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在新的自动化中，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_set/index.html",children:"太阳已落下"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"夜间门廊灯的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Porch light on motion at night"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.porch_motion"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: sun"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      after: sunset"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      before: sunrise"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.porch"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化0700-打开百叶窗但仅在日出之后",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化0700-打开百叶窗但仅在日出之后",children:"#"}),"自动化：07:00 打开百叶窗，但仅在日出之后"]}),`
`,(0,i.jsx)(e.p,{children:"在 07:00，此自动化会打开卧室百叶窗，但仅在太阳升起至少 30 分钟后。在冬季，当太阳升起较晚时，自动化不会打开百叶窗。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"在时间"}),"：07:00:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),`：太阳
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件类型"}),"：晚于"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"晚于"}),"：日出"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"晚于偏移量"}),"：00:30:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：打开窗帘罩
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：卧室百叶窗（",(0,i.jsx)(e.code,{children:"cover.bedroom_blinds"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在新的自动化中，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.elevation/index.html",children:"太阳高度角"}),"。选择一个与您想要的光线相匹配的角度，例如高于 5°。太阳到达该角度的时间会随季节变化。如果您需要精确的日出后 30 分钟，请在 YAML 中保留",(0,i.jsx)(e.strong,{children:"太阳"}),"条件。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"日出后打开窗帘的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Open the blinds after sunrise"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: sun"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      after: sunrise"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      after_offset: "00:30:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.open_cover"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.bedroom_blinds"})})]})})}),`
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
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_up/index.html",children:"太阳已升起"}),"：测试太阳是否已升起。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_set/index.html",children:"太阳已落山"}),"：测试太阳是否已落山。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/conditions/sun.elevation/index.html",children:"太阳高度角"}),"：将太阳的高度角与您设置的阈值进行比较。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(d,{...s})}):d(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fconditions%2Fsun.md"]={toc:[{id:"为新自动化选择太阳条件",text:"为新自动化选择太阳条件",depth:2},{id:"在-ui-中编辑此条件",text:"在 UI 中编辑此条件",depth:2},{id:"在-yaml-中使用此条件",text:"在 YAML 中使用此条件",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"示例",text:"示例",depth:2},{id:"自动化夜间有移动时打开门廊灯",text:"自动化：夜间有移动时打开门廊灯",depth:3},{id:"自动化0700-打开百叶窗但仅在日出之后",text:"自动化：07:00 打开百叶窗，但仅在日出之后",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关条件",text:"相关条件",depth:2}],title:"太阳",headingTitle:"太阳",frontmatter:{title:"太阳",condition:"sun",domain:"sun",description:"较早的条件，用于测试当前时间是在日出或日落之前还是之后。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_conditions:["sun.is_up","sun.is_set","sun.elevation"],search:!1},description:"较早的条件，用于测试当前时间是在日出或日落之前还是之后。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);