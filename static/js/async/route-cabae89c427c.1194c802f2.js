"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["laj"],{XFu(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function t(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"idrive-e2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#idrive-e2",children:"#"}),"IDrive e2"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"IDrive e2"})," 集成 允许你将 ",(0,i.jsx)(s.a,{href:"https://www.idrive.com/s3-storage-e2/",rel:"noopener noreferrer",target:"_blank",children:"IDrive e2"})," 存储桶与 Home Assistant 备份功能配合使用。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在配置此集成之前，你需要准备你的 IDrive e2 账户。这包括创建一个用于存储备份的存储桶，以及一个对该存储桶具有权限的访问密钥。"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"创建一个新的 IDrive e2 存储桶"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://app.idrivee2.com/dashboard/",rel:"noopener noreferrer",target:"_blank",children:"IDrive e2 管理控制台"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["按照 iDrive 文档中",(0,i.jsx)(s.a,{href:"https://www.idrive.com/s3-storage-e2/videos",rel:"noopener noreferrer",target:"_blank",children:"创建存储桶"}),"的步骤操作。"]}),`
`,(0,i.jsxs)(s.li,{children:["当提示定义存储桶名称时，请确保其唯一：",(0,i.jsx)(s.strong,{children:"名称"}),"（例如 ",(0,i.jsx)(s.code,{children:"home-assistant-backups-123456"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[`调整设置时：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"存储桶中的文件为私有"}),"：默认启用。建议保持启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"版本控制"}),"（可选）：允许你在 Home Assistant 删除备份后恢复它们，但",(0,i.jsx)(s.em,{children:"可能会增加存储成本"}),"。禁用此项可根据保留设置允许永久删除。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"记下存储桶名称和区域。你稍后会用到它们。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"创建一个访问密钥"}),`
`,(0,i.jsx)(s.p,{children:"要创建一个可访问该存储桶的访问密钥："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://app.idrivee2.com/dashboard/",rel:"noopener noreferrer",target:"_blank",children:"IDrive e2 管理控制台"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["按照 iDrive 文档中",(0,i.jsx)(s.a,{href:"https://www.idrive.com/s3-storage-e2/videos",rel:"noopener noreferrer",target:"_blank",children:"创建访问密钥"}),"的步骤操作。"]}),`
`,(0,i.jsxs)(s.li,{children:["当提示定义名称时，请使其具有描述性（例如 ",(0,i.jsx)(s.code,{children:"home-assistant-backup"}),"）。"]}),`
`,(0,i.jsxs)(s.li,{children:[`调整设置时：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"访问密钥过期"}),"：默认禁用。建议保持禁用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"访问权限"}),`：读取和写入（默认）。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"允许删除对象"}),"：默认启用。建议保持启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"允许删除存储桶"}),"：",(0,i.jsx)(s.em,{children:"禁用此选项"}),"（不勾选）。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"将访问密钥分配给你之前创建的存储桶。"}),`
`,(0,i.jsxs)(s.li,{children:["记下 ",(0,i.jsx)(s.strong,{children:"Access key id"})," 和 ",(0,i.jsx)(s.strong,{children:"Secret access key"}),"。在 Home Assistant 中配置此集成时你会用到它们。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:":::note"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"避免使用权限超出必要范围的凭据。"}),`
`,(0,i.jsx)(s.li,{children:`通过将凭据限制到特定的存储桶，你可以降低风险并帮助保持你的 IDrive e2 账户安全。
:::`}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 IDrive e2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=idrive_e2",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=idrive_e2",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"IDrive e2"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Access key id"})}),"：你的 IDrive e2 账户的访问密钥 ID。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Secret access key"})}),"：你的 IDrive e2 账户的秘密访问密钥。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Bucket name"})}),"：用于存储备份的 IDrive e2 存储桶名称。存储桶必须已存在，并且可由提供的凭据写入。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fidrive_e2.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"IDrive e2",headingTitle:"IDrive e2",frontmatter:{title:"IDrive e2",ha_release:2026.3,ha_domain:"idrive_e2",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@patrickvorgers"],description:"关于如何设置 IDrive e2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何设置 IDrive e2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);