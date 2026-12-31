"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["37b"],{gw(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),a=r.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"backblaze-b2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#backblaze-b2",children:"#"}),"Backblaze B2"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Backblaze"})," 集成 集成（integration）使您可以在 Home Assistant 中使用 ",(0,n.jsx)(s.a,{href:"https://www.backblaze.com/cloud-storage",rel:"noopener noreferrer",target:"_blank",children:"Backblaze B2"})," 存储桶作为备份位置。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"此集成需要一个已存在的 B2 存储桶以及一个有权访问该存储桶的应用程序密钥（application key）。建议创建一个仅能访问所需存储桶和前缀（如需要）的密钥。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建一个新的 B2 存储桶"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录 ",(0,n.jsx)(s.a,{href:"https://secure.backblaze.com/b2_buckets.htm",rel:"noopener noreferrer",target:"_blank",children:"Backblaze 控制台"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://www.backblaze.com/docs/cloud-storage-create-and-manage-buckets",rel:"noopener noreferrer",target:"_blank",children:"创建一个存储桶"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择一个唯一的",(0,n.jsx)(s.strong,{children:"存储桶名称"}),"（例如 ",(0,n.jsx)(s.code,{children:"home-assistant-backups-123456"}),"）。"]}),`
`,(0,n.jsx)(s.li,{children:"记下存储桶名称——稍后需要用到。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`调整设置：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"将存储桶设为私有"}),"：默认启用，建议保持。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"加密"}),"：这会启用 Backblaze 的服务器端加密。它与 Home Assistant 的备份加密是相互独立的。此项为可选。如果 Home Assistant 备份已配置为使用加密，则可以禁用此选项。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建应用程序密钥"}),`
`,(0,n.jsx)(s.p,{children:"要创建一个可以访问该存储桶的应用程序密钥："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在侧边栏中转到 ",(0,n.jsx)(s.a,{href:"https://secure.backblaze.com/app_keys.htm",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.strong,{children:"Application Keys"})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://www.backblaze.com/docs/cloud-storage-create-and-manage-app-keys",rel:"noopener noreferrer",target:"_blank",children:"创建一个新的应用程序密钥"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["使用类似 ",(0,n.jsx)(s.code,{children:"home-assistant-backup"})," 的名称。"]}),`
`,(0,n.jsxs)(s.li,{children:["通过在 ",(0,n.jsx)(s.strong,{children:"Choose a bucket"})," 下拉菜单中选择存储桶来限制访问范围。"]}),`
`,(0,n.jsxs)(s.li,{children:["访问类型应为 ",(0,n.jsx)(s.strong,{children:"Read and Write"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Allow List All Bucket Names"})," 可以不勾选。"]}),`
`,(0,n.jsxs)(s.li,{children:["或者，如果您想将备份保存到存储桶内的特定文件夹中，可以将密钥限制为特定前缀（例如 ",(0,n.jsx)(s.code,{children:"home-assistant-backups"}),"）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["保存 ",(0,n.jsx)(s.strong,{children:"Key ID"})," 和 ",(0,n.jsx)(s.strong,{children:"Application Key"}),"。在 Home Assistant 中设置 Backblaze 集成时需要用到它们。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
通过将凭据限制为特定存储桶，您可以降低风险，并有助于保障 Backblaze 账户的安全。`})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Backblaze B2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=backblaze_b2",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=backblaze_b2",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Backblaze B2"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Key ID"})}),"：您的 Backblaze 账户的访问密钥 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Application Key"})}),"：您的 Backblaze 账户的应用程序密钥。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Bucket Name"})}),"：用于存储备份的存储桶名称。该存储桶必须已存在，并且所提供的凭据对其具有写入权限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Prefix"})}),"：备份的可选前缀。如果您想将备份存储在存储桶内的特定文件夹中，这会很有用。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"备份计划",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份计划",children:"#"}),"备份计划"]}),`
`,(0,n.jsx)(s.p,{children:"此集成不会按照自己的计划进行备份。Home Assistant 每次在创建备份并将该存储桶作为位置时，都会将备份上传到您的存储桶。该位置会列在您的存储桶名称下方。"}),`
`,(0,n.jsxs)(s.p,{children:["要按计划进行备份，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html#setting-up-an-automatic-backup-process",children:"设置自动备份"}),"并",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html#to-define-the-backup-location-for-automatic-backups",children:"启用该存储桶作为自动备份的位置"}),"。您也可以在",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建手动备份"}),"时选择它。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"密钥过期",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#密钥过期",children:"#"}),"密钥过期"]}),`
`,(0,n.jsx)(s.p,{children:"如果应用程序密钥过期，您需要创建一个新密钥并更新 Home Assistant 中的集成。"}),`
`,(0,n.jsxs)(s.h3,{id:"由于存储桶前缀不唯一导致文件被覆盖",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#由于存储桶前缀不唯一导致文件被覆盖",children:"#"}),"由于存储桶前缀不唯一导致文件被覆盖"]}),`
`,(0,n.jsx)(s.p,{children:"如果您设置了前缀，所有备份都将存储在存储桶中该前缀之下。请确保该前缀是唯一的，以避免覆盖其他文件。更改前缀不会移动已有的备份。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外的步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbackblaze_b2.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"备份计划",text:"备份计划",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"密钥过期",text:"密钥过期",depth:3},{id:"由于存储桶前缀不唯一导致文件被覆盖",text:"由于存储桶前缀不唯一导致文件被覆盖",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Backblaze B2",headingTitle:"Backblaze B2",frontmatter:{title:"Backblaze B2",ha_release:2025.12,ha_domain:"backblaze_b2",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@ElCruncharino"],ha_platforms:["diagnostics"],description:"有关如何设置 Backblaze B2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何设置 Backblaze B2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);