"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zdt"],{c5(e,s,i){i.N(s);var d=i.r("X1"),c=i.r("l");function r(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",strong:"strong",ul:"ul",...c.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"sensor",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensor",children:"#"}),"Sensor"]}),`
`,(0,d.jsx)(s.p,{children:"传感器（sensor）是 Home Assistant 中的一项基础集成。它们监控各种实体的状态和状况。实体可以是很多东西：可以是报告电池电量的运动传感器等物理设备，可以是获取天气温度的 Web 服务，可以是根据你的 GPS 位置计算太阳仰角的内置功能，甚至可以是你自己创建的、用于报告笔记本电脑剩余空间的传感器。这些都是报告不同类型信息的“东西”。"}),`
`,(0,d.jsxs)(s.p,{children:["其中一些传感器内置于 Home Assistant，一些在你添加集成时自动创建（参见此",(0,d.jsx)(s.a,{href:"/home-assistant/integrations/index.html#sensor",children:"列表"}),"），还有一些可以手动创建。",(0,d.jsx)(s.a,{href:"/home-assistant/integrations/statistics.html",children:"Statistics"}),"（统计）和 ",(0,d.jsx)(s.a,{href:"/home-assistant/integrations/template.html",children:"Template"}),"（模板）传感器就是最后一种情况的两个例子。"]}),`
`,(0,d.jsxs)(s.h2,{id:"传感器状态",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器状态",children:"#"}),"传感器状态"]}),`
`,(0,d.jsx)(s.p,{children:"传感器实体的状态是它当前的值。传感器的类型决定了 Home Assistant 如何存储该值以及界面如何显示它："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["数值传感器存储不带单位的数字，例如 ",(0,d.jsx)(s.code,{children:"21.5"}),"。界面以你本地的数字格式显示该数字，如果它有单位则连同单位一起显示，例如 ",(0,d.jsx)(s.strong,{children:"21.5 °C"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:["时间戳传感器以 UTC 存储日期和时间，例如 ",(0,d.jsx)(s.code,{children:"2026-01-01T12:00:00+00:00"}),"。界面以你本地的日期和时间格式显示它。"]}),`
`,(0,d.jsx)(s.li,{children:"其他传感器存储文本。如果集成对可能的值进行了翻译，界面会显示翻译后的标签，而不是存储的文本。"}),`
`]}),`
`,(0,d.jsx)(s.p,{children:"此外，实体还可以具有以下状态。每一项显示界面标签，后跟存储的状态："}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"不可用"}),"（",(0,d.jsx)(s.code,{children:"unavailable"}),"）：实体当前不可用。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"未知"}),"（",(0,d.jsx)(s.code,{children:"unknown"}),"）：状态尚不清楚。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"状态类别state-class",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态类别state-class",children:"#"}),"状态类别（state class）"]}),`
`,(0,d.jsxs)(s.p,{children:["状态类别告诉 Home Assistant 传感器的值属于哪种类型。Home Assistant 主要用它来为传感器保存长期统计，例如你可以在",(0,d.jsx)(s.strong,{children:"能源"}),"仪表盘和",(0,d.jsx)(s.a,{href:"/home-assistant/dashboards/statistic/index.html",children:"统计卡片"}),"中看到的内容。"]}),`
`,(0,d.jsx)(s.p,{children:"并非每个传感器都有状态类别。具有状态类别的传感器必须以数字作为其状态，因此显示文本或日期的传感器没有状态类别。没有状态类别的传感器没有长期统计。"}),`
`,(0,d.jsxs)(s.p,{children:["提供传感器的集成通常会设置状态类别。当你自己创建传感器时，例如使用",(0,d.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板辅助元素"}),"，你可以选择状态类别。在模板中，状态类别是实体的 ",(0,d.jsx)(s.code,{children:"state_class"})," 属性。"]}),`
`,(0,d.jsx)(s.p,{children:"共有四种状态类别。每一项显示你在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的状态类别。"}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"测量值"}),"（",(0,d.jsx)(s.code,{children:"measurement"}),"）：当前时刻的值，例如温度或当前用电功率。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"测量角度"}),"（",(0,d.jsx)(s.code,{children:"measurement_angle"}),"）：当前时刻的角度，以度为单位，例如风向。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"总量"}),"（",(0,d.jsx)(s.code,{children:"total"}),"）：可以增减的量，例如充入和放出家用电池的电能。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"递增总量"}),"（",(0,d.jsx)(s.code,{children:"total_increasing"}),"）：只会增加的量，重置时除外，例如电表。"]}),`
`]}),`
`,(0,d.jsxs)(s.h2,{id:"设备类别device-class",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备类别device-class",children:"#"}),"设备类别（device class）"]}),`
`,(0,d.jsxs)(s.p,{children:["设备类别告诉 Home Assistant 传感器测量的是什么，例如温度或能量。Home Assistant 使用设备类别来选择图标、单位以及值的显示方式。设备类别还决定你可以在哪里使用该传感器，例如在触发器和条件中、在",(0,d.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"上，或作为某个",(0,d.jsx)(s.a,{href:"/home-assistant/docs/organizing/areas/index.html",children:"区域"}),"的温度传感器。如果传感器没有出现在你期望的位置，请检查它的设备类别。"]}),`
`,(0,d.jsxs)(s.p,{children:["提供传感器的集成会设置设备类别。当你自己创建传感器时，例如使用",(0,d.jsx)(s.a,{href:"/home-assistant/integrations/template/index.html",children:"模板辅助元素"}),"，你可以选择设备类别。"]}),`
`,(0,d.jsxs)(s.h3,{id:"自动化和模板中的设备类别",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化和模板中的设备类别",children:"#"}),"自动化和模板中的设备类别"]}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["自动化：某些设备类别有自己的触发器和条件，例如",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/temperature.changed/index.html",children:"温度变化"}),"。对于你的传感器，这些触发器和条件只列出具有该设备类别的传感器。下面的列表显示了每个设备类别的触发器和条件。"]}),`
`,(0,d.jsxs)(s.li,{children:["模板：设备类别是实体的 ",(0,d.jsx)(s.code,{children:"device_class"})," 属性。请使用存储的值，例如 ",(0,d.jsx)(s.code,{children:"temperature"}),"。例如，你可以",(0,d.jsx)(s.a,{href:"/home-assistant/docs/templating/patterns/index.html#finding-entities-by-device-class",children:"按设备类别查找实体"}),"。"]}),`
`]}),`
`,(0,d.jsxs)(s.h3,{id:"可用设备类别列表",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用设备类别列表",children:"#"}),"可用设备类别列表"]}),`
`,(0,d.jsx)(s.p,{children:"没有设备类别的传感器是通用传感器。"}),`
`,(0,d.jsx)(s.p,{children:"每一项显示你在 Home Assistant 界面中看到的名称，后跟 Home Assistant 存储的设备类别。描述中列出了该设备类别支持的单位。如果该设备类别有自己的触发器和条件，它们会列在该项下方。"}),`
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"绝对湿度"}),"（",(0,d.jsx)(s.code,{children:"absolute_humidity"}),"）：空气中的水蒸气含量，单位为 ",(0,d.jsx)(s.code,{children:"g/m³"})," 或 ",(0,d.jsx)(s.code,{children:"mg/m³"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"视在功率"}),"（",(0,d.jsx)(s.code,{children:"apparent_power"}),"）：视在功率，单位为 ",(0,d.jsx)(s.code,{children:"mVA"}),"、",(0,d.jsx)(s.code,{children:"VA"})," 或 ",(0,d.jsx)(s.code,{children:"kVA"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"空气质量指数"}),"（",(0,d.jsx)(s.code,{children:"aqi"}),"）：空气质量指数，无单位。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"面积"}),"（",(0,d.jsx)(s.code,{children:"area"}),"）：面积，单位为 ",(0,d.jsx)(s.code,{children:"m²"}),"、",(0,d.jsx)(s.code,{children:"cm²"}),"、",(0,d.jsx)(s.code,{children:"km²"}),"、",(0,d.jsx)(s.code,{children:"mm²"}),"、",(0,d.jsx)(s.code,{children:"in²"}),"、",(0,d.jsx)(s.code,{children:"ft²"}),"、",(0,d.jsx)(s.code,{children:"yd²"}),"、",(0,d.jsx)(s.code,{children:"mi²"}),"、",(0,d.jsx)(s.code,{children:"ac"})," 或 ",(0,d.jsx)(s.code,{children:"ha"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"大气压"}),"（",(0,d.jsx)(s.code,{children:"atmospheric_pressure"}),"）：大气压力，单位为 ",(0,d.jsx)(s.code,{children:"mPa"}),"、",(0,d.jsx)(s.code,{children:"Pa"}),"、",(0,d.jsx)(s.code,{children:"hPa"}),"、",(0,d.jsx)(s.code,{children:"kPa"}),"、",(0,d.jsx)(s.code,{children:"bar"}),"、",(0,d.jsx)(s.code,{children:"cbar"}),"、",(0,d.jsx)(s.code,{children:"mbar"}),"、",(0,d.jsx)(s.code,{children:"mmHg"}),"、",(0,d.jsx)(s.code,{children:"inHg"}),"、",(0,d.jsx)(s.code,{children:"inH₂O"}),"、",(0,d.jsx)(s.code,{children:"psi"})," 或 ",(0,d.jsx)(s.code,{children:"atm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"电池"}),"（",(0,d.jsx)(s.code,{children:"battery"}),"）：电池电量，单位为 ",(0,d.jsx)(s.code,{children:"%"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/battery.level_changed/index.html",children:"电池电量变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/battery.level_crossed_threshold/index.html",children:"电池电量越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/battery.is_level/index.html",children:"电池电量"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"血糖浓度"}),"（",(0,d.jsx)(s.code,{children:"blood_glucose_concentration"}),"）：血糖浓度，单位为 ",(0,d.jsx)(s.code,{children:"mg/dL"})," 或 ",(0,d.jsx)(s.code,{children:"mmol/L"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"二氧化碳"}),"（",(0,d.jsx)(s.code,{children:"carbon_dioxide"}),"）：二氧化碳（CO₂）浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppm"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co2_changed/index.html",children:"二氧化碳浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co2_crossed_threshold/index.html",children:"二氧化碳浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_co2_value/index.html",children:"二氧化碳数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"一氧化碳"}),"（",(0,d.jsx)(s.code,{children:"carbon_monoxide"}),"）：一氧化碳（CO）浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppb"}),"、",(0,d.jsx)(s.code,{children:"ppm"}),"、",(0,d.jsx)(s.code,{children:"μg/m³"})," 或 ",(0,d.jsx)(s.code,{children:"mg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co_changed/index.html",children:"一氧化碳浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.co_crossed_threshold/index.html",children:"一氧化碳浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_co_value/index.html",children:"一氧化碳数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"电导率"}),"（",(0,d.jsx)(s.code,{children:"conductivity"}),"）：电导率，单位为 ",(0,d.jsx)(s.code,{children:"S/cm"}),"、",(0,d.jsx)(s.code,{children:"mS/cm"})," 或 ",(0,d.jsx)(s.code,{children:"μS/cm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"电流"}),"（",(0,d.jsx)(s.code,{children:"current"}),"）：电流，单位为 ",(0,d.jsx)(s.code,{children:"A"}),"、",(0,d.jsx)(s.code,{children:"mA"})," 或 ",(0,d.jsx)(s.code,{children:"μA"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"数据速率"}),"（",(0,d.jsx)(s.code,{children:"data_rate"}),"）：数据速率，单位为 ",(0,d.jsx)(s.code,{children:"bit/s"}),"、",(0,d.jsx)(s.code,{children:"kbit/s"}),"、",(0,d.jsx)(s.code,{children:"Mbit/s"}),"、",(0,d.jsx)(s.code,{children:"Gbit/s"}),"、",(0,d.jsx)(s.code,{children:"B/s"}),"、",(0,d.jsx)(s.code,{children:"kB/s"}),"、",(0,d.jsx)(s.code,{children:"MB/s"}),"、",(0,d.jsx)(s.code,{children:"GB/s"}),"、",(0,d.jsx)(s.code,{children:"KiB/s"}),"、",(0,d.jsx)(s.code,{children:"MiB/s"})," 或 ",(0,d.jsx)(s.code,{children:"GiB/s"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"数据大小"}),"（",(0,d.jsx)(s.code,{children:"data_size"}),"）：数据大小，单位为 ",(0,d.jsx)(s.code,{children:"bit"}),"、",(0,d.jsx)(s.code,{children:"kbit"}),"、",(0,d.jsx)(s.code,{children:"Mbit"}),"、",(0,d.jsx)(s.code,{children:"Gbit"}),"、",(0,d.jsx)(s.code,{children:"B"}),"、",(0,d.jsx)(s.code,{children:"kB"}),"、",(0,d.jsx)(s.code,{children:"MB"}),"、",(0,d.jsx)(s.code,{children:"GB"}),"、",(0,d.jsx)(s.code,{children:"TB"}),"、",(0,d.jsx)(s.code,{children:"PB"}),"、",(0,d.jsx)(s.code,{children:"EB"}),"、",(0,d.jsx)(s.code,{children:"ZB"}),"、",(0,d.jsx)(s.code,{children:"YB"}),"、",(0,d.jsx)(s.code,{children:"KiB"}),"、",(0,d.jsx)(s.code,{children:"MiB"}),"、",(0,d.jsx)(s.code,{children:"GiB"}),"、",(0,d.jsx)(s.code,{children:"TiB"}),"、",(0,d.jsx)(s.code,{children:"PiB"}),"、",(0,d.jsx)(s.code,{children:"EiB"}),"、",(0,d.jsx)(s.code,{children:"ZiB"})," 或 ",(0,d.jsx)(s.code,{children:"YiB"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"日期"}),"（",(0,d.jsx)(s.code,{children:"date"}),"）：一个日期。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"距离"}),"（",(0,d.jsx)(s.code,{children:"distance"}),"）：距离，单位为 ",(0,d.jsx)(s.code,{children:"km"}),"、",(0,d.jsx)(s.code,{children:"m"}),"、",(0,d.jsx)(s.code,{children:"cm"}),"、",(0,d.jsx)(s.code,{children:"mm"}),"、",(0,d.jsx)(s.code,{children:"mi"}),"、",(0,d.jsx)(s.code,{children:"nmi"}),"、",(0,d.jsx)(s.code,{children:"yd"}),"、",(0,d.jsx)(s.code,{children:"ft"})," 或 ",(0,d.jsx)(s.code,{children:"in"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"时长"}),"（",(0,d.jsx)(s.code,{children:"duration"}),"）：持续时间，单位为 ",(0,d.jsx)(s.code,{children:"d"}),"、",(0,d.jsx)(s.code,{children:"h"}),"、",(0,d.jsx)(s.code,{children:"min"}),"、",(0,d.jsx)(s.code,{children:"s"}),"、",(0,d.jsx)(s.code,{children:"ms"})," 或 ",(0,d.jsx)(s.code,{children:"μs"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"能量"}),"（",(0,d.jsx)(s.code,{children:"energy"}),"）：能量，单位为 ",(0,d.jsx)(s.code,{children:"J"}),"、",(0,d.jsx)(s.code,{children:"kJ"}),"、",(0,d.jsx)(s.code,{children:"MJ"}),"、",(0,d.jsx)(s.code,{children:"GJ"}),"、",(0,d.jsx)(s.code,{children:"mWh"}),"、",(0,d.jsx)(s.code,{children:"Wh"}),"、",(0,d.jsx)(s.code,{children:"kWh"}),"、",(0,d.jsx)(s.code,{children:"MWh"}),"、",(0,d.jsx)(s.code,{children:"GWh"}),"、",(0,d.jsx)(s.code,{children:"TWh"}),"、",(0,d.jsx)(s.code,{children:"cal"}),"、",(0,d.jsx)(s.code,{children:"kcal"}),"、",(0,d.jsx)(s.code,{children:"Mcal"}),"、",(0,d.jsx)(s.code,{children:"Gcal"})," 或 ",(0,d.jsx)(s.code,{children:"thm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"单位距离能量"}),"（",(0,d.jsx)(s.code,{children:"energy_distance"}),"）：每单位距离消耗的能量，单位为 ",(0,d.jsx)(s.code,{children:"kWh/100km"}),"、",(0,d.jsx)(s.code,{children:"Wh/km"}),"、",(0,d.jsx)(s.code,{children:"mi/kWh"})," 或 ",(0,d.jsx)(s.code,{children:"km/kWh"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"储能"}),"（",(0,d.jsx)(s.code,{children:"energy_storage"}),"）：储存的能量，例如电池中的能量，单位为 ",(0,d.jsx)(s.code,{children:"J"}),"、",(0,d.jsx)(s.code,{children:"kJ"}),"、",(0,d.jsx)(s.code,{children:"MJ"}),"、",(0,d.jsx)(s.code,{children:"GJ"}),"、",(0,d.jsx)(s.code,{children:"mWh"}),"、",(0,d.jsx)(s.code,{children:"Wh"}),"、",(0,d.jsx)(s.code,{children:"kWh"}),"、",(0,d.jsx)(s.code,{children:"MWh"}),"、",(0,d.jsx)(s.code,{children:"GWh"}),"、",(0,d.jsx)(s.code,{children:"TWh"}),"、",(0,d.jsx)(s.code,{children:"cal"}),"、",(0,d.jsx)(s.code,{children:"kcal"}),"、",(0,d.jsx)(s.code,{children:"Mcal"}),"、",(0,d.jsx)(s.code,{children:"Gcal"})," 或 ",(0,d.jsx)(s.code,{children:"thm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"传感器"}),"（",(0,d.jsx)(s.code,{children:"enum"}),"）：具有固定文本状态列表的传感器。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"频率"}),"（",(0,d.jsx)(s.code,{children:"frequency"}),"）：频率，单位为 ",(0,d.jsx)(s.code,{children:"mHz"}),"、",(0,d.jsx)(s.code,{children:"Hz"}),"、",(0,d.jsx)(s.code,{children:"kHz"}),"、",(0,d.jsx)(s.code,{children:"MHz"})," 或 ",(0,d.jsx)(s.code,{children:"GHz"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"燃气"}),"（",(0,d.jsx)(s.code,{children:"gas"}),"）：燃气用量，单位为 ",(0,d.jsx)(s.code,{children:"L"}),"、",(0,d.jsx)(s.code,{children:"m³"}),"、",(0,d.jsx)(s.code,{children:"ft³"}),"、",(0,d.jsx)(s.code,{children:"CCF"})," 或 ",(0,d.jsx)(s.code,{children:"MCF"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"湿度"}),"（",(0,d.jsx)(s.code,{children:"humidity"}),"）：空气的相对湿度，单位为 ",(0,d.jsx)(s.code,{children:"%"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/humidity.changed/index.html",children:"相对湿度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/humidity.crossed_threshold/index.html",children:"相对湿度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/humidity.is_value/index.html",children:"相对湿度"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"照度"}),"（",(0,d.jsx)(s.code,{children:"illuminance"}),"）：光照强度，单位为 ",(0,d.jsx)(s.code,{children:"lx"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/illuminance.changed/index.html",children:"照度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/illuminance.crossed_threshold/index.html",children:"照度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/illuminance.is_value/index.html",children:"照度"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"辐照度"}),"（",(0,d.jsx)(s.code,{children:"irradiance"}),"）：辐照度，例如阳光照射在表面上的功率，单位为 ",(0,d.jsx)(s.code,{children:"W/m²"})," 或 ",(0,d.jsx)(s.code,{children:"BTU/(h⋅ft²)"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"湿度（水分）"}),"（",(0,d.jsx)(s.code,{children:"moisture"}),"）：物质（如土壤）的含水量，单位为 ",(0,d.jsx)(s.code,{children:"%"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/moisture.changed/index.html",children:"含水量变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/moisture.crossed_threshold/index.html",children:"含水量越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/moisture.is_value/index.html",children:"水分含量"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"货币余额"}),"（",(0,d.jsx)(s.code,{children:"monetary"}),"）：金额。单位是来自 ",(0,d.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/ISO_4217#Active_codes",rel:"noopener noreferrer",target:"_blank",children:"ISO 4217"})," 的三字母货币代码，例如 ",(0,d.jsx)(s.code,{children:"EUR"})," 或 ",(0,d.jsx)(s.code,{children:"USD"}),"，而不是货币符号。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"二氧化氮"}),"（",(0,d.jsx)(s.code,{children:"nitrogen_dioxide"}),"）：二氧化氮浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppb"}),"、",(0,d.jsx)(s.code,{children:"ppm"})," 或 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.no2_changed/index.html",children:"二氧化氮浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.no2_crossed_threshold/index.html",children:"二氧化氮浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_no2_value/index.html",children:"二氧化氮数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"一氧化氮"}),"（",(0,d.jsx)(s.code,{children:"nitrogen_monoxide"}),"）：一氧化氮浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppb"})," 或 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.no_changed/index.html",children:"一氧化氮浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.no_crossed_threshold/index.html",children:"一氧化氮浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_no_value/index.html",children:"一氧化氮数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"一氧化二氮"}),"（",(0,d.jsx)(s.code,{children:"nitrous_oxide"}),"）：一氧化二氮浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.n2o_changed/index.html",children:"一氧化二氮浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.n2o_crossed_threshold/index.html",children:"一氧化二氮浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_n2o_value/index.html",children:"一氧化二氮数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"臭氧"}),"（",(0,d.jsx)(s.code,{children:"ozone"}),"）：臭氧浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppb"}),"、",(0,d.jsx)(s.code,{children:"ppm"})," 或 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.ozone_changed/index.html",children:"臭氧浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.ozone_crossed_threshold/index.html",children:"臭氧浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_ozone_value/index.html",children:"臭氧数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"pH"}),"（",(0,d.jsx)(s.code,{children:"ph"}),"）：水溶液的 pH 值，无单位。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"PM1"}),"（",(0,d.jsx)(s.code,{children:"pm1"}),"）：直径小于 1 微米的颗粒物浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm1_changed/index.html",children:"PM1 浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm1_crossed_threshold/index.html",children:"PM1 浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_pm1_value/index.html",children:"PM1 数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"PM2.5"}),"（",(0,d.jsx)(s.code,{children:"pm25"}),"）：直径小于 2.5 微米的颗粒物浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm25_changed/index.html",children:"PM2.5 浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm25_crossed_threshold/index.html",children:"PM2.5 浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_pm25_value/index.html",children:"PM2.5 数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"PM4"}),"（",(0,d.jsx)(s.code,{children:"pm4"}),"）：直径小于 4 微米的颗粒物浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm4_changed/index.html",children:"PM4 浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm4_crossed_threshold/index.html",children:"PM4 浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_pm4_value/index.html",children:"PM4 数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"PM10"}),"（",(0,d.jsx)(s.code,{children:"pm10"}),"）：直径小于 10 微米的颗粒物浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm10_changed/index.html",children:"PM10 浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.pm10_crossed_threshold/index.html",children:"PM10 浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_pm10_value/index.html",children:"PM10 数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"功率因数"}),"（",(0,d.jsx)(s.code,{children:"power_factor"}),"）：功率因数，无单位或单位为 ",(0,d.jsx)(s.code,{children:"%"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"功率"}),"（",(0,d.jsx)(s.code,{children:"power"}),"）：功率，单位为 ",(0,d.jsx)(s.code,{children:"mW"}),"、",(0,d.jsx)(s.code,{children:"W"}),"、",(0,d.jsx)(s.code,{children:"kW"}),"、",(0,d.jsx)(s.code,{children:"MW"}),"、",(0,d.jsx)(s.code,{children:"GW"})," 或 ",(0,d.jsx)(s.code,{children:"TW"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/power.changed/index.html",children:"功率变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/power.crossed_threshold/index.html",children:"功率越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/power.is_value/index.html",children:"功率数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"降水量"}),"（",(0,d.jsx)(s.code,{children:"precipitation"}),"）：累计降水量，单位为 ",(0,d.jsx)(s.code,{children:"cm"}),"、",(0,d.jsx)(s.code,{children:"in"})," 或 ",(0,d.jsx)(s.code,{children:"mm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"降水强度"}),"（",(0,d.jsx)(s.code,{children:"precipitation_intensity"}),"）：降水强度，单位为 ",(0,d.jsx)(s.code,{children:"in/d"}),"、",(0,d.jsx)(s.code,{children:"in/h"}),"、",(0,d.jsx)(s.code,{children:"mm/d"})," 或 ",(0,d.jsx)(s.code,{children:"mm/h"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"压强"}),"（",(0,d.jsx)(s.code,{children:"pressure"}),"）：压强，单位为 ",(0,d.jsx)(s.code,{children:"mPa"}),"、",(0,d.jsx)(s.code,{children:"Pa"}),"、",(0,d.jsx)(s.code,{children:"hPa"}),"、",(0,d.jsx)(s.code,{children:"kPa"}),"、",(0,d.jsx)(s.code,{children:"bar"}),"、",(0,d.jsx)(s.code,{children:"cbar"}),"、",(0,d.jsx)(s.code,{children:"mbar"}),"、",(0,d.jsx)(s.code,{children:"mmHg"}),"、",(0,d.jsx)(s.code,{children:"inHg"}),"、",(0,d.jsx)(s.code,{children:"inH₂O"}),"、",(0,d.jsx)(s.code,{children:"psi"})," 或 ",(0,d.jsx)(s.code,{children:"atm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"氡"}),"（",(0,d.jsx)(s.code,{children:"radon"}),"）：氡浓度，单位为 ",(0,d.jsx)(s.code,{children:"Bq/m³"})," 或 ",(0,d.jsx)(s.code,{children:"pCi/L"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"无功电能"}),"（",(0,d.jsx)(s.code,{children:"reactive_energy"}),"）：无功电能，单位为 ",(0,d.jsx)(s.code,{children:"varh"})," 或 ",(0,d.jsx)(s.code,{children:"kvarh"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"无功功率"}),"（",(0,d.jsx)(s.code,{children:"reactive_power"}),"）：无功功率，单位为 ",(0,d.jsx)(s.code,{children:"mvar"}),"、",(0,d.jsx)(s.code,{children:"var"})," 或 ",(0,d.jsx)(s.code,{children:"kvar"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"信号强度"}),"（",(0,d.jsx)(s.code,{children:"signal_strength"}),"）：信号强度，单位为 ",(0,d.jsx)(s.code,{children:"dB"})," 或 ",(0,d.jsx)(s.code,{children:"dBm"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"声压"}),"（",(0,d.jsx)(s.code,{children:"sound_pressure"}),"）：声压，单位为 ",(0,d.jsx)(s.code,{children:"dB"})," 或 ",(0,d.jsx)(s.code,{children:"dBA"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"速度"}),"（",(0,d.jsx)(s.code,{children:"speed"}),"）：速度，单位为 ",(0,d.jsx)(s.code,{children:"Beaufort"}),"、",(0,d.jsx)(s.code,{children:"ft/s"}),"、",(0,d.jsx)(s.code,{children:"in/d"}),"、",(0,d.jsx)(s.code,{children:"in/h"}),"、",(0,d.jsx)(s.code,{children:"in/s"}),"、",(0,d.jsx)(s.code,{children:"km/h"}),"、",(0,d.jsx)(s.code,{children:"kn"}),"、",(0,d.jsx)(s.code,{children:"m/min"}),"、",(0,d.jsx)(s.code,{children:"m/s"}),"、",(0,d.jsx)(s.code,{children:"mph"}),"、",(0,d.jsx)(s.code,{children:"mm/d"}),"、",(0,d.jsx)(s.code,{children:"mm/h"})," 或 ",(0,d.jsx)(s.code,{children:"mm/s"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"二氧化硫"}),"（",(0,d.jsx)(s.code,{children:"sulphur_dioxide"}),"）：二氧化硫浓度，单位为 ",(0,d.jsx)(s.code,{children:"ppb"})," 或 ",(0,d.jsx)(s.code,{children:"μg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.so2_changed/index.html",children:"二氧化硫浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.so2_crossed_threshold/index.html",children:"二氧化硫浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_so2_value/index.html",children:"二氧化硫数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"温度"}),"（",(0,d.jsx)(s.code,{children:"temperature"}),"）：温度，单位为 ",(0,d.jsx)(s.code,{children:"°C"}),"、",(0,d.jsx)(s.code,{children:"°F"})," 或 ",(0,d.jsx)(s.code,{children:"K"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/temperature.changed/index.html",children:"温度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/temperature.crossed_threshold/index.html",children:"温度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/temperature.is_value/index.html",children:"温度数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"温度差"}),"（",(0,d.jsx)(s.code,{children:"temperature_delta"}),"）：两个温度之间的差值，单位为 ",(0,d.jsx)(s.code,{children:"°C"}),"、",(0,d.jsx)(s.code,{children:"°F"})," 或 ",(0,d.jsx)(s.code,{children:"K"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"时间戳"}),"（",(0,d.jsx)(s.code,{children:"timestamp"}),`）：日期和时间，例如某事发生的时间。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/time/index.html",children:"时间"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"运行时间"}),"（",(0,d.jsx)(s.code,{children:"uptime"}),"）：设备上次启动的日期和时间。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"挥发性有机化合物"}),"（",(0,d.jsx)(s.code,{children:"volatile_organic_compounds"}),"）：挥发性有机化合物浓度，单位为 ",(0,d.jsx)(s.code,{children:"μg/m³"})," 或 ",(0,d.jsx)(s.code,{children:"mg/m³"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.voc_changed/index.html",children:"挥发性有机化合物浓度变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.voc_crossed_threshold/index.html",children:"挥发性有机化合物浓度越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_voc_value/index.html",children:"挥发性有机化合物数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"挥发性有机化合物比例"}),"（",(0,d.jsx)(s.code,{children:"volatile_organic_compounds_parts"}),"）：挥发性有机化合物的比例，单位为 ",(0,d.jsx)(s.code,{children:"ppm"})," 或 ",(0,d.jsx)(s.code,{children:"ppb"}),`。
`,(0,d.jsxs)(s.ul,{children:[`
`,(0,d.jsxs)(s.li,{children:["触发器：",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.voc_ratio_changed/index.html",children:"挥发性有机化合物比例变化"}),"、",(0,d.jsx)(s.a,{href:"/home-assistant/triggers/air_quality.voc_ratio_crossed_threshold/index.html",children:"挥发性有机化合物比例越过阈值"})]}),`
`,(0,d.jsxs)(s.li,{children:["条件：",(0,d.jsx)(s.a,{href:"/home-assistant/conditions/air_quality.is_voc_ratio_value/index.html",children:"挥发性有机化合物比例数值"})]}),`
`]}),`
`]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"电压"}),"（",(0,d.jsx)(s.code,{children:"voltage"}),"）：电压，单位为 ",(0,d.jsx)(s.code,{children:"V"}),"、",(0,d.jsx)(s.code,{children:"mV"}),"、",(0,d.jsx)(s.code,{children:"μV"}),"、",(0,d.jsx)(s.code,{children:"kV"})," 或 ",(0,d.jsx)(s.code,{children:"MV"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"体积"}),"（",(0,d.jsx)(s.code,{children:"volume"}),"）：体积，单位为 ",(0,d.jsx)(s.code,{children:"L"}),"、",(0,d.jsx)(s.code,{children:"mL"}),"、",(0,d.jsx)(s.code,{children:"gal"}),"、",(0,d.jsx)(s.code,{children:"fl. oz."}),"、",(0,d.jsx)(s.code,{children:"m³"}),"、",(0,d.jsx)(s.code,{children:"ft³"}),"、",(0,d.jsx)(s.code,{children:"CCF"})," 或 ",(0,d.jsx)(s.code,{children:"MCF"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"体积流量"}),"（",(0,d.jsx)(s.code,{children:"volume_flow_rate"}),"）：体积流量，单位为 ",(0,d.jsx)(s.code,{children:"m³/h"}),"、",(0,d.jsx)(s.code,{children:"m³/min"}),"、",(0,d.jsx)(s.code,{children:"m³/s"}),"、",(0,d.jsx)(s.code,{children:"ft³/min"}),"、",(0,d.jsx)(s.code,{children:"L/h"}),"、",(0,d.jsx)(s.code,{children:"L/min"}),"、",(0,d.jsx)(s.code,{children:"L/s"}),"、",(0,d.jsx)(s.code,{children:"gal/d"}),"、",(0,d.jsx)(s.code,{children:"gal/h"}),"、",(0,d.jsx)(s.code,{children:"gal/min"})," 或 ",(0,d.jsx)(s.code,{children:"mL/s"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"储存体积"}),"（",(0,d.jsx)(s.code,{children:"volume_storage"}),"）：储存的体积，例如水箱中的体积，单位为 ",(0,d.jsx)(s.code,{children:"L"}),"、",(0,d.jsx)(s.code,{children:"mL"}),"、",(0,d.jsx)(s.code,{children:"gal"}),"、",(0,d.jsx)(s.code,{children:"fl. oz."}),"、",(0,d.jsx)(s.code,{children:"m³"}),"、",(0,d.jsx)(s.code,{children:"ft³"}),"、",(0,d.jsx)(s.code,{children:"CCF"})," 或 ",(0,d.jsx)(s.code,{children:"MCF"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"水"}),"（",(0,d.jsx)(s.code,{children:"water"}),"）：用水量，单位为 ",(0,d.jsx)(s.code,{children:"L"}),"、",(0,d.jsx)(s.code,{children:"gal"}),"、",(0,d.jsx)(s.code,{children:"m³"}),"、",(0,d.jsx)(s.code,{children:"ft³"}),"、",(0,d.jsx)(s.code,{children:"CCF"})," 或 ",(0,d.jsx)(s.code,{children:"MCF"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"重量"}),"（",(0,d.jsx)(s.code,{children:"weight"}),"）：重量，单位为 ",(0,d.jsx)(s.code,{children:"kg"}),"、",(0,d.jsx)(s.code,{children:"g"}),"、",(0,d.jsx)(s.code,{children:"mg"}),"、",(0,d.jsx)(s.code,{children:"μg"}),"、",(0,d.jsx)(s.code,{children:"oz"}),"、",(0,d.jsx)(s.code,{children:"lb"})," 或 ",(0,d.jsx)(s.code,{children:"st"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"风向"}),"（",(0,d.jsx)(s.code,{children:"wind_direction"}),"）：风向，单位为 ",(0,d.jsx)(s.code,{children:"°"}),"。"]}),`
`,(0,d.jsxs)(s.li,{children:[(0,d.jsx)(s.strong,{children:"风速"}),"（",(0,d.jsx)(s.code,{children:"wind_speed"}),"）：风速，单位为 ",(0,d.jsx)(s.code,{children:"Beaufort"}),"、",(0,d.jsx)(s.code,{children:"ft/s"}),"、",(0,d.jsx)(s.code,{children:"in/s"}),"、",(0,d.jsx)(s.code,{children:"km/h"}),"、",(0,d.jsx)(s.code,{children:"kn"}),"、",(0,d.jsx)(s.code,{children:"m/min"}),"、",(0,d.jsx)(s.code,{children:"m/s"}),"、",(0,d.jsx)(s.code,{children:"mm/s"})," 或 ",(0,d.jsx)(s.code,{children:"mph"}),"。"]}),`
`]})]})}function n(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...c.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(r,{...e})}):r(e)}n.__RSPRESS_PAGE_META={},n.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsensor.md"]={toc:[{id:"传感器状态",text:"传感器状态",depth:2},{id:"状态类别state-class",text:"状态类别（state class）",depth:2},{id:"设备类别device-class",text:"设备类别（device class）",depth:2},{id:"自动化和模板中的设备类别",text:"自动化和模板中的设备类别",depth:3},{id:"可用设备类别列表",text:"可用设备类别列表",depth:3}],title:"Sensor",headingTitle:"Sensor",frontmatter:{title:"Sensor",ha_release:.7,ha_domain:"sensor",related:[{docs:"/docs/configuration/customizing-entities/"},{title:"自定义设备"},{docs:"/dashboards/"},{title:"仪表盘"}],ha_integration_type:"entity",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"关于如何在 Home Assistant 中设置传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中设置传感器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:n})}}]);