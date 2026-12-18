"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lmw"],{IWb(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"循环与条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#循环与条件",children:"#"}),"循环与条件"]}),`
`,(0,i.jsx)(e.p,{children:"到目前为止，我们看到的模板都很简单直接：读取一个值、显示它，或者做一点小计算。但一旦你的模板需要做出判断（“外面冷吗？”）或者遍历一组东西（“显示所有打开的灯”），你就需要更多的工具。"}),`
`,(0,i.jsx)(e.p,{children:"这就是本页要讲的内容。我们将介绍两个相互配合、能让模板功能强大得多的概念："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件（condition）"})," 是一个只有“是”或“否”两种答案的问题，它决定接下来发生什么。“前门开着吗？”“温度低于零度吗？”"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"循环（loop）"})," 是对列表中的每一项都执行一次相同操作的方法。“对于房子里的每一盏灯，显示它的名称和状态。”"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["两者都位于 ",(0,i.jsx)(e.code,{children:"{% ... %}"})," 标记之内，因为它们执行逻辑，但本身不会向输出添加任何内容。如果你曾经写过购物清单（“如果没有牛奶了，就把它加到清单里”）或者照着菜谱做菜（“对每个洋葱，切成细末”），这两种概念都会让你感到熟悉。"]}),`
`,(0,i.jsxs)(e.h2,{id:"使用-if-的条件语句",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-if-的条件语句",children:"#"}),"使用 if 的条件语句"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"if"})," 语句只有在其条件为真时才会运行其中的文本。当条件为假时，这些文本会被跳过。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if is_state('sun.sun', 'above_horizon') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    The sun is up."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    The sun is down."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The sun is up."'})]})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"把它读出来：“如果太阳在地平线之上，显示 'The sun is up'。否则，显示 'The sun is down'。”这正是这个模板所做的事情。"}),`
`,(0,i.jsxs)(e.p,{children:["每个 ",(0,i.jsx)(e.code,{children:"if"})," 都必须用 ",(0,i.jsx)(e.code,{children:"{% endif %}"})," 关闭。",(0,i.jsx)(e.code,{children:"{% else %}"})," 部分是可选的，但通常很有用。"]}),`
`,(0,i.jsxs)(e.h3,{id:"使用-elif-实现多条路径",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-elif-实现多条路径",children:"#"}),"使用 elif 实现多条路径"]}),`
`,(0,i.jsxs)(e.p,{children:["当结果不止两种时，可以使用 ",(0,i.jsx)(e.code,{children:"{% elif %}"}),"（“else if”）把多个条件串联起来。Home Assistant 会按顺序检查它们，并运行第一个为真的分支。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = states('sensor.outdoor_temperature') | float(0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if temp < 0 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Freezing."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif temp < 15 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Cold."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif temp < 25 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Comfortable."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Warm."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Comfortable."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你可以根据需要添加任意多个 ",(0,i.jsx)(e.code,{children:"elif"})," 分支。"]}),`
`,(0,i.jsxs)(e.h3,{id:"用于单行代码的内联-if",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用于单行代码的内联-if",children:"#"}),"用于单行代码的内联 if"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你只需要在两个值之间做选择，可以把 ",(0,i.jsx)(e.code,{children:"if"})," 写在一行上。在 ",(0,i.jsx)(e.code,{children:"{{ ... }}"})," 内部，这通常比写一整个 ",(0,i.jsx)(e.code,{children:"if/else"})," 块更方便。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = 22 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ 'warm' if temp > 20 else 'cool' }}."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is warm."'})]})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"从左到右读：“warm，如果温度超过 20，否则 cool”。就像自然的英语一样。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用-for-的循环语句",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-for-的循环语句",children:"#"}),"使用 for 的循环语句"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"for"})," 循环会对列表中的每一项重复执行它里面的内容。紧跟在 ",(0,i.jsx)(e.code,{children:"for"})," 后面的单词是你自己起的名字；每次循环运行时，它都保存着当前这一项。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ light.name }}: {{ light.state }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Kitchen: on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Living Room: off"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bedroom: off"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["用通俗的话说：“对于灯列表中的每一盏灯，显示它的名称和状态”。名称 ",(0,i.jsx)(e.code,{children:"light"})," 只是一个标签；你可以把它叫做 ",(0,i.jsx)(e.code,{children:"x"}),"、",(0,i.jsx)(e.code,{children:"item"})," 或 ",(0,i.jsx)(e.code,{children:"thingy"}),"，它照样能工作。"]}),`
`,(0,i.jsxs)(e.p,{children:["每个 ",(0,i.jsx)(e.code,{children:"for"})," 都必须用 ",(0,i.jsx)(e.code,{children:"{% endfor %}"})," 关闭。"]}),`
`,(0,i.jsxs)(e.h3,{id:"在-for-中使用-if-进行过滤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-for-中使用-if-进行过滤",children:"#"}),"在 for 中使用 if 进行过滤"]}),`
`,(0,i.jsxs)(e.p,{children:["你可以在 ",(0,i.jsx)(e.code,{children:"for"})," 循环末尾加上 ",(0,i.jsx)(e.code,{children:"if"}),"，让它跳过不满足条件的项："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Lights that are on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light if light.state == 'on' %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - {{ light.name }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Lights that are on:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - Hallway"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这可以读作：“对于灯列表中的每一盏灯，如果它的状态是 'on'，就显示一个带名称的列表项”。不匹配的项会被跳过。"}),`
`,(0,i.jsxs)(e.h3,{id:"了解当前进度loop-变量",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解当前进度loop-变量",children:"#"}),"了解当前进度：loop 变量"]}),`
`,(0,i.jsxs)(e.p,{children:["在循环内部，模板会提供一个名为 ",(0,i.jsx)(e.code,{children:"loop"})," 的特殊变量，告诉你当前进行到哪里了。以下是你最常用到的字段："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"loop.first"}),"：第一次循环时为 ",(0,i.jsx)(e.code,{children:"True"}),"，否则为 ",(0,i.jsx)(e.code,{children:"False"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"loop.last"}),"：最后一次循环时为 ",(0,i.jsx)(e.code,{children:"True"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"loop.index"}),"：当前位置，从 1 开始。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"loop.index0"}),"：当前位置，从 0 开始（如果你有编程经验会很顺手）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"loop.length"}),"：列表项的总数。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"当你想把列表格式化得整齐一些时，“最后一项”的判断就很有用："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for person in states.person %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ loop.index }}. {{ person.name }}{% if not loop.last %},{% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  1. Frenck,"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  2. Paulus,"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  3. Zack"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"逗号会加在除最后一项之外的每一项后面。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用-set-的变量",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-set-的变量",children:"#"}),"使用 set 的变量"]}),`
`,(0,i.jsxs)(e.p,{children:["模板可能会变得很长，而把同样的内容写两遍会让它更难阅读。",(0,i.jsx)(e.code,{children:"set"})," 允许你给一个值起个名字，以便重复使用。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = states('sensor.outdoor_temperature') | float(0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set unit = state_attr('sensor.outdoor_temperature',"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                            'unit_of_measurement') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  It is {{ temp | round(1) }} {{ unit }} outside."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "It is 22.5 °C outside."'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["现在 ",(0,i.jsx)(e.code,{children:"temp"})," 和 ",(0,i.jsx)(e.code,{children:"unit"})," 可以在模板的任何地方使用。如果传感器的名称变了，你只需要更新一处。"]}),`
`,(0,i.jsxs)(e.h3,{id:"一个常见的坑变量与循环",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#一个常见的坑变量与循环",children:"#"}),"一个常见的坑：变量与循环"]}),`
`,(0,i.jsx)(e.p,{children:"这里有一个几乎每个人都会至少踩一次的坑。在循环内部修改的变量，在循环结束后不会保留下来。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set count = 0 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light if light.state == 'on' %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set count = count + 1 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ count }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["你可能以为 ",(0,i.jsx)(e.code,{children:"count"})," 最后会是 3（或者有多少盏灯开着就是多少），但事实并非如此。循环内部的 ",(0,i.jsx)(e.code,{children:"set count = count + 1"})," 每次都会创建一个全新的 ",(0,i.jsx)(e.code,{children:"count"}),"，它只存在于那一次循环迭代中。外层的 ",(0,i.jsx)(e.code,{children:"count"})," 从未改变。"]}),`
`,(0,i.jsxs)(e.p,{children:["解决办法是使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,i.jsx)(e.code,{children:"namespace"})}),"。可以把命名空间想象成一个存放值的小盒子。对盒子内部内容的修改会保留下来，因为你更新的是盒子本身，而不是替换它。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set ns = namespace(count=0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light if light.state == 'on' %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set ns.count = ns.count + 1 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ ns.count }}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["第一次看到会觉得奇怪，但很快就会习惯。每当需要在循环内部计数或累积结果时，就使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,i.jsx)(e.code,{children:"namespace"})}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"提前跳出循环",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提前跳出循环",children:"#"}),"提前跳出循环"]}),`
`,(0,i.jsx)(e.p,{children:"有时你希望循环在到达列表末尾之前就停止。Home Assistant 为此提供了两个额外的语句："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"{% break %}"})," 立即停止循环。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"{% continue %}"})," 跳过当前项，直接处理下一项。"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {# Show the first three lights that are on #}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set ns = namespace(shown=0) %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for light in states.light %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if light.state != 'on' %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% continue %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if ns.shown >= 3 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% break %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ light.name }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% set ns.shown = ns.shown + 1 %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Kitchen"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Hallway"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Desk"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["这个例子会跳过关闭的灯（使用 ",(0,i.jsx)(e.code,{children:"continue"}),"），并在显示三盏之后完全停止（使用 ",(0,i.jsx)(e.code,{children:"break"}),"）。"]}),`
`,(0,i.jsxs)(e.h2,{id:"do-语句",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#do-语句",children:"#"}),"do 语句"]}),`
`,(0,i.jsxs)(e.p,{children:["你可能会在其他 Jinja 文档中看到 ",(0,i.jsx)(e.code,{children:"{% do %}"}),"。它运行一个表达式但不输出任何内容，在原生 Jinja 中，它常用于像 ",(0,i.jsx)(e.code,{children:"{% do items.append(value) %}"})," 这样修改列表的操作。"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 的模板环境是沙箱化的。出于安全考虑，像 ",(0,i.jsx)(e.code,{children:".append()"}),"、",(0,i.jsx)(e.code,{children:".pop()"})," 和 ",(0,i.jsx)(e.code,{children:".update()"})," 这类修改（mutation）方法是被禁止的，因此在 Home Assistant 模板中很少需要用到 ",(0,i.jsx)(e.code,{children:"{% do %}"}),"。要在循环迭代之间累积列表或计数器，请改用带 ",(0,i.jsx)(e.code,{children:"{% set %}"})," 的 ",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,i.jsx)(e.code,{children:"namespace"})}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"下一步",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下一步",children:"#"}),"下一步"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["有关可在 ",(0,i.jsx)(e.code,{children:"if"})," 条件中使用的过滤器和测试的完整列表，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["常见的计数和聚合模式请查看",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"页面。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 YAML 中使用这些语句时，请随时参考 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/templating/yaml/index.html",children:"YAML 中的模板"}),"页面以了解引号规则。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Floops-and-conditions.md"]={toc:[{id:"使用-if-的条件语句",text:"使用 if 的条件语句",depth:2},{id:"使用-elif-实现多条路径",text:"使用 elif 实现多条路径",depth:3},{id:"用于单行代码的内联-if",text:"用于单行代码的内联 if",depth:3},{id:"使用-for-的循环语句",text:"使用 for 的循环语句",depth:2},{id:"在-for-中使用-if-进行过滤",text:"在 for 中使用 if 进行过滤",depth:3},{id:"了解当前进度loop-变量",text:"了解当前进度：loop 变量",depth:3},{id:"使用-set-的变量",text:"使用 set 的变量",depth:2},{id:"一个常见的坑变量与循环",text:"一个常见的坑：变量与循环",depth:3},{id:"提前跳出循环",text:"提前跳出循环",depth:2},{id:"do-语句",text:"do 语句",depth:2},{id:"下一步",text:"下一步",depth:2}],title:"循环与条件",headingTitle:"循环与条件",frontmatter:{title:"循环与条件",description:"在模板中使用 if、for 和 set 进行判断并重复执行工作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/template-functions/namespace/"},{title:'"`namespace` 函数"'},{docs:"/template-functions/range/"},{title:'"`range` 函数"'},{docs:"/template-functions/iif/"},{title:'"`iif` 函数"'},{docs:"/docs/templating/patterns/"},{title:"常见模板模式"},{docs:"/docs/templating/syntax/"},{title:"模板语法"}],search:!1},description:"在模板中使用 if、for 和 set 进行判断并重复执行工作。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);