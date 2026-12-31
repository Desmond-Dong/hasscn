"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o16"],{Ue(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"openrgb",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#openrgb",children:"#"}),"OpenRGB"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenRGB"})," 集成 用于集成运行 ",(0,n.jsx)(s.a,{href:"https://openrgb.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenRGB"}),` 的计算机上的 RGB 灯光设备。
OpenRGB 提供了一个统一的界面，用于控制来自不同制造商的各种 RGB 灯光硬件。`]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用此集成，您需要在计算机上安装 ",(0,n.jsx)(s.strong,{children:"OpenRGB"})," 应用程序，并且 SDK 服务器正在运行。"]}),`
`,(0,n.jsx)(s.p,{children:"要启用 OpenRGB SDK 服务器："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 OpenRGB 应用程序中，转到 ",(0,n.jsx)(s.strong,{children:"SDK Server"})," 标签页。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Start Server"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["或者，为了方便起见，可以转到 ",(0,n.jsx)(s.strong,{children:"Settings"})," 标签页，勾选 ",(0,n.jsx)(s.strong,{children:"Start at Login"}),"、",(0,n.jsx)(s.strong,{children:"Start Minimized"})," 和 ",(0,n.jsx)(s.strong,{children:"Start Server"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"注意"}),"：如果您在 OpenRGB ",(0,n.jsx)(s.strong,{children:"Windows 安装程序"}),"中选择了 ",(0,n.jsx)(s.strong,{children:"Install System Service"}),"，则 SDK 服务器可能已经在运行。您可以在 Windows 的 ",(0,n.jsx)(s.strong,{children:"Services"})," 应用程序中查找 ",(0,n.jsx)(s.strong,{children:"OpenRGB"})," 服务来确认这一点。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OpenRGB hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openrgb",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=openrgb",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OpenRGB"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：运行 OpenRGB SDK 服务器的计算机的主机名或 IP 地址（例如 ",(0,n.jsx)(s.code,{children:"192.168.1.100"}),"）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：OpenRGB SDK 服务器运行的端口号（默认为 ",(0,n.jsx)(s.code,{children:"6742"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成支持任何与 OpenRGB 兼容的 RGB 设备。请参阅 ",(0,n.jsx)(s.a,{href:"https://openrgb.org/devices.html",rel:"noopener noreferrer",target:"_blank",children:"OpenRGB 支持的设备列表"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"OpenRGB 集成提供以下实体："}),`
`,(0,n.jsxs)(s.h3,{id:"灯光",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),`
`,(0,n.jsx)(s.p,{children:"对于连接到 OpenRGB 的每个 RGB 设备，集成会创建一个灯光实体，将该设备上的所有 LED 作为一个整体进行控制。"}),`
`,(0,n.jsxs)(s.h3,{id:"选择",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,n.jsx)(s.p,{children:"对于每个 OpenRGB 服务器设备，都会创建一个选择实体，用于选择在 OpenRGB 应用程序中配置的配置文件。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OpenRGB"})," 集成 轮询 ",(0,n.jsx)(s.strong,{children:"每 15 秒"}),"从 OpenRGB SDK 服务器获取一次数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"重新配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(s.p,{children:"如果您需要更新 OpenRGB SDK 服务器的连接详细信息，可以重新配置该集成："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["转到 ",(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"OpenRGB"}),"。选择三点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"根据需要更新主机名/IP 地址和端口号。"}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"然后，集成将使用新设置重新连接到 OpenRGB SDK 服务器。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 中显示的灯光状态可能并不总是反映设备的实际状态。大多数 RGB 设备不会将其状态报告给 OpenRGB，因此它会根据最后发送的命令来假定状态。如果其他应用程序控制相同的设备，则 OpenRGB（以及 Home Assistant）报告的状态可能已过时。"}),`
`,(0,n.jsx)(s.li,{children:"直接在 OpenRGB 应用程序中所做的更改可能不会立即反映在 Home Assistant 中（该集成每 15 秒轮询一次更新）。"}),`
`,(0,n.jsx)(s.li,{children:"一些 OpenRGB 功能（如按区域和按 LED 控制）尚不支持通过 Home Assistant 使用。"}),`
`,(0,n.jsxs)(s.li,{children:["配置文件选择实体无法用于确定当前处于活动状态的配置文件，因为 OpenRGB SDK 服务器",(0,n.jsx)(s.a,{href:"https://gitlab.com/CalcProgrammer1/OpenRGB/-/issues/5178",rel:"noopener noreferrer",target:"_blank",children:"目前"}),"不提供此信息。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"连接错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接错误",children:"#"}),"连接错误"]}),`
`,(0,n.jsx)(s.p,{children:"如果您遇到连接错误："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["确认 OpenRGB 应用程序中的 ",(0,n.jsx)(s.strong,{children:"OpenRGB SDK 服务器正在运行"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["确认 OpenRGB 应用程序中的 ",(0,n.jsx)(s.strong,{children:"SDK Server"})," > ",(0,n.jsx)(s.strong,{children:"Server Host"})," 已设置为 ",(0,n.jsx)(s.code,{children:"0.0.0.0"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["确认运行 OpenRGB SDK 服务器的计算机的 IP 地址与 OpenRGB 集成中配置的 ",(0,n.jsx)(s.strong,{children:"Host"})," 一致。"]}),`
`,(0,n.jsxs)(s.li,{children:["确认 ",(0,n.jsx)(s.strong,{children:"SDK Server"})," > ",(0,n.jsx)(s.strong,{children:"Server Port"})," 与 OpenRGB 集成中配置的端口一致。"]}),`
`,(0,n.jsx)(s.li,{children:"检查是否有防火墙规则可能阻止了 Home Assistant 到 OpenRGB SDK 服务器的连接。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"设备未显示",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备未显示",children:"#"}),"设备未显示"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的 RGB 设备未出现在 Home Assistant 中："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"首先确认设备已在 OpenRGB 应用程序中被检测到并正常工作。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"灯光效果不工作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光效果不工作",children:"#"}),"灯光效果不工作"]}),`
`,(0,n.jsx)(s.p,{children:"如果灯光效果不工作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"首先确认该效果/模式可以在 OpenRGB 应用程序中应用。"}),`
`]}),`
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
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fopenrgb.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"灯光",text:"灯光",depth:3},{id:"选择",text:"选择",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"连接错误",text:"连接错误",depth:3},{id:"设备未显示",text:"设备未显示",depth:3},{id:"灯光效果不工作",text:"灯光效果不工作",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OpenRGB",headingTitle:"OpenRGB",frontmatter:{title:"OpenRGB",ha_release:2025.11,ha_domain:"openrgb",ha_integration_type:"hub",ha_category:["LED strips & controllers"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@felipecrs"],ha_platforms:["light","select"],description:"有关如何在 Home Assistant 中集成 OpenRGB 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 OpenRGB 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);