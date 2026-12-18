"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0vp"],{g3R(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"vegetronix-vegehub",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vegetronix-vegehub",children:"#"}),"Vegetronix VegeHub"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-HUB-RELAY/",rel:"noopener noreferrer",target:"_blank",children:"Vegetronix VegeHub"})})," 是一款紧凑的联网设备，专为农业监测与控制而设计。它支持多种环境传感器——包括",(0,i.jsx)(s.em,{children:"土壤湿度、土壤温度、光照等"}),"——适用于园艺、景观绿化和精准农业。除了监测之外，VegeHub 还可以控制执行器，例如",(0,i.jsx)(s.em,{children:"继电器、水泵或水阀"}),"，从而实现灌溉和其他系统的自动化。此集成允许 Home Assistant 从 VegeHub 设备接收实时数据，并可选择性地控制已连接的输出。"]}),`
`,(0,i.jsxs)(s.p,{children:["VegeHub 提供",(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-HUB-RELAY/",rel:"noopener noreferrer",target:"_blank",children:"标准配置"}),"以及",(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-SPRINKLER-4L/",rel:"noopener noreferrer",target:"_blank",children:"喷灌控制变体"}),"。两者均受此集成支持。"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 中支持以下平台："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"传感器（sensor）：从 VegeHub 传感器通道收集数据。"}),`
`,(0,i.jsx)(s.li,{children:"开关（switch）：显示执行器状态并允许您进行控制。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-HUB-RELAY/",rel:"noopener noreferrer",target:"_blank",children:"基于传感器的 WiFi 控制器"})," - 固件 4.0 或更高版本 - 所有变体"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-HUB/",rel:"noopener noreferrer",target:"_blank",children:"基于传感器的 WiFi 数据记录器"})," - 固件 4.0 或更高版本 - 所有变体"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://vegetronix.com/Products/ha/VG-SPRINKLER-4L/",rel:"noopener noreferrer",target:"_blank",children:"基于传感器的 WiFi 喷灌阀门控制器"})," - 固件 4.0 或更高版本 - 所有变体"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["VegeHub 可以",(0,i.jsx)(s.em,{children:"无需"}),'额外的应用程序或云账户即可连接到 Wi-Fi。通电后，VegeHub 会创建一个名为 "Vege_XX_XX" 的 Wi-Fi 接入点，其中 XX 因设备而异。请使用手机、平板电脑或其他类似设备连接到此网络。连接该接入点的默认密码为 ',(0,i.jsx)(s.code,{children:"vegetronix"}),"。您可以（并且应该）在 Wi-Fi 设置中更改此密码。"]}),`
`,(0,i.jsx)(s.p,{children:"连接到网络后，您的设备应会自动引导您登录该网络。按照提示进入 VegeHub 的 Wi-Fi 设置页面，您可以在其中扫描可用网络、输入您的 Wi-Fi 网络凭据、更改设备名称以及更改接入点密码。"}),`
`,(0,i.jsx)(t.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
更改默认接入点密码至关重要。否则，任何人都可以轻松访问您的 VegeHub，并可能危及您的 Wi-Fi 网络凭据。`})}),`
`,(0,i.jsxs)(s.p,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Apply"}),"（应用），您的 VegeHub 将重置其网络连接，并尝试使用您输入的凭据进行连接。"]}),`
`,(0,i.jsxs)(s.h3,{id:"连接到-home-assistant",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接到-home-assistant",children:"#"}),"连接到 Home Assistant"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 会在您的网络中监测 VegeHub 设备。一旦您的 VegeHub 连接到与 Home Assistant 相同的网络，它应会被自动检测到。前往 Home Assistant 中的 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，您应该会在 ",(0,i.jsx)(s.strong,{children:"Discovered"}),"（已发现）设备下看到您的 VegeHub。"]}),`
`,(0,i.jsxs)(t.P,{type:"important",title:"Important",children:[(0,i.jsx)(s.p,{children:`
VegeHub 设备依赖于您的 Home Assistant 实例保持相同的 IP 地址。如果您的 Home Assistant 设备更改了其 IP 地址，VegeHub 将无法继续发送更新，直到您使用新的 IP 地址更新其配置。`}),(0,i.jsx)(s.p,{children:"为避免出现问题，建议为您的 Home Assistant 设备在网络中分配静态 IP 地址或 DHCP 保留。如果您更改了 Home Assistant 设备的 IP 地址，请记得更新 VegeHub 的配置，以便它能够继续发送更新。"})]}),`
`,(0,i.jsx)(s.p,{children:"我们建议通过 Home Assistant 的自动检测来添加设备，但如有需要，您也可以手动添加设备。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Vegetronix VegeHub hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vegehub",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vegehub",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Vegetronix VegeHub"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"IP address"})}),"：您的 VegeHub 的 IP 地址。不支持主机名。当 Home Assistant 在您的网络上发现了 VegeHub 时，此字段不会显示。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设备设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备设置",children:"#"}),"设备设置"]}),`
`,(0,i.jsxs)(s.p,{children:["要打开 VegeHub 设置页面，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 VegeHub 设备卡片，然后在 ",(0,i.jsx)(s.strong,{children:"Device info"}),"（设备信息）下选择 ",(0,i.jsx)(s.strong,{children:"Visit"}),"（访问）。"]}),`
`,(0,i.jsxs)(s.h2,{id:"电源管理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源管理",children:"#"}),"电源管理"]}),`
`,(0,i.jsx)(s.p,{children:"VegeHub 有两种电源模式："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"电池模式（默认）：设备在五分钟不活动后进入休眠"}),`
`,(0,i.jsx)(s.li,{children:"电源适配器模式：设备始终保持活动状态"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"在电源适配器模式下，设备将消耗显著更多的电量，因此在使用电池供电时不应使用此模式，否则电池将很快耗尽。"}),`
`,(0,i.jsxs)(s.p,{children:["要更改电源模式，请访问 ",(0,i.jsx)(s.a,{href:"#device-settings",children:"Hub 的设置界面"}),"，进入 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）页面，并将 ",(0,i.jsx)(s.strong,{children:"Power source"}),"（电源）更改为 ",(0,i.jsx)(s.strong,{children:"Power adapter"}),"（电源适配器）。"]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备无响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备无响应",children:"#"}),"设备无响应"]}),`
`,(0,i.jsx)(s.p,{children:"如果设备无响应，请使用以下方法之一将其唤醒："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"按下电路板上的按钮。"}),`
`,(0,i.jsx)(s.li,{children:"断开并重新连接电源。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设置失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置失败",children:"#"}),"设置失败"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 VegeHub 处于唤醒状态（参见设备唤醒部分）"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"hub-的设置界面无法访问",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hub-的设置界面无法访问",children:"#"}),(0,i.jsx)(s.a,{href:"#device-settings",children:"Hub 的设置界面"}),"无法访问"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 VegeHub 处于唤醒状态（参见设备唤醒部分）。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"执行器无响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行器无响应",children:"#"}),"执行器无响应"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"确保 VegeHub 处于唤醒状态（参见设备唤醒部分）。"}),`
`,(0,i.jsxs)(s.li,{children:["考虑切换到",(0,i.jsx)(s.a,{href:"#power-management",children:"电源适配器模式"}),"以获得稳定的响应。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvegehub.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"连接到-home-assistant",text:"连接到 Home Assistant",depth:3},{id:"配置",text:"配置",depth:2},{id:"设备设置",text:"设备设置",depth:3},{id:"电源管理",text:"电源管理",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备无响应",text:"设备无响应",depth:3},{id:"设置失败",text:"设置失败",depth:3},{id:"hub-的设置界面无法访问",text:"Hub 的设置界面无法访问",depth:3},{id:"执行器无响应",text:"执行器无响应",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Vegetronix VegeHub",headingTitle:"Vegetronix VegeHub",frontmatter:{title:"Vegetronix VegeHub",ha_release:2025.7,ha_domain:"vegehub",related:[{url:"https://vegetronix.com/Products/ha/VG-HUB-RELAY/"},{title:"VegeHub 产品页面"},{url:"https://vegetronix.com/Products/VG-HUB-GEN2/QuickStart"},{title:"VegeHub 快速入门指南"},{url:"https://vegetronix.com/Products/VG-HUB-GEN2/Manual"},{title:"VegeHub 用户手册"}],ha_integration_type:"hub",ha_category:["Garden & plants"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@thulrus"],ha_platforms:["sensor","switch"],description:"有关如何将 VegeHub 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 VegeHub 设备与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);