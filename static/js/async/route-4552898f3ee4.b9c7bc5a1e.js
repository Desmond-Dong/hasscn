"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["hgj"],{uIX(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"uhoo",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#uhoo",children:"#"}),"uHoo"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"uHoo"})," 集成 可让你将 ",(0,i.jsx)(s.a,{href:"https://getuhoo.com",rel:"noopener noreferrer",target:"_blank",children:"uHoo"})," 设备集成到 Home Assistant 中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"关于-uhoo",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-uhoo",children:"#"}),"关于 uHoo"]}),`
`,(0,i.jsx)(s.p,{children:"uHoo 提供先进的实时室内空气质量监测，帮助你了解、管理和改善家中的空气。通过测量 9 项关键环境因素，uHoo 提供准确且有科学依据的洞察，支持更健康的生活方式和更智能的家居自动化。"}),`
`,(0,i.jsx)(s.p,{children:"uHoo 的独特之处在于其一系列专有的健康与安全指数，它们超越了原始数据，直观展示你的环境如何影响你的健康，帮助你在问题出现之前就采取行动。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"病毒指数"}),`
`,(0,i.jsx)(s.li,{children:"霉菌指数"}),`
`,(0,i.jsx)(s.li,{children:"流感指数"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"将 uHoo 与 Home Assistant 连接可以解锁更多可能：创建基于空气质量的自动化例程、接收即时提醒、追踪长期趋势，并维持一个更安全、更节能的家居环境。"}),`
`,(0,i.jsx)(s.p,{children:"有了 uHoo，你可以自信地对室内空气做出更好的决策，每天保持最佳状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://getuhoo.com/home/smart-air-monitor",rel:"noopener noreferrer",target:"_blank",children:"uHoo Smart Air Monitor"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"https://getuhoo.com/home/caeli",rel:"noopener noreferrer",target:"_blank",children:"uHoo Caeli Air Monitor"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["从 ",(0,i.jsx)(s.a,{href:"https://apps.apple.com/app/id1084953997",rel:"noopener noreferrer",target:"_blank",children:"App Store"})," 或 ",(0,i.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.uhooair",rel:"noopener noreferrer",target:"_blank",children:"Google Play"})," 下载 ",(0,i.jsx)(s.strong,{children:"uHoo"})," 应用。"]}),`
`,(0,i.jsx)(s.li,{children:"注册一个 uHoo 账户。"}),`
`,(0,i.jsx)(s.li,{children:"在你的账户中注册至少一台设备。"}),`
`,(0,i.jsx)(s.li,{children:"将你的账户升级为 uHoo Premium。"}),`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://premium.getuhoo.com/",rel:"noopener noreferrer",target:"_blank",children:"uHoo 网页仪表盘"}),"，点击左下角的 ",(0,i.jsx)(s.strong,{children:"Account"}),"（账户）图标。"]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:"API Key"})," 部分，输入你的账户密码以创建 API 密钥。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 uHoo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=uhoo",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=uhoo",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"uHoo"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"温度"}),`
`,(0,i.jsx)(s.li,{children:"相对湿度"}),`
`,(0,i.jsx)(s.li,{children:"PM2.5（细颗粒物）"}),`
`,(0,i.jsx)(s.li,{children:"总挥发性有机化合物（TVOC）"}),`
`,(0,i.jsx)(s.li,{children:"二氧化碳（CO2）"}),`
`,(0,i.jsx)(s.li,{children:"一氧化碳（CO）"}),`
`,(0,i.jsx)(s.li,{children:"气压"}),`
`,(0,i.jsx)(s.li,{children:"臭氧"}),`
`,(0,i.jsx)(s.li,{children:"二氧化氮（NO2）"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"指数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#指数",children:"#"}),"指数"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"病毒指数"}),`
`,(0,i.jsx)(s.li,{children:"霉菌指数"}),`
`,(0,i.jsx)(s.li,{children:"流感指数"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"数据频率",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据频率",children:"#"}),"数据频率"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"此集成每 5 分钟轮询一次设备数据。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"我无法登录-uhoo-premium-网页仪表盘",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我无法登录-uhoo-premium-网页仪表盘",children:"#"}),"我无法登录 uHoo Premium 网页仪表盘"]}),`
`,(0,i.jsxs)(s.p,{children:["登录你的 uHoo 应用并确认你的账户已升级为 uHoo Premium，或联系 ",(0,i.jsx)(s.a,{href:"mailto:support@getuhoo.com",children:"support@getuhoo.com"})," 获取进一步帮助。"]}),`
`,(0,i.jsxs)(s.h3,{id:"我看不到我的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我看不到我的设备",children:"#"}),"我看不到我的设备"]}),`
`,(0,i.jsx)(s.p,{children:"请确保你的设备在 uHoo 应用中可见，并且你在网页仪表盘中创建 API 密钥时使用的是同一个账户。"}),`
`,(0,i.jsxs)(s.h3,{id:"我看不到我的数据",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我看不到我的数据",children:"#"}),"我看不到我的数据"]}),`
`,(0,i.jsx)(s.p,{children:"请检查你的 API 密钥，确保它是最新的。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。出于安全考虑，建议你在移除后更新你的 API 密钥。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fuhoo.md"]={toc:[{id:"关于-uhoo",text:"关于 uHoo",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"指数",text:"指数",depth:3},{id:"数据频率",text:"数据频率",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"我无法登录-uhoo-premium-网页仪表盘",text:"我无法登录 uHoo Premium 网页仪表盘",depth:3},{id:"我看不到我的设备",text:"我看不到我的设备",depth:3},{id:"我看不到我的数据",text:"我看不到我的数据",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"uHoo",headingTitle:"uHoo",frontmatter:{title:"uHoo",ha_release:2026.2,ha_domain:"uhoo",ha_integration_type:"hub",ha_category:["Air quality"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@getuhoo","@joshsmonta"],ha_platforms:["sensor"],description:"将 uHoo 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 uHoo 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);