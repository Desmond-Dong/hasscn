"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["gae"],{km4(e,s,n){n.N(s);var i=n.r("X1"),t=n.r("l"),r=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"ikea-idasen-desk",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ikea-idasen-desk",children:"#"}),"IKEA Idasen Desk"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"IKEA IDÅSEN"})," 集成 允许您将 ",(0,i.jsx)(s.a,{href:"https://www.ikea.com/us/en/cat/idasen-system-47424/",rel:"noopener noreferrer",target:"_blank",children:"IKEA Idåsen"})," 电动升降桌连接到 Home Assistant，从而可以控制桌子高度，并通过物理控制器监测高度变化。"]}),`
`,(0,i.jsxs)(r.P,{type:"tip",title:"Tip",children:[(0,i.jsxs)(s.p,{children:[`
将升降桌连接到 Home Assistant 的推荐方式是使用 `,(0,i.jsx)(s.a,{href:"https://esphome.io/projects/?type=bluetooth",rel:"noopener noreferrer",target:"_blank",children:"ESPHome Bluetooth Proxy"}),"，因为它们能提供最佳体验。"]}),(0,i.jsxs)(s.p,{children:["如果您没有使用 ESPHome Bluetooth Proxy，则需要在集成设置期间保持 ",(0,i.jsx)(s.code,{children:"bluetoothctl"}),"（或任何其他蓝牙代理）处于打开状态，否则将无法与升降桌完成身份验证。连接过程也不如使用 ESPHome 时可靠，因此您可能需要重试几次才能成功。这是由于 Home Assistant 所使用的第三方蓝牙实现存在限制所致。"]}),(0,i.jsxs)(s.p,{children:["此外，如果不使用 ESPHome Bluetooth Proxy，您可能会遇到升降桌在 Home Assistant 重启或集成重新加载后变为不可用、需要重新配对的情况。要永久配对，请",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/os/operating-system/debugging/#ssh-on-port-22222",rel:"noopener noreferrer",target:"_blank",children:"通过 SSH 访问主机"}),"，使用 ",(0,i.jsx)(s.code,{children:"bluetoothctl pair <desk-BT-address>"})," 与升降桌配对，并通过 ",(0,i.jsx)(s.code,{children:"bluetoothctl devices Paired"})," 验证其是否已列出。如果升降桌未显示为已配对，请在升降桌上进入配对模式的同时多次重复该命令。"]})]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 IKEA Idasen Desk device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=idasen_desk",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=idasen_desk",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"IKEA Idasen Desk"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 将显示可用升降桌的地址列表，您只需选择要添加的那一台即可。重复此过程即可添加多台升降桌。"}),`
`,(0,i.jsx)(r.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
如果您看到“未找到未配置的设备”消息，请确保升降桌处于蓝牙配对模式。为此，请按住控制器上带有蓝牙标志的小按钮，直到其开始闪烁（约 3 秒）。`})}),`
`,(0,i.jsxs)(s.h2,{id:"连接断开按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接断开按钮",children:"#"}),"连接/断开按钮"]}),`
`,(0,i.jsx)(s.p,{children:"此集成提供了两个按钮，用于通过蓝牙连接和断开升降桌。这些按钮可用于仅在需要时才自动连接升降桌，例如，在可用连接槽位有限时避免保持持续连接。"}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Height"})}),"：升降桌的当前高度，单位为米。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fidasen_desk.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"连接断开按钮",text:"连接/断开按钮",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"IKEA Idasen Desk",headingTitle:"IKEA Idasen Desk",frontmatter:{title:"IKEA Idasen Desk",ha_release:2023.1,ha_domain:"idasen_desk",ha_integration_type:"device",ha_category:["Health & wellbeing"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@abmantis"],ha_platforms:["button","cover","sensor"],description:"控制并监测您的 IKEA Idåsen 升降桌。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"控制并监测您的 IKEA Idåsen 升降桌。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);