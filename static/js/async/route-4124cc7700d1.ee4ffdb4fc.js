"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qdr"],{W5S(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"dropbox",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#dropbox",children:"#"}),"Dropbox"]}),`
`,(0,i.jsxs)(e.p,{children:["此 集成 可让您将 ",(0,i.jsx)(e.a,{href:"https://dropbox.com",rel:"noopener noreferrer",target:"_blank",children:"Dropbox"})," 账户与 Home Assistant 备份连接起来。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Dropbox service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dropbox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=dropbox",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Dropbox"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
默认情况下，此集成使用 Home Assistant Link 账户关联服务来向 Dropbox 进行身份验证。这不需要 Home Assistant Link 订阅，也是设置此集成最简单且推荐的方式。如果您想改用您自己的 Dropbox 应用凭据，请按照下方“使用自定义应用凭据”一节中的说明操作。`})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"使用自定义应用程序凭据"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://www.dropbox.com/developers/apps",rel:"noopener noreferrer",target:"_blank",children:"Dropbox App Console"})," 并创建一个应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["为 API 选择 ",(0,i.jsx)(e.strong,{children:"Scoped access"}),"，为访问类型选择 ",(0,i.jsx)(e.strong,{children:"App folder"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"为该应用指定一个唯一的名称。"}),`
`,(0,i.jsxs)(e.li,{children:["记下 ",(0,i.jsx)(e.strong,{children:"App key"})," 和 ",(0,i.jsx)(e.strong,{children:"App secret"}),"。这些就是您新建应用的应用程序凭据。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"OAuth 2"})," 部分，在 ",(0,i.jsx)(e.strong,{children:"Redirect URIs"})," 下输入以下 URL：",(0,i.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Add"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Permissions"})," 选项卡上，启用 ",(0,i.jsx)(e.code,{children:"files.content.write"})," 和 ",(0,i.jsx)(e.code,{children:"files.content.read"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant 中，在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 右上角的三个点 [mdi:dots-vertical] 菜单 > ",(0,i.jsx)(e.strong,{children:"Application credentials"})," 中，选择用于添加应用程序凭据的按钮。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 Dropbox 并输入应用的名称。对于客户端 ID 和客户端密钥，请输入第 4 步中的应用密钥和应用密钥值，然后选择 ",(0,i.jsx)(e.strong,{children:"Add"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"使用集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用集成",children:"#"}),"使用集成"]}),`
`,(0,i.jsx)(e.p,{children:"集成设置完成后，Dropbox 将作为备份位置出现在 Home Assistant 的备份功能中。备份将存储在您 Dropbox 的 Apps 文件夹内一个名为“Home Assistant”的文件夹中。您可以将此文件夹重命名或移动到任何位置，备份仍会存储在那里。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此集成只能访问它创建的文件夹中的文件。它无法访问或修改您 Dropbox 账户中该文件夹之外的任何其他文件。"}),`
`,(0,i.jsx)(e.li,{children:"只有直接位于该文件夹中的备份才会被检测到。如果您将备份移动到子文件夹中，Home Assistant 将不再列出它。"}),`
`,(0,i.jsx)(e.li,{children:"每个 Dropbox 账户只能添加一次。要将备份存储到第二个账户，请为该账户添加单独的配置条目。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排查",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排查",children:"#"}),"故障排查"]}),`
`,(0,i.jsxs)(e.h3,{id:"备份上传失败",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份上传失败",children:"#"}),"备份上传失败"]}),`
`,(0,i.jsx)(e.p,{children:"一旦您的 Dropbox 账户存储空间用尽，上传就会失败。备份文件很大，而且根据您的备份设置，Home Assistant 会保留多个备份文件。"}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"检查您 Dropbox 账户中的可用存储空间。"}),`
`,(0,i.jsx)(e.li,{children:"删除您不再需要的旧备份，可以从 Home Assistant 备份列表中删除，也可以直接从 Dropbox 文件夹中删除。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(e.strong,{children:"Automatic backups"})," 下选择 ",(0,i.jsx)(e.strong,{children:"Configure automatic backups"}),"，以减少 Home Assistant 保留的备份数量。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"存储在-dropbox-中的备份未在-home-assistant-中列出",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#存储在-dropbox-中的备份未在-home-assistant-中列出",children:"#"}),"存储在 Dropbox 中的备份未在 Home Assistant 中列出"]}),`
`,(0,i.jsxs)(e.p,{children:["每个备份由两个文件组成：备份本身（以 ",(0,i.jsx)(e.code,{children:".tar"})," 结尾）以及一个同名的元数据文件（以 ",(0,i.jsx)(e.code,{children:".metadata.json"})," 结尾）。只有当这两个文件都存在且元数据文件有效时，Home Assistant 才会列出该备份。如果其中一个文件被重命名、移动或删除，该备份就会被忽略。"]}),`
`,(0,i.jsxs)(e.p,{children:["要解决此问题，请确保这两个文件仍在文件夹中，并且它们的名称除文件扩展名外保持一致。如果元数据文件缺失，则无法通过该集成恢复此备份。您仍然可以从 Dropbox 下载 ",(0,i.jsx)(e.code,{children:".tar"})," 文件，并手动将其上传到 Home Assistant。"]}),`
`,(0,i.jsxs)(e.h3,{id:"重新认证失败并提示wrong-account",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新认证失败并提示wrong-account",children:"#"}),"重新认证失败并提示“Wrong account”"]}),`
`,(0,i.jsxs)(e.p,{children:["配置条目会始终与其设置时所用的 Dropbox 账户绑定。如果您在重新认证时使用其他账户登录，流程会停止并显示消息 ",(0,i.jsx)(e.strong,{children:"Wrong account: Please authenticate with the correct account."}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请在浏览器中退出 Dropbox，然后再次启动重新认证，并使用您最初使用的账户登录。如果您想切换到其他 Dropbox 账户，请删除该配置条目并重新设置集成。"}),`
`,(0,i.jsxs)(e.h3,{id:"使用自定义应用凭据时设置集成失败",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用自定义应用凭据时设置集成失败",children:"#"}),"使用自定义应用凭据时设置集成失败"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您无法使用自己的 Dropbox 应用完成设置，则存储的应用程序凭据可能不正确。请在 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"Application credentials"})," 界面中删除它们，然后重新添加，并确保应用密钥和应用密钥值与 Dropbox App Console 中显示的保持一致。"]}),`
`,(0,i.jsxs)(e.p,{children:["报告问题时，请启用",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"。重新加载集成。问题再次出现后，请立即再次停止调试日志记录。调试日志文件将会自动下载。"]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果您移除该集成，Dropbox 中包含您备份的 Home Assistant 文件夹不会被自动删除。如果您想删除备份文件，需要手动删除 Dropbox 中的 Home Assistant 文件夹。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdropbox.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"使用集成",text:"使用集成",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排查",text:"故障排查",depth:2},{id:"备份上传失败",text:"备份上传失败",depth:3},{id:"存储在-dropbox-中的备份未在-home-assistant-中列出",text:"存储在 Dropbox 中的备份未在 Home Assistant 中列出",depth:3},{id:"重新认证失败并提示wrong-account",text:"重新认证失败并提示“Wrong account”",depth:3},{id:"使用自定义应用凭据时设置集成失败",text:"使用自定义应用凭据时设置集成失败",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Dropbox",headingTitle:"Dropbox",frontmatter:{title:"Dropbox",ha_release:2026.4,ha_domain:"dropbox",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@bdr99"],description:"有关在 Home Assistant 中设置备份到 Dropbox 账户的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关在 Home Assistant 中设置备份到 Dropbox 账户的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);