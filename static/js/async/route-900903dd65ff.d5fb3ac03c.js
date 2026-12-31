"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ph"],{OmI(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"收到手动事件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收到手动事件",children:"#"}),"收到手动事件"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"收到手动事件"}),"触发器（trigger）会在 Home Assistant 事件总线上发出某个命名事件时触发自动化（automation）。当某个集成（integration）、脚本（script）或 API 调用触发了内部事件，而您希望匹配事件类型、事件数据或触发该事件的用户时，可以使用它。"]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
此触发器监听的是 Home Assistant 内部事件总线。它与`,(0,i.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:(0,i.jsx)(e.strong,{children:"收到事件"})}),"触发器不同，后者是在物理事件实体（entity）——例如门铃或遥控器按钮——检测到某种事件类型时触发。如果您想对按钮按下或门铃响铃做出反应，请改用",(0,i.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:(0,i.jsx)(e.strong,{children:"收到事件"})}),"触发器。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化，或选择",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"当"}),"部分，选择",(0,i.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"选择要添加的触发器类型。"}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"收到手动事件"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"事件类型"}),"中，输入您要匹配的事件名称。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在",(0,i.jsx)(e.strong,{children:"事件数据"}),"中，添加必须匹配的事件数据。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在",(0,i.jsx)(e.strong,{children:"限制为以下用户触发的事件"}),"下，选择一个用户。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#界面中的选项",children:"#"}),"界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Event type"})}),"：要监听的事件名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Event data"})}),"：可选的事件数据，触发器触发前必须匹配。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Limit to events triggered by"})}),"：可选的用户筛选。如果设置，只有该用户触发的事件才会匹配。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#event-triggers",children:"模板中的触发器数据"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,i.jsx)(e.code,{children:"trigger: event"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: event"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  event_type: shopping_list_updated"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["当 ",(0,i.jsx)(e.code,{children:"shopping_list_updated"})," 事件被触发时，此配置会运行。"]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsx)(e.p,{children:"YAML 支持匹配事件数据、完整的事件上下文、多种事件类型以及受限模板。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"trigger"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,i.jsx)(e.code,{children:"event"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"event_type"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：要监听的事件类型。可以使用一个事件类型或事件类型列表。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"event_data"})}),"（",(0,i.jsx)(e.code,{children:"map"}),"，可选）：可选的事件数据，必须匹配。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"context"})}),"（",(0,i.jsx)(e.code,{children:"map"}),"，可选）：可选的事件上下文，必须匹配。在界面中，只能选择用户。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"了解更多",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解更多",children:"#"}),"了解更多"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此触发器监听 Home Assistant 事件总线上的事件。它不会监视实体状态（state）。"}),`
`,(0,i.jsx)(e.li,{children:"在 YAML 中，您可以使用一个事件类型或事件类型列表。"}),`
`,(0,i.jsx)(e.li,{children:"在界面中，您可以按用户限制触发器。在 YAML 中，您还可以匹配其他上下文字段。"}),`
`,(0,i.jsxs)(e.li,{children:["Home Assistant 不允许在此触发器中使用 ",(0,i.jsx)(e.code,{children:"state_reported"})," 事件。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"event_type"}),"、",(0,i.jsx)(e.code,{children:"event_data"})," 和 ",(0,i.jsx)(e.code,{children:"context"})," 中的",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/limited-templates/index.html",children:"受限模板"}),"仅在触发器设置时求值。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"自己动手试试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["对于此触发器，没有可更改的目标实体。要测试它，请从 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open 设置 > 工具 > 事件 in your Home Assistant instance."})})," 触发一个事件。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化购物清单变化时发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化购物清单变化时发送通知",children:"#"}),"自动化：购物清单变化时发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"如果您想知道购物清单何时发生变化，此自动化会监听相关事件并向您的手机发送消息。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：收到手动事件"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"：",(0,i.jsx)(e.code,{children:"shopping_list_updated"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"购物清单事件通知的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify me when the shopping list changes"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: shopping_list_updated"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The shopping list was updated."'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化自动化重新加载后刷新实体",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化自动化重新加载后刷新实体",children:"#"}),"自动化：自动化重新加载后刷新实体"]}),`
`,(0,i.jsx)(e.p,{children:"如果您在测试时重新加载自动化，此自动化可以在重新加载事件触发后立即刷新一个实体。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：收到手动事件"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"事件类型"}),"：",(0,i.jsx)(e.code,{children:"automation_reloaded"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：更新实体"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"响应自动化重载事件的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Refresh an entity after automations reload"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: automation_reloaded"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: homeassistant.update_entity"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: sensor.system_status"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,i.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,i.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关触发器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/event.received/index.html",children:"事件接收"}),"：当一个或多个事件实体接收到匹配的事件类型时触发。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/homeassistant/index.html",children:"Home Assistant"}),"：在 Home Assistant 启动或关闭时触发。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/triggers/state/index.html",children:"状态已更改"}),"：当状态或某个属性发生更改时触发。"]}),`
`]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fevent.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"界面中的选项",text:"界面中的选项",depth:3},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"了解更多",text:"了解更多",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化购物清单变化时发送通知",text:"自动化：购物清单变化时发送通知",depth:3},{id:"自动化自动化重新加载后刷新实体",text:"自动化：自动化重新加载后刷新实体",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"收到手动事件",headingTitle:"收到手动事件",frontmatter:{title:"收到手动事件",trigger:"event",domain:"homeassistant",description:"当 Home Assistant 事件总线上触发某个事件时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["event.received","homeassistant","state"],search:!1},description:"当 Home Assistant 事件总线上触发某个事件时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);