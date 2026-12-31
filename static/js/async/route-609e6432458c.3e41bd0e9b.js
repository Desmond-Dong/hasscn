"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zdz"],{pnl(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"自定义模板与宏",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义模板与宏",children:"#"}),"自定义模板与宏"]}),`
`,(0,r.jsxs)(e.p,{children:["当你发现自己在两三个地方编写相同的模板时，就该把它保存一次并重复使用了。Home Assistant 为此提供了一个功能：",(0,r.jsx)(e.code,{children:"custom_templates"})," 文件夹。把模板文件放进去，配置中的每个自动化、脚本和模板实体都可以调用它。"]}),`
`,(0,r.jsx)(e.p,{children:"本页内容是可选的。如果你刚开始学习模板，可以跳过它。当你发现自己到处复制粘贴相同的逻辑时，再回来看。"}),`
`,(0,r.jsxs)(e.h2,{id:"设置文件夹",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置文件夹",children:"#"}),"设置文件夹"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 配置目录（即存放 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 的目录）中创建一个名为 ",(0,r.jsx)(e.code,{children:"custom_templates"})," 的文件夹。在其中创建扩展名为 ",(0,r.jsx)(e.code,{children:".jinja"})," 的文件。要导入文件，请使用完整的文件名（包括 ",(0,r.jsx)(e.code,{children:".jinja"}),"），例如 ",(0,r.jsx)(e.code,{children:"formatter.jinja"}),"。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"config/"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"├── configuration.yaml"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"├── automations.yaml"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"└── custom_templates/"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    ├── formatter.jinja"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    └── formatting/"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"        └── entities.jinja"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["你也可以用子文件夹来组织文件。要从子文件夹导入文件，请在名称中包含子文件夹，例如 ",(0,r.jsx)(e.code,{children:"formatting/entities.jinja"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 会在启动时，以及当你",(0,r.jsx)(e.a,{href:"#reloading-without-a-restart",children:"重新加载自定义模板"}),"时，加载此文件夹及其子文件夹中的所有 ",(0,r.jsx)(e.code,{children:".jinja"})," 文件。单个文件最大为 5 MiB。Home Assistant 会跳过更大的文件，因此导入它们会失败。"]}),`
`,(0,r.jsxs)(e.h3,{id:"无需重启即可重新加载",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无需重启即可重新加载",children:"#"}),"无需重启即可重新加载"]}),`
`,(0,r.jsxs)(e.p,{children:["当你编辑 ",(0,r.jsx)(e.code,{children:"custom_templates"})," 中的文件时，Home Assistant 不会自动获取更改。你需要通过以下两种方式之一告诉它重新加载："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["调用 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_perform_action/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_perform_action.svg",alt:"Open Settings > Developer tools > Actions in your Home Assistant instance."})})," 动作。"]}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})})," 并运行 ",(0,r.jsx)(e.code,{children:"homeassistant.reload_custom_templates"})," 动作。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"自定义模板的更改无需重启 Home Assistant。"}),`
`,(0,r.jsxs)(e.h2,{id:"共享宏",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#共享宏",children:"#"}),"共享宏"]}),`
`,(0,r.jsx)(e.p,{children:"宏（macro）是一段可复用的模板，它接受参数并产生结果。宏非常适合那些反复使用的固定套路，比如以一致的方式格式化实体。"}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.code,{children:"custom_templates"})," 下的文件中定义宏。例如，",(0,r.jsx)(e.code,{children:"config/custom_templates/formatter.jinja"}),"："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"macro"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" format_entity(entity_id) %}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ state_attr(entity_id, "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'friendly_name'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}: {{ states(entity_id) }}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endmacro"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"然后，在配置中其他任何模板里，导入该宏并使用它："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% from 'formatter.jinja' import format_entity %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ format_entity('sensor.outdoor_temperature') }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ format_entity('sensor.indoor_temperature') }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Outdoor temperature: 22.5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Indoor temperature: 21.0"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果你更改了格式（比如想把状态放在前面），只需更新 ",(0,r.jsx)(e.code,{children:"formatter.jinja"}),"，每个导入它的自动化都会在下一次重新加载时采用新格式。"]}),`
`,(0,r.jsxs)(e.h2,{id:"导入与包含",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#导入与包含",children:"#"}),"导入与包含"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 支持两种常用的引入模板文件的方式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"{% from 'file.jinja' import thing %}"})})," 从文件中加载特定的宏。当你想按名称调用宏时使用这种方式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"{% include 'file.jinja' %}"})})," 运行整个文件，就像其内容位于当前位置一样。用于直接插入的内容。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["对于大多数复用场景，",(0,r.jsx)(e.code,{children:"import"})," 更清晰，因为它使宏的名称保持明确。"]}),`
`,(0,r.jsxs)(e.p,{children:["被导入的宏看不到导入它的模板中的变量，例如 ",(0,r.jsx)(e.code,{children:"trigger"}),"、",(0,r.jsx)(e.code,{children:"this"}),"，或你用 ",(0,r.jsx)(e.code,{children:"{% set %}"})," 设置的变量。像 ",(0,r.jsx)(e.code,{children:"states"})," 这样的函数仍然可用。要在宏中使用变量，请将其作为参数传入，或在导入时添加 ",(0,r.jsx)(e.code,{children:"with context"}),"，例如 ",(0,r.jsx)(e.code,{children:"{% from 'formatter.jinja' import format_entity with context %}"}),"。被包含（include）的文件无需 ",(0,r.jsx)(e.code,{children:"with context"})," 即可看到这些变量。"]}),`
`,(0,r.jsxs)(e.h2,{id:"返回值的宏",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#返回值的宏",children:"#"}),"返回值的宏"]}),`
`,(0,r.jsx)(e.p,{children:"普通宏以文本作为结果。调用它时，你得到的是宏所写出的内容。这对格式化字符串来说没问题，但有时你想要一个能返回数字、列表或“是/否”答案的宏。"}),`
`,(0,r.jsxs)(e.p,{children:["技巧是定义一个接受名为 ",(0,r.jsx)(e.code,{children:"returns"})," 的特殊参数的宏，然后通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/as_function/index.html",children:(0,r.jsx)(e.code,{children:"as_function"})})," 过滤器调用它。这使宏的行为像普通的函数调用一样。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% macro macro_is_switch(entity_name, returns) -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% do returns(entity_name.startswith('switch.')) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endmacro -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set is_switch = macro_is_switch | as_function -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set result = \"It's a switch!\" if is_switch('switch.my_switch')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'     else "Not a switch!" -%}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ result }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It\'s a switch!"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["大声读出来就是：“定义一个宏，判断实体 ID 是否以 ",(0,r.jsx)(e.code,{children:"switch."})," 开头，然后把它变成函数，再在 ",(0,r.jsx)(e.code,{children:"if"})," 中使用该函数”。这种模式让你能够构建自己的小型实用函数库，它们会返回真正的值。"]}),`
`,(0,r.jsxs)(e.h2,{id:"何时使用自定义模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时使用自定义模板",children:"#"}),"何时使用自定义模板"]}),`
`,(0,r.jsxs)(e.p,{children:["在以下情况下可以使用 ",(0,r.jsx)(e.code,{children:"custom_templates"})," 文件夹："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"你有一段格式化代码片段，在通知、仪表盘或模板实体中反复使用。"}),`
`,(0,r.jsx)(e.li,{children:"你有一个计算（比如复杂的条件检查）出现在许多自动化中。"}),`
`,(0,r.jsx)(e.li,{children:"你想要一个自己的辅助宏库，用于完成特定任务。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"对于一次性的模板，这样做就大材小用了。直接在需要的地方内联编写模板即可。"}),`
`,(0,r.jsxs)(e.h2,{id:"后续步骤",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["查看",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"，了解现有的过滤器和函数，也许已经有能满足你需求的功能。"]}),`
`,(0,r.jsxs)(e.li,{children:["有关返回值的宏的详细信息，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/as_function/index.html",children:(0,r.jsx)(e.code,{children:"as_function"})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["有关模板的概念基础，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"和",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fcustom-templates.md"]={toc:[{id:"设置文件夹",text:"设置文件夹",depth:2},{id:"无需重启即可重新加载",text:"无需重启即可重新加载",depth:3},{id:"共享宏",text:"共享宏",depth:2},{id:"导入与包含",text:"导入与包含",depth:2},{id:"返回值的宏",text:"返回值的宏",depth:2},{id:"何时使用自定义模板",text:"何时使用自定义模板",depth:2},{id:"后续步骤",text:"后续步骤",depth:2},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2}],title:"自定义模板与宏",headingTitle:"自定义模板与宏",frontmatter:{title:"自定义模板与宏",description:"通过 custom_templates 文件夹和宏，在整个配置中共享模板。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/as_function/"},{title:'"`as_function` 过滤器"'},{docs:"/docs/templating/loops-and-conditions/"},{title:"循环与条件"},{url:"https://jinja.palletsprojects.com/en/stable/templates/#macros"},{title:"Jinja2 宏文档"},{url:"https://jinja.palletsprojects.com/en/stable/templates/#import-context-behavior"},{title:"Jinja2 导入上下文行为"}],search:!1},description:"通过 custom_templates 文件夹和宏，在整个配置中共享模板。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);