"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["d8"],{kJE(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function c(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"accuweather",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#accuweather",children:"#"}),"AccuWeather"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"AccuWeather"})," 集成 使用 ",(0,i.jsx)(s.a,{href:"https://accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather"})," 网络服务作为您所在位置的天气数据来源。使用此集成需要付费订阅。"]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在您的仪表盘上显示您所在位置的当前天气以及每日和每小时的天气预报。"}),`
`,(0,i.jsx)(s.li,{children:"当预报的紫外线指数较高时收到通知，以便您在外出前记得涂抹防晒霜。"}),`
`,(0,i.jsx)(s.li,{children:"下雨时暂停花园浇水。"}),`
`,(0,i.jsx)(s.li,{children:"当预报的雷暴概率或阵风较高时收到警告，以便您固定户外家具或收起遮阳篷。"}),`
`,(0,i.jsx)(s.li,{children:"使用 RealFeel 体感温度和预报的日照时数来规划您的一天。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["请参阅 ",(0,i.jsx)(s.a,{href:"#accuweather-automation-examples",children:"AccuWeather 自动化示例"}),"，获取可作为起点的示例。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"要使用此集成，您需要一个 AccuWeather API 密钥。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather APIs"})," 页面并注册一个账户。"]}),`
`,(0,i.jsxs)(s.li,{children:["订阅一个可用方案。如果您想为超过两个位置配置集成，您需要高于 ",(0,i.jsx)(s.strong,{children:"Starter"})," 的方案。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Subscriptions & Keys"})," 部分，创建一个应用程序以生成 API 密钥。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您可以在 ",(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/core-weather/location-key-locations#location-search-by-location-key",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather location search"})," 页面上测试您新创建的 API 密钥。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 AccuWeather service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=accuweather",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=accuweather",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"AccuWeather"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：在 AccuWeather APIs 门户中生成的 API 密钥。您可以在创建应用程序后，在 ",(0,i.jsx)(s.strong,{children:"Subscriptions & Keys"})," 部分找到它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Location"})}),"：您想要获取天气数据的位置。在地图上选择它。默认情况下，地图显示您的 Home Assistant 家庭位置。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"AccuWeather"})," 集成为每个已配置的位置提供以下实体（entity）。部分传感器",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。您可以在设置集成后启用它们。"]}),`
`,(0,i.jsxs)(s.h3,{id:"天气",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#天气",children:"#"}),"天气"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"天气（Weather）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：该位置的当前天气和天气预报。可在仪表盘上与天气预报卡片一起使用，或在自动化和脚本中与 ",(0,i.jsx)(s.a,{href:"/home-assistant/actions/weather.get_forecasts/index.html",children:(0,i.jsx)(s.code,{children:"weather.get_forecasts"})})," 动作一起使用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"当前值"}),"：天气状况、温度、体感温度、露点、湿度、气压、风速、阵风速度、风向、能见度、云量和紫外线指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"预报"}),"：每日和每小时。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：该实体以位置命名。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"当前状况传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当前状况传感器",children:"#"}),"当前状况传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"体感温度（Apparent temperature）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：考虑风和湿度后人体感知的室外温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"云底高度（Cloud ceiling）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：云底的高度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：m"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"云量（Cloud cover）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：天空被云覆盖的百分比。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：%"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"露点（Dew point）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：空气被水蒸气饱和时的温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿度（Humidity）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：相对湿度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：%"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"降水量（Precipitation）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：过去一小时的降水量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：mm/h"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"类型"}),"：降水的类型：",(0,i.jsx)(s.code,{children:"rain"}),"、",(0,i.jsx)(s.code,{children:"snow"}),"、",(0,i.jsx)(s.code,{children:"ice"})," 或 ",(0,i.jsx)(s.code,{children:"mixed"}),"。无降水时该值为空。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"气压（Pressure）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：大气压力。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：hPa"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"气压趋势（Pressure tendency）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：大气压力变化的方向。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"选项"}),"：下降、上升、稳定"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"RealFeel 温度（RealFeel temperature）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：AccuWeather RealFeel 温度，用于描述天气给人的感觉。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"RealFeel 阴凉处温度（RealFeel temperature shade）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：AccuWeather 在阴凉处的 RealFeel 温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"温度（Temperature）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当前的室外温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"紫外线指数（UV index）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：当前的紫外线指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：UV index"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"等级"}),"：紫外线等级：",(0,i.jsx)(s.code,{children:"low"}),"、",(0,i.jsx)(s.code,{children:"moderate"}),"、",(0,i.jsx)(s.code,{children:"high"}),"、",(0,i.jsx)(s.code,{children:"very high"})," 或 ",(0,i.jsx)(s.code,{children:"extreme"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"湿球温度（Wet bulb temperature）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：通过向空气中蒸发水分所能达到的最低温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风寒温度（Wind chill temperature）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：由气温和风共同作用产生的人体感知温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"阵风速度（Wind gust speed）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：阵风的速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：km/h"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风速（Wind speed）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：风速。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：km/h"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"每日预报传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#每日预报传感器",children:"#"}),"每日预报传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成会为今天以及接下来的 4 天各创建一组预报传感器。每个传感器的名称以天数编号结尾。第 0 天是今天，第 1 天是明天，依此类推。例如，",(0,i.jsx)(s.strong,{children:"Hours of sun day 1"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"只有当 AccuWeather 为您所在的位置提供某天的数据时，才会创建该天的预报传感器。尤其是空气质量和花粉数据，并非在所有地方都可用。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"空气质量 第 N 天（Air quality day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：预报的空气质量类别。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"选项"}),"：Good、Moderate、Unhealthy、Very unhealthy、Hazardous"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"云量 第 N 天（Cloud cover day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"云量 第 N 夜（Cloud cover night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报的云量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：%"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"天气状况 第 N 天（Condition day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"天气状况 第 N 夜（Condition night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报天气状况的文字描述。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"草花粉 第 N 天（Grass pollen day N）"}),"、",(0,i.jsx)(s.strong,{children:"霉菌花粉 第 N 天（Mold pollen day N）"}),"、",(0,i.jsx)(s.strong,{children:"豚草花粉 第 N 天（Ragweed pollen day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"树木花粉 第 N 天（Tree pollen day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：每种花粉类型预报的花粉浓度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：p/m³"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"等级"}),"：花粉等级：Low、Moderate、High、Very high 或 Extreme。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"日照时数 第 N 天（Hours of sun day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：预报的日照小时数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：h"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"RealFeel 温度最高值 第 N 天（RealFeel temperature max day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"RealFeel 温度最低值 第 N 天（RealFeel temperature min day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：预报的最高和最低 RealFeel 温度。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"RealFeel 阴凉处温度最高值 第 N 天（RealFeel temperature shade max day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"RealFeel 阴凉处温度最低值 第 N 天（RealFeel temperature shade min day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：预报的阴凉处最高和最低 RealFeel 温度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"太阳辐照度 第 N 天（Solar irradiance day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"太阳辐照度 第 N 夜（Solar irradiance night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报的太阳辐照度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：W/m²"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"雷暴概率 第 N 天（Thunderstorm probability day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"雷暴概率 第 N 夜（Thunderstorm probability night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报的雷暴概率。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：%"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"紫外线指数 第 N 天（UV index day N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：预报的紫外线指数。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：UV index"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"等级"}),"：紫外线等级：Low、Moderate、High、Very high 或 Extreme。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"阵风速度 第 N 天（Wind gust speed day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"阵风速度 第 N 夜（Wind gust speed night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报的阵风速度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：km/h"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"方向"}),"：风向，例如 ",(0,i.jsx)(s.code,{children:"n"}),"、",(0,i.jsx)(s.code,{children:"nw"})," 或 ",(0,i.jsx)(s.code,{children:"wsw"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"备注"}),"：默认禁用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"风速 第 N 天（Wind speed day N）"})," 和 ",(0,i.jsx)(s.strong,{children:"风速 第 N 夜（Wind speed night N）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：白天和夜间预报的风速。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"单位"}),"：km/h"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"属性"}),`：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"方向"}),"：风向，例如 ",(0,i.jsx)(s.code,{children:"n"}),"、",(0,i.jsx)(s.code,{children:"nw"})," 或 ",(0,i.jsx)(s.code,{children:"wsw"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"accuweather-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#accuweather-自动化示例",children:"#"}),"AccuWeather 自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:"以下示例展示了如何在 Home Assistant 自动化中使用 AccuWeather 数据。它们只是起点，您可以对其进行调整以创建自己的自动化。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化预报的紫外线指数较高时发送通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化预报的紫外线指数较高时发送通知",children:"#"}),"自动化：预报的紫外线指数较高时发送通知"]}),`
`,(0,i.jsxs)(s.p,{children:["当今天预报的紫外线指数超过 5 时，此自动化会向您的移动设备发送通知。",(0,i.jsx)(s.strong,{children:"UV index day 0"})," 传感器显示今天的紫外线指数预报，并且默认处于启用状态。请将示例中的实体 ID 替换为您自己的 AccuWeather 传感器和移动设备的实体 ID。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：Home UV index day 0（",(0,i.jsx)(s.code,{children:"sensor.home_uv_index_day_0"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高于"}),"：",(0,i.jsx)(s.code,{children:"5"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,i.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"标题"}),"：",(0,i.jsx)(s.code,{children:"High UV index today"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"消息"}),"：包含预报紫外线指数的消息"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"预报的紫外线指数较高时发送通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the forecasted UV index is high"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.home_uv_index_day_0"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 5"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "High UV index today"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          The forecasted UV index for today is"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.home_uv_index_day_0') }}."})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化开始下雨时关闭花园洒水器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化开始下雨时关闭花园洒水器",children:"#"}),"自动化：开始下雨时关闭花园洒水器"]}),`
`,(0,i.jsxs)(s.p,{children:["当 AccuWeather 报告您所在位置有降水时，此自动化会关闭您的花园洒水器。",(0,i.jsx)(s.strong,{children:"Precipitation"})," 传感器显示过去一小时的降水量。请将示例中的实体 ID 替换为您自己的 AccuWeather 传感器和洒水器开关的实体 ID。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"触发器"}),`：数值状态越过阈值
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：Home Precipitation（",(0,i.jsx)(s.code,{children:"sensor.home_precipitation"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"高于"}),"：",(0,i.jsx)(s.code,{children:"0"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：关闭开关
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Garden sprinkler（",(0,i.jsx)(s.code,{children:"switch.garden_sprinkler"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"开始下雨时关闭花园洒水器的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the garden sprinkler when it starts raining"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.home_precipitation"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 0"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_off"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.garden_sprinkler"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"默认情况下，该集成每 10 分钟轮询一次来自 AccuWeather API 的当前天气状况数据，每 6 小时轮询一次每日预报数据，每 30 分钟轮询一次每小时预报数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"AccuWeather 会将您在地图上选择的坐标匹配到它的某个位置。每个 AccuWeather 位置只能添加一次，因此您无法添加两个匹配同一 AccuWeather 位置的地图点。"}),`
`,(0,i.jsxs)(s.li,{children:["您的 AccuWeather 方案限制了 API 请求的数量。每个已配置的位置都会发出自己的请求，频率如",(0,i.jsx)(s.a,{href:"#data-updates",children:"数据更新"}),"中所述。达到限制后，实体将变为不可用。在 AccuWeather 重置限制后的下一次数据更新时，它们会重新变为可用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"设置期间出现连接失败、API 密钥无效或请求超限"}),`
`,(0,i.jsxs)(s.h3,{id:"症状设置时显示failed-to-connectinvalid-api-key或请求超限消息",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置时显示failed-to-connectinvalid-api-key或请求超限消息",children:"#"}),"症状：设置时显示“Failed to connect”、“Invalid API key”或请求超限消息"]}),`
`,(0,i.jsx)(s.p,{children:"当您尝试设置集成时，表单会显示以下消息之一："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'"Failed to connect"'}),`
`,(0,i.jsx)(s.li,{children:'"Invalid API key"'}),`
`,(0,i.jsx)(s.li,{children:'"The allowed number of requests to the AccuWeather API has been exceeded. You have to wait or change the API key."'}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"在创建条目之前，集成会向 AccuWeather 验证您的 API 密钥。该消息会告诉您出了什么问题："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'"Failed to connect"：Home Assistant 无法访问 AccuWeather 服务，或者该服务返回了错误。'}),`
`,(0,i.jsx)(s.li,{children:'"Invalid API key"：AccuWeather 不接受您输入的密钥。'}),`
`,(0,i.jsx)(s.li,{children:'"The allowed number of requests to the AccuWeather API has been exceeded..."：您的 AccuWeather 方案的请求限制目前已达到上限。'}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'如果表单显示 "Failed to connect"，请检查 Home Assistant 是否可以访问互联网，然后重试。'}),`
`,(0,i.jsxs)(s.li,{children:['如果表单显示 "Invalid API key"，请在 ',(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather APIs"})," 页面的 ",(0,i.jsx)(s.strong,{children:"Subscriptions & Keys"})," 部分检查该密钥。重新复制密钥，并确保其中没有多余的空格。"]}),`
`,(0,i.jsx)(s.li,{children:"如果表单显示请求超限消息，请稍等后再重试。您也可以输入来自其他 AccuWeather 账户或应用程序的 API 密钥。如果这种情况经常发生，请检查同一个 API 密钥是否也被其他应用程序或另一个 Home Assistant 安装使用。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"天气实体不可用"}),`
`,(0,i.jsxs)(s.h3,{id:"症状accuweather-实体变为不可用",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状accuweather-实体变为不可用",children:"#"}),"症状：AccuWeather 实体变为不可用"]}),`
`,(0,i.jsxs)(s.p,{children:["AccuWeather 实体显示为不可用。如果这种情况发生在 Home Assistant 启动期间，",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 页面上的 AccuWeather 条目会显示 ",(0,i.jsx)(s.strong,{children:"Retrying setup"}),"。",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),' 中会包含类似 "An error occurred while retrieving weather current conditions data from the AccuWeather API: ..."、"An error occurred while retrieving weather forecast data from the AccuWeather API: ..." 或 "Timeout fetching ... data" 的消息。']}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"当集成无法从 AccuWeather 获取数据时，它会将其实体标记为不可用。日志消息会告诉您原因："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["冒号后的文本以 ",(0,i.jsx)(s.code,{children:"RequestsExceededError"})," 开头：您的 AccuWeather 方案的请求限制已达到上限。您添加的每个位置都会发出自己的请求，因此添加位置会更快地耗尽限额。"]}),`
`,(0,i.jsxs)(s.li,{children:["冒号后的文本以 ",(0,i.jsx)(s.code,{children:"ApiError"})," 开头：AccuWeather 返回了错误。这通常是暂时的。"]}),`
`,(0,i.jsxs)(s.li,{children:["冒号后的文本以 ",(0,i.jsx)(s.code,{children:"ClientConnectorError"})," 开头：Home Assistant 无法访问 AccuWeather 服务。"]}),`
`,(0,i.jsx)(s.li,{children:'"Timeout fetching ... data"：AccuWeather 未及时响应。'}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"检查 Home Assistant 是否可以访问互联网。集成会自动重试，一旦 AccuWeather 响应，实体就会重新变为可用。"}),`
`,(0,i.jsxs)(s.li,{children:["要查看剩余的请求数量，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})}),"，选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"System information"}),"。在 AccuWeather 部分查找 ",(0,i.jsx)(s.strong,{children:"Remaining allowed requests"}),"。如果您添加了多个位置，该值来自其中一个位置。只有当它们使用相同的 API 密钥时，才适用于所有位置。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果请求已用尽，请等待 AccuWeather 再次允许请求。为避免这种情况，请删除不需要的位置，或在 ",(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather APIs"})," 页面上订阅限额更高的方案。在下一次成功更新后，实体将重新变为可用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"身份验证失败，请更新您的 API 密钥"}),`
`,(0,i.jsxs)(s.h3,{id:"症状home-assistant-要求您重新验证-accuweather-集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-要求您重新验证-accuweather-集成",children:"#"}),"症状：Home Assistant 要求您重新验证 AccuWeather 集成"]}),`
`,(0,i.jsx)(s.p,{children:'Home Assistant 要求您重新验证 AccuWeather 集成，或者日志中显示类似 "Authentication failed for Home, please update your API key" 的消息。消息中的名称是您的位置名称。'}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(s.p,{children:["您的 API 密钥不再被 AccuWeather 接受。例如，当该密钥被删除，或它所属的应用程序在 ",(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather APIs"})," 页面上被移除时，就会发生这种情况。"]}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["检查 ",(0,i.jsx)(s.a,{href:"https://developer.accuweather.com/",rel:"noopener noreferrer",target:"_blank",children:"AccuWeather APIs"})," 页面上的 ",(0,i.jsx)(s.strong,{children:"Subscriptions & Keys"})," 部分。如果密钥缺失或不再有效，请在该处创建一个新密钥。"]}),`
`,(0,i.jsx)(s.li,{children:"如果 Home Assistant 显示重新验证提示，请选择它并输入新的 API 密钥。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faccuweather.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"天气",text:"天气",depth:3},{id:"当前状况传感器",text:"当前状况传感器",depth:3},{id:"每日预报传感器",text:"每日预报传感器",depth:3},{id:"accuweather-自动化示例",text:"AccuWeather 自动化示例",depth:2},{id:"自动化预报的紫外线指数较高时发送通知",text:"自动化：预报的紫外线指数较高时发送通知",depth:3},{id:"自动化开始下雨时关闭花园洒水器",text:"自动化：开始下雨时关闭花园洒水器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置时显示failed-to-connectinvalid-api-key或请求超限消息",text:"症状：设置时显示“Failed to connect”、“Invalid API key”或请求超限消息",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状accuweather-实体变为不可用",text:"症状：AccuWeather 实体变为不可用",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状home-assistant-要求您重新验证-accuweather-集成",text:"症状：Home Assistant 要求您重新验证 AccuWeather 集成",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"AccuWeather",headingTitle:"AccuWeather",frontmatter:{title:"AccuWeather",ha_release:.114,ha_domain:"accuweather",ha_integration_type:"service",ha_category:["Forecasts","Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@bieniu"],ha_platforms:["diagnostics","sensor","weather"],description:"关于如何在 Home Assistant 中集成 AccuWeather 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何在 Home Assistant 中集成 AccuWeather 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);