"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q9"],{mq1(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"教程在仪表盘上显示家中平均温度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#教程在仪表盘上显示家中平均温度",children:"#"}),"教程：在仪表盘上显示家中平均温度"]}),`
`,(0,i.jsx)(s.p,{children:"在本教程中，你将构建一个模板 传感器，它将家中所有温度读数平均为一个数字。它非常适合一目了然地查看全屋温度，或基于整体舒适度触发自动化。它会像其他传感器一样显示在你的仪表盘上，并且只要底层温度读数之一发生变化，它就会自动更新。"}),`
`,(0,i.jsx)(s.p,{children:"这是一个经典的第一课模板传感器。你将学习如何从多个实体收集读数、求平均值、对结果进行四舍五入，并将整个流程接入 Home Assistant，成为一个可以在其他任何地方使用的真实传感器。"}),`
`,(0,i.jsxs)(s.h2,{id:"你将构建什么",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#你将构建什么",children:"#"}),"你将构建什么"]}),`
`,(0,i.jsxs)(s.p,{children:["一个名为 ",(0,i.jsx)(s.code,{children:"sensor.home_average_temperature"})," 的 传感器，你可以将它放置在任何仪表盘上。它显示一个类似 ",(0,i.jsx)(s.code,{children:"21.4"})," °C 的数字，由家中所有温度传感器计算得出。"]}),`
`,(0,i.jsx)(s.p,{children:"你会得到一个真实的传感器实体，因此你还可以在自动化中使用它、在历史记录中绘制图表，或从其他模板中引用它。"}),`
`,(0,i.jsxs)(s.h2,{id:"开始之前",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始之前",children:"#"}),"开始之前"]}),`
`,(0,i.jsx)(s.p,{children:"你需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Home Assistant 中至少有两个温度传感器。它们的属性中应有 ",(0,i.jsx)(s.code,{children:"device_class: temperature"}),"。大多数气候集成会自动设置此项。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html#the-template-editor",children:"模板编辑器"}),"五分钟。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果你想要华氏度的结果，请参阅底部的",(0,i.jsx)(s.a,{href:"#going-further",children:"进一步扩展"}),"部分。"]}),`
`,(0,i.jsxs)(s.h2,{id:"第-1-步查看你的温度传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-1-步查看你的温度传感器",children:"#"}),"第 1 步：查看你的温度传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["打开 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 并按 ",(0,i.jsx)(s.code,{children:"temperature"})," 过滤。"]}),`
`,`
`,(0,i.jsxs)(s.p,{children:["你应该会看到一个实体列表，其属性中包含 ",(0,i.jsx)(s.code,{children:"device_class: temperature"}),"。状态列以文本形式显示当前读数，例如 ",(0,i.jsx)(s.code,{children:"22.5"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"这些就是你的新传感器将要平均的传感器。心里记一下你有多少个。"}),`
`,(0,i.jsxs)(s.h2,{id:"第-2-步编写求平均值的模板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-2-步编写求平均值的模板",children:"#"}),"第 2 步：编写求平均值的模板"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_template/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_template.svg",alt:"Open Settings > Tools > Template in your Home Assistant instance."})})," 中，粘贴以下内容："]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    states.sensor"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    | selectattr('attributes.device_class', 'eq', 'temperature')"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    | rejectattr('state', 'in', ['unknown', 'unavailable'])"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    | map(attribute='state') | map('float') | average | round(1)"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  }}"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "21.4"'})]})]})})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"这是一行很长的代码。把它当作一句话从左到右阅读："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["从所有 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体开始。"]}),`
`,(0,i.jsxs)(s.li,{children:["只保留 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"temperature"})," 的实体。"]}),`
`,(0,i.jsxs)(s.li,{children:["丢弃任何状态为 ",(0,i.jsx)(s.code,{children:"unknown"})," 或 ",(0,i.jsx)(s.code,{children:"unavailable"})," 的实体。"]}),`
`,(0,i.jsxs)(s.li,{children:["从每个剩余实体中，只提取 ",(0,i.jsx)(s.code,{children:"state"})," 值。"]}),`
`,(0,i.jsx)(s.li,{children:"将每个状态从文本转换为数字。"}),`
`,(0,i.jsx)(s.li,{children:"求平均值。"}),`
`,(0,i.jsx)(s.li,{children:"将结果四舍五入到一位小数。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你的结果应该是一个与你在家里感受到的温度接近的数字。"}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
如果看到错误，请尝试逐段运行模板。先移除 `,(0,i.jsx)(s.code,{children:"| round(1)"}),"，然后是 ",(0,i.jsx)(s.code,{children:"| average"}),"，再然后是 ",(0,i.jsx)(s.code,{children:"| map('float')"}),"，看看在哪里出错。逐步缩小范围的方法在",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/debugging/index.html",children:"调试模板"}),"中有说明。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"第-3-步把它变成真实的传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-3-步把它变成真实的传感器",children:"#"}),"第 3 步：把它变成真实的传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["在编辑器中的一次性模板非常适合测试。要在仪表盘上使用结果，你需要把它变成一个实际的 实体。你可以通过",(0,i.jsx)(s.strong,{children:"模板辅助元素"}),"来实现，Home Assistant 会通过用户界面为你创建它。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在右下角选择",(0,i.jsx)(s.strong,{children:"创建辅助元素"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Template"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Template a sensor"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"填写表单",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#填写表单",children:"#"}),"填写表单"]}),`
`,(0,i.jsx)(s.p,{children:"你会看到一个包含多个字段的表单。按如下方式填写："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"名称"}),"：",(0,i.jsx)(s.code,{children:"Home average temperature"}),"。这是你在仪表盘和应用中看到的名称，它也用于生成实体 ID（",(0,i.jsx)(s.code,{children:"sensor.home_average_temperature"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态模板"}),"：粘贴你在第 2 步中测试过的模板。请原样粘贴，包括 ",(0,i.jsx)(s.code,{children:"{{ ... }}"})," 定界符。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"测量单位"}),"：",(0,i.jsx)(s.code,{children:"°C"}),"（如果你的传感器报告华氏度，则为 ",(0,i.jsx)(s.code,{children:"°F"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备类别"}),"：",(0,i.jsx)(s.code,{children:"Temperature"}),"。这告诉 Home Assistant 该传感器代表温度，以便仪表盘和语音助手选择正确的图标并正确处理单位。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"状态类别"}),"：",(0,i.jsx)(s.code,{children:"Measurement"}),"。这告诉 Home Assistant 该值随时间连续变化，这正是使传感器可以在历史记录中绘制图表的原因。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["选择",(0,i.jsx)(s.strong,{children:"提交"}),"。你的新传感器立即可用，无需重启。"]}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
如果你以后重命名该辅助元素，只有它的名称会改变。其实体 ID `,(0,i.jsx)(s.code,{children:"sensor.home_average_temperature"})," 保持不变，因此你的仪表盘和自动化会继续正常工作。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"第-4-步检查它",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-4-步检查它",children:"#"}),"第 4 步：检查它"]}),`
`,(0,i.jsxs)(s.p,{children:["你的新辅助元素现在会出现在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})})," 页面上。在列表中找到 ",(0,i.jsx)(s.code,{children:"Home average temperature"})," 并选择它，以打开其 更多信息对话框。当前值会显示在那里。"]}),`
`,(0,i.jsx)(s.p,{children:"如果值看起来不对，请使用对话框中的三点菜单打开辅助元素的设置并调整模板。更改会立即保存。"}),`
`,(0,i.jsxs)(s.h2,{id:"第-5-步将它添加到你的仪表盘",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第-5-步将它添加到你的仪表盘",children:"#"}),"第 5 步：将它添加到你的仪表盘"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"以编辑模式打开一个仪表盘。"}),`
`,(0,i.jsxs)(s.li,{children:["选择",(0,i.jsx)(s.strong,{children:"添加卡片"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.a,{href:"/home-assistant/dashboards/tile/index.html",children:(0,i.jsx)(s.strong,{children:"Tile"})})," 卡片（简洁显示，可选附加内容）或 ",(0,i.jsx)(s.a,{href:"/home-assistant/dashboards/gauge/index.html",children:(0,i.jsx)(s.strong,{children:"Gauge"})})," 卡片（可视化表盘）。"]}),`
`,(0,i.jsxs)(s.li,{children:["从实体列表中选择 ",(0,i.jsx)(s.code,{children:"sensor.home_average_temperature"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"保存仪表盘。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"只要你的任何温度传感器发生变化，该卡片就会自动更新。"}),`
`,(0,i.jsxs)(s.h2,{id:"进一步扩展",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#进一步扩展",children:"#"}),"进一步扩展"]}),`
`,(0,i.jsx)(s.p,{children:"一些扩展方式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"华氏度"}),"。如果你的温度传感器以华氏度显示数值，模板会对华氏度数值求平均。创建辅助元素时，选择 ",(0,i.jsx)(s.code,{children:"°F"})," 作为",(0,i.jsx)(s.strong,{children:"测量单位"}),"。如果你已经用 ",(0,i.jsx)(s.code,{children:"°C"})," 创建了它，请在辅助元素的模板选项中更改单位，而不是在实体设置中。实体设置中的",(0,i.jsx)(s.strong,{children:"测量单位"}),"会转换数值，因此它会把你的华氏度数值当作摄氏度处理。模板无需任何更改。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按区域"}),"。与其对整个房子求平均，不如将其限制在单个区域。将 ",(0,i.jsx)(s.code,{children:"states.sensor"})," 起始点替换为 ",(0,i.jsx)(s.code,{children:"area_entities('living_room')"}),"，并添加一个过滤温度传感器的步骤。请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/area_entities/index.html",children:(0,i.jsx)(s.code,{children:"area_entities"})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最高和最低"}),"。再添加两个传感器，使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/max/index.html",children:(0,i.jsx)(s.code,{children:"max"})})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/min/index.html",children:(0,i.jsx)(s.code,{children:"min"})})," 代替 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/average/index.html",children:(0,i.jsx)(s.code,{children:"average"})}),"。非常适合查看温差范围。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"加权平均"}),"。如果你希望卧室恒温器的权重高于车库传感器，你需要更多的模板逻辑。使用带手动权重的 ",(0,i.jsxs)(s.a,{href:"/home-assistant/docs/templating/loops-and-conditions/index.html#loops-with-for",children:[(0,i.jsx)(s.code,{children:"for"})," 循环"]}),"可以做到这一点。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"跳过报告不切实际数值的传感器"}),"。如果一个损坏的传感器报告 ",(0,i.jsx)(s.code,{children:"999"}),"，它会扭曲你的平均值。在 ",(0,i.jsx)(s.code,{children:"| average"})," 之前添加一个额外步骤，过滤掉超出合理范围的值。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"按类型分组"}),"。你可以为湿度构建一个，为气压构建一个，为 CO₂ 构建一个。相同的模板结构，不同的 ",(0,i.jsx)(s.code,{children:"device_class"})," 值。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"后续步骤",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#后续步骤",children:"#"}),"后续步骤"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/states/index.html",children:"使用状态"}),"页面解释了此处使用的 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/selectattr/index.html",children:(0,i.jsx)(s.code,{children:"selectattr"})}),"、",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/rejectattr/index.html",children:(0,i.jsx)(s.code,{children:"rejectattr"})})," 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/template-functions/map/index.html",children:(0,i.jsx)(s.code,{children:"map"})})," 过滤器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html",children:"常见模板模式"}),"页面有更多聚合配方。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果这是你完成的第一个教程，接下来可以尝试",(0,i.jsx)(s.a,{href:"/home-assistant/docs/templating/tutorial-battery-alerts/index.html",children:"教程：设备需要更换电池时收到通知"}),"，以了解自动化中的模板。"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Ftemplating%2Ftutorial-average-temperature.md"]={toc:[{id:"你将构建什么",text:"你将构建什么",depth:2},{id:"开始之前",text:"开始之前",depth:2},{id:"第-1-步查看你的温度传感器",text:"第 1 步：查看你的温度传感器",depth:2},{id:"第-2-步编写求平均值的模板",text:"第 2 步：编写求平均值的模板",depth:2},{id:"第-3-步把它变成真实的传感器",text:"第 3 步：把它变成真实的传感器",depth:2},{id:"填写表单",text:"填写表单",depth:3},{id:"第-4-步检查它",text:"第 4 步：检查它",depth:2},{id:"第-5-步将它添加到你的仪表盘",text:"第 5 步：将它添加到你的仪表盘",depth:2},{id:"进一步扩展",text:"进一步扩展",depth:2},{id:"后续步骤",text:"后续步骤",depth:2}],title:"教程：在仪表盘上显示家中平均温度",headingTitle:"教程：在仪表盘上显示家中平均温度",frontmatter:{title:"教程：在仪表盘上显示家中平均温度",description:"一步步构建一个对所有温度传感器求平均值的模板传感器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/templating/states/"},{title:"使用状态"},{docs:"/docs/templating/patterns/"},{title:"常见模板模式"},{docs:"/template-functions/selectattr/"},{title:'"`selectattr` 过滤器"'},{docs:"/template-functions/average/"},{title:'"`average` 过滤器"'},{docs:"/integrations/template/"},{title:"Template 集成"}],search:!1},description:"一步步构建一个对所有温度传感器求平均值的模板传感器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);