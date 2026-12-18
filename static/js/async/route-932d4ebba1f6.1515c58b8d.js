"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4sr"],{Ar(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"husqvarna-automower-ble",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#husqvarna-automower-ble",children:"#"}),"Husqvarna Automower BLE"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Husqvarna Automower BLE"})," 集成 通过本地蓝牙连接提供与 Husqvarna Automower 割草机器人的连接。这使得无需任何账户、云端或网络连接即可连接和控制 Automower。"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成基于 ",(0,n.jsx)(s.a,{href:"https://github.com/alistair23/AutoMower-BLE",rel:"noopener noreferrer",target:"_blank",children:"AutoMower-BLE"}),"，这是一个非官方的、通过逆向工程实现的 Husqvarna Automower Connect BLE 库。"]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["设置一个",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"蓝牙控制器"}),"。ESPHome 蓝牙代理效果很好，并且可以将设备放置在割草机器人附近。"]}),`
`,(0,n.jsx)(s.li,{children:"在割草机器人上进入配对模式。不同型号的操作方式不同。例如，对于 305，割草机器人会在开机后的前 3 分钟内进入配对模式。请确保在添加集成时割草机器人处于配对模式。每个 BLE 控制器只需执行一次此操作（因此更换 ESPHome 设备将需要重新修复）。"}),`
`,(0,n.jsx)(s.li,{children:"手动将集成添加到 Home Assistant 时，您需要输入割草机器人的 BLE Mac 地址。您可以在 ESPHome 日志中、Android 手机上或通过其他方式找到它。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"配对可能需要尝试几次。即使使用官方 Android 应用程序，第一次配对成功也可能比较困难。如果遇到问题，请重启割草机器人并重试。割草机器人必须完成配对（而不仅仅是连接）才能正常工作。"}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Husqvarna Automower BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=husqvarna_automower_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Husqvarna Automower BLE"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhusqvarna_automower_ble.md"]={toc:[{id:"前提条件",text:"前提条件",depth:3},{id:"配置",text:"配置",depth:2}],title:"Husqvarna Automower BLE",headingTitle:"Husqvarna Automower BLE",frontmatter:{title:"Husqvarna Automower BLE",ha_release:2024.11,ha_domain:"husqvarna_automower_ble",ha_integration_type:"device",ha_category:["Garden & plants"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@alistair23"],ha_platforms:["lawn_mower","sensor"],description:"将 Husqvarna Automower BLE 割草机器人集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Husqvarna Automower BLE 割草机器人集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:i})}}]);