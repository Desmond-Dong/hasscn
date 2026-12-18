"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["iqk"],{X7(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"haven-iaq",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#haven-iaq",children:"#"}),"HAVEN IAQ"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"HAVEN IAQ"})," 集成 通过本地网络将受支持的 ",(0,r.jsx)(s.a,{href:"https://haveniaq.com/",rel:"noopener noreferrer",target:"_blank",children:"HAVEN IAQ"})," 空气质量监测仪连接到 Home Assistant。根据设备的不同，该集成（integration）提供室内空气质量和气流测量数据。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(s.p,{children:"该集成支持以下 HAVEN IAQ 产品："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Room Air Monitor（房间空气监测仪）"}),`
`,(0,r.jsx)(s.li,{children:"Central Air Monitor（中央空气监测仪）"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"将 HAVEN IAQ 设备和 Home Assistant 连接到同一本地网络。"}),`
`,(0,r.jsxs)(s.li,{children:[`安装支持 HAVEN 本地 API 的固件：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Room Air Monitor：固件 19 或更高版本。"}),`
`,(0,r.jsx)(s.li,{children:"Central Air Monitor：固件 2.4.2 或更高版本。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"在 HAVEN 应用中，为每台设备启用 Home Assistant。这会启用设备默认关闭的本地 HTTP API。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 会自动发现兼容的设备。如果未发现设备，您可以通过输入其主机名或 IP 地址手动添加。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 HAVEN IAQ device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=haven_iaq",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=haven_iaq",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"HAVEN IAQ"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Host"})}),"：HAVEN IAQ 设备的主机名或 IP 地址。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:["对于两种型号，颗粒物计数传感器默认",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"处于禁用状态"}),"。如果您需要颗粒物计数测量数据，可以启用它们。"]}),`
`,(0,r.jsxs)(s.h3,{id:"room-air-monitor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#room-air-monitor",children:"#"}),"Room Air Monitor"]}),`
`,(0,r.jsx)(s.p,{children:"Room Air Monitor 提供以下测量数据："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"温度"}),`
`,(0,r.jsx)(s.li,{children:"湿度"}),`
`,(0,r.jsx)(s.li,{children:"露点"}),`
`,(0,r.jsx)(s.li,{children:"二氧化碳"}),`
`,(0,r.jsx)(s.li,{children:"总挥发性有机化合物指数"}),`
`,(0,r.jsx)(s.li,{children:"氮氧化物指数"}),`
`,(0,r.jsx)(s.li,{children:"PM1.0、PM2.5、PM4.0 和 PM10 质量浓度"}),`
`,(0,r.jsx)(s.li,{children:"PM0.5、PM1.0、PM2.5、PM4.0 和 PM10 颗粒物计数"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"central-air-monitor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#central-air-monitor",children:"#"}),"Central Air Monitor"]}),`
`,(0,r.jsx)(s.p,{children:"Central Air Monitor 提供以下测量数据："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"温度"}),`
`,(0,r.jsx)(s.li,{children:"湿度"}),`
`,(0,r.jsx)(s.li,{children:"气压"}),`
`,(0,r.jsx)(s.li,{children:"二氧化碳"}),`
`,(0,r.jsx)(s.li,{children:"总挥发性有机化合物浓度"}),`
`,(0,r.jsx)(s.li,{children:"PM2.5 和 PM10 质量浓度"}),`
`,(0,r.jsx)(s.li,{children:"PM2.5 和 PM10 颗粒物计数"}),`
`,(0,r.jsx)(s.li,{children:"气流"}),`
`,(0,r.jsx)(s.li,{children:"气流持续时间"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"该集成使用本地 轮询。Home Assistant 每分钟向设备请求一次更新数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"通信使用本地网络上未加密的 HTTP。请勿将设备的 HTTP 端口暴露到互联网上。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"未发现设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现设备",children:"#"}),"未发现设备"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确认 Home Assistant 和 HAVEN IAQ 设备连接到同一本地网络。"}),`
`,(0,r.jsx)(s.li,{children:"确认在 HAVEN 应用中已为该设备启用 Home Assistant。"}),`
`,(0,r.jsx)(s.li,{children:"确认设备运行的是受支持的固件版本。"}),`
`,(0,r.jsx)(s.li,{children:"手动添加该集成，并输入设备的主机名或 IP 地址。"}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"实体entity不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体entity不可用",children:"#"}),"实体（entity）不可用"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确认 HAVEN IAQ 设备已通电并连接到 Wi-Fi。"}),`
`,(0,r.jsx)(s.li,{children:"确认在 HAVEN 应用中仍为该设备启用 Home Assistant。"}),`
`,(0,r.jsx)(s.li,{children:"确认 Home Assistant 仍能通过其配置的主机名或 IP 地址访问该设备。"}),`
`,(0,r.jsx)(s.li,{children:"如果手动输入的 IP 地址发生更改且设备未被自动重新发现，请使用新地址移除并重新添加该集成。"}),`
`]}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhaven_iaq.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"room-air-monitor",text:"Room Air Monitor",depth:3},{id:"central-air-monitor",text:"Central Air Monitor",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现设备",text:"未发现设备",depth:3},{id:"实体entity不可用",text:"实体（entity）不可用",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"HAVEN IAQ",headingTitle:"HAVEN IAQ",frontmatter:{title:"HAVEN IAQ",ha_release:2026.11,ha_domain:"haven_iaq",ha_integration_type:"device",ha_category:["Air quality"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@krhtzoa"],ha_platforms:["sensor"],description:"在 Home Assistant 中设置 HAVEN IAQ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 HAVEN IAQ 设备的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:a})}}]);