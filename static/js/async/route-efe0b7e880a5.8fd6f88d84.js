"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0h"],{Il(e,r,s){s.N(r);var n=s.r("X1"),t=s.r("l");function a(e){let r={a:"a",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"将家用电池接入-home-assistant",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将家用电池接入-home-assistant",children:"#"}),"将家用电池接入 Home Assistant"]}),`
`,(0,n.jsx)(r.p,{children:"家用电池可以在太阳能发电量超过用电量时储存能量，也可以在当前电价较低时从电网储存能量。"}),`
`,(0,n.jsx)(r.p,{children:"Home Assistant 允许您追踪流入/流出电池的能量。"}),`
`,(0,n.jsxs)(r.h2,{id:"硬件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件",children:"#"}),"硬件"]}),`
`,(0,n.jsx)(r.p,{children:"Home Assistant 需要知道流入/流出电池的能量。这些数据可以通过多种方式进行追踪。"}),`
`,(0,n.jsxs)(r.h3,{id:"由电池提供",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#由电池提供",children:"#"}),"由电池提供"]}),`
`,(0,n.jsxs)(r.p,{children:["一些电池厂商提供 API，可以将数据集成到您的 Home Assistant 实例中。例如 ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/powerwall/index.html",children:"Tesla Powerwall"}),"。"]}),`
`,(0,n.jsxs)(r.h3,{id:"使用-ct-钳形传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ct-钳形传感器",children:"#"}),"使用 CT 钳形传感器"]}),`
`,(0,n.jsx)(r.p,{children:"电流互感器（CT）夹钳传感器通过检测流过电线的电流来测量您的能源使用情况，从而可以计算出能源使用量。在 Home Assistant 中，我们支持现成的 CT 夹钳传感器，您也可以自己动手制作。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["我们推荐的现成解决方案是 ",(0,n.jsx)(r.a,{href:"https://www.shelly.com/products/shelly-em-50a-clamp-1?tracking=A7FsiPIfUWsFpnfKHa8SRyUYLXjr2hPq",rel:"noopener noreferrer",target:"_blank",children:"Shelly EM"}),"。该设备具有本地 API，更新会推送到 Home Assistant，并且拥有高质量的",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/shelly/index.html",children:"集成"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["您可以使用 ESPHome 的 ",(0,n.jsx)(r.a,{href:"https://esphome.io/components/sensor/ct_clamp/",rel:"noopener noreferrer",target:"_blank",children:"CT Clamp Current sensor"})," 或诸如 ",(0,n.jsx)(r.a,{href:"https://esphome.io/components/sensor/atm90e32/",rel:"noopener noreferrer",target:"_blank",children:"ATM90E32"})," 之类的电能计量传感器来自行构建。如果想走 DIY 路线，请查看 ",(0,n.jsx)(r.a,{href:"https://www.youtube.com/watch?v=n2XZzciz0s4",rel:"noopener noreferrer",target:"_blank",children:"digiblur 的这个视频"}),"以入门。"]}),`
`,(0,n.jsxs)(r.li,{children:["使用 Raspberry Pi 时，您可以使用 LeChacal 推出的名为 ",(0,n.jsx)(r.a,{href:"https://lechacal.com/docs/RPICT/Raspberrypi_Current_and_Temperature_Sensor_Adaptor/",rel:"noopener noreferrer",target:"_blank",children:"RPICT hats"})," 的 CT 夹钳 HAT。它们可以堆叠使用，以扩展可监测的线路数量。它们还能为单相和三相装置提供有功功率、视在功率、无功功率以及功率因数。它们通过 MQTT 与 Home Assistant 集成。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"注意！安装 CT 夹钳传感器设备需要打开您的配电箱。这项工作应由熟悉电气线路的人员完成，在某些地区可能需要持证专业人员。您的合格安装人员会知道如何操作。"})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.em,{children:"Disclaimer: Some links in this section are affiliate links."})}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Using a dedicated energy meter"})}),`
`,(0,n.jsxs)(r.p,{children:["A dedicated energy meter gives you the most accurate readings. Many energy meters also use a CT clamp, but because they measure the voltage and power factor in addition to the current, they can report the actual power and energy accurately. Many DIN-rail energy meters report cumulative energy (kWh) directly and can be integrated using ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/modbus/index.html",children:"Modbus"})," or ",(0,n.jsx)(r.a,{href:"https://esphome.io/",rel:"noopener noreferrer",target:"_blank",children:"ESPHome"}),"."]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.strong,{children:"Why a current-only CT clamp can be inaccurate"})}),`
`,(0,n.jsx)(r.p,{children:"A DIY CT clamp that measures only current has to assume the voltage and power factor to calculate the power. Power factor describes how much of the current actually does useful work. Inverters, battery systems, and other electronics can draw current that does little or no useful work, even when they are producing or using almost no power. A current-only clamp cannot tell the difference. It multiplies the current it measures by an assumed voltage, so it can report power that is not really flowing."}),`
`,(0,n.jsx)(r.p,{children:"For example, a solar inverter left idle overnight can still draw a small standby current. In reality this is a small amount of energy being consumed, not produced, but a current-only clamp cannot tell the direction of flow. It may report this current as production, even though the panels are generating nothing. Depending on the inverter, this false reading is often tens to hundreds of watts, which can add up to a noticeable amount of energy over time."}),`
`,(0,n.jsxs)(r.h2,{id:"将电池添加到能源仪表盘",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将电池添加到能源仪表盘",children:"#"}),"将电池添加到能源仪表盘"]}),`
`,(0,n.jsx)(r.p,{children:"一旦电池数据在 Home Assistant 中可用，就可以将电池添加到能源仪表盘："}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["在 ",(0,n.jsx)(r.strong,{children:"Home battery storage"})," 下，选择 ",(0,n.jsx)(r.strong,{children:"Add battery system"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["在 ",(0,n.jsx)(r.strong,{children:"What does your battery measure?"})," 下，选择与您电池传感器匹配的选项。要了解哪个选项适合您，请参阅",(0,n.jsx)(r.a,{href:"#choose-what-your-battery-measures",children:"选择电池测量内容"}),"。"]}),`
`,(0,n.jsx)(r.li,{children:"选择电池的能量传感器。"}),`
`,(0,n.jsxs)(r.li,{children:["可选：选择功率传感器和荷电状态传感器，并设置",(0,n.jsx)(r.a,{href:"#battery-capacity",children:"电池容量"}),"。功率传感器用于实时功率视图，例如 ",(0,n.jsx)(r.strong,{children:"Now"})," 标签页。"]}),`
`,(0,n.jsxs)(r.li,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"只有兼容的统计信息可供选择。如果您有多个电池，请分别添加每个电池。每个电池可以使用不同的选项。"}),`
`,(0,n.jsxs)(r.h3,{id:"选择电池测量内容",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择电池测量内容",children:"#"}),"选择电池测量内容"]}),`
`,(0,n.jsx)(r.p,{children:"有些电池只测量流入和流出的电量。另一些电池还会测量电量的来源和去向。检查您电池的传感器，然后选择以下选项之一："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Only total in and out"}),"：您的电池有一个传感器测量流入电池的电量，另一个传感器测量流出电池的电量。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Separately for grid, solar and home"}),"：您的电池有独立的传感器，分别测量从电网充电、从太阳能充电，以及向家庭放电和向电网放电。"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["如果您的电池有针对每个方向的传感器，请选择 ",(0,n.jsx)(r.strong,{children:"Separately for grid, solar and home"}),"。这样能源仪表盘将显示电池实际测量的能量流向，而不是进行估算。更多信息请参阅",(0,n.jsx)(r.a,{href:"#measured-and-estimated-battery-flows",children:"实测与估算的电池能量流"}),"。"]}),`
`,(0,n.jsxs)(r.h3,{id:"总流入和流出的传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#总流入和流出的传感器",children:"#"}),"总流入和流出的传感器"]}),`
`,(0,n.jsxs)(r.p,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Energy charged into the battery"})," 的传感器和 ",(0,n.jsx)(r.strong,{children:"Energy discharged from the battery"})," 的传感器。"]}),`
`,(0,n.jsxs)(r.p,{children:["If you add a power sensor, use the ",(0,n.jsx)(r.strong,{children:"Type of power measurement"})," setting to tell Home Assistant which sign your sensor uses for charging and discharging. For details, see ",(0,n.jsx)(r.a,{href:"/home-assistant/docs/energy/faq/index.html#power-measurement-sign-conventions",children:"power measurement sign conventions"}),"."]}),`
`,(0,n.jsxs)(r.p,{children:["If your battery only has one energy sensor that goes up when charging and down when discharging, split it into two sensors first. You can do this with ",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/template/index.html",children:"template sensors"})," that separate the increases and decreases into two cumulative sensors."]}),`
`,(0,n.jsxs)(r.h3,{id:"sensors-for-each-direction",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensors-for-each-direction",children:"#"}),"Sensors for each direction"]}),`
`,(0,n.jsxs)(r.p,{children:["使用 ",(0,n.jsx)(r.strong,{children:"Separately for grid, solar and home"})," 时，您的电池有四个方向："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"从电网充电：从电网流入电池的能量"}),`
`,(0,n.jsx)(r.li,{children:"从太阳能充电：从太阳能板流入电池的能量"}),`
`,(0,n.jsx)(r.li,{children:"向家庭放电：从电池流向家庭的能量"}),`
`,(0,n.jsx)(r.li,{children:"向电网放电：从电池流回电网的能量"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"为每个方向选择一个能量传感器，可选地再选择一个功率传感器。您至少需要一个充电方向和一个放电方向。"}),`
`,(0,n.jsx)(r.p,{children:"只有当某个方向的能量流永远不会发生时，才可以将该方向留空。Home Assistant 会将空方向计为零，并且不会进行估算。例如，如果您的电池从不会向电网回馈能量，则将向电网放电留空。"}),`
`,(0,n.jsxs)(r.h3,{id:"各方向的功率传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#各方向的功率传感器",children:"#"}),"各方向的功率传感器"]}),`
`,(0,n.jsx)(r.p,{children:"您可以为任意方向添加功率传感器。在实时功率视图中，没有功率传感器的方向计为 0 W。"}),`
`,(0,n.jsx)(r.p,{children:"每个功率传感器只测量一个方向，因此其值绝不能为负。如果功率传感器报告负值，Home Assistant 会显示警告。"}),`
`,(0,n.jsxs)(r.p,{children:["Home Assistant 会根据这些功率传感器创建一个电池功率传感器。它显示电池的净功率：电池放电时为正，充电时为负。将电池显示为单一数值的视图（例如 ",(0,n.jsx)(r.a,{href:"/home-assistant/dashboards/energy/index.html#power-profile-graph",children:"Power profile graph"}),"）会使用此传感器。如果您更改所使用的功率传感器，Home Assistant 会创建一个新的电池功率传感器。"]}),`
`,(0,n.jsxs)(r.h3,{id:"电池容量",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池容量",children:"#"}),"电池容量"]}),`
`,(0,n.jsx)(r.p,{children:"将电池添加到能源仪表盘时，可以设置其可用容量。如果您有多个电池，Home Assistant 会使用容量来计算综合荷电状态，因此容量较大的电池权重更大。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Enter manually"})," 手动输入以 kWh 为单位的可用容量。"]}),`
`,(0,n.jsxs)(r.li,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Use a sensor"})," 来选择一个 ",(0,n.jsx)(r.strong,{children:"Battery capacity sensor"}),"。当容量可能变化时（例如某个集成（integration）组合了多个电池，而其中一个离线时），这会很有用。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"该传感器必须报告以 Wh、kWh 或 MWh 为单位的总可用容量，而不是剩余电量或累计充电量。Home Assistant 使用传感器的当前读数。如果传感器不可用、报告为零或使用其他单位，Home Assistant 将不使用该容量。"}),`
`,(0,n.jsxs)(r.h3,{id:"关于缺失来源的警告",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于缺失来源的警告",children:"#"}),"关于缺失来源的警告"]}),`
`,(0,n.jsx)(r.p,{children:"某些方向需要能源仪表盘中存在另一个来源。如果缺少该来源，Home Assistant 会显示警告。您仍然可以保存电池。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["您测量了从电网充电，但没有任何电网连接配置了 ",(0,n.jsx)(r.strong,{children:"Energy imported from grid"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["您测量了向电网放电，但没有任何电网连接配置了 ",(0,n.jsx)(r.strong,{children:"Energy exported to grid"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["您测量了从太阳能充电，但没有配置 ",(0,n.jsx)(r.strong,{children:"Solar panels"})," 来源。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"要解决警告，请添加缺失的来源。否则，能源仪表盘无法显示该能量的来源或去向。"}),`
`,(0,n.jsxs)(r.h2,{id:"实测与估算的电池能量流",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实测与估算的电池能量流",children:"#"}),"实测与估算的电池能量流"]}),`
`,(0,n.jsx)(r.p,{children:"能源仪表盘会显示电池能量的来源和去向。例如，能量分布卡片和 Sankey 图会显示这些能量流。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["使用 ",(0,n.jsx)(r.strong,{children:"Separately for grid, solar and home"})," 时，仪表盘显示传感器实测的能量流。"]}),`
`,(0,n.jsxs)(r.li,{children:["使用 ",(0,n.jsx)(r.strong,{children:"Only total in and out"})," 时，仪表盘只知道流入电池和流出电池的能量，并估算这些能量的来源和去向。这种估算可能出错。示例请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/docs/energy/faq/index.html#why-does-grid-charging-of-my-battery-look-like-solar-charging",children:"为什么电池的电网充电看起来像太阳能充电"}),"。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"如果您有多个电池，每个电池使用各自的选项。仪表盘使用实测的能量流，只对使用总流入流出选项的电池进行估算。"})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fenergy%2Fbattery.md"]={toc:[{id:"硬件",text:"硬件",depth:2},{id:"由电池提供",text:"由电池提供",depth:3},{id:"使用-ct-钳形传感器",text:"使用 CT 钳形传感器",depth:3},{id:"将电池添加到能源仪表盘",text:"将电池添加到能源仪表盘",depth:2},{id:"选择电池测量内容",text:"选择电池测量内容",depth:3},{id:"总流入和流出的传感器",text:"总流入和流出的传感器",depth:3},{id:"sensors-for-each-direction",text:"Sensors for each direction",depth:3},{id:"各方向的功率传感器",text:"各方向的功率传感器",depth:3},{id:"电池容量",text:"电池容量",depth:3},{id:"关于缺失来源的警告",text:"关于缺失来源的警告",depth:3},{id:"实测与估算的电池能量流",text:"实测与估算的电池能量流",depth:2}],title:"将家用电池接入 Home Assistant",headingTitle:"将家用电池接入 Home Assistant",frontmatter:{title:"将家用电池接入 Home Assistant",description:"了解如何将家用电池的信息添加到 Home Assistant 的家庭能源管理中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"了解如何将家用电池的信息添加到 Home Assistant 的家庭能源管理中。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:i})}}]);