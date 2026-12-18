"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pwg"],{EH(e,s,r){r.N(s);var i=r.r("X1"),t=r.r("l");function n(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"trafikverket-weather-station",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trafikverket-weather-station",children:"#"}),"Trafikverket Weather Station"]}),`
`,(0,i.jsxs)(s.p,{children:["显示瑞典 ",(0,i.jsx)(s.a,{href:"https://www.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"Trafikverket"})," 气象站提供的天气信息。"]}),`
`,(0,i.jsxs)(s.h2,{id:"潜在用例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#潜在用例",children:"#"}),"潜在用例"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"获取常规天气数据。"}),`
`,(0,i.jsx)(s.li,{children:"您住在气象站附近，想了解家中的当前天气状况。"}),`
`,(0,i.jsx)(s.li,{children:"为您的汽车加热系统设置自动化。如果上班途中道路结冰，您可能希望汽车加热系统提前启动。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["请点击",(0,i.jsx)(s.a,{href:"https://data.trafikverket.se/home",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"注册以获取 API 密钥。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Trafikverket Weather Station service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_weatherstation",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_weatherstation",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Trafikverket Weather Station"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：您在 ",(0,i.jsx)(s.a,{href:"https://data.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"Trafikverket 开放数据门户"}),"上创建的 API 密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Station"})}),"：气象站的名称，与 Trafikverket 交通信息地图上显示的名称完全一致。例如，",(0,i.jsx)(s.code,{children:"Arlanda"}),"。有关如何查找，请参阅",(0,i.jsx)(s.a,{href:"#weather-stations",children:"气象站"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"如果没有气象站与您输入的名称匹配，或者有多个气象站与之匹配，表单会告知您。请在地图上核对名称后重试。"}),`
`,(0,i.jsx)(s.p,{children:"要关注多个气象站，请为每个气象站再次添加该集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"重新配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(s.p,{children:"您可以在不移除集成的情况下更改 API 密钥或切换到其他气象站。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"Trafikverket Weather Station"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["在气象站条目旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(s.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入新的 ",(0,i.jsx)(s.strong,{children:"API key"})," 或 ",(0,i.jsx)(s.strong,{children:"Station"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"Submit"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"该集成提供的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#该集成提供的实体",children:"#"}),"该集成提供的实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"气温。"}),`
`,(0,i.jsx)(s.li,{children:"路面温度。"}),`
`,(0,i.jsx)(s.li,{children:"露点"}),`
`,(0,i.jsx)(s.li,{children:"降水类型。"}),`
`,(0,i.jsx)(s.li,{children:"降水量"}),`
`,(0,i.jsx)(s.li,{children:"以度为单位的风向。"}),`
`,(0,i.jsx)(s.li,{children:"风速"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"提供但默认未启用的实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提供但默认未启用的实体",children:"#"}),"提供但默认未启用的实体"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"相对湿度"}),`
`,(0,i.jsx)(s.li,{children:"过去 30 分钟内测得的最大风速"}),`
`,(0,i.jsx)(s.li,{children:"测量时间"}),`
`,(0,i.jsx)(s.li,{children:"可视距离"}),`
`,(0,i.jsx)(s.li,{children:"路面结冰深度"}),`
`,(0,i.jsx)(s.li,{children:"路面积雪深度"}),`
`,(0,i.jsx)(s.li,{children:"路面积水深度"}),`
`,(0,i.jsx)(s.li,{children:"路面水当量深度"}),`
`,(0,i.jsx)(s.li,{children:"风测量高度"}),`
`,(0,i.jsx)(s.li,{children:"数据修改时间"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"气象站",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#气象站",children:"#"}),"气象站"]}),`
`,(0,i.jsxs)(s.p,{children:["要查看有效气象站的地图，请打开 ",(0,i.jsx)(s.a,{href:"https://www.trafikverket.se/trafikinformation/vag/?map_x=473143.67679&map_y=6622458.53332&map_z=2&map_l=100000001000000",rel:"noopener noreferrer",target:"_blank",children:"trafikverket 网站"}),"。找到气象站后，按照下图所示复制其名称，并粘贴到 ",(0,i.jsx)(s.strong,{children:"Station"})," 字段中。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/get_trafikverket_weather_station_example.png"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 10 分钟轮询一次 Trafikverket API。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果您不再将此 API 密钥用于其他用途，也可以从 ",(0,i.jsx)(s.a,{href:"https://data.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"Trafikverket 开放数据门户"}),"中将其删除。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftrafikverket_weatherstation.md"]={toc:[{id:"潜在用例",text:"潜在用例",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"该集成提供的实体",text:"该集成提供的实体",depth:2},{id:"提供但默认未启用的实体",text:"提供但默认未启用的实体",depth:3},{id:"气象站",text:"气象站",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Trafikverket Weather Station",headingTitle:"Trafikverket Weather Station",frontmatter:{title:"Trafikverket Weather Station",ha_release:.66,ha_domain:"trafikverket_weatherstation",ha_integration_type:"service",ha_category:["Weather & alerts"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@gjohansson-ST"],ha_platforms:["diagnostics","sensor"],description:"在 Home Assistant 中集成 Trafikverket WeatherStation 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成 Trafikverket WeatherStation 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);