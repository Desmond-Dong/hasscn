"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["uga"],{Dx(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"proxmox-ve",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#proxmox-ve",children:"#"}),"Proxmox VE"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://www.proxmox.com/en/",rel:"noopener noreferrer",target:"_blank",children:"Proxmox VE"})," 是一个开源的服务器虚拟化环境。此集成让您可以在 Home Assistant 中监控您的 Proxmox VE 节点、虚拟机和容器，并公开控制操作（如果您的 Proxmox 权限允许）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成已在最新版本的 Proxmox VE（目前为 Proxmox VE 9）上进行了测试，包括独立节点和集群。更早的版本也应该可以工作，因为该集成使用的是自 Proxmox VE 2.0 起就提供的 Proxmox VE API。某些功能需要更新的版本。详情请参阅",(0,n.jsx)(e.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(l.P,{type:"important",title:"Important",children:[(0,n.jsx)(e.p,{children:`
要在 Home Assistant 中看到实体（entity），您需要在 Proxmox VE 中至少有一个节点，且该节点上至少有一台虚拟机或容器。`}),(0,n.jsxs)(e.p,{children:["在设置此集成之前，请确保您已创建一个具有正确权限的 Proxmox VE 用户。请参阅 ",(0,n.jsx)(e.a,{href:"#proxmox-permissions",children:"Proxmox 权限"}),"。"]})]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Proxmox VE service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=proxmoxve",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=proxmoxve",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Proxmox VE"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Authentication Method"})}),"：Proxmox 的身份验证来源。默认为 ",(0,n.jsx)(e.code,{children:"PAM"}),"。对于专用的 Home Assistant 账户，我们建议使用内置的 Proxmox VE realm 并选择 ",(0,n.jsx)(e.code,{children:"PVE"}),"（请参阅 ",(0,n.jsx)(e.a,{href:"#proxmox-permissions",children:"Proxmox 权限"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Host"})}),"：您的 Proxmox VE 服务器的主机名或 IP 地址。例如：",(0,n.jsx)(e.code,{children:"pve.mydomain.local"})," 或 ",(0,n.jsx)(e.code,{children:"10.20.30.40"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Port"})}),"：连接到 Proxmox 的端口。默认为 ",(0,n.jsx)(e.code,{children:"8006"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：用于身份验证的已配置用户。例如：",(0,n.jsx)(e.code,{children:"hass"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Verify SSL certificate"})}),"：检查您的 Proxmox VE 服务器的 TLS 证书是否有效。Proxmox VE 默认使用自签名证书。如果您尚未在服务器上安装受信任的证书，请关闭此选项。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API token"})}),"：启用以使用 API 令牌，或保持禁用以使用密码进行身份验证。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：使用密码身份验证时：与用户名关联的密码。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Token ID"})}),"：使用 API 令牌时：创建 API 令牌时为其指定的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Token Secret"})}),"：使用 API 令牌时：为 API 令牌生成的密钥。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Realm"})}),"：仅当您为",(0,n.jsx)(e.strong,{children:"Authentication Method"}),"字段选择 Other 选项时才需要：输入 Proxmox 中定义的 realm 名称。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"proxmox-权限",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#proxmox-权限",children:"#"}),"Proxmox 权限"]}),`
`,(0,n.jsxs)(e.p,{children:["要将 Proxmox VE 与 Home Assistant 一起使用，首先需要在 Proxmox 中创建一个专用用户，并仅授予 Home Assistant 所需的权限。以下段落将指导您完成 Proxmox 配置。首先，决定使用哪个身份验证 realm。如果 Home Assistant 在设置过程中显示",(0,n.jsx)(e.strong,{children:"Authentication Method"}),"，请选择匹配的 realm。"]}),`
`,(0,n.jsx)(e.p,{children:"只要您拥有有效的凭据（如用户名和密码或 API 令牌），就可以使用任何 realm："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"PAM"}),"：复用 Proxmox 节点上现有的 Linux 用户。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"PVE"}),"：创建仅限 Proxmox 的用户（推荐）。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Other"}),"：LDAP、AD、OpenID Connect 或自定义 realm。如果您选择",(0,n.jsx)(e.strong,{children:"Other"}),"，则必须在设置过程中手动输入 realm 名称。详情请参阅 ",(0,n.jsx)(e.a,{href:"https://pve.proxmox.com/wiki/User_Management",rel:"noopener noreferrer",target:"_blank",children:"Proxmox User Management"})," 文档中的 Authentication Realms 部分。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"使用密码身份验证时，Home Assistant 将使用 username@realm 格式。在 UI 中，您通常只需输入用户名部分。"}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
出于安全考虑，请为 Home Assistant 创建一个专用的 Proxmox VE 用户，并仅授予最低要求的权限。我们建议避免使用 root 账户。`})}),`
`,(0,n.jsxs)(e.h3,{id:"选择合适的角色",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择合适的角色",children:"#"}),"选择合适的角色"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 只会创建您的 Proxmox VE 用户拥有相应权限的实体。您需要的权限取决于您想做什么："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["监控节点、虚拟机、容器和存储：",(0,n.jsx)(e.code,{children:"PVEAuditor"})," 角色。"]}),`
`,(0,n.jsxs)(e.li,{children:["启动、停止和重启虚拟机和容器：",(0,n.jsx)(e.code,{children:"VM.PowerMgmt"}),"，包含在 ",(0,n.jsx)(e.code,{children:"PVEVMUser"})," 角色中。"]}),`
`,(0,n.jsxs)(e.li,{children:["创建快照：",(0,n.jsx)(e.code,{children:"VM.Snapshot"}),"，包含在 ",(0,n.jsx)(e.code,{children:"PVEVMAdmin"})," 角色中。"]}),`
`,(0,n.jsxs)(e.li,{children:["重启和关闭节点：",(0,n.jsx)(e.code,{children:"Sys.PowerMgmt"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["显示节点的更新：",(0,n.jsx)(e.code,{children:"Sys.Modify"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"PVEVMUser"})," 或 ",(0,n.jsx)(e.code,{children:"PVEVMAdmin"})," 时，节点只显示其",(0,n.jsx)(e.strong,{children:"Status"}),"传感器和",(0,n.jsx)(e.strong,{children:"Status"}),"二进制传感器。其他节点实体需要 ",(0,n.jsx)(e.code,{children:"Sys.Audit"}),"，因此要完整监控节点，请将这些角色与 ",(0,n.jsx)(e.code,{children:"PVEAuditor"})," 一起分配。",(0,n.jsx)(e.code,{children:"Sys.PowerMgmt"})," 和 ",(0,n.jsx)(e.code,{children:"Sys.Modify"})," 仅包含在 ",(0,n.jsx)(e.code,{children:"Administrator"})," 角色中。要在不拥有完全访问权限的情况下使用它们，请创建一个仅包含所需权限的自定义角色。"]}),`
`,(0,n.jsxs)(e.h3,{id:"创建-home-assistant-组",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-home-assistant-组",children:"#"}),"创建 Home Assistant 组"]}),`
`,(0,n.jsx)(e.p,{children:`在创建用户之前，您需要为该用户创建一个组。
权限可以应用于组（Group）或角色（Role）。`}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Group instructions"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"Datacenter"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开",(0,n.jsx)(e.strong,{children:"Permissions"}),"并选择",(0,n.jsx)(e.strong,{children:"Groups"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择所有现有组上方的",(0,n.jsx)(e.strong,{children:"Create"}),"按钮。"]}),`
`,(0,n.jsxs)(e.li,{children:["为新组命名（例如，",(0,n.jsx)(e.code,{children:"HomeAssistant"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["确认",(0,n.jsx)(e.strong,{children:"Create"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"为所有资产添加组权限",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为所有资产添加组权限",children:"#"}),"为所有资产添加组权限"]}),`
`,(0,n.jsxs)(e.p,{children:["将您选择的角色分配给根路径（",(0,n.jsx)(e.strong,{children:"/"}),"）上的组，使其应用于所有节点、虚拟机和容器。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"Permissions instructions"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"Datacenter"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"Permissions"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开",(0,n.jsx)(e.strong,{children:"Add"}),"并选择",(0,n.jsx)(e.strong,{children:"Group Permission"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于",(0,n.jsx)(e.strong,{children:"Path"}),"，选择",(0,n.jsx)(e.strong,{children:"/"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于",(0,n.jsx)(e.strong,{children:"Group"}),"，选择您的 Home Assistant 组（",(0,n.jsx)(e.code,{children:"HomeAssistant"}),"）。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于",(0,n.jsx)(e.strong,{children:"Role"}),"，选择您想使用的角色，例如",(0,n.jsx)(e.strong,{children:"PVEAuditor"}),"（仅监控）。"]}),`
`,(0,n.jsxs)(e.li,{children:["确保勾选",(0,n.jsx)(e.strong,{children:"Propagate"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["确认",(0,n.jsx)(e.strong,{children:"Create"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要添加其他角色，例如",(0,n.jsx)(e.strong,{children:"PVEVMUser"}),"，请重复这些步骤。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"为-home-assistant-创建用户",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-home-assistant-创建用户",children:"#"}),"为 Home Assistant 创建用户"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.code,{children:"PVE"})," realm 有助于将账户限制为仅 API 访问，而不是 Linux 系统身份验证和远程（SSH）命令行访问。"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
如果您计划使用 `,(0,n.jsx)(e.code,{children:"PVE"})," realm，请确保在创建用户时选择它。"]})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"User instructions"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"Datacenter"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开",(0,n.jsx)(e.strong,{children:"Permissions"}),"并选择",(0,n.jsx)(e.strong,{children:"Users"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"Add"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["输入用户名（例如，",(0,n.jsx)(e.code,{children:"hass"}),"）。您无需添加 realm，只需输入用户名。"]}),`
`,(0,n.jsxs)(e.li,{children:["将 realm 设置为",(0,n.jsx)(e.strong,{children:"Proxmox VE authentication server"}),"（对应 ",(0,n.jsx)(e.code,{children:"PVE"}),"）（或",(0,n.jsx)(e.strong,{children:"Linux PAM standard authentication"}),"（对应 ",(0,n.jsx)(e.code,{children:"PAM"}),"））。"]}),`
`,(0,n.jsx)(e.li,{children:"输入一个安全的密码（它可以很复杂，因为您只需将其复制/粘贴到 Home Assistant 配置中）。"}),`
`,(0,n.jsxs)(e.li,{children:["选择刚创建的组（",(0,n.jsx)(e.code,{children:"HomeAssistant"}),"）以授予 Proxmox 访问权限。"]}),`
`,(0,n.jsxs)(e.li,{children:["确保",(0,n.jsx)(e.strong,{children:"Enabled"}),"已勾选，且",(0,n.jsx)(e.strong,{children:"Expire"}),'设置为"never"（例如，留空）。']}),`
`,(0,n.jsxs)(e.li,{children:["确认",(0,n.jsx)(e.strong,{children:"Add"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"api-令牌",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api-令牌",children:"#"}),"API 令牌"]}),`
`,(0,n.jsx)(e.p,{children:"可选：您可以使用 API 令牌而不是密码进行身份验证。这是推荐的做法，因为它为 Home Assistant 提供了一个独立的、可撤销的凭据，并避免将您的 Proxmox 密码存储在 Home Assistant 中。要将令牌限制为仅 Home Assistant 所需的权限，请确保启用权限分离（privilege separation）并分配特定于令牌的权限。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"API token 说明"}),`
`,(0,n.jsx)(e.p,{children:"要创建令牌："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择",(0,n.jsx)(e.strong,{children:"Datacenter"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["打开",(0,n.jsx)(e.strong,{children:"Permissions"}),"并选择",(0,n.jsx)(e.strong,{children:"API tokens"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择",(0,n.jsx)(e.strong,{children:"Add"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择令牌所属的",(0,n.jsx)(e.strong,{children:"User"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["输入",(0,n.jsx)(e.strong,{children:"Token ID"}),"（例如 ",(0,n.jsx)(e.code,{children:"hass"}),"）。这是您在配置过程中作为",(0,n.jsx)(e.strong,{children:"Token ID"}),"输入的值。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择是否启用",(0,n.jsx)(e.strong,{children:"Privilege Separation"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"勾选：您可以为令牌分配特定权限。"}),`
`,(0,n.jsx)(e.li,{children:"未勾选：令牌继承该用户的所有权限。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["（可选）设置",(0,n.jsx)(e.strong,{children:"Expire"}),"日期。当令牌过期时，您需要重新进行身份验证。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择",(0,n.jsx)(e.strong,{children:"Add"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["复制对话框中显示的",(0,n.jsx)(e.strong,{children:"Secret"}),"。它只会显示一次，因此请在配置时使用它或将其安全保存。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"完成后关闭对话框。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:"此集成为每个节点、虚拟机、容器和存储创建一个设备（device），并自动添加新设备。每个设备页面都会链接到 Proxmox VE Web 界面中的相应页面。"}),`
`,(0,n.jsx)(e.p,{children:"某些实体默认未启用。您可以从设备页面启用它们。"}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"CPU usage"}),"：节点/虚拟机/LXC 的 CPU 使用率百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Max CPU"}),"：节点/虚拟机/LXC 的 CPU 数量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Disk usage"}),"和",(0,n.jsx)(e.strong,{children:"Max disk usage"}),"：节点/虚拟机/LXC 的已用磁盘空间和总磁盘空间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Memory usage"}),"和",(0,n.jsx)(e.strong,{children:"Memory usage percentage"}),"：节点/虚拟机/LXC 的已用内存量以及内存使用百分比。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Max memory usage"}),"：节点/虚拟机/LXC 的总内存量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Network input"}),"和",(0,n.jsx)(e.strong,{children:"Network output"}),"：自虚拟机/LXC 启动以来的传入和传出网络流量。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Status"}),"（节点）：显示节点是",(0,n.jsx)(e.strong,{children:"Online"}),"还是",(0,n.jsx)(e.strong,{children:"Offline"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Status"}),"（虚拟机/LXC）：显示虚拟机/LXC 是",(0,n.jsx)(e.strong,{children:"Running"}),"、",(0,n.jsx)(e.strong,{children:"Stopped"}),"还是",(0,n.jsx)(e.strong,{children:"Suspended"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Uptime"}),"：节点/虚拟机/LXC 自启动以来的运行时间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Last backup"}),"和",(0,n.jsx)(e.strong,{children:"Backup duration"}),"：节点上最后一次备份的时间和持续时间。如果不存在备份，则显示",(0,n.jsx)(e.strong,{children:"Unknown"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Used storage"}),"：存储上已使用的空间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Available storage"}),"：存储上的可用空间。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Total storage"}),"：存储的总大小。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage usage percentage"}),"：存储的使用百分比。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"二进制传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Backup status"}),"：用于节点。如果最后一次备份不成功（例如失败或被取消），则显示",(0,n.jsx)(e.strong,{children:"Problem"}),"；如果备份成功或不存在备份，则显示",(0,n.jsx)(e.strong,{children:"OK"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Status"}),"：用于每个节点/虚拟机/LXC。如果节点在线或虚拟机/LXC 正在运行，则显示",(0,n.jsx)(e.strong,{children:"Running"}),"；对于任何其他状态，则显示",(0,n.jsx)(e.strong,{children:"Not running"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage active"}),"：用于每个存储。如果存储在节点上可用，则显示",(0,n.jsx)(e.strong,{children:"Active"}),"；否则显示",(0,n.jsx)(e.strong,{children:"Inactive"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage enabled"}),"：用于每个存储。如果存储在 Proxmox VE 中已启用，则显示",(0,n.jsx)(e.strong,{children:"Enabled"}),"；否则显示",(0,n.jsx)(e.strong,{children:"Disabled"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Storage shared"}),"：用于每个存储。如果存储在集群中的节点之间共享，则显示",(0,n.jsx)(e.strong,{children:"Shared"}),"；如果它仅属于单个节点，则显示",(0,n.jsx)(e.strong,{children:"Not shared"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(e.p,{children:["只有当 Proxmox VE 用户拥有所需权限时才会创建按钮（请参阅",(0,n.jsx)(e.a,{href:"#choose-the-right-role",children:"选择合适的角色"}),"）。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Create snapshot"}),"：创建虚拟机/LXC 的快照。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Start"}),"：启动虚拟机/LXC。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Start all"}),"：启动节点上已知的所有虚拟机和 LXC。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Stop"}),"：立即停止虚拟机/LXC。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Stop all"}),"：停止节点上已知的所有虚拟机和 LXC。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Suspend all"}),"：挂起节点上的所有虚拟机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Restart"}),"：重启节点/虚拟机/LXC。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Shut down"}),"：关闭节点/虚拟机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Pause"}),"：暂停虚拟机；仅适用于虚拟机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Suspend"}),"：将虚拟机挂起到磁盘（休眠）；仅适用于虚拟机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Resume"}),"：恢复已暂停的虚拟机；仅适用于虚拟机。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Reset"}),"：重置虚拟机；仅适用于虚拟机。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"Restart"}),"和",(0,n.jsx)(e.strong,{children:"Shut down"}),"会干净地关闭系统。",(0,n.jsx)(e.strong,{children:"Restart"}),"会先关闭虚拟机或 LXC，然后再次启动它。对虚拟机执行",(0,n.jsx)(e.strong,{children:"Shut down"}),`会向客户操作系统发送 ACPI 关机事件。在节点上，这些按钮会重启或关闭主机。
`,(0,n.jsx)(e.strong,{children:"Stop"}),"会立即结束正在运行的虚拟机或 LXC。这就像拔掉正在运行的计算机的电源插头，可能会损坏数据。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,n.jsx)(e.p,{children:"对于 Proxmox VE 环境中的每个节点，更新实体会显示该节点是否为最新版本，或者是否有新版本可用，包括所有待处理的软件包更新。"}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在仪表盘（dashboard）上一目了然地查看您的节点、虚拟机和容器是否正在运行，以及它们使用了多少 CPU 和内存。"}),`
`,(0,n.jsx)(e.li,{children:"当存储即将满载，或虚拟机或容器内存不足时收到通知。"}),`
`,(0,n.jsx)(e.li,{children:"当备份失败，或节点有可用更新时收到通知。"}),`
`,(0,n.jsx)(e.li,{children:"当您的不间断电源（UPS）切换到电池时关闭非必要的虚拟机，并在电力恢复后重新启动它们。"}),`
`,(0,n.jsx)(e.li,{children:"仅在需要时启动虚拟机（例如游戏服务器），并在夜间将其关闭。"}),`
`,(0,n.jsx)(e.li,{children:"按计划为虚拟机或容器创建快照，以便在出现问题时可以回退到较早的状态。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"数据每 60 秒从设备轮询一次。"}),`
`,(0,n.jsxs)(e.h2,{id:"proxmox-ve-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#proxmox-ve-自动化示例",children:"#"}),"Proxmox VE 自动化示例"]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化虚拟机离线警报",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化虚拟机离线警报",children:"#"}),"自动化：虚拟机离线警报"]}),`
`,(0,n.jsx)(e.p,{children:"此示例自动化将在关键虚拟机离线超过合理时间时向您发出警报。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Proxmox Database VM Offline Alert"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.databaseserver_status"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "off"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      for:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 15"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      metadata: {}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The Database Server VM has been offline for over 15 minutes."'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.notifier"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化备份失败警报",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化备份失败警报",children:"#"}),"自动化：备份失败警报"]}),`
`,(0,n.jsxs)(e.p,{children:["此示例自动化在节点上最后一次备份不成功时向您发出警报。它使用",(0,n.jsx)(e.strong,{children:"Backup status"}),"二进制传感器，该传感器默认未启用。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Proxmox backup failed"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.pve1_backup_status"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The last backup on Proxmox node pve1 has failed."'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.notifier"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化虚拟机的每周快照",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化虚拟机的每周快照",children:"#"}),"自动化：虚拟机的每周快照"]}),`
`,(0,n.jsx)(e.p,{children:"此示例自动化每周日晚上为虚拟机创建一个快照，以便在出现问题时可以回退到较早的状态。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Proxmox weekly snapshot of database VM"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "03:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday: sun"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.databaseserver_create_snapshot"})})]})})}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"caution",title:"Caution",children:(0,n.jsxs)(e.p,{children:[`
Home Assistant 不会删除快照。每次自动化运行时，它都会添加一个新快照，命名为 `,(0,n.jsx)(e.code,{children:"homeassistant_snapshot_"})," 后跟 UTC 日期和时间。快照会占用虚拟机存储上的空间，因此请定期在 Proxmox VE 中删除旧快照：选择虚拟机，打开",(0,n.jsx)(e.strong,{children:"Snapshots"}),"，选择快照，然后选择",(0,n.jsx)(e.strong,{children:"Remove"}),"。"]})}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"此集成连接到单个主机。在集群中，所有节点都通过该主机报告，但如果该主机宕机，所有实体都将变为不可用。"}),`
`,(0,n.jsx)(e.li,{children:"对于离线的节点，无法获取任何虚拟机、容器、存储、备份或更新数据。"}),`
`,(0,n.jsxs)(e.li,{children:["备份实体仅反映节点最近一次的备份（",(0,n.jsx)(e.code,{children:"vzdump"}),"）任务。"]}),`
`,(0,n.jsx)(e.li,{children:"更新实体仅显示待处理的更新；安装它们必须在 Proxmox VE 中完成。"}),`
`,(0,n.jsxs)(e.li,{children:["使用",(0,n.jsx)(e.strong,{children:"Create snapshot"}),"按钮创建的快照不会自动删除。虚拟机快照不包含 RAM 状态。"]}),`
`,(0,n.jsx)(e.li,{children:"并非所有存储类型和数据都可以通过 Proxmox VE API 完全获取。"}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Suspend all"}),"按钮需要 Proxmox VE 8.1 或更高版本。"]}),`
`,(0,n.jsx)(e.li,{children:"使用 API 令牌进行身份验证需要 Proxmox VE 6.2 或更高版本。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"缺少 button、node sensor 或 update 实体"}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 只会创建您的 Proxmox VE 用户拥有相应权限的实体。例如，仅拥有 ",(0,n.jsx)(e.code,{children:"PVEVMUser"})," 角色时，节点只显示其",(0,n.jsx)(e.strong,{children:"Status"}),"传感器和",(0,n.jsx)(e.strong,{children:"Status"}),"二进制传感器。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["将您的用户权限与",(0,n.jsx)(e.a,{href:"#choose-the-right-role",children:"选择合适的角色"}),"进行对照，并在 Proxmox VE 中添加缺失的权限。"]}),`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 在集成启动时读取权限。前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，选择",(0,n.jsx)(e.strong,{children:"Proxmox VE"}),"，然后重新加载此集成。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"诊断数据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#诊断数据",children:"#"}),"诊断数据"]}),`
`,(0,n.jsx)(e.p,{children:"如果您需要创建 issue 来报告错误或想检查诊断数据，请使用以下步骤获取诊断信息："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，并选择您的集成和设备。"]}),`
`,(0,n.jsxs)(e.li,{children:[`在集成条目上，选择 [mdi:dots-vertical]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["然后，选择",(0,n.jsx)(e.strong,{children:"Download diagnostics"}),"，将下载一个 JSON 文件。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"您可以检查下载的文件，或者在需要时将其上传到您的 issue 报告中。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。在 Home Assistant 中无需额外步骤。请记得清理您的 Proxmox 权限。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fproxmoxve.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"proxmox-权限",text:"Proxmox 权限",depth:2},{id:"选择合适的角色",text:"选择合适的角色",depth:3},{id:"创建-home-assistant-组",text:"创建 Home Assistant 组",depth:3},{id:"为所有资产添加组权限",text:"为所有资产添加组权限",depth:3},{id:"为-home-assistant-创建用户",text:"为 Home Assistant 创建用户",depth:3},{id:"api-令牌",text:"API 令牌",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"更新",text:"更新",depth:3},{id:"使用场景",text:"使用场景",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"proxmox-ve-自动化示例",text:"Proxmox VE 自动化示例",depth:2},{id:"自动化虚拟机离线警报",text:"自动化：虚拟机离线警报",depth:3},{id:"自动化备份失败警报",text:"自动化：备份失败警报",depth:3},{id:"自动化虚拟机的每周快照",text:"自动化：虚拟机的每周快照",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"诊断数据",text:"诊断数据",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Proxmox VE",headingTitle:"Proxmox VE",frontmatter:{title:"Proxmox VE",ha_release:.103,ha_domain:"proxmoxve",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"service",ha_category:["NAS & servers"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Corbeno","@erwindouna","@CoMPaTech"],ha_platforms:["binary_sensor","button","diagnostics","sensor","update"],description:"在 Home Assistant 中访问您的 ProxmoxVE 实例。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中访问您的 ProxmoxVE 实例。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);