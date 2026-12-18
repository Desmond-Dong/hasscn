"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[97],{kO(e,s,r){r.N(s);var t=r.r("X1"),n=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"sensorpush-cloud",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sensorpush-cloud",children:"#"}),"SensorPush Cloud"]}),`
`,(0,t.jsxs)(s.p,{children:["将 ",(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/",rel:"noopener noreferrer",target:"_blank",children:"SensorPush Cloud"})," 设备集成到 Home Assistant。"]}),`
`,(0,t.jsxs)(s.h2,{id:"先决条件",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,t.jsxs)(s.p,{children:["使用 Cloud API 需要 ",(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/products/p/g1-gateway",rel:"noopener noreferrer",target:"_blank",children:"G1 WiFi Gateway"}),"。要激活 API 访问权限，请登录 ",(0,t.jsx)(s.a,{href:"https://dashboard.sensorpush.com/",rel:"noopener noreferrer",target:"_blank",children:"Gateway Cloud Dashboard"})," 并同意服务条款。"]}),`
`,(0,t.jsx)(s.p,{children:"在您使用 iOS 或 Android 上的 SensorPush 应用激活设备之前，传感器实体（温度、湿度、气压）将无法在 Home Assistant 中使用。"}),`
`,(0,t.jsxs)(s.h2,{id:"支持的设备",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/products/p/ht1",rel:"noopener noreferrer",target:"_blank",children:"HT1 Temperature and Humidity Smart Sensor"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/products/p/ht-w",rel:"noopener noreferrer",target:"_blank",children:"HT.w Water-Resistant Temperature / Humidity Smart Sensor"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/products/p/htp-xw",rel:"noopener noreferrer",target:"_blank",children:"HTP.xw Extreme Accuracy Water-Resistant Temperature / Humidity / Barometric Pressure Smart Sensor"})}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 SensorPush Cloud hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sensorpush_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"SensorPush Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Email"})}),"：您用于登录 Gateway Cloud Dashboard 的电子邮件地址。"]}),`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.strong,{children:(0,t.jsx)(s.code,{children:"Password"})}),"：您用于登录 Gateway Cloud Dashboard 的密码。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"传感器",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsxs)(s.p,{children:["对于每个设备，将创建以下",(0,t.jsx)(s.em,{children:"传感器"}),"："]}),`









































`,(0,t.jsxs)(s.table,{children:[(0,t.jsx)(s.thead,{children:(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"传感器"}),(0,t.jsx)(s.th,{style:{textAlign:"left"},children:"描述"})]})}),(0,t.jsxs)(s.tbody,{children:[(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"altitude"})}),(0,t.jsxs)(s.td,{style:{textAlign:"left"},children:["测量海拔。(",(0,t.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),")"]})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"atmospheric_pressure"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量气压。（默认禁用）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"battery_voltage"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量电池电压。（默认禁用）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"dewpoint"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量露点。（默认禁用）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"humidity"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量相对湿度。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"signal_strength"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量蓝牙信号强度。（默认禁用）"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"temperature"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量温度。"})]}),(0,t.jsxs)(s.tr,{children:[(0,t.jsx)(s.td,{style:{textAlign:"left"},children:(0,t.jsx)(s.code,{children:"vapor_pressure"})}),(0,t.jsx)(s.td,{style:{textAlign:"left"},children:"测量蒸气压亏缺。（默认禁用）"})]})]})]}),`
`,(0,t.jsxs)(s.h2,{id:"数据更新",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,t.jsxs)(s.p,{children:["该集成每 60 秒轮询一次 SensorPush 云。 ",(0,t.jsx)(s.a,{href:"https://www.sensorpush.com/gateway-cloud-api",rel:"noopener noreferrer",target:"_blank",children:"SensorPush Gateway Cloud API"})," 允许每分钟最多请求一次。如果您自定义轮询，请使用至少 60 秒的间隔。"]}),`
`,(0,t.jsxs)(s.h2,{id:"已知限制",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[(0,t.jsx)(s.code,{children:"atmospheric_pressure"})," 在 HT1 和 HT.w 系列设备上不可用。"]}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"移除集成",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,t.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,t.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,t.jsxs)(s.ol,{children:[`
`,(0,t.jsxs)(s.li,{children:["前往 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,t.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,t.jsx)(s.strong,{children:"删除"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"设备"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"集线器"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"服务"})}),`
`,(0,t.jsx)(s.li,{children:(0,t.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:["要确认，请选择",(0,t.jsx)(s.strong,{children:"删除"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,t.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,t.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,t.jsx)(s.strong,{children:"移除"}),"或",(0,t.jsx)(s.strong,{children:"保留"}),`。
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,t.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,t.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsensorpush_cloud.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SensorPush Cloud",headingTitle:"SensorPush Cloud",frontmatter:{title:"SensorPush Cloud",ha_release:2025.3,ha_domain:"sensorpush_cloud",ha_integration_type:"hub",ha_category:["Temperature & humidity"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@sstallion"],ha_platforms:["sensor"],description:"如何将 SensorPush Cloud 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 SensorPush Cloud 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);