"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zuh"],{RRH(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function c(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"排序列表sort",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#排序列表sort",children:"#"}),"排序列表：sort"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"sort"})," 过滤器默认按升序对列表中的项目进行排序。你可以反转顺序、控制大小写敏感性，以及按每个项目的特定属性进行排序。"]}),`
`,(0,n.jsxs)(e.p,{children:["这是处理 实体 集合时最常用的过滤器之一。它允许你按状态值对 传感器 进行排序以找出最高或最低的读数、按亮度对灯具排序，或按名称对 实体 进行字母顺序排序。结合 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/first/index.html",children:(0,n.jsx)(e.code,{children:"first"})})," 或 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/last/index.html",children:(0,n.jsx)(e.code,{children:"last"})}),"，你可以快速找到任意一组实体中的最小值或最大值。"]}),`
`,(0,n.jsxs)(e.h2,{id:"用法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,n.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ [3, 1, 4, 1, 5, 9] | sort | list }}"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）：",(0,n.jsx)(e.code,{children:"[1, 1, 3, 4, 5, 9]"})]}),`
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
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sort"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    value: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    reverse: bool "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    case_sensitive: bool "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    attribute: "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" None "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" None"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"list"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"函数参数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,n.jsx)(e.p,{children:"可以为该过滤器提供以下参数。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"value"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，必需）：要排序的列表。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"reverse"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"false"}),"）：如果为 ",(0,n.jsx)(e.code,{children:"true"}),"，则按降序排序。默认为 ",(0,n.jsx)(e.code,{children:"false"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"case_sensitive"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"false"}),"）：如果为 ",(0,n.jsx)(e.code,{children:"true"}),"，大写字母排在 小写字母之前。默认为 ",(0,n.jsx)(e.code,{children:"false"}),"，即大写和小写被视为相同。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"attribute"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，可选）：按每个项目的该属性而不是项目本身进行排序。对于按特定属性对对象列表排序非常有用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"按降序排序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按降序排序",children:"#"}),"按降序排序"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"reverse=true"})," 可以从高到低排序。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ [3, 1, 4, 1, 5, 9] | sort(reverse"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") | list }}"})]})})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）：",(0,n.jsx)(e.code,{children:"[9, 5, 4, 3, 1, 1]"})]}),`
`,(0,n.jsxs)(e.h2,{id:"按属性排序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按属性排序",children:"#"}),"按属性排序"]}),`
`,(0,n.jsx)(e.p,{children:"按特定属性对对象列表进行排序。这在处理实体状态对象时尤其强大。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"按状态值对传感器排序"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.temperature_sensors"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sort(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | list"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:'["sensor.bedroom_temp", "sensor.living_room_temp",'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:' "sensor.kitchen_temp"]'})})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"值得了解的信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解的信息",children:"#"}),"值得了解的信息"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["默认排序不区分大小写。如需精确按大小写排序，请传入 ",(0,n.jsx)(e.code,{children:"case_sensitive=true"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对实体状态列表排序时按字符串的字母顺序进行，因此 ",(0,n.jsx)(e.code,{children:'"9"'})," 会排在 ",(0,n.jsx)(e.code,{children:'"10"'})," 之后。如果需要按数值排序，请先将值转换为数字。"]}),`
`,(0,n.jsx)(e.li,{children:"混合类型（字符串和数字混在一起）会引发错误。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,n.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,n.jsxs)(e.h3,{id:"找到最亮的灯",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#找到最亮的灯",children:"#"}),"找到最亮的灯"]}),`
`,(0,n.jsx)(e.p,{children:"按亮度降序对灯具排序并获取第一个。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.home_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | selectattr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"eq"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sort(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"attributes.brightness"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", reverse"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | map(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | first"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）：",(0,n.jsx)(e.code,{children:"light.living_room"})]}),`
`,(0,n.jsxs)(e.h3,{id:"按友好名称对实体进行字母顺序排序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按友好名称对实体进行字母顺序排序",children:"#"}),"按友好名称对实体进行字母顺序排序"]}),`
`,(0,n.jsx)(e.p,{children:"按友好名称属性对一组实体进行排序以便显示。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" entity "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light.home_lights"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | sort(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"name"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  {{ entity.name }}: {{ entity.state }}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Bedroom light: off"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Kitchen light: on"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Living room light: on"})})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"获取最冷和最热的温度",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取最冷和最热的温度",children:"#"}),"获取最冷和最热的温度"]}),`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"sort"})," 与 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/first/index.html",children:(0,n.jsx)(e.code,{children:"first"})})," 和 ",(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/last/index.html",children:(0,n.jsx)(e.code,{children:"last"})})," 结合使用，可以找到两个极端值。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"set"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" sensors "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" expand("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.temperature_sensors"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   | sort(attribute"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"Coldest: {{ sensors | first | attr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"Warmest: {{ sensors | last | attr("}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"entity_id"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["输出（",(0,n.jsx)(e.code,{children:"string"}),"）："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Coldest: sensor.bedroom_temperature"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"Warmest: sensor.kitchen_temperature"})})]})})}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关模板函数",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,n.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/reverse/index.html",children:"反转列表或字符串：reverse"})," - 反转列表中条目的顺序或字符串中字符的顺序。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/first/index.html",children:"获取第一项：first"})," - 返回列表的第一项或字符串的第一个字符。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/last/index.html",children:"获取最后一项：last"})," - 返回列表的最后一项或字符串的最后一个字符。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/dictsort/index.html",children:"对字典排序：dictsort"})," - 按字典的键或值对字典排序，返回键/值对列表。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/template-functions/unique/index.html",children:"移除重复值：unique"})," - 从列表中移除重复值，仅保留唯一项。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(c,{...s})}):c(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fsort.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"按降序排序",text:"按降序排序",depth:2},{id:"按属性排序",text:"按属性排序",depth:2},{id:"值得了解的信息",text:"值得了解的信息",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"找到最亮的灯",text:"找到最亮的灯",depth:3},{id:"按友好名称对实体进行字母顺序排序",text:"按友好名称对实体进行字母顺序排序",depth:3},{id:"获取最冷和最热的温度",text:"获取最冷和最热的温度",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"排序列表：sort",headingTitle:"排序列表：sort",frontmatter:{title:"排序列表：sort",function_name:"sort",description:"对列表中的项目进行排序，支持基于属性的排序和反向排序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["filter"],category:"collection",return_type:"list",limited:!0,since:.7,related_functions:["reverse","first","last","dictsort","unique"],search:!1},description:"对列表中的项目进行排序，支持基于属性的排序和反向排序。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);