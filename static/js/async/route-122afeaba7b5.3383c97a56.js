"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["75q"],{Gnd(e,r,i){i.N(r);var n=i.r("X1"),s=i.r("l");function t(e){let r={a:"a",abbr:"abbr",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...s.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"victron-remote-monitoring",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#victron-remote-monitoring",children:"#"}),"Victron Remote Monitoring"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Victron Remote Monitoring"}),"（VRM）集成 集成可将 ",(0,n.jsx)(r.a,{href:"https://www.victronenergy.com/",rel:"noopener noreferrer",target:"_blank",children:"Victron Energy"})," 的 ",(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 门户中的站点统计数据、太阳能发电和用电预测拉取到 Home Assistant 中。它提供次日、下一小时以及未来六天的发电和用电预测，还包括峰值时段预测。该集成需要至少 30 天的 VRM 历史数据才能提供预测。"]}),`
`,(0,n.jsxs)(r.h2,{id:"前提条件",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 访问令牌（请妥善保密！）。可在 VRM Portal 中的 ",(0,n.jsx)(r.strong,{children:"Preferences"})," > ",(0,n.jsx)(r.strong,{children:"Integrations"})," > ",(0,n.jsx)(r.strong,{children:"Access tokens"})," 下创建，或使用",(0,n.jsx)(r.a,{href:"https://vrm.victronenergy.com/access-tokens",rel:"noopener noreferrer",target:"_blank",children:"此链接"}),"。"]}),`
`,(0,n.jsx)(r.li,{children:"使用创建令牌的账户访问你的站点。"}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"预测要求",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预测要求",children:"#"}),"预测要求"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 安装需配备太阳能系统，且所有用电均通过逆变器或电网电表计量。"]}),`
`,(0,n.jsx)(r.li,{children:"在预测出现之前，VRM 中需有至少 30 天的数据。"}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:[`:::important
你的 `,(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 访问令牌可完全访问你的 VRM 门户，包括系统控制和数据检索。请像对待密码一样对待它："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"不要分享它。"}),`
`,(0,n.jsx)(r.li,{children:`如怀疑泄露，请立即更换。
:::`}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Victron Remote Monitoring service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_remote_monitoring",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=victron_remote_monitoring",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Victron Remote Monitoring"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"设置说明",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置说明",children:"#"}),"设置说明"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["出现提示时，粘贴你的 ",(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 访问令牌。"]}),`
`,(0,n.jsx)(r.li,{children:"验证通过后，该集成会自动获取该令牌可访问的站点列表。"}),`
`,(0,n.jsx)(r.li,{children:"从下拉菜单中选择你的站点并完成设置。"}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"数据更新",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 集成每 60 分钟从 VRM API 获取一次新数据。"]}),`
`,(0,n.jsxs)(r.h2,{id:"传感器实体",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器实体",children:"#"}),"传感器实体"]}),`
`,(0,n.jsxs)(r.h3,{id:"太阳能发电预测",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#太阳能发电预测",children:"#"}),"太阳能发电预测"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"预计发电量 — 昨天"}),`
`,(0,n.jsx)(r.li,{children:"预计发电量 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"剩余发电量 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"预计发电量 — 明天"}),`
`,(0,n.jsx)(r.li,{children:"发电量 — 当前小时"}),`
`,(0,n.jsx)(r.li,{children:"发电量 — 下一小时"}),`
`,(0,n.jsx)(r.li,{children:"峰值发电时间 — 昨天"}),`
`,(0,n.jsx)(r.li,{children:"峰值发电时间 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"峰值发电时间 — 明天"}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"用电预测",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用电预测",children:"#"}),"用电预测"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"预计用电量 — 昨天"}),`
`,(0,n.jsx)(r.li,{children:"预计用电量 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"剩余用电量 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"预计用电量 — 明天"}),`
`,(0,n.jsx)(r.li,{children:"用电量 — 当前小时"}),`
`,(0,n.jsx)(r.li,{children:"用电量 — 下一小时"}),`
`,(0,n.jsx)(r.li,{children:"峰值用电时间 — 昨天"}),`
`,(0,n.jsx)(r.li,{children:"峰值用电时间 — 今天"}),`
`,(0,n.jsx)(r.li,{children:"峰值用电时间 — 明天"}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"将-victron-remote-monitoring-添加到能源仪表盘",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-victron-remote-monitoring-添加到能源仪表盘",children:"#"}),"将 Victron Remote Monitoring 添加到能源仪表盘"]}),`
`,(0,n.jsxs)(r.p,{children:["太阳能发电预测可以添加到内置的",(0,n.jsx)(r.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"中，以便在查看实际能源数据的同时直观地了解预期的太阳能发电量。"]}),`
`,(0,n.jsxs)(r.h3,{id:"前提条件-1",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`你必须先将太阳能电池板添加到能源仪表盘。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["如果尚未添加，请按照",(0,n.jsx)(r.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘文档"}),"中的说明添加你的太阳能电池板。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"将-victron-remote-monitoring-添加到能源仪表盘-1",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-victron-remote-monitoring-添加到能源仪表盘-1",children:"#"}),"将 Victron Remote Monitoring 添加到能源仪表盘"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["在 ",(0,n.jsx)(r.strong,{children:"Solar panels"})," 部分中，选择你的太阳能电池板。"]}),`
`,(0,n.jsxs)(r.li,{children:["在 ",(0,n.jsx)(r.strong,{children:"Solar production forecast"})," 下，选择你的 Victron Remote Monitoring 安装。"]}),`
`,(0,n.jsxs)(r.li,{children:["选择 ",(0,n.jsx)(r.strong,{children:"Save"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"无需其他参数。该集成会从你的 VRM 数据中获取预测。"}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:"结果"}),"：预测现在将显示在能源仪表盘的太阳能发电图表中。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"故障排除",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(r.h3,{id:"无法完成身份验证",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法完成身份验证",children:"#"}),"无法完成身份验证"]}),`
`,(0,n.jsxs)(r.h4,{id:"症状invalid-authentication",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状invalid-authentication",children:"#"}),"症状：“Invalid authentication”"]}),`
`,(0,n.jsxs)(r.h4,{id:"描述",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(r.p,{children:"这通常意味着所使用的令牌无效或已过期。"}),`
`,(0,n.jsxs)(r.h4,{id:"解决方法",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(r.p,{children:["确认你使用的是正确的 ",(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 账户登录，然后尝试以下步骤："]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["登录 VRM 门户，在 ",(0,n.jsx)(r.strong,{children:"Preferences"})," > ",(0,n.jsx)(r.strong,{children:"Integrations"})," > ",(0,n.jsx)(r.strong,{children:"Access tokens"})," 下（或使用",(0,n.jsx)(r.a,{href:"https://vrm.victronenergy.com/access-tokens",rel:"noopener noreferrer",target:"_blank",children:"此链接"}),"），删除当前令牌（如果存在）。"]}),`
`,(0,n.jsxs)(r.li,{children:["在同一页面选择 ",(0,n.jsx)(r.strong,{children:"Add"})," 生成新令牌，输入令牌名称，将过期日期留空，然后选择 ",(0,n.jsx)(r.strong,{children:"Create token"}),"。"]}),`
`,(0,n.jsx)(r.li,{children:"将新生成的令牌复制并粘贴到 Home Assistant 中，然后按照设置说明操作。"}),`
`]}),`
`,(0,n.jsxs)(r.h3,{id:"设置期间未列出任何站点",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置期间未列出任何站点",children:"#"}),"设置期间未列出任何站点"]}),`
`,(0,n.jsxs)(r.h4,{id:"症状下拉菜单为空no-sites-found-for-this-account-或-site-id-not-found-please-check-the-id-and-try-again",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状下拉菜单为空no-sites-found-for-this-account-或-site-id-not-found-please-check-the-id-and-try-again",children:"#"}),"症状：下拉菜单为空、“No sites found for this account” 或 “Site ID not found. Please check the ID and try again.”"]}),`
`,(0,n.jsxs)(r.h4,{id:"描述-1",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(r.p,{children:"该集成找不到与你的账户关联的任何站点或安装。"}),`
`,(0,n.jsxs)(r.h4,{id:"解决方法-1",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(r.p,{children:["确认你使用的是正确的 ",(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," 账户登录，并且你有权访问所需的站点或安装。"]}),`
`,(0,n.jsxs)(r.h3,{id:"找不到传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#找不到传感器",children:"#"}),"找不到传感器"]}),`
`,(0,n.jsxs)(r.h4,{id:"症状传感器不可用或缺失",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状传感器不可用或缺失",children:"#"}),"症状：传感器不可用或缺失"]}),`
`,(0,n.jsxs)(r.h4,{id:"描述-2",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(r.p,{children:"该集成无法获取预测数据。"}),`
`,(0,n.jsxs)(r.h4,{id:"解决方法-2",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["检查日志以及 ",(0,n.jsx)(r.strong,{children:"Settings"})," > ",(0,n.jsx)(r.strong,{children:"Devices & services"})," 页面是否有任何错误。"]}),`
`,(0,n.jsx)(r.li,{children:"检查你是否仍有权限访问所需的站点或安装。"}),`
`,(0,n.jsxs)(r.li,{children:["如果你重置或刚刚设置了 ",(0,n.jsx)(r.abbr,{title:"Victron Remote Monitoring",children:"VRM"})," Forecasts，数据可能需要长达 30 天才会出现。"]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"移除集成",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(r.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"设备"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集线器"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"服务"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["要确认，请选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(r.strong,{children:"移除"}),"或",(0,n.jsx)(r.strong,{children:"保留"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["删除集成后，前往 VRM Portal 中的 ",(0,n.jsx)(r.strong,{children:"Preferences"})," > ",(0,n.jsx)(r.strong,{children:"Integrations"})," > ",(0,n.jsx)(r.strong,{children:"Access tokens"}),"，或使用",(0,n.jsx)(r.a,{href:"https://vrm.victronenergy.com/access-tokens",rel:"noopener noreferrer",target:"_blank",children:"此链接"}),"移除该令牌。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvictron_remote_monitoring.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"预测要求",text:"预测要求",depth:3},{id:"配置",text:"配置",depth:2},{id:"设置说明",text:"设置说明",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"传感器实体",text:"传感器实体",depth:2},{id:"太阳能发电预测",text:"太阳能发电预测",depth:3},{id:"用电预测",text:"用电预测",depth:3},{id:"将-victron-remote-monitoring-添加到能源仪表盘",text:"将 Victron Remote Monitoring 添加到能源仪表盘",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"将-victron-remote-monitoring-添加到能源仪表盘-1",text:"将 Victron Remote Monitoring 添加到能源仪表盘",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"无法完成身份验证",text:"无法完成身份验证",depth:3},{id:"症状invalid-authentication",text:"症状：“Invalid authentication”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"设置期间未列出任何站点",text:"设置期间未列出任何站点",depth:3},{id:"症状下拉菜单为空no-sites-found-for-this-account-或-site-id-not-found-please-check-the-id-and-try-again",text:"症状：下拉菜单为空、“No sites found for this account” 或 “Site ID not found. Please check the ID and try again.”",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"找不到传感器",text:"找不到传感器",depth:3},{id:"症状传感器不可用或缺失",text:"症状：传感器不可用或缺失",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Victron Remote Monitoring",headingTitle:"Victron Remote Monitoring",frontmatter:{title:"Victron Remote Monitoring",ha_release:2025.1,ha_domain:"victron_remote_monitoring",related:[{url:"https://vrm.victronenergy.com/"},{title:"Victron VRM Portal"},{url:"https://vrm-api-docs.victronenergy.com/#/"},{title:"VRM JSON API v2 documentation"},{url:"https://www.victronenergy.com/media/pg/VRM_Portal_manual/en/introduction.html"},{title:"VRM Portal manual"}],ha_integration_type:"service",ha_category:["Solar & batteries"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@AndyTempel"],ha_platforms:["sensor"],description:"将 Victron Remote Monitoring 平台接入 Home Assistant 的实现说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Victron Remote Monitoring 平台接入 Home Assistant 的实现说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(r,{},{default:d})}}]);