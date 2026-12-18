"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0fv"],{rd(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function d(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"获取实体名称entity_name",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取实体名称entity_name",children:"#"}),"获取实体名称：entity_name"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"entity_name"})," 模板函数会根据实体 ID 返回 实体 的名称，不包含其 设备 的名称。例如，对于设备 ",(0,r.jsx)(s.em,{children:"客厅传感器"})," 的温度传感器，它会返回 ",(0,r.jsx)(s.em,{children:"温度"}),"。它会先在 实体 注册表中查找名称；如果实体未注册，则回退到状态对象的友好名称。如果实体完全不存在，则返回 ",(0,r.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:'当你希望显示人类可读的名称而不是原始实体 ID 时，这很有用。例如，你可能想构建一个 通知，其中显示"温度是 21 °C"，而不是"sensor.living_room_temperature 是 21 °C"。当你遍历实体 ID 列表并需要以可读格式向用户呈现其名称时，它也很有用。'}),`
`,(0,r.jsxs)(s.h2,{id:"用法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用法",children:"#"}),"用法"]}),`
`,(0,r.jsx)(s.p,{children:"以下是使用此模板函数的方法。复制任意示例并根据你的设置进行调整。"}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为函数"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ entity_name("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.living_room_temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:"温度"})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.strong,{children:"作为过滤器"})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{{ "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"sensor.living_room_temperature"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" | entity_name }}"})]})})})}),`
`,(0,r.jsxs)(s.p,{children:["输出（",(0,r.jsx)(s.code,{children:"string"}),"）：",(0,r.jsx)(s.code,{children:"温度"})]}),`
`,(0,r.jsxs)(s.h2,{id:"函数签名",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数签名",children:"#"}),"函数签名"]}),`
`,(0,r.jsx)(s.p,{children:"签名是该模板函数的技术摘要。它显示了函数的名称、它接受的值（称为参数），以及每个参数期望的数据类型（例如一段文本或一个数字）。"}),`
`,(0,r.jsxs)(s.p,{children:["带有 ",(0,r.jsx)(s.code,{children:"="})," 且其后跟有值的函数参数是可选的。如果省略这些参数，将自动使用所示的默认值。"]}),`
`,(0,r.jsxs)(s.p,{children:["不带 ",(0,r.jsx)(s.code,{children:"="})," 的函数参数通常是必需的。少数可选参数没有默认值，因此签名中它们同样不带 ",(0,r.jsx)(s.code,{children:"="}),"。要确认某个参数是否为必需参数，请查看签名下方的参数列表。每个参数都标记为 ",(0,r.jsx)(s.strong,{children:"Required"}),"（必需）或 ",(0,r.jsx)(s.strong,{children:"Optional"}),"（可选）。"]}),`
`,(0,r.jsxs)(s.p,{children:["最常见的没有默认值的可选参数是 ",(0,r.jsx)(s.code,{children:"default"}),"。",(0,r.jsx)(s.code,{children:"default"})," 参数用于设置函数无法产生结果时返回的值，例如，当 ",(0,r.jsx)(s.code,{children:"float"})," 收到的文本不是数字时。如果省略 ",(0,r.jsx)(s.code,{children:"default"}),"，就没有回退值，因此大多数函数会引发错误，模板也会失败。每个函数的参数列表会说明具体会发生什么。如果设置了 ",(0,r.jsx)(s.code,{children:"default"}),"，函数将改为返回你设置的值。"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"如何阅读函数签名"}),`
`,(0,r.jsxs)(s.p,{children:["下面以 ",(0,r.jsx)(s.code,{children:"round"})," 过滤器的签名为例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(s.code,{children:[(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"round("})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    value: Any,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    precision: int = 0,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:'    method: str = "common",'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:"    default: Any,"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{children:") -> float | int | Any"})})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"round"})," 是函数的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:["括号内是参数。每个参数都有一个名称，其后是冒号和该参数期望的值类型。类型只是告诉你应传递哪种值。对于 ",(0,r.jsx)(s.code,{children:"default: Any"}),"，你传递的是任意类型的值，例如 ",(0,r.jsx)(s.code,{children:"0"})," 或 ",(0,r.jsx)(s.code,{children:'"unknown"'}),"，而不是 ",(0,r.jsx)(s.code,{children:"Any"})," 这个词。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"= 0"})," 和 ",(0,r.jsx)(s.code,{children:'= "common"'})," 是默认值。你可以省略 ",(0,r.jsx)(s.code,{children:"precision"})," 和 ",(0,r.jsx)(s.code,{children:"method"}),"，",(0,r.jsx)(s.code,{children:"round"})," 会使用这些默认值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"default"})," 没有 ",(0,r.jsx)(s.code,{children:"="}),"，但参数列表将 ",(0,r.jsx)(s.code,{children:"default"})," 标记为可选。如果省略 ",(0,r.jsx)(s.code,{children:"default"}),"，且 ",(0,r.jsx)(s.code,{children:"round"})," 收到的值不是数字，",(0,r.jsx)(s.code,{children:"round"})," 会引发错误。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"->"})," 显示函数返回值的类型。"]}),`
`,(0,r.jsxs)(s.li,{children:["在签名中，",(0,r.jsx)(s.code,{children:"|"}),' 表示"或"。该函数返回一个小数、一个整数，或你作为 ',(0,r.jsx)(s.code,{children:"default"})," 传递的值。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"round"})," 是一个过滤器，因此第一个参数 ",(0,r.jsx)(s.code,{children:"value"})," 就是 ",(0,r.jsx)(s.code,{children:"|"})," 之前的值。例如，",(0,r.jsx)(s.code,{children:"{{ 3.14159 | round(2) }}"})," 返回 ",(0,r.jsx)(s.code,{children:"3.14"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"你会最常看到的类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"str"}),"：文本，例如 ",(0,r.jsx)(s.code,{children:'"hello"'})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"int"}),"：整数，例如 ",(0,r.jsx)(s.code,{children:"5"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"float"}),"：小数，例如 ",(0,r.jsx)(s.code,{children:"3.14"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"bool"}),"：",(0,r.jsx)(s.code,{children:"true"})," 或 ",(0,r.jsx)(s.code,{children:"false"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"list"}),"：值列表，例如 ",(0,r.jsx)(s.code,{children:"[1, 2, 3]"}),"。",(0,r.jsx)(s.code,{children:"list[str]"})," 是一个文本列表。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"dict"}),"：键值对的集合，例如 ",(0,r.jsx)(s.code,{children:'{"name": "Kitchen"}'})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"datetime"})," 和 ",(0,r.jsx)(s.code,{children:"timedelta"}),"：日期和时间，以及持续时间。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"日期和时间"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"None"}),"：无值"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"Any"}),"：任意类型的值"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"有些签名使用特殊形式："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"*args"})," 表示你可以传递任意数量的值，以逗号分隔。例如，",(0,r.jsx)(s.code,{children:"average(1, 2, 3)"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"value | name(...)"})," 表示该函数是一个过滤器。",(0,r.jsx)(s.code,{children:"|"})," 之前的值会作为第一个参数传递给该过滤器。有些过滤器的签名（例如 ",(0,r.jsx)(s.code,{children:"round"})," 的示例）则将该值显示为括号内的第一个参数。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"entity_name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    entity_id: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    *"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    fallback: bool "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" False"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" -> "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"str"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" None"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"函数参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#函数参数",children:"#"}),"函数参数"]}),`
`,(0,r.jsx)(s.p,{children:"以下参数可提供给此函数。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"entity_id"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：要查找的实体 ID。返回名称字符串；如果实体不存在，则返回 ",(0,r.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"fallback"})}),"（",(0,r.jsx)(s.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(s.code,{children:"false"}),"）：如果为 ",(0,r.jsx)(s.code,{children:"true"}),"，当实体没有自己的名称时（例如设备的主实体），返回设备的名称。例如，",(0,r.jsx)(s.code,{children:'entity_name("switch.coffee_machine", fallback=true)'})," 返回 ",(0,r.jsx)(s.code,{children:"Coffee machine"}),"，而不是空字符串。自 Home Assistant 2026.11 起可用。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"注意事项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["当实体不存在时返回 ",(0,r.jsx)(s.code,{children:"None"}),"。可与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/default/index.html",children:(0,r.jsx)(s.code,{children:"| default(value)"})})," 链式组合以提供回退值。"]}),`
`,(0,r.jsx)(s.li,{children:"优先使用实体注册表中的名称（不包含设备名称），然后回退到状态对象的友好名称。"}),`
`,(0,r.jsxs)(s.li,{children:["没有自身名称的实体（例如设备的主实体）会返回空字符串。要改为获取设备名称，请使用 ",(0,r.jsx)(s.code,{children:"fallback=true"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"fallback"})," 参数是在 Home Assistant 2026.11 中添加的。在较早版本中使用它会导致错误 ",(0,r.jsx)(s.code,{children:"entity_name() got an unexpected keyword argument 'fallback'"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["将 ",(0,r.jsx)(s.code,{children:"entity_name"})," 用作筛选器时，请在括号中添加参数：",(0,r.jsx)(s.code,{children:"| entity_name(fallback=true)"}),"。使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,r.jsx)(s.code,{children:"map"})})," 时，请使用 ",(0,r.jsx)(s.code,{children:'map("entity_name", fallback=true)'}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"传入实体 ID，而不是状态对象。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})}),"，将示例粘贴到",(0,r.jsx)(s.strong,{children:"模板编辑器"}),"中，观察右侧的结果更新。编辑这些值，看看该函数如何适应你自己的 实体。"]}),`
`,(0,r.jsxs)(s.h2,{id:"更多示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(s.p,{children:"在自动化和模板中会用到此功能的真实场景。复制任意示例，并根据你的设置进行调整。"}),`
`,(0,r.jsxs)(s.h3,{id:"在通知中使用实体名称",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在通知中使用实体名称",children:"#"}),"在通知中使用实体名称"]}),`
`,(0,r.jsxs)(s.p,{children:["发送一个 通知，其中使用 传感器 的可读名称而不是其实体 ID。将 ",(0,r.jsx)(s.code,{children:"entity_name"})," 与 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:(0,r.jsx)(s.code,{children:"device_name"})})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/area_name/index.html",children:(0,r.jsx)(s.code,{children:"area_name"})})," 组合，以根据各部分构建名称。没有值的部分（例如设备主实体的实体名称）会被省略。"]}),`
`,(0,r.jsxs)(s.p,{children:["例如，此动作会发送 ",(0,r.jsx)(s.code,{children:"Hallway Front door sensor is on"}),"："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          {% set door = "binary_sensor.front_door" %}'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ [area_name(door), device_name(door), entity_name(door)]"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'             | select | join(" ") }} is {{ states(door) }}'})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"列出所有已开启的灯的名称",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#列出所有已开启的灯的名称",children:"#"}),"列出所有已开启的灯的名称"]}),`
`,(0,r.jsxs)(s.p,{children:[`遍历所有灯实体，并显示当前已开启的每个灯的名称。
灯通常是其设备的主实体，因此 `,(0,r.jsx)(s.code,{children:"fallback=true"})," 会为它们使用设备名称。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"jinja",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"for"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" light "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"in"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" states.light | selectattr("}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"eq"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") %}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  {{ entity_name(light.entity_id, fallback"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"true"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:") }}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"endfor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" %}"})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关模板函数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关模板函数",children:"#"}),"相关模板函数"]}),`
`,(0,r.jsx)(s.p,{children:"这些函数与此函数搭配使用效果良好："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/states/index.html",children:"获取实体状态：states"})," - 返回实体的状态值，或让你遍历所有实体状态。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/is_hidden_entity/index.html",children:"测试实体是否隐藏：is_hidden_entity"})," - 测试一个实体（entity）是否在实体注册表中处于隐藏状态。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/area_name/index.html",children:"获取区域名称：area_name"})," - 根据区域 ID、实体 ID 或设备 ID 返回区域名称。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/template-functions/device_name/index.html",children:"获取设备名称：device_name"})," - 根据设备 ID 或实体 ID 返回设备名称。"]}),`
`]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Ftemplate-functions%2Fentity_name.md"]={toc:[{id:"用法",text:"用法",depth:2},{id:"函数签名",text:"函数签名",depth:2},{id:"函数参数",text:"函数参数",depth:3},{id:"注意事项",text:"注意事项",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"在通知中使用实体名称",text:"在通知中使用实体名称",depth:3},{id:"列出所有已开启的灯的名称",text:"列出所有已开启的灯的名称",depth:3},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2},{id:"相关模板函数",text:"相关模板函数",depth:2}],title:"获取实体名称：entity_name",headingTitle:"获取实体名称：entity_name",frontmatter:{title:"获取实体名称：entity_name",function_name:"entity_name",description:"根据实体 ID 获取实体名称，不包含其设备的名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",available_as:["function","filter"],category:"entity",return_type:"string or None",limited:!1,since:2026.4,related_functions:["states","is_hidden_entity","area_name","device_name"],search:!1},description:"根据实体 ID 获取实体名称，不包含其设备的名称。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);