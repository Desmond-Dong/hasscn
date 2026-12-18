"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["js"],{f2(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function l(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"airvisual-cloud",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airvisual-cloud",children:"#"}),"AirVisual Cloud"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"AirVisual Cloud"})," 集成会查询 ",(0,i.jsx)(r.a,{href:"https://www.iqair.com",rel:"noopener noreferrer",target:"_blank",children:"AirVisual"})," 云端 API 以获取空气质量数据。数据可以通过经纬度或城市/州/国家来收集。"]}),`
`,(0,i.jsxs)(r.h2,{id:"使用-airvisual-cloud-api",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-airvisual-cloud-api",children:"#"}),"使用 AirVisual Cloud API"]}),`
`,(0,i.jsxs)(r.p,{children:["AirVisual API 密钥可以在",(0,i.jsx)(r.a,{href:"https://dashboard.iqair.com/personal/api-keys",rel:"noopener noreferrer",target:"_blank",children:"这里"}),'获取。请注意，该平台是使用"Community"（社区）套餐设计的；"Startup"（初创）和"Enterprise"（企业）套餐的密钥应该仍可正常使用，但实际结果可能有所不同（或完全无法使用）。']}),`
`,(0,i.jsx)(r.p,{children:"Community API 密钥有效期为 12 个月，之后将会过期。届时您必须返回 AirVisual 网站，删除旧密钥，按照相同步骤创建新密钥，并使用新密钥更新您的配置。"}),`
`,(0,i.jsxs)(r.p,{children:[`:::note
"Community" API 密钥每月限制 10,000 次调用。为了支持将同一个 API 密钥用于多个地理位置，`,(0,i.jsx)(r.code,{children:"airvisual"}),' 集成会自动"重新调整"API 调用之间的时间间隔，以避免超出调用限制。']}),`
`,(0,i.jsx)(r.p,{children:"例如："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"一个集成实例：每 5 分钟调用一次 API"}),`
`,(0,i.jsx)(r.li,{children:"两个集成实例：每 10 分钟调用一次 API"}),`
`,(0,i.jsx)(r.li,{children:`以此类推。
:::`}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 AirVisual Cloud service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airvisual",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airvisual",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"AirVisual Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"确定城市州国家",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#确定城市州国家",children:"#"}),"确定城市/州/国家"]}),`
`,(0,i.jsxs)(r.p,{children:["除了使用经纬度之外，AirVisual 集成还可以配置为使用城市/州/国家组合。要轻松确定特定位置的正确值，请使用 ",(0,i.jsx)(r.a,{href:"https://www.iqair.com/world-air-quality",rel:"noopener noreferrer",target:"_blank",children:"AirVisual 地区目录"}),"。当您浏览到想要查询的特定城市后，记下面包屑导航标题，其格式为 ",(0,i.jsx)(r.code,{children:"country > state/region > city"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["例如，巴西圣保罗（Sao Paulo, Brazil）显示的面包屑标题为 ",(0,i.jsx)(r.code,{children:"Brazil > Sao Paulo > Sao Paulo"}),"。因此，在 UI 中应使用的值为："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:["城市：",(0,i.jsx)(r.code,{children:"Sao Paulo"})]}),`
`,(0,i.jsxs)(r.li,{children:["州：",(0,i.jsx)(r.code,{children:"Sao Paulo"})]}),`
`,(0,i.jsxs)(r.li,{children:["国家：",(0,i.jsx)(r.code,{children:"Brazil"})]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器类型",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器类型",children:"#"}),"传感器类型"]}),`
`,(0,i.jsx)(r.p,{children:"配置完成后，该平台将为每种空气质量标准创建三个传感器："}),`
`,(0,i.jsxs)(r.h3,{id:"空气质量指数",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气质量指数",children:"#"}),"空气质量指数"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述："}),' 该传感器显示数值形式的空气质量指数（AQI），这是衡量空气整体"健康"状况的指标。']}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器名称示例："})," ",(0,i.jsx)(r.code,{children:"sensor.chinese_air_quality_index"})]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器值示例："})," ",(0,i.jsx)(r.code,{children:"32"})]}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"说明："})}),`
`]}),`








































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"AQI"}),(0,i.jsx)(r.th,{style:{textAlign:"center"},children:"状态"}),(0,i.jsx)(r.th,{children:"描述"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"0 - 50"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"优（Good）"})}),(0,i.jsx)(r.td,{children:"空气质量被认为令人满意，空气污染带来的风险很小或没有风险"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"51 - 100"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"良（Moderate）"})}),(0,i.jsx)(r.td,{children:"空气质量可以接受；但对于某些污染物，对空气污染异常敏感的极少数人可能存在中等程度的健康隐患"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"101 - 150"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"对敏感人群不健康（Unhealthy for Sensitive Groups）"})}),(0,i.jsx)(r.td,{children:"敏感人群的成员可能出现健康影响。一般公众不太可能受到影响"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"151 - 200"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"不健康（Unhealthy）"})}),(0,i.jsx)(r.td,{children:"所有人都可能开始出现健康影响；敏感人群的成员可能出现更严重的健康影响"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"201 - 300"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"非常不健康（Very unhealthy）"})}),(0,i.jsx)(r.td,{children:"紧急状况的健康警告。全体人群都更有可能受到影响"})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"301+"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:(0,i.jsx)(r.strong,{children:"危险（Hazardous）"})}),(0,i.jsx)(r.td,{children:"健康警报：所有人都可能出现更严重的健康影响"})]})]})]}),`
`,(0,i.jsxs)(r.h3,{id:"空气污染等级",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空气污染等级",children:"#"}),"空气污染等级"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述："})," 该传感器显示当前 AQI 对应的 ",(0,i.jsx)(r.code,{children:"状态"}),"（来自上表）。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器名称示例："})," ",(0,i.jsx)(r.code,{children:"sensor.us_air_pollution_level"})]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器值示例："})," ",(0,i.jsx)(r.code,{children:"Moderate"})]}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"主要污染物",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主要污染物",children:"#"}),"主要污染物"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"描述："})," 该传感器显示当前数值最高的污染物。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器名称示例："})," ",(0,i.jsx)(r.code,{children:"sensor.us_main_pollutant"})]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.strong,{children:"传感器值示例："})," ",(0,i.jsx)(r.code,{children:"PM2.5"})]}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"说明："})}),`
`]}),`



































`,(0,i.jsxs)(r.table,{children:[(0,i.jsx)(r.thead,{children:(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.th,{children:"污染物"}),(0,i.jsx)(r.th,{style:{textAlign:"center"},children:"符号"}),(0,i.jsx)(r.th,{children:"更多信息"})]})}),(0,i.jsxs)(r.tbody,{children:[(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"颗粒物（<= 2.5 μm）"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:"PM2.5"}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://www.epa.gov/pm-pollution",rel:"noopener noreferrer",target:"_blank",children:"EPA：颗粒物（PM）污染"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"颗粒物（<= 10 μm）"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:"PM10"}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://www.epa.gov/pm-pollution",rel:"noopener noreferrer",target:"_blank",children:"EPA：颗粒物（PM）污染"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"臭氧"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:"O"}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://www.epa.gov/ozone-pollution",rel:"noopener noreferrer",target:"_blank",children:"EPA：臭氧污染"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"二氧化硫"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:"SO2"}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://www.epa.gov/so2-pollution",rel:"noopener noreferrer",target:"_blank",children:"EPA：二氧化硫（SO2）污染"})})]}),(0,i.jsxs)(r.tr,{children:[(0,i.jsx)(r.td,{children:"一氧化碳"}),(0,i.jsx)(r.td,{style:{textAlign:"center"},children:"CO"}),(0,i.jsx)(r.td,{children:(0,i.jsx)(r.a,{href:"https://www.epa.gov/co-pollution",rel:"noopener noreferrer",target:"_blank",children:"EPA：室外空气中的一氧化碳（CO）污染"})})]})]})]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairvisual.md"]={toc:[{id:"使用-airvisual-cloud-api",text:"使用 AirVisual Cloud API",depth:2},{id:"配置",text:"配置",depth:2},{id:"确定城市州国家",text:"确定城市/州/国家",depth:2},{id:"传感器类型",text:"传感器类型",depth:2},{id:"空气质量指数",text:"空气质量指数",depth:3},{id:"空气污染等级",text:"空气污染等级",depth:3},{id:"主要污染物",text:"主要污染物",depth:3}],title:"AirVisual Cloud",headingTitle:"AirVisual Cloud",frontmatter:{title:"AirVisual Cloud",ha_release:.53,ha_domain:"airvisual",ha_integration_type:"service",ha_category:["Air quality & pollen"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中使用 AirVisual 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中使用 AirVisual 数据的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:t})}}]);