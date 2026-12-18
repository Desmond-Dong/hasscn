"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["afy"],{TC(e,r,s){s.N(r);var t=s.r("X1"),n=s.r("l");function a(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(r.h1,{id:"national-weather-service-nws",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#national-weather-service-nws",children:"#"}),"National Weather Service (NWS)"]}),`
`,(0,t.jsxs)(r.p,{children:[(0,t.jsx)(r.strong,{children:"NWS"})," 集成 使用 ",(0,t.jsx)(r.a,{href:"https://www.weather.gov",rel:"noopener noreferrer",target:"_blank",children:"National Weather Service"})," Web API 作为您所在位置气象数据的来源。"]}),`
`,(0,t.jsxs)(r.h2,{id:"配置",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(r.p,{children:"要将 National Weather Service (NWS) service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(r.p,{children:(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nws",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(r.details,{children:[`
`,(0,t.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(r.ul,{children:[`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["转到 ",(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:[`在右下角，选择
`,(0,t.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nws",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsxs)(r.p,{children:["搜索 ",(0,t.jsx)(r.strong,{children:"National Weather Service (NWS)"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(r.li,{children:[`
`,(0,t.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(r.p,{children:["根据 ",(0,t.jsx)(r.a,{href:"https://www.weather.gov/documentation/services-web-api/",rel:"noopener noreferrer",target:"_blank",children:"API 文档"}),"，API 密钥需要一个字符串，并且建议在字符串中包含一个电子邮件地址。"]}),`
`,(0,t.jsxs)(r.p,{children:["提供 METAR 站点代码是可选的，如果不提供，将选择距离经纬度最近的站点。如果未提供站点，附近站点的列表将以 ",(0,t.jsx)(r.code,{children:"DEBUG"})," 级别打印到日志中。站点也可以在 ",(0,t.jsx)(r.a,{href:"https://www.cnrfc.noaa.gov/metar.php",rel:"noopener noreferrer",target:"_blank",children:"NOAA 网站"}),"上查找。只有三个字符的代码，例如 ",(0,t.jsx)(r.code,{children:"ADW"}),"，应加上字母 K 前缀，即 ",(0,t.jsx)(r.code,{children:"KADW"}),"。"]}),`
`,(0,t.jsxs)(r.p,{children:["配置中的每个条目都会创建一个天气实体。每小时和白天/夜间预报通过 ",(0,t.jsxs)(r.a,{href:"/home-assistant/integrations/weather.html#action-weatherget_forecasts",children:[(0,t.jsx)(r.code,{children:"weather.get_forecasts"})," 动作"]}),"提供。每个预报所提供的时间是该预报的开始时间。配置后还会创建传感器作为已禁用的实体，用户可以启用它们。"]}),`
`,(0,t.jsxs)(r.h2,{id:"动作列表",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,t.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,t.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,t.jsxs)(r.h2,{id:"详情",children:[(0,t.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#详情",children:"#"}),"详情"]}),`
`,(0,t.jsxs)(r.p,{children:["有关 API 的详细信息，请参阅 ",(0,t.jsx)(r.a,{href:"https://www.weather.gov/documentation/services-web-api",rel:"noopener noreferrer",target:"_blank",children:"NWS API 文档"}),"。数据检索使用了 ",(0,t.jsx)(r.a,{href:"https://github.com/MatthewFlamm/pynws",rel:"noopener noreferrer",target:"_blank",children:"pynws"})," 库。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,t.jsx)(r,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnws.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"详情",text:"详情",depth:2}],title:"National Weather Service (NWS)",headingTitle:"National Weather Service (NWS)",frontmatter:{title:"National Weather Service (NWS)",ha_release:.99,ha_domain:"nws",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@MatthewFlamm","@kamiyo"],ha_platforms:["diagnostics","sensor","weather"],description:"在 Home Assistant 中集成 National Weather Service 数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 National Weather Service 数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:i})}}]);