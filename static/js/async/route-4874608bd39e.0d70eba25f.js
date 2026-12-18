"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4z6"],{n4(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"pg-lab-electronics",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#pg-lab-electronics",children:"#"}),"PG LAB Electronics"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"PG LAB Electronics"})," 集成 允许您在 Home Assistant 中控制 ",(0,i.jsx)(s.a,{href:"https://www.pglab.dev/",rel:"noopener noreferrer",target:"_blank",children:"PG LAB Electronics"})," 设备。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.pglab.dev/shop/p/e-board",rel:"noopener noreferrer",target:"_blank",children:"E-BOARD"}),"：通过本地局域网连接来对接 I2C 设备的控制板。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.pglab.dev/shop/p/e-relay",rel:"noopener noreferrer",target:"_blank",children:"E-RELAY"}),"：通过 I2C 连接控制的 8 通道继电器板。"]}),`
`,(0,i.jsx)(s.li,{children:"[E-SWITCH]：即将推出"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"每个 E-BOARD 设备最多可以连接 8 块 E-RELAY 板。E-BOARD 最多可以控制 64 个继电器、32 个卷帘，或两者的混合配置。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["已在 Home Assistant 中设置好 MQTT broker 和 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/mqtt/index.html",children:"MQTT 集成"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"PG LAB Electronics 设备的 MQTT 设置已配置为与 MQTT broker 通信。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"设备连接到您的 MQTT broker 后，应会被 Home Assistant 自动发现。请添加 PG LAB Electronics 集成。"}),`
`,(0,i.jsxs)(s.h3,{id:"设备配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备配置",children:"#"}),"设备配置"]}),`
`,(0,i.jsx)(s.p,{children:"按照以下步骤配置每台 PG LAB Electronics 设备："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"给设备通电，并将其连接到您的本地网络。"}),`
`,(0,i.jsx)(s.li,{children:"从路由器获取设备的 IP 地址（例如：192.168.1.7）。"}),`
`,(0,i.jsxs)(s.li,{children:["使用网页浏览器连接到设备内置的 web 服务器（",(0,i.jsx)(s.strong,{children:"不要"}),"使用 '",(0,i.jsx)(s.a,{href:"https://...'%EF%BC%8C%E8%80%8C%E6%98%AF%E8%BF%9E%E6%8E%A5%E5%88%B0",rel:"noopener noreferrer",target:"_blank",children:"https://...'，而是连接到"})," '",(0,i.jsx)(s.a,{href:"http://192.168.1.7'%EF%BC%89%E3%80%82",rel:"noopener noreferrer",target:"_blank",children:"http://192.168.1.7'）。"})]}),`
`,(0,i.jsxs)(s.li,{children:[`更改默认设备名称。使用唯一且有意义的名称，例如 E_Board_Office 或 E_Board_Garden。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"注意："})," 每台设备",(0,i.jsx)(s.strong,{children:"必须"}),"拥有唯一的名称。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"设置 MQTT broker 的地址、端口号、用户名和密码。"}),`
`,(0,i.jsx)(s.li,{children:"保存配置并重启设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 PG LAB Electronics hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pglab",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=pglab",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"PG LAB Electronics"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(s.p,{children:"支持 PG LAB Electronics 的继电器、传感器和开关。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["PG LAB 继电器将作为 Home Assistant 的 ",(0,i.jsx)(s.code,{children:"switch"})," 实体添加。"]}),`
`,(0,i.jsxs)(s.li,{children:["PG LAB 卷帘将作为 Home Assistant 的 ",(0,i.jsx)(s.code,{children:"cover"})," 实体添加。"]}),`
`,(0,i.jsxs)(s.li,{children:["PG LAB 传感器将作为 Home Assistant 的 ",(0,i.jsx)(s.code,{children:"sensor"})," 实体添加。"]}),`
`,(0,i.jsx)(s.li,{children:"该集成还会创建诊断状态传感器，包含设备的不同信息。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpglab.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"设备配置",text:"设备配置",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"PG LAB Electronics",headingTitle:"PG LAB Electronics",frontmatter:{title:"PG LAB Electronics",ha_release:2025.3,ha_domain:"pglab",ha_integration_type:"hub",ha_category:["Plugs & switches","Blinds & curtains"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@pglab-electronics"],ha_platforms:["cover","sensor","switch"],description:"如何将 PG LAB Electronics 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 PG LAB Electronics 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);