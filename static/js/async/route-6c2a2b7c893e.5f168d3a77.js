"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["emd"],{Tm(s,e,i){i.N(e);var t=i.r("X1"),r=i.r("l");function n(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"长期统计数据",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#长期统计数据",children:"#"}),"长期统计数据"]}),`
`,(0,t.jsx)(e.p,{children:"默认情况下，Home Assistant 会将实体的每次状态变化保存到其数据库中，并保留 10 天。对于许多传感器，它还会保存两类统计数据：每 5 分钟一次的短期统计数据，以及每小时一次的长期统计数据。短期统计数据会随状态历史一起删除。长期统计数据永远不会被自动删除。借助它们，您可以回顾数月乃至数年内的家庭能耗或温度变化。"}),`
`,(0,t.jsx)(e.p,{children:"您无需进行任何设置。Home Assistant 会自动为支持统计数据的传感器创建这两类数据。在本页中，“统计数据”指这两类数据。当仅涉及其中一类时，页面会说明是哪一类。"}),`
`,(0,t.jsxs)(e.p,{children:["这两类数据都不同于 ",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/statistics/index.html",children:(0,t.jsx)(e.strong,{children:"Statistics"})})," 集成。该集成是一个",(0,t.jsx)(e.a,{href:"/home-assistant/docs/configuration/helpers/index.html",children:"辅助元素（helper）"}),"，用于创建新的传感器，例如另一个传感器在过去一小时内的平均值。"]}),`
`,(0,t.jsxs)(e.h2,{id:"哪些传感器有统计数据",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#哪些传感器有统计数据",children:"#"}),"哪些传感器有统计数据"]}),`
`,(0,t.jsx)(e.p,{children:"当满足以下所有条件时，Home Assistant 会为传感器保存统计数据："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["传感器具有",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/sensor/index.html#state-class",children:"状态类别（state class）"}),"。提供该传感器的集成通常会设置状态类别。"]}),`
`,(0,t.jsx)(e.li,{children:"传感器的状态是一个数字。"}),`
`,(0,t.jsxs)(e.li,{children:["该传感器被记录。如果您",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html#configure-filter",children:"将实体从记录器（recorder）中排除"}),"，Home Assistant 就不会为它保存统计数据。"]}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"只有传感器实体会以这种方式获得统计数据。其他实体（如灯或开关）则不会。"}),`
`,(0,t.jsxs)(e.p,{children:["要查看传感器是否具有状态类别，请前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),"，并查找传感器的 ",(0,t.jsx)(e.code,{children:"state_class"})," 属性。如果您自己创建的传感器（例如",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/template/index.html",children:"模板传感器（template sensor）"}),"）没有状态类别，您可以在其选项中进行设置。"]}),`
`,(0,t.jsxs)(e.h2,{id:"关于短期和长期统计数据",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于短期和长期统计数据",children:"#"}),"关于短期和长期统计数据"]}),`
`,(0,t.jsx)(e.p,{children:"这两类数据的区别在于 Home Assistant 保存它们的频率以及保留它们的时间："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`短期统计数据
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"每 5 分钟保存一次。"}),`
`,(0,t.jsxs)(e.li,{children:["保留时长与状态历史相同，默认为 10 天。您可以通过",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"记录器（recorder）"}),"的 ",(0,t.jsx)(e.code,{children:"purge_keep_days"})," 选项进行更改。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`长期统计数据
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"每小时保存一次，由短期统计数据计算得出。"}),`
`,(0,t.jsxs)(e.li,{children:["永远不会被自动删除。您可以在 ",(0,t.jsxs)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#deleting-statistics",children:[(0,t.jsx)(e.strong,{children:"Statistics"})," 选项卡"]}),"中自行删除它们。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"统计数据包含的内容",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计数据包含的内容",children:"#"}),"统计数据包含的内容"]}),`
`,(0,t.jsx)(e.p,{children:"短期和长期统计数据包含相同的值，分别对应 5 分钟或 1 小时的周期。Home Assistant 保存哪些值取决于状态类别："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:"Measurement"}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"每个周期内的平均值、最低值和最高值。"}),`
`,(0,t.jsx)(e.li,{children:"平均值按时间加权：一个持续 4 分钟不变的值，其权重是一个持续 1 分钟的值的四倍。因此，即使传感器更新不均匀，也能得到正确的平均值。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:"Measurement angle"}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"每个周期内的平均角度，同样按时间加权。Home Assistant 计算平均值的方式确保例如 350° 和 10° 在相同时间长度下得到 0°，而不是 180°。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:"Total"})," 和 ",(0,t.jsx)(e.strong,{children:"Total increasing"}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"总和：即自 Home Assistant 开始为该传感器保存统计数据以来，数值变化了多少。它看到的第一个值是起点。"}),`
`,(0,t.jsx)(e.li,{children:"每个周期内的最后一个值。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.p,{children:["对于 ",(0,t.jsx)(e.strong,{children:"Total increasing"}),"，当数值下降时的处理方式取决于下降幅度："]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`超过 10% 的下降被视为重置，例如，仪表从零重新开始计数时。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"总和从原来的数值继续，因此重置不会被计为负数。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`10% 或更小的下降不被视为重置。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"总和会相应减少该数值。"}),`
`,(0,t.jsx)(e.li,{children:"Home Assistant 可能会记录一条警告，指出传感器的状态不是严格递增的。"}),`
`]}),`
`]}),`
`,(0,t.jsx)(e.li,{children:"负值会被跳过，并且 Home Assistant 会记录一条警告。"}),`
`]}),`
`,(0,t.jsxs)(e.p,{children:["对于 ",(0,t.jsx)(e.strong,{children:"Total"}),"，总和可以上升和下降。重置的处理方式有所不同："]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["集成通过传感器的 ",(0,t.jsx)(e.code,{children:"last_reset"}),` 属性发出重置信号，该属性保存上次重置的时间。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["当 ",(0,t.jsx)(e.code,{children:"last_reset"})," 发生变化时，Home Assistant 会开始一个新的周期。总和保留已累计的数值，新值从零开始计算。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:["如果传感器没有 ",(0,t.jsx)(e.code,{children:"last_reset"})," 属性，Home Assistant 不会检测重置。总和会随数值上下波动。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"统计数据的使用位置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计数据的使用位置",children:"#"}),"统计数据的使用位置"]}),`
`,(0,t.jsx)(e.p,{children:"Home Assistant 在以下地方使用统计数据："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘（Energy dashboard）"}),"使用您的电、燃气和水传感器的长期统计数据。对于较短周期（大约一周或更短）的功率图表，它使用短期统计数据。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/dashboards/statistics-graph/index.html",children:"统计图表卡片（Statistics graph card）"}),"显示您所选周期的统计数据。选择 ",(0,t.jsx)(e.strong,{children:"5 minutes"})," 时，它显示短期统计数据。选择 ",(0,t.jsx)(e.strong,{children:"Hour"})," 或更长时间时，它显示长期统计数据。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/dashboards/statistic/index.html",children:"统计卡片（Statistic card）"}),"显示单个值，例如今天的平均温度。它结合了两类数据，因此周期的起点和终点可以是任意 5 分钟刻度，而不仅限于整点。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/dashboards/history-graph/index.html",children:"历史图表卡片（History graph card）"}),"和 ",(0,t.jsx)(e.strong,{children:"History"})," 面板显示状态历史。对于较早的周期，当状态历史已被删除时，它们会改为显示长期统计数据。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"关于来自集成的长期统计数据",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于来自集成的长期统计数据",children:"#"}),"关于来自集成的长期统计数据"]}),`
`,(0,t.jsxs)(e.p,{children:["一些 集成 会直接添加长期统计数据，而无需传感器，例如从您的能源供应商获取的每小时能耗。这些统计数据的 ID 中使用冒号而不是点。冒号之前的部分是集成名称，例如 Opower 集成为 ",(0,t.jsx)(e.code,{children:"opower:"}),"。您可以像使用传感器的统计数据一样，在能源仪表盘和统计卡片中使用它们。要找到它们，请前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(e.h2,{id:"当单位或状态类别发生变化时",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当单位或状态类别发生变化时",children:"#"}),"当单位或状态类别发生变化时"]}),`
`,(0,t.jsx)(e.p,{children:"这两类统计数据只有在数值随时间保持可比性时才能正常工作。Home Assistant 会在每 5 分钟保存短期统计数据时进行检查。长期统计数据由短期统计数据计算得出，因此如果短期统计数据停止，长期统计数据也会停止："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`如果传感器的单位更改为同类别的另一个单位，例如从 W 更改为 kW，统计数据会继续。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"Home Assistant 会继续以原始单位（在此例中为 W）保存统计数据，并将新值转换为该单位。"}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.a,{href:"/home-assistant/dashboards/statistics-graph/index.html",children:"统计图表卡片（Statistics graph card）"}),"以传感器当前的单位（在此例中为 kW）显示统计数据。"]}),`
`]}),`
`]}),`
`,(0,t.jsx)(e.li,{children:"如果单位更改为无法转换的单位，例如从 kWh 更改为 m³，Home Assistant 会停止该传感器的统计数据，直到您修复问题。"}),`
`,(0,t.jsx)(e.li,{children:"如果传感器不再具有状态类别，Home Assistant 会停止其统计数据。"}),`
`,(0,t.jsxs)(e.li,{children:["如果状态类别在 ",(0,t.jsx)(e.strong,{children:"Measurement"})," 和 ",(0,t.jsx)(e.strong,{children:"Measurement angle"})," 之间发生变化，Home Assistant 会停止该传感器的统计数据，因为它计算平均值的方式不同。当状态类别改回原样，或在您删除旧统计数据后，统计数据会继续。"]}),`
`]}),`
`,(0,t.jsxs)(e.p,{children:["在这些情况下，",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/developer_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/developer_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})})," 中会出现一个问题，通常 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 中也会出现。有关如何修复，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#fixing-a-statistics-issue",children:"修复统计问题"}),"。"]}),`
`,(0,t.jsxs)(e.h2,{id:"小贴士",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#小贴士",children:"#"}),"小贴士"]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["如果您删除了一个传感器，其长期统计数据仍会保留。",(0,t.jsx)(e.strong,{children:"Statistics"})," 选项卡会显示问题“There is no state available for this entity.”，您可以在那里删除这些统计数据。"]}),`
`,(0,t.jsx)(e.li,{children:"如果您更改了传感器的实体 ID，其统计数据会移动到新的实体 ID。更改传感器的名称不会影响其统计数据。"}),`
`,(0,t.jsxs)(e.li,{children:["如果您之后将某个实体从记录器中排除，其已有的长期统计数据仍会保留。您可以在 ",(0,t.jsxs)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#deleting-statistics",children:[(0,t.jsx)(e.strong,{children:"Statistics"})," 选项卡"]}),"中删除它们。"]}),`
`,(0,t.jsxs)(e.li,{children:["要更正错误的值，例如能耗中的异常峰值，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#adjusting-a-statistic",children:"调整统计数据"}),"。"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(n,{...s})}):n(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Flong-term-statistics.md"]={toc:[{id:"哪些传感器有统计数据",text:"哪些传感器有统计数据",depth:2},{id:"关于短期和长期统计数据",text:"关于短期和长期统计数据",depth:2},{id:"统计数据包含的内容",text:"统计数据包含的内容",depth:2},{id:"统计数据的使用位置",text:"统计数据的使用位置",depth:2},{id:"关于来自集成的长期统计数据",text:"关于来自集成的长期统计数据",depth:2},{id:"当单位或状态类别发生变化时",text:"当单位或状态类别发生变化时",depth:2},{id:"小贴士",text:"小贴士",depth:2}],title:"长期统计数据",headingTitle:"长期统计数据",frontmatter:{title:"长期统计数据",description:"Home Assistant 会为许多传感器保存长期统计数据，例如能耗或温度，让您可以查看数月乃至数年的趋势。了解哪些传感器有统计数据、数据保留多久，以及在哪里使用它们。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/recorder/"},{title:"Recorder"},{docs:"/docs/tools/dev-tools/#statistics-tab"},{title:"Statistics tab"},{docs:"/docs/energy/"},{title:"Energy dashboard"},{docs:"/dashboards/statistics-graph/"},{title:"Statistics graph card"}],search:!1},description:"Home Assistant 会为许多传感器保存长期统计数据，例如能耗或温度，让您可以查看数月乃至数年的趋势。了解哪些传感器有统计数据、数据保留多久，以及在哪里使用它们。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);