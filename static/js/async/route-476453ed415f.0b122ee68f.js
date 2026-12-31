"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vdz"],{jV(s,e,n){n.N(e);var i=n.r("X1"),l=n.r("l");function r(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...l.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"类型与类型转换",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#类型与类型转换",children:"#"}),"类型与类型转换"]}),`
`,(0,i.jsxs)(e.p,{children:["模板会处理多种类型的值：文本、数字、列表以及其他一些类型。每一种都称为一个",(0,i.jsx)(e.strong,{children:"类型"}),"，了解你手上的值是什么类型很重要，因为大多数操作只适用于特定类型。在文本上做数学运算，或者对可迭代对象（iterable）进行计数，在转换之前都会给你带来意想不到的结果。"]}),`
`,(0,i.jsx)(e.p,{children:"本页将介绍你会遇到的各种类型、它们之间如何交互，以及何时需要在它们之间进行转换。"}),`
`,(0,i.jsxs)(e.h2,{id:"你会遇到的各种类型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你会遇到的各种类型",children:"#"}),"你会遇到的各种类型"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"文本"}),"（",(0,i.jsx)(e.code,{children:"str"})," 或 ",(0,i.jsx)(e.code,{children:"string"}),"）：一段文本，用单引号或双引号书写。Home Assistant 中每个实体的状态都以文本形式存储。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"整数"}),"（",(0,i.jsx)(e.code,{children:"int"})," 或 ",(0,i.jsx)(e.code,{children:"integer"}),"）：不带小数点的整数。例如：",(0,i.jsx)(e.code,{children:"0"}),"、",(0,i.jsx)(e.code,{children:"42"}),"、",(0,i.jsx)(e.code,{children:"-7"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"浮点数"}),"（",(0,i.jsx)(e.code,{children:"float"}),"）：带小数点的数字。例如：",(0,i.jsx)(e.code,{children:"3.14"}),"、",(0,i.jsx)(e.code,{children:"-0.5"}),"、",(0,i.jsx)(e.code,{children:"22.0"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"布尔值"}),"（",(0,i.jsx)(e.code,{children:"bool"})," 或 ",(0,i.jsx)(e.code,{children:"boolean"}),"）：",(0,i.jsx)(e.code,{children:"True"})," 或 ",(0,i.jsx)(e.code,{children:"False"}),"。用于回答是或否的问题。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"None"}),"（",(0,i.jsx)(e.code,{children:"NoneType"})," 或 ",(0,i.jsx)(e.code,{children:"None"}),"）：值的缺失。当某个东西不存在时返回。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"列表"}),"（List）：一组有序的值，用方括号书写。例如：",(0,i.jsx)(e.code,{children:"[1, 2, 3]"})," 或 ",(0,i.jsx)(e.code,{children:"['kitchen', 'bedroom']"}),"。也称为数组（array）或序列（sequence）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"字典"}),"（",(0,i.jsx)(e.code,{children:"dict"}),"）：一组键/值对，用花括号书写。例如：",(0,i.jsx)(e.code,{children:"{'temp': 22, 'humidity': 54}"}),"。也称为映射（map 或 mapping）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"可迭代对象"}),"（Iterable）：可以",(0,i.jsx)(e.strong,{children:"一次性"}),"遍历的值序列。也称为生成器（generator）。像 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(e.code,{children:"map"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/select/index.html",children:(0,i.jsx)(e.code,{children:"select"})})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})})," 这样的过滤器会返回可迭代对象。在将其转换为列表之前，你无法对它们计数、索引或使用两次。详细内容见",(0,i.jsx)(e.a,{href:"#iterables-look-like-lists-but-are-not",children:"下文"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日期时间"}),"（Datetime）：带有日期、时间和时区的某一时刻。由 ",(0,i.jsx)(e.code,{children:"now()"})," 和状态上的 ",(0,i.jsx)(e.code,{children:"last_changed"})," 属性返回。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"为什么类型很重要",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么类型很重要",children:"#"}),"为什么类型很重要"]}),`
`,(0,i.jsx)(e.p,{children:"大多数函数和运算符只适用于特定类型。以下是一些例子："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["数学运算符（",(0,i.jsx)(e.code,{children:"+"}),"、",(0,i.jsx)(e.code,{children:"-"}),"、",(0,i.jsx)(e.code,{children:"*"}),"、",(0,i.jsx)(e.code,{children:"/"}),"）需要",(0,i.jsx)(e.strong,{children:"数字"}),"。对文本使用它们会失败。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"| count"})," 或 ",(0,i.jsx)(e.code,{children:"| length"})," 需要",(0,i.jsx)(e.strong,{children:"列表"}),"或类似的可计数对象。它不能用于可迭代对象。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用 ",(0,i.jsx)(e.code,{children:"<"}),"、",(0,i.jsx)(e.code,{children:">"})," 对数字进行比较是正确的，但对文本则是按字母顺序比较（",(0,i.jsx)(e.code,{children:"'6' > '10'"})," 为 ",(0,i.jsx)(e.code,{children:"True"}),"，因为 ",(0,i.jsx)(e.code,{children:"'6'"})," 排在 ",(0,i.jsx)(e.code,{children:"'1'"})," 之后）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"in"})," 运算符可用于列表、文本和字典，但对每种类型的行为都不同。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"当模板产生意外结果时，通常首先要检查的就是所涉及值的类型。"}),`
`,(0,i.jsxs)(e.h2,{id:"每个状态都是文本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每个状态都是文本",children:"#"}),"每个状态都是文本"]}),`
`,(0,i.jsxs)(e.p,{children:["这是 Home Assistant 模板中最重要的类型事实：",(0,i.jsx)(e.strong,{children:"每个实体状态都以文本形式存储"}),"。即使传感器看起来报告的是数字，",(0,i.jsx)(e.code,{children:"states('sensor.temperature')"})," 返回的也是文本 ",(0,i.jsx)(e.code,{children:"'22.5'"}),"，而不是数字 ",(0,i.jsx)(e.code,{children:"22.5"}),"。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ states('sensor.temperature') | typeof }}\""})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "str"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["这就是为什么你在模板示例中到处都能看到 ",(0,i.jsx)(e.code,{children:"| float(0)"})," 或 ",(0,i.jsx)(e.code,{children:"| int(0)"}),"。在进行数学运算、数值比较或求平均值之前，你必须先把它们转换为数字。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# This looks like math but is text concatenation #}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.a') + states('sensor.b') }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.518.5"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# This does real math #}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.a') | float(0) + states('sensor.b') | float(0) }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "41.0"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在类型之间转换",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在类型之间转换",children:"#"}),"在类型之间转换"]}),`
`,(0,i.jsx)(e.p,{children:"每种类型都有一个对应的过滤器（和函数）来将值转换为该类型："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,i.jsx)(e.code,{children:"| float(default)"})}),"：转换为小数。如果值无法转换，则使用默认值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,i.jsx)(e.code,{children:"| int(default)"})}),"：转换为整数。小数部分会被舍弃。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/string/index.html",children:(0,i.jsx)(e.code,{children:"| string"})}),"：将任何内容转换为文本。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/bool/index.html",children:(0,i.jsx)(e.code,{children:"| bool(default)"})}),"：转换为 ",(0,i.jsx)(e.code,{children:"True"})," 或 ",(0,i.jsx)(e.code,{children:"False"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/list/index.html",children:(0,i.jsx)(e.code,{children:"| list"})}),"：将可迭代对象具体化为列表。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,i.jsx)(e.code,{children:"float"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,i.jsx)(e.code,{children:"int"})})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/bool/index.html",children:(0,i.jsx)(e.code,{children:"bool"})})," 的 ",(0,i.jsx)(e.code,{children:"default"})," 参数是转换失败时使用的后备值（例如，报告 ",(0,i.jsx)(e.code,{children:"unavailable"})," 的传感器）。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "3.14" | float(0) }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "seven" | float(0) }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "42" | int(0) }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 3.7 | int }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 1 | string }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "yes" | bool }}'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  3.14"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  0.0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  42"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  3"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  1"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"经验法则："}),"每当你读取一个状态并需要对其进行数学运算时，请加上 ",(0,i.jsx)(e.code,{children:"| float(0)"})," 或 ",(0,i.jsx)(e.code,{children:"| int(0)"})," 并提供合理的后备值。"]}),`
`,(0,i.jsxs)(e.h2,{id:"可迭代对象看起来像列表但不是列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可迭代对象看起来像列表但不是列表",children:"#"}),"可迭代对象看起来像列表，但不是列表"]}),`
`,(0,i.jsx)(e.p,{children:"有些过滤器返回的是可迭代对象而不是列表。可迭代对象是一种惰性序列。当你遍历它时，它会一次给你一个值，但它不是列表。你无法对它计数、索引或使用两次。"}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 中返回可迭代对象的过滤器有："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(e.code,{children:"map"})})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/select/index.html",children:(0,i.jsx)(e.code,{children:"select"})})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/reject/index.html",children:(0,i.jsx)(e.code,{children:"reject"})})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:(0,i.jsx)(e.code,{children:"rejectattr"})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果你尝试直接对可迭代对象计数，会得到一个错误："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# This fails #}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states.light | selectattr('state', 'eq', 'on') | count }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"Error: object of type 'generator' has no len()\""})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["解决方法是先加上 ",(0,i.jsx)(e.code,{children:"| list"}),"，将可迭代对象转换为列表："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# This works #}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你会在 Home Assistant 模板中到处看到过滤器链末尾的 ",(0,i.jsx)(e.code,{children:"| list"}),"。它不是可有可无的装饰，而是让结果可计数、可排序、可复用的关键步骤。一个好习惯：如果你要将 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(e.code,{children:"map"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/select/index.html",children:(0,i.jsx)(e.code,{children:"select"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/reject/index.html",children:(0,i.jsx)(e.code,{children:"reject"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})})," 或 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:(0,i.jsx)(e.code,{children:"rejectattr"})})," 的结果输入到任何需要列表的地方，请加上 ",(0,i.jsx)(e.code,{children:"| list"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"从列表和字典中获取元素",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从列表和字典中获取元素",children:"#"}),"从列表和字典中获取元素"]}),`
`,(0,i.jsx)(e.p,{children:"集合提供了多种方式来访问其中的元素。"}),`
`,(0,i.jsxs)(e.h3,{id:"从列表中获取",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从列表中获取",children:"#"}),"从列表中获取"]}),`
`,(0,i.jsxs)(e.p,{children:["使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/first/index.html",children:(0,i.jsx)(e.code,{children:"first"})})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/last/index.html",children:(0,i.jsx)(e.code,{children:"last"})})," 过滤器获取首尾元素，或使用带索引的方括号访问特定位置。索引从 ",(0,i.jsx)(e.code,{children:"0"})," 开始，负数从末尾开始计数。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set rooms = ['kitchen', 'bedroom', 'garage'] %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First:    {{ rooms | first }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Last:     {{ rooms | last }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index 0:  {{ rooms[0] }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index 1:  {{ rooms[1] }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index -1: {{ rooms[-1] }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First:    kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Last:     garage"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index 0:  kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index 1:  bedroom"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Index -1: garage"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从字典中获取",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从字典中获取",children:"#"}),"从字典中获取"]}),`
`,(0,i.jsxs)(e.p,{children:["字典支持两种读取值的方式：方括号表示法（",(0,i.jsx)(e.code,{children:"data['key']"}),"）和点表示法（",(0,i.jsx)(e.code,{children:"data.key"}),"）。两者通常都可以使用。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set data = {'temp': 22.5, 'humidity': 54} %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bracket: {{ data['temp'] }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Dot:     {{ data.temp }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bracket: 22.5"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Dot:     22.5"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"当键名可能与字典方法冲突时，请使用方括号表示法。"}),"如果某个键名为 ",(0,i.jsx)(e.code,{children:"values"}),"、",(0,i.jsx)(e.code,{children:"keys"}),"、",(0,i.jsx)(e.code,{children:"items"}),"、",(0,i.jsx)(e.code,{children:"get"})," 或任何其他内置字典方法，点表示法会返回该方法而不是你的值。这在处理 API 响应时很常见。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set response = {'status': 'ok', 'values': [1, 2, 3]} %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ response['values'] }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "[1, 2, 3]"'})]})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"拿不准时，就使用方括号表示法。它总是优先查找字典中的值。"}),`
`,(0,i.jsxs)(e.h2,{id:"检查你拥有的是什么类型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查你拥有的是什么类型",children:"#"}),"检查你拥有的是什么类型"]}),`
`,(0,i.jsxs)(e.p,{children:["当你不确定某个值是什么类型时，可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/typeof/index.html",children:(0,i.jsx)(e.code,{children:"typeof"})})," 来检查它："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 42 | typeof }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 3.14 | typeof }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "hello" | typeof }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ [1, 2, 3] | typeof }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ {"a": 1} | typeof }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ None | typeof }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  int"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  float"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  str"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  list"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  dict"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  NoneType"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你得到的名称是 Python 类型名称：",(0,i.jsx)(e.code,{children:"str"})," 表示文本，",(0,i.jsx)(e.code,{children:"int"})," 表示整数，",(0,i.jsx)(e.code,{children:"float"})," 表示小数，",(0,i.jsx)(e.code,{children:"bool"})," 表示布尔值，",(0,i.jsx)(e.code,{children:"list"}),"、",(0,i.jsx)(e.code,{children:"dict"}),"、",(0,i.jsx)(e.code,{children:"NoneType"})," 表示 ",(0,i.jsx)(e.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用测试来测试类型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用测试来测试类型",children:"#"}),"使用测试来测试类型"]}),`
`,(0,i.jsxs)(e.p,{children:["测试（test）让你可以在 ",(0,i.jsxs)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#conditions-with-if",children:[(0,i.jsx)(e.code,{children:"if"})," 条件"]}),"中检查类型，而无需调用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/typeof/index.html",children:(0,i.jsx)(e.code,{children:"typeof"})}),"："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 42 is number }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "hello" is string }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ [1, 2, 3] is iterable }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ {"a": 1} is mapping }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ None is none }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ [1, 2, 3] is list }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "hello" is iterable }}'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "hello" is list }}'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  False"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"iterable"})," 测试对任何可以遍历的内容都为真，包括文本、列表和字典。要检查是否为列表，请使用 ",(0,i.jsx)(e.code,{children:"list"})," 测试。要检查是否为集合（set）或元组（tuple），请使用 ",(0,i.jsx)(e.code,{children:"set"})," 或 ",(0,i.jsx)(e.code,{children:"tuple"})," 测试。"]}),`
`,(0,i.jsxs)(e.p,{children:["有用的类型测试：",(0,i.jsx)(e.code,{children:"number"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/string/index.html",children:(0,i.jsx)(e.code,{children:"string"})}),"、",(0,i.jsx)(e.code,{children:"boolean"}),"、",(0,i.jsx)(e.code,{children:"integer"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,i.jsx)(e.code,{children:"float"})}),"、",(0,i.jsx)(e.code,{children:"list"}),"、",(0,i.jsx)(e.code,{children:"set"}),"、",(0,i.jsx)(e.code,{children:"tuple"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/iterable/index.html",children:(0,i.jsx)(e.code,{children:"iterable"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/mapping/index.html",children:(0,i.jsx)(e.code,{children:"mapping"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/none/index.html",children:(0,i.jsx)(e.code,{children:"none"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/defined/index.html",children:(0,i.jsx)(e.code,{children:"defined"})}),"。完整列表请参阅参考文档中的",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/index.html#comparison",children:"比较"}),"类别。"]}),`
`,(0,i.jsxs)(e.h2,{id:"我的模板返回什么类型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的模板返回什么类型",children:"#"}),"我的模板返回什么类型？"]}),`
`,(0,i.jsx)(e.p,{children:"在模板内部，每个值都有自己的类型。然而，模板的最终结果最初是文本。在大多数情况下，在 Home Assistant 使用结果之前，它会去除开头和结尾的空格和换行符，并将结果转换为它看起来像的类型："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["整数（如 ",(0,i.jsx)(e.code,{children:"42"}),"）会变成整数。带小数点的数字（如 ",(0,i.jsx)(e.code,{children:"22.5"}),"）会变成浮点数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"True"})," 和 ",(0,i.jsx)(e.code,{children:"False"})," 会变成布尔值，",(0,i.jsx)(e.code,{children:"None"})," 会变成 ",(0,i.jsx)(e.code,{children:"None"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["列表、字典、集合或元组（如 ",(0,i.jsx)(e.code,{children:"[1, 2, 3]"})," 或 ",(0,i.jsx)(e.code,{children:"{'temp': 22}"}),"）会变成相应的类型。"]}),`
`,(0,i.jsx)(e.li,{children:"其他所有内容都保持为文本。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"有些结果看起来像数字或布尔值，但保持为文本："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["带前导零的数字，例如像 ",(0,i.jsx)(e.code,{children:"01234"})," 这样的邮政编码"]}),`
`,(0,i.jsxs)(e.li,{children:["科学计数法表示的数字，例如 ",(0,i.jsx)(e.code,{children:"1e5"})]}),`
`,(0,i.jsxs)(e.li,{children:["小写的 ",(0,i.jsx)(e.code,{children:"true"}),"、",(0,i.jsx)(e.code,{children:"false"})," 和 ",(0,i.jsx)(e.code,{children:"none"})]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["数字之间带逗号的文本（如 ",(0,i.jsx)(e.code,{children:"22, 54"}),"）不会保持为文本。它会变成一个元组，例如 ",(0,i.jsx)(e.code,{children:"(22, 54)"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["这就是为什么返回传感器状态的模板可以显示为数字，即使该状态在模板内部是文本。在模板编辑器中，",(0,i.jsx)(e.strong,{children:"结果类型"}),"（Result type）会显示此转换后的类型。要检查模板内部某个值的类型，请使用 ",(0,i.jsx)(e.a,{href:"#checking-what-type-you-have",children:(0,i.jsx)(e.code,{children:"typeof"})}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"常见的类型错误",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见的类型错误",children:"#"}),"常见的类型错误"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:["在没有 ",(0,i.jsx)(e.code,{children:"| float(0)"})," 的情况下对传感器状态进行数学运算"]}),"。请务必先转换。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"将文本与数字进行比较"}),"。",(0,i.jsx)(e.code,{children:"states('sensor.temp') < 20"})," 是在将文本与数字进行比较。请务必先使用 ",(0,i.jsx)(e.code,{children:"| float(0)"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:["对文本使用 ",(0,i.jsx)(e.code,{children:"<"})," 或 ",(0,i.jsx)(e.code,{children:">"})]}),"。文本是按字母顺序比较的，对于数字来说这很少是你想要的结果。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:["在 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(e.code,{children:"map"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/select/index.html",children:(0,i.jsx)(e.code,{children:"select"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/reject/index.html",children:(0,i.jsx)(e.code,{children:"reject"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(e.code,{children:"selectattr"})}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:(0,i.jsx)(e.code,{children:"rejectattr"})})," 之后忘记 ",(0,i.jsx)(e.code,{children:"| list"})]}),"。结果是可迭代对象而不是列表，因此 ",(0,i.jsx)(e.code,{children:"| count"})," 和 ",(0,i.jsx)(e.code,{children:"| length"})," 会失败。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsxs)(e.strong,{children:["期望 ",(0,i.jsx)(e.code,{children:"None"})," 或 ",(0,i.jsx)(e.code,{children:"unknown"})," 是数字"]}),"。两者都会破坏数学运算。请使用后备值。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"后续步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["有关实际调试，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["有关处理状态的更多信息，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/states/index.html",children:"处理状态"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["有关使用这些转换的示例，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"。"]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...l.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(r,{...s})}):r(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Ftypes.md"]={toc:[{id:"你会遇到的各种类型",text:"你会遇到的各种类型",depth:2},{id:"为什么类型很重要",text:"为什么类型很重要",depth:2},{id:"每个状态都是文本",text:"每个状态都是文本",depth:2},{id:"在类型之间转换",text:"在类型之间转换",depth:2},{id:"可迭代对象看起来像列表但不是列表",text:"可迭代对象看起来像列表，但不是列表",depth:2},{id:"从列表和字典中获取元素",text:"从列表和字典中获取元素",depth:2},{id:"从列表中获取",text:"从列表中获取",depth:3},{id:"从字典中获取",text:"从字典中获取",depth:3},{id:"检查你拥有的是什么类型",text:"检查你拥有的是什么类型",depth:2},{id:"使用测试来测试类型",text:"使用测试来测试类型",depth:2},{id:"我的模板返回什么类型",text:"我的模板返回什么类型？",depth:2},{id:"常见的类型错误",text:"常见的类型错误",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"类型与类型转换",headingTitle:"类型与类型转换",frontmatter:{title:"类型与类型转换",description:"了解模板中的数据类型以及如何在它们之间进行转换。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/float/"},{title:'"`float` 过滤器"'},{docs:"/template-functions/int/"},{title:'"`int` 过滤器"'},{docs:"/template-functions/list/"},{title:'"`list` 过滤器"'},{docs:"/template-functions/typeof/"},{title:'"`typeof` 函数"'},{docs:"/docs/templating/debugging/"},{title:"调试模板"}],search:!1},description:"了解模板中的数据类型以及如何在它们之间进行转换。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);