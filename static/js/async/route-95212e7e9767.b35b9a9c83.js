"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["p2"],{FoR(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"airthings-ble",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#airthings-ble",children:"#"}),"Airthings BLE"]}),`
`,(0,n.jsx)(e.p,{children:"将 Airthings BLE 传感器 集成到 Home Assistant 中。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://www.airthings.com/",rel:"noopener noreferrer",target:"_blank",children:"Airthings"})," 提供多种用于测量空气质量的 设备。最初专注于氡气传感器，每台设备都提供多个不同的传感器，用于监测家中常见的、会导致空气质量变差的污染物。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["一台受支持的 Airthings 设备（参见",(0,n.jsx)(e.a,{href:"#supported-devices",children:"支持的设备"}),"），位于您的 Home Assistant 主机或支持主动连接的 ",(0,n.jsx)(e.a,{href:"/home-assistant/connectivity/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"Bluetooth 代理"}),"的蓝牙范围内。"]}),`
`,(0,n.jsxs)(e.li,{children:["一个正常工作的 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:[`设备必须使用蓝牙连接。除 Wave Gen. 1 外，所有受支持的设备都可以改用 SmartLink 连接，以附近的 Airthings 设备作为集线器。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此时，只有在您向设备挥手或按下其按钮后，蓝牙才会短暂开启，Home Assistant 无法读取它。"}),`
`,(0,n.jsxs)(e.li,{children:["尚未设置连接方式的 Wave Enhance 或 Corentium Home 2 也是如此。参见",(0,n.jsx)(e.a,{href:"#switching-from-smartlink-to-bluetooth",children:"从 SmartLink 切换到蓝牙"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"设备固件为最新版本。在添加设备之前，请先在 Airthings 应用中更新固件。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"从-smartlink-切换到蓝牙",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-smartlink-切换到蓝牙",children:"#"}),"从 SmartLink 切换到蓝牙"]}),`
`,(0,n.jsx)(e.p,{children:"设备只能使用 SmartLink 或蓝牙其中一种方式，不能同时使用。如果设备当前通过 SmartLink 向 Airthings 应用发送实时读数，切换到蓝牙将停止实时读数。"}),`
`,(0,n.jsxs)(e.p,{children:["如果在添加设备时 Airthings 应用提供了 SmartLink 选项，请选择 ",(0,n.jsx)(e.strong,{children:"I prefer to connect with Bluetooth"}),"。对于已添加的设备："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Airthings 应用中，打开设备的设置。",(0,n.jsx)(e.strong,{children:"Connectivity"})," 会显示设备使用的是 SmartLink 还是蓝牙。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Reset connectivity"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"确保设备已通电，并靠近设备。向 Wave Plus、Wave Radon 或 Wave Mini 挥手，或按下 Wave Enhance 或 Corentium Home 2 上的按钮，以便应用能够通过蓝牙连接到它。"}),`
`,(0,n.jsxs)(e.li,{children:["再次选择 ",(0,n.jsx)(e.strong,{children:"Reset connectivity"}),"。这将清除 SmartLink 配置并将设备切换到蓝牙，而不会影响您的传感器数据。在 Wave Plus、Wave Radon 或 Wave Mini 上，请取出电池，并在应用提示时重新装入。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Airthings BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=airthings_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Airthings BLE"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Device"})}),"：要添加的 Airthings 设备。设备按型号和序列号显示。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["一旦 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作，Airthings BLE 集成将自动发现设备。其中包括设备名称及其序列号。"]}),`
`,(0,n.jsx)(e.p,{children:"有两种方法可以获取 Airthings 设备的 10 位序列号："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"在设备背面，位于磁性背板下方。"}),`
`,(0,n.jsx)(e.li,{children:"在 Airthings 应用中，打开设备的设置。序列号列在那里。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"此集成使用序列号的后 6 位数字。"}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Wave Gen. 1"}),`
`,(0,n.jsx)(e.li,{children:"Wave Radon"}),`
`,(0,n.jsx)(e.li,{children:"Wave Mini"}),`
`,(0,n.jsx)(e.li,{children:"Wave Plus"}),`
`,(0,n.jsx)(e.li,{children:"Wave Enhance"}),`
`,(0,n.jsx)(e.li,{children:"Corentium Home 2"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"根据设备型号添加到 Home Assistant 的传感器实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"湿度"}),`
`,(0,n.jsx)(e.li,{children:"照度"}),`
`,(0,n.jsx)(e.li,{children:"气压（相对气压，取决于住宅海拔）"}),`
`,(0,n.jsx)(e.li,{children:"氡 1 天和长期平均值，以及等级"}),`
`,(0,n.jsx)(e.li,{children:"氡 7 天、30 天和 1 年平均值，以及等级（Corentium Home 2）。7 天和 30 天传感器默认禁用。"}),`
`,(0,n.jsx)(e.li,{children:"温度"}),`
`,(0,n.jsx)(e.li,{children:"VOC"}),`
`,(0,n.jsx)(e.li,{children:"Co2"}),`
`,(0,n.jsx)(e.li,{children:"电池电量"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fairthings_ble.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"从-smartlink-切换到蓝牙",text:"从 SmartLink 切换到蓝牙",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Airthings BLE",headingTitle:"Airthings BLE",frontmatter:{title:"Airthings BLE",ha_release:2022.11,ha_domain:"airthings_ble",ha_integration_type:"device",ha_category:["Air quality"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@vincegio","@LaStrada"],ha_platforms:["sensor"],description:"通过 Bluetooth LE 设置 Airthings 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Bluetooth LE 设置 Airthings 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);