"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8p"],{bZ(e,t,s){s.N(t);var a=s.r("X1"),n=s.r("l");function i(e){let t={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(t.h1,{id:"iotawatt",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#iotawatt",children:"#"}),"IoTaWatt"]}),`
`,(0,a.jsxs)(t.p,{children:["用于 ",(0,a.jsx)(t.a,{href:"https://www.iotawatt.com/",rel:"noopener noreferrer",target:"_blank",children:"IoTaWatt"})," 开放式 WiFi 电力监测仪的集成。它将从电流互感器钳（输入 CT）以及在 IoTaWatt 上定义的任何输出中收集数据，并在 Home Assistant 中将它们创建为传感器。"]}),`
`,(0,a.jsxs)(t.h2,{id:"配置",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,a.jsx)(t.p,{children:"要将 IoTaWatt device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,a.jsx)(t.p,{children:(0,a.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iotawatt",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,a.jsxs)(t.details,{children:[`
`,(0,a.jsx)(t.summary,{children:"手动配置步骤"}),`
`,(0,a.jsx)(t.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,a.jsxs)(t.ul,{children:[`
`,(0,a.jsxs)(t.li,{children:[`
`,(0,a.jsx)(t.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,a.jsxs)(t.li,{children:[`
`,(0,a.jsxs)(t.p,{children:["转到 ",(0,a.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(t.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,a.jsxs)(t.li,{children:[`
`,(0,a.jsxs)(t.p,{children:[`在右下角，选择
`,(0,a.jsx)(t.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=iotawatt",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(t.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,a.jsxs)(t.li,{children:[`
`,(0,a.jsxs)(t.p,{children:["搜索 ",(0,a.jsx)(t.strong,{children:"IoTaWatt"})," 并选择它。"]}),`
`]}),`
`,(0,a.jsxs)(t.li,{children:[`
`,(0,a.jsx)(t.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(t.h2,{id:"能源管理与传感器可用性",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源管理与传感器可用性",children:"#"}),"能源管理与传感器可用性"]}),`
`,(0,a.jsx)(t.p,{children:"你可以直接在 Home Assistant 能源仪表盘中使用这些能源传感器。"}),`
`,(0,a.jsxs)(t.p,{children:["IoTaWatt 的",(0,a.jsx)(t.strong,{children:"输入"}),"可作为传感器使用，并显示在 Home Assistant 的 IoTaWatt 设备页面上。"]}),`
`,(0,a.jsxs)(t.p,{children:["你在 IoTaWatt 设备中创建的任何",(0,a.jsx)(t.strong,{children:"输出"}),"也可作为传感器用于能源仪表盘和模板。但是，由于 Home Assistant 关于唯一命名的策略，它们不会列在 IoTaWatt 设备页面上。当你配置能源仪表盘或创建模板或辅助元素时，开始输入已定义的 IoTaWatt 输出的名称，Home Assistant 会建议补全传感器名称。"]}),`
`,(0,a.jsxs)(t.h2,{id:"能源生产系统",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源生产系统",children:"#"}),"能源生产系统"]}),`
`,(0,a.jsx)(t.p,{children:"如果你有太阳能电池板等能源生产系统，请按照以下说明操作："}),`
`,(0,a.jsxs)(t.h3,{id:"配置-iotawatt",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-iotawatt",children:"#"}),"配置 IoTaWatt"]}),`
`,(0,a.jsx)(t.p,{children:"你需要为消耗、输出和发电配置 IoTaWatt 输出传感器。"}),`
`,(0,a.jsx)(t.p,{children:"例如："}),`

























`,(0,a.jsxs)(t.table,{children:[(0,a.jsx)(t.thead,{children:(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.th,{children:"名称"}),(0,a.jsx)(t.th,{children:"单位"}),(0,a.jsx)(t.th,{children:"公式"})]})}),(0,a.jsxs)(t.tbody,{children:[(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.td,{children:"MainsConsumption"}),(0,a.jsx)(t.td,{children:"Watts"}),(0,a.jsx)(t.td,{children:(0,a.jsx)(t.code,{children:"(Main_In_Red + Main_In_White + Main_In_Blue) max 0"})})]}),(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.td,{children:"MainsExport"}),(0,a.jsx)(t.td,{children:"Watts"}),(0,a.jsx)(t.td,{children:(0,a.jsx)(t.code,{children:"((Main_In_Red + Main_In_White + Main_In_Blue) min 0) abs"})})]}),(0,a.jsxs)(t.tr,{children:[(0,a.jsx)(t.td,{children:"Solar"}),(0,a.jsx)(t.td,{children:"Watts"}),(0,a.jsx)(t.td,{children:(0,a.jsx)(t.code,{children:"((Solar_Red max 0) + (Solar_White max 0) + (Solar_Blue max 0))"})})]})]})]}),`
`,(0,a.jsxs)(t.p,{children:["将 ",(0,a.jsx)(t.code,{children:"(Main_In_Red + Main_In_White + Main_In_Blue)"})," 替换为适合你的主进线的正确公式。"]}),`
`,(0,a.jsxs)(t.h4,{id:"使用太阳能净计量系统",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用太阳能净计量系统",children:"#"}),"使用太阳能净计量系统"]}),`
`,(0,a.jsxs)(t.p,{children:["IoTaWatt 团队建议将太阳能输入的读数设为正值，这可以通过改变 CT 传感器的方向或在 IoTaWatt 的输入设置中勾选 ",(0,a.jsx)(t.code,{children:"Reverse"})," 来实现。"]}),`
`,(0,a.jsxs)(t.p,{children:["将 ",(0,a.jsx)(t.code,{children:"(Main_In_Red + Main_In_White + Main_In_Blue)"})," 替换为 ",(0,a.jsx)(t.code,{children:"(Main_In_Red + Main_In_White + Main_In_Blue - Solar)"})]}),`
`,(0,a.jsxs)(t.p,{children:["如果你有两个名为 ",(0,a.jsx)(t.code,{children:"Solar1"})," 和 ",(0,a.jsx)(t.code,{children:"Solar2"}),` 的太阳能传感器，则应使用：
`,(0,a.jsx)(t.code,{children:"(Main_In_Red + Main_In_White + Main_In_Blue - Solar1 - Solar2)"})]}),`
`,(0,a.jsxs)(t.h3,{id:"配置能源管理",children:[(0,a.jsx)(t.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置能源管理",children:"#"}),"配置能源管理"]}),`
`,(0,a.jsx)(t.p,{children:"IoTaWatt 的输出可供使用："}),`
`,(0,a.jsxs)(t.p,{children:["在电网消耗设置中，选择 ",(0,a.jsx)(t.code,{children:"MainsConsumption.wh"}),`
在回馈电网设置中，选择 `,(0,a.jsx)(t.code,{children:"MainsExport.wh"}),`
在太阳能发电设置中，选择 `,(0,a.jsx)(t.code,{children:"Solar.wh"})]})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:t}={...n.R(),...e.components};return t?(0,a.jsx)(t,{...e,children:(0,a.jsx)(i,{...e})}):i(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fiotawatt.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"能源管理与传感器可用性",text:"能源管理与传感器可用性",depth:2},{id:"能源生产系统",text:"能源生产系统",depth:2},{id:"配置-iotawatt",text:"配置 IoTaWatt",depth:3},{id:"使用太阳能净计量系统",text:"使用太阳能净计量系统",depth:4},{id:"配置能源管理",text:"配置能源管理",depth:3}],title:"IoTaWatt",headingTitle:"IoTaWatt",frontmatter:{title:"IoTaWatt",ha_release:2021.9,ha_domain:"iotawatt",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@gtdiehl","@jyavenard","@agners"],ha_platforms:["sensor"],description:"如何将 IoTaWatt 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 IoTaWatt 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(t,{},{default:r})}}]);