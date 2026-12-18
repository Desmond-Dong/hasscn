"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mz1"],{loH(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"蓝调时刻结束",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝调时刻结束",children:"#"}),"蓝调时刻结束"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"蓝调时刻结束"}),"触发器在蓝调时刻结束时触发。蓝调时刻是日出前和日落后那段深蓝色的暮光时段，此时太阳高度角位于地平线以下 6° 到 4° 之间，紧接在黄金时刻之后。您可以对早晨蓝调时刻的结束、傍晚蓝调时刻的结束，或两者都做出反应。Home Assistant 会根据您的",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/basic/index.html",children:"家庭位置"}),"计算每天的确切时间。"]}),`
`,(0,n.jsx)(e.p,{children:"您可以用它在傍晚天空变暗后切换到完整的夜间模式，或在早晨蓝调时刻让位于日出前的金色光芒时，逐渐关闭夜间照明。"}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开一个现有自动化，或选择 ",(0,n.jsx)(e.strong,{children:"Create automation"})," > ",(0,n.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"When"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"Add trigger"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,n.jsx)(e.strong,{children:"Blue hour ended"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Period"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Any"}),"、",(0,n.jsx)(e.strong,{children:"Morning"})," 或 ",(0,n.jsx)(e.strong,{children:"Evening"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`可选：设置偏移量，以便在蓝调时刻结束之前或之后触发：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Offset"})," 下，选择 ",(0,n.jsx)(e.strong,{children:"Before"})," 或 ",(0,n.jsx)(e.strong,{children:"After"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Duration"})," 下，输入距离蓝调时刻结束多长时间触发，例如 10 分钟。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Period"})}),"：触发器对哪个蓝调时刻做出反应："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Any"}),"：早晨和傍晚的蓝调时刻都包括。这是默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Morning"}),"：仅日出前的蓝调时刻，此时太阳正在升起。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Evening"}),"：仅日落后的蓝调时刻，此时太阳正在下落。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Offset"})}),"：是在蓝调时刻结束之前还是之后触发："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"No offset"}),"：恰好在蓝调时刻结束时触发。这是默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Before"}),"：在蓝调时刻结束前您输入的时长触发。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"After"}),"：在蓝调时刻结束后您输入的时长触发。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,n.jsx)(e.code,{children:"options"})," 下。如果触发器使用了 ",(0,n.jsx)(e.code,{children:"target"}),"，请将其与 ",(0,n.jsx)(e.code,{children:"id"}),"、",(0,n.jsx)(e.code,{children:"alias"}),"、",(0,n.jsx)(e.code,{children:"enabled"})," 和 ",(0,n.jsx)(e.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,n.jsx)(e.code,{children:"trigger"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，此触发器写作 ",(0,n.jsx)(e.code,{children:"sun.blue_hour_ended"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: sun.blue_hour_ended"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["这会在早晨或傍晚蓝调时刻结束时触发。若只对早晨或傍晚做出反应，请添加 ",(0,n.jsx)(e.code,{children:"period"})," 选项："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: sun.blue_hour_ended"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    period: evening"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["若要在蓝调时刻结束前或结束后固定的时间触发，请添加 ",(0,n.jsx)(e.code,{children:"offset"})," 选项。负偏移量在结束前触发，正偏移量在结束后触发："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: sun.blue_hour_ended"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    period: evening"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    offset:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      minutes: 10"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这会在傍晚蓝调时刻结束 10 分钟后触发。"}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"period"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"any"}),"）：触发器对哪个蓝调时刻做出反应。接受 ",(0,n.jsx)(e.code,{children:"any"}),"（早晨和傍晚的蓝调时刻都包括）、",(0,n.jsx)(e.code,{children:"morning"}),"（日出前的蓝调时刻，此时太阳正在升起）或 ",(0,n.jsx)(e.code,{children:"evening"}),"（日落后的蓝调时刻，此时太阳正在下落）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"offset"})}),"（",(0,n.jsx)(e.code,{children:"time"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"00:00:00"}),"）：距离蓝调时刻结束多长时间触发。接受以 ",(0,n.jsx)(e.code,{children:"hours"}),"、",(0,n.jsx)(e.code,{children:"minutes"}),"、",(0,n.jsx)(e.code,{children:"seconds"})," 和 ",(0,n.jsx)(e.code,{children:"days"})," 表示的时间段映射。也接受 ",(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时长字符串。负值（例如 ",(0,n.jsx)(e.code,{children:"minutes: -30"})," 或 ",(0,n.jsx)(e.code,{children:'"-00:30:00"'}),"）在蓝调时刻结束前触发。正值在结束后触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"了解更多",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此触发器不使用目标。它适用于您所配置家庭位置的太阳。"}),`
`,(0,n.jsx)(e.li,{children:"蓝调时刻是太阳高度角位于 -6° 到 -4° 之间的时段。在早晨，当太阳升过 -4°（黄金时刻开始）时结束；在傍晚，当太阳下落超过 -6° 时结束。"}),`
`,(0,n.jsxs)(e.li,{children:["若要对蓝调时刻开始的时刻做出反应，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.blue_hour_started/index.html",children:"Blue hour started"}),"。傍晚蓝调时刻结束后，天空会继续变暗，经历后续的暮光阶段才会完全变黑。要检测这些阶段，请使用 ",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_evening_twilight/index.html",children:"It is evening twilight"})," 或 ",(0,n.jsx)(e.a,{href:"/home-assistant/conditions/sun.is_night/index.html",children:"It is night"})," 作为条件。"]}),`
`,(0,n.jsx)(e.li,{children:"蓝调时刻的长度随季节和您的纬度而变化。在极地附近，它可能持续更长时间，或在某些日子不会出现。当它不出现时，触发器当天不会触发。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器没有可更改的目标实体。要测试它，请等待下一个蓝调时刻，或者在构建自动化的其余部分时，暂时切换到您可以控制的触发器。"}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化傍晚蓝调时刻结束时关闭窗帘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化傍晚蓝调时刻结束时关闭窗帘",children:"#"}),"自动化：傍晚蓝调时刻结束时关闭窗帘"]}),`
`,(0,n.jsx)(e.p,{children:"当傍晚蓝调时刻结束、天空变暗时，关闭客厅窗帘过夜。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：Blue hour ended
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Period"}),"：Evening"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：Close cover
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：客厅窗帘"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"蓝调时刻后关闭窗帘的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Close blinds after evening blue hour"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: sun.blue_hour_ended"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        period: evening"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: cover.close_cover"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: cover.living_room_blinds"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.blue_hour_started/index.html",children:"蓝光时刻开始"}),"：在早晨、傍晚或两者之一的蓝光时刻开始时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.golden_hour_ended/index.html",children:"黄金时刻结束"}),"：在早晨、傍晚或两者之一的黄金时刻结束时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/sun.dusk/index.html",children:"黄昏"}),"：在黄昏时触发，即民用、航海或天文暮色结束的时刻。"]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fsun.blue_hour_ended.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化傍晚蓝调时刻结束时关闭窗帘",text:"自动化：傍晚蓝调时刻结束时关闭窗帘",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"蓝调时刻结束",headingTitle:"蓝调时刻结束",frontmatter:{title:"蓝调时刻结束",trigger:"sun.blue_hour_ended",domain:"sun",description:"在蓝调时刻结束时触发，可以是早晨、傍晚，或两者中的任一时刻。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["sun.blue_hour_started","sun.golden_hour_ended","sun.dusk"],search:!1},description:"在蓝调时刻结束时触发，可以是早晨、傍晚，或两者中的任一时刻。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);