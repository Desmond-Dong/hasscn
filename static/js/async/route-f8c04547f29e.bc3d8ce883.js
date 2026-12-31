"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zr"],{OK(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"suez-water",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#suez-water",children:"#"}),"Suez Water"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Suez Water"})," 集成 集成会从法国水务公司 ",(0,i.jsx)(s.a,{href:"https://www.toutsurmoneau.fr",rel:"noopener noreferrer",target:"_blank",children:"Tout Sur Mon Eau"})," 网站获取您的用水数据。"]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Water usage yesterday"}),"（昨日用水量）传感器在数据可用时显示昨日的用水数据。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Water price"}),"（水价）传感器以欧元每立方米（€/m3）显示当前水价。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"额外属性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#额外属性",children:"#"}),"额外属性"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Water usage yesterday"})," 传感器的额外属性："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"当前月份的每日用水量"}),`
`,(0,i.jsx)(s.li,{children:"上个月的每日用水量"}),`
`,(0,i.jsx)(s.li,{children:"最近 26 个月的每月用水量"}),`
`,(0,i.jsx)(s.li,{children:"最高月用水量"}),`
`,(0,i.jsx)(s.li,{children:"去年总用水量"}),`
`,(0,i.jsx)(s.li,{children:"今年总用水量"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"能源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源",children:"#"}),"能源"]}),`
`,(0,i.jsx)(s.p,{children:`该集成提供包含 Suez 所有可用数据的统计信息。
数据每 12 小时获取一次，并由 Suez 每天更新一次。`}),`
`,(0,i.jsxs)(s.p,{children:["您可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),` 中找到这些统计信息，并搜索 "suez_water"。
`,(0,i.jsx)(s.strong,{children:"注意：由于 Suez 的每日更新计划，当天的数据将不可用，昨天的数据可能会根据您查看的时间而延迟"})]}),`
`,(0,i.jsx)(s.p,{children:"在初始设置时，该集成会拉取自水表安装以来的历史每日用水数据。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"前提条件"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["必须在您的 Home Assistant 实例中启用能源（Energy）仪表盘。如果您尚未设置，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘文档"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在能源仪表盘的配置中（",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"）："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["为 ",(0,i.jsx)(s.strong,{children:"Water source"}),"（水源）选择 ",(0,i.jsx)(s.strong,{children:"Add consumption"}),"（添加消耗）。"]}),`
`,(0,i.jsxs)(s.li,{children:["为 ",(0,i.jsx)(s.strong,{children:"consumed water"}),"（已消耗水）选择 ",(0,i.jsx)(s.strong,{children:"Suez water Consumption"}),"，后跟您的水表 ID（例如，",(0,i.jsx)(s.code,{children:"Suez water Consumption 1234567890"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["为 ",(0,i.jsx)(s.strong,{children:"total price"}),"（总价）选择 ",(0,i.jsx)(s.strong,{children:"Suez water Cost"}),"，后跟您的水表 ID。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"统计详情",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#统计详情",children:"#"}),"统计详情"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Suez water consumption"}),"（",(0,i.jsx)(s.code,{children:"suez_water_water_consumption_statistics_{counter_id}"}),"）："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"包含以升为单位的每日用水量"}),`
`,(0,i.jsx)(s.li,{children:"为每一天提供状态（state）和总和（sum）统计"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Suez water cost"}),"（",(0,i.jsx)(s.code,{children:"suez_water_water_cost_statistics_{counter_id}"}),"）："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"包含以欧元为单位的每日费用计算"}),`
`,(0,i.jsx)(s.li,{children:"为每一天提供状态（state）和总和（sum）统计"}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"重要"}),"：由于无法获取历史价格信息，历史费用是使用当前水价计算的。如果水价随时间发生了变化，计算出的历史费用可能与您的实际账单不符。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Suez Water service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=suez_water",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=suez_water",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Suez Water"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Counter ID"})}),"：水表 ID。它应该在设置过程中自动找到。如果未找到，请按照以下步骤查找您的水表 ID："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往您的 ",(0,i.jsx)(s.em,{children:"Tout Sur Mon Eau"})," ",(0,i.jsx)(s.a,{href:"https://www.toutsurmoneau.fr/mon-compte-en-ligne/historique-de-consommation-tr",rel:"noopener noreferrer",target:"_blank",children:"用户账户页面"}),"。您必须经过身份验证才能访问此页面。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开浏览器的开发者工具（按 ",(0,i.jsx)(s.kbd,{children:"F12"})," 或右键点击 > ",(0,i.jsx)(s.strong,{children:"Inspect"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:["在开发者工具中，转到 ",(0,i.jsx)(s.strong,{children:"Network"}),"（网络）标签页。"]}),`
`,(0,i.jsx)(s.li,{children:"重新加载页面。"}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Network"})," 标签页中，搜索 ",(0,i.jsx)(s.code,{children:"id_PDS="}),"。其后的 10 位数字就是您的水表 ID。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 12 小时轮询一次您的 Suez 账户。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成可以按照以下步骤移除："}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsuez_water.md"]={toc:[{id:"传感器",text:"传感器",depth:2},{id:"额外属性",text:"额外属性",depth:3},{id:"能源",text:"能源",depth:2},{id:"统计详情",text:"统计详情",depth:3},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Suez Water",headingTitle:"Suez Water",frontmatter:{title:"Suez Water",ha_release:.97,ha_domain:"suez_water",ha_integration_type:"service",ha_category:["Meters & leak detection"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@ooii","@jb101010-2"],ha_platforms:["sensor"],description:"在 Home Assistant 中集成 Suez Water 每日数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Suez Water 每日数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);