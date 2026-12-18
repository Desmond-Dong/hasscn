"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uz"],{dQb(e,s,r){r.N(s);var i=r.r("X1"),a=r.r("l");function n(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"karakeep",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#karakeep",children:"#"}),"Karakeep"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Karakeep"})," 集成 允许您将 ",(0,i.jsx)(s.a,{href:"https://karakeep.app/",rel:"noopener noreferrer",target:"_blank",children:"Karakeep"})," 实例连接到 Home Assistant，并监控书签统计信息。"]}),`
`,(0,i.jsx)(s.p,{children:"Karakeep 是一项可自托管的书签和稍后阅读服务，用于保存、整理和标记链接、笔记、图片及其他内容。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"要使用此集成，您需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"一个 Home Assistant 可以访问的、正在运行的 Karakeep 实例。"}),`
`,(0,i.jsx)(s.li,{children:"一个 Karakeep API 密钥。"}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"创建 API 密钥"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"登录您的 Karakeep 实例。"}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.strong,{children:"Settings"}),"（设置）> ",(0,i.jsx)(s.strong,{children:"API Keys"}),"（API 密钥）。"]}),`
`,(0,i.jsx)(s.li,{children:"创建一个新的 API 密钥。"}),`
`,(0,i.jsxs)(s.li,{children:["如果您的 Karakeep 实例版本为 ",(0,i.jsx)(s.code,{children:"0.32.0"})," 或更高，并且使用了细粒度权限范围（scope），请为该 API 密钥授予 ",(0,i.jsx)(s.strong,{children:"User account"}),"（用户账户）> ",(0,i.jsx)(s.strong,{children:"read"}),"（读取）权限范围。"]}),`
`,(0,i.jsx)(s.li,{children:"复制该 API 密钥，并在 Home Assistant 的设置过程中使用它。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Karakeep service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=karakeep",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=karakeep",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Karakeep"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"URL"})}),"：您的 Karakeep 实例的 URL，例如 ",(0,i.jsx)(s.code,{children:"https://karakeep.example.com"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"API key"})}),"：用于连接到您的实例的 Karakeep API 密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Verify SSL certificate"})}),"：是否验证您的 Karakeep 实例的 SSL 证书。如果您的实例使用自签名证书，请禁用此选项。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.p,{children:["Karakeep 集成为账户统计信息提供传感器。当您的实例运行 ",(0,i.jsx)(s.code,{children:"0.29.0"})," 或更高版本时，Karakeep 服务器版本会显示在该集成的设备页面上。"]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"对于每个配置项，该集成会创建以下 传感器："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Bookmarks"}),"（书签）：Karakeep 中的书签数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Favorites"}),"（收藏）：收藏书签的数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Archived"}),"（已归档）：已归档项目的数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Highlights"}),"（高亮）：高亮标注的数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Lists"}),"（列表）：列表的数量。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Tags"}),"（标签）：标签的数量。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"Karakeep 集成每 5 分钟通过 轮询 从您的 Karakeep 实例获取统计信息。"}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接到-karakeep",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到-karakeep",children:"#"}),"无法连接到 Karakeep"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状无法连接",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接",children:"#"}),"症状：“无法连接”"]}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，Home Assistant 无法访问 Karakeep 实例。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["确保 URL 包含 ",(0,i.jsx)(s.code,{children:"http://"})," 或 ",(0,i.jsx)(s.code,{children:"https://"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"确保 Home Assistant 可以通过网络访问 Karakeep 实例。"}),`
`,(0,i.jsx)(s.li,{children:"检查是否有反向代理、防火墙或 TLS 证书问题阻止了 Home Assistant 的访问。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"设置过程中身份验证失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置过程中身份验证失败",children:"#"}),"设置过程中身份验证失败"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状身份验证无效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状身份验证无效",children:"#"}),"症状：“身份验证无效”"]}),`
`,(0,i.jsx)(s.p,{children:"在设置过程中，Home Assistant 报告所提供的 API 密钥无效。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"请确认 API 密钥已正确复制，并且在 Karakeep 中仍然有效。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,i.jsx)(s.p,{children:"如果您不再使用该 API 密钥，可以将其从您的 Karakeep 实例中删除。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkarakeep.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到-karakeep",text:"无法连接到 Karakeep",depth:3},{id:"症状无法连接",text:"症状：“无法连接”",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"设置过程中身份验证失败",text:"设置过程中身份验证失败",depth:3},{id:"症状身份验证无效",text:"症状：“身份验证无效”",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Karakeep",headingTitle:"Karakeep",frontmatter:{title:"Karakeep",ha_release:2026.8,ha_domain:"karakeep",related:[{url:"https://karakeep.app/"},{title:"Karakeep"},{url:"https://docs.karakeep.app/"},{title:"Karakeep 文档"}],ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@sli-cka"],ha_platforms:["sensor"],description:"将 Karakeep 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Karakeep 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);