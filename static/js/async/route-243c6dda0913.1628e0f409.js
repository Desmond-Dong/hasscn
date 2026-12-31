"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n8r"],{iZ(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"victron-ble",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#victron-ble",children:"#"}),"Victron BLE"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Victron BLE"})," 集成 集成将支持",(0,n.jsx)(s.strong,{children:"通过蓝牙即时读取"}),"（蓝牙低功耗，即 BLE）的 ",(0,n.jsx)(s.a,{href:"https://www.victronenergy.com/",rel:"noopener noreferrer",target:"_blank",children:"Victron Energy"})," 设备接入 Home Assistant。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"该集成支持以下 Victron 设备类型："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"AC Charger"}),"（Blue Smart IP22、Blue Smart IP65）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Battery Monitor"}),"（SmartShunt、BMV 系列）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Battery Sense"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"DC-DC Converter"}),"（Orion TR Smart）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"DC Energy Meter"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Inverter/Charger"}),"（MultiPlus、Quattro、通过 VE.Bus 的 Inverter RS）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Lithium Superpack NG"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Lynx Smart BMS"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Orion XS"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Smart Battery Protect"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Smart Lithium"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Solar Charger"}),"（SmartSolar、BlueSolar MPPT）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"不支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备类型尚不支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Inverter RS"}),"（独立模式，非 VE.Bus 模式）"]}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"Multi RS"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的设备通过 BLE 广播并带有 Victron 制造商数据，但不在上面的支持列表中，它可能会以仅带",(0,n.jsx)(s.strong,{children:"信号强度"}),"传感器的形式出现在 Home Assistant 中。这是因为该集成可以检测到任何 Victron BLE 设备，但只能从受支持的设备类型读取传感器数据。当添加对该设备类型的支持后，完整的传感器数据将变为可用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Victron BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_ble",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Victron BLE"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["一旦 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成启用并正常工作，Victron BLE 集成将自动发现设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"添加设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加设备",children:"#"}),"添加设备"]}),`
`,(0,n.jsx)(s.p,{children:"要配置已发现的设备，您需要提供该设备专属的加密密钥。"}),`
`,(0,n.jsxs)(s.p,{children:["要获取加密密钥，请使用 VictronConnect 应用（",(0,n.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.victronenergy.victronconnect",rel:"noopener noreferrer",target:"_blank",children:"Android"}),"、",(0,n.jsx)(s.a,{href:"https://apps.apple.com/app/id943840744",rel:"noopener noreferrer",target:"_blank",children:"iOS"}),"、",(0,n.jsx)(s.a,{href:"https://www.victronenergy.com/support-and-downloads/software#victronconnect-app",rel:"noopener noreferrer",target:"_blank",children:"Linux"}),"、",(0,n.jsx)(s.a,{href:"https://apps.apple.com/app/id1084677271",rel:"noopener noreferrer",target:"_blank",children:"macOS"}),"、",(0,n.jsx)(s.a,{href:"https://www.victronenergy.com/support-and-downloads/software#victronconnect-app",rel:"noopener noreferrer",target:"_blank",children:"Windows"}),"）："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["安装 ",(0,n.jsx)(s.strong,{children:"VictronConnect"})," 应用，最好安装在您用于设置此集成的设备上，这样您就可以直接复制粘贴密钥。"]}),`
`,(0,n.jsx)(s.li,{children:"打开应用并与您的设备配对。"}),`
`,(0,n.jsx)(s.li,{children:"从列表中选择您要监控的设备。"}),`
`,(0,n.jsxs)(s.li,{children:["要打开该设备的",(0,n.jsx)(s.strong,{children:"设置"}),"，请选择齿轮图标。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开菜单并选择 ",(0,n.jsx)(s.strong,{children:"Product Info"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["向下滚动到 ",(0,n.jsx)(s.strong,{children:"Instant Readout via Bluetooth"})," 并启用该功能（如果尚未启用）。"]}),`
`,(0,n.jsxs)(s.li,{children:["要显示加密密钥，请在 ",(0,n.jsx)(s.strong,{children:"Instant Readout Details"})," 旁边选择 ",(0,n.jsx)(s.strong,{children:"Show"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"设备仅显示信号强度",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备仅显示信号强度",children:"#"}),"设备仅显示信号强度"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的设备出现在 Home Assistant 中但仅显示信号强度传感器，这可能意味着："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"不支持的设备类型"}),"：该设备类型尚不受集成支持。请参阅上面的",(0,n.jsx)(s.a,{href:"#supported-devices",children:"支持的设备"}),"列表。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"加密密钥不正确"}),"：密钥验证仅执行基本检查。如果密钥错误但通过了初始检查，集成将无法解密传感器数据。请尝试移除该设备，并使用 VictronConnect 应用中的正确加密密钥重新添加。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"未发现设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现设备",children:"#"}),"未发现设备"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["确保在 VictronConnect 应用中为该设备启用了 ",(0,n.jsx)(s.strong,{children:"Instant Readout via Bluetooth"}),"（请参阅上面的",(0,n.jsx)(s.a,{href:"#adding-a-device",children:"添加设备"}),"）。"]}),`
`,(0,n.jsx)(s.li,{children:"确保没有其他设备（例如运行 VictronConnect 的手机）正通过蓝牙主动连接到该设备，因为这可能会阻止 BLE 广播的发送。"}),`
`,(0,n.jsxs)(s.li,{children:["确保 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth.html",children:"Bluetooth"})," 集成已设置并正常工作。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"此集成订阅被动蓝牙更新，并将在收到更新时更新传感器。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvictron_ble.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加设备",text:"添加设备",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备仅显示信号强度",text:"设备仅显示信号强度",depth:3},{id:"未发现设备",text:"未发现设备",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Victron BLE",headingTitle:"Victron BLE",frontmatter:{title:"Victron BLE",ha_release:2025.12,ha_domain:"victron_ble",ha_integration_type:"device",ha_category:["Solar & batteries"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@rajlaud"],ha_platforms:["sensor"],description:"将 Victron BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Victron BLE 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);