"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7d"],{pzi(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"statistics",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#statistics",children:"#"}),"Statistics"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Statistics"})," 集成 观察源传感器的状态，并提供其近期历史的聚合统计特征。此集成在自动化中非常有用，例如，在浴室的空气湿度在热水淋浴后回落时触发动作，或者当一天内冲泡的咖啡数量过高时触发动作。"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成不同于 Home Assistant 自动为许多传感器保留的",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/long-term-statistics/index.html",children:"长期统计"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"statistics 传感器可以使用数字传感器或 binary_sensor 作为其输入。配置必须包含时间段和/或应考虑的近期状态变化次数。详情请查看下方的配置部分。"}),`
`,(0,n.jsxs)(e.p,{children:["假设 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:(0,n.jsx)(e.code,{children:"recorder"})})," 集成正在运行，历史传感器数据会在启动时从数据库中读取，并在平台重启后立即可用。如果 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:(0,n.jsx)(e.code,{children:"recorder"})})," 集成",(0,n.jsx)(e.em,{children:"没有"}),"运行，传感器可能需要一些时间才能开始报告数据，因为某些特征计算需要多个源传感器值。"]}),`
`,(0,n.jsx)(e.p,{children:"statistics 传感器有一个内部缓冲区，用于存储计算各种函数所需的值（例如，average step）。每当有新值加入缓冲区或有元素被移除时，传感器就会更新。这由源传感器的变化（其实际值可能变化也可能不变）或值过期（在指定了 max age 的情况下）触发。这意味着在值长时间不变的情况下，缓冲区中可能会保存一系列相同的值。"}),`
`,(0,n.jsx)(e.p,{children:`使用基于时间的缓冲区（通过提供 max-age）时，建议缓冲区中至少包含覆盖整个时间范围的足够数量的值。对于变化不大的传感器，可以通过使用带基于时间触发器的模板传感器作为输入来实现。如果输入值没有覆盖大部分时间范围，计算出的输出值可能导致意外结果。
示例：要判断某个开关在过去 5 分钟内是否被使用过，可以使用"Count on"。然而，如果没有频繁的读数，缓冲区中单个"Off"（可能仅在一秒前）就会产生 0，即使传感器在过去五分钟的大部分时间里都是"On"。`}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Statistics helper 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=statistics",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在屏幕顶部，选择标签页：",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Helpers in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=statistics",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Create helper in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Statistics"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["有关这些配置选项的更多信息，请参阅 ",(0,n.jsx)(e.a,{href:"#yaml-configuration",children:"YAML 配置"})]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Name"})}),"：传感器应具有的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Entity"})}),"：提供输入的实体。支持数字型 ",(0,n.jsx)(e.code,{children:"sensor"})," 和 ",(0,n.jsx)(e.code,{children:"binary_sensor"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"State_characteristic"})}),"：可供选择的统计特征列表。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Sampling size"})}),"：存储的源传感器测量值的最大数量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Max age"})}),"：存储的源传感器测量值的最大时长。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Keep last sample"})}),'：定义是否应保留最近的采样值，而不受"Max age"设置的影响。']}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Percentile"})}),"：仅在与 percentile 特征结合使用时相关。必须是 1 到 99 之间的值。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Precision"})}),"：定义计算出的传感器值的小数位数。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"特征",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#特征",children:"#"}),"特征"]}),`
`,(0,n.jsxs)(e.p,{children:["以下选项可用作配置参数 ",(0,n.jsx)(e.code,{children:"state_characteristic"})," 的统计特征。请特别注意 ",(0,n.jsx)(e.code,{children:"sampling_size"})," 和/或 ",(0,n.jsx)(e.code,{children:"max_age"})," 的正确配置，因为大多数特征都直接受这些设置的影响。"]}),`
`,(0,n.jsxs)(e.h3,{id:"数字源传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字源传感器",children:"#"}),"数字源传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["以下特征支持用于 ",(0,n.jsx)(e.code,{children:"sensor"})," 源传感器 ",(0,n.jsx)(e.code,{children:"state_characteristic"}),"："]}),`





















































































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"状态特征"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"average_linear"})}),(0,n.jsxs)(e.td,{children:["在考虑测量值之间时间距离的情况下的存储测量值的平均值。对每对测量值应用线性插值。适用于观察具有频繁、非周期性传感器更新且测量值代表连续行为的源传感器（例如您的用电量）。警告：这不会计算 ",(0,n.jsx)(e.code,{children:"max_age"})," 定义的全部区间内的精确平均值。它只考虑缓冲区中第一个值和最后一个值之间的区间。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"average_step"})}),(0,n.jsxs)(e.td,{children:["在考虑测量值之间时间距离的情况下的存储测量值的平均值。应用 LOCF（末次观测结转）加权，即假设两个测量值之间的值为旧值。这更符合 Home Assistant 处理恒定值的方式（与线性函数相比），也更适合在稳定阶段之间切换的传感器（例如加热档位设置为 1、2 或 3）。警告：这不会计算 ",(0,n.jsx)(e.code,{children:"max_age"})," 定义的全部区间内的精确平均值。它只考虑缓冲区中第一个值和最后一个值之间的区间。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"average_timeless"})}),(0,n.jsxs)(e.td,{children:["存储测量值的平均值。此方法假设所有测量值都是等间隔的，因此忽略时间，只计算值的简单平均。等同于 ",(0,n.jsx)(e.code,{children:"mean"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"change_sample"})}),(0,n.jsx)(e.td,{children:"每个样本的平均变化量。最新测量值与最旧测量值之间的差值除以中间测量值的数量（n-1）。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"change_second"})}),(0,n.jsx)(e.td,{children:"每秒的平均变化量。最新测量值与最旧测量值之间的差值除以它们之间的秒数。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"change"})}),(0,n.jsx)(e.td,{children:"最新测量值与最旧测量值之间的差值。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"count"})}),(0,n.jsxs)(e.td,{children:["存储的源传感器读数的数量。此数量受 ",(0,n.jsx)(e.code,{children:"sampling_size"})," 限制，在 ",(0,n.jsx)(e.code,{children:"max_age"})," 的范围内可能较低。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_newest"})}),(0,n.jsx)(e.td,{children:"最新测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_oldest"})}),(0,n.jsx)(e.td,{children:"最旧测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_value_max"})}),(0,n.jsx)(e.td,{children:"数值上最大的测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_value_min"})}),(0,n.jsx)(e.td,{children:"数值上最小的测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"distance_95_percent_of_values"})}),(0,n.jsx)(e.td,{children:"从假设正态分布的标准差导出的统计指标。95% 的存储值落在返回值大小的范围内。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"distance_99_percent_of_values"})}),(0,n.jsx)(e.td,{children:"从假设正态分布的标准差导出的统计指标。99% 的存储值落在返回值大小的范围内。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"distance_absolute"})}),(0,n.jsxs)(e.td,{children:['测量值极值之间的差值或"极差"。等于 ',(0,n.jsx)(e.code,{children:"value_max"})," 减去 ",(0,n.jsx)(e.code,{children:"value_min"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"mean"})}),(0,n.jsx)(e.td,{children:"为所有测量值计算的平均值。请注意，这不考虑测量值之间不均匀的时间间隔。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"mean_circular"})}),(0,n.jsxs)(e.td,{children:["角度测量值（例如风向）的",(0,n.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Circular_mean",rel:"noopener noreferrer",target:"_blank",children:"圆均值"}),"。假设测量值以度数表示（例如 180° 或 -90°），并以正度数（0-360°）输出均值。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"median"})}),(0,n.jsxs)(e.td,{children:["为所有测量值计算的",(0,n.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Mode_(statistics)#Comparison_of_mean,_median_and_mode",rel:"noopener noreferrer",target:"_blank",children:"中位数"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"noisiness"})}),(0,n.jsx)(e.td,{children:"信噪比的简化版本。高值表示源传感器值变化迅速，小值则表示源传感器稳定。后续源传感器测量值之间的绝对变化量被累加并除以区间数量。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"percentile"})}),(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Percentile",rel:"noopener noreferrer",target:"_blank",children:"百分位数"}),"将所有考虑的源传感器测量值分布的范围划分为 100 个等概率的连续区间。该特征计算出一个值，使得给定百分比的源传感器测量值小于该值。第 20 百分位数是指 20% 的测量值低于该值。需要额外的配置参数 ",(0,n.jsx)(e.code,{children:"percentile"}),"，见下文。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"standard_deviation"})}),(0,n.jsxs)(e.td,{children:["所有测量值的假设正态分布的",(0,n.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Standard_deviation",rel:"noopener noreferrer",target:"_blank",children:"标准差"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"sum"})}),(0,n.jsx)(e.td,{children:"在给定时间和采样数量限制内所有源传感器测量值的数学总和。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"sum_differences"})}),(0,n.jsx)(e.td,{children:"在给定时间和采样数量限制内后续源传感器测量值之间差值的数学总和。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"sum_differences_nonnegative"})}),(0,n.jsx)(e.td,{children:"在给定时间和采样数量限制内后续源传感器测量值之间非负差值的数学总和。该特征假设源传感器值只能增加，但可能偶尔被重置为零。如果某个值小于前一个值，该函数会假设前一个值本应为零。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"total"})}),(0,n.jsxs)(e.td,{children:["在给定时间和采样数量限制内所有源传感器测量值的数学总和。等同于 ",(0,n.jsx)(e.code,{children:"sum"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"value_max"})}),(0,n.jsx)(e.td,{children:"测量值中的最大值。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"value_min"})}),(0,n.jsx)(e.td,{children:"测量值中的最小值。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"variance"})}),(0,n.jsxs)(e.td,{children:["所有测量值的假设正态分布的",(0,n.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Variance",rel:"noopener noreferrer",target:"_blank",children:"方差"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"二进制源传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制源传感器",children:"#"}),"二进制源传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["以下特征支持用于 ",(0,n.jsx)(e.code,{children:"binary_sensor"})," 源传感器 ",(0,n.jsx)(e.code,{children:"state_characteristic"}),"："]}),`









































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"状态特征"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"average_step"})}),(0,n.jsxs)(e.td,{children:['在所有存储的测量值中，二进制源传感器处于"On"状态的时间百分比。如果在一小时内检测到运动的时间为 6 分钟，则 ',(0,n.jsx)(e.code,{children:"average_step"})," 为 10%。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"average_timeless"})}),(0,n.jsxs)(e.td,{children:['存储的测量值中二进制源传感器处于"On"状态的百分比。忽略处于 on/off 状态的时间。如果在一小时内检测到一次运动，则 ',(0,n.jsx)(e.code,{children:"average_timeless"}),' 为 33.3%（假设存储的测量值为"Off"、"On"、"Off"）。等同于 ',(0,n.jsx)(e.code,{children:"mean"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"count"})}),(0,n.jsx)(e.td,{children:"存储的源传感器读数的数量。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"count_on"})}),(0,n.jsxs)(e.td,{children:['值为"On"的存储源传感器读数的数量。请注意，默认情况下只记录值的变化，除非源传感器的属性 ',(0,n.jsx)(e.code,{children:"force_update"})," 设置为 true。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"count_off"})}),(0,n.jsxs)(e.td,{children:['值为"Off"的存储源传感器读数的数量。请注意，默认情况下只记录值的变化，除非源传感器的属性 ',(0,n.jsx)(e.code,{children:"force_update"})," 设置为 true。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_newest"})}),(0,n.jsx)(e.td,{children:"最新测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"datetime_oldest"})}),(0,n.jsx)(e.td,{children:"最旧测量值的时间戳。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"mean"})}),(0,n.jsxs)(e.td,{children:['存储的测量值中二进制源传感器处于"On"状态的百分比。忽略处于 on/off 状态的时间。如果在一小时内检测到一次运动，则 ',(0,n.jsx)(e.code,{children:"average_timeless"}),' 为 33.3%（假设存储的测量值为"Off"、"On"、"Off"）。']})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"属性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#属性",children:"#"}),"属性"]}),`
`,(0,n.jsx)(e.p,{children:"statistics 传感器提供以下属性，用于说明其内部状态。"}),`





















`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"属性"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"age_coverage_ratio"})}),(0,n.jsxs)(e.td,{children:["仅在定义了 ",(0,n.jsx)(e.code,{children:"max_age"})," 时有效。所考虑的源传感器测量值配置时长（时间段 ",(0,n.jsx)(e.code,{children:"max_age"}),"）在存储的最旧值和最新值之间被覆盖的比例（0.0-1.0）。较低的数值可能表示配置的限制与源传感器行为之间存在不期望的不匹配。值 1.0 表示至少有两个值覆盖了整个时间段。值 0 表示只考虑了一个测量值。如果没有存储任何测量值，传感器将变为 ",(0,n.jsx)(e.code,{children:"Unknown"}),"。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"buffer_usage_ratio"})}),(0,n.jsxs)(e.td,{children:["仅在定义了 ",(0,n.jsx)(e.code,{children:"sampling_size"})," 时有效。存储的源传感器测量值所使用的配置缓冲区大小的比例（0.0-1.0）。较低的数值可能表示配置的限制与源传感器行为之间存在不期望的不匹配。值 1.0 表示缓冲区已满，值 0 表示缓冲区为空。"]})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{children:(0,n.jsx)(e.code,{children:"source_value_valid"})}),(0,n.jsx)(e.td,{children:"指示源传感器是否向 statistics 传感器提供有效值（根据收到的最后一个值判断）的真/假值。"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"yaml-配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-配置",children:"#"}),"YAML 配置"]}),`
`,(0,n.jsxs)(e.p,{children:["通过在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中添加类似以下示例的行来定义 statistics 传感器："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sensor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" statistics"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bathroom humidity mean over last 24 hours"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.bathroom_humidity"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state_characteristic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    max_age"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      hours"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 24"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" statistics"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.movement"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state_characteristic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" count_on"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sampling_size"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" statistics"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bathroom humidity change over 5 minutes"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.bathroom_humidity"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state_characteristic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" change"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    max_age"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sampling_size"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    precision"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 1"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要观察并为其计算统计特征的源传感器。仅支持[传感器](/home-assistant/integrations/sensor/)和[二进制传感器](/home-assistant/integrations/binary_sensor/)。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 新 statistics 传感器的名称。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Statistical characteristic"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"state_characteristic"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 应作为 statistics 传感器状态使用的特征（参见上表）。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"sampling_size"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 存储的源传感器测量值的最大数量。请确保选择一个足够大的数值，或者如果样本应由 `max_age` 驱动则省略此项。statistics 传感器需要定义 `sampling_size`、`max_age` 或两者。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"max_age"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 存储的源传感器测量值的最大时长。将其设置为一段时间将导致较旧的值被丢弃。如果省略，所考虑的源传感器测量值的数量仅受 `sampling_size` 限制。请适当设置这两个参数，以为您的用例创建合适的限制。如果源传感器在该时间段内未更新，传感器值将变为 `unknown`。statistics 传感器需要定义 `sampling_size`、`max_age` 或两者。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"keep_last_sample"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 定义是否应保留最近的采样值，而不受 `max_age` 设置的影响。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"percentile"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 仅在与 `percentile` 特征结合使用时相关。必须是 1 到 99 之间的值。该值定义要考虑的百分位数值。第 25 百分位数也称为第一四分位数，第 50 百分位数称为中位数。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 50"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"precision"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 定义计算出的传感器值的小数位数。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"unique_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 唯一标识 statistics 传感器的 ID。将其设置为唯一值以便通过 UI 进行自定义。在更改先前配置的传感器的 `state_characteristic` 后更改唯一 ID，以便从全新的记录器历史开始。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"关于-max_age-和-sampling_size-的重要说明",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-max_age-和-sampling_size-的重要说明",children:"#"}),"关于 ",(0,n.jsx)(e.code,{children:"max_age"})," 和 ",(0,n.jsx)(e.code,{children:"sampling_size"})," 的重要说明"]}),`
`,(0,n.jsxs)(e.p,{children:["如果同时给出 ",(0,n.jsx)(e.code,{children:"max_age"})," 和 ",(0,n.jsx)(e.code,{children:"sampling_size"}),"，则所考虑的样本是 ",(0,n.jsx)(e.code,{children:"max_age"})," 时间窗口内但限于 ",(0,n.jsx)(e.code,{children:"sampling_size"})," 个最新样本的样本。如果使用较大的 ",(0,n.jsx)(e.code,{children:"max_age"}),"，请指定足够宽的 ",(0,n.jsx)(e.code,{children:"sampling_size"}),"（例如，当查找 ",(0,n.jsx)(e.code,{children:"max_age"})," 为 1 小时时，每分钟产生一个测量值的传感器应具有至少 60 的 ",(0,n.jsx)(e.code,{children:"sampling_size"}),"，以使用 ",(0,n.jsx)(e.code,{children:"max_age"})," 时间范围内的所有样本。）"]}),`
`,(0,n.jsxs)(e.p,{children:["如果只给出 ",(0,n.jsx)(e.code,{children:"sampling_size"}),"，则没有时间限制。如果只给出 ",(0,n.jsx)(e.code,{children:"max_age"}),"，则所考虑的样本数量不受限制。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fstatistics.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"特征",text:"特征",depth:2},{id:"数字源传感器",text:"数字源传感器",depth:3},{id:"二进制源传感器",text:"二进制源传感器",depth:3},{id:"属性",text:"属性",depth:2},{id:"yaml-配置",text:"YAML 配置",depth:2},{id:"关于-max_age-和-sampling_size-的重要说明",text:"关于 `max_age` 和 `sampling_size` 的重要说明",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"Statistics",headingTitle:"Statistics",frontmatter:{title:"Statistics",ha_release:.3,ha_domain:"statistics",ha_integration_type:"helper",ha_category:["Calculate a value"],ha_iot_class:"Local Polling",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@ThomDietrich","@gjohansson-ST"],ha_platforms:["sensor"],description:"有关如何将统计传感器集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将统计传感器集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);