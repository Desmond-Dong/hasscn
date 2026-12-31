"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a9g"],{ddp(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"调试模板",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试模板",children:"#"}),"调试模板"]}),`
`,(0,n.jsx)(s.p,{children:"每个模板作者都曾盯着一个不肯正常工作的模板，怀疑自己是不是疯了。你没有。模板本来就很难对付，即使是经验丰富的人也会一遍又一遍地犯同样的错误。本页将介绍一些工具和习惯，帮你把“为什么不能正常工作？”变成“啊，原来问题在这里”。"}),`
`,(0,n.jsxs)(s.h2,{id:"模板编辑器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#模板编辑器",children:"#"}),"模板编辑器"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 内置了一个模板编辑器，可以在你输入时实时显示模板的结果。从 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open 设置 > 工具 > 模板 in your Home Assistant instance."})})," 打开它。"]}),`
`,(0,n.jsx)(s.p,{children:"编辑器是你拥有的最快反馈循环。它可以："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实时显示模板的输出。"}),`
`,(0,n.jsx)(s.li,{children:"在结果上方以消息形式显示错误和警告。"}),`
`,(0,n.jsxs)(s.li,{children:["显示结果的类型，例如 ",(0,n.jsx)(s.strong,{children:"结果类型：字符串"})," 或 ",(0,n.jsx)(s.strong,{children:"结果类型：布尔值"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"显示模板何时更新，例如，当它监听的实体发生变化时。"}),`
`,(0,n.jsx)(s.li,{children:"可以访问你的所有实体，因此你可以用真实数据来测试模板。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关编辑器显示的所有内容，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#template-editor-tab",children:"模板编辑器标签页"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在模板中查找问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在模板中查找问题",children:"#"}),"在模板中查找问题"]}),`
`,(0,n.jsxs)(s.p,{children:["如果自动化或脚本中的模板行为异常，请先查看该次运行的追踪信息。它会显示哪一步出了问题以及错误信息。有关打开追踪信息的步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"查看自动化的追踪信息"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"要修复自动化、脚本或模板实体中的模板，请使用模板编辑器："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"从你的自动化、脚本或模板实体中复制模板。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open 设置 > 工具 > 模板 in your Home Assistant instance."})}),"，并将模板粘贴到",(0,n.jsx)(s.strong,{children:"模板编辑器"}),`中。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果模板使用了 ",(0,n.jsx)(s.code,{children:"trigger"})," 或 ",(0,n.jsx)(s.code,{children:"this"}),"，请在顶部用 ",(0,n.jsx)(s.code,{children:"{% set %}"})," 定义它们。有关步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#testing-a-template",children:"测试模板"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"结果"}),`下方检查输出。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果在结果上方或代替结果显示了消息，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/errors/index.html",children:"模板错误故障排除"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["检查",(0,n.jsx)(s.strong,{children:"结果类型"}),"。Home Assistant 会将模板的最终结果转换为它看起来像的类型，因此一个看起来是数字的传感器状态可能会显示为数字，即使它的值在模板内部是文本。要检查模板内部的值，请参阅",(0,n.jsx)(s.a,{href:"#check-what-a-value-actually-is",children:"检查值实际上是什么"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在结果下方，检查模板监听的内容。如果你期望的实体及其域（domain）都没有列出，那么当该实体变化时模板不会更新。如果编辑器显示模板监听所有状态变化事件，那么任何实体变化时它都会更新。详情请参阅",(0,n.jsx)(s.a,{href:"#when-does-my-template-run",children:"我的模板何时运行？"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["修改模板，直到结果符合你的预期。如果模板很长，先把它拆开。有关步骤，请参阅",(0,n.jsx)(s.a,{href:"#narrow-down-the-problem",children:"缩小问题范围"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果你用 ",(0,n.jsx)(s.code,{children:"{% set %}"})," 定义了 ",(0,n.jsx)(s.code,{children:"trigger"})," 或 ",(0,n.jsx)(s.code,{children:"this"}),"，请删除这些行。然后复制模板，并粘贴回你的自动化、脚本或模板实体中。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"缩小问题范围",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#缩小问题范围",children:"#"}),"缩小问题范围"]}),`
`,(0,n.jsx)(s.p,{children:"当一个长模板不能正常工作时，诀窍就是把它拆开。从你能得到的最小片段开始，一次只添加一个东西。一旦结果出错，你就确切地知道是哪个部分出了问题。这听起来很慢，但通常比盯着整个模板、指望问题自己跳出来要快。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Start here #}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Add the conversion #}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') | float(0) }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Add the rounding #}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') | float(0) | round(1) }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Add the full sentence #}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ states('sensor.outdoor_temperature')"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"           | float(0) | round(1) }}°C outside."})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5°C outside."'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"检查值实际上是什么",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查值实际上是什么",children:"#"}),"检查值实际上是什么"]}),`
`,(0,n.jsx)(s.p,{children:"当模板给出错误结果时，先显示原始值，看看你处理的是什么。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["在编辑器中，这个结果显示为数字，因为 Home Assistant 会将模板的最终结果转换为它看起来像的类型。但在模板内部，这个值是文本。实体状态始终是文本，即使它们看起来像数字。使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/typeof/index.html",children:(0,n.jsx)(s.code,{children:"typeof"})})," 来查看模板内部的类型："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states('sensor.outdoor_temperature') | typeof }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "str"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"str"})," 是“字符串（string）”的缩写，模板用它来指代文本。如果你在期望数字的地方看到了 ",(0,n.jsx)(s.code,{children:"str"}),"，这就是提示你需要用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,n.jsx)(s.code,{children:"float"})})," 或 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,n.jsx)(s.code,{children:"int"})})," 进行转换。输出中的 ",(0,n.jsx)(s.code,{children:"int"})," 和 ",(0,n.jsx)(s.code,{children:"float"})," 表示该值已经是整数或小数。"]}),`
`,(0,n.jsxs)(s.h2,{id:"检查属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查属性",children:"#"}),"检查属性"]}),`
`,(0,n.jsxs)(s.p,{children:["当你不确定一个实体有哪些属性时，可以用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/tojson/index.html",children:(0,n.jsx)(s.code,{children:"tojson"})})," 显示全部属性："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ state_attr('media_player.living_room', 'source_list') | tojson }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'["Spotify", "Bluetooth", "TV", "Radio"]\''})]})]})})}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"或者列出每个属性："}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for key, value in states.media_player.living_room.attributes.items() %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ key }}: {{ value }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  friendly_name: Living room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  volume_level: 0.35"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  source: Spotify"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  source_list: ['Spotify', 'Bluetooth', 'TV', 'Radio']"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"我的模板何时运行",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的模板何时运行",children:"#"}),"我的模板何时运行？"]}),`
`,(0,n.jsx)(s.p,{children:"一个常见的困惑来源是“为什么我的模板不更新？”，或者相反：“为什么它运行得这么频繁？”。Home Assistant 根据模板_内部_的内容来决定何时重新计算模板。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"实体状态。"})," 当你的模板读取一个状态，比如 ",(0,n.jsx)(s.code,{children:"states('sensor.temperature')"}),"，Home Assistant 会监视该实体。每当实体的状态变化时，模板就会重新运行。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"时间函数。"})," 使用 ",(0,n.jsx)(s.code,{children:"now()"}),"、",(0,n.jsx)(s.code,{children:"utcnow()"}),"、",(0,n.jsx)(s.code,{children:"today_at"}),"、",(0,n.jsx)(s.code,{children:"relative_time"}),"、",(0,n.jsx)(s.code,{children:"time_since"})," 或 ",(0,n.jsx)(s.code,{children:"time_until"})," 的模板会在每分钟开始时重新运行。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/dates-and-times/index.html#getting-the-current-time",children:"获取当前时间"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"其他变量。"})," 依赖于 ",(0,n.jsx)(s.code,{children:"this"}),"、",(0,n.jsx)(s.code,{children:"trigger"})," 或其他上下文变量的模板只在上下文变化时重新运行（新的触发器触发、实体更新）。"]}),`
`,(0,n.jsx)(s.p,{children:"如果你编写的模板不读取任何状态，也不使用这些时间函数，它会在启动时运行_一次_，之后不再运行。这对于常量值来说没问题，但当你希望模板对某些变化做出反应时，这是一个常见的陷阱。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"why-does-it-work-in-tools-but-not-in-my-automation"})}),`
`,(0,n.jsxs)(s.h2,{id:"为什么我的模板在工具中表现不同",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么我的模板在工具中表现不同",children:"#"}),"为什么我的模板在工具中表现不同？"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"模板编辑器"}),"会立即显示模板的结果。它会在你输入时以及模板所使用的状态变化时更新结果。这使它非常适合测试，但编辑器运行模板的方式与自动化或模板实体并不相同。模板可能在编辑器中正常工作而在自动化中不行，反之亦然。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"使用 `this` 或 `trigger` 的模板在编辑器中显示错误或空结果"}),`
`,(0,n.jsxs)(s.h3,{id:"症状-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状 1"]}),`
`,(0,n.jsxs)(s.p,{children:["你的模板使用了 ",(0,n.jsx)(s.code,{children:"this"})," 或 ",(0,n.jsx)(s.code,{children:"trigger"}),"，例如 ",(0,n.jsx)(s.code,{children:"{{ trigger.to_state.state }}"}),"。在",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，它显示错误，或者显示警告和空结果。"]}),`
`,(0,n.jsxs)(s.h4,{id:"原因",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原因",children:"#"}),"原因"]}),`
`,(0,n.jsxs)(s.p,{children:["编辑器没有 ",(0,n.jsx)(s.code,{children:"this"})," 和 ",(0,n.jsx)(s.code,{children:"trigger"})," 变量。Home Assistant 只在模板于某些地方运行时才提供它们，例如自动化或模板实体中。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，在模板顶部用 ",(0,n.jsx)(s.code,{children:"{% set %}"})," 自己定义这些变量，使用你期望的值。有关示例，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/where-to-use/index.html#testing-an-incoming-data-template",children:"测试传入数据的模板"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[`检查结果。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：编辑器显示模板在这些值下给出的结果。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"模板触发器没有反应"}),`
`,(0,n.jsxs)(s.h3,{id:"症状-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-2",children:"#"}),"症状 2"]}),`
`,(0,n.jsxs)(s.p,{children:["在",(0,n.jsx)(s.strong,{children:"模板编辑器"}),"中，模板的结果为 true，但带有模板触发器的自动化却没有启动。"]}),`
`,(0,n.jsxs)(s.h4,{id:"原因-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#原因-1",children:"#"}),"原因"]}),`
`,(0,n.jsx)(s.p,{children:"模板触发器只在模板的结果从 false 变为 true 时才做出反应。编辑器只显示当前结果。如果你加载自动化时结果已经是 true，触发器在结果再次变为 false 之前不会做出反应。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确保模板的结果为 false，例如，通过改变模板所检查的状态。"}),`
`,(0,n.jsxs)(s.li,{children:[`制造使结果变为 true 的变化。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：触发器做出反应，自动化启动。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"常见错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见错误",children:"#"}),"常见错误"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"传感器给出的是文本而不是数字。"})," 使用 ",(0,n.jsx)(s.code,{children:"| float(0)"})," 或 ",(0,n.jsx)(s.code,{children:"| int(0)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["实体是 ",(0,n.jsx)(s.code,{children:"unknown"})," 或 ",(0,n.jsx)(s.code,{children:"unavailable"}),"。"]})," 先用 ",(0,n.jsx)(s.code,{children:"if has_value(...)"})," 检查，或者给 ",(0,n.jsx)(s.code,{children:"float"})," 和 ",(0,n.jsx)(s.code,{children:"int"})," 提供一个回退值，例如 ",(0,n.jsx)(s.code,{children:"| float(0)"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"循环内变量的更改丢失了。"})," 使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,n.jsx)(s.code,{children:"namespace"})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"YAML 拒绝加载你的模板。"})," 检查引号。参见 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"模板在输出中显示为字面文本。"})," 该字段不支持模板，或者模板位于 ",(0,n.jsx)(s.code,{children:"{% raw %}"})," / ",(0,n.jsx)(s.code,{children:"{% endraw %}"})," 块内。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"模板在错误的时间计算。"})," 触发器和条件是在变化时检查的，而不是持续检查。依赖于 ",(0,n.jsx)(s.code,{children:"now()"})," 的模板条件只有在其他东西触发时才会重新检查。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"将文本与数字进行比较。"})," ",(0,n.jsx)(s.code,{children:"'6' < '10'"})," 是 ",(0,n.jsx)(s.code,{children:"False"}),"，因为文本是按字母顺序而不是按数值比较的。先在两边用 ",(0,n.jsx)(s.code,{children:"| float(0)"})," 或 ",(0,n.jsx)(s.code,{children:"| int(0)"})," 进行转换。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"常见的-python-错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见的-python-错误",children:"#"}),"常见的 Python 错误"]}),`
`,(0,n.jsxs)(s.p,{children:["模板使用 ",(0,n.jsx)(s.a,{href:"https://jinja.palletsprojects.com/",rel:"noopener noreferrer",target:"_blank",children:"Jinja2"}),"，这是一个构建在 Python 之上的模板引擎，但它的语法与 Python 并不相同。一些在 Python 中可行的东西在模板中不起作用："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["没有 ",(0,n.jsx)(s.code,{children:"print()"}),"。"]})," 使用 ",(0,n.jsx)(s.code,{children:"{{ expression }}"})," 来显示值。没有 print 语句。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["没有 ",(0,n.jsx)(s.code,{children:"import"}),"。"]})," 你不能导入模块。你可用的函数是",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"中的函数加上标准的 Jinja 过滤器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:[(0,n.jsx)(s.code,{children:"{{ }}"})," 内没有用于赋值的 ",(0,n.jsx)(s.code,{children:"="}),"。"]})," 使用 ",(0,n.jsx)(s.code,{children:"{% set name = value %}"})," 来创建变量。在 ",(0,n.jsx)(s.code,{children:"{{ }}"})," 内，",(0,n.jsx)(s.code,{children:"="})," 不存在。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"测试名称是小写的。"})," 在 Python 中，你写 ",(0,n.jsx)(s.code,{children:"is None"}),"。在模板中，",(0,n.jsx)(s.code,{children:"is"})," 用于运行一个测试，而测试名称是小写的，所以要写 ",(0,n.jsx)(s.code,{children:"is none"}),"。",(0,n.jsx)(s.code,{children:"is None"})," 会给出错误 ",(0,n.jsx)(s.code,{children:"No test named 'None'"}),"。作为值，",(0,n.jsx)(s.code,{children:"None"}),"、",(0,n.jsx)(s.code,{children:"True"})," 和 ",(0,n.jsx)(s.code,{children:"False"})," 大小写均可，例如 ",(0,n.jsx)(s.code,{children:"none"})," 或 ",(0,n.jsx)(s.code,{children:"None"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"没有 f-strings。"})," Python 的 ",(0,n.jsx)(s.code,{children:'f"hello {name}"'})," 不是模板语法。使用 ",(0,n.jsx)(s.code,{children:'"hello " ~ name'}),"（",(0,n.jsx)(s.code,{children:"~"})," 用于连接文本）或直接使用 ",(0,n.jsx)(s.code,{children:"{{ name }}"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsxs)(s.strong,{children:["没有 ",(0,n.jsx)(s.code,{children:"while"})," 循环。"]})," 模板只支持 ",(0,n.jsx)(s.code,{children:"for"})," 循环。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"列表和字典方法有限。"})," 只读方法如 ",(0,n.jsx)(s.code,{children:".items()"}),"、",(0,n.jsx)(s.code,{children:".values()"}),"、",(0,n.jsx)(s.code,{children:".keys()"}),"、",(0,n.jsx)(s.code,{children:".get()"}),"、",(0,n.jsx)(s.code,{children:".split()"}),"、",(0,n.jsx)(s.code,{children:".lower()"})," 和 ",(0,n.jsx)(s.code,{children:".upper()"})," 可以正常使用。会原地修改值的方法，如 ",(0,n.jsx)(s.code,{children:".append()"}),"、",(0,n.jsx)(s.code,{children:".pop()"})," 或 ",(0,n.jsx)(s.code,{children:".update()"}),"，会被视为不安全而阻止使用。要在循环迭代中逐步构建列表，请改用 ",(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,n.jsx)(s.code,{children:"namespace"})}),"。有关被阻止的方法及其替代方案，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/python-methods/index.html#methods-that-change-a-list",children:"修改列表的方法"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"后续步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["想查找特定的错误信息？参见",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/errors/index.html",children:"错误信息与修复方法"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["需要一个可用的示例来对比？浏览",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["想温习基础知识？回顾",(0,n.jsx)(s.a,{href:"/home-assistant/docs/templating/syntax/index.html",children:"模板语法"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 社区乐于提供帮助：加入 ",(0,n.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和期望结果，或者在",(0,n.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit"})," 上分享。提问时，请包含以下四项内容，通常几分钟内就会得到答案："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"你正在使用的模板（从编辑器中复制，在那里你可以看到它针对什么运行）。"}),`
`,(0,n.jsx)(s.li,{children:"你期望的结果是什么。"}),`
`,(0,n.jsx)(s.li,{children:"实际的结果或错误是什么。"}),`
`,(0,n.jsxs)(s.li,{children:["涉及的实体 ID（来自 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open 设置 > 工具 > 状态 in your Home Assistant instance."})}),"）。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时，解释或修复模板。`})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fdebugging.md"]={toc:[{id:"模板编辑器",text:"模板编辑器",depth:2},{id:"在模板中查找问题",text:"在模板中查找问题",depth:2},{id:"缩小问题范围",text:"缩小问题范围",depth:2},{id:"检查值实际上是什么",text:"检查值实际上是什么",depth:2},{id:"检查属性",text:"检查属性",depth:2},{id:"我的模板何时运行",text:"我的模板何时运行？",depth:2},{id:"为什么我的模板在工具中表现不同",text:"为什么我的模板在工具中表现不同？",depth:2},{id:"症状-1",text:"症状 1",depth:3},{id:"原因",text:"原因",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状-2",text:"症状 2",depth:3},{id:"原因-1",text:"原因",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"常见错误",text:"常见错误",depth:2},{id:"常见的-python-错误",text:"常见的 Python 错误",depth:2},{id:"后续步骤",text:"后续步骤",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2}],title:"调试模板",headingTitle:"调试模板",frontmatter:{title:"调试模板",description:"使用模板编辑器和一些好习惯来查找并修复模板中的错误。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/errors/"},{title:"错误信息与修复方法"},{docs:"/docs/templating/types/"},{title:"类型与转换"},{docs:"/template-functions/typeof/"},{title:'"`typeof` 函数"'},{docs:"/template-functions/has_value/"},{title:'"`has_value` 函数"'},{docs:"/template-functions/default/"},{title:'"`default` 过滤器"'},{docs:"/docs/templating/yaml/"},{title:"YAML 中的模板"},{url:"https://community.home-assistant.io/"},{title:"Home Assistant 社区论坛"}],search:!1},description:"使用模板编辑器和一些好习惯来查找并修复模板中的错误。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);