"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rl6"],{Y6(e,s,i){i.N(s);var r=i.r("X1"),t=i.r("l");function n(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"philips-hue-ble",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#philips-hue-ble",children:"#"}),"Philips Hue BLE"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Hue BLE"})," 集成 集成允许您通过 Home Assistant 控制 Philips Hue 蓝牙灯。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"在尝试将灯连接到 Home Assistant 之前，您必须将灯置于配对模式，有两种方法可以实现。"}),`
`,(0,r.jsxs)(s.h3,{id:"alexagoogle-配对模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexagoogle-配对模式",children:"#"}),"Alexa/Google 配对模式"]}),`
`,(0,r.jsx)(s.p,{children:"Hue 应用可以使用配对到语音助手功能将灯置于配对模式。这样您可以继续使用 Hue 应用以及 Home Assistant 控制灯。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 Philips Hue 应用（",(0,r.jsx)(s.a,{href:"https://play.google.com/store/apps/details?id=com.philips.lighting.hue2",rel:"noopener noreferrer",target:"_blank",children:"Android"}),"、",(0,r.jsx)(s.a,{href:"https://apps.apple.com/us/app/philips-hue/id1055281310",rel:"noopener noreferrer",target:"_blank",children:"iOS"}),"）中，前往 ",(0,r.jsx)(s.strong,{children:"Settings"})," > ",(0,r.jsx)(s.strong,{children:"Voice Assistants"})," > ",(0,r.jsx)(s.strong,{children:"Amazon Alexa"})," 或 ",(0,r.jsx)(s.strong,{children:"Google Home"})," > ",(0,r.jsx)(s.strong,{children:"Make Discoverable"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"灯进入配对模式后，您可以将其连接到 Home Assistant。"}),`
`,(0,r.jsxs)(s.li,{children:["要查看发现的灯，请在 Home Assistant 中前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。它们会显示在 ",(0,r.jsx)(s.strong,{children:"Discovered"})," 部分。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"恢复出厂设置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复出厂设置",children:"#"}),"恢复出厂设置"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{href:"https://www.philips-hue.com/en-us/support/article/how-to-factory-reset-philips-hue-lights/000004",rel:"noopener noreferrer",target:"_blank",children:"恢复出厂设置"})," Hue 灯会自动将其置于配对模式。Home Assistant 可以直接连接它，无需使用 Hue 应用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Philips Hue BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hue_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hue_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Philips Hue BLE"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的型号",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的型号",children:"#"}),"支持的型号"]}),`
`,(0,r.jsx)(s.p,{children:"此 集成 集成经测试可与以下型号配合使用："}),`





















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"型号"}),(0,r.jsx)(s.th,{children:"产品名称"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LCA004"}),(0,r.jsx)(s.td,{children:"Hue White and Color 800"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LCA006"}),(0,r.jsx)(s.td,{children:"Hue White and Color 1100"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LCA011"}),(0,r.jsx)(s.td,{children:"Hue White and Color ambiance 1100"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LCL009"}),(0,r.jsx)(s.td,{children:"Hue Solo Lightstrip"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LCX029"}),(0,r.jsx)(s.td,{children:"Hue Festavia globe bulb string lights"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LWA021"}),(0,r.jsx)(s.td,{children:"Hue Filament Bulb White"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LWA031"}),(0,r.jsx)(s.td,{children:"Hue White 1600"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LTO002"}),(0,r.jsx)(s.td,{children:"Hue White ambiance filament globe bulb"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"LOM007"}),(0,r.jsx)(s.td,{children:"Hue Smart Plug EU"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"未知"}),(0,r.jsx)(s.td,{children:"Hue White and Color Ambiance Infuse ceiling lamp"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"未知"}),(0,r.jsx)(s.td,{children:"Hue White and Color Ambiance Go portable accent light"})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Philips Hue BLE"})," 集成的设计也支持其他型号。如果您有其他型号并且可以正常工作，请告诉我们。"]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您对 Hue 灯",(0,r.jsx)(s.a,{href:"https://www.philips-hue.com/en-us/support/article/how-to-factory-reset-philips-hue-lights/000004",rel:"noopener noreferrer",target:"_blank",children:"恢复出厂设置"}),"，即使它之前已连接到 Home Assistant 或被忽略，它也会被发现为新设备。这是因为 Hue 灯的蓝牙地址是随机生成的，恢复出厂设置后会改变。"]}),`
`,(0,r.jsx)(s.p,{children:"通过 Zigbee 连接的 Hue 灯仍然可以被此集成发现和控制，即使它们已连接到其他 Zigbee 网络或绑定到 Zigbee 开关。这意味着您可以同时使用 Zigbee 和蓝牙。具体做法是先将灯与 Zigbee 网关或开关配对，然后使用 Hue 应用通过灯侧面的二维码通过蓝牙连接到灯，再按照上述 Alexa/Google 配对步骤操作。"}),`
`,(0,r.jsxs)(s.p,{children:["此集成需要活动的蓝牙连接来控制灯，并非所有蓝牙适配器都能提供。有关哪些适配器可以提供活动连接的更多信息，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"蓝牙文档"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"如果与灯的连接在较长时间内丢失，集成将不会重新尝试连接该灯，必须重启或重新加载集成才能使灯再次可用。"}),`
`,(0,r.jsx)(s.p,{children:"如果您有多个蓝牙适配器/代理，只有设置期间用于与灯配对的适配器/代理才能控制该灯。如果此适配器/代理不可用，您将无法使用其他适配器/代理来控制该灯，除非重新设置。Home Assistant 会自动使用信号最强的适配器/代理，如果由于某种原因这不是设置灯时所用的适配器/代理，它将无法连接。可以通过让其他代理不可用并重新设置灯，直到所有所需的代理都与灯配对，从而将灯与多个代理配对来解决此问题，这需要使用 Alexa/Google 配对模式设置。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhue_ble.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"alexagoogle-配对模式",text:"Alexa/Google 配对模式",depth:3},{id:"恢复出厂设置",text:"恢复出厂设置",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的型号",text:"支持的型号",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"已知限制",text:"已知限制",depth:2}],title:"Philips Hue BLE",headingTitle:"Philips Hue BLE",frontmatter:{title:"Philips Hue BLE",ha_release:2025.12,ha_domain:"hue_ble",ha_integration_type:"device",ha_category:["Bulbs & lamps"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@flip-dots"],ha_platforms:["light"],description:"在 Home Assistant 中设置 Philips Hue 蓝牙灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Philips Hue 蓝牙灯的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);