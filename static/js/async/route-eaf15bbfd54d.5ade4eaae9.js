"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["twy"],{ZSI(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"对列表中的值求和sum",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#对列表中的值求和sum",children:"#"}),"对列表中的值求和：sum"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"sum"})," 过滤器会对列表中的所有值求和并返回总和。你可以选择指定一个 ",(0,n.jsx)(e.code,{children:"attribute"})," 来对每个条目的特定属性求和，还可以指定一个 ",(0,n.jsx)(e.code,{children:"start"})," 值作为求和的起始值。"]}),`
`,(0,n.jsx)(e.p,{children:"每当你需要对来自传感器或实体的数值进行总计时，这都非常有用。例如，你可能想计算多个电表的总能耗、对所有灯光的亮度值求和，或者统计多个传感器检测到的物品总数。它非常适合在过滤链的末尾使用，即在提取数值并将其转换为数字之后。"}),`
`,(0,n.jsxs)(e.h2,{id:"用法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ [10, 20, 30] | sum }}"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"60"})]}),`
`,(0,n.jsxs)(e.h2,{id:"函数签名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,n.jsx)(e.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,n.jsxs)(e.p,{children:["带有 ",(0,n.jsx)(e.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,n.jsxs)(e.p,{children:["不带 ",(0,n.jsx)(e.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,n.jsx)(e.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,n.jsx)(e.strong,{children:"Required"}),"（必需）或 ",(0,n.jsx)(e.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,n.jsxs)(e.p,{children:["最常见的没有默认值的可选参数是 ",(0,n.jsx)(e.code,{children:"default"}),"。",(0,n.jsx)(e.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,n.jsx)(e.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,n.jsx)(e.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,n.jsx)(e.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"如何阅读函数签名"}),`
`,(0,n.jsxs)(e.p,{children:["下面以 ",(0,n.jsx)(e.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"round("})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    value: Any,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    precision: int = 0,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'    method: str = "common",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"    default: Any,"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,n.jsx)(e.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,n.jsx)(e.code,{children:"0"})," 或 ",(0,n.jsx)(e.code,{children:'"unknown"'}),"，而不是 ",(0,n.jsx)(e.code,{children:"Any"})," 这个词。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"= 0"})," 和 ",(0,n.jsx)(e.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,n.jsx)(e.code,{children:"precision"})," 和 ",(0,n.jsx)(e.code,{children:"method"}),"，",(0,n.jsx)(e.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"default"})," 没有 ",(0,n.jsx)(e.code,{children:"="}),"，但参数列表将 ",(0,n.jsx)(e.code,{children:"default"})," 标记为可选。如果省略 ",(0,n.jsx)(e.code,{children:"default"}),"，且 ",(0,n.jsx)(e.code,{children:"round"})," 收到的值不是数字，",(0,n.jsx)(e.code,{children:"round"})," 会引发错误。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,n.jsxs)(e.li,{children:["在签名中，",(0,n.jsx)(e.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,n.jsx)(e.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,n.jsx)(e.code,{children:"value"})," 就是 ",(0,n.jsx)(e.code,{children:"|"})," 之前的值。例如，",(0,n.jsx)(e.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,n.jsx)(e.code,{children:"3.14"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"你会最常看到的类型："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"str"}),"：文本，例如 ",(0,n.jsx)(e.code,{children:'"hello"'})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"int"}),"：整数，例如 ",(0,n.jsx)(e.code,{children:"5"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"float"}),"：小数，例如 ",(0,n.jsx)(e.code,{children:"3.14"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"bool"}),"：",(0,n.jsx)(e.code,{children:"true"})," 或 ",(0,n.jsx)(e.code,{children:"false"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"list"}),"：值列表，例如 ",(0,n.jsx)(e.code,{children:"[1, 2, 3]"}),"。",(0,n.jsx)(e.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"dict"}),"：键值对的集合，例如 ",(0,n.jsx)(e.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"datetime"})," 和 ",(0,n.jsx)(e.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"None"}),"：无值"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"有些签名使用特殊形式："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,n.jsx)(e.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,n.jsx)(e.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,n.jsx)(e.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sum"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    attribute: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" None "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" None"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    start: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"int"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" float "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"int"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" float"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"函数参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(e.p,{children:"以下参数可以提供给此过滤器。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"value"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，必需）：要求和的值列表。条目应为数字。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"attribute"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：如果提供，将从每个条目中提取此属性并求和。适用于对对象列表中的某个属性求和，而无需单独调用 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,n.jsx)(e.code,{children:"map"})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"start"})}),"（",(0,n.jsx)(e.code,{children:"float"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"0"}),"）：求和的起始值。默认为 ",(0,n.jsx)(e.code,{children:"0"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"背景知识",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#背景知识",children:"#"}),"背景知识"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["空列表会返回 ",(0,n.jsx)(e.code,{children:"0"}),"（如果你提供了 ",(0,n.jsx)(e.code,{children:"start"})," 值，则返回该值），而不会引发错误。"]}),`
`,(0,n.jsxs)(e.li,{children:["列表中的每个条目都必须是数字。如果状态或属性可能是字符串，请先通过 ",(0,n.jsx)(e.code,{children:'map("float")'})," 或 ",(0,n.jsx)(e.code,{children:'map("int")'})," 进行转换。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"使用-attribute-求和",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-attribute-求和",children:"#"}),"使用 attribute 求和"]}),`
`,(0,n.jsxs)(e.p,{children:["与其使用 ",(0,n.jsx)(e.code,{children:"map(attribute=...)"})," 再 followed by ",(0,n.jsx)(e.code,{children:"sum"}),"，你可以直接将属性名称传递给 ",(0,n.jsx)(e.code,{children:"sum"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" items "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [{"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"a"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"value"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 10}, {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"b"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"value"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 20}] %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ items | sum(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"value"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"30"})]}),`
`,(0,n.jsxs)(e.h2,{id:"使用起始值求和",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用起始值求和",children:"#"}),"使用起始值求和"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"start"})," 参数为总和添加一个偏移量。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ [10, 20, 30] | sum(start"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"100) }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"160"})]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"计算多个电表的总能耗",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算多个电表的总能耗",children:"#"}),"计算多个电表的总能耗"]}),`
`,(0,n.jsx)(e.p,{children:"对多个能量传感器的状态值求和。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.energy_meters"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"float"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sum"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | round(2)"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"float"}),"）：",(0,n.jsx)(e.code,{children:"47.83"})]}),`
`,(0,n.jsxs)(e.h3,{id:"计算所有已开启灯光的总亮度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算所有已开启灯光的总亮度",children:"#"}),"计算所有已开启灯光的总亮度"]}),`
`,(0,n.jsx)(e.p,{children:"对所有活动灯光的亮度属性求和。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.home_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | selectattr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"eq"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"attributes.brightness"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sum"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"integer"}),"）：",(0,n.jsx)(e.code,{children:"447"})]}),`
`,(0,n.jsxs)(e.h3,{id:"计算每日总费用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算每日总费用",children:"#"}),"计算每日总费用"]}),`
`,(0,n.jsx)(e.p,{children:"将每个传感器的消耗量乘以费率并对结果求和。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Total energy cost"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" rate "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" 0.25 %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.energy_meters"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"float"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sum"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | multiply(rate)"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | round(2)"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"float"}),"）：",(0,n.jsx)(e.code,{children:"11.96"})]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关模板函数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/average/index.html",children:"平均值（算术平均）：average"})," - 计算一组数值的算术平均值。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/min/index.html",children:"最小值：min"})," - 返回一组值中的最小值。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/max/index.html",children:"最大值：max"})," - 返回一组值中的最大值。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:"转换列表项：map"})," - 对列表中的每个项目应用过滤器，或从每个项目中提取属性。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(c,{...s})}):c(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fsum.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"背景知识",text:"背景知识",depth:2},{id:"使用-attribute-求和",text:"使用 attribute 求和",depth:2},{id:"使用起始值求和",text:"使用起始值求和",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"计算多个电表的总能耗",text:"计算多个电表的总能耗",depth:3},{id:"计算所有已开启灯光的总亮度",text:"计算所有已开启灯光的总亮度",depth:3},{id:"计算每日总费用",text:"计算每日总费用",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"对列表中的值求和：sum",headingTitle:"对列表中的值求和：sum",frontmatter:{title:"对列表中的值求和：sum",function_name:"sum",description:"对列表中的所有值求和，支持可选的属性提取和起始值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter"],category:"collection",return_type:"number",limited:!0,since:.7,related_functions:["average","min","max","map"],search:!1},description:"对列表中的所有值求和，支持可选的属性提取和起始值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);