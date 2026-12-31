"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["an"],{Z1(e,i,r){r.N(i);var s=r.r("X1"),n=r.r("l");function a(e){let i={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(i.h1,{id:"xiaomi-ble",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#xiaomi-ble",children:"#"}),"Xiaomi BLE"]}),`
`,(0,s.jsx)(i.p,{children:"本集成支持使用 Xiaomi Mijia BLE MiBeacon 协议的设备，以及 MiScales 和 MiFora 植物传感器中实现的 BLE 协议。此集成不支持 Xiaomi BLE Mesh 设备。该集成会监听设备自身发出的蓝牙广播，因此无需唤醒设备进行轮询即可跟踪最新的传感器数值或事件（HHCCJCY01 除外，见下方说明）。这种方式可以延长电池寿命。"}),`
`,(0,s.jsxs)(i.p,{children:["一旦 ",(0,s.jsx)(i.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作，本集成会自动发现设备。实体会在首次接收到数值后添加。这意味着如果相应数值的广播间隔较长（例如电池电量），实体可能会稍后才出现。"]}),`
`,(0,s.jsxs)(i.h2,{id:"配置",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,s.jsx)(i.p,{children:"要将 Xiaomi BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,s.jsx)(i.p,{children:(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_ble",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,s.jsxs)(i.details,{children:[`
`,(0,s.jsx)(i.summary,{children:"手动配置步骤"}),`
`,(0,s.jsx)(i.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsx)(i.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:["转到 ",(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:[`在右下角，选择
`,(0,s.jsx)(i.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=xiaomi_ble",rel:"noopener noreferrer",target:"_blank",children:(0,s.jsx)(i.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsxs)(i.p,{children:["搜索 ",(0,s.jsx)(i.strong,{children:"Xiaomi BLE"})," 并选择它。"]}),`
`]}),`
`,(0,s.jsxs)(i.li,{children:[`
`,(0,s.jsx)(i.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,s.jsxs)(i.h2,{id:"加密",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加密",children:"#"}),"加密"]}),`
`,(0,s.jsx)(i.p,{children:"某些设备使用 AES 加密来保护其广播的传感器数值。"}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsx)(i.li,{children:"MiBeacon v2/v3 使用非认证 AES，密钥为 24 个十六进制字符（12 字节）"}),`
`,(0,s.jsx)(i.li,{children:"MiBeacon v4/v5 使用认证 AES，密钥为 32 个十六进制字符（16 字节）"}),`
`]}),`
`,(0,s.jsx)(i.p,{children:"此密钥称为 bindkey 或 beaconkey。"}),`
`,(0,s.jsx)(i.p,{children:"有以下几种方法可以获取设备的 bindkey："}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsx)(i.li,{children:"对于 v4 和 v5 设备，您可以提供设备所绑定账户的 Xiaomi Cloud 登录凭据。Home Assistant 将从您的账户中导入相应的绑定密钥。"}),`
`,(0,s.jsxs)(i.li,{children:["使用 ",(0,s.jsx)(i.a,{href:"https://github.com/PiotrMachowski/Xiaomi-cloud-tokens-extractor",rel:"noopener noreferrer",target:"_blank",children:"token extractor"})," 工具从 Xiaomi Cloud 中提取密钥。"]}),`
`,(0,s.jsxs)(i.li,{children:["自行设置。pvvx 的 ",(0,s.jsx)(i.a,{href:"https://pvvx.github.io/ATC_MiThermometer/TelinkMiFlasher.html",rel:"noopener noreferrer",target:"_blank",children:"Telink Flasher"})," 可以为其支持的设备（LYWSD03MMC、MJWSD05MMC、MHO-C401、CGG1 和 CGDK2）生成新的 bindkey。这款在线刷机工具还允许您上传替代固件，相比原厂固件有一些改进，例如更快的传感器更新。请注意，新的绑定密钥可以与 Home Assistant 配合使用，但一旦设备被 TeLink flasher 应用激活，Mi Home 应用就无法再识别该传感器。要再次在 Xiaomi Mi Home 应用中使用该传感器，需要在 Mi Home 应用中删除并重新添加该设备。"]}),`
`,(0,s.jsxs)(i.li,{children:["atc1441 的另一款 ",(0,s.jsx)(i.a,{href:"https://atc1441.github.io/Temp_universal_mi_activate.html",rel:"noopener noreferrer",target:"_blank",children:"Telink Flasher"})," 也可以生成新的绑定密钥，并且相比 pvvx 的 Telink Flasher 支持更多的 Xiaomi 设备。"]}),`
`,(0,s.jsxs)(i.li,{children:["Yeelight Remote（YLYK01YL）和调光器（YLKG07YL 和 YLKG08YL）可以使用 V2/V3 MiBeacon 加密，不过较新的设备似乎出厂时使用的是 V4/V5 加密。对于 V2/V3 MiBeacon 加密，无法通过上述方法确定 bindkey。有关如何获取这些设备 bindkey 的说明，请参阅 ",(0,s.jsx)(i.a,{href:"https://custom-components.github.io/ble_monitor/faq#how-to-get-the-mibeacon-v2v3-encryption-key",rel:"noopener noreferrer",target:"_blank",children:"BLE monitor FAQ"}),"。"]}),`
`]}),`
`,(0,s.jsxs)(i.h2,{id:"设备",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备",children:"#"}),"设备"]}),`
`,(0,s.jsxs)(i.h3,{id:"植物传感器flower-care--miflorahhccjcy01",children:[(0,s.jsx)(i.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#植物传感器flower-care--miflorahhccjcy01",children:"#"}),"植物传感器：Flower Care / MiFlora（HHCCJCY01）"]}),`
`,(0,s.jsx)(i.p,{children:'HHCCJCY01，也称为 MiFlora 或 "Flower Care"，应能被自动发现。但是，如果固件版本过旧，它将不会发送正确的 BLE 广播，需要通过应用进行更新。已确认可正常工作的最低固件版本为 3.2.1（较低的 3.x 版本可能也可以）。'}),`
`,(0,s.jsx)(i.p,{children:"Flower Care 固件更新步骤："}),`
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsxs)(i.li,{children:[`安装 HHCC 官方的 "Flower Care" 应用：
`,(0,s.jsxs)(i.ul,{children:[`
`,(0,s.jsxs)(i.li,{children:[(0,s.jsx)(i.a,{href:"https://play.google.com/store/apps/details?id=com.huahuacaocao.flowercare",rel:"noopener noreferrer",target:"_blank",children:"Google Play"}),"（需要位置和存储权限）"]}),`
`,(0,s.jsx)(i.li,{children:(0,s.jsx)(i.a,{href:"https://apps.apple.com/app/id1095274672",rel:"noopener noreferrer",target:"_blank",children:"Apple App Store"})}),`
`]}),`
`]}),`
`,(0,s.jsx)(i.li,{children:"将装有该应用的设备放置在距离植物传感器 10 厘米以内"}),`
`,(0,s.jsx)(i.li,{children:'在应用的设备标签页中点击右上角的 "+" 按钮'}),`
`,(0,s.jsx)(i.li,{children:"将植物传感器添加到应用中，并选择任意一种植物"}),`
`,(0,s.jsx)(i.li,{children:"等待传感器同步完成，应会出现一个询问固件更新的对话框（这可能需要几分钟）"}),`
`,(0,s.jsx)(i.li,{children:"可以通过选择植物 -> 三点菜单 -> 硬件设置 -> 硬件更新来查看已安装和最新的固件版本"}),`
`,(0,s.jsx)(i.li,{children:"本集成正常工作不再需要 Flower Care 账户和应用"}),`
`]}),`
`,(0,s.jsx)(i.p,{children:"另请注意，植物传感器的电池电量只能通过连接设备（读取特征值）来获取，而其他传感器数据则是被动广播的。为防止电池耗尽，每天仅建立一次连接。连接设备还要求设备具有良好的信号强度。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:i}={...n.R(),...e.components};return i?(0,s.jsx)(i,{...e,children:(0,s.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fxiaomi_ble.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"加密",text:"加密",depth:2},{id:"设备",text:"设备",depth:2},{id:"植物传感器flower-care--miflorahhccjcy01",text:"植物传感器：Flower Care / MiFlora（HHCCJCY01）",depth:3}],title:"Xiaomi BLE",headingTitle:"Xiaomi BLE",frontmatter:{title:"Xiaomi BLE",ha_release:2022.8,ha_domain:"xiaomi_ble",ha_integration_type:"device",ha_category:["Sensors","Garden & plants","Health & wellbeing"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@Jc2k","@Ernst79"],ha_platforms:["binary_sensor","diagnostics","event","sensor"],description:"关于如何将 Xiaomi BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Xiaomi BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(i,{},{default:t})}}]);