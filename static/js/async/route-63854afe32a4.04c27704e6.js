"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yo"],{Zl1(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"自动化和脚本中的构建模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本中的构建模块",children:"#"}),"自动化和脚本中的构建模块"]}),`
`,(0,i.jsx)(e.p,{children:"当自动化或脚本运行时，它会依次执行一系列步骤。每个步骤要么是一个动作，要么是一个构建模块："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"构建模块"}),"（building block）控制其他步骤是否运行、何时运行以及以何种顺序运行。它可以检查条件、等待、重复步骤、在多个步骤之间进行选择，或者同时运行多个步骤。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"（action）让某件事情发生，例如打开灯或发送通知。有关动作的更多信息，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/action/index.html",children:"自动化和脚本中的动作"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"自动化和脚本使用相同的构建模块。"}),`
`,(0,i.jsxs)(e.h2,{id:"自动化和脚本如何运行其步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本如何运行其步骤",children:"#"}),"自动化和脚本如何运行其步骤"]}),`
`,(0,i.jsxs)(e.p,{children:["当自动化启动时，它首先检查",(0,i.jsx)(e.strong,{children:"并且如果"}),"下的条件。如果条件满足，它会自上而下地执行",(0,i.jsx)(e.strong,{children:"那么执行"}),"下的步骤。脚本没有条件部分，因此会立即执行",(0,i.jsx)(e.strong,{children:"序列"}),"下的步骤。"]}),`
`,(0,i.jsxs)(e.p,{children:["区别在于它们的运行方式：自动化在其某个触发器响应时自动运行，而脚本则是在你启动它时运行，例如从仪表盘、从自动化中启动，或通过 Assist 启动。有关两者区别的更多信息，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/concepts-terminology/index.html#scripts",children:"概念和术语"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要在编辑器中添加步骤，请选择",(0,i.jsx)(e.strong,{children:"添加动作"}),"。要添加构建模块，请在该对话框中选择",(0,i.jsx)(e.strong,{children:"模块"}),"。在 YAML 中，动作和构建模块写在同一个列表中。详情请参阅",(0,i.jsx)(e.a,{href:"#writing-steps-in-yaml",children:"在 YAML 中编写步骤"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["有关如何创建脚本、向脚本传递值以及等待脚本完成，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。有关 YAML 中的脚本，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/script/index.html",children:"脚本集成"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"可用的构建模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用的构建模块",children:"#"}),"可用的构建模块"]}),`
`,(0,i.jsxs)(e.p,{children:["每个构建模块都有自己独立的页面，介绍其选项和示例，并按类别归入",(0,i.jsx)(e.a,{href:"/home-assistant/building-blocks/index.html",children:"构建模块列表"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"适用于任何步骤的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适用于任何步骤的选项",children:"#"}),"适用于任何步骤的选项"]}),`
`,(0,i.jsxs)(e.p,{children:["这些选项适用于每个步骤，包括动作和构建模块。唯一的例外是",(0,i.jsx)(e.strong,{children:"出错时继续"}),"，条件没有此选项。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"continuing-on-error"})}),`
`,(0,i.jsxs)(e.h3,{id:"在步骤失败时继续",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在步骤失败时继续",children:"#"}),"在步骤失败时继续"]}),`
`,(0,i.jsx)(e.p,{children:"默认情况下，当某个步骤失败时，自动化或脚本会停止运行。该次运行会被标记为失败，并记录错误。如果某个步骤即使失败也不影响其余部分，例如向一个不可靠的服务发送通知，你可以选择继续执行下一步。"}),`
`,(0,i.jsxs)(e.p,{children:["在编辑器中，在该步骤的",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 中，选择",(0,i.jsx)(e.strong,{children:"出错时继续"}),"。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#continuing-after-an-action-fails",children:"动作失败后继续运行"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，为该步骤添加 ",(0,i.jsx)(e.code,{children:"continue_on_error: true"}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "If this one fails..."'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    continue_on_error: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    action: notify.super_unreliable_service_provider"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      message: "I\'m going to error out..."'})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "This one still runs"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    action: persistent_notification.create"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      title: "Hi there!"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      message: "I\'m fine..."'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"出错时继续"}),"不会忽略配置中的错误，例如损坏的模板。错误仍会显示在追踪信息和日志中。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果动作的目标不可用或不存在，该动作不会失败。Home Assistant 会跳过该目标并记录一条警告，因此即使没有",(0,i.jsx)(e.strong,{children:"出错时继续"}),"，下一步也会运行。但如果你直接选择的实体不支持该动作，或者该动作应返回响应数据而其所有目标都不匹配，则该动作会失败。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{id:"disabling-an-action"})}),`
`,(0,i.jsxs)(e.h3,{id:"关闭某个步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭某个步骤",children:"#"}),"关闭某个步骤"]}),`
`,(0,i.jsx)(e.p,{children:"如果想在自动化或脚本中暂时不使用某个步骤，可以关闭该步骤而不是删除它。在你重新开启之前，Home Assistant 会跳过它。"}),`
`,(0,i.jsxs)(e.p,{children:["在编辑器中，在该步骤的",(0,i.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 中，选择",(0,i.jsx)(e.strong,{children:"禁用"}),"。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html#turning-off-a-trigger-condition-or-action",children:"关闭触发器、条件或动作"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，为该步骤添加 ",(0,i.jsx)(e.code,{children:"enabled: false"}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    # This step is skipped."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - enabled: false"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      alias: "Notify that the ceiling light is being turned on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: notify.notify"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Turning on the ceiling light!"'})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    # This step runs."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Turn on the ceiling light"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.ceiling"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"enabled"})," 也可以是一个",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。Home Assistant 会在该步骤即将运行时渲染该模板。模板可以使用实体的状态、当前时间以及变量，例如 ",(0,i.jsx)(e.code,{children:"trigger"}),"、",(0,i.jsx)(e.code,{children:"this"})," 以及来自 ",(0,i.jsx)(e.code,{children:"variables"})," 部分的值。如果结果为 false，Home Assistant 会跳过该步骤。如果模板无法渲染，运行将因错误而停止。这也适用于作为独立步骤的条件。对于",(0,i.jsx)(e.strong,{children:"并且如果"}),"中的条件或其他步骤（例如",(0,i.jsx)(e.strong,{children:"如果-那么"}),"）内部的条件，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/condition/index.html#disabling-a-condition",children:"禁用条件"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在蓝图中，应使用 ",(0,i.jsx)(e.code,{children:"!input"})," 将 ",(0,i.jsx)(e.code,{children:"enabled"})," 直接设置为蓝图输入，而不是通过模板。请为该输入使用",(0,i.jsx)(e.a,{href:"/home-assistant/docs/blueprint/selectors/index.html#boolean-selector",children:"布尔选择器"}),"，这样它的值就是 ",(0,i.jsx)(e.code,{children:"true"})," 或 ",(0,i.jsx)(e.code,{children:"false"}),"。如果使用其他选择器（例如实体选择器），其值将是一个实体 ID，会被视为 ",(0,i.jsx)(e.code,{children:"true"}),"，因此该步骤将始终运行。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"blueprint"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Optional delay"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  domain"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" automation"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  input"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    use_delay"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Wait 35 minutes"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      selector"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        boolean"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0:35"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    enabled"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !input"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" use_delay"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中编写步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中编写步骤",children:"#"}),"在 YAML 中编写步骤"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，步骤是自动化中 ",(0,i.jsx)(e.code,{children:"actions:"})," 下的一个列表，或脚本中 ",(0,i.jsx)(e.code,{children:"sequence:"})," 下的一个列表。如果只有一个步骤，可以省略列表。"]}),`
`,(0,i.jsxs)(e.p,{children:["每个步骤都可以有一个 ",(0,i.jsx)(e.code,{children:"alias"}),"。别名是编辑器和追踪信息中显示的步骤名称。在编辑器中，你可以通过",(0,i.jsx)(e.strong,{children:"重命名"}),"来设置它。"]}),`
`,(0,i.jsxs)(e.p,{children:["在自动化中，步骤位于 ",(0,i.jsx)(e.code,{children:"actions:"})," 下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Turn on ceiling light"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.ceiling"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Notify that ceiling light is turned on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: notify.notify"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Turned on the ceiling light!"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在脚本中，相同的步骤位于 ",(0,i.jsx)(e.code,{children:"sequence:"})," 下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  sequence:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Turn on ceiling light"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: light.turn_on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: light.ceiling"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - alias: "Notify that ceiling light is turned on"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      action: notify.notify"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Turned on the ceiling light!"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["在自动化中，步骤中的模板可以使用 ",(0,i.jsx)(e.code,{children:"trigger"})," 变量，它描述了是什么启动了该自动化。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"可用的触发器数据"}),"。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Fbuilding-blocks.md"]={toc:[{id:"自动化和脚本如何运行其步骤",text:"自动化和脚本如何运行其步骤",depth:2},{id:"可用的构建模块",text:"可用的构建模块",depth:2},{id:"适用于任何步骤的选项",text:"适用于任何步骤的选项",depth:2},{id:"在步骤失败时继续",text:"在步骤失败时继续",depth:3},{id:"关闭某个步骤",text:"关闭某个步骤",depth:3},{id:"在-yaml-中编写步骤",text:"在 YAML 中编写步骤",depth:2}],title:"自动化和脚本中的构建模块",headingTitle:"自动化和脚本中的构建模块",frontmatter:{title:"自动化和脚本中的构建模块",description:"使用构建模块在自动化和脚本中等待、重复、选择以及同时运行步骤，可在编辑器或 YAML 中操作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",toc:!0,related:[{docs:"/building-blocks/"},{title:"构建模块列表"},{docs:"/docs/automation/action/"},{title:"动作"},{docs:"/docs/script/"},{title:"脚本"},{docs:"/docs/automation/editor/"},{title:"自动化编辑器"},{docs:"/docs/automation/yaml/"},{title:"YAML 中的自动化"},{docs:"/docs/automation/trigger-data/"},{title:"模板中的触发器数据"}],search:!1},description:"使用构建模块在自动化和脚本中等待、重复、选择以及同时运行步骤，可在编辑器或 YAML 中操作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);