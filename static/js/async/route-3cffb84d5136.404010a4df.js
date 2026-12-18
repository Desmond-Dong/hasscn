"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ibv"],{ZbM(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"常见模板模式",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见模板模式",children:"#"}),"常见模板模式"]}),`
`,(0,r.jsx)(e.p,{children:"当你能找到一个已经实现了你所需功能的示例时，模板才能发挥最大作用。本页面收集了那些反复出现的场景的实用配方：统计数量、汇总数据、生成通顺的句子，以及处理可能缺失的值。"}),`
`,(0,r.jsx)(e.p,{children:"每个配方都会说明它的作用，展示一个可用的模板，并链接到所用函数的参考页面。复制你需要的模板，替换成你自己的实体 ID，再调整措辞即可。"}),`
`,(0,r.jsxs)(e.h2,{id:"统计实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计实体",children:"#"}),"统计实体"]}),`
`,(0,r.jsx)(e.p,{children:"统计是模板最常见的用途之一。“有多少盏灯开着？”“有多少扇窗开着？”这些模板每次都遵循相同的结构：列出实体、过滤它们、统计结果。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
如果你只需要知道这些实体中是否有任何一个处于开启状态，可以使用`,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"分组辅助元素（Group helper）"}),"将它们聚合起来。默认情况下，只要至少有一个成员开启，它的状态就是开启。但它不会显示数量，所以要统计数量，请使用下面的模板之一。"]})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"统计有多少盏灯开着："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states.light | selectattr('state', 'eq', 'on') | list | count }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["从左到右阅读这个模板：取出所有的灯，只保留状态为 ",(0,r.jsx)(e.code,{children:"on"})," 的，将其转换为列表，然后统计列表中的项目数。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"统计有多少扇门开着："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    states.binary_sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('attributes.device_class', 'eq', 'door')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('state', 'eq', 'on')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | list | count"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这里的过滤更严格。首先只保留设备类别（device class）为 ",(0,r.jsx)(e.code,{children:"door"})," 的二进制传感器，然后只保留状态为 ",(0,r.jsx)(e.code,{children:"on"})," 的（表示门的二进制传感器在门打开时报告 ",(0,r.jsx)(e.code,{children:"on"}),"）。"]}),`
`,(0,r.jsxs)(e.p,{children:["参见 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,r.jsx)(e.code,{children:"selectattr"})}),"、",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/list/index.html",children:(0,r.jsx)(e.code,{children:"list"})})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/wordcount/index.html",children:(0,r.jsx)(e.code,{children:"count"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"查找最高或最低值",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找最高或最低值",children:"#"}),"查找最高或最低值"]}),`
`,(0,r.jsx)(e.p,{children:"当你有多个同类传感器时，你常常想找出其中的极值。最暖和的房间。最冷的冰箱。电量最低的电池。最大的功率。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"分组辅助元素（Group helper）"}),"可以从一组传感器中选取最小值、最大值或平均值，并将其作为一个普通传感器呈现。如果你只需要这个值，就无需使用模板。"]})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"电量最低的电池："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    states.sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('attributes.device_class', 'eq', 'battery')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('entity_id', 'has_value')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | map(attribute='state')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | map('float')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | min"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | round(0)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}%"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "18%"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["我们收集所有电池传感器，使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,r.jsx)(e.code,{children:"has_value"})})," 移除任何处于 ",(0,r.jsx)(e.code,{children:"unknown"})," 或 ",(0,r.jsx)(e.code,{children:"unavailable"})," 状态的传感器，将它们的状态转换为数字，然后由 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/min/index.html",children:(0,r.jsx)(e.code,{children:"min"})})," 选出最小值。",(0,r.jsx)(e.code,{children:"| float"})," 转换非常重要，因为传感器状态是文本，按字母顺序比较文本会得到错误的结果（",(0,r.jsx)(e.code,{children:'"9"'})," 会胜过 ",(0,r.jsx)(e.code,{children:'"23"'}),"，因为 ",(0,r.jsx)(e.code,{children:'"9"'})," 排在 ",(0,r.jsx)(e.code,{children:'"2"'})," 之后）。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"最暖和的房间（带房间名称）："})}),`
`,(0,r.jsxs)(e.p,{children:["上一个示例只给出了值，却没有说明它来自哪个传感器。当你两者都需要时，可以遍历传感器，并用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,r.jsx)(e.code,{children:"namespace"})})," 记录胜出者："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temps = states.sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'temperature')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('entity_id', 'has_value')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | list %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set ns = namespace(warmest=temps[0]) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for sensor in temps %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if sensor.state | float > ns.warmest.state | float %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% set ns.warmest = sensor %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ ns.warmest.name }}: {{ ns.warmest.state }}°C"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen: 23.5°C"'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"过滤方式与之前相同，但这次不是提取值后丢失它们所属的实体信息，而是保留完整的实体引用。循环将每个传感器的状态作为数字进行比较，并记住胜出者。最后，我们就可以同时显示名称和值。"}),`
`,(0,r.jsxs)(e.p,{children:["另请参见 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,r.jsx)(e.code,{children:"map"})})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/namespace/index.html",children:(0,r.jsx)(e.code,{children:"namespace"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"从传感器安全地获取数字",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从传感器安全地获取数字",children:"#"}),"从传感器安全地获取数字"]}),`
`,(0,r.jsx)(e.p,{children:"这一节值得单独列出，因为它实在太常用了。传感器返回的状态是文本，即使内容看起来像数字。如果你直接对这段文本进行数学运算，就会报错。解决方法始终相同：带后备值进行转换。"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set temp = states('sensor.outdoor_temperature') | float(0) %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ temp | round(1) }}°C"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5°C"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["小数使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,r.jsx)(e.code,{children:"float(0)"})}),"，整数使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/int/index.html",children:(0,r.jsx)(e.code,{children:"int(0)"})}),"。括号中的 ",(0,r.jsx)(e.code,{children:"0"})," 是后备值：如果传感器离线或报告了无法转换为数字的内容，模板会使用 ",(0,r.jsx)(e.code,{children:"0"})," 而不是崩溃。"]}),`
`,(0,r.jsxs)(e.p,{children:["请选择一个对你的场景有意义后备值。对于温度，",(0,r.jsx)(e.code,{children:"0"})," 可能具有误导性。对于计数器，",(0,r.jsx)(e.code,{children:"0"})," 没问题。对于功率，",(0,r.jsx)(e.code,{children:"0"})," 是准确的。想一想出错时应该发生什么。"]}),`
`,(0,r.jsxs)(e.h2,{id:"用名称列表构建句子",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用名称列表构建句子",children:"#"}),"用名称列表构建句子"]}),`
`,(0,r.jsx)(e.p,{children:"发送通知时，写成“厨房、走廊、书桌”显得很机械。“厨房、走廊和书桌已开启。”读起来好得多。下面这个模板使用规范的牛津逗号来完成这种格式化："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"所有开启的灯，合成一句话："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set lights = states.light"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('state', 'eq', 'on')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | map(attribute='name') | list %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if lights | count == 0 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    No lights are on."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif lights | count == 1 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ lights[0] }} is on."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% elif lights | count == 2 %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ lights[0] }} and {{ lights[1] }} are on."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ lights[:-1] | join(', ') }}, and {{ lights[-1] }} are on."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Kitchen, Hallway, and Desk are on."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这个模板处理三种情况：没有、恰好一个、或多个。关键在于 ",(0,r.jsx)(e.code,{children:"lights[:-1]"})," 表示“除最后一项外的所有项目”，而 ",(0,r.jsx)(e.code,{children:"lights[-1]"})," 表示“最后一项”。这样我们就能在最后一个名称前加上“and”。"]}),`
`,(0,r.jsxs)(e.p,{children:["参见 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/join/index.html",children:(0,r.jsx)(e.code,{children:"join"})})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,r.jsx)(e.code,{children:"map"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"选择正确的词单复数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择正确的词单复数",children:"#"}),"选择正确的词：单复数"]}),`
`,(0,r.jsxs)(e.p,{children:["“1 扇门开着”和“3 扇门开着”都需要听起来正确。模板使用一个小的",(0,r.jsxs)(e.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#inline-if-for-one-liners",children:["内联 ",(0,r.jsx)(e.code,{children:"if"})]})," 来处理这个问题。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set count = states.binary_sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'door')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('state', 'eq', 'on') | list | count %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ count }} door{{ 's' if count != 1 }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{- ' is' if count == 1 else ' are' }} open."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2 doors are open."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这里有两个小技巧：",(0,r.jsx)(e.code,{children:"{{ 's' if count != 1 }}"})," 在数量不为 1 时添加一个 ",(0,r.jsx)(e.code,{children:"s"}),"（所以是“doors”而不是“door”），而 ",(0,r.jsx)(e.code,{children:"{{ 'is' if count == 1 else 'are' }}"})," 选择正确的动词。"]}),`
`,(0,r.jsxs)(e.h2,{id:"时间差",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间差",children:"#"}),"时间差"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 会记录每个状态最后一次变化的时间，你可以在模板中从任何状态获取该时间戳。这就打开了“多久之前”这类问题的大门。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"前门多久之前发生了变化？"})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  The front door changed {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    time_since(states.binary_sensor.front_door.last_changed)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }} ago."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The front door changed 15 minutes ago."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,r.jsx)(e.code,{children:"time_since"})})," 会生成易于阅读的文本，例如“15 minutes”或“2 hours”。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"是否已经超过 10 分钟？"})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    (now() - states.binary_sensor.front_door.last_changed)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    .total_seconds() > 600"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"now()"})," 给你当前时刻。两个时刻相减得到它们之间的时长。",(0,r.jsx)(e.code,{children:".total_seconds()"})," 将该时长转换为秒数，而 ",(0,r.jsx)(e.code,{children:"600"})," 就是十分钟。这个模式非常适合“仅在前门打开超过 10 分钟时才通知我”这类条件。"]}),`
`,(0,r.jsxs)(e.p,{children:["参见 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/now/index.html",children:(0,r.jsx)(e.code,{children:"now"})})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/time_since/index.html",children:(0,r.jsx)(e.code,{children:"time_since"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"格式化时间戳",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#格式化时间戳",children:"#"}),"格式化时间戳"]}),`
`,(0,r.jsxs)(e.p,{children:["人们阅读日期和时间的方式五花八门。模板使用 ",(0,r.jsx)(e.code,{children:"strftime"}),"（标准的日期格式化工具）将时间戳转换成你想要的任何形式。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ now().strftime('%A %B %-d at %H:%M') }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Saturday April 4 at 14:30"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["那些神秘的字符（",(0,r.jsx)(e.code,{children:"%A"}),"、",(0,r.jsx)(e.code,{children:"%B"}),"、",(0,r.jsx)(e.code,{children:"%H"}),"、",(0,r.jsx)(e.code,{children:"%M"}),"）是格式代码。每个代码代表日期或时间的一部分。你可以将它们与普通文本自由组合。"]}),`
`,(0,r.jsx)(e.p,{children:"常用代码："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"%H:%M"})," 表示 24 小时制时间（",(0,r.jsx)(e.code,{children:"14:30"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"%I:%M %p"})," 表示带 AM/PM 的 12 小时制时间（",(0,r.jsx)(e.code,{children:"02:30 PM"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"%A"})," 表示完整的星期名称（",(0,r.jsx)(e.code,{children:"Saturday"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"%B"})," 表示完整的月份名称（",(0,r.jsx)(e.code,{children:"April"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"%Y-%m-%d"})," 表示 ISO 风格的日期（",(0,r.jsx)(e.code,{children:"2026-04-04"}),"）。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果你需要不常见的格式，Python 文档中有",(0,r.jsx)(e.a,{href:"https://docs.python.org/3/library/datetime.html#strftime-and-strptime-format-codes",rel:"noopener noreferrer",target:"_blank",children:"完整的格式代码列表"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"跨传感器求和",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跨传感器求和",children:"#"}),"跨传感器求和"]}),`
`,(0,r.jsx)(e.p,{children:"当你有多个测量同一事物的传感器时，对它们求和就能得到整个家庭的总值。总功率、总用水量、在家总人数。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
带有 `,(0,r.jsx)(e.code,{children:"sum"})," 类型的",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/group/index.html",children:"分组辅助元素（Group helper）"}),"会对其成员求和，并将结果作为一个传感器呈现。特别是对于能源，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"会自动处理总量。"]})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"所有功率传感器的总功率："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ states.sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'power')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('entity_id', 'has_value')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | map(attribute='state') | map('float') | sum | round(1) }} W"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "427.3 W"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["步骤：只保留功率传感器，跳过离线的，提取它们的状态，转换为数字，求和，并对总数四舍五入。参见 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/sum/index.html",children:(0,r.jsx)(e.code,{children:"sum"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"解析-json",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解析-json",children:"#"}),"解析 JSON"]}),`
`,(0,r.jsxs)(e.p,{children:["REST 传感器、MQTT 主题和命令行传感器通常以 JSON 形式返回数据。",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/from_json/index.html",children:(0,r.jsx)(e.code,{children:"from_json"})})," 将 JSON 文本转换为可以用点和方括号读取的内容。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set data = \'{"temp": 22.5, "humidity": 60}\' | from_json %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: {{ data.temp }}°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: {{ data.humidity }}%"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Temperature: 22.5°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Humidity: 60%"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["在实际使用中，你会传入一个变量（例如来自 MQTT 载荷的 ",(0,r.jsx)(e.code,{children:"value"}),"），而不是硬编码的文本。"]}),`
`,(0,r.jsxs)(e.h2,{id:"处理缺失值",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理缺失值",children:"#"}),"处理缺失值"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 实体可能会消失、离线或报告 ",(0,r.jsx)(e.code,{children:"unknown"}),"。不处理这些情况的模板会产生嘈杂的输出或直接报错。请加上安全网。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsxs)(e.strong,{children:["使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/default/index.html",children:(0,r.jsx)(e.code,{children:"default"})}),"："]})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ state_attr('sensor.might_not_exist', 'unit') | default('not available', true) }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "not available"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/default/index.html",children:(0,r.jsx)(e.code,{children:"default"})})," 过滤器会用你选择的值替换缺失值。当第二个参数为 ",(0,r.jsx)(e.code,{children:"true"})," 时，它还会替换 ",(0,r.jsx)(e.code,{children:"None"}),"，而 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/state_attr/index.html",children:(0,r.jsx)(e.code,{children:"state_attr"})})," 在实体或属性缺失时返回的就是 ",(0,r.jsx)(e.code,{children:"None"}),"。",(0,r.jsx)(e.code,{children:"default"})," 对 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/states/index.html",children:(0,r.jsx)(e.code,{children:"states"})})," 无济于事：对于缺失的实体，",(0,r.jsx)(e.code,{children:"states()"})," 返回文本 ",(0,r.jsx)(e.code,{children:"unknown"}),"，这并不是缺失值。要检查实体，请使用 ",(0,r.jsx)(e.code,{children:"has_value"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsxs)(e.strong,{children:["使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,r.jsx)(e.code,{children:"has_value"})}),"："]})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% if has_value('sensor.outdoor_temperature') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ states('sensor.outdoor_temperature') }}°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% else %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    Temperature is not available."})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endif %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5°C"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当你希望对缺失数据采用完全不同的分支，而不仅仅是替换一个词时，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/has_value/index.html",children:(0,r.jsx)(e.code,{children:"has_value"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"按设备类别查找实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按设备类别查找实体",children:"#"}),"按设备类别查找实体"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"设备类别（device class）"}),"告诉 Home Assistant 传感器测量的是什么类型的东西：温度、湿度、电池、功率、门、运动等等。按设备类别过滤是找出“所有 X 类传感器”最可靠的方式，无需逐一列出名称。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
在仪表盘上，`,(0,r.jsx)(e.a,{href:"/home-assistant/dashboards/tile/index.html",children:"Tile 卡片"}),"网格可以清晰地展示单个实体。当你需要在自动化或通知中以文本形式呈现结果时，模板才是合适的工具。"]})}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"家中所有温度传感器："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for sensor in states.sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'temperature')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('entity_id', 'has_value') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ sensor.name }}: {{ sensor.state }}°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Living room: 22.5°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Kitchen: 23.5°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Bedroom: 20.1°C"})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"所有打开的门和窗："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    states.binary_sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('attributes.device_class', 'in', ['door', 'window'])"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('state', 'eq', 'on')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | map(attribute='name') | join(', ')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front door, Kitchen window"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这个模式始终相同：取出实体列表，只保留你关心的设备类别，去掉离线的，然后对剩余列表做任何你需要的事情。将 ",(0,r.jsx)(e.code,{children:"temperature"})," 换成 ",(0,r.jsx)(e.code,{children:"humidity"}),"、",(0,r.jsx)(e.code,{children:"battery"}),"、",(0,r.jsx)(e.code,{children:"power"})," 或任何其他设备类别，即可覆盖不同类型的传感器。"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"特定楼层上的所有温度传感器："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set floor_sensors = floor_entities('first_floor') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for entity in floor_sensors %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% if entity.startswith('sensor.')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       and is_state_attr(entity, 'device_class', 'temperature') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{ state_attr(entity, 'friendly_name') }}: {{ states(entity) }}°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {% endif %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Living room: 22.5°C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Kitchen: 23.5°C"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这将 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/floor_entities/index.html",children:(0,r.jsx)(e.code,{children:"floor_entities"})})," 与设备类别检查结合在一起。如果你想改为按区域或标签过滤，可以用相同结构使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:(0,r.jsx)(e.code,{children:"area_entities"})})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/label_entities/index.html",children:(0,r.jsx)(e.code,{children:"label_entities"})}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"按标签聚合实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按标签聚合实体",children:"#"}),"按标签聚合实体"]}),`
`,(0,r.jsx)(e.p,{children:"标签让你能以不匹配区域/楼层结构的方式对实体进行分组。一个经典用途是收集你想要一起控制的所有东西，例如“供暖区域”中的所有 TRV（恒温散热器阀）或所有散热器。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"任何正在请求供暖的散热器（锅炉需求信号）："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    label_entities('Heating Zone')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | select('is_state_attr', 'hvac_action', 'heating')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    | list | count > 0"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["只要至少有一个带有 ",(0,r.jsx)(e.code,{children:"Heating Zone"})," 标签的气候实体的 ",(0,r.jsx)(e.code,{children:"hvac_action"})," 属性被设置为 ",(0,r.jsx)(e.code,{children:"heating"}),"，这个模板就返回 ",(0,r.jsx)(e.code,{children:"True"}),"。把它放进一个带有 ",(0,r.jsx)(e.code,{children:"device_class: heat"})," 的模板二进制传感器中，你就得到了一个锅炉需求信号。再把它添加为模板触发器，你就可以在恰好需要供暖时打开锅炉。"]}),`
`,(0,r.jsxs)(e.h2,{id:"哪个实体最近发生了变化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪个实体最近发生了变化",children:"#"}),"哪个实体最近发生了变化"]}),`
`,(0,r.jsxs)(e.p,{children:["当你有一组相似的传感器（门、运动、窗）时，你有时想知道哪一个最后处于活动状态。每个状态都记录着 ",(0,r.jsx)(e.code,{children:"last_changed"})," 时间戳，因此你可以按它排序。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set doors = states.binary_sensor"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | selectattr('attributes.device_class', 'eq', 'door')"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"     | list %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set latest = doors | max(attribute='last_changed') %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ latest.name }} changed {{ time_since(latest.last_changed) }} ago."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front door changed 3 minutes ago."'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"保持最后值忽略间歇性掉线",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保持最后值忽略间歇性掉线",children:"#"}),"保持最后值（忽略间歇性掉线）"]}),`
`,(0,r.jsxs)(e.p,{children:["一个短暂变为 ",(0,r.jsx)(e.code,{children:"unknown"})," 或 ",(0,r.jsx)(e.code,{children:"unavailable"})," 的传感器可能会破坏你的自动化。基于触发器的模板传感器可以让你在掉线期间冻结数值，使下游的模板看到一个稳定的数字。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  template:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: sensor.outdoor_temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          not_to:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - unknown"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - unavailable"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      sensor:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        - name: "Outdoor temperature (held)"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          unique_id: outdoor_temperature_held"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          state: \"{{ states('sensor.outdoor_temperature') }}\""})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          device_class: temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          state_class: measurement"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          unit_of_measurement: "°C"'})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5 (even when the original sensor briefly goes unavailable)"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["触发器使用了 ",(0,r.jsx)(e.code,{children:"not_to"}),"，因此传感器只会在源报告真实值时更新。在两次更新之间，保持传感器会保留它上一次的值。如果你希望在长时间中断时收到通知，可以将它与针对原始传感器的长期报警配合使用。"]}),`
`,(0,r.jsxs)(e.h2,{id:"锁存保持某个条件直到另一个条件将其清除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁存保持某个条件直到另一个条件将其清除",children:"#"}),"锁存：保持某个条件，直到另一个条件将其清除"]}),`
`,(0,r.jsx)(e.p,{children:"有时一个条件需要“锁存”：一旦变为真，它就保持为真，直到另一个条件将其清除。带滞回的供暖控制就是一个常见的例子。当温度降到 18° 以下时打开加热器，保持开启直到温度升到 20° 以上。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
对于供暖场景，`,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/generic_thermostat/index.html",children:"通用恒温器（Generic thermostat）"}),"集成内置了滞回功能。对于通用的双阈值开关，请参见",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/threshold/index.html",children:"阈值辅助元素（Threshold helper）"}),"。"]})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    states('sensor.temperature') | float(20) < 18"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    or (this.state == 'on'"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        and states('sensor.temperature') | float(20) < 20)"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "True"'})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["把它读出来就是：“如果温度低于 18，或者加热器已经开启且温度仍低于 20，则加热器开启”。把它放进一个模板二进制传感器中；",(0,r.jsx)(e.code,{children:"this.state"})," 引用会读取该二进制传感器自身之前的值，从而产生锁存行为。"]}),`
`,(0,r.jsxs)(e.h2,{id:"遍历字典",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遍历字典",children:"#"}),"遍历字典"]}),`
`,(0,r.jsxs)(e.p,{children:["字典来自 JSON 响应、实体属性、动作响应以及许多其他地方。使用 ",(0,r.jsx)(e.code,{children:".items()"})," 遍历字典："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set data = {"temperature": 22.5, "humidity": 54, "pressure": 1013} %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for key, value in data.items() %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ key }}: {{ value }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  temperature: 22.5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  humidity: 54"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  pressure: 1013"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要列出一个实体的所有属性，请对它的 ",(0,r.jsx)(e.code,{children:"attributes"})," 调用 ",(0,r.jsx)(e.code,{children:".items()"}),"："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for name, value in states.sensor.outdoor_temperature.attributes.items() %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ name }}: {{ value }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  unit_of_measurement: °C"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  device_class: temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  friendly_name: Outdoor temperature"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据导航速查表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据导航速查表",children:"#"}),"数据导航速查表"]}),`
`,(0,r.jsx)(e.p,{children:"模板使用三种工具读取数据：点、方括号和迭代。以下是你经常会遇到的常见形式。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"用点访问属性："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '{{ states.sensor.outdoor_temperature.state }}'"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5"'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"用方括号访问字典键："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set data = {"temp": 22.5, "unit": "°C"} %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ data['temp'] }}{{ data['unit'] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "22.5°C"'})]})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"按位置访问列表项（从 0 开始）："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set sources = ["Spotify", "Bluetooth", "TV"] %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First: {{ sources[0] }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Last: {{ sources[-1] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First: Spotify"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Last: TV"})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"嵌套访问："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  {% set payload = {"sensor": {"readings": [22.5, 23.0, 22.8]}} %}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First reading: {{ payload['sensor']['readings'][0] }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Via dots: {{ payload.sensor.readings[0] }}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  First reading: 22.5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  Via dots: 22.5"})})]})})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.strong,{children:"字典列表（在动作响应中很常见）："})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set events = ["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    {"name": "Meeting", "start": "09:00"},'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    {"name": "Lunch", "start": "12:00"}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  ] %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% for event in events %}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{ event.start }}: {{ event.name }}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  {% endfor %}"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  09:00: Meeting"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  12:00: Lunch"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["当你不知道数据的结构时，可以在模板编辑器中将其通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/tojson/index.html",children:(0,r.jsx)(e.code,{children:"tojson"})})," 管道输出。这会给你一个 JSON 视图，准确展示你正在处理的内容。"]}),`
`,(0,r.jsxs)(e.h2,{id:"后续步骤",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果你需要更好地理解某个模式，请在",(0,r.jsx)(e.a,{href:"/home-assistant/template-functions/index.html",children:"模板函数参考"}),"中查找其函数。"]}),`
`,(0,r.jsxs)(e.li,{children:["当模板不起作用时，请参见",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"模板调试"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然遇到问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然遇到问题",children:"#"}),"仍然遇到问题？"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 社区乐于提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你的模板和预期结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit"})," 上分享。论坛上有数千个适用于各种场景的社区模板。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以在你用通俗语言描述需求时，解释或修复模板。`})})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Fpatterns.md"]={toc:[{id:"统计实体",text:"统计实体",depth:2},{id:"查找最高或最低值",text:"查找最高或最低值",depth:2},{id:"从传感器安全地获取数字",text:"从传感器安全地获取数字",depth:2},{id:"用名称列表构建句子",text:"用名称列表构建句子",depth:2},{id:"选择正确的词单复数",text:"选择正确的词：单复数",depth:2},{id:"时间差",text:"时间差",depth:2},{id:"格式化时间戳",text:"格式化时间戳",depth:2},{id:"跨传感器求和",text:"跨传感器求和",depth:2},{id:"解析-json",text:"解析 JSON",depth:2},{id:"处理缺失值",text:"处理缺失值",depth:2},{id:"按设备类别查找实体",text:"按设备类别查找实体",depth:2},{id:"按标签聚合实体",text:"按标签聚合实体",depth:2},{id:"哪个实体最近发生了变化",text:"哪个实体最近发生了变化",depth:2},{id:"保持最后值忽略间歇性掉线",text:"保持最后值（忽略间歇性掉线）",depth:2},{id:"锁存保持某个条件直到另一个条件将其清除",text:"锁存：保持某个条件，直到另一个条件将其清除",depth:2},{id:"遍历字典",text:"遍历字典",depth:2},{id:"数据导航速查表",text:"数据导航速查表",depth:2},{id:"后续步骤",text:"后续步骤",depth:2},{id:"仍然遇到问题",text:"仍然遇到问题？",depth:2}],title:"常见模板模式",headingTitle:"常见模板模式",frontmatter:{title:"常见模板模式",description:"以菜谱形式收录的实用模板技巧，涵盖你真正想用模板完成的事情。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/types/"},{title:"类型与转换"},{docs:"/template-functions/selectattr/"},{title:'"`selectattr` 过滤器"'},{docs:"/template-functions/rejectattr/"},{title:'"`rejectattr` 过滤器"'},{docs:"/template-functions/map/"},{title:'"`map` 过滤器"'},{docs:"/template-functions/namespace/"},{title:'"`namespace` 函数"'},{docs:"/template-functions/from_json/"},{title:'"`from_json` 过滤器"'},{docs:"/docs/templating/debugging/"},{title:"模板调试"}],search:!1},description:"以菜谱形式收录的实用模板技巧，涵盖你真正想用模板完成的事情。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);