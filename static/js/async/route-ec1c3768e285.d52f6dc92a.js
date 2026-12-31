"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yaj"],{rE6(e,t,r){r.N(t);var l=r.r("X1"),n=r.r("l"),s=r.r("A");function i(e){let t={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(t.h1,{id:"openweathermap",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openweathermap",children:"#"}),"OpenWeatherMap"]}),`
`,(0,l.jsxs)(t.p,{children:[(0,l.jsx)(t.strong,{children:"OpenWeatherMap"})," 集成 集成使用 ",(0,l.jsx)(t.a,{href:"https://openweathermap.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenWeatherMap"})," 作为您所在位置的气象和空气质量数据来源。"]}),`
`,(0,l.jsx)(t.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsx)(t.li,{children:"传感器（Sensor）"}),`
`,(0,l.jsx)(t.li,{children:"天气（Weather）"}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:["您需要注册以获取 API 密钥：",(0,l.jsx)(t.a,{href:"https://home.openweathermap.org/users/sign_up",rel:"noopener noreferrer",target:"_blank",children:"在此注册"}),"。"]}),`
`,(0,l.jsxs)(t.h2,{id:"支持的模式",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的模式",children:"#"}),"支持的模式"]}),`
`,(0,l.jsx)(t.p,{children:"此集成目前支持两种类型的 OpenWeatherMap 服务，每种服务有若干对应的模式。"}),`
`,(0,l.jsxs)(t.h3,{id:"one-call-api-30",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#one-call-api-30",children:"#"}),(0,l.jsx)(t.a,{href:"https://openweathermap.org/price#onecall",rel:"noopener noreferrer",target:"_blank",children:"One Call API 3.0"})]}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"v3.0"}),"：当前天气、48 小时逐小时预报、8 天逐日预报"]}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:["One Call API 3.0 服务需要",(0,l.jsx)(t.a,{href:"https://openweathermap.org/api/one-call-3",rel:"noopener noreferrer",target:"_blank",children:"订阅"}),"。该订阅有每天 1000 次调用的免费额度。建议在 OpenWeatherMap 网站上设置限制，以保持 API 用量低于产生费用的阈值。这可以在 ",(0,l.jsx)(t.a,{href:"https://home.openweathermap.org/subscriptions",rel:"noopener noreferrer",target:"_blank",children:"Billing plans"}),' 页面的 "Calls per day" 下进行设置。']}),`
`,(0,l.jsx)(s.P,{type:"important",title:"Important",children:(0,l.jsxs)(t.p,{children:[`
请选择模式 `,(0,l.jsx)(t.code,{children:"v3.0"})," 以使用 One Call API 3.0。虽然 OpenWeather 推广 One Call API 4.0，但此集成不支持其端点。OpenWeather 的",(0,l.jsx)(t.a,{href:"https://openweathermap.org/api/one-call-3-migration#billing",rel:"noopener noreferrer",target:"_blank",children:"迁移指南"}),"指出，两个端点版本都包含在同一个 One Call API 订阅中。如果您的 API 密钥无法访问 3.0 端点，请联系 OpenWeather 支持以检查您账户的访问权限。或者，您可以使用下面的免费模式获取当前天气、3 小时步进的 5 天预报或空气质量数据。"]})}),`
`,(0,l.jsxs)(t.h3,{id:"免费",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#免费",children:"#"}),(0,l.jsx)(t.a,{href:"https://openweathermap.org/price#freeaccess",rel:"noopener noreferrer",target:"_blank",children:"免费"})]}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"current"}),"：当前天气"]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"forecast"}),"：天气预报，3 小时步进，共 5 天"]}),`
`,(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"air_pollution"}),"：当前空气污染"]}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:["免费服务需要注册，但无需订阅。注册后，可以在您个人资料的 ",(0,l.jsx)(t.a,{href:"https://home.openweathermap.org/api_keys",rel:"noopener noreferrer",target:"_blank",children:"My API keys"})," 页面找到 API 密钥。"]}),`
`,(0,l.jsxs)(t.h2,{id:"️-重要弃用通知",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-重要弃用通知",children:"#"}),"⚠️ 重要弃用通知"]}),`
`,(0,l.jsxs)(t.h3,{id:"one-call-api-25-弃用",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#one-call-api-25-弃用",children:"#"}),"One Call API 2.5 弃用"]}),`
`,(0,l.jsxs)(t.p,{children:["此集成不再支持 One Call API 2.5。要使用 One Call 数据，请选择模式 ",(0,l.jsx)(t.code,{children:"v3.0"}),"，并确保您的账户有权访问 One Call API 3.0。免费的 ",(0,l.jsx)(t.code,{children:"current"}),"、",(0,l.jsx)(t.code,{children:"forecast"})," 和 ",(0,l.jsx)(t.code,{children:"air_pollution"})," 模式是独立的服务，仍然受支持。"]}),`
`,(0,l.jsx)(t.p,{children:"如果您之前使用的是 One Call API 2.5，要继续使用该服务："}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsx)(t.li,{children:"访问 OpenWeatherMap 网站并激活可访问 One Call API 3.0 的订阅。"}),`
`,(0,l.jsx)(t.li,{children:"激活过程中会要求您输入信用卡信息，但除非超出免费额度，否则不会产生费用。"}),`
`,(0,l.jsxs)(t.li,{children:["配置您的 OWM 集成以选择模式 ",(0,l.jsx)(t.code,{children:"v3.0"}),"。"]}),`
`,(0,l.jsx)(t.li,{children:"注意：订阅激活可能需要长达 2 小时。"}),`
`]}),`
`,(0,l.jsxs)(t.p,{children:["更多详情，请在 ",(0,l.jsx)(t.a,{href:"https://home.openweathermap.org/subscriptions",rel:"noopener noreferrer",target:"_blank",children:"OpenWeatherMap Subscriptions"})," 设置用量限制以避免产生费用。"]}),`
`,(0,l.jsx)(s.P,{type:"important",title:"Important",children:(0,l.jsx)(t.p,{children:`
如果您在 OpenWeatherMap 注册了新的 API 密钥，它将自动激活。这通常需要 10 分钟到 2 小时。
配置此集成时请记住，您的新 API 密钥可能尚未激活。
如果您使用的密钥与对应的服务不匹配（One Call API 3.0 与免费服务），也会出现无效 API 密钥的错误。`})}),`
`,(0,l.jsxs)(t.h2,{id:"配置",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,l.jsx)(t.p,{children:"要将 OpenWeatherMap service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,l.jsx)(t.p,{children:(0,l.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openweathermap",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,l.jsxs)(t.details,{children:[`
`,(0,l.jsx)(t.summary,{children:"手动配置步骤"}),`
`,(0,l.jsx)(t.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,l.jsxs)(t.ul,{children:[`
`,(0,l.jsxs)(t.li,{children:[`
`,(0,l.jsx)(t.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,l.jsxs)(t.li,{children:[`
`,(0,l.jsxs)(t.p,{children:["转到 ",(0,l.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,l.jsxs)(t.li,{children:[`
`,(0,l.jsxs)(t.p,{children:[`在右下角，选择
`,(0,l.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openweathermap",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,l.jsxs)(t.li,{children:[`
`,(0,l.jsxs)(t.p,{children:["搜索 ",(0,l.jsx)(t.strong,{children:"OpenWeatherMap"})," 并选择它。"]}),`
`]}),`
`,(0,l.jsxs)(t.li,{children:[`
`,(0,l.jsx)(t.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`

































`,(0,l.jsxs)(t.table,{children:[(0,l.jsx)(t.thead,{children:(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"参数"}),(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"值"})]})}),(0,l.jsxs)(t.tbody,{children:[(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"API Key"}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"来自网站的 API 密钥"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"Name"}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"集成的名称"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"Latitude"}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"天气预报和传感器的纬度"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"Longitude"}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"天气预报和传感器的经度"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"Mode"}),(0,l.jsxs)(t.td,{style:{textAlign:"left"},children:[(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"v3.0"}),"（One Call API 3.0）当前天气，外加 8 天逐日预报和 48 小时逐小时预报"]}),(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"current"})," 仅当前天气数据，无预报"]}),(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"forecast"})," 仅天气预报，3 小时步进，共 5 天，无当前天气数据"]}),(0,l.jsxs)(t.li,{children:[(0,l.jsx)(t.code,{children:"air_pollution"})," 当前空气质量数据"]})]})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"Language"}),(0,l.jsxs)(t.td,{style:{textAlign:"left"},children:["接收数据的语言（仅适用于 ",(0,l.jsx)(t.code,{children:"sensor"}),"）"]})]})]})]}),`
`,(0,l.jsxs)(t.p,{children:["系统将为每个支持的天气状况创建一个 ",(0,l.jsx)(t.code,{children:"sensor"})," 实体。其实体 ID 将遵循以下格式："]}),`
`,(0,l.jsx)(t.p,{children:(0,l.jsx)(t.code,{children:"sensor.<integration name>_<monitored condition>"})}),`
`,(0,l.jsx)(t.p,{children:"传感器以配置集成时所选的语言提供数据。"}),`
`,(0,l.jsx)(s.P,{type:"note",title:"Note",children:(0,l.jsx)(t.p,{children:`
天气（Weather）实体仅以英文提供数据。Home Assistant 会自动将其翻译为前端配置的语言。`})}),`
`,(0,l.jsx)(t.p,{children:"如果您想更改天气位置，需要删除并重新添加该集成。"}),`
`,(0,l.jsxs)(t.h2,{id:"支持的天气状况",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的天气状况",children:"#"}),"支持的天气状况"]}),`
`,(0,l.jsxs)(t.h3,{id:"当前天气状况",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当前天气状况",children:"#"}),"当前天气状况"]}),`









































































`,(0,l.jsxs)(t.table,{children:[(0,l.jsx)(t.thead,{children:(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"状况"}),(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,l.jsxs)(t.tbody,{children:[(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"cloud_coverage"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"云量，%。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"condition"})}),(0,l.jsxs)(t.td,{style:{textAlign:"left"},children:[(0,l.jsx)(t.a,{href:"/home-assistant/integrations/weather/index.html#condition-mapping",children:"天气状况"}),"。"]})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"dew_point"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"水滴开始凝结并可能形成露水的大气温度，ºC。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"`feels_like_temperature"}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"考虑人体对天气感知的温度，ºC。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"humidity"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"湿度，%。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"precipitation_kind"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"过去一小时的降水类型（雨、雪、雨夹雪、无）。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"pressure"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"海平面大气压，hPa。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"rain"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"降雨量，mm/h。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"snow"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"降雪量，mm/h。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"temperature"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"温度，ºC。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"uv_index"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"紫外线指数。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"visibility"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"平均能见度，m。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"weather"})}),(0,l.jsxs)(t.td,{style:{textAlign:"left"},children:[(0,l.jsx)(t.a,{href:"https://openweathermap.org/weather-conditions#Weather-Condition-Codes-2",rel:"noopener noreferrer",target:"_blank",children:"天气状况"}),"的人类可读描述。"]})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"weather_code"})}),(0,l.jsxs)(t.td,{style:{textAlign:"left"},children:[(0,l.jsx)(t.a,{href:"https://openweathermap.org/weather-conditions#Weather-Condition-Codes-2",rel:"noopener noreferrer",target:"_blank",children:"天气状况"}),"的 ID。"]})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"wind_bearing"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"风向，度（气象学）。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"wind_speed"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"风速，米/秒。"})]})]})]}),`
`,(0,l.jsxs)(t.p,{children:["有关 API 的详细信息，请参阅 ",(0,l.jsx)(t.a,{href:"https://openweathermap.org/api",rel:"noopener noreferrer",target:"_blank",children:"OpenWeatherMap 文档"}),"。"]}),`
`,(0,l.jsxs)(t.h2,{id:"动作列表",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,l.jsxs)(t.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,l.jsx)(t.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,l.jsxs)(t.h2,{id:"支持的空气质量传感器",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的空气质量传感器",children:"#"}),"支持的空气质量传感器"]}),`
`,(0,l.jsxs)(t.h3,{id:"当前空气质量传感器",children:[(0,l.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当前空气质量传感器",children:"#"}),"当前空气质量传感器"]}),`









































`,(0,l.jsxs)(t.table,{children:[(0,l.jsx)(t.thead,{children:(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"传感器"}),(0,l.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,l.jsxs)(t.tbody,{children:[(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"air_quality_index"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"空气质量指数，其中 1 = 良好，2 = 尚可，3 = 中等，4 = 较差，5 = 非常差。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"carbon_monoxide"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"CO（一氧化碳）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"nitrogen_monoxide"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"NO（一氧化氮）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"nitrogen_dioxide"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"NO2（二氧化氮）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"ozone"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"O3（臭氧）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"sulphur_dioxide"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"SO2（二氧化硫）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"pm2_5"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"PM2.5（细颗粒物）浓度，µg/m³。"})]}),(0,l.jsxs)(t.tr,{children:[(0,l.jsx)(t.td,{style:{textAlign:"left"},children:(0,l.jsx)(t.code,{children:"pm10"})}),(0,l.jsx)(t.td,{style:{textAlign:"left"},children:"PM10（粗颗粒物）浓度，µg/m³。"})]})]})]}),`
`,(0,l.jsxs)(t.p,{children:["更多详情请参阅 OpenWeatherMap ",(0,l.jsx)(t.a,{href:"https://openweathermap.org/api/air-pollution",rel:"noopener noreferrer",target:"_blank",children:"Air Pollution API 文档"}),"。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...n.R(),...e.components};return t?(0,l.jsx)(t,{...e,children:(0,l.jsx)(i,{...e})}):i(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopenweathermap.md"]={toc:[{id:"支持的模式",text:"支持的模式",depth:2},{id:"one-call-api-30",text:"One Call API 3.0",depth:3},{id:"免费",text:"免费",depth:3},{id:"️-重要弃用通知",text:"⚠️ 重要弃用通知",depth:2},{id:"one-call-api-25-弃用",text:"One Call API 2.5 弃用",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的天气状况",text:"支持的天气状况",depth:2},{id:"当前天气状况",text:"当前天气状况",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"支持的空气质量传感器",text:"支持的空气质量传感器",depth:2},{id:"当前空气质量传感器",text:"当前空气质量传感器",depth:3}],title:"OpenWeatherMap",headingTitle:"OpenWeatherMap",frontmatter:{title:"OpenWeatherMap",ha_release:.32,ha_domain:"openweathermap",related:[{docs:"/common-tasks/general/#defining-a-custom-polling-interval"},{title:"定义自定义轮询间隔"}],ha_integration_type:"service",ha_category:["Forecasts","Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@fabaff","@freekode","@nzapponi","@wittypluck"],ha_platforms:["diagnostics","sensor","weather"],description:"在 Home Assistant 中集成 OpenWeatherMap 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 OpenWeatherMap 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(t,{},{default:d})}}]);