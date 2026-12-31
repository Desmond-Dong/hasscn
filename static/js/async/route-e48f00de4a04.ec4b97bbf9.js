"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["k7q"],{vU(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),d=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",pre:"pre",span:"span",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(s.p,{children:"本页面列出了你可能遇到的模板错误信息、每条信息的通俗含义，以及如何修复。如果你看到的消息与这里不完全一致，请查找最接近的一条。类型和变量的名称会变化，但每种错误的形式是相同的。"}),`
`,(0,n.jsxs)(s.p,{children:["你可以在模板编辑器和日志中找到大部分此类消息。如果自动化或脚本的条件或动作中的模板失败，该次运行的追踪（trace）也会在发生错误的步骤上显示该错误。有关打开追踪的步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"查看自动化的追踪"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["有关通用的调试流程，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"未定义值错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未定义值错误",children:"#"}),"未定义值错误"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"undefinederror-foo-is-undefined"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"UndefinedError: 'foo' 未定义"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"UndefinedError: 'foo' is undefined"}),"。或者，结果为空，模板编辑器将 ",(0,n.jsx)(s.code,{children:"'foo' is undefined"})," 显示为警告。在日志中，警告内容为 ",(0,n.jsx)(s.code,{children:"Template variable warning: 'foo' is undefined when rendering '...'"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["模板试图使用一个名为 ",(0,n.jsx)(s.code,{children:"foo"})," 的变量，但该变量不存在。要么是名称拼写错误，要么是该变量从未被设置。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你只是显示或检查该变量，例如 ",(0,n.jsx)(s.code,{children:"{{ foo }}"})," 或 ",(0,n.jsx)(s.code,{children:"{% if foo %}"}),"，你会得到警告。只有当模板进一步使用该变量时，例如在 ",(0,n.jsx)(s.code,{children:"{{ foo + 1 }}"})," 或 ",(0,n.jsx)(s.code,{children:"{{ foo.bar }}"})," 中，才会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["检查模板中每个名称的拼写。",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/states/index.html",children:(0,n.jsx)(s.code,{children:"states"})})," 和 ",(0,n.jsx)(s.code,{children:"state"})," 是不同的；",(0,n.jsx)(s.code,{children:"trigger.to_state"})," 和 ",(0,n.jsx)(s.code,{children:"trigger.tostate"})," 也是不同的。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你使用 ",(0,n.jsx)(s.code,{children:"{% set name = value %}"})," 定义变量，请确保 ",(0,n.jsx)(s.code,{children:"set"})," 在变量被使用之前执行。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你期望变量来自自动化触发器（",(0,n.jsx)(s.code,{children:"trigger.*"}),"）或模板实体（",(0,n.jsx)(s.code,{children:"this.*"}),"），请记住它们只存在于那些上下文中。在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})})," 下的模板编辑器中它们不可用。如果仍想在编辑器中测试模板，请自行定义这些变量。有关步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#testing-a-template",children:"测试模板"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"undefinederror-dict-object-has-no-attribute-foo"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"UndefinedError: 'dict object' 没有属性 'foo'"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"UndefinedError: 'dict object' has no attribute 'foo'"}),"。或者，结果为空，模板编辑器将同样的消息显示为警告。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-1",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你试图从字典中读取一个名为 ",(0,n.jsx)(s.code,{children:"foo"})," 的键，但该键不存在。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你只是显示该值，例如 ",(0,n.jsx)(s.code,{children:"{{ data.foo }}"}),"，你会得到警告。只有当模板进一步使用该值时，例如在 ",(0,n.jsx)(s.code,{children:"{{ data.foo + 1 }}"})," 中，才会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["使用 ",(0,n.jsx)(s.code,{children:".get('foo', default_value)"})," 在键缺失时返回默认值：",(0,n.jsx)(s.code,{children:"data.get('foo', 0)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["或者先用 ",(0,n.jsx)(s.code,{children:"if 'foo' in data"})," 检查键是否存在。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果字典来自 JSON 响应，可以用 ",(0,n.jsx)(s.code,{children:"{{ data | tojson }}"})," 显示它，以确切查看其中有哪些键。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"undefinederror-none-has-no-attribute-state"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"UndefinedError: 'None' 没有属性 'state'"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"UndefinedError: 'None' has no attribute 'state'"}),"。或者，结果为空，模板编辑器将同样的消息显示为警告。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-2",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你使用了类似 ",(0,n.jsx)(s.code,{children:"states.sensor.temperature.state"})," 的点号表示法，而实体 ",(0,n.jsx)(s.code,{children:"sensor.temperature"})," 不存在，或者尚未设置。此时 ",(0,n.jsx)(s.code,{children:"states.sensor.temperature"})," 返回 ",(0,n.jsx)(s.code,{children:"None"}),"，而 ",(0,n.jsx)(s.code,{children:"None"})," 没有 ",(0,n.jsx)(s.code,{children:"state"}),"。通常，这是实体 ID 拼写错误导致的。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你只是显示该值，例如 ",(0,n.jsx)(s.code,{children:"{{ states.sensor.temperature.state }}"}),"，你会得到警告。只有当模板进一步使用该值时，例如在 ",(0,n.jsx)(s.code,{children:"{{ states.sensor.temperature.state | float }}"})," 中，才会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["改用 ",(0,n.jsx)(s.code,{children:"states('sensor.temperature')"}),"。函数版本对缺失的实体会返回文本 ",(0,n.jsx)(s.code,{children:"'unknown'"})," 而不是抛出错误，这样更安全。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 中核实实体 ID。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"no-first-item-sequence-was-empty"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"没有第一项，序列为空"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"UndefinedError: No first item, sequence was empty"}),"。或者，结果为空，模板编辑器将 ",(0,n.jsx)(s.code,{children:"No first item, sequence was empty"})," 显示为警告。对于 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/last/index.html",children:(0,n.jsx)(s.code,{children:"last"})}),"，消息为 ",(0,n.jsx)(s.code,{children:"No last item, sequence was empty"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-3",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你在一个结果为空的列表上使用了 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/first/index.html",children:(0,n.jsx)(s.code,{children:"first"})})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/last/index.html",children:(0,n.jsx)(s.code,{children:"last"})}),"。没有可返回的内容。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你只是显示结果，你会得到警告。只有当模板进一步使用该结果时，例如在 ",(0,n.jsx)(s.code,{children:"{{ (items | first).name }}"})," 中，才会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["先检查列表长度，或使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/default/index.html",children:(0,n.jsx)(s.code,{children:"default"})}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set items = [] %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ items | first | default('nothing') }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "nothing"'})]})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"类型错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#类型错误",children:"#"}),"类型错误"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{id:"typeerror-can-only-concatenate-str-not-int-to-str"}),`
`,(0,n.jsx)(s.a,{id:"typeerror-unsupported-operand-types-for--str-and-int"})]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:'TypeError: 只能将 str（而非 "int"）拼接到 str'}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:'TypeError: can only concatenate str (not "int") to str'}),"。其他数学运算会给出类似的消息。例如，",(0,n.jsx)(s.code,{children:'"22.5" - 5'})," 会给出 ",(0,n.jsx)(s.code,{children:"TypeError: unsupported operand type(s) for -: 'str' and 'int'"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-4",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你试图在一段文本和一个数字之间进行数学运算。这种情况最常发生在实体状态上，因为每个状态都以文本形式存储。",(0,n.jsx)(s.code,{children:'"22.5" + 5'})," 是行不通的。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-4",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["先用 ",(0,n.jsx)(s.code,{children:"| float(0)"})," 或 ",(0,n.jsx)(s.code,{children:"| int(0)"})," 将文本转换为数字："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.temperature') | float(0) + 5 }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "27.5"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"0"})," 是转换失败时使用的回退值（例如，当传感器为 ",(0,n.jsx)(s.code,{children:"unavailable"})," 时）。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/types/index.html",children:"类型与转换"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"typeerror-not-supported-between-instances-of-str-and-int"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TypeError: 'str' 和 'int' 实例之间不支持 '>'"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TypeError: '>' not supported between instances of 'str' and 'int'"}),"。消息中会显示你使用的运算符，例如 ",(0,n.jsx)(s.code,{children:"<"})," 或 ",(0,n.jsx)(s.code,{children:">="}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-5",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-5",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你将一段文本与一个数字进行了比较，例如 ",(0,n.jsx)(s.code,{children:"states('sensor.temperature') > 20"}),"。实体状态以文本形式存储，因此这种比较行不通。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-5",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["先用 ",(0,n.jsx)(s.code,{children:"| float(0)"})," 或 ",(0,n.jsx)(s.code,{children:"| int(0)"})," 将文本转换为数字："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.temperature') | float(0) > 20 }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"valueerror-template-error-float-got-invalid-input-unavailable-when-rendering-template--but-no-default-was-specified"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"ValueError: 模板错误：渲染模板 '...' 时 float 收到无效输入 'unavailable'，但未指定默认值"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"ValueError: Template error: float got invalid input 'unavailable' when rendering template '...' but no default was specified"}),"。其他函数也会给出同样的消息，只是把 ",(0,n.jsx)(s.code,{children:"float"})," 换成它们的名称。这些函数包括 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,n.jsx)(s.code,{children:"int"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_timestamp/index.html",children:(0,n.jsx)(s.code,{children:"as_timestamp"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,n.jsx)(s.code,{children:"strptime"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/round/index.html",children:(0,n.jsx)(s.code,{children:"round"})})," 以及 ",(0,n.jsx)(s.code,{children:"timestamp_*"})," 函数。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-6",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-6",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["一个转换函数收到了它无法转换的值，而你没有提供默认值来替代使用。引号中的值显示了它收到的内容。常见的值有来自尚未就绪实体的 ",(0,n.jsx)(s.code,{children:"unavailable"})," 或 ",(0,n.jsx)(s.code,{children:"unknown"}),"，以及来自不存在属性的 ",(0,n.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-6",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["给函数提供一个默认值来替代使用，例如，为 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,n.jsx)(s.code,{children:"float"})})," 使用 ",(0,n.jsx)(s.code,{children:"| float(0)"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ state_attr('light.kitchen', 'brightness') | float(0) }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果该值是实体的状态，你还可以先用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,n.jsx)(s.code,{children:"has_value"})})," 检查实体是否具有有效状态。",(0,n.jsx)(s.code,{children:"has_value"})," 只检查实体状态，不检查属性。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/as_datetime/index.html",children:(0,n.jsx)(s.code,{children:"as_datetime"})})," 只对不是文本的值（例如 ",(0,n.jsx)(s.code,{children:"None"}),"）给出此错误。如果它收到无法解析为日期的文本（例如 ",(0,n.jsx)(s.code,{children:"unavailable"}),"），它会返回 ",(0,n.jsx)(s.code,{children:"None"})," 而不是报错。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"typeerror-object-of-type-generator-has-no-len"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TypeError: 'generator' 类型的对象没有 len()"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TypeError: object of type 'generator' has no len()"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-7",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-7",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你试图直接对可迭代对象进行计数或测量。像 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,n.jsx)(s.code,{children:"map"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/select/index.html",children:(0,n.jsx)(s.code,{children:"select"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/reject/index.html",children:(0,n.jsx)(s.code,{children:"reject"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,n.jsx)(s.code,{children:"selectattr"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:(0,n.jsx)(s.code,{children:"rejectattr"})})," 这样的过滤器返回的是可迭代对象，而不是列表。只有先将其转换为列表后才能计数。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-7",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["添加 ",(0,n.jsx)(s.code,{children:"| list"})," 先将可迭代对象转换为列表："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/types/index.html#iterables-look-like-lists-but-are-not",children:"可迭代对象看起来像列表，但不是列表"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"语法错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语法错误",children:"#"}),"语法错误"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templatesyntaxerror-expected-token-end-of-statement-block-got-x"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateSyntaxError: 应为 'end of statement block' 标记，却得到 'X'"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateSyntaxError: expected token 'end of statement block', got 'X'"}),"。在 ",(0,n.jsx)(s.code,{children:"{{ ... }}"})," 内部，消息会改为 ",(0,n.jsx)(s.code,{children:"'end of print statement'"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-8",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-8",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"{% ... %}"})," 或 ",(0,n.jsx)(s.code,{children:"{{ ... }}"})," 块内部存在拼写错误或意外字符。写入了模板引擎无法识别的内容。消息会显示它找到的内容，代替 ",(0,n.jsx)(s.code,{children:"X"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-8",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-8",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"检查是否缺少逗号、括号或引号。"}),`
`,(0,n.jsxs)(s.li,{children:["核实运算符拼写是否正确（",(0,n.jsx)(s.code,{children:"=="}),"、",(0,n.jsx)(s.code,{children:"!="}),"、",(0,n.jsx)(s.code,{children:"and"}),"、",(0,n.jsx)(s.code,{children:"or"}),"、",(0,n.jsx)(s.code,{children:"not"}),"、",(0,n.jsx)(s.code,{children:"in"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:["确保你使用的是 ",(0,n.jsx)(s.code,{children:"is not"}),"，而不是 ",(0,n.jsx)(s.code,{children:"not is"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templatesyntaxerror-unexpected-end-of-template"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateSyntaxError: 模板意外结束"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateSyntaxError: Unexpected end of template"}),"。消息的其余部分会指出未关闭的块，例如 ",(0,n.jsx)(s.code,{children:"The innermost block that needs to be closed is 'if'"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-9",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-9",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["一个 ",(0,n.jsx)(s.code,{children:"{% if %}"}),"、",(0,n.jsx)(s.code,{children:"{% for %}"}),"、",(0,n.jsx)(s.code,{children:"{% set %}"})," 或 ",(0,n.jsx)(s.code,{children:"{% macro %}"})," 块被打开但没有关闭。每个块标签都需要一个匹配的 ",(0,n.jsx)(s.code,{children:"{% endif %}"}),"、",(0,n.jsx)(s.code,{children:"{% endfor %}"}),"、",(0,n.jsx)(s.code,{children:"{% endset %}"})," 或 ",(0,n.jsx)(s.code,{children:"{% endmacro %}"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-9",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-9",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["数一数开始和结束标签的数量。如果你有两个 ",(0,n.jsx)(s.code,{children:"{% if %}"}),"，就需要两个 ",(0,n.jsx)(s.code,{children:"{% endif %}"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"在编辑器中缩进模板，以便看清结构。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templatesyntaxerror-tag-name-expected"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateSyntaxError: 应为标签名"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateSyntaxError: tag name expected"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-10",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-10",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你有一个 ",(0,n.jsx)(s.code,{children:"{% %}"})," 块，里面什么都没有，或者包含引擎无法解析为语句的内容。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-10",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-10",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["删除空的 ",(0,n.jsx)(s.code,{children:"{% %}"})," 标记。如果你本意是写注释，请改用 ",(0,n.jsx)(s.code,{children:"{# ... #}"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templateassertionerror-no-test-named-foo"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateAssertionError: 没有名为 'foo' 的测试"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateAssertionError: No test named 'foo'."})," 如果该测试位于 ",(0,n.jsx)(s.code,{children:"{% if %}"})," 块或内联 ",(0,n.jsx)(s.code,{children:"if"})," 中，消息会改为 ",(0,n.jsx)(s.code,{children:"TemplateRuntimeError: No test named 'foo' found."}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-11",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-11",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"is"})," 之后，你使用了引擎不认识的测试名称。测试名称都是小写的。例如，",(0,n.jsx)(s.code,{children:"is none"})," 可以工作，但 ",(0,n.jsx)(s.code,{children:"is None"})," 会给出错误 ",(0,n.jsx)(s.code,{children:"No test named 'None'"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"{% if %}"})," 块或内联 ",(0,n.jsx)(s.code,{children:"if"})," 中，模板引擎只在该部分模板运行时才检查测试名称。如果它没有运行，在条件改变之前不会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-11",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-11",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["对照",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/index.html#comparison",children:"模板函数参考"}),"检查测试名称。常见的测试有 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/defined/index.html",children:(0,n.jsx)(s.code,{children:"defined"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/none/index.html",children:(0,n.jsx)(s.code,{children:"none"})}),"、",(0,n.jsx)(s.code,{children:"number"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/string/index.html",children:(0,n.jsx)(s.code,{children:"string"})}),"、",(0,n.jsx)(s.code,{children:"boolean"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/iterable/index.html",children:(0,n.jsx)(s.code,{children:"iterable"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/mapping/index.html",children:(0,n.jsx)(s.code,{children:"mapping"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/even/index.html",children:(0,n.jsx)(s.code,{children:"even"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/odd/index.html",children:(0,n.jsx)(s.code,{children:"odd"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/eq/index.html",children:(0,n.jsx)(s.code,{children:"eq"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/gt/index.html",children:(0,n.jsx)(s.code,{children:"gt"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/lt/index.html",children:(0,n.jsx)(s.code,{children:"lt"})})," 和 ",(0,n.jsx)(s.code,{children:"in"}),"。像 ",(0,n.jsx)(s.code,{children:"equalto"}),"、",(0,n.jsx)(s.code,{children:"greaterthan"})," 和 ",(0,n.jsx)(s.code,{children:"lessthan"})," 这样的别名也可以使用。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templateassertionerror-no-filter-named-foo"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateAssertionError: 没有名为 'foo' 的过滤器"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateAssertionError: No filter named 'foo'."})," 如果该过滤器位于 ",(0,n.jsx)(s.code,{children:"{% if %}"})," 块或内联 ",(0,n.jsx)(s.code,{children:"if"})," 中，消息会改为 ",(0,n.jsx)(s.code,{children:"TemplateRuntimeError: No filter named 'foo' found."}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-12",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-12",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"|"})," 之后，你使用了引擎不认识的过滤器名称。通常，这是名称拼写错误导致的。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"{% if %}"})," 块或内联 ",(0,n.jsx)(s.code,{children:"if"})," 中，模板引擎只在该部分模板运行时才检查过滤器名称。如果它没有运行，在条件改变之前不会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-12",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-12",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["对照",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"检查过滤器名称。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"其他模板错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他模板错误",children:"#"}),"其他模板错误"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templateerror-invalid-entity-id-sensortemperature"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateError: 实体 ID 'sensor.Temperature' 无效"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateError: Invalid entity ID 'sensor.Temperature'"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-13",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-13",children:"#"}),"说明"]}),`
`,(0,n.jsx)(s.p,{children:"模板中的实体 ID 不是有效的实体 ID，并且没有实体与之匹配。例如，它包含大写字母或空格。实体 ID 只能使用小写字母、数字和下划线，域和名称之间有一个句点。两部分都不能以下划线开头或结尾，并且实体 ID 不能包含连续两个下划线。"}),`
`,(0,n.jsxs)(s.p,{children:["只有在使用点号或方括号表示法（例如 ",(0,n.jsx)(s.code,{children:"states.sensor.Temperature"})," 或 ",(0,n.jsx)(s.code,{children:"states['sensor.Temperature']"}),"），以及使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/state_translated/index.html",children:(0,n.jsx)(s.code,{children:"state_translated"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr_translated/index.html",children:(0,n.jsx)(s.code,{children:"state_attr_translated"})})," 时，才会出现此错误。像 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/states/index.html",children:(0,n.jsx)(s.code,{children:"states"})}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/is_state/index.html",children:(0,n.jsx)(s.code,{children:"is_state"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:(0,n.jsx)(s.code,{children:"state_attr"})})," 这样的函数不会检查实体 ID。如果它们找不到实体，会返回 ",(0,n.jsx)(s.code,{children:"unknown"}),"、",(0,n.jsx)(s.code,{children:"false"})," 或 ",(0,n.jsx)(s.code,{children:"none"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-13",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-13",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["从 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 中复制实体 ID。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templateerror-use-of-states-is-not-supported-in-limited-templates"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateError: 受限模板不支持使用 'states'"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateError: Use of 'states' is not supported in limited templates"}),"。引号中的名称显示你使用了哪个函数。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-14",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-14",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["该模板运行在只支持",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/limited-templates/index.html",children:"受限模板"}),"的地方，例如 ",(0,n.jsx)(s.code,{children:"trigger_variables"}),"、某些触发器选项，或触发器或条件的 ",(0,n.jsx)(s.code,{children:"enabled"})," 选项。有关那里不可用的函数，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/limited-templates/index.html#what-limited-templates-cant-use",children:"受限模板不能使用什么"}),"。有关根据字段的不同还会发生什么，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/limited-templates/index.html#how-you-notice-a-limited-template-error",children:"如何察觉受限模板错误"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["人们最常在 ",(0,n.jsx)(s.code,{children:"trigger_variables"})," 中使用 ",(0,n.jsx)(s.code,{children:"now()"})," 时遇到此问题。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-14",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-14",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["将使用这些函数的部分移到支持完整模板的地方。例如，如果你只需要在自动化的条件或动作中使用该值，请使用 ",(0,n.jsx)(s.code,{children:"variables"})," 而不是 ",(0,n.jsx)(s.code,{children:"trigger_variables"}),"。",(0,n.jsx)(s.code,{children:"variables"})," 支持完整模板，但只在自动化启动之后才会求值。这就是触发器选项本身不能使用它的原因。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"securityerror-access-to-attribute-append-of-list-object-is-unsafe"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"SecurityError: 访问 'list' 对象的 'append' 属性不安全"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"SecurityError: access to attribute 'append' of 'list' object is unsafe."})," 或者，结果为空，模板编辑器将同类消息显示为警告。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-15",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-15",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["模板运行在一个受保护的环境中，不允许修改列表或字典，也不允许访问内部属性。调用 ",(0,n.jsx)(s.code,{children:"append"}),"、",(0,n.jsx)(s.code,{children:"update"})," 或 ",(0,n.jsx)(s.code,{children:"pop"})," 会立即导致此错误。如果你只是读取一个以下划线 ",(0,n.jsx)(s.code,{children:"_"})," 开头的属性，你会得到警告。只有当该值被调用或进一步使用时，才会出现错误。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-15",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-15",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["构建一个新列表，而不是修改现有列表。例如，使用 ",(0,n.jsx)(s.code,{children:"{% set items = items + ['new'] %}"})," 而不是 ",(0,n.jsx)(s.code,{children:"{{ items.append('new') }}"}),"。要在循环中收集值，请使用 ",(0,n.jsx)(s.code,{children:"namespace"}),"："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set ns = namespace(items=[]) %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for name in ['kitchen', 'hall'] %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set ns.items = ns.items + [name] %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ ns.items }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"['kitchen', 'hall']\""})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关构建新列表的其他方法，例如排序或移除元素，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/python-methods/index.html#methods-that-change-a-list",children:"修改列表的方法"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"templateerror-template-output-exceeded-maximum-size-of-262144-characters"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"TemplateError: 模板输出超过 262144 个字符的最大长度"}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["模板编辑器或日志显示错误 ",(0,n.jsx)(s.code,{children:"TemplateError: Template output exceeded maximum size of 262144 characters"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-16",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-16",children:"#"}),"说明"]}),`
`,(0,n.jsx)(s.p,{children:"模板产生了超过 262,144 个字符的文本。Home Assistant 限制了模板结果的大小。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-16",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-16",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"返回更少的数据。例如，将列表过滤为仅包含你需要的实体，或者返回计数而不是完整列表。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"yaml-错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-错误",children:"#"}),"YAML 错误"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{id:"invalid-key-in-yaml"}),`
`,(0,n.jsx)(s.a,{id:"yaml-error-could-not-find-expected-"})]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:'无效键："{"states(\'sensor.temperature\')": None}"'}),`
`,(0,n.jsx)(s.h3,{className:"no_toc",children:"症状"}),`
`,(0,n.jsxs)(s.p,{children:["当 Home Assistant 加载你的 YAML 配置时，它显示错误 ",(0,n.jsx)(s.code,{children:'invalid key: "{"states(\'sensor.temperature\')": None}"'}),"，并附带文件和行号。如果模板以 ",(0,n.jsx)(s.code,{children:"{%"})," 开头，消息会改为 ",(0,n.jsx)(s.code,{children:"found character '%' that cannot start any token"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"说明-17",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明-17",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(s.p,{children:["你的 YAML 文件中包含一个带有未加引号的花括号的模板。如果值以 ",(0,n.jsx)(s.code,{children:"{{"})," 开头，YAML 会将花括号解析为映射，模板最终会成为一个无效的键。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-17",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-17",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"将单行模板用引号包裹，或使用多行块标量："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Correct: quoted"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"value_template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('sensor.temperature') }}\""})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Correct: multi-line"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"value_template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.temperature') }}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["有关完整的引号使用规则，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"后续步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["有关缩小任何模板问题范围的系统化方法，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果错误源于引号或缩进问题，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果错误涉及状态值为文本，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/states/index.html",children:"处理状态"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区很乐意提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和确切的错误信息，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit"})," 上分享。"]}),`
`,(0,n.jsx)(d.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时解释或修复模板。把你的模板和错误信息粘贴进去即可。`})})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Ferrors.md"]={toc:[{id:"未定义值错误",text:"未定义值错误",depth:2},{id:"说明",text:"说明",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"说明-1",text:"说明",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"说明-2",text:"说明",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"说明-3",text:"说明",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"类型错误",text:"类型错误",depth:2},{id:"说明-4",text:"说明",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"说明-5",text:"说明",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"说明-6",text:"说明",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"说明-7",text:"说明",depth:4},{id:"解决方法-7",text:"解决方法",depth:4},{id:"语法错误",text:"语法错误",depth:2},{id:"说明-8",text:"说明",depth:4},{id:"解决方法-8",text:"解决方法",depth:4},{id:"说明-9",text:"说明",depth:4},{id:"解决方法-9",text:"解决方法",depth:4},{id:"说明-10",text:"说明",depth:4},{id:"解决方法-10",text:"解决方法",depth:4},{id:"说明-11",text:"说明",depth:4},{id:"解决方法-11",text:"解决方法",depth:4},{id:"说明-12",text:"说明",depth:4},{id:"解决方法-12",text:"解决方法",depth:4},{id:"其他模板错误",text:"其他模板错误",depth:2},{id:"说明-13",text:"说明",depth:4},{id:"解决方法-13",text:"解决方法",depth:4},{id:"说明-14",text:"说明",depth:4},{id:"解决方法-14",text:"解决方法",depth:4},{id:"说明-15",text:"说明",depth:4},{id:"解决方法-15",text:"解决方法",depth:4},{id:"说明-16",text:"说明",depth:4},{id:"解决方法-16",text:"解决方法",depth:4},{id:"yaml-错误",text:"YAML 错误",depth:2},{id:"说明-17",text:"说明",depth:4},{id:"解决方法-17",text:"解决方法",depth:4},{id:"后续步骤",text:"后续步骤",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"模板错误故障排除",headingTitle:"",frontmatter:{title:"模板错误故障排除",description:"常见的模板错误信息，附通俗易懂的解释和解决方法。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/debugging/"},{title:"调试模板"},{docs:"/docs/templating/types/"},{title:"类型与转换"},{docs:"/template-functions/typeof/"},{title:'"`typeof` 函数"'},{docs:"/template-functions/has_value/"},{title:'"`has_value` 函数"'}],search:!1},description:"常见的模板错误信息，附通俗易懂的解释和解决方法。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);