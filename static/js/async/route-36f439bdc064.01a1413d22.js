"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wxf"],{oJ0(e,s,r){r.N(s);var n=r.r("X1"),t=r.r("l"),i=r.r("A");function a(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"sentry",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sentry",children:"#"}),"Sentry"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Sentry"})," 集成 将 Home Assistant 连接到 ",(0,n.jsx)(s.a,{href:"https://sentry.io/",rel:"noopener noreferrer",target:"_blank",children:"Sentry"}),"，这是一项可云端托管或自行托管的错误跟踪服务。它会捕获已记录的错误和未处理的异常，并将其发送到您的 Sentry 实例，您可以在其中浏览、搜索这些错误并接收警报。"]}),`
`,(0,n.jsx)(s.p,{children:"如果您开发自定义集成，或者希望深入了解 Home Assistant 实例内部发生的错误，这将非常有用。Sentry 会对重复的错误进行分组，显示堆栈跟踪，并可以在出现新问题时通知您，因此您无需手动查看日志。"}),`
`,(0,n.jsx)(i.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
免费的 Sentry 账户每月包含 5000 个事件。根据 Home Assistant 发送的事件数量，您可能需要升级 Sentry 账户，或者接受一段时间内没有数据从 Home Assistant 流向 Sentry。`})}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["您需要一个 Sentry 账户和一个 ",(0,n.jsx)(s.abbr,{title:"Data Source Name",children:"DSN"}),"（数据源名称）。DSN 告诉 Home Assistant 应将错误事件发送到哪里。"]}),`
`,(0,n.jsx)(s.p,{children:"获取 DSN 的方法："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"Projects"}),"（项目）。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create project"}),"（创建项目）。"]}),`
`,(0,n.jsxs)(s.li,{children:["填写 ",(0,n.jsx)(s.strong,{children:"Give your project a name"}),"（为项目命名）字段，分配一个团队，然后选择 ",(0,n.jsx)(s.strong,{children:"Create project"}),"（创建项目）。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择页面顶部的 ",(0,n.jsx)(s.strong,{children:"Get your DSN"}),"（获取您的 DSN）链接。您的 DSN 类似于 ",(0,n.jsx)(s.code,{children:"https://examplePublicKey@o0.ingest.sentry.io/0"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Sentry service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sentry",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=sentry",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Sentry"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Sentry DSN"})}),"：您的 Sentry 项目的数据源名称（DSN）。它告诉 Home Assistant 应将错误事件发送到哪里。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,n.jsxs)(s.p,{children:["设置完成后，您可以微调 Home Assistant 发送到 Sentry 的内容。前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Sentry"})," 集成，然后选择齿轮图标 [mdi:cog-outline]（",(0,n.jsx)(s.strong,{children:"Configure"}),"，配置）。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"The log level Sentry will register an event for"}),"（Sentry 将为其注册事件的日志级别）：创建 Sentry 事件的最低日志级别。默认为 ",(0,n.jsx)(s.strong,{children:"error"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"The log level Sentry will record events as breadcrumbs for"}),"（Sentry 将记录为面包屑的日志级别）：记录为面包屑（breadcrumb）的最低日志级别，面包屑会添加事件发生前的上下文。默认为 ",(0,n.jsx)(s.strong,{children:"warning"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Optional name of the environment"}),"（可选的环境名称）：用于在 Sentry 中区分事件的标签，例如 ",(0,n.jsx)(s.code,{children:"production"})," 或 ",(0,n.jsx)(s.code,{children:"development"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Send handled events"}),"（发送已处理的事件）：同时发送 Home Assistant 已捕获并处理的错误。默认关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Send events from custom components"}),"（发送来自自定义组件的事件）：包括源自自定义集成的错误。默认关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Send events from third-party packages"}),"（发送来自第三方软件包的事件）：包括源自第三方 Python 软件包的错误。默认关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Enable performance tracing"}),"（启用性能跟踪）：向 Sentry 发送性能跟踪数据。默认关闭。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Tracing sample rate"}),"（跟踪采样率）：启用跟踪时发送的跟踪比例，介于 0.0 和 1.0 之间（1.0 表示全部发送）。默认为 1.0。"]}),`
`]}),`
`,(0,n.jsx)(i.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
更改这些选项后，请重启 Home Assistant 以使其生效。`})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"Sentry 集成不会添加任何 实体。设置完成后，它会在后台运行，并在错误和未处理的异常发生时将其转发到您的 Sentry 实例。每个事件都会附带有关您安装环境的上下文信息（例如正在使用的集成），以帮助调试。"}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"Sentry 不会轮询数据。Home Assistant 会在错误发生时将事件发送到您的 Sentry 实例。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsentry.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Sentry",headingTitle:"Sentry",frontmatter:{title:"Sentry",ha_release:.104,ha_domain:"sentry",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@dcramer","@frenck"],description:"将错误记录到 Sentry。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将错误记录到 Sentry。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);