"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fsp"],{KII(e,r,i){i.N(r);var n=i.r("X1"),s=i.r("l"),d=i.r("A");function l(e){let r={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...s.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"buienradar",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#buienradar",children:"#"}),"Buienradar"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Buienradar"})," 集成 使用 ",(0,n.jsx)(r.a,{href:"https://buienradar.nl/",rel:"noopener noreferrer",target:"_blank",children:"buienradar.nl"})," 作为您所在位置当前气象数据的来源。天气预报由 Buienradar 提供，它为荷兰的用户提供了一个提供详细天气信息的网络服务。"]}),`
`,(0,n.jsxs)(r.p,{children:["系统会根据 Home Assistant 配置中（或 Buienradar 天气/传感器集成中）指定的位置，自动选择相关的气象站。所有可用气象站的地图可以在",(0,n.jsx)(r.a,{href:"https://www.google.com/maps/d/embed?mid=1NivHkTGQUOs0dwQTnTMZi8Uatj0",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到。"]}),`
`,(0,n.jsx)(r.p,{children:"除了天气平台之外，目前还支持以下附加设备类型："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:"#camera",children:"摄像头"}),"：雷达地图"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:"#sensor",children:"传感器"}),"：扩展天气数据"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Buienradar service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=buienradar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=buienradar",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Buienradar"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"摄像头",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.code,{children:"buienradar"})," 摄像头平台使用 ",(0,n.jsx)(r.a,{href:"https://buienradar.nl/",rel:"noopener noreferrer",target:"_blank",children:"buienradar.nl"})," 作为最新降雨雷达地图的来源。整个荷兰的概览图像会被加载并作为摄像头显示在 Home Assistant 中。荷兰是默认国家，可以更改为比利时（参见",(0,n.jsx)(r.a,{href:"#options",children:"选项"}),"）。"]}),`
`,(0,n.jsxs)(r.p,{children:["在内部，此集成使用 buienradar.nl 上",(0,n.jsx)(r.a,{href:"https://www.buienradar.nl/overbuienradar/gratis-weerdata",rel:"noopener noreferrer",target:"_blank",children:"记录"}),`的雷达地图图像。
下载的图像会被缓存，以防止 Home Assistant 在检查摄像头新图像时每分钟多次向 buienradar.nl 发起新请求。`]}),`
`,(0,n.jsxs)(r.p,{children:["摄像头实体默认处于禁用状态，应先",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用"}),"它才能读取摄像头图像。"]}),`
`,(0,n.jsxs)(r.h2,{id:"传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Buienradar"})," 集成 将设置包含更详细天气数据的独立传感器实体。所选气象站将提供所有天气数据，但预报降水除外。预报降水数据将使用您的实际 GPS 位置（而不是最近气象站的位置）从 Buienradar 获取。传感器实体默认处于禁用状态，应先启用它们才会更新数据。"]}),`
`,(0,n.jsx)(r.p,{children:"将创建以下实体："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Station name"}),"：所选气象站的名称"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Barometer forecast"}),"：数值形式的气压预报（1 到 7）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Barometer forecast name"}),"：气压预报的文字表示，例如雷暴或稳定"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition code"}),`：标识当前天气状况的符号和唯一代码
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"a"}),"：晴朗/无云"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"b"}),"：晴朗与中云或低云混合"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"j"}),"：晴朗与高云混合"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"o/r"}),"：局部多云（字符递增表示状况加剧）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"c"}),"：浓云密布"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"p"}),"：多云"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"d"}),"：多云与局部雾交替"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"n"}),"：晴朗且有局部薄雾或雾"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"f"}),"：多云与小雨交替"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"h/k/l"}),"：有雨（字符递增表示状况加剧）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"q"}),"：浓云密布且有雨"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"w"}),"：浓云密布且有雨和冬季降水"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"m"}),"：浓云密布且有小雨"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"u"}),"：多云且有小雪"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"i/v"}),"：浓云密布且有小雪（字符递增表示状况加剧）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"t"}),"：（大雪）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"g"}),"：（晴朗且（可能）有强闪电）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.code,{children:"s"}),"：（多云且（可能）有强（雷暴）阵雨）"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition"}),"：符号和当前天气状况（",(0,n.jsx)(r.code,{children:"clear"}),"、",(0,n.jsx)(r.code,{children:"cloudy"}),"、",(0,n.jsx)(r.code,{children:"fog"}),"、",(0,n.jsx)(r.code,{children:"rainy"}),"、",(0,n.jsx)(r.code,{children:"snowy"})," 或 ",(0,n.jsx)(r.code,{children:"lightning"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition detailed"}),"：符号和详细的当前天气状况（",(0,n.jsx)(r.code,{children:"clear"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy"}),"、",(0,n.jsx)(r.code,{children:"cloudy"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-fog"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-light-rain"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-rain"}),"、",(0,n.jsx)(r.code,{children:"light-rain"}),"、",(0,n.jsx)(r.code,{children:"rainy"}),"、",(0,n.jsx)(r.code,{children:"snowy-rainy"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-light-snow"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-snow"}),"、",(0,n.jsx)(r.code,{children:"light-snow"}),"、",(0,n.jsx)(r.code,{children:"snowy"}),"、",(0,n.jsx)(r.code,{children:"partlycloudy-lightning"})," 或 ",(0,n.jsx)(r.code,{children:"lightning"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition exact"}),"：符号和完整的当前天气状况（英文）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Symbol"}),"：当前天气的符号及完整的当前状况（荷兰语）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Feel temperature"}),"：当前风寒指数（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Celsius",rel:"noopener noreferrer",target:"_blank",children:"°C"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Humidity"}),"：相对湿度（单位为 %）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Temperature"}),"：当前温度（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Celsius",rel:"noopener noreferrer",target:"_blank",children:"°C"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Ground temperature"}),"：当前地面温度（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Celsius",rel:"noopener noreferrer",target:"_blank",children:"°C"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind speed"}),"：风速（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Kilometres_per_hour",rel:"noopener noreferrer",target:"_blank",children:"km/h"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind force"}),"：风速/风力（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Beaufort_scale",rel:"noopener noreferrer",target:"_blank",children:"Bft"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind direction"}),"：风的来向，例如 N（北）、Z（南）或 NO（东北）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind azimuth"}),"：以度数表示的风的来向，正北为 0°，顺时针递增"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Pressure"}),"：海平面气压（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Hectopascal",rel:"noopener noreferrer",target:"_blank",children:"hPa"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Visibility"}),"：能见度（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Metre",rel:"noopener noreferrer",target:"_blank",children:"m"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind gust"}),"：阵风风速（",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Kilometres_per_hour",rel:"noopener noreferrer",target:"_blank",children:"km/h"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Precipitation"}),"：降水量/降雨量（单位为 mm/h）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Precipitation forecast average"}),"：给定时间段内的平均预期降水量/降雨量（单位为 mm/h）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Precipitation forecast total"}),"：给定时间段内的预期总降水量/降雨量（单位为 mm）。配置时间段内的预期总降雨量等于 ",(0,n.jsx)(r.em,{children:"precipitation_forecast_total"}),"/",(0,n.jsx)(r.em,{children:"timeframe"})," mm/min。因此，如果时间段配置为 30 分钟且值为 5，则预期降雨量为 30 分钟内 5 mm，相当于 10 mm/h。如果时间段设置为 90 分钟且值为 5，则预期降雨量为 90 分钟内 5 mm，相当于 3.3 mm/h。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Irradiance"}),"：太阳辐射强度，单位为瓦特每平方米（",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/W/m2",rel:"noopener noreferrer",target:"_blank",children:"W/m2"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Rain last 24h"}),"：过去 24 小时的降雨量（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Millimeter",rel:"noopener noreferrer",target:"_blank",children:"mm"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Rain last hour"}),"：过去一小时的降雨量（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Millimeter",rel:"noopener noreferrer",target:"_blank",children:"mm"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Temperature n days ahead"}),"：n 天后的预报温度（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Celsius",rel:"noopener noreferrer",target:"_blank",children:"°C"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Minimum temperature n days ahead"}),"：n 天后的预报最低温度（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Celsius",rel:"noopener noreferrer",target:"_blank",children:"°C"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Rain chance n days ahead"}),"：n 天后的预报降雨概率（单位为 %）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Sun chance n days ahead"}),"：n 天后的预报日照概率（单位为 %）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Rain n days ahead"}),"：n 天后的预报降雨量（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Millimeter",rel:"noopener noreferrer",target:"_blank",children:"mm"}),"）；为 ",(0,n.jsx)(r.code,{children:"Minimum rain n days ahead"})," 和 ",(0,n.jsx)(r.code,{children:"Maximum rain n days ahead"})," 的平均值"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Minimum rain n days ahead"}),"：n 天后的预报最小降雨量（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Millimeter",rel:"noopener noreferrer",target:"_blank",children:"mm"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Maximum rain n days ahead"}),"：n 天后的预报最大降雨量（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Millimeter",rel:"noopener noreferrer",target:"_blank",children:"mm"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind azimuth n days ahead"}),"：n 天后以度数表示的风的来向，正北为 0°，顺时针递增（由 ",(0,n.jsx)(r.code,{children:"Wind direction n days ahead"})," 推导得出）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind direction n days ahead"}),"：n 天后风的来向。例如，N（北）、Z（南）或 NO（东北）。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind force n days ahead"}),"：n 天后的预期风力（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/Beaufort_scale",rel:"noopener noreferrer",target:"_blank",children:"Bft"}),"）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Wind speed n days ahead"}),"：n 天后的预期风速（单位为",(0,n.jsx)(r.a,{href:"https://en.wikipedia.org/wiki/M/s",rel:"noopener noreferrer",target:"_blank",children:"m/s"}),"）（由 ",(0,n.jsx)(r.code,{children:"Wind force n days ahead"})," 推导得出）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition code n days ahead"}),"：n 天后预期状况的符号和状况代码"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Condition n days ahead"}),"：n 天后预期状况的符号和状况"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Detailed condition n days ahead"}),"：n 天后预期状况的符号和详细状况"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"Full condition n days ahead"}),"：n 天后预期状况的符号和完整状况"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"选项",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(r.p,{children:"要为 Buienradar 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"如果配置了多个 Buienradar 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(r.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"country_code"})}),"：您可以指定要在摄像头上显示的国家/地区代码（NL 或 BE）。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"delta"})}),"：摄像头图像更新之间的时间间隔（秒）"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"timeframe"})}),"：降水预报传感器向前查看的分钟数（最小 5，最大 120）。"]}),`
`]}),`
`,(0,n.jsx)(d.P,{type:"note",title:"Note",children:(0,n.jsxs)(r.p,{children:[`
`,(0,n.jsx)(r.strong,{children:"使用声明"}),`
Buienradar 为个人和企业（网站/内网）免费提供天气数据。天气数据仅允许用于`,(0,n.jsx)(r.strong,{children:"非商业目的"}),"。请参阅",(0,n.jsx)(r.a,{href:"https://www.buienradar.nl/overbuienradar/gratis-weerdata",rel:"noopener noreferrer",target:"_blank",children:"完整使用声明"}),"以确认您的用途或申请许可。"]})})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbuienradar.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"选项",text:"选项",depth:2}],title:"Buienradar",headingTitle:"Buienradar",frontmatter:{title:"Buienradar",ha_release:.47,ha_domain:"buienradar",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@mjj4791","@ties","@Robbie1221"],ha_platforms:["camera","sensor","weather"],description:"关于如何在 Home Assistant 中集成 buienradar.nl 天气的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 buienradar.nl 天气的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(r,{},{default:a})}}]);