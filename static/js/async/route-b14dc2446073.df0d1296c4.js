"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[56],{is(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"合并字典combine",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#合并字典combine",children:"#"}),"合并字典：combine"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"combine"})," 模板函数将多个字典合并为一个字典。当同一个键出现在多个字典中时，最后一个字典中的值会生效。这样，你就可以通过组合较小的片段来构建复杂的数据结构。"]}),`
`,(0,n.jsxs)(e.p,{children:["当你需要将来自多个来源的数据汇总到一个字典中时，这很有用。例如，你可能想将默认设置与覆盖值组合起来，将多个 实体 的属性合并到一个负载中，或从多个部分构建通知数据字典。可选的 ",(0,n.jsx)(e.code,{children:"recursive"})," 参数可启用深度合并，此时会合并嵌套字典，而不是替换它们，这在处理深层结构化数据时很有帮助。"]}),`
`,(0,n.jsxs)(e.h2,{id:"用法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ combine({"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"a"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 1}, {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"b"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 2}, {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"c"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 3}) }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"dict"}),"）：",(0,n.jsx)(e.code,{children:"{'a': 1, 'b': 2, 'c': 3}"})]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"a"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 1} | combine({"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"b"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 2}) }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"dict"}),"）：",(0,n.jsx)(e.code,{children:"{'a': 1, 'b': 2}"})]}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"combine"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    *"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"args: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"dict"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    recursive: bool "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"dict"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"函数参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(e.p,{children:"可以为此函数提供以下参数。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"args"})}),"（",(0,n.jsx)(e.code,{children:"map"}),"，必需）：One or more dictionaries to merge. When keys overlap, later dictionaries take precedence."]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"recursive"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"false"}),"）：If ",(0,n.jsx)(e.code,{children:"true"}),", nested dictionaries are merged recursively instead of being replaced. Defaults to ",(0,n.jsx)(e.code,{children:"false"}),"."]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"键重叠行为",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键重叠行为",children:"#"}),"键重叠行为"]}),`
`,(0,n.jsx)(e.p,{children:"当同一个键出现在多个字典中时，最后一个字典中的值会生效。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ combine({"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"color"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"red"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"size"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"large"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}, {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"color"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"blue"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}) }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"dict"}),"）：",(0,n.jsx)(e.code,{children:"{'color': 'blue', 'size': 'large'}"})]}),`
`,(0,n.jsxs)(e.h2,{id:"递归合并",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#递归合并",children:"#"}),"递归合并"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"recursive=true"})," 时，嵌套字典会合并在一起，而不是一个替换另一个。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  combine("})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"settings"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"brightness"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 100, "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"color"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"warm"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}},"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"settings"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"color"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cool"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"auto"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}},"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    recursive="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  )"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"dict"}),"）：",(0,n.jsx)(e.code,{children:"{'settings': {'brightness': 100, 'color': 'cool', 'mode': 'auto'}}"})]}),`
`,(0,n.jsxs)(e.h2,{id:"须知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"当同一个键出现在多个字典中时，较后字典中的值会生效。"}),`
`,(0,n.jsxs)(e.li,{children:["如果不使用 ",(0,n.jsx)(e.code,{children:"recursive=true"}),"，嵌套字典会被直接替换，而不是合并。"]}),`
`,(0,n.jsx)(e.li,{children:"原始字典不会被修改；会返回一个新字典。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"构建通知负载",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#构建通知负载",children:"#"}),"构建通知负载"]}),`
`,(0,n.jsx)(e.p,{children:"将默认通知设置与动态内容组合起来。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          combine("})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            {"title": "Home Assistant", "priority": "normal"},'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            {"message": "Front door is " ~ states("binary_sensor.front_door")}'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          )"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        }}"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"将设置与覆盖值合并",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将设置与覆盖值合并",children:"#"}),"将设置与覆盖值合并"]}),`
`,(0,n.jsx)(e.p,{children:"从默认设置开始，并覆盖特定值。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" defaults "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"mode"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"auto"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"brightness"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 128, "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"color_temp"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 300} %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" overrides "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"brightness"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:": 255} %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ combine(defaults, overrides) }}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"dict"}),"）：",(0,n.jsx)(e.code,{children:"{'mode': 'auto', 'brightness': 255, 'color_temp': 300}"})]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关模板函数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/to_json/index.html",children:"序列化为 JSON：to_json"})," - 将一个值序列化为 JSON 字符串。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/from_json/index.html",children:"解析 JSON 字符串：from_json"})," - 将 JSON 字符串解析为 Python 对象。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/merge_response/index.html",children:"合并动作响应：merge_response"})," - 将动作响应字典合并为一个扁平列表。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fcombine.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"键重叠行为",text:"键重叠行为",depth:2},{id:"递归合并",text:"递归合并",depth:2},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"构建通知负载",text:"构建通知负载",depth:3},{id:"将设置与覆盖值合并",text:"将设置与覆盖值合并",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"合并字典：combine",headingTitle:"合并字典：combine",frontmatter:{title:"合并字典：combine",function_name:"combine",description:"将多个字典合并为一个。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"collection",return_type:"dict",limited:!0,since:2022.1,related_functions:["to_json","from_json","merge_response"],search:!1},description:"将多个字典合并为一个。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);