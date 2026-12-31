"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3uk"],{hGb(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),t=s.r("A");function o(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"airnow",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airnow",children:"#"}),"AirNow"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"AirNow"})," 集成 集成使用 ",(0,i.jsx)(r.a,{href:"https://www.airnow.gov/",rel:"noopener noreferrer",target:"_blank",children:"AirNow"})," 网络服务作为您所在位置空气质量数据的来源。"]}),`
`,(0,i.jsxs)(r.h2,{id:"设置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsxs)(r.p,{children:["要生成 AirNow API 密钥，请前往 ",(0,i.jsx)(r.a,{href:"https://docs.airnowapi.org/account/request/",rel:"noopener noreferrer",target:"_blank",children:"AirNow Developer Tools"})," 页面。"]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 AirNow service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airnow",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airnow",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"AirNow"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"API key"})}),"：您的 AirNow API 密钥。要生成密钥，请前往 ",(0,i.jsx)(r.a,{href:"https://docs.airnowapi.org/account/request/",rel:"noopener noreferrer",target:"_blank",children:"AirNow Developer Tools"})," 页面。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:(0,i.jsx)(r.code,{children:"Location"})}),"：您想要获取空气质量数据的位置。在地图上选择它。默认为您 Home Assistant 的家庭位置。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"数据更新",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(r.p,{children:"该集成每 30 分钟轮询轮询一次 AirNow API。"}),`
`,(0,i.jsxs)(r.h2,{id:"故障排除",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(r.p,{children:"EPA AirNow API 经常不稳定，偶尔不会为特定位置返回任何结果。这会导致集成无法添加到 Home Assistant，但这种情况通常是暂时的，稍后会自行解决。"}),`
`,(0,i.jsx)(r.p,{children:"如果集成持续报告“未找到该位置的结果”且无法添加到 Home Assistant，请在提交错误报告之前执行以下操作："}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://docs.airnowapi.org/webservices",rel:"noopener noreferrer",target:"_blank",children:"AirNow web services"})," 页面，打开 ",(0,i.jsx)(r.strong,{children:"By Zip Code or Lat/Long"})," 当前观测工具，这是该集成所使用的服务。"]}),`
`,(0,i.jsxs)(r.li,{children:["输入相同的纬度/经度，并选择 ",(0,i.jsx)(r.code,{children:"application/json"})," 作为输出格式。"]}),`
`,(0,i.jsxs)(r.li,{children:["选择 ",(0,i.jsx)(r.strong,{children:"Build"}),"，然后选择 ",(0,i.jsx)(r.strong,{children:"Run"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["如果查询返回的结果不是 ",(0,i.jsx)(r.code,{children:"[]"}),"，请提交错误报告并附上查询结果（您可以清理数据以移除您的纬度和经度，但请不要移除任何字段）。这些信息将极大地帮助找出问题的根源。"]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsxs)(r.p,{children:[`
EPA 将于 2026 年 9 月 30 日停用较旧的 `,(0,i.jsx)(r.strong,{children:"By latitude/longitude"})," 观测和预报服务。AirNow 集成现在使用替代的 ",(0,i.jsx)(r.strong,{children:"By Zip Code or Lat/Long"})," 服务，因此在检查某个位置时请使用该工具。"]})}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
AirNow API 允许每小时 500 次数据更新，但由于观测数据每小时才更新一次，默认更新速率设置为每小时 2 次，不应触发速率限制。如果您将此 API 密钥用于其他用途，请确保总请求速率不超过每小时 500 次。`})})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(o,{...e})}):o(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairnow.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"AirNow",headingTitle:"AirNow",frontmatter:{title:"AirNow",ha_release:2021.2,ha_domain:"airnow",ha_integration_type:"service",ha_category:["Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@asymworks"],ha_platforms:["diagnostics","sensor"],description:"如何在 Home Assistant 中集成 AirNow 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 AirNow 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:a})}}]);