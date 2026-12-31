"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["i8e"],{W0d(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"按位-orbitwise_or",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按位-orbitwise_or",children:"#"}),"按位 OR：bitwise_or"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"bitwise_or"})," 模板函数对两个整数值执行按位 OR 运算。如果输入值中对应的至少一个位为 1，则结果中的每个位都设置为 1。"]}),`
`,(0,i.jsxs)(s.p,{children:["当你需要将多个状态标志组合成单个值，或在位掩码中设置特定位时，这很有用。例如，如果不同的 传感器 各自报告一个标志位，而你想将它们组合成单个状态寄存器，",(0,i.jsx)(s.code,{children:"bitwise_or"})," 可以让你将它们合并在一起。"]}),`
`,(0,i.jsxs)(s.h2,{id:"用法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,i.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ bitwise_or(5, 3) }}"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"int"}),"）：",(0,i.jsx)(s.code,{children:"7"})]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ 5 | bitwise_or(3) }}"})})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"int"}),"）：",(0,i.jsx)(s.code,{children:"7"})]}),`
`,(0,i.jsxs)(s.h2,{id:"函数签名",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,i.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,i.jsxs)(s.p,{children:["带有 ",(0,i.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,i.jsxs)(s.p,{children:["不带 ",(0,i.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,i.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,i.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,i.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,i.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,i.jsx)(s.code,{children:"default"}),"。",(0,i.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,i.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,i.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,i.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,i.jsxs)(s.p,{children:["下面以 ",(0,i.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"round("})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,i.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,i.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,i.jsx)(s.code,{children:"0"})," 或 ",(0,i.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,i.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"= 0"})," 和 ",(0,i.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,i.jsx)(s.code,{children:"precision"})," 和 ",(0,i.jsx)(s.code,{children:"method"}),"，",(0,i.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"default"})," 没有 ",(0,i.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,i.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,i.jsx)(s.code,{children:"default"}),"，且 ",(0,i.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,i.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,i.jsxs)(s.li,{children:["在签名中，",(0,i.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,i.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,i.jsx)(s.code,{children:"value"})," 就是 ",(0,i.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,i.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,i.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,i.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,i.jsx)(s.code,{children:"5"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,i.jsx)(s.code,{children:"3.14"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"bool"}),"：",(0,i.jsx)(s.code,{children:"true"})," 或 ",(0,i.jsx)(s.code,{children:"false"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,i.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,i.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,i.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"datetime"})," 和 ",(0,i.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,i.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,i.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,i.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"bitwise_or"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    first_value: Any,"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    second_value: Any,"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"int"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"函数参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,i.jsx)(s.p,{children:"可以向此函数提供以下参数。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"first_value"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，必需）：The first integer value for the OR operation."]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"second_value"})}),"（",(0,i.jsx)(s.code,{children:"integer"}),"，必需）：The second integer value for the OR operation."]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"须知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["两个输入都必须是整数。请先用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,i.jsx)(s.code,{children:"int"})})," 转换状态字符串。"]}),`
`,(0,i.jsxs)(s.li,{children:["像 ",(0,i.jsx)(s.code,{children:"0b0010"})," 这样的二进制字面量可用，并且可以让位标志更易读。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自己动手试试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,i.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,i.jsxs)(s.h3,{id:"组合状态标志",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#组合状态标志",children:"#"}),"组合状态标志"]}),`
`,(0,i.jsx)(s.p,{children:"将两个标志值组合成单个位掩码。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" flag_a "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 0b0010 %}"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" flag_b "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 0b0100 %}"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ bitwise_or(flag_a, flag_b) }}"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"int"}),"）：",(0,i.jsx)(s.code,{children:"6"})]}),`
`,(0,i.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关模板函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,i.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bitwise_and/index.html",children:"按位与：bitwise_and"})," - 对两个值执行按位与运算。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/bitwise_xor/index.html",children:"按位异或：bitwise_xor"})," - 对两个值执行按位异或（XOR，exclusive OR）运算。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fbitwise_or.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"组合状态标志",text:"组合状态标志",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"按位 OR：bitwise_or",headingTitle:"按位 OR：bitwise_or",frontmatter:{title:"按位 OR：bitwise_or",function_name:"bitwise_or",description:"对两个值执行按位 OR 运算。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"math",return_type:"int",limited:!0,since:2023.1,related_functions:["bitwise_and","bitwise_xor"],search:!1},description:"对两个值执行按位 OR 运算。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:c})}}]);