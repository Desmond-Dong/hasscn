"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q12"],{e29(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"转换为布尔值bool",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#转换为布尔值bool",children:"#"}),"转换为布尔值：bool"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"bool"})," 模板函数将值转换为布尔值（",(0,n.jsx)(s.code,{children:"true"})," 或 ",(0,n.jsx)(s.code,{children:"false"}),"）。它能识别常见的真值，例如 ",(0,n.jsx)(s.code,{children:"true"}),"、",(0,n.jsx)(s.code,{children:"yes"}),"、",(0,n.jsx)(s.code,{children:"on"}),"、",(0,n.jsx)(s.code,{children:"enable"})," 和 ",(0,n.jsx)(s.code,{children:"1"}),"，以及假值，例如 ",(0,n.jsx)(s.code,{children:"false"}),"、",(0,n.jsx)(s.code,{children:"no"}),"、",(0,n.jsx)(s.code,{children:"off"}),"、",(0,n.jsx)(s.code,{children:"disable"})," 和 ",(0,n.jsx)(s.code,{children:"0"}),"。如果该值无法被识别为其中任何一种，",(0,n.jsx)(s.code,{children:"bool"})," 会引发错误。如果你提供了默认值，它会返回该默认值。"]}),`
`,(0,n.jsxs)(s.p,{children:["当你处理以字符串形式表示开/关或是/否值的 实体 状态或属性时，这很有用。例如，某些 传感器 将其状态报告为 ",(0,n.jsx)(s.code,{children:"on"})," 或 ",(0,n.jsx)(s.code,{children:"off"}),"，你可能需要将其转换为真正的布尔值，以便在条件或计算中使用。",(0,n.jsx)(s.code,{children:"bool"})," 函数能理解 Home Assistant 中出现的所有常见 true 和 false 表示形式。"]}),`
`,(0,n.jsxs)(s.h2,{id:"用法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ bool("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"yes"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"boolean"}),"）：",(0,n.jsx)(s.code,{children:"true"})]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"off"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | bool }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"boolean"}),"）：",(0,n.jsx)(s.code,{children:"false"})]}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"bool"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: Any,"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    default: Any,"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"bool"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" Any"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"函数参数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(s.p,{children:"可以向此函数提供以下参数。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"value"})}),"（",(0,n.jsx)(s.code,{children:"any"}),"，必需）：要转换为布尔值的值。可识别 ",(0,n.jsx)(s.code,{children:"true"}),"/",(0,n.jsx)(s.code,{children:"false"}),"、",(0,n.jsx)(s.code,{children:"yes"}),"/",(0,n.jsx)(s.code,{children:"no"}),"、",(0,n.jsx)(s.code,{children:"on"}),"/",(0,n.jsx)(s.code,{children:"off"}),"、",(0,n.jsx)(s.code,{children:"enable"}),"/",(0,n.jsx)(s.code,{children:"disable"}),"、",(0,n.jsx)(s.code,{children:"1"}),"/",(0,n.jsx)(s.code,{children:"0"}),"。数字和布尔值也可以使用。其他值会引发错误，除非提供了默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"default"})}),"（",(0,n.jsx)(s.code,{children:"any"}),"，可选）：转换失败时要返回的值，例如 ",(0,n.jsx)(s.code,{children:"false"}),"。如果你省略 ",(0,n.jsx)(s.code,{children:"default"})," 且转换失败，",(0,n.jsx)(s.code,{children:"bool"})," 会引发错误，模板也会失败。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"可识别的值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可识别的值",children:"#"}),"可识别的值"]}),`
`,(0,n.jsxs)(s.p,{children:["该函数和过滤器会将以下值转换为 ",(0,n.jsx)(s.code,{children:"true"}),"：",(0,n.jsx)(s.code,{children:"true"}),"、",(0,n.jsx)(s.code,{children:"yes"}),"、",(0,n.jsx)(s.code,{children:"on"}),"、",(0,n.jsx)(s.code,{children:"enable"}),"、",(0,n.jsx)(s.code,{children:"1"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["它会将以下值转换为 ",(0,n.jsx)(s.code,{children:"false"}),"：",(0,n.jsx)(s.code,{children:"false"}),"、",(0,n.jsx)(s.code,{children:"no"}),"、",(0,n.jsx)(s.code,{children:"off"}),"、",(0,n.jsx)(s.code,{children:"disable"}),"、",(0,n.jsx)(s.code,{children:"0"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["所有文本比较都不区分大小写，因此 ",(0,n.jsx)(s.code,{children:"True"}),"、",(0,n.jsx)(s.code,{children:"TRUE"})," 和 ",(0,n.jsx)(s.code,{children:"true"})," 都可以使用。文本开头或结尾的空格会被忽略。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用默认值",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用默认值",children:"#"}),"使用默认值"]}),`
`,(0,n.jsx)(s.p,{children:"如果输入可能是意外的值，请提供默认值以防止错误。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"使用默认值的未识别值"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(s.code,{children:(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ bool("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"maybe"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"boolean"}),"）：",(0,n.jsx)(s.code,{children:"false"})]}),`
`,(0,n.jsxs)(s.h2,{id:"须知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["只有特定的词会被识别为布尔值。",(0,n.jsx)(s.code,{children:'"unavailable"'})," 或 ",(0,n.jsx)(s.code,{children:'"unknown"'})," 不会被识别，因此在读取传感器状态时请传入默认值。"]}),`
`,(0,n.jsxs)(s.li,{children:["比较不区分大小写，因此 ",(0,n.jsx)(s.code,{children:'"YES"'}),"、",(0,n.jsx)(s.code,{children:'"Yes"'})," 和 ",(0,n.jsx)(s.code,{children:'"yes"'})," 都会转换为 ",(0,n.jsx)(s.code,{children:"true"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["除 ",(0,n.jsx)(s.code,{children:"0"})," 以外的任何数字都会转换为 ",(0,n.jsx)(s.code,{children:"true"}),"，包括像 ",(0,n.jsx)(s.code,{children:"0.5"})," 这样的小数。数字 ",(0,n.jsx)(s.code,{children:"0"})," 会转换为 ",(0,n.jsx)(s.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["布尔值 ",(0,n.jsx)(s.code,{children:"true"})," 和 ",(0,n.jsx)(s.code,{children:"false"})," 会原样返回。"]}),`
`,(0,n.jsxs)(s.li,{children:["其他值（例如 ",(0,n.jsx)(s.code,{children:"none"}),"）会引发错误，除非你传入默认值。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自己动手试试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"更多示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(s.h3,{id:"转换状态以便在条件中使用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#转换状态以便在条件中使用",children:"#"}),"转换状态以便在条件中使用"]}),`
`,(0,n.jsx)(s.p,{children:"检查类似开关的传感器是否报告真值。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.night_mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | bool("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  Night mode is active"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"else"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  Normal mode"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endif"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）：",(0,n.jsx)(s.code,{children:"Night mode is active"})]}),`
`,(0,n.jsxs)(s.h3,{id:"与-iif-一起用于显示文本",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与-iif-一起用于显示文本",children:"#"}),"与 iif 一起用于显示文本"]}),`
`,(0,n.jsxs)(s.p,{children:["将 ",(0,n.jsx)(s.code,{children:"bool"})," 与 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/iif/index.html",children:(0,n.jsx)(s.code,{children:"iif"})})," 结合使用，将状态转换为便于阅读的标签。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  states("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"input_boolean.guest_mode"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | bool("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  | iif("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Guests expected"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"No guests"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["输出（",(0,n.jsx)(s.code,{children:"string"}),"）：",(0,n.jsx)(s.code,{children:"Guests expected"})]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(s.h2,{id:"相关模板函数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/iif/index.html",children:"立即 if（三元表达式）：iif"})," - 在单个表达式中实现基本 if/else 逻辑的简写方式。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/is_number/index.html",children:"测试值是否为数字：is_number"})," - 测试某个值是否可以转换为有限数字。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:"转换为整数：int"})," - 将值转换为整数，转换失败时可返回可选的默认值。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:"转换为浮点数：float"})," - 将值转换为浮点数，转换失败时可返回可选的默认值。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fbool.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"可识别的值",text:"可识别的值",depth:2},{id:"使用默认值",text:"使用默认值",depth:2},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"转换状态以便在条件中使用",text:"转换状态以便在条件中使用",depth:3},{id:"与-iif-一起用于显示文本",text:"与 iif 一起用于显示文本",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"转换为布尔值：bool",headingTitle:"转换为布尔值：bool",frontmatter:{title:"转换为布尔值：bool",function_name:"bool",description:"将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"type",return_type:"boolean",limited:!0,since:2022.1,related_functions:["iif","is_number","int","float"],search:!1},description:"将值转换为布尔值（true/false），并可在转换失败时提供可选的默认值。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);