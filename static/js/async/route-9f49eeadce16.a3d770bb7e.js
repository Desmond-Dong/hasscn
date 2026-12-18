"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["24l"],{gD(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"模板中可用的-python-方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板中可用的-python-方法",children:"#"}),"模板中可用的 Python 方法"]}),`
`,(0,i.jsxs)(s.p,{children:["模板构建在 Python 之上，许多标准 Python 方法都可以使用。调用方式与在 Python 中相同：在值后面加一个点，然后是方法名和括号。这些方法没有列在",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"中，因为它们来自 Python 本身，但它们能解决很多常见任务。"]}),`
`,(0,i.jsxs)(s.p,{children:["本页是 Home Assistant 模板中最常用方法的速查表。拿不准时，打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open template editor in your Home Assistant instance."})})," 试一试即可。"]}),`
`,(0,i.jsxs)(s.h2,{id:"字符串方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#字符串方法",children:"#"}),"字符串方法"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 存储为文本的一切都支持这些方法。由于实体的状态始终是文本（除非你进行转换），这些方法可以直接作用于 ",(0,i.jsx)(s.code,{children:"states()"})," 的结果。"]}),`
`,(0,i.jsxs)(s.h3,{id:"split",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#split",children:"#"}),"split"]}),`
`,(0,i.jsx)(s.p,{children:"在分隔符每次出现的位置将一段文本拆分为列表。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "light.living_room".split(".") }}'})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"['light', 'living_room']\""})]})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"适用于将实体 ID 拆分为域和名称、拆分逗号分隔的字符串，或从句子中提取单词。"}),`
`,(0,i.jsxs)(s.h3,{id:"replace",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#replace",children:"#"}),"replace"]}),`
`,(0,i.jsx)(s.p,{children:"将一段文本替换为另一段文本。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{{ "light.living_room".replace("_", " ") }}\''})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "light.living room"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"lower-upper-title-capitalize",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lower-upper-title-capitalize",children:"#"}),"lower, upper, title, capitalize"]}),`
`,(0,i.jsx)(s.p,{children:"改变一段文本的大小写。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Lower:      {{ "Living Room".lower() }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Upper:      {{ "Living Room".upper() }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Title:      {{ "living room".title() }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Capitalize: {{ "living room".capitalize() }}'})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Lower:      living room"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Upper:      LIVING ROOM"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Title:      Living Room"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Capitalize: Living room"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"strip",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#strip",children:"#"}),"strip"]}),`
`,(0,i.jsx)(s.p,{children:"移除一段文本开头和结尾的空白字符。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"'{{ '  hello world  '.strip() }}'\""})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"'hello world'\""})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"startswith-endswith",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#startswith-endswith",children:"#"}),"startswith, endswith"]}),`
`,(0,i.jsx)(s.p,{children:"检查一段文本是否以另一段文本开头或结尾。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "sensor.outdoor_temperature".startswith("sensor.") }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "image.jpg".endswith(".jpg") }}'})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这些方法非常适合按域过滤实体 ID。"}),`
`,(0,i.jsxs)(s.h3,{id:"find-index-count",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#find-index-count",children:"#"}),"find, index, count"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"find"})," 返回一段文本的位置，未找到时返回 ",(0,i.jsx)(s.code,{children:"-1"}),"。",(0,i.jsx)(s.code,{children:"index"})," 功能相同，但未找到时会抛出错误。",(0,i.jsx)(s.code,{children:"count"})," 统计它出现的次数。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "sensor.outdoor_temperature".find("outdoor") }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {{ "hello world hello".count("hello") }}'})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  7"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  2"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"join",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#join",children:"#"}),"join"]}),`
`,(0,i.jsx)(s.p,{children:"使用分隔符将列表连接为一段文本。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ ', '.join(['apples', 'oranges', 'pears']) }}\""})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "apples, oranges, pears"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["注意顺序：你在分隔符上调用 ",(0,i.jsx)(s.code,{children:".join()"}),"，把列表作为参数传入。还有一个可读性更好的 ",(0,i.jsxs)(s.a,{href:"/home-assistant/template-functions/join/index.html",children:[(0,i.jsx)(s.code,{children:"join"})," 过滤器"]}),"：",(0,i.jsx)(s.code,{children:"['apples', 'oranges', 'pears'] | join(', ')"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"format",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#format",children:"#"}),"format"]}),`
`,(0,i.jsx)(s.p,{children:"使用占位符将值插入一段文本中。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{{ "Temperature: {} {}".format(22.5, "°C") }}\''})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Temperature: 22.5 °C"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"列表方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#列表方法",children:"#"}),"列表方法"]}),`
`,(0,i.jsxs)(s.p,{children:["列表出现在属性中，例如媒体播放器的 ",(0,i.jsx)(s.code,{children:"source_list"}),"，也出现在 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(s.code,{children:"map"})})," 等过滤器在 ",(0,i.jsx)(s.code,{children:"| list"})," 之后的返回结果中。"]}),`
`,(0,i.jsxs)(s.h3,{id:"index-count",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#index-count",children:"#"}),"index, count"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:".index()"})," 查找第一个匹配项的位置。位置从 ",(0,i.jsx)(s.code,{children:"0"})," 开始。",(0,i.jsx)(s.code,{children:".count()"})," 统计匹配项的数量。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set rooms = ['kitchen', 'bedroom', 'kitchen'] %}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Position: {{ rooms.index('bedroom') }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Count: {{ rooms.count('kitchen') }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Position: 1"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Count: 2"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"会修改列表的方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#会修改列表的方法",children:"#"}),"会修改列表的方法"]}),`
`,(0,i.jsxs)(s.p,{children:["模板在沙箱中运行，不允许模板原地修改列表。诸如 ",(0,i.jsx)(s.code,{children:".append()"}),"、",(0,i.jsx)(s.code,{children:".extend()"}),"、",(0,i.jsx)(s.code,{children:".insert()"}),"、",(0,i.jsx)(s.code,{children:".remove()"}),"、",(0,i.jsx)(s.code,{children:".pop()"}),"、",(0,i.jsx)(s.code,{children:".sort()"}),"、",(0,i.jsx)(s.code,{children:".reverse()"})," 和 ",(0,i.jsx)(s.code,{children:".clear()"})," 之类的方法会报错 ",(0,i.jsx)(s.code,{children:"access to attribute 'append' of 'list' object is unsafe"}),"，其中包含方法名。对于修改字典的方法（如 ",(0,i.jsx)(s.code,{children:".update()"}),"、",(0,i.jsx)(s.code,{children:".pop()"})," 和 ",(0,i.jsx)(s.code,{children:".setdefault()"}),"）以及修改集合的方法（如 ",(0,i.jsx)(s.code,{children:".add()"}),"）也是如此。"]}),`
`,(0,i.jsx)(s.p,{children:"作为替代，请创建一个新列表："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要添加元素，用 ",(0,i.jsx)(s.code,{children:"+"})," 连接两个列表，例如 ",(0,i.jsx)(s.code,{children:"rooms + ['garage']"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要排序列表，使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/sort/index.html",children:(0,i.jsx)(s.code,{children:"sort"})})," 过滤器。要反转列表，使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/reverse/index.html",children:(0,i.jsx)(s.code,{children:"reverse"})})," 过滤器，后面跟上 ",(0,i.jsx)(s.code,{children:"| list"}),"，例如 ",(0,i.jsx)(s.code,{children:"rooms | reverse | list"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要移除元素，使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/reject/index.html",children:(0,i.jsx)(s.code,{children:"reject"})})," 过滤器，例如 ",(0,i.jsx)(s.code,{children:"rooms | reject('eq', 'garage') | list"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要在循环中逐步构建列表，使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,i.jsx)(s.code,{children:"namespace"})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"字典方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#字典方法",children:"#"}),"字典方法"]}),`
`,(0,i.jsx)(s.p,{children:"字典出现在实体属性、JSON 响应和动作（action）响应中。"}),`
`,(0,i.jsxs)(s.h3,{id:"items",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#items",children:"#"}),"items"]}),`
`,(0,i.jsx)(s.p,{children:"遍历字典的键值对。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {% for key, value in {"a": 1, "b": 2}.items() %}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ key }} = {{ value }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  a = 1"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  b = 2"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"keys-values",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#keys-values",children:"#"}),"keys, values"]}),`
`,(0,i.jsx)(s.p,{children:"只获取键或只获取值。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set data = {"temp": 22.5, "humidity": 54} %}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Keys: {{ data.keys() | list }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Values: {{ data.values() | list }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Keys: ['temp', 'humidity']"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Values: [22.5, 54]"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"get",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#get",children:"#"}),"get"]}),`
`,(0,i.jsx)(s.p,{children:"按键获取值，键不存在时使用回退值。使用方括号查找时，缺失的键会返回未定义（undefined）值。它显示为空文本，并在日志中产生警告，且与它进行数学运算会失败。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set data = {"name": "Frenck"} %}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Name: {{ data.get("name", "unknown") }}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  Age: {{ data.get("age", "unknown") }}'})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Name: Frenck"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Age: unknown"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"当键名与字典方法冲突时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当键名与字典方法冲突时",children:"#"}),"当键名与字典方法冲突时"]}),`
`,(0,i.jsxs)(s.p,{children:["如果字典中有一个键与字典方法同名（如 ",(0,i.jsx)(s.code,{children:"values"}),"、",(0,i.jsx)(s.code,{children:"keys"}),"、",(0,i.jsx)(s.code,{children:"items"})," 或 ",(0,i.jsx)(s.code,{children:"get"}),"），点号表示法返回的是方法而不是值。这在解析 API 响应时很常见。"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set response = {"status": "ok", "values": [1, 2, 3]} %}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ response['values'] }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "[1, 2, 3]"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当键名可能与方法冲突时，请使用方括号表示法（",(0,i.jsx)(s.code,{children:"response['values']"}),"）。它总是优先访问字典的值。"]}),`
`,(0,i.jsxs)(s.h2,{id:"日期时间方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日期时间方法",children:"#"}),"日期时间方法"]}),`
`,(0,i.jsxs)(s.p,{children:["当你拥有一个日期时间（例如来自 ",(0,i.jsx)(s.code,{children:"now()"}),"）时，可以访问它的各个部分或对其进行格式化。"]}),`
`,(0,i.jsxs)(s.h3,{id:"访问各个部分",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#访问各个部分",children:"#"}),"访问各个部分"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Hour:    {{ now().hour }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Minute:  {{ now().minute }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday: {{ now().weekday() }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Day:     {{ now().day }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Hour:    14"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Minute:  30"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Weekday: 5"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Day:     4"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"weekday()"})," 返回周一为 ",(0,i.jsx)(s.code,{children:"0"})," 到周日为 ",(0,i.jsx)(s.code,{children:"6"}),"。如果你更喜欢周一为 ",(0,i.jsx)(s.code,{children:"1"})," 到周日为 ",(0,i.jsx)(s.code,{children:"7"}),"，请使用 ",(0,i.jsx)(s.code,{children:"isoweekday()"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"使用-strftime-格式化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-strftime-格式化",children:"#"}),"使用 strftime 格式化"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"strftime"})," 使用格式代码对日期时间进行格式化。",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"处理日期和时间"}),"页面有详细介绍，这里是简短版本："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ now().strftime('%A, %B %-d, %Y') }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Saturday, April 4, 2026"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"使用-strptime-解析",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-strptime-解析",children:"#"}),"使用 strptime 解析"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"strftime"})," 的逆操作。使用格式字符串将一段文本解析为日期时间。参见 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/strptime/index.html",children:(0,i.jsx)(s.code,{children:"strptime"})}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数字方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字方法",children:"#"}),"数字方法"]}),`
`,(0,i.jsx)(s.p,{children:"数字有一些实用的方法。"}),`
`,(0,i.jsxs)(s.h3,{id:"is_integer",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#is_integer",children:"#"}),"is_integer"]}),`
`,(0,i.jsx)(s.p,{children:"检查一个浮点数是否没有小数部分。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ (10.0).is_integer() }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ (10.5).is_integer() }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  True"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  False"})})]})})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"何时使用方法与过滤器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时使用方法与过滤器",children:"#"}),"何时使用方法与过滤器"]}),`
`,(0,i.jsx)(s.p,{children:"对于许多任务，两者都可行。选择可读性更好的那个："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"方法"}),"（用点号）来自 Python。",(0,i.jsx)(s.code,{children:'"text".upper()'}),"、",(0,i.jsx)(s.code,{children:'data.get("key")'}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"过滤器"}),"（用管道符）来自模板引擎和 Home Assistant。",(0,i.jsx)(s.code,{children:'"text" | upper'}),"、",(0,i.jsx)(s.code,{children:'data | default("key")'}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["当你有多个转换时，过滤器链起来更自然。对于单个转换，或当方法返回不寻常的结果时，方法可能更清晰。",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"列出了 Home Assistant 提供的所有过滤器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"后续步骤",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果你在寻找某个特定的转换，请先查看",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["有关模板调试，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["特别是有关日期和时间格式化的内容，请阅读",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html",children:"处理日期和时间"}),"。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fpython-methods.md"]={toc:[{id:"字符串方法",text:"字符串方法",depth:2},{id:"split",text:"split",depth:3},{id:"replace",text:"replace",depth:3},{id:"lower-upper-title-capitalize",text:"lower, upper, title, capitalize",depth:3},{id:"strip",text:"strip",depth:3},{id:"startswith-endswith",text:"startswith, endswith",depth:3},{id:"find-index-count",text:"find, index, count",depth:3},{id:"join",text:"join",depth:3},{id:"format",text:"format",depth:3},{id:"列表方法",text:"列表方法",depth:2},{id:"index-count",text:"index, count",depth:3},{id:"会修改列表的方法",text:"会修改列表的方法",depth:3},{id:"字典方法",text:"字典方法",depth:2},{id:"items",text:"items",depth:3},{id:"keys-values",text:"keys, values",depth:3},{id:"get",text:"get",depth:3},{id:"当键名与字典方法冲突时",text:"当键名与字典方法冲突时",depth:3},{id:"日期时间方法",text:"日期时间方法",depth:2},{id:"访问各个部分",text:"访问各个部分",depth:3},{id:"使用-strftime-格式化",text:"使用 strftime 格式化",depth:3},{id:"使用-strptime-解析",text:"使用 strptime 解析",depth:3},{id:"数字方法",text:"数字方法",depth:2},{id:"is_integer",text:"is_integer",depth:3},{id:"何时使用方法与过滤器",text:"何时使用方法与过滤器",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"模板中可用的 Python 方法",headingTitle:"模板中可用的 Python 方法",frontmatter:{title:"模板中可用的 Python 方法",description:"模板中可用的常见 Python 字符串、列表和字典方法参考。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/"},{title:"模板函数参考"},{docs:"/template-functions/upper/"},{title:'"`upper` 过滤器"'},{docs:"/template-functions/replace/"},{title:'"`replace` 过滤器"'},{docs:"/template-functions/join/"},{title:'"`join` 过滤器"'},{docs:"/docs/templating/dates-and-times/"},{title:"处理日期和时间"}],search:!1},description:"模板中可用的常见 Python 字符串、列表和字典方法参考。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);