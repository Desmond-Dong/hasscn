"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ra"],{ax(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"家庭能源管理",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家庭能源管理",children:"#"}),"家庭能源管理"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 将您的家变成一幅清晰易读的图景，展示能源如何流入和流出。您可以查看从电网获取了多少电力以及何时获取，太阳能电池板今天产生了多少电量，家用电池的电量有多满，以及哪些电器在悄悄消耗您最多的电费。有了这些信息，您可以规划何时运行洗碗机，在电价便宜或电池板达到峰值时为汽车充电，并设置在后台悄悄为您省钱的自动化。"}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Energy dashboard in your Home Assistant instance."})})," ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Energy dashboard in your Home Assistant instance."})})]}),`
`,(0,n.jsx)(s.p,{children:"能源仪表盘支持电力、燃气和水。对于每一种，您的使用情况被分为三种简单类型：您消耗的、您产生的以及您储存的。您可以从单一来源开始，甚至只是您的电表，然后逐步添加。您添加的每个来源都会让图景更加完整。"}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 是开放的，可与许多不同品牌的硬件配合使用，因此您不会被锁定在单一生态系统中。任何与 Home Assistant 集成的能源监测器、智能插头、太阳能逆变器或公用事业电表都可以向能源仪表盘提供数据。"}),`
`,(0,n.jsxs)(s.h2,{id:"设置能源仪表盘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置能源仪表盘",children:"#"}),"设置能源仪表盘"]}),`
`,(0,n.jsx)(s.p,{children:"要向仪表盘添加能源数据，请从您想要跟踪的来源或设备类型开始："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/electricity-grid/index.html",children:"集成来自电网的用电量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/solar-panels/index.html",children:"集成您的太阳能电池板"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/home-consumption/index.html",children:"集成您的家庭用电量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/battery/index.html",children:"集成您的家用电池"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/gas/index.html",children:"集成您的燃气用量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/water/index.html",children:"集成您的用水量"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/individual-devices/index.html",children:"集成单个设备"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您有一个返回瞬时功率读数（W 或 kW）的传感器，要添加一个返回能源使用量或发电量（kWh）的传感器，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/integration/index.html#energy",children:"Riemann sum integral 集成"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["您还可以在能源仪表盘中将功率传感器与能源传感器一起配置。功率输入接受具有 ",(0,n.jsx)(s.code,{children:"state_class: measurement"})," 和适当单位（例如 ",(0,n.jsx)(s.code,{children:"W"})," 或 ",(0,n.jsx)(s.code,{children:"kW"}),"）的传感器。"]}),`
`,(0,n.jsx)(s.img,{src:"/home-assistant/images/docs/energy/energy-overview.png",alt:"Visual representation of how all different energy forms relate.",style:{border:"0",boxShadow:"none"}}),`
`,(0,n.jsxs)(s.h3,{id:"添加建议的电表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加建议的电表",children:"#"}),"添加建议的电表"]}),`
`,(0,n.jsxs)(s.p,{children:[`Home Assistant 会建议您尚未添加到能源仪表盘的能源、燃气和水表。
您可以通过几个步骤添加建议的电表，而无需搜索其传感器。
只有已经拥有长期统计数据的电表才会被建议。
如果您期望的电表缺失，请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/faq/index.html#symptom-the-sensor-doesnt-appear-in-the-selection-list",children:"传感器未出现在选择列表中"}),"。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Go to ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Open the ",(0,n.jsx)(s.strong,{children:"Electricity"}),", ",(0,n.jsx)(s.strong,{children:"Gas"}),", or ",(0,n.jsx)(s.strong,{children:"Water"}),` tab.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"If there are meters to suggest, they are listed at the top of the tab."}),`
`,(0,n.jsx)(s.li,{children:"To check a meter before you add it, select its name. This opens its more info dialog."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["If a meter has an ",(0,n.jsx)(s.strong,{children:"Add as"})," list, choose what the meter measures, such as ",(0,n.jsx)(s.strong,{children:"Grid consumption"}),", ",(0,n.jsx)(s.strong,{children:"Solar production"}),", or ",(0,n.jsx)(s.strong,{children:"Individual device"}),"."]}),`
`,(0,n.jsxs)(s.li,{children:["Select ",(0,n.jsx)(s.strong,{children:"Add"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"The settings for that source or device open, with the meter already selected."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Check the settings and select ",(0,n.jsx)(s.strong,{children:"Save"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Result: The meter is added to your Energy dashboard."}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If you don't want to add a meter, select ",(0,n.jsx)(s.strong,{children:"Dismiss"}),`.
The meter is no longer suggested to you, but you can still add it manually. Dismissing a meter does not delete its sensor.
When more than three meters are suggested on a tab, select `,(0,n.jsx)(s.strong,{children:"Dismiss all"})," to dismiss all of them at once."]}),`
`,(0,n.jsx)(s.p,{children:"To have a dismissed meter suggested again:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["Open the tab where you dismissed the meter, select the three dots [mdi:dots-vertical] menu, and then select ",(0,n.jsx)(s.strong,{children:"Show dismissed meters"}),`.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"The menu item shows how many meters you dismissed on this tab. It is only shown if you dismissed a meter."}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["Under ",(0,n.jsx)(s.strong,{children:"Dismissed"})," (or ",(0,n.jsx)(s.strong,{children:"Dismissed meters"})," when no active suggestions remain), select ",(0,n.jsx)(s.strong,{children:"Restore"}),` next to the meter.
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["To add the meter right away instead, select what it measures in the ",(0,n.jsx)(s.strong,{children:"Add as"})," list, and then select ",(0,n.jsx)(s.strong,{children:"Add"}),"."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["To hide the list again, select the three dots [mdi:dots-vertical] menu, and then select ",(0,n.jsx)(s.strong,{children:"Hide dismissed meters"}),"."]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自定义能源仪表盘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义能源仪表盘",children:"#"}),"自定义能源仪表盘"]}),`
`,(0,n.jsx)(s.p,{children:"能源仪表盘是根据您配置的能源来源和设备生成的。您可以在不更改能源来源的情况下显示或隐藏单个卡片。这使您可以让仪表盘专注于您最常用的图表和摘要。"}),`
`,(0,n.jsxs)(s.p,{children:["在自定义仪表盘之前，请至少添加一个能源来源或设备。如果没有配置任何来源或设备，",(0,n.jsx)(s.strong,{children:"Customize energy"})," 对话框将没有卡片可显示。"]}),`
`,(0,n.jsx)(s.p,{children:"要在能源仪表盘上显示或隐藏卡片："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy > Edit dashboard in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在工具栏中，选择 ",(0,n.jsx)(s.strong,{children:"Customize cards"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Customize energy"})," 对话框中，展开一个部分，例如 ",(0,n.jsx)(s.strong,{children:"Overview"}),"、",(0,n.jsx)(s.strong,{children:"Electricity"}),"、",(0,n.jsx)(s.strong,{children:"Gas"}),"、",(0,n.jsx)(s.strong,{children:"Water"})," 或 ",(0,n.jsx)(s.strong,{children:"Now"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"打开或关闭每张卡片的开关。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"您的卡片选择适用于整个 Home Assistant 系统的能源仪表盘，而不仅仅是您的浏览器或用户账户。您保持可见的卡片将继续使用与之前相同的能源数据和日期控件。"}),`
`,(0,n.jsxs)(s.h3,{id:"不可用的卡片",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不可用的卡片",children:"#"}),"不可用的卡片"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Customize energy"})," 对话框中的某些卡片可能不可用。当卡片所需的能源来源或设备未配置时，该卡片不可用。例如，太阳能卡片需要太阳能电池板来源。"]}),`
`,(0,n.jsx)(s.p,{children:"要使不可用的卡片可用，请在能源设置页面上添加相应的来源或设备。该对话框仅显示在您当前能源配置下至少有一张卡片可用的部分。"}),`
`,(0,n.jsxs)(s.h3,{id:"隐藏的仪表盘标签页",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#隐藏的仪表盘标签页",children:"#"}),"隐藏的仪表盘标签页"]}),`
`,(0,n.jsx)(s.p,{children:"如果您隐藏了能源仪表盘标签页中的所有卡片，Home Assistant 会隐藏该标签页。Home Assistant 会保留至少一个可用标签页，因此仪表盘不会变空。"}),`
`,(0,n.jsxs)(s.p,{children:["要重新显示隐藏的卡片或标签页，请返回 ",(0,n.jsx)(s.strong,{children:"Customize cards"}),"，重新打开该卡片的开关，并保存您的更改。"]}),`
`,(0,n.jsxs)(s.h2,{id:"合并同类型的来源",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#合并同类型的来源",children:"#"}),"合并同类型的来源"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您有多个相同类型的来源，例如两种电网电价、多个太阳能电池板阵列或两个水表，能源仪表盘可以将它们显示为每种类型一个条目。例如，您所有的太阳能电池板将在图表中显示为一个 ",(0,n.jsx)(s.strong,{children:"Solar"})," 系列。这只会改变数据的显示方式。您的能源配置保持不变。"]}),`
`,(0,n.jsx)(s.p,{children:"要合并同类型的来源："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["打开 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/energy.svg",alt:"Open Energy dashboard in your Home Assistant instance."})})," 并前往 ",(0,n.jsx)(s.strong,{children:"Electricity"}),"、",(0,n.jsx)(s.strong,{children:"Gas"})," 或 ",(0,n.jsx)(s.strong,{children:"Water"})," 标签页。"]}),`
`,(0,n.jsxs)(s.li,{children:["在页面底部的日期选择器中，选择 ",(0,n.jsx)(s.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,n.jsx)(s.strong,{children:"Combine sources"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要再次单独显示每个来源，请再次选择 ",(0,n.jsx)(s.strong,{children:"Combine sources"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Combine sources"})," 选项仅在至少有一种来源类型拥有两个或更多来源的标签页上显示。只有单一来源的类型看起来始终相同。Home Assistant 会在您的浏览器中记住您的选择，并将其应用于 ",(0,n.jsx)(s.strong,{children:"Electricity"}),"、",(0,n.jsx)(s.strong,{children:"Gas"})," 和 ",(0,n.jsx)(s.strong,{children:"Water"})," 标签页。",(0,n.jsx)(s.strong,{children:"Summary"})," 标签页始终合并来源，因此该选项不会在那里显示。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fenergy.md"]={toc:[{id:"设置能源仪表盘",text:"设置能源仪表盘",depth:2},{id:"添加建议的电表",text:"添加建议的电表",depth:3},{id:"自定义能源仪表盘",text:"自定义能源仪表盘",depth:2},{id:"不可用的卡片",text:"不可用的卡片",depth:3},{id:"隐藏的仪表盘标签页",text:"隐藏的仪表盘标签页",depth:3},{id:"合并同类型的来源",text:"合并同类型的来源",depth:2}],title:"家庭能源管理",headingTitle:"家庭能源管理",frontmatter:{title:"家庭能源管理",description:"使用 Home Assistant 跟踪并了解您家中的能源使用情况。查看电力的去向，充分利用太阳能电池板，并节省账单开支。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",toc:!1,search:!1},description:"使用 Home Assistant 跟踪并了解您家中的能源使用情况。查看电力的去向，充分利用太阳能电池板，并节省账单开支。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);