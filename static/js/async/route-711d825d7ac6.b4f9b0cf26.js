"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sw6"],{YN8(s,e,r){r.N(e);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"lastfm",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lastfm",children:"#"}),"Last.fm"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.strong,{children:"Last.fm"})," 集成 让你可以监控 ",(0,t.jsx)(e.a,{href:"https://www.last.fm/",rel:"noopener noreferrer",target:"_blank",children:"Last.fm"})," 用户的收听活动。它会为你添加的每个用户创建一个传感器，显示他们当前是否正在 scrobbling 以及正在收听什么。"]}),`
`,(0,t.jsxs)(e.h2,{id:"前提条件",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["一个 ",(0,t.jsx)(e.a,{href:"https://www.last.fm/",rel:"noopener noreferrer",target:"_blank",children:"Last.fm"})," 账户。"]}),`
`,(0,t.jsxs)(e.li,{children:["一个 Last.fm API 密钥。你可以在 Last.fm 网站上注册一个 ",(0,t.jsx)(e.a,{href:"https://www.last.fm/api/account/create",rel:"noopener noreferrer",target:"_blank",children:"API 账户"})," 来创建。该页面上显示的 API secret 仅在需要读取 Last.fm 隐私设置中隐藏的收听信息时才需要。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Last.fm service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lastfm",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["转到 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:[`在右下角，选择
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lastfm",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Last.fm"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"API key"})}),"：来自你的 Last.fm API 账户的 API 密钥。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"API secret"})}),"：可选。你的 Last.fm API 账户的 API secret。用于读取 Last.fm 隐私设置中隐藏的收听信息。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"Last.fm username"})}),"：你的 Last.fm 用户名。这是该集成的主用户，并用于在下一步中查找你的好友列表。"]}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"输入 API 密钥和 Last.fm 用户名后，系统会要求你选择要跟踪的其他 Last.fm 用户。为方便起见，会显示你的好友列表，但你也可以手动输入任何 Last.fm 用户名。"}),`
`,(0,t.jsxs)(e.p,{children:["如果你提供了 API secret，下一步会要求你使用 Last.fm 账户授权 Home Assistant。打开显示的链接，在 Last.fm 上选择 ",(0,t.jsx)(e.strong,{children:"Authorize"}),"，一旦检测到授权完成，设置将自动继续。"]}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsxs)(e.p,{children:[`
Last.fm 只与授权该集成的账户共享隐藏的收听数据。如果你在 `,(0,t.jsx)(e.a,{href:"https://www.last.fm/settings/privacy",rel:"noopener noreferrer",target:"_blank",children:"Last.fm 隐私设置"})," 中隐藏了最近的收听信息，请使用你想跟踪的同一账户进行授权。否则，传感器状态（当前播放曲目）和 ",(0,t.jsx)(e.code,{children:"last_played"})," 属性将不可用。"]})}),`
`,(0,t.jsxs)(e.h2,{id:"配置选项",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,t.jsxs)(e.p,{children:["要在设置完成后添加或移除被跟踪的用户，请前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择 ",(0,t.jsx)(e.strong,{children:"Last.fm"})," 集成，然后选择 ",(0,t.jsx)(e.strong,{children:"Configure"}),"。"]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"Last.fm usernames"})}),"：要跟踪的 Last.fm 用户。你可以从好友列表中选择，或手动输入用户名。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"重新配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,t.jsx)(e.p,{children:"要为现有的 Last.fm 集成启用身份验证，或更改 API 密钥或 secret："}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,t.jsx)(e.strong,{children:"Last.fm"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["选择条目旁边的三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,t.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["输入 ",(0,t.jsx)(e.strong,{children:"API key"}),"，打开 ",(0,t.jsx)(e.strong,{children:"Enable authenticated access"}),"，并输入 ",(0,t.jsx)(e.strong,{children:"API secret"}),"。将 secret 留空以保留现有的 secret。如果你更改了 API 密钥，则必须输入匹配的 secret。"]}),`
`,(0,t.jsx)(e.li,{children:"在收到提示时，在 Last.fm 上授权 Home Assistant。"}),`
`]}),`
`,(0,t.jsxs)(e.p,{children:["关闭 ",(0,t.jsx)(e.strong,{children:"Enable authenticated access"})," 将删除已保存的凭据，隐藏的收听信息将不再可读。"]}),`
`,(0,t.jsxs)(e.h2,{id:"支持的功能",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,t.jsxs)(e.h3,{id:"传感器",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,t.jsx)(e.p,{children:"该集成为每个被跟踪的 Last.fm 用户创建一个传感器。"}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:"状态"}),"：当前播放的曲目，格式为“Artist - Title”。当用户没有在收听时，状态为“Not Scrobbling”。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:"实体图片"}),"：用户的 Last.fm 头像。"]}),`
`]}),`
`,(0,t.jsx)(e.p,{children:"每个传感器还提供以下属性："}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"last_played"})}),"：用户最后一次 scrobble 的曲目，格式为“Artist - Title”。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"play_count"})}),"：用户在 Last.fm 上 scrobble 的曲目总数。"]}),`
`,(0,t.jsxs)(e.li,{children:[(0,t.jsx)(e.strong,{children:(0,t.jsx)(e.code,{children:"top_played"})}),"：用户播放次数最多的曲目，格式为“Artist - Title”。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"数据更新",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,t.jsx)(e.p,{children:"该集成每 30 秒向 Last.fm 轮询 一次以获取更新的收听数据。"}),`
`,(0,t.jsxs)(e.h2,{id:"故障排除",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"Home Assistant 要求你重新授权 Last.fm"}),`
`,(0,t.jsxs)(e.h3,{id:"症状你的-lastfm-账户需要重新授权",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状你的-lastfm-账户需要重新授权",children:"#"}),"症状：“你的 Last.fm 账户需要重新授权”"]}),`
`,(0,t.jsxs)(e.p,{children:["Last.fm 集成显示在 ",(0,t.jsx)(e.strong,{children:"Attention required"})," 下方。"]}),`
`,(0,t.jsxs)(e.h4,{id:"描述",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,t.jsx)(e.p,{children:"Last.fm 拒绝了已保存的授权，例如，因为访问权限已被撤销。"}),`
`,(0,t.jsxs)(e.h4,{id:"解决方法",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["在 ",(0,t.jsx)(e.strong,{children:"Attention required"})," 下方，在 ",(0,t.jsx)(e.strong,{children:"Last.fm"})," 卡片上选择 ",(0,t.jsx)(e.strong,{children:"Reconfigure"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["选择 ",(0,t.jsx)(e.strong,{children:"Submit"}),"，并在 Last.fm 上授权 Home Assistant。请使用你作为 ",(0,t.jsx)(e.strong,{children:"Last.fm username"})," 输入的账户。"]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"移除集成",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,t.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,t.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,t.jsxs)(e.ol,{children:[`
`,(0,t.jsxs)(e.li,{children:["前往 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,t.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,t.jsx)(e.strong,{children:"删除"}),`。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:(0,t.jsx)(e.strong,{children:"设备"})}),`
`,(0,t.jsx)(e.li,{children:(0,t.jsx)(e.strong,{children:"集线器"})}),`
`,(0,t.jsx)(e.li,{children:(0,t.jsx)(e.strong,{children:"服务"})}),`
`,(0,t.jsx)(e.li,{children:(0,t.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:["要确认，请选择",(0,t.jsx)(e.strong,{children:"删除"}),`。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,t.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,t.jsx)(e.strong,{children:"移除"}),"或",(0,t.jsx)(e.strong,{children:"保留"}),`。
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,t.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(a,{...s})}):a(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flastfm.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状你的-lastfm-账户需要重新授权",text:"症状：“你的 Last.fm 账户需要重新授权”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Last.fm",headingTitle:"Last.fm",frontmatter:{title:"Last.fm",ha_release:.2,ha_domain:"lastfm",ha_integration_type:"service",ha_category:["Music & radio services"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["diagnostics","sensor"],description:"将 Last.fm 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Last.fm 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:h})}}]);