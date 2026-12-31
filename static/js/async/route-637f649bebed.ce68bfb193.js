"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["igw"],{zUm(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"下拉选择已更改",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下拉选择已更改",children:"#"}),"下拉选择已更改"]}),`
`,(0,n.jsxs)(s.p,{children:["当下拉菜单（dropdown）实体 的所选选项发生更改时，",(0,n.jsx)(s.strong,{children:"下拉选择已更改"}),"触发器就会触发。当有人切换模式、场景、预设或任何其他您设置为下拉菜单的选项时，可以使用它来做出响应。此触发器既适用于集成提供的 ",(0,n.jsx)(s.strong,{children:"Select"})," 实体，也适用于您自己创建的 ",(0,n.jsx)(s.strong,{children:"下拉辅助元素"}),'（"input_select"）。']}),`
`,(0,n.jsxs)(s.p,{children:["此触发器在所选选项从一个有效选项更改为另一个有效选项时触发。若要仅在下拉菜单被设置为特定选项时运行，请将其与 ",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/select.is_option_selected/index.html",children:"下拉选项被选中"})," 条件结合使用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsxs)(s.p,{children:["要在自动化中使用 ",(0,n.jsx)(s.strong,{children:"下拉选择已更改"}),"："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有自动化，或选择 ",(0,n.jsx)(s.strong,{children:"Create automation"})," > ",(0,n.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add trigger"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要监控的对象。在 ",(0,n.jsx)(s.strong,{children:"By target"})," 下（参见 ",(0,n.jsx)(s.a,{href:"#targets",children:"Targets"}),"），选择您要关注的下拉菜单实体。您也可以选择区域、设备或标签。"]}),`
`,(0,n.jsxs)(s.li,{children:["从该目标显示的触发器中，选择 ",(0,n.jsx)(s.strong,{children:"Dropdown selection changed"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，将此触发器特有的设置放在 ",(0,n.jsx)(s.code,{children:"options"})," 下。如果触发器使用了 ",(0,n.jsx)(s.code,{children:"target"}),"，请将其与 ",(0,n.jsx)(s.code,{children:"id"}),"、",(0,n.jsx)(s.code,{children:"alias"}),"、",(0,n.jsx)(s.code,{children:"enabled"})," 和 ",(0,n.jsx)(s.code,{children:"variables"})," 等常规设置一起保留在顶层，紧邻 ",(0,n.jsx)(s.code,{children:"trigger"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 YAML 中，此触发器写作 ",(0,n.jsx)(s.code,{children:"select.selection_changed"}),"。一个基本示例如下："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: select.selection_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: select.washing_machine_program"})})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"每当洗衣机程序下拉菜单的所选选项发生更改时，此触发器都会触发。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{id:"targets"}),`
`,(0,n.jsx)(s.a,{id:"targets-of-the-trigger"})]}),`
`,(0,n.jsxs)(s.h2,{id:"触发器的目标",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器的目标",children:"#"}),"触发器的目标"]}),`
`,(0,n.jsx)(s.p,{children:"此触发器需要一个目标。目标是 Home Assistant 将要监视的对象。您可以选择单个 实体、一个设备、一个区域、一个楼层或一个标签作为目标，Home Assistant 将监视该目标背后所有匹配的 dropdown entity or dropdown helper。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：一个特定的 dropdown entity or dropdown helper，例如 ",(0,n.jsx)(s.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备"}),"：属于某个设备的所有 dropdown entity or dropdown helper。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"区域"}),"：某个房间或区域中的所有 dropdown entity or dropdown helper。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"楼层"}),"：某个楼层上的所有 dropdown entity or dropdown helper。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标签"}),"：共享某个标签的所有 dropdown entity or dropdown helper。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"您还可以在一个触发器中选择不同的目标类型。例如，您可以在同一个触发器中添加一个特定实体和一个区域作为目标，以便同时监视两者。"}),`
`,(0,n.jsxs)(s.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["要排除其中一些实体，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，您可以排除某个区域中的一个 dropdown entity or dropdown helper。"]}),`
`,(0,n.jsxs)(s.h3,{id:"触发器变量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发器变量",children:"#"}),"触发器变量"]}),`
`,(0,n.jsxs)(s.p,{children:["当触发器响应时，",(0,n.jsx)(s.code,{children:"trigger"})," 变量会标识使其响应的实体。当目标包含多个实体（例如设备、区域、楼层或标签）时，这非常有用。"]}),`
`,(0,n.jsx)(s.p,{children:"以下触发器专用变量可用："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.entity_id"}),"：使触发器响应的实体的实体 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.from_state"}),"：该实体的上一个状态对象。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.to_state"}),"：该实体的新状态对象。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"trigger.for"}),"：表示触发条件被满足时长的 Timedelta 对象（如适用）。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["例如，在动作中使用 ",(0,n.jsx)(s.code,{children:"{{ trigger.to_state.name }}"}),"，以便在通知中包含使触发器响应的实体的名称。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"trigger"})," 变量描述的是使触发器响应的那个实体。它并不包含目标中的所有实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"良好实践",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#良好实践",children:"#"}),"良好实践"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["至少拥有一个要监控的下拉菜单实体，可以是集成提供的 select 实体，也可以是下拉辅助元素（",(0,n.jsx)(s.code,{children:"input_select"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:["此触发器不会根据所选的选项进行过滤。若要仅在特定选项上运行，请添加 ",(0,n.jsx)(s.a,{href:"/home-assistant/conditions/select.is_option_selected/index.html",children:"下拉选项被选中"})," 条件，或使用带有 ",(0,n.jsx)(s.code,{children:"to"})," 选项的 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#state-trigger",children:"状态更改触发器"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["此触发器仅在两个有效选项之间切换时触发。当下拉菜单变为 ",(0,n.jsx)(s.code,{children:"unknown"})," 或 ",(0,n.jsx)(s.code,{children:"unavailable"})," 时，或从 ",(0,n.jsx)(s.code,{children:"unknown"})," 或 ",(0,n.jsx)(s.code,{children:"unavailable"})," 变为有效选项时，它不会触发。若要对这些情况做出响应，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/trigger/index.html#state-trigger",children:"状态更改触发器"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化播报回音壁的音效模式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化播报回音壁的音效模式",children:"#"}),"自动化：播报回音壁的音效模式"]}),`
`,(0,n.jsxs)(s.p,{children:["一些媒体播放器将其音效模式公开为 select 实体，例如 ",(0,n.jsx)(s.code,{children:"select.living_room_soundbar_sound_mode"}),"，其选项包括 ",(0,n.jsx)(s.strong,{children:"Music"}),"、",(0,n.jsx)(s.strong,{children:"Movie"})," 和 ",(0,n.jsx)(s.strong,{children:"Night"}),"。当音效模式发生更改时，在客厅扬声器上播报新模式，让每个人都知道回音壁的设置。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Trigger"}),`: Dropdown selection changed
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Target"}),": Living room soundbar sound mode"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Action"}),`: Speak
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Target"}),": Living room speaker"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"播报声音模式的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Announce soundbar sound mode"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: select.selection_changed"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: select.living_room_soundbar_sound_mode"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: tts.speak"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: tts.home_assistant_cloud"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        media_player_entity_id: media_player.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Soundbar sound mode set to"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('select.living_room_soundbar_sound_mode') }}."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然没有解决",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(s.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(s.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fselect.selection_changed.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"触发器的目标",text:"触发器的目标",depth:2},{id:"触发器变量",text:"触发器变量",depth:3},{id:"良好实践",text:"良好实践",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化播报回音壁的音效模式",text:"自动化：播报回音壁的音效模式",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2}],title:"下拉选择已更改",headingTitle:"下拉选择已更改",frontmatter:{title:"下拉选择已更改",trigger:"select.selection_changed",domain:"select",description:"当一个或多个下拉菜单的所选选项发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"当一个或多个下拉菜单的所选选项发生更改时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);