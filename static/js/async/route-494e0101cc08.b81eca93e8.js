"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fow"],{zI(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function i(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"rainforest-eagle",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rainforest-eagle",children:"#"}),"Rainforest Eagle"]}),`
`,(0,n.jsxs)(s.p,{children:["集成来自 Rainforest Automation 的 ",(0,n.jsx)(s.a,{href:"https://www.rainforestautomation.com/rfa-z114-eagle-200-2/",rel:"noopener noreferrer",target:"_blank",children:"Eagle 3"}),"、Eagle-200 和",(0,n.jsx)(s.a,{href:"https://rainforestautomation.com/support/rfa-z109-eagle-support/",rel:"noopener noreferrer",target:"_blank",children:"旧版 Eagle"})," 能量网关的用电量与电价数据。这些设备通过 Zigbee Energy Profile 连接到您的智能电表。因此，它们不会连接到您常规的 Zigbee 网络（您的系统中甚至不需要 Zigbee 网络），但通常需要由您的电力公司进行配置（也就是说，连接到您的电表）。然后，您将 Eagle 连接到家庭网络，即可通过设备的本地 API 获取用电量数据。只有当电表提供电价信息时才会包含价格数据。如果您在应用程序中选择了电价方案，则价格数据将不可用。"]}),`
`,(0,n.jsx)(s.p,{children:"由于 Eagle 3 运行与 Eagle 200 相同的 API，Home Assistant 会将您的 Eagle 3 设置为“Eagle 200”。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Rainforest Eagle device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_eagle",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rainforest_eagle",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Rainforest Eagle"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"电表连接",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电表连接",children:"#"}),"电表连接"]}),`
`,(0,n.jsxs)(s.p,{children:["对于 Eagle-200 和 Eagle 3 网关，",(0,n.jsx)(s.strong,{children:"电表连接"}),"（Meter connectivity）二进制传感器会报告网关是否已连接到其电表。其状态为",(0,n.jsx)(s.strong,{children:"已连接"}),"（Connected）或",(0,n.jsx)(s.strong,{children:"已断开"}),"（Disconnected）。如果 Home Assistant 无法从网关获取数据，该传感器将变为",(0,n.jsx)(s.strong,{children:"不可用"}),"（Unavailable）。"]}),`
`,(0,n.jsxs)(s.p,{children:["要查看连接变化，请前往",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"}),"，选择 ",(0,n.jsx)(s.strong,{children:"Rainforest Eagle"}),"，并打开您网关的设备页面。",(0,n.jsx)(s.strong,{children:"活动"}),"面板会显示电表连接传感器的变化。功率和电量读数显示在",(0,n.jsx)(s.strong,{children:"历史记录"}),"中，因为数值传感器的变化不会显示在",(0,n.jsx)(s.strong,{children:"活动"}),"中。"]}),`
`,(0,n.jsx)(s.p,{children:"该集成每 30 秒检查一次电表连接。在两次检查之间发生的断开并重新连接可能不会被检测到。旧版 Eagle-100 网关不提供此传感器。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frainforest_eagle.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"电表连接",text:"电表连接",depth:2}],title:"Rainforest Eagle",headingTitle:"Rainforest Eagle",frontmatter:{title:"Rainforest Eagle",ha_release:.97,ha_domain:"rainforest_eagle",ha_integration_type:"device",ha_category:["Meters & monitoring"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@gtdiehl","@jcalbert"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"如何在 Home Assistant 中设置 Rainforest Eagle 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中设置 Rainforest Eagle 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);