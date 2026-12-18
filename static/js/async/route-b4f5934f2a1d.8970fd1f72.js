"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bmv"],{zf4(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"yaml-中的模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的模板",children:"#"}),"YAML 中的模板"]}),`
`,(0,n.jsx)(e.p,{children:"大多数时候，模板都存放在 YAML 文件中。YAML 对引号和多行文本有自己的规则，而这些规则与模板的交互方式会让每个人都至少踩一次坑。本页介绍这些陷阱以及避开它们的模式。"}),`
`,(0,n.jsx)(e.p,{children:"当 YAML 让你吃亏时，不要难过。它会让每个人都吃亏。每当 Home Assistant 拒绝加载你的配置，而错误信息又让人摸不着头脑时，就回到本页来看看。"}),`
`,(0,n.jsxs)(e.h2,{id:"引号规则",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#引号规则",children:"#"}),"引号规则"]}),`
`,(0,n.jsxs)(e.p,{children:["单行模板_必须_用引号包裹。单引号（",(0,n.jsx)(e.code,{children:"'"}),"）或双引号（",(0,n.jsx)(e.code,{children:'"'}),"）都可以。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  # 正确：模板已加引号"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  value_template: \"{{ states('sensor.temp') | float > 20 }}\""})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True (when the sensor reports a value above 20)"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果不加引号，YAML 会尝试将 ",(0,n.jsx)(e.code,{children:"{{"})," 解析为流式映射（flow-style mapping）的开始并失败。这种情况下得到的错误信息可能令人困惑，所以如果有东西拒绝加载，请先检查你的引号。"]}),`
`,(0,n.jsxs)(e.p,{children:["单引号和双引号的效果相同，除了反斜杠（",(0,n.jsx)(e.code,{children:"\\"}),"）。在双引号内，YAML 会将反斜杠读取为转义序列的开始，例如 ",(0,n.jsx)(e.code,{children:"\\n"})," 表示换行。而一个不构成已知转义序列的反斜杠，比如正则表达式中的 ",(0,n.jsx)(e.code,{children:"\\d"}),"，会导致你的配置无法加载。在单引号内，反斜杠是普通字符。如果你的模板中包含反斜杠，请用单引号包裹它并在模板内部使用双引号，或者使用",(0,n.jsx)(e.a,{href:"#multi-line-templates",children:"多行模板"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"模板内部的引号",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板内部的引号",children:"#"}),"模板内部的引号"]}),`
`,(0,n.jsx)(e.p,{children:"如果模板本身包含引号，请用另一种引号来包裹它，以避免冲突。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  # 模板包含单引号，所以用双引号包裹"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  value_template: \"{{ is_state('light.kitchen', 'on') }}\""})}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  # 模板包含双引号，所以用单引号包裹"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  value_template: '{{ states[\"sensor.temp\"] }}'"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Both templates evaluate correctly without quote conflicts"'})]})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果你需要在同一个模板中同时使用两种引号，请改用多行字符串（见下文）。"}),`
`,(0,n.jsxs)(e.h2,{id:"多行模板",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多行模板",children:"#"}),"多行模板"]}),`
`,(0,n.jsxs)(e.p,{children:["当模板超过一行时，加引号会变得很痛苦。YAML 提供了两种无需引号即可跨多行书写文本的样式：",(0,n.jsx)(e.code,{children:">"})," 样式和 ",(0,n.jsx)(e.code,{children:"|"})," 样式。请根据你希望输出呈现的样子来选择。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:[(0,n.jsx)(e.code,{children:">"})," 样式（折叠，folded）"]})," 会将你的各行重新合并为一行，行与行之间用一个空格分隔。当你的模板实际上是一段长代码，只是为了让页面显示美观而拆分成多行时，请使用这种样式。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  value_template: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      states('sensor.temp') | float(0) > 20"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      and states('sensor.humidity') | float(0) < 60"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    }}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True (when both conditions are true)"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsxs)(e.strong,{children:[(0,n.jsx)(e.code,{children:"|"})," 样式（字面，literal）"]})," 会完全保留你书写的每一个换行符。当你的模板输出需要保留换行符时，比如多行的通知消息，请使用这种样式。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  message: |"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Today's summary:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Temperature: {{ states('sensor.temp') }}°C"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Humidity: {{ states('sensor.humidity') }}%"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Today's summary:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 22.5°C"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: 54%"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"--和---变体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#--和---变体",children:"#"}),(0,n.jsx)(e.code,{children:">-"})," 和 ",(0,n.jsx)(e.code,{children:"|-"})," 变体"]}),`
`,(0,n.jsxs)(e.p,{children:["末尾的 ",(0,n.jsx)(e.code,{children:"-"})," 会去除 YAML 文本末尾的换行符。你会经常看到它在 ",(0,n.jsx)(e.code,{children:"value_template"})," 中使用。对于模板的结果来说，这没有任何影响：Home Assistant 无论如何都会去除每个结果开头和结尾的空白字符。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  value_template: >-"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if states('sensor.outdoor_temp') | float(0) < 0 %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      freezing"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% else %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      not freezing"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "not freezing"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"多行块内部的缩进",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多行块内部的缩进",children:"#"}),"多行块内部的缩进"]}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"|"})," 或 ",(0,n.jsx)(e.code,{children:">"})," 块内部，YAML 会根据第一个非空行来确定缩进。之后的每一行都必须至少缩进到同样的程度。如果你混用了不同的缩进，YAML 会在缩进较少的那一行截断该块，其余部分会被 YAML 视为一个新的键。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  # 错误：第二行的缩进比第一行少"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  message: |"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Status Report"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Temperature: 22"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  # 正确：所有行共享相同的基础缩进"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  message: |"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Status Report"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Temperature: 22"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Status Report"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 22"})})]})})}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果你需要在特定行上使用更多缩进（例如居中的文本），请通过模板本身来实现，而不是使用额外的 YAML 缩进。"}),`
`,(0,n.jsxs)(e.h2,{id:"常见错误",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见错误",children:"#"}),"常见错误"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"单行模板未加引号"}),"。YAML 会对 ",(0,n.jsx)(e.code,{children:"{{"})," 报错。请加上引号。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"以引号开头却忘记闭合"}),"。这是长模板中常见的失误。拿不准时，请改用 ",(0,n.jsx)(e.code,{children:">-"})," 多行块。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["在需要保留换行符时使用了 ",(0,n.jsx)(e.code,{children:">"})]}),"。输出会变成一整行。请改用 ",(0,n.jsx)(e.code,{children:"|"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsxs)(e.strong,{children:["在 ",(0,n.jsx)(e.code,{children:"|"})," 或 ",(0,n.jsx)(e.code,{children:">"})," 块内部缩进不一致"]}),"。YAML 会在缩进最少的地方截断该块。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当模板无法正常工作时，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"页面会逐步讲解如何缩小问题范围。"]}),`
`,(0,n.jsxs)(e.h2,{id:"后续步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["关于这门语言本身的核心内容，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["当模板行为异常时，",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"页面会逐步讲解排查过程。"]}),`
`,(0,n.jsxs)(e.li,{children:["关于可以直接改编的现成示例，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 社区乐于快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗的语言描述需求时，为你解释或修复模板。`})})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fyaml.md"]={toc:[{id:"引号规则",text:"引号规则",depth:2},{id:"模板内部的引号",text:"模板内部的引号",depth:2},{id:"多行模板",text:"多行模板",depth:2},{id:"--和---变体",text:"`>-` 和 `|-` 变体",depth:3},{id:"多行块内部的缩进",text:"多行块内部的缩进",depth:2},{id:"常见错误",text:"常见错误",depth:2},{id:"后续步骤",text:"后续步骤",depth:2},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2}],title:"YAML 中的模板",headingTitle:"YAML 中的模板",frontmatter:{title:"YAML 中的模板",description:"YAML 中的引号规则、多行字符串以及模板的转义。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/syntax/"},{title:"模板语法"},{docs:"/docs/templating/debugging/"},{title:"调试模板"},{docs:"/docs/configuration/yaml/"},{title:"YAML 配置"}],search:!1},description:"YAML 中的引号规则、多行字符串以及模板的转义。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);