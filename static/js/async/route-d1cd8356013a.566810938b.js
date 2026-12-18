"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t2q"],{TE(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"自动化模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化模式",children:"#"}),"自动化模式"]}),`
`,(0,n.jsx)(e.p,{children:"有时，自动化在上一次运行尚未结束时会再次启动，例如，它正在延迟中等待。自动化的模式会告诉 Home Assistant 在这种情况下该怎么做：忽略新的启动、重新开始、排队等待，或并行运行另一个副本。"}),`
`,(0,n.jsxs)(e.p,{children:["大多数情况下，默认的 ",(0,n.jsx)(e.strong,{children:"Single"}),"（单一）模式就是您想要的。其他模式是为特殊情况准备的，例如，一个通知自动化需要为每个事件运行一个新副本，或者一个长时间运行的序列需要在发生变化时从头重新开始。"]}),`
`,(0,n.jsxs)(e.p,{children:["要更改自动化的模式，请在可视化自动化编辑器中选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"更改模式"}),"。有关详细步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#changing-the-mode-of-an-automation",children:"更改自动化的模式"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"各种模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各种模式",children:"#"}),"各种模式"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Single"}),"（单一）（",(0,n.jsx)(e.code,{children:"single"}),"）：在自动化运行期间不会启动新的运行，并记录一条警告。这是默认模式。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）（",(0,n.jsx)(e.code,{children:"restart"}),"）：停止当前运行（包括正在进行的延迟或等待），并开始新的运行。只有当自动化的条件满足时，自动化才会重新启动。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）（",(0,n.jsx)(e.code,{children:"queued"}),"）：在之前所有运行完成后才启动新的运行。运行按照自动化被启动的顺序开始。只有当自动化在启动那一刻条件满足时，新的运行才会加入队列。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Parallel"}),"（并行）（",(0,n.jsx)(e.code,{children:"parallel"}),"）：立即启动一个新的、独立的运行，与之前的运行同时进行。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"下图展示了一个包含 8 个动作的自动化。它在第一次运行刚完成动作 3 时第二次启动。根据模式的不同，会发生以下情况："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Single"}),"（单一）：第一次运行继续执行动作 4 到 8。第二次启动不会运行，Home Assistant 会记录一条警告。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Restart"}),"（重启）：第一次运行在动作 3 之后停止。新的运行立即从动作 1 开始，并执行全部 8 个动作。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）：第一次运行继续执行动作 4 到 8。完成后，第二次运行从动作 1 开始，并执行全部 8 个动作。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Parallel"}),"（并行）：第一次运行继续执行动作 4 到 8。同时，第二次运行从动作 1 开始，并执行全部 8 个动作。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/script/script_modes.jpg",alt:"Diagram of what happens to a second start in each mode: single ignores it with a warning, restart stops the first run and starts over, queued runs it after the first run, and parallel runs both at the same time."}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设置最大运行次数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置最大运行次数",children:"#"}),"设置最大运行次数"]}),`
`,(0,n.jsxs)(e.p,{children:["对于 ",(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）和 ",(0,n.jsx)(e.strong,{children:"Parallel"}),"（并行）模式，您可以设置最大运行次数。在 ",(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）模式下，该限制包括正在执行的运行和队列中等待的运行。在 ",(0,n.jsx)(e.strong,{children:"Parallel"}),"（并行）模式下，它包括同时执行的所有运行。默认值为 10，最小值为 2。"]}),`
`,(0,n.jsxs)(e.p,{children:["要在 UI 中设置，请在",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#changing-the-mode-of-an-automation",children:"更改模式"}),"时使用 ",(0,n.jsx)(e.strong,{children:"队列长度"})," 或 ",(0,n.jsx)(e.strong,{children:"最大并行运行次数"}),"。在 YAML 中，请使用 ",(0,n.jsx)(e.code,{children:"max"})," 选项。"]}),`
`,(0,n.jsxs)(e.p,{children:["当自动化在达到最大次数时启动，新的运行不会启动。对于 ",(0,n.jsx)(e.strong,{children:"Single"}),"（单一）模式，最大次数实际上为 1。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更改日志中的警告",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改日志中的警告",children:"#"}),"更改日志中的警告"]}),`
`,(0,n.jsxs)(e.p,{children:["当新的运行无法启动时，Home Assistant 会记录一条警告。在 ",(0,n.jsx)(e.strong,{children:"Single"}),"（单一）模式下，警告为 ",(0,n.jsx)(e.code,{children:"Already running"}),"。在 ",(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）和 ",(0,n.jsx)(e.strong,{children:"Parallel"}),"（并行）模式下，警告为 ",(0,n.jsx)(e.code,{children:"Maximum number of runs exceeded"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以将此消息记录为其他",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html#log-levels",children:"日志级别"}),"，或者完全不记录。",(0,n.jsx)(e.strong,{children:"更改模式"}),"对话框没有此选项，因此您需要在 YAML 中添加它。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在顶部栏中，选择 ",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(e.strong,{children:"在 YAML 中编辑"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["添加 ",(0,n.jsx)(e.code,{children:"max_exceeded"})," 选项，并指定您想要的日志级别。要完全不记录该消息，请使用 ",(0,n.jsx)(e.code,{children:"silent"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"max_exceeded"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" silent"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：下次自动化无法启动新的运行时，Home Assistant 会以此级别记录该消息，或者完全不记录。默认级别为 ",(0,n.jsx)(e.code,{children:"warning"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"当运行在完成之前停止时",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当运行在完成之前停止时",children:"#"}),"当运行在完成之前停止时"]}),`
`,(0,n.jsx)(e.p,{children:"自动化的运行可能会在到达最后一个动作之前停止，例如在延迟中等待时。模式决定了在运行期间自动化再次启动时会发生什么。运行也可能因其他原因停止，例如："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`原因：Home Assistant 重启，例如为了安装更新。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：所有运行都会停止。正在进行的延迟、等待或触发器持续时间（例如 ",(0,n.jsx)(e.strong,{children:"至少持续"}),"）会丢失。自动化在重启后不会继续。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`原因：您在自动化编辑器中保存了更改后的自动化，或者在 YAML 中更改后重新加载自动化。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：已更改自动化的运行会停止。未更改的自动化会继续运行。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["原因：您关闭了自动化，例如，在自动化编辑器中使用 ",(0,n.jsx)(e.strong,{children:"禁用"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：正在运行的动作也会停止。",(0,n.jsx)(e.a,{href:"/home-assistant/actions/automation.turn_off/index.html",children:(0,n.jsx)(e.strong,{children:"关闭自动化"})}),"动作有一个 ",(0,n.jsx)(e.strong,{children:"停止动作"})," 选项，可以让正在运行的动作改为执行完毕。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`原因：您更改了自动化的实体 ID。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：正在运行的动作会继续。正在进行的触发器持续时间（例如 ",(0,n.jsx)(e.strong,{children:"至少持续"}),"）会丢失。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"用定时器替代长延迟",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用定时器替代长延迟",children:"#"}),"用定时器替代长延迟"]}),`
`,(0,n.jsxs)(e.p,{children:["由于重启会停止所有运行，自动化内部的长延迟（例如数小时）可能会丢失。定时器",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/helpers/index.html#what-happens-to-a-helper-value-after-a-restart",children:"辅助元素"}),"（helper）可以在重启后保留其剩余时间。这适用于自动化一次只在一处等待，且延迟之后的动作不需要来自触发器的信息（例如哪个传感器启动了自动化）的情况。如果定时器已经在运行，再次启动它会重新开始计时。对于固定的时间点，您可以改用 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/time/index.html",children:(0,n.jsx)(e.strong,{children:"时间"})}),"触发器。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`创建一个定时器：
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(e.strong,{children:"创建辅助元素"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"定时器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["输入 ",(0,n.jsx)(e.strong,{children:"名称"}),"，并将 ",(0,n.jsx)(e.strong,{children:"持续时间"})," 设置为自动化应等待的时间。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.strong,{children:"Home Assistant 启动时恢复状态和时间"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在自动化中，将延迟替换为新定时器的 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/timer.start/index.html",children:(0,n.jsx)(e.strong,{children:"启动定时器"})}),"动作，并保存自动化。"]}),`
`,(0,n.jsxs)(e.li,{children:[`为延迟之后的动作创建第二个自动化：
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["作为触发器，为新定时器添加 ",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/timer.finished/index.html",children:(0,n.jsx)(e.strong,{children:"定时器完成"})}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"添加延迟之后的动作，并保存自动化。"}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：当定时器完成时，第二个自动化会运行剩余的动作，即使期间 Home Assistant 重启过。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果定时器在 Home Assistant 关闭期间到期，那么当 Home Assistant 再次启动时，",(0,n.jsx)(e.strong,{children:"定时器完成"}),"触发器不会作出反应。"]}),`
`,(0,n.jsxs)(e.p,{children:["有关更多组合方式，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/which-tool-to-use/index.html#combining-the-tools",children:"使用哪种工具"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"示例节流自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例节流自动化",children:"#"}),"示例：节流自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["有些自动化应该每 5 分钟只运行一次，即使它们被更频繁地启动。为此，请使用 ",(0,n.jsx)(e.strong,{children:"Single"}),"（单一）模式并在末尾添加延迟，并让被忽略的启动不再产生警告。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    max_exceeded"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" silent"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"..."})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"..."})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Wait 5 minutes before the automation can run again"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          minutes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"示例排队自动化",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例排队自动化",children:"#"}),"示例：排队自动化"]}),`
`,(0,n.jsxs)(e.p,{children:["有时，自动化控制的设备无法同时处理多个命令。这时，请使用 ",(0,n.jsx)(e.strong,{children:"Queued"}),"（排队）模式。每个新的运行都会等待之前的运行完成。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" queued"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    max"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 25"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"..."})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"..."})]})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Fmodes.md"]={toc:[{id:"各种模式",text:"各种模式",depth:2},{id:"设置最大运行次数",text:"设置最大运行次数",depth:2},{id:"更改日志中的警告",text:"更改日志中的警告",depth:2},{id:"当运行在完成之前停止时",text:"当运行在完成之前停止时",depth:2},{id:"用定时器替代长延迟",text:"用定时器替代长延迟",depth:2},{id:"示例节流自动化",text:"示例：节流自动化",depth:2},{id:"示例排队自动化",text:"示例：排队自动化",depth:2}],title:"自动化模式",headingTitle:"自动化模式",frontmatter:{title:"自动化模式",description:"自动化模式定义了当自动化仍在运行时再次启动会发生什么。Home Assistant 有 single（单一）、restart（重启）、queued（排队）和 parallel（并行）四种模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"自动化模式定义了当自动化仍在运行时再次启动会发生什么。Home Assistant 有 single（单一）、restart（重启）、queued（排队）和 parallel（并行）四种模式。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);