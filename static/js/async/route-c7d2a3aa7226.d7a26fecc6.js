"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c3p"],{S7h(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"获取楼层上的实体floor_entities",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取楼层上的实体floor_entities",children:"#"}),"获取楼层上的实体：floor_entities"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"floor_entities"})," 模板函数返回指定 楼层 上所有 实体 的 ID 列表。你可以通过楼层的名称（例如 ",(0,r.jsx)(e.em,{children:'"Ground Floor"'}),"）或其内部 ID 来指定楼层。它会收集分配给该楼层的每个 区域 中的实体，并为你提供一个单一的扁平列表。"]}),`
`,(0,r.jsx)(e.p,{children:"当你希望一次处理整个楼层中的所有实体，而不必逐个区域循环时，这会很有用。例如，你可以在就寝时关闭楼上楼层的所有灯光，统计一楼有多少个 传感器 处于活动状态，或者检查某个楼层上是否有任何窗户打开。当你在 Home Assistant 中向楼层添加或移除 设备 和区域时，该列表会自动更新，因此你的 自动化 和 模板 始终保持同步。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
自动化动作可以通过可视化编辑器以整个楼层为目标，无需模板。当你需要在模板表达式中循环遍历或筛选实体时，请使用 `,(0,r.jsx)(e.code,{children:"floor_entities()"}),"。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"用法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(e.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ floor_entities("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Ground Floor"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.living_room_ceiling",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "sensor.living_room_temperature",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.kitchen_counter",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "sensor.kitchen_humidity",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.hallway",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"]"})})]})})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Ground Floor"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" | floor_entities }}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"list"}),"）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.living_room_ceiling",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "sensor.living_room_temperature",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.kitchen_counter",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "sensor.kitchen_humidity",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  "light.hallway",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"]"})})]})})}),`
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
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"floor_entities"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    floor_id_or_name: "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" -> list"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"]"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"函数参数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(e.p,{children:"以下参数可提供给此函数。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"floor_id_or_name"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：楼层的名称或 ID。你可以在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/areas/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/areas.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})})," 中找到楼层 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"须知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"没有区域的实体（或其区域未分配到楼层）不会包含在内。"}),`
`,(0,r.jsx)(e.li,{children:"结果会汇总该楼层上每个区域中的实体，包括从这些区域中的设备继承的实体。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"自己动手试试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(e.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(e.h3,{id:"统计楼层中处于开启状态的灯光数量",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计楼层中处于开启状态的灯光数量",children:"#"}),"统计楼层中处于开启状态的灯光数量"]}),`
`,(0,r.jsx)(e.p,{children:"想要知道整个楼层当前有多少盏灯处于开启状态？此示例会将楼层中的实体筛选为灯光，并统计处于开启状态的数量。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  floor_entities("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Ground Floor"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"match"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"light."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"is_state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | list"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | count"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"integer"}),"）：",(0,r.jsx)(e.code,{children:"3"})]}),`
`,(0,r.jsxs)(e.h3,{id:"检查楼层上是否有窗户打开",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查楼层上是否有窗户打开",children:"#"}),"检查楼层上是否有窗户打开"]}),`
`,(0,r.jsx)(e.p,{children:"此示例检查一楼是否有任何窗户传感器当前处于打开状态。它可用作自动化中的 条件，例如，当楼上窗户打开时阻止开启供暖。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  floor_entities("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"First Floor"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"match"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"binary_sensor."'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | select("}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"is_state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | list"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  | count "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" 0"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["输出（",(0,r.jsx)(e.code,{children:"boolean"}),"）：",(0,r.jsx)(e.code,{children:"true"})]}),`
`,(0,r.jsxs)(e.h3,{id:"关闭楼层上的所有灯光",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭楼层上的所有灯光",children:"#"}),"关闭楼层上的所有灯光"]}),`
`,(0,r.jsxs)(e.p,{children:["在 自动化 动作中使用 ",(0,r.jsx)(e.code,{children:"floor_entities"}),' 来关闭指定楼层上的所有灯光。这对于会关闭整个楼层的"晚安"例程非常方便。']}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: light.turn_off"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: >"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            floor_entities("First Floor")'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'            | select("match", "light.")'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            | list"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          }}"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关模板函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(e.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/floor_areas/index.html",children:"获取楼层上的区域：floor_areas"})," - 返回属于给定楼层的区域 ID 列表。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/floor_id/index.html",children:"获取楼层 ID：floor_id"})," - 根据给定的楼层名称、区域名称、设备 ID 或实体 ID 返回对应的楼层 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/floor_name/index.html",children:"获取楼层名称：floor_name"})," - 根据楼层 ID、区域名称、设备 ID 或实体 ID 返回楼层的名称。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/floors/index.html",children:"获取所有楼层：floors"})," - 返回 Home Assistant 实例中所有楼层 ID 的列表。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:"获取区域中的实体：area_entities"})," - 返回与给定区域关联的实体 ID 列表。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Ffloor_entities.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"统计楼层中处于开启状态的灯光数量",text:"统计楼层中处于开启状态的灯光数量",depth:3},{id:"检查楼层上是否有窗户打开",text:"检查楼层上是否有窗户打开",depth:3},{id:"关闭楼层上的所有灯光",text:"关闭楼层上的所有灯光",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取楼层上的实体：floor_entities",headingTitle:"获取楼层上的实体：floor_entities",frontmatter:{title:"获取楼层上的实体：floor_entities",function_name:"floor_entities",description:"返回指定楼层上所有实体的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"floor",return_type:"list",limited:!0,since:2024.1,related_functions:["floor_areas","floor_id","floor_name","floors","area_entities"],search:!1},description:"返回指定楼层上所有实体的实体 ID 列表。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);