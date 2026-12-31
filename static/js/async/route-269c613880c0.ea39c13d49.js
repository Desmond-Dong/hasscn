"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[893],{rN(e,r,s){s.N(r);var i=s.r("X1"),o=s.r("l"),t=s.r("A");function n(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...o.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"tomorrowio",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tomorrowio",children:"#"}),"Tomorrow.io"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"Tomorrow.io"})," 集成 允许您从 ",(0,i.jsx)(r.a,{href:"https://www.tomorrow.io/weather-api/",rel:"noopener noreferrer",target:"_blank",children:"Tomorrow.io API"})," 获取天气、空气质量、花粉和火灾信息。"]}),`
`,(0,i.jsxs)(r.h2,{id:"获取-api-密钥",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-api-密钥",children:"#"}),"获取 API 密钥"]}),`
`,(0,i.jsxs)(r.p,{children:["您可以通过注册 ",(0,i.jsx)(r.a,{href:"https://www.tomorrow.io/weather-api/",rel:"noopener noreferrer",target:"_blank",children:"Tomorrow.io"})," 获取免费的 API 密钥。该集成假定您的 API 密钥关联的是免费的 Tomorrow.io 账户。免费账户包含有限数量的每日 API 请求，且包含的每日 API 请求数量因账户而异。请登录 Tomorrow.io 查看您的账户包含的每日 API 请求数量。"]}),`
`,(0,i.jsx)(r.p,{children:"刷新间隔默认设置为与每日 100 次 API 请求限制的账户兼容的时间段，该集成应使用大约 90% 的可用每日请求。"}),`
`,(0,i.jsxs)(r.p,{children:["使用免费账户时，Tomorrow.io 提供的信息仅限于 ",(0,i.jsx)(r.a,{href:"https://docs.tomorrow.io/reference/data-layers-core",rel:"noopener noreferrer",target:"_blank",children:"Core 层"}),"。它不包含空气质量层或其他层。检索这些层需要付费的 Tomorrow.io 账户。"]}),`
`,(0,i.jsxs)(r.h2,{id:"预报",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预报",children:"#"}),"预报"]}),`
`,(0,i.jsx)(r.p,{children:"每个位置都有一个天气 实体，提供以下预报："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"每日"}),"：未来 14 天，来自类型为 ",(0,i.jsx)(r.code,{children:"daily"})," 的 ",(0,i.jsx)(r.a,{href:"/home-assistant/actions/weather.get_forecasts/index.html",children:(0,i.jsx)(r.code,{children:"weather.get_forecasts"})})," 动作。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"每小时"}),"：未来 24 小时，来自类型为 ",(0,i.jsx)(r.code,{children:"hourly"})," 的 ",(0,i.jsx)(r.a,{href:"/home-assistant/actions/weather.get_forecasts/index.html",children:(0,i.jsx)(r.code,{children:"weather.get_forecasts"})})," 动作。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"临近预报（Nowcast）"}),"：最多 30 个间隔，每个间隔为 1 到 60 分钟（取决于位置的设置），来自 ",(0,i.jsx)(r.a,{href:"/home-assistant/actions/tomorrowio.get_minute_forecast/index.html",children:(0,i.jsx)(r.code,{children:"tomorrowio.get_minute_forecast"})})," 动作。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"在 Home Assistant 2023.9 之前设置的位置还可以拥有单独的每小时和临近预报天气实体。它们提供与主实体相同的预报。"}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Tomorrow.io service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tomorrowio",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tomorrowio",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Tomorrow.io"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"API key"})}),"：您的 Tomorrow.io API 密钥。"]}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"该集成为每个 API 密钥创建一个条目。您想要获取天气和空气质量数据的地点将作为位置添加到该条目中。"}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
如果您在此版本之前设置了 Tomorrow.io，您现有的条目将自动迁移：共享同一 API 密钥的位置会被归入一个条目，其实体、设备和历史记录都会保留。`})}),`
`,(0,i.jsxs)(r.h2,{id:"添加位置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加位置",children:"#"}),"添加位置"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(r.strong,{children:"Tomorrow.io"})," 集成。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"添加位置"}),"。"]}),`
`,(0,i.jsx)(r.li,{children:"输入名称并在地图上选择位置。"}),`
`,(0,i.jsxs)(r.li,{children:["可选择调整 ",(0,i.jsx)(r.strong,{children:"NowCast 预报间隔分钟数"}),"（1、5、15、30 或 60），它设置 ",(0,i.jsx)(r.a,{href:"/home-assistant/actions/tomorrowio.get_minute_forecast/index.html",children:(0,i.jsx)(r.code,{children:"tomorrowio.get_minute_forecast"})})," 动作返回的预报的间隔长度。"]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"更改位置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改位置",children:"#"}),"更改位置"]}),`
`,(0,i.jsxs)(r.p,{children:["要更改位置的名称、坐标或 NowCast 时间步长，请选择位置旁边的三点菜单，然后选择 ",(0,i.jsx)(r.strong,{children:"重新配置位置"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"动作列表",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(r.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"数据更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(r.p,{children:"一个 API 密钥的所有位置会在一个周期内一起 轮询。轮询间隔根据您账户的每日请求限制和已配置位置的数量计算，使使用量保持在可用每日请求的大约 90%。"}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"weather.get_forecasts"})," 和 ",(0,i.jsx)(r.code,{children:"tomorrowio.get_minute_forecast"})," 动作返回最新更新的数据，不会使用任何 API 请求。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...o.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftomorrowio.md"]={toc:[{id:"获取-api-密钥",text:"获取 API 密钥",depth:2},{id:"预报",text:"预报",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加位置",text:"添加位置",depth:2},{id:"更改位置",text:"更改位置",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2}],title:"Tomorrow.io",headingTitle:"Tomorrow.io",frontmatter:{title:"Tomorrow.io",ha_release:2022.4,ha_domain:"tomorrowio",ha_integration_type:"service",ha_category:["Forecasts","Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@raman325","@lymanepp"],ha_platforms:["diagnostics","sensor","weather"],description:"将 Tomorrow.io 天气和空气质量 API 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Tomorrow.io 天气和空气质量 API 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:a})}}]);