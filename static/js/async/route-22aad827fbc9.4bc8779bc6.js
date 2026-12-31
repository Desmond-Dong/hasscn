"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fdm"],{M0(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"家庭能源管理常见问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#家庭能源管理常见问题",children:"#"}),"家庭能源管理常见问题"]}),`
`,(0,n.jsxs)(s.h2,{id:"能量与功率",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能量与功率",children:"#"}),"能量与功率"]}),`
`,(0,n.jsxs)(s.p,{children:["人们经常将",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Electric_power",rel:"noopener noreferrer",target:"_blank",children:"功率"}),"与",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Energy",rel:"noopener noreferrer",target:"_blank",children:"能量"}),"混淆；它们是不同的物理量。功率是能量传递或转换的速率（有多快），而能量是已经传递或转换的量（有多少）。"]}),`
`,(0,n.jsx)(s.p,{children:"功率以瓦特（W）为单位测量，能量通常以千瓦时（kWh）为单位测量。可以将其类比为速度和距离：功率就像你行进的速度，能量就像行驶的距离。"}),`
`,(0,n.jsx)(s.p,{children:"从数学上讲，能量是功率对时间的积分。在处理采样的功率值时，某个区间内的能量是功率的时间积分（或根据采样值计算的数值近似值）。"}),`
`,(0,n.jsx)(s.p,{children:"这一区别很重要，因为你需要在能源仪表盘中使用正确的实体。"}),`
`,(0,n.jsxs)(s.h2,{id:"从功率传感器创建能量传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从功率传感器创建能量传感器",children:"#"}),"从功率传感器创建能量传感器"]}),`
`,(0,n.jsx)(s.p,{children:"由于 Home Assistant 处理的是功率的离散采样值，而不是连续的功率函数，因此无法通过从单一、稀疏采样的数据流进行积分来获得精确的能量值。相反，你必须根据可用的采样值来近似计算积分。"}),`
`,(0,n.jsxs)(s.p,{children:["如果你能够足够频繁地采样功率值（例如每隔几秒），就可以使用诸如",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Riemann_sum",rel:"noopener noreferrer",target:"_blank",children:"黎曼和"}),"之类的数值近似方法可靠地估算传递的能量。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用功率传感器或流量传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用功率传感器或流量传感器",children:"#"}),"使用功率传感器或流量传感器"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"能源"}),"仪表盘以 kWh 跟踪能量，以体积跟踪燃气和水。如果设备只报告以瓦特为单位的功率或流量，Home Assistant 可以为你计算总量。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"添加单个设备、太阳能电池板、家庭用电、燃气或水，并选择功率传感器或流量传感器。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：对话框会建议一个可以从你选择的传感器创建的传感器。"}),`
`,(0,n.jsx)(s.li,{children:"如果已经存在一个从同一传感器计算总量的传感器，对话框会列出该传感器，以避免重复。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create"}),"，如果对话框只列出现有传感器，则选择 ",(0,n.jsx)(s.strong,{children:"Use sensor"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["结果：传感器被创建或复用，并添加到",(0,n.jsx)(s.strong,{children:"能源"}),"仪表盘中。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["新传感器从创建时开始计数，因此不包含更早的值。Home Assistant 创建的传感器是一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/integration/index.html",children:"积分（黎曼和积分）"}),"辅助元素。你可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})})," 下找到它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"按费率拆分用电量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按费率拆分用电量",children:"#"}),"按费率拆分用电量"]}),`
`,(0,n.jsx)(s.p,{children:"如果你使用的是第三方设备（例如，不是直接从公用事业电表或公用事业提供商的云服务读取数据），你需要 Home Assistant 根据你的公用事业提供商合同，将你的能量测量值拆分为两个或多个费率。"}),`
`,(0,n.jsxs)(s.p,{children:["为此，你可以使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/utility_meter/index.html",children:"utility_meter 集成"}),"。通过此集成，你可以定义公用事业提供商所需的任意数量的费率。"]}),`
`,(0,n.jsxs)(s.h2,{id:"power-measurement-sign-conventions",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#power-measurement-sign-conventions",children:"#"}),"Power measurement sign conventions"]}),`
`,(0,n.jsxs)(s.p,{children:["When you add a power sensor to a ",(0,n.jsx)(s.strong,{children:"Grid"})," or ",(0,n.jsx)(s.strong,{children:"Home battery storage"})," source, Home Assistant needs to know how your sensor represents the direction of flow. You set this with the ",(0,n.jsx)(s.strong,{children:"Type of power measurement"})," option in the source's configuration dialog."]}),`
`,(0,n.jsx)(s.p,{children:"Three options are available:"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Standard"}),`: a single sensor that uses positive and negative values for the two directions of flow. Home Assistant expects these signs:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["For a ",(0,n.jsx)(s.strong,{children:"grid"})," source, positive values mean energy imported from the grid, and negative values mean energy exported to the grid."]}),`
`,(0,n.jsxs)(s.li,{children:["For a ",(0,n.jsx)(s.strong,{children:"home battery"})," source, positive values mean the battery is discharging, and negative values mean the battery is charging."]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Inverted"}),": the same as ",(0,n.jsx)(s.strong,{children:"Standard"}),", but with the signs reversed. Select this when your device reports the opposite sign, for example a battery that reports charging as a positive value. Using this option avoids having to create a template sensor to invert the value."]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Two sensors"}),": two separate sensors that both report positive values, one for each direction of flow. For a battery, you select a separate charge power and discharge power sensor. For a grid source, you select separate import and export power sensors."]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If you set up a battery with ",(0,n.jsx)(s.strong,{children:"Separately for grid, solar and home"}),", you don't use this setting. Each direction has its own power sensor that reports positive values. For details, see ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/battery/index.html#power-sensors-for-each-direction",children:"power sensors for each direction"}),"."]}),`
`,(0,n.jsx)(s.p,{children:"This setting applies only to the real-time power sensor. For grid and battery energy (in kWh), you add separate non-negative sensors for each direction of flow: import and export, or charge and discharge."}),`
`,(0,n.jsxs)(s.h2,{id:"setting-up-a-dedicated-solar-export-connection-in-the-energy-dashboard",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#setting-up-a-dedicated-solar-export-connection-in-the-energy-dashboard",children:"#"}),"Setting up a dedicated solar export connection in the Energy dashboard"]}),`
`,(0,n.jsx)(s.p,{children:"如果你的太阳能装置具有专用的并网连接，仅用于输出发电量——与家庭主要用电的并网连接分开——你可以按如下方式配置能源仪表盘："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果尚未配置，请将你的家庭主要并网连接添加为 ",(0,n.jsx)(s.strong,{children:"Grid"})," 来源，并照常配置 ",(0,n.jsx)(s.strong,{children:"Energy imported from grid"}),"、",(0,n.jsx)(s.strong,{children:"Energy exported to grid"})," 和 ",(0,n.jsx)(s.strong,{children:"Power measurement"}),"。不要为该连接添加任何用于单独太阳能发电的传感器。"]}),`
`,(0,n.jsxs)(s.li,{children:["像往常一样，将你的逆变器发电能量和功率传感器添加为 ",(0,n.jsx)(s.strong,{children:"Solar panels"})," 来源。"]}),`
`,(0,n.jsxs)(s.li,{children:["将专用的太阳能并网连接添加为 ",(0,n.jsx)(s.strong,{children:"Grid"}),` 来源。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["配置 ",(0,n.jsx)(s.strong,{children:"Energy exported to grid"}),"，并将 ",(0,n.jsx)(s.strong,{children:"Energy imported from grid"})," 留空，因为此连接从不输入电能。"]}),`
`,(0,n.jsxs)(s.li,{children:["将此连接的 ",(0,n.jsx)(s.strong,{children:"Power measurement"})," 传感器设置为读取输出功率的传感器。"]}),`
`,(0,n.jsxs)(s.li,{children:["将 ",(0,n.jsx)(s.strong,{children:"Type of power measurement"})," 设置为 ",(0,n.jsx)(s.strong,{children:"Inverted"}),"，以便在向电网输出电能时数值为负。大多数逆变器将输出功率报告为正值。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Export compensation"})," 设置中，选择所需的一种成本跟踪选项。将 ",(0,n.jsx)(s.strong,{children:"Cost tracking"})," 设置为 ",(0,n.jsx)(s.strong,{children:"Do not track costs"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["通过此设置，仪表盘会将通过专用连接输出的太阳能发电量正确地归类为 ",(0,n.jsx)(s.strong,{children:"Solar → Grid"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"为什么我的能源仪表盘显示的总数偏高",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么我的能源仪表盘显示的总数偏高",children:"#"}),"为什么我的能源仪表盘显示的总数偏高？"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你将多个按计划重置的传感器相加，例如使用模板传感器或对两个 ",(0,n.jsx)(s.code,{children:"utility_meter"})," 传感器求和的 ",(0,n.jsx)(s.strong,{children:"Group"})," 辅助元素，并将该组合传感器用作能源仪表盘的来源，你的总数可能会偏高。各个传感器不太可能在完全相同的时刻重置为零，因此在一个已重置而另一个尚未重置的短暂间隙中，组合传感器会报告一个虚假的临时值。Home Assistant 会将该值记录在长期统计中，很容易被忽略，并且需要手动修正。"]}),`
`,(0,n.jsx)(s.p,{children:"为避免这种情况，请将每个累计传感器作为其单独的来源添加到能源仪表盘中，而不是先将它们组合成一个求和传感器。"}),`
`,(0,n.jsxs)(s.p,{children:["如果已经记录了偏高的数据，你可以从 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})})," 中查看并调整它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"为什么我的电池的电网充电看起来像太阳能充电",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么我的电池的电网充电看起来像太阳能充电",children:"#"}),"为什么我的电池的电网充电看起来像太阳能充电？"]}),`
`,(0,n.jsx)(s.p,{children:"如果你的电池只测量输入和输出的总能量，能源仪表盘无法知道这些能量来自哪里。它会根据你的电网、太阳能电池板和电池的总量来估算电池的流动。"}),`
`,(0,n.jsx)(s.p,{children:"仪表盘会为每个时间段进行此估算。当你查看一天时，每个时间段为一小时。当你查看一周或一个月时，每个时间段为一天。当你查看一年时，每个时间段为一个月。当你的太阳能电池板在电池充电的同一时间段内发电时，仪表盘会尽可能多地将充电计为太阳能充电。"}),`
`,(0,n.jsx)(s.p,{children:"例如，你的电池在夜间电价便宜时从电网充电。白天，你的太阳能电池板为你的家庭供电。在周视图中，每个时间段是一整天，因此夜晚和白天落在同一时间段内。这样，仪表盘可能会将部分或全部电网充电显示为太阳能充电。"}),`
`,(0,n.jsxs)(s.p,{children:["要查看真实的流动情况，如果你的电池提供相应传感器，请使用分别测量每个方向的传感器。这样仪表盘将显示测量的流动情况而不是估算值。要进行此设置，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/battery/index.html#sensors-for-each-direction",children:"每个方向的传感器"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"能源仪表盘不可见",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源仪表盘不可见",children:"#"}),"能源仪表盘不可见"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你在侧边栏中看不到能源仪表盘，请确保你没有从 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中移除 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/default_config/index.html",children:(0,n.jsx)(s.code,{children:"default_config:"})}),"。如果已移除，你需要启用仪表盘显示所需的集成和 UI 元素。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"能源仪表板中缺少传感器"}),`
`,(0,n.jsxs)(s.h3,{id:"症状传感器未出现在选择列表中",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状传感器未出现在选择列表中",children:"#"}),"症状：传感器未出现在选择列表中"]}),`
`,(0,n.jsx)(s.p,{children:"你正在尝试将传感器添加到能源仪表盘，但它没有出现在选择列表中。"}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["能源仪表盘只列出可用于你所填写字段的传感器。如果传感器具有错误的属性、不是 ",(0,n.jsx)(s.code,{children:"sensor"})," 实体，或者存在统计错误，则不会显示。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"要找出传感器未显示的原因，请检查以下几点："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["传感器必须具有适当的属性。在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 中检查你的实体属性。所需的属性取决于传感器测量的内容："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"能量"}),"：",(0,n.jsx)(s.code,{children:"device_class: energy"})," 以及 ",(0,n.jsx)(s.code,{children:"state_class: total"})," 或 ",(0,n.jsx)(s.code,{children:"state_class: total_increasing"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"功率"}),"：",(0,n.jsx)(s.code,{children:"device_class: power"})," 以及 ",(0,n.jsx)(s.code,{children:"state_class: measurement"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电池电量状态"}),"：",(0,n.jsx)(s.code,{children:"device_class: battery"}),"、",(0,n.jsx)(s.code,{children:"state_class: measurement"})," 以及 ",(0,n.jsx)(s.code,{children:'unit_of_measurement: "%"'}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"燃气"}),"：",(0,n.jsx)(s.code,{children:"device_class: gas"})," 以及 ",(0,n.jsx)(s.code,{children:"state_class: total"})," 或 ",(0,n.jsx)(s.code,{children:"state_class: total_increasing"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"水"}),"：",(0,n.jsx)(s.code,{children:"device_class: water"})," 以及 ",(0,n.jsx)(s.code,{children:"state_class: total"})," 或 ",(0,n.jsx)(s.code,{children:"state_class: total_increasing"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["传感器必须使用受支持的 ",(0,n.jsx)(s.code,{children:"unit_of_measurement"}),"。请参阅能源仪表盘字段的帮助文本以了解可接受的单位。包含指数的单位必须与上标字符完全匹配。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果缺少属性或属性不正确，请参阅",(0,n.jsx)(s.a,{href:"#symptom-the-sensor-is-missing-an-attribute-that-the-energy-dashboard-needs",children:"传感器缺少能源仪表盘所需的属性"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["实体必须是 ",(0,n.jsx)(s.code,{children:"sensor"}),"。如果你尝试添加来自其他域的内容（例如 ",(0,n.jsx)(s.code,{children:"input_number"}),"），则必须先从中",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html#creating-a-template-helper-from-the-user-interface",children:"创建模板传感器"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["实体不得有任何统计错误。前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})})," 检查你的特定实体。如果你的单位在此处列有问题，请先解决该问题。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"传感器缺少设备类别或状态类别"}),`
`,(0,n.jsxs)(s.h3,{id:"症状传感器缺少能源仪表盘所需的属性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状传感器缺少能源仪表盘所需的属性",children:"#"}),"症状：传感器缺少能源仪表盘所需的属性"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 中，你的传感器的设备类、状态类或测量单位缺失或不正确。你无法在实体设置中更改它。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"提供传感器的集成会设置这些属性。你无法在实体设置中更改传感器的设备类或状态类。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"创建一个模板传感器辅助元素，复制你的传感器的值并具有正确的属性："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["创建一个模板传感器辅助元素。有关步骤，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html#creating-a-template-helper-from-the-user-interface",children:"从用户界面创建模板辅助元素"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"State"})," 中，输入一个读取你的传感器的模板，例如 ",(0,n.jsx)(s.code,{children:"{{ states('sensor.garden_water_meter') | float(none) }}"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/template-functions/float/index.html",children:(0,n.jsx)(s.code,{children:"float(none)"})})," 过滤器可在你的传感器没有值时（例如 Home Assistant 启动期间）保持模板传感器正常工作。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择能源仪表盘所需的 ",(0,n.jsx)(s.strong,{children:"Unit of measurement"}),"、",(0,n.jsx)(s.strong,{children:"Device class"})," 和 ",(0,n.jsx)(s.strong,{children:"State class"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"将新的模板传感器添加到能源仪表盘中。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"同时，请向提供你的传感器的集成提交一个 issue，以便它能够设置正确的属性。"}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fenergy%2Ffaq.md"]={toc:[{id:"能量与功率",text:"能量与功率",depth:2},{id:"从功率传感器创建能量传感器",text:"从功率传感器创建能量传感器",depth:2},{id:"使用功率传感器或流量传感器",text:"使用功率传感器或流量传感器",depth:2},{id:"按费率拆分用电量",text:"按费率拆分用电量",depth:2},{id:"power-measurement-sign-conventions",text:"Power measurement sign conventions",depth:2},{id:"setting-up-a-dedicated-solar-export-connection-in-the-energy-dashboard",text:"Setting up a dedicated solar export connection in the Energy dashboard",depth:2},{id:"为什么我的能源仪表盘显示的总数偏高",text:"为什么我的能源仪表盘显示的总数偏高？",depth:2},{id:"为什么我的电池的电网充电看起来像太阳能充电",text:"为什么我的电池的电网充电看起来像太阳能充电？",depth:2},{id:"能源仪表盘不可见",text:"能源仪表盘不可见",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状传感器未出现在选择列表中",text:"症状：传感器未出现在选择列表中",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状传感器缺少能源仪表盘所需的属性",text:"症状：传感器缺少能源仪表盘所需的属性",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4}],title:"家庭能源管理常见问题",headingTitle:"家庭能源管理常见问题",frontmatter:{title:"家庭能源管理常见问题",description:"家庭能源管理是一个庞大的主题，并非所有内容都一目了然。本页面尝试澄清一些问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"家庭能源管理是一个庞大的主题，并非所有内容都一目了然。本页面尝试澄清一些问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);