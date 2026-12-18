"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kne"],{E3i(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"检查值是否包含另一个值contains",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查值是否包含另一个值contains",children:"#"}),"检查值是否包含另一个值：contains"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"contains"})," 模板函数用于检查一个值是否存在于另一个值之中。它适用于字符串（子串搜索）、列表（成员检查）和字典（键查找）。其底层使用 Python 的 ",(0,r.jsx)(e.code,{children:"in"})," 运算符。"]}),`
`,(0,r.jsx)(e.p,{children:'当您需要检查某个传感器的值是否包含特定词语、某个列表是否包含特定条目，或者某个字典是否具有某个键时，这个函数非常有用。例如，您可能想检查天气状况字符串是否包含 "rain"、活动设备列表中是否包含某个特定设备，或者筛选状态中包含特定子串的实体。'}),`
`,(0,r.jsxs)(e.h2,{id:"用法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"hello world"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" | contains("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"world"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"boolean"}),"）：",(0,r.jsx)(e.code,{children:"true"})]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为测试"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "hello world"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" is"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" contains("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"world"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  Found it"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:"Found it"})]}),`
`,(0,r.jsxs)(e.h2,{id:"函数签名",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,r.jsx)(e.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,r.jsxs)(e.p,{children:["带有 ",(0,r.jsx)(e.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,r.jsxs)(e.p,{children:["不带 ",(0,r.jsx)(e.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,r.jsx)(e.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,r.jsx)(e.strong,{children:"Required"}),"（必需）或 ",(0,r.jsx)(e.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,r.jsxs)(e.p,{children:["最常见的没有默认值的可选参数是 ",(0,r.jsx)(e.code,{children:"default"}),"。",(0,r.jsx)(e.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,r.jsx)(e.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,r.jsx)(e.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,r.jsx)(e.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"如何阅读函数签名"}),`
`,(0,r.jsxs)(e.p,{children:["下面以 ",(0,r.jsx)(e.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"round("})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    value: Any,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    precision: int = 0,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    method: str = "common",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"    default: Any,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,r.jsxs)(e.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,r.jsx)(e.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,r.jsx)(e.code,{children:"0"})," 或 ",(0,r.jsx)(e.code,{children:'"unknown"'}),"，而不是 ",(0,r.jsx)(e.code,{children:"Any"})," 这个词。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"= 0"})," 和 ",(0,r.jsx)(e.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,r.jsx)(e.code,{children:"precision"})," 和 ",(0,r.jsx)(e.code,{children:"method"}),"，",(0,r.jsx)(e.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"default"})," 没有 ",(0,r.jsx)(e.code,{children:"="}),"，但参数列表将 ",(0,r.jsx)(e.code,{children:"default"})," 标记为可选。如果省略 ",(0,r.jsx)(e.code,{children:"default"}),"，且 ",(0,r.jsx)(e.code,{children:"round"})," 收到的值不是数字，",(0,r.jsx)(e.code,{children:"round"})," 会引发错误。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,r.jsxs)(e.li,{children:["在签名中，",(0,r.jsx)(e.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,r.jsx)(e.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,r.jsx)(e.code,{children:"value"})," 就是 ",(0,r.jsx)(e.code,{children:"|"})," 之前的值。例如，",(0,r.jsx)(e.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,r.jsx)(e.code,{children:"3.14"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"你会最常看到的类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"str"}),"：文本，例如 ",(0,r.jsx)(e.code,{children:'"hello"'})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"int"}),"：整数，例如 ",(0,r.jsx)(e.code,{children:"5"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"float"}),"：小数，例如 ",(0,r.jsx)(e.code,{children:"3.14"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"bool"}),"：",(0,r.jsx)(e.code,{children:"true"})," 或 ",(0,r.jsx)(e.code,{children:"false"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"list"}),"：值列表，例如 ",(0,r.jsx)(e.code,{children:"[1, 2, 3]"}),"。",(0,r.jsx)(e.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"dict"}),"：键值对的集合，例如 ",(0,r.jsx)(e.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"datetime"})," 和 ",(0,r.jsx)(e.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"None"}),"：无值"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"有些签名使用特殊形式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,r.jsx)(e.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,r.jsx)(e.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,r.jsx)(e.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"contains"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" list"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" dict"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    item: Any,"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"bool"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"函数参数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(e.p,{children:"以下参数可以提供给此函数。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"value"})}),"（",(0,r.jsx)(e.code,{children:"any"}),"，必需）：要在其中搜索的值。可以是字符串（检查子串）、列表（检查成员）或字典（检查键）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"item"})}),"（",(0,r.jsx)(e.code,{children:"any"}),"，必需）：要在第一个值中搜索的值。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"不同的容器类型",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不同的容器类型",children:"#"}),"不同的容器类型"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"contains"})," 函数会根据被搜索值的类型进行调整。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"适用于字符串、列表和字典"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"String: {{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"automation running"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" | contains("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"running"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"List: {{ [1, 2, 3] | contains(2) }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"Dict: {{ {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"test"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"} | contains("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"String: true"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"List: true"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Dict: true"})})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"作为测试配合-select-使用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#作为测试配合-select-使用",children:"#"}),"作为测试配合 select 使用"]}),`
`,(0,r.jsxs)(e.p,{children:["将 ",(0,r.jsx)(e.code,{children:"contains"})," 作为测试来筛选值列表。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:'筛选包含 "rain" 的字符串'})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sunny"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"rainy day"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cloudy"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light rain"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"contains"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"rain"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"list"}),"）：",(0,r.jsx)(e.code,{children:"['rainy day', 'light rain']"})]}),`
`,(0,r.jsxs)(e.h2,{id:"需要了解的事项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要了解的事项",children:"#"}),"需要了解的事项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["对于字典，此函数检查的是键而不是值。如果需要匹配值，请使用 ",(0,r.jsx)(e.code,{children:"value in my_dict.values()"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["字符串匹配区分大小写。可以先通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/lower/index.html",children:(0,r.jsx)(e.code,{children:"| lower"})})," 管道处理，使其不区分大小写。"]}),`
`,(0,r.jsxs)(e.li,{children:["与作为测试使用的 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/in_test/index.html",children:(0,r.jsx)(e.code,{children:"in"})})," 不同，这里的参数顺序是容器在前，条目在后。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(e.h3,{id:"检查天气状况是否包含雨",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查天气状况是否包含雨",children:"#"}),"检查天气状况是否包含雨"]}),`
`,(0,r.jsx)(e.p,{children:"测试天气状态，以决定是否发送带伞提醒。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"weather.home"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | contains("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"rain"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  Don't forget your umbrella!"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  No rain expected"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"string"}),"）：",(0,r.jsx)(e.code,{children:"Don't forget your umbrella!"})]}),`
`,(0,r.jsxs)(e.h3,{id:"按状态内容筛选实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按状态内容筛选实体",children:"#"}),"按状态内容筛选实体"]}),`
`,(0,r.jsx)(e.p,{children:"查找状态中包含特定关键词的所有传感器。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"查找在线条目"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"online"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"offline"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"online - active"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"standby"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"contains"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"online"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"list"}),"）：",(0,r.jsx)(e.code,{children:"['online', 'online - active']"})]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关模板函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:"检查实体是否有值：has_value"})," - 测试实体是否存在并具有有效状态（不是 unavailable 或 unknown）。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/iif/index.html",children:"立即 if（三元表达式）：iif"})," - 在单个表达式中实现基本 if/else 逻辑的简写方式。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(c,{...s})}):c(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fcontains.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"不同的容器类型",text:"不同的容器类型",depth:2},{id:"作为测试配合-select-使用",text:"作为测试配合 select 使用",depth:2},{id:"需要了解的事项",text:"需要了解的事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"检查天气状况是否包含雨",text:"检查天气状况是否包含雨",depth:3},{id:"按状态内容筛选实体",text:"按状态内容筛选实体",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"检查值是否包含另一个值：contains",headingTitle:"检查值是否包含另一个值：contains",frontmatter:{title:"检查值是否包含另一个值：contains",function_name:"contains",description:"测试一个值是否包含另一个值。适用于字符串、列表和字典。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter","test"],category:"functional",return_type:"boolean",limited:!0,since:2024.3,related_functions:["has_value","iif"],search:!1},description:"测试一个值是否包含另一个值。适用于字符串、列表和字典。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);