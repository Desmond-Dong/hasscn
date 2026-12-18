"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["s"],{U68(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"获取某个集成的实体integration_entities",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取某个集成的实体integration_entities",children:"#"}),"获取某个集成的实体：integration_entities"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"integration_entities"})," 模板函数返回属于特定 集成 或配置条目的 实体 ID 列表。你可以传入域（domain）名称（例如 ",(0,i.jsx)(s.code,{children:"hue"}),"）来获取该集成的所有实体，或者传入配置条目标题（例如 ",(0,i.jsx)(s.code,{children:"Living Room Hue Bridge"}),"）来缩小到特定实例。"]}),`
`,(0,i.jsx)(s.p,{children:"当同一个集成有多个实例，而你只需要处理其中一个实例的实体时，这尤其有用。例如，如果你有两个 Hue 网桥，可以通过各自的配置条目标题分别获取每个网桥的实体。你也可以用它来统计某个集成创建了多少个实体，或者一次性检查属于某个特定集成的所有实体的状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"用法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,i.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ integration_entities("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"hue"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"list"}),"）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"["})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.living_room",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.bedroom",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "sensor.hue_motion",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"]"})})]})})}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"hue"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | integration_entities }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"list"}),"）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"["})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.living_room",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.bedroom",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "sensor.hue_motion",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"]"})})]})})}),`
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
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"integration_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    entry_name: "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> list"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"["}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"]"})]})]})})}),`
`,(0,i.jsxs)(s.h3,{id:"函数参数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,i.jsx)(s.p,{children:"以下参数可以提供给此函数。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"entry_name"})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：集成域名（例如 ",(0,i.jsx)(s.code,{children:"hue"}),"）或配置条目标题（例如 ",(0,i.jsx)(s.code,{children:"Living Room Hue Bridge"}),"）。当匹配到配置条目标题时，仅返回该特定配置条目的实体。否则，返回该域的所有实体。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"须知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"域名会返回该集成每个配置条目的实体。使用配置条目标题可缩小到一个实例。"}),`
`,(0,i.jsx)(s.li,{children:"配置条目标题匹配优先于域名匹配，因此看起来像域名的标题会先作为标题进行匹配。"}),`
`,(0,i.jsx)(s.li,{children:"在没有匹配项时返回空列表，而不是引发错误。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"自己动手试试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,i.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,i.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更多示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,i.jsxs)(s.h3,{id:"统计某个集成的实体数量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计某个集成的实体数量",children:"#"}),"统计某个集成的实体数量"]}),`
`,(0,i.jsx)(s.p,{children:"了解某个特定 集成 注册了多少个实体。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ integration_entities("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"zwave_js"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") | count }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"integer"}),"）：",(0,i.jsx)(s.code,{children:"42"})]}),`
`,(0,i.jsxs)(s.h3,{id:"检查某个集成中是否有任何实体不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查某个集成中是否有任何实体不可用",children:"#"}),"检查某个集成中是否有任何实体不可用"]}),`
`,(0,i.jsxs)(s.p,{children:["遍历某个集成的所有实体，检查是否有任何实体处于 ",(0,i.jsx)(s.code,{children:"unavailable"})," 状态。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  integration_entities("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"mqtt"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"is_state"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"unavailable"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  | list"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  | count "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" 0"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"boolean"}),"）：",(0,i.jsx)(s.code,{children:"false"})]}),`
`,(0,i.jsxs)(s.h3,{id:"获取特定配置条目的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取特定配置条目的实体",children:"#"}),"获取特定配置条目的实体"]}),`
`,(0,i.jsx)(s.p,{children:"当同一个集成有多个实例时，使用配置条目标题仅获取其中一个实例的实体。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,i.jsx)(s.code,{children:(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ integration_entities("}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Living Room Hue Bridge"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,i.jsxs)(s.p,{children:["输出（",(0,i.jsx)(s.code,{children:"list"}),"）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"["})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.living_room_ceiling",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:'  "light.living_room_lamp",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"]"})})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,i.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,i.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,i.jsxs)(s.h2,{id:"相关模板函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,i.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/config_entry_id/index.html",children:"获取配置条目 ID：config_entry_id"})," - 从实体 ID 获取配置条目 ID。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/config_entry_attr/index.html",children:"获取配置条目属性：config_entry_attr"})," - 从配置条目中获取特定属性。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:"获取区域中的实体：area_entities"})," - 返回与给定区域关联的实体 ID 列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/states/index.html",children:"获取实体状态：states"})," - 返回实体的状态值，或让你遍历所有实体状态。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fintegration_entities.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"统计某个集成的实体数量",text:"统计某个集成的实体数量",depth:3},{id:"检查某个集成中是否有任何实体不可用",text:"检查某个集成中是否有任何实体不可用",depth:3},{id:"获取特定配置条目的实体",text:"获取特定配置条目的实体",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取某个集成的实体：integration_entities",headingTitle:"获取某个集成的实体：integration_entities",frontmatter:{title:"获取某个集成的实体：integration_entities",function_name:"integration_entities",description:"返回与某个集成或配置条目关联的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"entity",return_type:"list of strings",limited:!0,since:2022.4,related_functions:["config_entry_id","config_entry_attr","area_entities","states"],search:!1},description:"返回与某个集成或配置条目关联的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);