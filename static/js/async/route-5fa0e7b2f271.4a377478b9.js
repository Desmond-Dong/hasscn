"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["39f"],{ADn(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),d=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"immich",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#immich",children:"#"}),"Immich"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成允许将 ",(0,r.jsx)(s.a,{href:"https://immich.app/",rel:"noopener noreferrer",target:"_blank",children:"Immich"})," 用户账户添加到 Home Assistant。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.p,{children:["您需要在 Immich 实例中为您的用户账户",(0,r.jsx)(s.a,{href:"https://immich.app/docs/features/command-line-interface#obtain-the-api-key",rel:"noopener noreferrer",target:"_blank",children:"获取 API 密钥"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"api-密钥权限",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-密钥权限",children:"#"}),"API 密钥权限"]}),`
`,(0,r.jsx)(s.p,{children:"创建 API 密钥时，请启用以下权限。如果没有这些权限，集成可能无法正常工作。“仅限管理员”的权限仅在您的 API 密钥属于管理员用户时可用。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"asset.download"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"asset.upload"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"asset.read"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"asset.view"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"album.read"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"albumAsset.create"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"person.read"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"server.about"})}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"server.statistics"}),"（",(0,r.jsx)(s.em,{children:"仅限管理员"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"server.storage"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"server.versionCheck"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"tag.read"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.code,{children:"user.read"})}),`
`]}),`
`,(0,r.jsx)(d.P,{type:"important",title:"Important",children:(0,r.jsxs)(s.p,{children:[`
在 Immich 服务器版本 1.138.0 之前，您的 API 密钥需要 `,(0,r.jsx)(s.code,{children:"all"})," 权限。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Immich service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=immich",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=immich",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Immich"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"URL"})}),"：您的 Immich 实例的 URL。（",(0,r.jsxs)(s.em,{children:["例如 ",(0,r.jsx)(s.code,{children:"https://immich.example.com"})]}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"API key"})}),"：用于连接您的 Immich 实例的用户账户的 API 密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Verify SSL certificate"})}),"：当使用 SSL 加密连接到您的 Immich 实例时，是否验证 SSL 证书。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据获取",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据获取",children:"#"}),"数据获取"]}),`
`,(0,r.jsx)(s.p,{children:"该集成每 60 秒轮询一次数据。"}),`
`,(0,r.jsxs)(s.h2,{id:"媒体来源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体来源",children:"#"}),"媒体来源"]}),`
`,(0,r.jsxs)(s.p,{children:["为您的 ",(0,r.jsx)(s.a,{href:"https://immich.app/",rel:"noopener noreferrer",target:"_blank",children:"Immich"})," 相册提供了",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/media_source/index.html",children:"媒体来源"}),"。它仅显示您拥有的或与您共享的资源。如果您在 Home Assistant 中有多个 Immich 集成（",(0,r.jsx)(s.em,{children:"每个 Immich 用户对应一个集成"}),"），则仅显示该特定用户的资源。资源按相册、人物和标签分组。"]}),`
`,(0,r.jsxs)(s.h3,{id:"搜索",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搜索",children:"#"}),"搜索"]}),`
`,(0,r.jsxs)(s.p,{children:["搜索不是简单的文件名搜索。它是上下文相关的，需要在您的 Immich 服务器上启用",(0,r.jsx)(s.a,{href:"https://docs.immich.app/features/searching",rel:"noopener noreferrer",target:"_blank",children:"智能搜索"}),"功能。由于它具有上下文感知能力，结果取决于您从哪里开始搜索。例如，从相册概览开始搜索将仅返回相册中的资源，而从特定人物的概览开始搜索将仅返回与该人物相关的资源。"]}),`
`,(0,r.jsxs)(s.h2,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(s.p,{children:"将创建以下传感器。其中一些需要 API 密钥具有管理员权限。"}),`


















































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"实体"}),(0,r.jsx)(s.th,{children:"描述"}),(0,r.jsx)(s.th,{children:"默认启用"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk size"})}),(0,r.jsx)(s.td,{children:"磁盘总大小"}),(0,r.jsx)(s.td,{children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk available"})}),(0,r.jsx)(s.td,{children:"磁盘可用空间"}),(0,r.jsx)(s.td,{children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk used"})}),(0,r.jsx)(s.td,{children:"磁盘已用空间"}),(0,r.jsx)(s.td,{children:"❌"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk usage"})}),(0,r.jsx)(s.td,{children:"磁盘使用率（百分比）"}),(0,r.jsx)(s.td,{children:"❌"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Photos count"})}),(0,r.jsxs)(s.td,{children:["已存储照片的数量（",(0,r.jsx)(s.em,{children:"仅限管理员"}),"）"]}),(0,r.jsx)(s.td,{children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Videos count"})}),(0,r.jsxs)(s.td,{children:["已存储视频的数量（",(0,r.jsx)(s.em,{children:"仅限管理员"}),"）"]}),(0,r.jsx)(s.td,{children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk used by photos"})}),(0,r.jsxs)(s.td,{children:["照片占用的磁盘空间（",(0,r.jsx)(s.em,{children:"仅限管理员"}),"）"]}),(0,r.jsx)(s.td,{children:"❌"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.strong,{children:"Disk used by videos"})}),(0,r.jsxs)(s.td,{children:["视频占用的磁盘空间（",(0,r.jsx)(s.em,{children:"仅限管理员"}),"）"]}),(0,r.jsx)(s.td,{children:"❌"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"更新实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新实体",children:"#"}),"更新实体"]}),`
`,(0,r.jsxs)(s.p,{children:["将创建一个更新实体，用于通知有新的 Immich 服务器版本可用（",(0,r.jsx)(s.em,{children:"需要 Immich 服务器 v1.134.0"}),"）。"]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.p,{children:["无论如何，在报告问题时，请启用",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，重启集成，并在问题再次出现时立即停止调试日志（",(0,r.jsx)(s.em,{children:"调试日志文件将自动开始下载"}),"）。此外，如果仍然可行，请同时下载",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"诊断"}),"数据。如果您已收集调试日志和诊断数据，请在问题报告中一并提供。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsx)(s.p,{children:"没有已知的限制。"}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`,(0,r.jsx)(s.p,{children:"如果 API 密钥不再使用，您可以从您的 Immich 实例中将其删除。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fimmich.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"api-密钥权限",text:"API 密钥权限",depth:3},{id:"配置",text:"配置",depth:2},{id:"数据获取",text:"数据获取",depth:2},{id:"媒体来源",text:"媒体来源",depth:2},{id:"搜索",text:"搜索",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"更新实体",text:"更新实体",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Immich",headingTitle:"Immich",frontmatter:{title:"Immich",ha_release:2025.6,ha_domain:"immich",ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@mib1185"],ha_platforms:["diagnostics","sensor","update"],description:"将 Immich 用户账户集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Immich 用户账户集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);