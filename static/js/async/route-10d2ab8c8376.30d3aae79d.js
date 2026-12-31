"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["j7v"],{tm(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"upnpigd",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#upnpigd",children:"#"}),"UPnP/IGD"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"UPnP/IGD"})," 集成 集成让您可以从路由器收集网络统计数据，例如流入/流出的字节数和数据包数、运行时间、WAN IP 地址以及 WAN 连接状态。这些信息由 ",(0,r.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Universal_Plug_and_Play",rel:"noopener noreferrer",target:"_blank",children:"UPnP"}),"/",(0,r.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Internet_Gateway_Device_Protocol",rel:"noopener noreferrer",target:"_blank",children:"Internet Gateway Device (IGD) Protocol"})," 提供（前提是您的路由器已启用该功能）。"]}),`
`,(0,r.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"二进制传感器（Binary Sensor）"})," - 检测路由器是否连接到 WAN。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器（Sensor）"})," - 允许您从路由器获取网络统计数据，例如流入/流出的字节数和数据包数、运行时间、状态和 IP。运行时间传感器只有在路由器支持时才会显示。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"要使此 集成 正常工作，需要在路由器上启用 UPnP 或 NAT-PMP。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 UPnP/IGD device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=upnp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=upnp",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"UPnP/IGD"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"强制轮询数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#强制轮询数据",children:"#"}),"强制轮询数据"]}),`
`,(0,r.jsx)(s.p,{children:"某些 UPnP/IGD 设备的 UPnP 实现有缺陷，会提供无效数据或根本不提供数据。我们提供了一个配置选项，可以回退为对所有传感器数据进行轮询。当您发现某些本应正常工作的传感器未正常工作时，请尝试此选项。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"流量计数器未正确处理翻转",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#流量计数器未正确处理翻转",children:"#"}),"流量计数器未正确处理翻转"]}),`
`,(0,r.jsxs)(s.p,{children:["路由器会持续记录通过它们的数据总量。该总量存储在一个具有最大值的计数器中。一旦总量达到该最大值，计数器就会归零并重新开始计数。这种重置称为_翻转（rollover）_。",(0,r.jsx)(s.strong,{children:"下载速度"}),"、",(0,r.jsx)(s.strong,{children:"上传速度"}),"、",(0,r.jsx)(s.strong,{children:"数据包下载速度"}),"和",(0,r.jsx)(s.strong,{children:"数据包上传速度"}),"传感器会对此进行校正，以便在计数器翻转时速度仍保持准确。"]}),`
`,(0,r.jsxs)(s.p,{children:["有些路由器不能正确报告这些计数器，校正可能会出错，导致突然出现较大的峰值。如果您看到这些峰值，请切换到跳过校正的对应传感器，它们在检测到翻转时会报告 ",(0,r.jsx)(s.code,{children:"unavailable"}),"："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"下载速度（无翻转处理）"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"上传速度（无翻转处理）"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"数据包下载速度（无翻转处理）"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"数据包上传速度（无翻转处理）"})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["这些传感器",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。您可以在集成的设备页面中启用它们，并可选择禁用原始的速度传感器。"]}),`
`,(0,r.jsxs)(s.h3,{id:"调试集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试集成",children:"#"}),"调试集成"]}),`
`,(0,r.jsx)(s.p,{children:"如果您在使用此 集成 时遇到问题，可以在日志中添加调试输出。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.upnp"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    async_upnp_client"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    async_upnp_client.traffic"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" error"})]})]})})}),`
`,(0,r.jsx)(s.p,{children:"在创建 issue 时，请附上（相关的）日志。任何敏感信息（如 IP 地址）都可以进行模糊处理。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fupnp.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"强制轮询数据",text:"强制轮询数据",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"流量计数器未正确处理翻转",text:"流量计数器未正确处理翻转",depth:3},{id:"调试集成",text:"调试集成",depth:3}],title:"UPnP/IGD",headingTitle:"UPnP/IGD",frontmatter:{title:"UPnP/IGD",ha_release:.18,ha_domain:"upnp",ha_integration_type:"device",ha_category:["Routers & network"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@StevenLooman"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"适用于 Home Assistant 的 Internet Gateway Device (IGD) 协议。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"适用于 Home Assistant 的 Internet Gateway Device (IGD) 协议。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:a})}}]);