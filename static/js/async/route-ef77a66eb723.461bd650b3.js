"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vct"],{IB(e,s,t){t.N(s);var r=t.r("X1"),n=t.r("l");function i(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"medcom-bluetooth",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#medcom-bluetooth",children:"#"}),"Medcom Bluetooth"]}),`
`,(0,r.jsx)(s.p,{children:"将 International Medcom 支持蓝牙的辐射监测仪集成到 Home Assistant 中。"}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://medcom.com/",rel:"noopener noreferrer",target:"_blank",children:"International Medcom"})," 是一家美国公司，生产用于专业环境、家庭和办公室以及全球社区项目的辐射检测仪器。"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成通过低功耗蓝牙（Bluetooth low-energy）接口支持 Medcom ",(0,r.jsx)(s.a,{href:"https://medcom.com/product/inspector-ble/",rel:"noopener noreferrer",target:"_blank",children:"Inspector BLE"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Medcom Bluetooth device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=medcom_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=medcom_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Medcom Bluetooth"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["在 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作后，Medcom 蓝牙集成将自动发现设备。它会使用每台检测到的 Inspector 的蓝牙 MAC 地址作为序列号进行列出。"]}),`
`,(0,r.jsx)(s.p,{children:"为了减轻 Home Assistant 端蓝牙射频的负载，该集成每 5 分钟才轮询一次读数，这对于持续的后台监测来说应该足够了。Inspector BLE 的电池在连续使用的情况下应能维持数月才需要更换。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Medcom Inspector BLE"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.p,{children:['此集成为每台检测到的 Inspector BLE 设备添加一个每分钟计数（"CPM"）传感器。如果需要，请参阅 Inspector BLE 手册了解如何将此 CPM 读数转换为其他单位，这可以通过自定义',(0,r.jsx)(s.a,{href:"/home-assistant/integrations/template.html",children:"模板传感器"}),"来实现。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(i,{...e})}):i(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmedcom_ble.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"传感器",text:"传感器",depth:2}],title:"Medcom Bluetooth",headingTitle:"Medcom Bluetooth",frontmatter:{title:"Medcom Bluetooth",ha_release:2023.1,ha_domain:"medcom_ble",ha_integration_type:"device",ha_category:["Sensors"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@elafargue"],ha_platforms:["sensor"],description:"集成 International Medcom 辐射监测仪 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 International Medcom 辐射监测仪 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);