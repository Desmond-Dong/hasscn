"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nic"],{Wx(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l");function t(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"nintendo-switch-parental-controls",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nintendo-switch-parental-controls",children:"#"}),"Nintendo Switch parental controls"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Nintendo Switch Parental Controls"})," 集成 与 Nintendo Switch Parental Controls 服务集成，让家长能够监控和控制孩子的屏幕使用时间。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"Nintendo Switch Parental Controls 移动应用支持的设备均受此集成支持。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["要使用 Nintendo Switch Parental Controls 集成，您必须获取 Nintendo 账户的身份验证令牌。此过程必须在",(0,i.jsx)(s.strong,{children:"未安装"}),"官方 Nintendo Switch Parental Controls 移动应用的设备上进行。该集成需要拦截身份验证流程，而这一流程通常由应用自动处理。"]}),`
`,(0,i.jsx)(s.p,{children:"您需要："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您的 Nintendo 账户凭据。"}),`
`,(0,i.jsx)(s.li,{children:"一台未安装官方应用的电脑或移动设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 界面中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择",(0,i.jsx)(s.strong,{children:"添加集成"}),"，然后搜索 ",(0,i.jsx)(s.strong,{children:"Nintendo Switch Parental Controls"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["系统将提示您提供",(0,i.jsx)(s.strong,{children:"访问令牌（Access token）"}),"。选择对话框描述中提供的链接。此链接对您的设置会话是唯一的。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"将打开一个新的浏览器标签页。使用您的凭据登录 Nintendo 账户。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["登录成功后，您将看到",(0,i.jsx)(s.strong,{children:"关联外部账户（Linking an External Account）"}),"页面。对于您想要关联的 Nintendo 账户，右键点击红色的",(0,i.jsx)(s.strong,{children:"选择此人（Select this person）"}),"按钮，然后选择",(0,i.jsx)(s.strong,{children:"复制链接（Copy Link）"}),"（或",(0,i.jsx)(s.strong,{children:"复制链接地址（Copy Link Address）"})," / ",(0,i.jsx)(s.strong,{children:"复制 URL（Copy URL）"}),"，具体取决于您的浏览器）。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"重要提示"}),"：不要直接点击该按钮，否则会导致页面跳转，使您无法获取所需的令牌。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["复制的链接格式应类似于 ",(0,i.jsx)(s.code,{children:"npf54789befxxxxxxxx://auth#session_token_code={redacted}&state={redacted}&session_state={redacted}"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"关闭 Nintendo 账户的浏览器标签页。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["将复制的完整链接（整个字符串）粘贴到 Home Assistant 配置对话框的",(0,i.jsx)(s.strong,{children:"访问令牌（Access Token）"}),"字段中。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"配置流程随后会显示更多选项。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择",(0,i.jsx)(s.strong,{children:"提交"}),"以完成设置。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Nintendo Switch Parental Controls"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(s.h4,{id:"数字number",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"今日最长屏幕使用时间（Max screentime today）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：今天允许的最大屏幕使用时间，如需不限时，请设置为 ",(0,i.jsx)(s.code,{children:"-1"}),"。将其设置为 ",(0,i.jsx)(s.code,{children:"0"})," 并打开",(0,i.jsx)(s.strong,{children:"暂停软件（Suspend software）"}),"开关，即可“锁定”您的 Nintendo Switch。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"选择select",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"限制模式（Restriction mode）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：控制是每天应用相同的屏幕使用时间限制，还是一周中的每一天都有各自独立的限制。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器sensor",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"已用屏幕使用时间（Used screen time）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：给定设备当前已使用的屏幕使用时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"计量单位"}),"：",(0,i.jsx)(s.code,{children:"minutes"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备类别"}),"：",(0,i.jsx)(s.code,{children:"duration"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"剩余时间（Time remaining）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：设备的剩余总时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"计量单位"}),"：",(0,i.jsx)(s.code,{children:"minutes"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备类别"}),"：",(0,i.jsx)(s.code,{children:"duration"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"上次同步（Last synced）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：Switch 上次从 Nintendo 应用家长控制设置的时间。在您更改限制、就寝时间或奖励时间后，一旦此传感器的时间超过更改时间，Switch 即已应用新设置。Switch 仅在联网时才会同步。这是一个诊断类传感器。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"设备类别"}),"：",(0,i.jsx)(s.code,{children:"timestamp"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"开关switch",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"暂停软件（Suspend software）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：启用后，当到达就寝闹钟时间或超过最大屏幕使用时间时，将自动暂停正在运行的软件。关闭此开关可让软件在这些限制之后继续运行。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"时间time",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间time",children:"#"}),"时间（Time）"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"就寝闹钟（Bedtime alarm）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：为给定设备设置的就寝时间，到达此时间时，Switch 可以“锁定”或在左上角显示提醒。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"就寝结束时间（Bedtime end time）"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：就寝限制应结束的时间。设置为 00:00 可禁用。就寝结束时间接受 05:00 至 09:00 之间的值。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成每 60 秒轮询一次 Nintendo 的服务器。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成目前尚未提供移动应用中的全部功能，后续更新将会扩展。"}),`
`,(0,i.jsx)(s.li,{children:"需要云连接，因为无法与您的 Switch 建立本地连接。"}),`
`,(0,i.jsx)(s.li,{children:"奖励时间的取值范围由 Nintendo 设定，因此无法更改。"}),`
`,(0,i.jsx)(s.li,{children:"更改 PIN 码时，Nintendo 会自动向您发送一封电子邮件。该集成无法禁用此邮件，但邮件中不包含 PIN 码本身。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"home-assistant-中的数据未更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-中的数据未更新",children:"#"}),"Home Assistant 中的数据未更新"]}),`
`,(0,i.jsx)(s.p,{children:"请确保 Switch 可以访问互联网，否则使用数据将不会发送到 Nintendo。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnintendo_parental_controls.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"数字number",text:"数字（Number）",depth:4},{id:"选择select",text:"选择（Select）",depth:4},{id:"传感器sensor",text:"传感器（Sensor）",depth:4},{id:"开关switch",text:"开关（Switch）",depth:4},{id:"时间time",text:"时间（Time）",depth:4},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"home-assistant-中的数据未更新",text:"Home Assistant 中的数据未更新",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Nintendo Switch parental controls",headingTitle:"Nintendo Switch parental controls",frontmatter:{title:"Nintendo Switch parental controls",ha_release:2025.11,ha_domain:"nintendo_parental_controls",ha_integration_type:"service",ha_category:["Gaming"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@pantherale0"],ha_platforms:["number","select","sensor","switch","time"],description:"Nintendo Switch Parental Controls 集成允许您通过 Nintendo Switch Parental Controls 服务监控和控制孩子的屏幕使用时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Nintendo Switch Parental Controls 集成允许您通过 Nintendo Switch Parental Controls 服务监控和控制孩子的屏幕使用时间。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);