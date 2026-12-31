"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5vo"],{CH(s,e,i){i.N(e);var t=i.r("X1"),n=i.r("l");function r(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"twitch",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#twitch",children:"#"}),"Twitch"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.strong,{children:"Twitch"})," 集成允许您在 Home Assistant 中监控 ",(0,t.jsx)(e.a,{href:"https://www.twitch.tv/",rel:"noopener noreferrer",target:"_blank",children:"Twitch"})," 频道状态，并根据这些信息设置自动化。"]}),`
`,(0,t.jsxs)(e.h2,{id:"获取-twitch-应用凭据",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取-twitch-应用凭据",children:"#"}),"获取 Twitch 应用凭据"]}),`
`,(0,t.jsxs)(e.p,{children:["在 ",(0,t.jsx)(e.a,{href:"https://dev.twitch.tv/console/apps",rel:"noopener noreferrer",target:"_blank",children:"Twitch 开发者门户"}),"的 ",(0,t.jsx)(e.strong,{children:"Register Your Application"})," 中创建一个新应用："]}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:["为您的应用输入一个 ",(0,t.jsx)(e.strong,{children:"Name"}),"（名称）。请注意，该名称在整个 Twitch 中必须是唯一的。"]}),`
`,(0,t.jsxs)(e.li,{children:["在 ",(0,t.jsx)(e.strong,{children:"OAuth Redirect URL"})," 字段中输入 ",(0,t.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。"]}),`
`,(0,t.jsxs)(e.li,{children:["从新应用中获取 ",(0,t.jsx)(e.strong,{children:"Client ID"})," 和 ",(0,t.jsx)(e.strong,{children:"Client secret"}),"，您需要它们来完成 Home Assistant 中的集成设置。"]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Twitch service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=twitch",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=twitch",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Twitch"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(e.h2,{id:"移除集成",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,t.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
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
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(r,{...s})}):r(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftwitch.md"]={toc:[{id:"获取-twitch-应用凭据",text:"获取 Twitch 应用凭据",depth:2},{id:"配置",text:"配置",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Twitch",headingTitle:"Twitch",frontmatter:{title:"Twitch",ha_release:.1,ha_domain:"twitch",ha_integration_type:"service",ha_category:["News & social media"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["diagnostics","sensor"],description:"将 Twitch 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Twitch 传感器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);