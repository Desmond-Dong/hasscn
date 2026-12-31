"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["mrq"],{am(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function d(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"自动化和脚本中的时长",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和脚本中的时长",children:"#"}),"自动化和脚本中的时长"]}),`
`,(0,n.jsxs)(e.p,{children:["自动化和脚本中的多个选项需要设置时长。例如，触发器和条件的",(0,n.jsx)(e.strong,{children:"至少持续"}),"选项、",(0,n.jsx)(e.strong,{children:"延迟"}),"动作，以及等待动作的超时时间。它们都接受相同格式的时长。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在-ui-中输入时长",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-ui-中输入时长",children:"#"}),"在 UI 中输入时长"]}),`
`,(0,n.jsxs)(e.p,{children:["在 UI 中，您可以按时、分、秒输入时长。对于",(0,n.jsx)(e.strong,{children:"延迟"}),"动作和等待动作的超时时间，还可以输入毫秒。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"状态改变"}),"、",(0,n.jsx)(e.strong,{children:"数值状态越过阈值"}),"和",(0,n.jsx)(e.strong,{children:"模板"}),"触发器还允许您为",(0,n.jsx)(e.strong,{children:"至少持续"}),"使用模板。在",(0,n.jsx)(e.strong,{children:"至少持续"}),"下，选择",(0,n.jsx)(e.strong,{children:"模板"}),"而不是",(0,n.jsx)(e.strong,{children:"时长"}),"，然后输入模板。详情请参阅",(0,n.jsx)(e.a,{href:"#templates-in-durations",children:"时长中的模板"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"yaml-中的时长格式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的时长格式",children:"#"}),"YAML 中的时长格式"]}),`
`,(0,n.jsx)(e.p,{children:"在 YAML 中，时长接受以下格式："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["秒数，例如 ",(0,n.jsx)(e.code,{children:"300"})," 表示 5 分钟。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"HH:MM:SS"})," 格式的时间，例如 ",(0,n.jsx)(e.code,{children:'"00:01:30"'})," 表示 1 分 30 秒。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"HH:MM"})," 格式的时间，例如 ",(0,n.jsx)(e.code,{children:'"01:30"'})," 表示 1 小时 30 分钟。这是小时和分钟，而不是分钟和秒。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["包含 ",(0,n.jsx)(e.code,{children:"days"}),"、",(0,n.jsx)(e.code,{children:"hours"}),"、",(0,n.jsx)(e.code,{children:"minutes"}),"、",(0,n.jsx)(e.code,{children:"seconds"})," 和 ",(0,n.jsx)(e.code,{children:"milliseconds"})," 中一个或多个的映射。例如："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  minutes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  seconds"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 30"})]})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/device/index.html",children:"设备触发器"}),"和设备条件只接受映射格式。"]}),`
`,(0,n.jsxs)(e.p,{children:["大多数触发器和条件，例如",(0,n.jsx)(e.a,{href:"/home-assistant/triggers/door.opened/index.html",children:"门被打开"}),"，要求 ",(0,n.jsx)(e.code,{children:"for"})," 位于 ",(0,n.jsx)(e.code,{children:"options:"})," 之下。每个触发器和条件页面都会在其 YAML 示例中显示 ",(0,n.jsx)(e.code,{children:"for"})," 的位置。"]}),`
`,(0,n.jsxs)(e.h2,{id:"时长中的模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时长中的模板",children:"#"}),"时长中的模板"]}),`
`,(0,n.jsx)(e.p,{children:"以下选项也接受模板："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"状态改变"}),"、",(0,n.jsx)(e.strong,{children:"数值状态越过阈值"}),"和",(0,n.jsx)(e.strong,{children:"模板"}),"触发器上的",(0,n.jsx)(e.strong,{children:"至少持续"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"状态"}),"条件上的",(0,n.jsx)(e.strong,{children:"至少持续"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/building-blocks/delay/index.html",children:"延迟"}),"动作，以及",(0,n.jsx)(e.a,{href:"/home-assistant/building-blocks/wait_template/index.html",children:"等待模板"}),"和",(0,n.jsx)(e.a,{href:"/home-assistant/building-blocks/wait_for_trigger/index.html",children:"等待触发器"}),"动作的超时时间。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["模板可以返回上述任何格式，包括秒数。在映射中，您还可以为每个值使用模板。此示例将等待 ",(0,n.jsx)(e.code,{children:"input_number.delay_in_seconds"})," 所设置的秒数："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('input_number.delay_in_seconds') | int }}\""})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["其他触发器和条件，例如",(0,n.jsx)(e.strong,{children:"门被打开"}),"或",(0,n.jsx)(e.strong,{children:"温度越过阈值"}),"，目前不支持在",(0,n.jsx)(e.strong,{children:"至少持续"}),"中使用模板。"]}),`
`,(0,n.jsxs)(e.h2,{id:"只能在-yaml-中编辑的时长",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只能在-yaml-中编辑的时长",children:"#"}),"只能在 YAML 中编辑的时长"]}),`
`,(0,n.jsx)(e.p,{children:"某些时长可以正常工作，但 UI 无法显示它们。对于这些情况，自动化编辑器会切换到 YAML："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"状态改变"}),"触发器和",(0,n.jsx)(e.strong,{children:"状态"}),"条件上，包含 ",(0,n.jsx)(e.code,{children:"milliseconds"})," 的映射，或包含模板作为值的映射。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"延迟"}),"动作上，任何模板。"]}),`
`]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(d,{...s})}):d(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Fdurations.md"]={toc:[{id:"在-ui-中输入时长",text:"在 UI 中输入时长",depth:2},{id:"yaml-中的时长格式",text:"YAML 中的时长格式",depth:2},{id:"时长中的模板",text:"时长中的模板",depth:2},{id:"只能在-yaml-中编辑的时长",text:"只能在 YAML 中编辑的时长",depth:2}],title:"自动化和脚本中的时长",headingTitle:"自动化和脚本中的时长",frontmatter:{title:"自动化和脚本中的时长",description:"在自动化和脚本中可用于时长的格式，例如触发器和条件的“至少持续”选项，以及可以使用模板的位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/automation/trigger/"},{title:"自动化触发器"},{docs:"/docs/automation/condition/"},{title:"自动化条件"},{docs:"/building-blocks/delay/"},{title:"延迟"}],search:!1},description:"在自动化和脚本中可用于时长的格式，例如触发器和条件的“至少持续”选项，以及可以使用模板的位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);