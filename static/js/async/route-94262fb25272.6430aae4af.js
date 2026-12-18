"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yma"],{ma(e,t,s){s.N(t);var n=s.r("X1"),r=s.r("l");function i(e){let t={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(t.h1,{id:"aemet-opendata",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aemet-opendata",children:"#"}),"AEMET OpenData"]}),`
`,(0,n.jsxs)(t.p,{children:[(0,n.jsx)(t.strong,{children:"AEMET"})," 集成 使用 ",(0,n.jsx)(t.a,{href:"https://opendata.aemet.es/",rel:"noopener noreferrer",target:"_blank",children:"AEMET OpenData"})," 作为您所在位置的当前气象数据来源。AEMET 代表“Agencia Estatal de Meteorología”，即西班牙气象局。"]}),`
`,(0,n.jsx)(t.p,{children:"Home Assistant 目前支持以下实体类型："}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:"图像"}),`
`,(0,n.jsx)(t.li,{children:"传感器"}),`
`,(0,n.jsx)(t.li,{children:"天气"}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:["您需要一个 API 密钥，该密钥免费，但需要",(0,n.jsx)(t.a,{href:"https://opendata.aemet.es/centrodedescargas/altaUsuario",rel:"noopener noreferrer",target:"_blank",children:"注册"}),`。
AEMET OpenData 服务完全免费，但仅限于西班牙境内。`]}),`
`,(0,n.jsxs)(t.p,{children:["新的 AEMET API 密钥会在 3 个月后过期，而尚未设置过期日期的旧密钥正在被逐步停用。当 AEMET 拒绝您的密钥时，Home Assistant 会要求您输入新的密钥。有关步骤，请参阅",(0,n.jsx)(t.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`,(0,n.jsxs)(t.h2,{id:"配置",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsxs)(t.p,{children:["要添加 AEMET OpenData 集成，请前往 ",(0,n.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，并在列表中找到该集成。"]}),`
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:"API Key"})}),"：来自网站的 API 密钥"]}),`
`,(0,n.jsxs)(t.li,{children:[(0,n.jsx)(t.strong,{children:(0,n.jsx)(t.code,{children:"Location"})}),"：用于天气预报和传感器的纬度和经度"]}),`
`]}),`
`,(0,n.jsx)(t.p,{children:"要在集成不移除的情况下替换即将过期的 API 密钥："}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:["在 ",(0,n.jsx)(t.a,{href:"https://opendata.aemet.es/centrodedescargas/altaUsuario",rel:"noopener noreferrer",target:"_blank",children:"AEMET OpenData 注册页面"}),"申请新的 API 密钥。"]}),`
`,(0,n.jsxs)(t.li,{children:["前往 ",(0,n.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(t.strong,{children:"AEMET OpenData"}),"。"]}),`
`,(0,n.jsxs)(t.li,{children:["在该条目旁，选择三点菜单 [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(t.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsxs)(t.li,{children:["输入新的 API 密钥并选择 ",(0,n.jsx)(t.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(t.p,{children:["该集成会为每种预报模式创建一个天气实体，并为所有可用状况创建传感器。共有两种预报模式：",(0,n.jsx)(t.code,{children:"daily"})," 表示最多 6 天的每日预报，",(0,n.jsx)(t.code,{children:"hourly"})," 表示最多 3 小时的每小时预报。"]}),`
`,(0,n.jsx)(t.p,{children:"对于每种状况，会创建以下传感器："}),`





















































































`,(0,n.jsxs)(t.table,{children:[(0,n.jsx)(t.thead,{children:(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.th,{style:{textAlign:"left"},children:"状况"}),(0,n.jsx)(t.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,n.jsxs)(t.tbody,{children:[(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"condition"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"当前天气状况代码。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"humidity"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"相对湿度。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"pressure"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"海平面气压（毫巴）。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"rain"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"降雨量。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"rain_probability"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"降雨概率。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"snow"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"降雪量。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"snow_probability"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"降雪概率。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"station_id"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"最近的 AEMET 气象站 ID。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"station_name"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"最近的 AEMET 气象站名称。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"station_timestamp"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"AEMET 气象站数据的时间戳。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"storm_probability"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"风暴概率。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"temperature"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"当前温度。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"temperature_feeling"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"体感温度。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"town_id"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"最近的 AEMET 城镇 ID。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"town_name"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"最近的 AEMET 城镇名称。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"town_timestamp"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"AEMET 城镇数据的时间戳。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"wind_bearing"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"风向。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"wind_max_speed"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"最大风速。"})]}),(0,n.jsxs)(t.tr,{children:[(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"wind_speed"}),(0,n.jsx)(t.td,{style:{textAlign:"left"},children:"风速。"})]})]})]}),`
`,(0,n.jsx)(t.p,{children:"如果启用了雷达选项，该集成会为天气雷达创建一个图像实体。"}),`
`,(0,n.jsxs)(t.p,{children:["有关 API 的详细信息，请参阅 ",(0,n.jsx)(t.a,{href:"https://opendata.aemet.es/dist",rel:"noopener noreferrer",target:"_blank",children:"AEMET OpenData 文档"}),"。"]}),`
`,(0,n.jsxs)(t.h2,{id:"故障排除",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(t.details,{children:[`
`,(0,n.jsx)(t.summary,{children:"API 密钥无效或已过期"}),`
`,(0,n.jsxs)(t.h3,{id:"症状api-密钥无效或已过期",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状api-密钥无效或已过期",children:"#"}),"症状：API 密钥无效或已过期"]}),`
`,(0,n.jsxs)(t.p,{children:["在 ",(0,n.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 中，",(0,n.jsx)(t.strong,{children:"AEMET OpenData"})," 列在",(0,n.jsx)(t.strong,{children:"需要注意"}),"下，并且 AEMET 实体不可用。Home Assistant 日志显示“AEMET OpenData API 密钥无效或已过期”。"]}),`
`,(0,n.jsxs)(t.h4,{id:"描述",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(t.p,{children:"新的 AEMET API 密钥会在 3 个月后过期。AEMET 也正在逐步停用未设置过期日期的旧密钥。在它们被完全停用之前，AEMET 会越来越频繁地拒绝这些旧密钥，因此请尽快替换旧密钥。当 AEMET 拒绝该密钥时，Home Assistant 会停止更新 AEMET 数据，并要求您提供新的密钥。"}),`
`,(0,n.jsxs)(t.h4,{id:"解决方法",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:["在 ",(0,n.jsx)(t.a,{href:"https://opendata.aemet.es/centrodedescargas/altaUsuario",rel:"noopener noreferrer",target:"_blank",children:"AEMET OpenData 注册页面"}),"申请新的 API 密钥。"]}),`
`,(0,n.jsxs)(t.li,{children:["前往 ",(0,n.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(t.strong,{children:"AEMET OpenData"}),"。"]}),`
`,(0,n.jsxs)(t.li,{children:["在",(0,n.jsx)(t.strong,{children:"需要注意"}),"下，在您的 AEMET 条目旁，选择",(0,n.jsx)(t.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsxs)(t.li,{children:["输入新的 API 密钥并选择",(0,n.jsx)(t.strong,{children:"提交"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(t.h2,{id:"移除集成",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(t.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,n.jsxs)(t.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(t.ol,{children:[`
`,(0,n.jsxs)(t.li,{children:["前往 ",(0,n.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(t.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(t.strong,{children:"删除"}),`。
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsxs)(t.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.strong,{children:"设备"})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.strong,{children:"集线器"})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.strong,{children:"服务"})}),`
`,(0,n.jsx)(t.li,{children:(0,n.jsx)(t.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:["要确认，请选择",(0,n.jsx)(t.strong,{children:"删除"}),`。
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(t.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(t.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(t.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(t.strong,{children:"移除"}),"或",(0,n.jsx)(t.strong,{children:"保留"}),`。
`,(0,n.jsxs)(t.ul,{children:[`
`,(0,n.jsx)(t.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(t.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(t.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...r.R(),...e.components};return t?(0,n.jsx)(t,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faemet.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状api-密钥无效或已过期",text:"症状：API 密钥无效或已过期",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"AEMET OpenData",headingTitle:"AEMET OpenData",frontmatter:{title:"AEMET OpenData",ha_release:2021.3,ha_domain:"aemet",ha_integration_type:"service",ha_category:["Forecasts"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@Noltari"],ha_platforms:["diagnostics","image","sensor","weather"],description:"有关如何在 Home Assistant 中集成 AEMET OpenData 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 AEMET OpenData 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(t,{},{default:l})}}]);