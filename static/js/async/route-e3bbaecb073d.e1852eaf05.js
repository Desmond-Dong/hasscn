"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jb9"],{lXq(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"模板语法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板语法",children:"#"}),"模板语法"]}),`
`,(0,r.jsx)(e.p,{children:"模板由一些随处可见的基本构件组成。见过几次之后，你就能一眼认出它们，模板也就不再像天书了。本页将逐一介绍这些构件。"}),`
`,(0,r.jsxs)(e.p,{children:["不要试图一次记住所有内容。先通读一遍，在",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html#the-template-editor",children:"模板编辑器"}),"中实验时保持本页打开，需要复习时再回来。说实话，大多数人就是这样学会的。"]}),`
`,(0,r.jsxs)(e.h2,{id:"代码写在标记之内",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#代码写在标记之内",children:"#"}),"代码写在标记之内"]}),`
`,(0,r.jsxs)(e.p,{children:["当 Home Assistant 读取模板时，普通文本会原样返回给你。但当它看到某些标记时，就知道标记之间的文本是需要计算的代码。这些标记被称为",(0,r.jsx)(e.strong,{children:"分隔符"}),"（delimiter，一个花哨的说法，就是“标示某物从哪里开始、到哪里结束的东西”）。"]}),`
`,(0,r.jsx)(e.p,{children:"模板有三种分隔符。你大多数时候会用到第一种："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{{ ... }}"})," 表示“计算这个并把结果显示给我”。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{% ... %}"})," 表示“执行这段逻辑，但不要直接向输出添加任何内容”。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{# ... #}"})," 表示“这是给我自己看的备注，忽略它”。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"下面是三者协同工作的例子："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Say hello to whoever is home #}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Hello, {{ states('person.frenck') }}."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if is_state('sun.sun', 'below_horizon') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is dark outside."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Hello, home."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is dark outside."})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"注意发生了什么："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["注释（",(0,r.jsx)(e.code,{children:"{# ... #}"}),"）从输出中被移除了。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{{ states('person.frenck') }}"})," 被替换为该 person 实体的当前状态。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{% if ... %}"})," 决定是否包含“It is dark outside.”这一行。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这就是全部诀窍。本页其余内容都是关于这些标记内可以放什么的细节。"}),`
`,(0,r.jsxs)(e.h2,{id:"表达式任何能产生值的东西",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#表达式任何能产生值的东西",children:"#"}),"表达式：任何能产生值的东西"]}),`
`,(0,r.jsxs)(e.p,{children:["当你写 ",(0,r.jsx)(e.code,{children:"{{ ... }}"})," 时，里面的内容被称为",(0,r.jsx)(e.strong,{children:"表达式"}),"（expression）。表达式就是“能被转换为一个值的东西”。这个值可以是数字、一段文本、一个列表，或其他任何东西。"]}),`
`,(0,r.jsx)(e.p,{children:"以下都是有效的表达式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["文本：",(0,r.jsx)(e.code,{children:"'hello'"})," 或 ",(0,r.jsx)(e.code,{children:'"hello"'}),"（两种引号都可以）。"]}),`
`,(0,r.jsxs)(e.li,{children:["数字：",(0,r.jsx)(e.code,{children:"42"}),"、",(0,r.jsx)(e.code,{children:"3.14"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["真与假：",(0,r.jsx)(e.code,{children:"true"}),"、",(0,r.jsx)(e.code,{children:"false"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["什么都没有：",(0,r.jsx)(e.code,{children:"none"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个列表：",(0,r.jsx)(e.code,{children:"[1, 2, 3]"})," 或 ",(0,r.jsx)(e.code,{children:"['kitchen', 'bedroom']"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个计算：",(0,r.jsx)(e.code,{children:"10 + 5"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["一次函数调用：",(0,r.jsx)(e.code,{children:"states('sensor.temperature')"})," 或 ",(0,r.jsx)(e.code,{children:"now()"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["你之前定义的变量（详见",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"）。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"当一个值内部还有组成部分时（比如带有属性的状态），可以用点号或方括号来访问它们："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: {{ states.sensor.outdoor.state }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Friendly name: {{ states.sensor.outdoor.attributes.friendly_name }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Same thing: {{ states.sensor.outdoor.attributes['friendly_name'] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 22.5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Friendly name: Outdoor temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Same thing: Outdoor temperature"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["点号看起来更简洁。当名称中含有空格或其他点号无法处理的字符时，就需要方括号。最常见的情形是实体 ID（entity ID）以数字开头，比如 ",(0,r.jsx)(e.code,{children:"device_tracker.2008_gmc"}),"。写 ",(0,r.jsx)(e.code,{children:"states.device_tracker.2008_gmc"})," 会失败，因为名称不能以数字开头，所以应改用 ",(0,r.jsx)(e.code,{children:"states.device_tracker['2008_gmc']"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"运算符对值进行操作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运算符对值进行操作",children:"#"}),"运算符：对值进行操作"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"运算符"}),"（operator）是组合或比较值的符号。你在学校的算术课上学过它们，它们在这里的用法完全相同。"]}),`
`,(0,r.jsxs)(e.h3,{id:"数学运算",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数学运算",children:"#"}),"数学运算"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Addition:         {{ 10 + 5 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Subtraction:      {{ 10 - 5 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Multiplication:   {{ 10 * 5 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Division:         {{ 10 / 3 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Integer division: {{ 10 // 3 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Remainder:        {{ 10 % 3 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Power:            {{ 10 ** 2 }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Addition:         15"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Subtraction:      5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Multiplication:   50"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Division:         3.3333333333333335"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Integer division: 3"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Remainder:        1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Power:            100"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["后三种不太常用。",(0,r.jsx)(e.code,{children:"//"})," 是舍弃小数部分的除法（所以 ",(0,r.jsx)(e.code,{children:"10 // 3"})," 是 ",(0,r.jsx)(e.code,{children:"3"}),"，而不是 ",(0,r.jsx)(e.code,{children:"3.33"}),"）。",(0,r.jsx)(e.code,{children:"%"})," 给出除法之后的余数。",(0,r.jsx)(e.code,{children:"**"})," 计算一个数的幂。"]}),`
`,(0,r.jsxs)(e.h3,{id:"比较",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#比较",children:"#"}),"比较"]}),`
`,(0,r.jsxs)(e.p,{children:["比较运算符询问“这个值与那个值是什么关系？”。它们总是以 ",(0,r.jsx)(e.code,{children:"True"})," 或 ",(0,r.jsx)(e.code,{children:"False"})," 回答。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Equal:              {{ 10 == 10 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Not equal:          {{ 10 != 5 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Greater than:       {{ 10 > 5 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Less than or equal: {{ 5 <= 5 }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Equal:              True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Not equal:          True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Greater than:       True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Less than or equal: True"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["注意 ",(0,r.jsx)(e.code,{children:"=="})," 中的双等号。单个 ",(0,r.jsx)(e.code,{children:"="})," 用于赋值（给一个值起名字），而 ",(0,r.jsx)(e.code,{children:"=="})," 是“这两个相同吗？”的提问。"]}),`
`,(0,r.jsxs)(e.h3,{id:"逻辑",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#逻辑",children:"#"}),"逻辑"]}),`
`,(0,r.jsxs)(e.p,{children:["逻辑运算符把多个真/假答案组合成一个。",(0,r.jsx)(e.code,{children:"and"})," 要求两者都为真。",(0,r.jsx)(e.code,{children:"or"})," 要求至少一个为真。",(0,r.jsx)(e.code,{children:"not"})," 会翻转答案。",(0,r.jsx)(e.code,{children:"in"})," 检查某个东西是否在一个列表或一段文本之内。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Both true:    {{ true and false }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Either true:  {{ true or false }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Flipped:      {{ not false }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Contains:     {{ 'bedroom' in 'bedroom light' }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Both true:    False"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Either true:  True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Flipped:      True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Contains:     True"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"过滤器改变一个值",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#过滤器改变一个值",children:"#"}),"过滤器：改变一个值"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"过滤器"}),"（filter）接收一个值并将其转换为新的东西。过滤器使用 ",(0,r.jsx)(e.code,{children:"|"})," 符号（称为管道符）。管道指向过滤器，就像把值递交给它。"]}),`
`,(0,r.jsxs)(e.p,{children:["你可以从左到右大声读出一条过滤器链：“取 ",(0,r.jsx)(e.code,{children:"hello"}),"，把它变成大写”或“取这些数字，排序，然后用逗号连接”。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Upper case: {{ 'hello' | upper }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Rounded:    {{ 3.14159 | round(2) }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Chained:    {{ [3, 1, 2] | sort | join(', ') }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Upper case: HELLO"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Rounded:    3.14"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Chained:    1, 2, 3"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 有几十个过滤器，用于类型转换、文本格式化、数字计算以及处理列表。",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"列出了所有过滤器，每个都附有示例。"]}),`
`,(0,r.jsxs)(e.h3,{id:"许多过滤器同时也是函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#许多过滤器同时也是函数",children:"#"}),"许多过滤器同时也是函数"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 的很多模板函数既可以作为过滤器（配合 ",(0,r.jsx)(e.code,{children:"|"}),"）使用，也可以作为普通函数调用。以下两种写法完全等价："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  As a function: {{ float(states('sensor.outdoor_temperature')) }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  As a filter:   {{ states('sensor.outdoor_temperature') | float }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  As a function: 22.5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  As a filter:   22.5"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当你把多个步骤串联起来时，过滤器形式读起来更自然。当你需要显式的回退值时，函数形式可能更清晰：",(0,r.jsx)(e.code,{children:"float(value, 0)"})," 与 ",(0,r.jsx)(e.code,{children:"value | float(0)"}),"。在每种情况下选用你觉得更易读的写法即可。每个函数的参考页面都会注明它支持哪些形式。"]}),`
`,(0,r.jsxs)(e.h3,{id:"注意过滤器先于数学运算执行",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意过滤器先于数学运算执行",children:"#"}),"注意：过滤器先于数学运算执行"]}),`
`,(0,r.jsxs)(e.p,{children:["这里有一个几乎人人都会踩一次的坑。",(0,r.jsx)(e.code,{children:"|"})," 符号的结合优先级高于 ",(0,r.jsx)(e.code,{children:"+"}),"、",(0,r.jsx)(e.code,{children:"-"}),"、",(0,r.jsx)(e.code,{children:"*"}),"、",(0,r.jsx)(e.code,{children:"/"})," 以及所有其他数学运算符。这意味着下面这个模板并不会像看起来那样工作："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 10 / 3 | round(2) }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3.3333333333333335"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["你可能把它读作“十除以三，四舍五入到两位小数”，结果应该是 ",(0,r.jsx)(e.code,{children:"3.33"}),"。但由于过滤器优先执行，它实际上按“十除以（四舍五入到两位小数的三）”来运行，即 ",(0,r.jsx)(e.code,{children:"10 / 3.0 = 3.3333333333333335"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"当过滤器显著改变值时，这个坑的影响最大。拿不准时，加上括号，让你想要的顺序一目了然："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  With parentheses:    {{ (10 / 3) | round(2) }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Without parentheses: {{ 10 / 3 | round(2) }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  With parentheses:    3.33"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Without parentheses: 3.3333333333333335"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["在“无括号”版本中，",(0,r.jsx)(e.code,{children:"3 | round(2)"})," 先执行（对 ",(0,r.jsx)(e.code,{children:"3"})," 四舍五入还是 ",(0,r.jsx)(e.code,{children:"3"}),"），然后 ",(0,r.jsx)(e.code,{children:"10 / 3"})," 照常相除。四舍五入没有起任何作用。括号强制 ",(0,r.jsx)(e.code,{children:"10 / 3"})," 先执行，然后再四舍五入。"]}),`
`,(0,r.jsx)(e.p,{children:"每当模板看起来没问题却给出意外结果时，就要怀疑运算符优先级，并考虑使用括号。"}),`
`,(0,r.jsxs)(e.h2,{id:"测试对值提问",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试对值提问",children:"#"}),"测试：对值提问"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"测试"}),"（test）是对一个值提出的“是或否”问题。测试用 ",(0,r.jsx)(e.code,{children:"is"})," 这个词书写，读起来很自然。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is a number:  {{ 42 is number }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is text:      {{ 'hello' is string }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is even:      {{ 6 is even }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is in a list: {{ 3 is in [1, 2, 3] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is a number:  True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is text:      True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is even:      True"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Is in a list: True"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要问相反的问题，写 ",(0,r.jsx)(e.code,{children:"is not"}),"："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ 42 is not number }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "False"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["测试在 ",(0,r.jsxs)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#conditions-with-if",children:[(0,r.jsx)(e.code,{children:"if"})," 语句"]}),"中最有用，在那里你需要根据值的类型做出不同的反应。"]}),`
`,(0,r.jsxs)(e.h2,{id:"空白修剪多余的空格",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空白修剪多余的空格",children:"#"}),"空白：修剪多余的空格"]}),`
`,(0,r.jsxs)(e.p,{children:["模板会保留你写的每一个空格和换行。这包括 ",(0,r.jsx)(e.code,{children:"{% if %}"})," 和 ",(0,r.jsx)(e.code,{children:"{% set %}"})," 标签周围的换行。对于通知来说这通常没问题，但当你需要干净的输出（比如传感器的值）时，这些多余的空格就成了问题。"]}),`
`,(0,r.jsxs)(e.h3,{id:"问题所在",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#问题所在",children:"#"}),"问题所在"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = 22 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if temp > 20 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Warm"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Cool"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  outside."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Warm"})}),`
`,(0,r.jsx)(e.span,{className:"line"}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  outside."})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["输出中“Warm”和“outside.”之间有一个空行。每个 ",(0,r.jsx)(e.code,{children:"{% %}"})," 标签占据一行，即使标签本身不产生任何可见内容，那一行的换行符也会留在输出中。Home Assistant 会移除每个结果开头和结尾的空白，所以只有中间的空行保留了下来。"]}),`
`,(0,r.jsxs)(e.h3,{id:"修剪的作用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修剪的作用",children:"#"}),"修剪的作用"]}),`
`,(0,r.jsxs)(e.p,{children:["在标签标记内加一个 ",(0,r.jsx)(e.code,{children:"-"}),"，会移除该侧的所有空白（空格、制表符和换行符），直到下一个非空白字符。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{% ... %}"})," 不修剪任何内容（默认）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{%- ... %}"})," 修剪左侧：标签之前的所有内容。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{% ... -%}"})," 修剪右侧：标签之后的所有内容。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"{%- ... -%}"})," 两侧都修剪。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["表达式同样适用：",(0,r.jsx)(e.code,{children:"{{- ... }}"}),"、",(0,r.jsx)(e.code,{children:"{{ ... -}}"}),"、",(0,r.jsx)(e.code,{children:"{{- ... -}}"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"修剪一侧",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#修剪一侧",children:"#"}),"修剪一侧"]}),`
`,(0,r.jsxs)(e.p,{children:["修剪右侧（",(0,r.jsx)(e.code,{children:"-%}"}),"）会移除标签之后的换行符。这是最常见的形式，因为空行来自每个标签后面的换行符："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = 22 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if temp > 20 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Warm"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Cool"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  outside."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Warm"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  outside."})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["每个标签上的 ",(0,r.jsx)(e.code,{children:"-%}"})," 会吃掉它后面的换行符，于是标签和它后面的内容就落在同一行上。“Warm”和“outside.”各占一行，这就是干净的输出。"]}),`
`,(0,r.jsxs)(e.p,{children:["修剪左侧（",(0,r.jsx)(e.code,{children:"{%-"}),"）会移除标签之前的空白。这会把标签拉向它前面的内容："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  The door is"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- if true %} open{% endif %}."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The door is open."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"if"})," 标签上的 ",(0,r.jsx)(e.code,{children:"{%-"})," 吃掉了它前面的换行符和空格，所以“is”和“open”无缝连接。如果没有 ",(0,r.jsx)(e.code,{children:"-"}),"，“is”和“open”之间就会有一个换行。"]}),`
`,(0,r.jsxs)(e.h3,{id:"两侧都修剪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#两侧都修剪",children:"#"}),"两侧都修剪"]}),`
`,(0,r.jsx)(e.p,{children:"当每个标签都两侧修剪时，输出会变得尽可能紧凑："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- set temp = 22 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- if temp > 20 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Warm"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- else -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Cool"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- endif -%}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Warm"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["所有内容都折叠到一行。每个标签上的 ",(0,r.jsx)(e.code,{children:"{%- ... -%}"})," 移除了周围的所有空白。"]}),`
`,(0,r.jsxs)(e.h3,{id:"混合使用修剪与不修剪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#混合使用修剪与不修剪",children:"#"}),"混合使用修剪与不修剪"]}),`
`,(0,r.jsx)(e.p,{children:"你不必对每个标签都修剪。根据期望的输出效果来选择："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- set temp = 22 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {%- set humidity = 65 -%}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: {{ temp }}°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: {{ humidity }}%"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 22°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: 65%"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"{%- set ... -%}"})," 标签被完全修剪（它们是设置，不是输出）。",(0,r.jsx)(e.code,{children:"{{ }}"})," 表达式没有被修剪，因为我们希望每个读数各占一行。"]}),`
`,(0,r.jsxs)(e.h3,{id:"表达式也能修剪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#表达式也能修剪",children:"#"}),"表达式也能修剪"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"-"})," 在 ",(0,r.jsx)(e.code,{children:"{{ }}"})," 中的用法相同："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Status:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{- ' OK' if true else ' Error' }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Status: OK"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"{{-"})," 吃掉了“Status:”与表达式之间的换行符，所以结果是一行。“OK”之前的空格在字符串内部，所以它保留了下来。"]}),`
`,(0,r.jsxs)(e.h3,{id:"何时修剪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#何时修剪",children:"#"}),"何时修剪"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"通知与消息"}),"：通常无需修剪。多余的空行无害，还能提高可读性。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"传感器值"}),"：要积极修剪。模板传感器的状态应该是像 ",(0,r.jsx)(e.code,{children:"22.5"})," 这样的干净值，而不是带有额外空白的 ",(0,r.jsx)(e.code,{children:"  22.5\\n"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"在单行上构建值"}),"：对每个 ",(0,r.jsx)(e.code,{children:"set"}),"、",(0,r.jsx)(e.code,{children:"if"})," 和 ",(0,r.jsx)(e.code,{children:"endif"})," 标签两侧都修剪。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"多行输出"}),"：修剪 ",(0,r.jsx)(e.code,{children:"set"})," 和逻辑标签，但保持输出表达式不修剪，让每个结果各占一行。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"综合运用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#综合运用",children:"#"}),"综合运用"]}),`
`,(0,r.jsx)(e.p,{children:"大多数实际模板会混合使用这些构件。下面是一个你可能在自动化中看到的例子："}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = states('sensor.outdoor_temperature') | float(0) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ temp | round(1) }}°C outside,"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  which is {{ 'warm' if temp > 20 else 'cool' }}."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5°C outside, which is warm."'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"让我们逐段解读："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"{% set temp = ... | float(0) %}"})})," 读取室外温度，将其转换为数字（以 ",(0,r.jsx)(e.code,{children:"0"})," 作为传感器离线时的回退值），并把结果存储在名为 ",(0,r.jsx)(e.code,{children:"temp"})," 的变量中。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"{{ temp | round(1) }}"})})," 显示该数字四舍五入到一位小数的结果。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"{{ 'warm' if temp > 20 else 'cool' }}"})})," 在两个词之间选择。如果 ",(0,r.jsx)(e.code,{children:"temp"})," 大于 20，选择“warm”；否则选择“cool”。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果觉得信息量很大，接下来请阅读",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"页面。它详细解释了 ",(0,r.jsx)(e.code,{children:"set"}),"、",(0,r.jsx)(e.code,{children:"if"})," 和 ",(0,r.jsx)(e.code,{children:"for"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"后续步骤",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["了解",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html",children:"循环与条件"}),"，让你的模板更智能。"]}),`
`,(0,r.jsxs)(e.li,{children:["要在自动化或脚本中编写模板？请阅读 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"了解引号规则。"]}),`
`,(0,r.jsxs)(e.li,{children:["浏览",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"查看过滤器、测试和函数的完整列表。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html#the-template-editor",children:"模板编辑器"}),"中尝试本页的每个示例。动手实验是学习最快的方式。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fsyntax.md"]={toc:[{id:"代码写在标记之内",text:"代码写在标记之内",depth:2},{id:"表达式任何能产生值的东西",text:"表达式：任何能产生值的东西",depth:2},{id:"运算符对值进行操作",text:"运算符：对值进行操作",depth:2},{id:"数学运算",text:"数学运算",depth:3},{id:"比较",text:"比较",depth:3},{id:"逻辑",text:"逻辑",depth:3},{id:"过滤器改变一个值",text:"过滤器：改变一个值",depth:2},{id:"许多过滤器同时也是函数",text:"许多过滤器同时也是函数",depth:3},{id:"注意过滤器先于数学运算执行",text:"注意：过滤器先于数学运算执行",depth:3},{id:"测试对值提问",text:"测试：对值提问",depth:2},{id:"空白修剪多余的空格",text:"空白：修剪多余的空格",depth:2},{id:"问题所在",text:"问题所在",depth:3},{id:"修剪的作用",text:"修剪的作用",depth:3},{id:"修剪一侧",text:"修剪一侧",depth:3},{id:"两侧都修剪",text:"两侧都修剪",depth:3},{id:"混合使用修剪与不修剪",text:"混合使用修剪与不修剪",depth:3},{id:"表达式也能修剪",text:"表达式也能修剪",depth:3},{id:"何时修剪",text:"何时修剪",depth:3},{id:"综合运用",text:"综合运用",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"模板语法",headingTitle:"模板语法",frontmatter:{title:"模板语法",description:"模板的构成要素，用通俗的语言解释。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/loops-and-conditions/"},{title:"循环与条件"},{docs:"/docs/templating/types/"},{title:"类型与转换"},{docs:"/docs/templating/yaml/"},{title:"YAML 中的模板"},{docs:"/template-functions/"},{title:"模板函数参考"},{docs:"/template-functions/float/"},{title:'"`float` 过滤器"'},{docs:"/template-functions/default/"},{title:'"`default` 过滤器"'}],search:!1},description:"模板的构成要素，用通俗的语言解释。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);