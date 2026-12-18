"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bxv"],{tu(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function h(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"weatherflow",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#weatherflow",children:"#"}),"WeatherFlow"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"WeatherFlow"})," 集成 是一个仅限本地的 集成，可从本地网络中所有兼容 ",(0,n.jsx)(e.a,{href:"https://tempest.earth/tempest-home-weather-system/",rel:"noopener noreferrer",target:"_blank",children:"WeatherFlow Tempest"})," 的气象站读取天气数据。"]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
你可能会发现 Home Assistant 中报告的数值与 WeatherFlow 应用中的数值略有偏差。这是因为 WeatherFlow 应用除了使用本 集成 所用的本地数据外，还会考虑预报和邻近气象站的数据。`})}),`
`,(0,n.jsxs)(e.h2,{id:"应该使用哪个集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应该使用哪个集成",children:"#"}),"应该使用哪个集成？"]}),`
`,(0,n.jsx)(e.p,{children:"WeatherFlow 设备有两个集成，你可以不限于只选择其中一个。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/integrations/weatherflow/index.html",children:"WeatherFlow"})," 是一个仅限本地的、基于 UDP 的集成，直接从设备读取数据。此集成要求 Home Assistant 服务器与 WeatherFlow 设备位于同一子网。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/integrations/weatherflow_cloud/index.html",children:"WeatherFlow Cloud"})," 是一个基于云的集成，与 Tempest 应用中提供的数据高度一致，对大多数用户来说可能是一个很好的起点，因为它同时提供预报和传感器数据。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 WeatherFlow hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherflow",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=weatherflow",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"WeatherFlow"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"本 集成 将提供以下传感器："}),`
`,(0,n.jsxs)(e.h3,{id:"大气传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#大气传感器",children:"#"}),"大气传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"空气密度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：地球大气单位体积的质量。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"气压"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站所在高度的气压。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"露点"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：空气冷却到被水蒸气饱和时的温度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"体感温度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：结合温度和湿度来确定体感温度的指数。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"湿度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：空气中水分占当前温度下最大含水量的百分比。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"温度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：该区域的热度或温度强度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"蒸气压"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：空气中水蒸气产生的压力（绝对含水量）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"湿球温度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：在当前环境条件下，仅通过水的蒸发所能达到的最低温度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"风传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风传感器",children:"#"}),"风传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"风向"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：相对于气象站方向的风向。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"平均风向"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：过去一分钟内的平均风向。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"阵风"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：过去一分钟内最高的 3 秒风速。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"风谷"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：过去一分钟内最低的 3 秒风速。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"风速"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站处的风速。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"降水传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#降水传感器",children:"#"}),"降水传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"降水量"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：降水量（过去一分钟内累积）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"降水强度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：降水强度（根据过去一分钟的累积量",(0,n.jsx)(e.a,{href:"https://weatherflow.github.io/Tempest/api/derived-metric-formulas.html#rain-rate",rel:"noopener noreferrer",target:"_blank",children:"外推"}),"得出）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"降水类型"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：降水类型（",(0,n.jsx)(e.code,{children:"none"}),"、",(0,n.jsx)(e.code,{children:"rain"}),"、",(0,n.jsx)(e.code,{children:"hail"}),"、",(0,n.jsx)(e.code,{children:"rain_hail"}),"）。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"雷电传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷电传感器",children:"#"}),"雷电传感器"]}),`
`,(0,n.jsxs)(e.p,{children:["气象站使用 ",(0,n.jsx)(e.a,{href:"https://www.sciosense.com/as3935-franklin-lightning-sensor-ic/",rel:"noopener noreferrer",target:"_blank",children:"AS3935 雷电传感器"})," 检测雷电。它报告的距离是对风暴距离的估计值，而不是对每次雷击的测量值。详情请参阅",(0,n.jsx)(e.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"雷电平均距离"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：过去一分钟内检测到的雷击所报告的估计距离的平均值。未检测到雷击时为未知。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"雷电计数"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：过去一分钟内检测到的雷击次数。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"最近雷电距离"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：到风暴的估计距离，与最近检测到的雷击一起报告。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"最近雷电能量"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：传感器为最近检测到的雷击报告的数值。它没有单位，据传感器制造商称，也没有物理意义。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"最近雷击"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：最近检测到的雷击的时间戳。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"最近雷电距离"}),"、",(0,n.jsx)(e.strong,{children:"最近雷电能量"}),"和",(0,n.jsx)(e.strong,{children:"最近雷击"}),"传感器在 Home Assistant 重启后会保留其数值，因此即使雷击发生在重启之前，它们也会显示最近的雷击。"]}),`
`,(0,n.jsxs)(e.h3,{id:"太阳和光照传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳和光照传感器",children:"#"}),"太阳和光照传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"照度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：接收到的可见光量，以勒克斯（lux）为单位。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"辐照度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：接收到的太阳总辐射，以 W/m² 为单位。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"紫外线指数"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：接收到的紫外线辐射强度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"诊断传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断传感器",children:"#"}),"诊断传感器"]}),`
`,(0,n.jsx)(e.p,{children:"此外，还提供以下诊断传感器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"电池（百分比）"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站电池（百分比）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"电池电压"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站的电池电压。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"信号强度"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站与集线器之间的信号强度。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"运行时间"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：气象站的运行时间。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"事件实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体",children:"#"}),"事件实体"]}),`
`,(0,n.jsx)(e.p,{children:"WeatherFlow 设备还会在降水开始时以及检测到雷击时发送事件。每个设备只会获得其发送的事件对应的事件实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Tempest"}),"：",(0,n.jsx)(e.strong,{children:"雷击"}),"和",(0,n.jsx)(e.strong,{children:"降水开始"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"AIR"}),"：仅有",(0,n.jsx)(e.strong,{children:"雷击"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"SKY"}),"：仅有",(0,n.jsx)(e.strong,{children:"降水开始"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Hub"}),"：无事件实体"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"本 集成 将提供这些 事件 实体，可用于自动化。将提供以下实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"雷击"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：当气象站检测到雷击时触发。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"降水开始"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：当气象站处开始降水时触发。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成不会 轮询。它监听你的 WeatherFlow 集线器在本地网络上通过 UDP 广播的更新，并在更新到达时更新实体。有关所需的端口，请参阅",(0,n.jsx)(e.a,{href:"#networking-notes",children:"网络说明"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.h3,{id:"雷电检测",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷电检测",children:"#"}),"雷电检测"]}),`
`,(0,n.jsxs)(e.p,{children:["该传感器不会检测到每一次雷击，气象站附近的电磁干扰可能导致误检测。气象站会广播它检测到的每一次雷击，本 集成 直接使用这些广播。WeatherFlow 会将雷击与其他来源进行核对，因此 WeatherFlow 应用和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/weatherflow_cloud/index.html",children:"WeatherFlow Cloud"})," 集成 可能显示不同的雷击次数和不同的距离。"]}),`
`,(0,n.jsxs)(e.h3,{id:"雷电距离",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#雷电距离",children:"#"}),"雷电距离"]}),`
`,(0,n.jsx)(e.p,{children:"传感器根据最近检测到的雷击来估计到风暴最近边缘的距离。随着风暴接近或远离，估计值会逐渐变化，因此它可能与到最近一次雷击的距离不同。传感器以 1（头顶）、5、6、8、10、12、14、17、20、24、27、31、34、37 和 40 公里的步长报告距离。"}),`
`,(0,n.jsxs)(e.p,{children:["当雷击超出范围时，传感器无法估计其距离，",(0,n.jsx)(e.strong,{children:"最近雷电距离"}),"将显示为未知。某些 Tempest 固件版本（包括 181）仍会将此类雷击按 63 公里计入",(0,n.jsx)(e.strong,{children:"雷电平均距离"}),"，因此在有超出范围雷击的那一分钟内，平均值会偏高。"]}),`
`,(0,n.jsxs)(e.h2,{id:"网络说明",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络说明",children:"#"}),"网络说明"]}),`
`,(0,n.jsxs)(e.p,{children:["本 集成 依赖于 Home Assistant 在端口 ",(0,n.jsx)(e.code,{children:"50222"})," 上接收 UDP 流量的能力。如果你的网络设置较为复杂（使用 VLAN 或多个子网），可能会遇到问题。"]}),`
`,(0,n.jsx)(e.p,{children:"集线器对每次更新只广播一次，不会重发。如果 Home Assistant 通过 Wi-Fi 连接，偶尔可能会错过更新。有线连接更可靠。"})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(h,{...s})}):h(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fweatherflow.md"]={toc:[{id:"应该使用哪个集成",text:"应该使用哪个集成？",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"大气传感器",text:"大气传感器",depth:3},{id:"风传感器",text:"风传感器",depth:3},{id:"降水传感器",text:"降水传感器",depth:3},{id:"雷电传感器",text:"雷电传感器",depth:3},{id:"太阳和光照传感器",text:"太阳和光照传感器",depth:3},{id:"诊断传感器",text:"诊断传感器",depth:3},{id:"事件实体",text:"事件实体",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"雷电检测",text:"雷电检测",depth:3},{id:"雷电距离",text:"雷电距离",depth:3},{id:"网络说明",text:"网络说明",depth:2}],title:"WeatherFlow",headingTitle:"WeatherFlow",frontmatter:{title:"WeatherFlow",ha_release:2023.1,ha_domain:"weatherflow",ha_integration_type:"hub",ha_category:["Weather & alerts"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@natekspencer","@jeeftor"],ha_platforms:["event","sensor"],description:"关于如何通过本地网络将 WeatherFlow Tempest 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何通过本地网络将 WeatherFlow Tempest 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);