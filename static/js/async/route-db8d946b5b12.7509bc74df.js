"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9e"],{XVc(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"在范围之间重新映射数值remap",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在范围之间重新映射数值remap",children:"#"}),"在范围之间重新映射数值：remap"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"remap"})," 模板函数将一个值从一个数字范围映射到另一个范围。给它一个值及其原始范围，再加上目标范围，它就会返回按比例映射的结果。例如，0-100 范围内的值 50 会映射到 0-255 范围内的 127.5。"]}),`
`,(0,n.jsxs)(s.p,{children:["每当您需要将传感器读数从一个刻度转换为另一个刻度时，这都非常有用。例如，您可以将 0-100% 的亮度值重新映射到灯具所期望的 0-255 范围，将温度从一个单位范围转换为另一个单位范围，或者将 0-1023 的模拟传感器读数映射为有意义的百分比。可选的 ",(0,n.jsx)(s.code,{children:"steps"})," 和 ",(0,n.jsx)(s.code,{children:"edges"})," 参数让您可以对量化和越界行为进行细粒度控制。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ remap(50, 0, 100, 0, 255) }}"})})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"127.5"})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ 50 | remap(0, 100, 0, 255) }}"})})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"127.5"})]}),`
`,(0,n.jsxs)(s.h2,{id:"函数签名",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,n.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,n.jsxs)(s.p,{children:["带有 ",(0,n.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,n.jsxs)(s.p,{children:["不带 ",(0,n.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,n.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,n.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,n.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,n.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,n.jsx)(s.code,{children:"default"}),"。",(0,n.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,n.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,n.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,n.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,n.jsxs)(s.p,{children:["下面以 ",(0,n.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"round("})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,n.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,n.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,n.jsx)(s.code,{children:"0"})," 或 ",(0,n.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,n.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"= 0"})," 和 ",(0,n.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,n.jsx)(s.code,{children:"precision"})," 和 ",(0,n.jsx)(s.code,{children:"method"}),"，",(0,n.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"default"})," 没有 ",(0,n.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,n.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,n.jsx)(s.code,{children:"default"}),"，且 ",(0,n.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,n.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,n.jsxs)(s.li,{children:["在签名中，",(0,n.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,n.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,n.jsx)(s.code,{children:"value"})," 就是 ",(0,n.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,n.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,n.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,n.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,n.jsx)(s.code,{children:"5"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,n.jsx)(s.code,{children:"3.14"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"bool"}),"：",(0,n.jsx)(s.code,{children:"true"})," 或 ",(0,n.jsx)(s.code,{children:"false"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,n.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,n.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,n.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"datetime"})," 和 ",(0,n.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,n.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,n.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,n.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"remap"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    in_min: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    in_max: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    out_min: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    out_max: Any,"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    *"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    steps: int "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    edges: str "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "none"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"float"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"函数参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(s.p,{children:"可以为该函数提供以下参数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"value"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，必需）：要重新映射的值。必须是数字。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"in_min"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，必需）：输入范围的最小值。必须是数字。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"in_max"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，必需）：输入范围的最大值。必须是数字。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"out_min"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，必需）：输出范围的最小值。必须是数字。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"out_max"})}),"（",(0,n.jsx)(s.code,{children:"float"}),"，必需）：输出范围的最大值。必须是数字。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"steps"})}),"（",(0,n.jsx)(s.code,{children:"integer"}),"，可选）：如果大于 0，则将输出量化为指定数量的离散步数。例如，",(0,n.jsx)(s.code,{children:"steps=4"})," 将输出范围划分为 4 个相等的区间。默认为 0（连续输出）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"edges"})}),"（",(0,n.jsx)(s.code,{children:"string"}),"，可选）：控制如何处理超出输入范围的输入值。接受以下四个选项之一：",(0,n.jsx)(s.code,{children:"none"}),"（默认）不进行特殊处理，允许将超出范围的值线性外推到输出范围。",(0,n.jsx)(s.code,{children:"clamp"})," 在映射之前将超出范围的输入值限制到最近的边界。",(0,n.jsx)(s.code,{children:"wrap"})," 将超出范围的输入值在输入范围内循环折返。",(0,n.jsx)(s.code,{children:"mirror"})," 将超出范围的输入值反射回输入范围。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"边界处理选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#边界处理选项",children:"#"}),"边界处理选项"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"edges"})," 参数决定当输入值超出输入范围时会发生什么。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"none"})}),"（默认）：超出输入范围的值会被线性外推。0-100 输入范围中的值 120 会按比例映射到超出输出范围的位置。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"clamp"})}),"：在映射之前将值限制到输入范围的边界。0-100 输入范围中的值 120 会被视为 100。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"wrap"})}),"：值循环折返。0-100 输入范围中的值 120 在映射之前会折返为 20。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"mirror"})}),"：值被反射回范围内。0-100 输入范围中的值 120 在映射之前会镜像为 80。"]}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ remap(120, 0, 100, 0, 255, edges"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"clamp"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"255.0"})]}),`
`,(0,n.jsxs)(s.h2,{id:"使用-steps-进行量化输出",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-steps-进行量化输出",children:"#"}),"使用 steps 进行量化输出"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"steps"})," 参数将输出划分为离散的区间。当您需要结果对齐到特定级别而不是连续值时，这非常有用。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ remap(33, 0, 100, 0, 255, steps"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"4) }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"63.75"})]}),`
`,(0,n.jsxs)(s.h2,{id:"需要了解的事项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要了解的事项",children:"#"}),"需要了解的事项"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["默认情况下，超出范围的输入会被外推到输出范围之外。传入 ",(0,n.jsx)(s.code,{children:'edges="clamp"'})," 可将结果限制在输出范围内。"]}),`
`,(0,n.jsx)(s.li,{children:"输出范围可以反向设置，这会产生反转的映射。"}),`
`,(0,n.jsxs)(s.li,{children:["使用 ",(0,n.jsx)(s.code,{children:"steps"})," 时，输出会被量化为离散区间，这对于调光步进或离散的传感器级别非常有用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(s.h3,{id:"将传感器百分比重新映射为亮度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将传感器百分比重新映射为亮度",children:"#"}),"将传感器百分比重新映射为亮度"]}),`
`,(0,n.jsx)(s.p,{children:"将 0-100% 的传感器值转换为灯具所期望的 0-255 亮度范围。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  remap("})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.ambient_light_pct"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | float,"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    0, 100, 0, 255"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  )"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"127.5"})]}),`
`,(0,n.jsxs)(s.h3,{id:"使用-wrap-边界处理进行重新映射",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-wrap-边界处理进行重新映射",children:"#"}),"使用 wrap 边界处理进行重新映射"]}),`
`,(0,n.jsx)(s.p,{children:"将超出范围的值循环折返。这可以使输出平滑地循环。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ remap(450, 0, 360, 0, 100, edges"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"wrap"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"25.0"})]}),`
`,(0,n.jsxs)(s.h3,{id:"使用-mirror-边界处理进行重新映射",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-mirror-边界处理进行重新映射",children:"#"}),"使用 mirror 边界处理进行重新映射"]}),`
`,(0,n.jsx)(s.p,{children:"将超出范围的值反射回范围内，产生乒乓效果。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ remap(120, 0, 100, 0, 255, edges"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"mirror"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"float"}),"）：",(0,n.jsx)(s.code,{children:"204.0"})]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关模板函数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/clamp/index.html",children:"将数值限制（钳制）在范围内：clamp"})," - 将数值限制在最小值和最大值之间。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/wrap/index.html",children:"循环折返数值：wrap"})," - 在给定范围内对数值进行循环折返。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fremap.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"边界处理选项",text:"边界处理选项",depth:2},{id:"使用-steps-进行量化输出",text:"使用 steps 进行量化输出",depth:2},{id:"需要了解的事项",text:"需要了解的事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"将传感器百分比重新映射为亮度",text:"将传感器百分比重新映射为亮度",depth:3},{id:"使用-wrap-边界处理进行重新映射",text:"使用 wrap 边界处理进行重新映射",depth:3},{id:"使用-mirror-边界处理进行重新映射",text:"使用 mirror 边界处理进行重新映射",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"在范围之间重新映射数值：remap",headingTitle:"在范围之间重新映射数值：remap",frontmatter:{title:"在范围之间重新映射数值：remap",function_name:"remap",description:"将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"math",return_type:"float",limited:!0,since:2025.5,related_functions:["clamp","wrap"],search:!1},description:"将一个数值从一个数字范围重新映射到另一个范围，支持可选的步进和边界处理。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);