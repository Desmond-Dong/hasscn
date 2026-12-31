"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zle"],{ad4(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"cloudflare-r2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cloudflare-r2",children:"#"}),"Cloudflare R2"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Cloudflare R2"})," 集成 集成允许您将 ",(0,n.jsx)(s.a,{href:"https://www.cloudflare.com/developer-platform/products/r2/",rel:"noopener noreferrer",target:"_blank",children:"Cloudflare R2"})," 存储桶与 Home Assistant Backups 一起使用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"此集成需要一个现有的 R2 存储桶以及对该存储桶的管理员访问权限，以便您可以创建 Secret Access Key。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建一个新的 Cloudflare R2 存储桶"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["登录您的 ",(0,n.jsx)(s.a,{href:"https://dash.cloudflare.com/",rel:"noopener noreferrer",target:"_blank",children:"Cloudflare Dashboard"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在侧边栏中，前往 ",(0,n.jsx)(s.strong,{children:"Storage & databases"}),"，点击 ",(0,n.jsx)(s.strong,{children:"R2 object storage"}),"，然后点击 ",(0,n.jsx)(s.strong,{children:"Overview"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"+ Create bucket"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择一个唯一的 ",(0,n.jsx)(s.strong,{children:"Bucket name"}),"，例如 ",(0,n.jsx)(s.code,{children:"home-assistant-backups-123456"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您偏好的",(0,n.jsx)(s.a,{href:"https://developers.cloudflare.com/r2/reference/data-location/",rel:"noopener noreferrer",target:"_blank",children:"位置"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您偏好的",(0,n.jsx)(s.a,{href:"https://developers.cloudflare.com/r2/buckets/storage-classes/#set-default-storage-class-for-buckets",rel:"noopener noreferrer",target:"_blank",children:"存储类"}),"（Standard 即可，因为 Infrequent Access 仍处于测试阶段）"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create bucket"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"记下存储桶名称——稍后您会需要它。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"创建 API Token/Secret Key"}),`
`,(0,n.jsx)(s.p,{children:"要创建一个可以访问 R2 存储桶的新 Secret Key："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["返回 ",(0,n.jsx)(s.strong,{children:"R2 object storage > Overview"})," 页面。"]}),`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.strong,{children:"Manage API Tokens"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.strong,{children:"Create User API token"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["为其命名，例如 ",(0,n.jsx)(s.code,{children:"Home Assistant Backup"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["勾选 ",(0,n.jsx)(s.strong,{children:"Object Read & Write"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Apply to specific buckets only"}),"，并选择您之前创建的存储桶，例如 ",(0,n.jsx)(s.code,{children:"home-assistant-backups-123456"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["不要改动其他选项，点击 ",(0,n.jsx)(s.strong,{children:"Create User API Token"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["保存 ",(0,n.jsx)(s.strong,{children:"Access Key ID"}),"、",(0,n.jsx)(s.strong,{children:"Secret Access Key"})," 以及 ",(0,n.jsx)(s.strong,{children:"S3 endpoint"}),"——在 Home Assistant 中设置 Cloudflare R2 集成时您会需要这些信息。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:":::note"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"避免使用权限超出所需范围的凭据和 API Key。"}),`
`,(0,n.jsx)(s.li,{children:`将凭据限制在特定存储桶上，可以降低风险，并有助于保障您的 Cloudflare 账户安全。
:::`}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Cloudflare R2 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare_r2",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=cloudflare_r2",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Cloudflare R2"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Access key ID"})}),"：用于连接 Cloudflare R2 的访问密钥 ID。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Secret access key"})}),"：用于连接 Cloudflare R2 的秘密访问密钥。请参阅 ",(0,n.jsx)(s.a,{href:"https://developers.cloudflare.com/r2/api/tokens/",rel:"noopener noreferrer",target:"_blank",children:"Cloudflare 文档"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Bucket name"})}),"：用于存储备份的 R2 存储桶名称。存储桶必须已存在，并且所提供的凭据对其具有写入权限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Endpoint URL"})}),"：Cloudflare R2 兼容 S3 的端点。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Folder prefix"})}),"：存储桶内的可选文件夹路径。例如，",(0,n.jsx)(s.code,{children:"backups/homeassistant"})]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fcloudflare_r2.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Cloudflare R2",headingTitle:"Cloudflare R2",frontmatter:{title:"Cloudflare R2",ha_release:2026.2,ha_domain:"cloudflare_r2",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@corrreia"],description:"有关如何设置 Cloudflare R2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何设置 Cloudflare R2 存储桶以用作备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);