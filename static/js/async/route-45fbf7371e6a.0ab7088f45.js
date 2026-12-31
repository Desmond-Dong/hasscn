"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["xro"],{fpL(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"seafile",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#seafile",children:"#"}),"Seafile"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Seafile"})," 集成 集成将 Home Assistant 连接到您的 ",(0,n.jsx)(e.a,{href:"https://www.seafile.com/",rel:"noopener noreferrer",target:"_blank",children:"Seafile"})," 服务器。"]}),`
`,(0,n.jsx)(e.p,{children:"Seafile 是一个自托管的文件同步和共享服务器。文件存储在资料库（library）中。此集成会显示您所选资料库的大小、文件数量和最后修改时间，并可以在其中存储 Home Assistant 备份。"}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"关注资料库占用了多少存储空间，并在某个资料库增长过大时收到通知。"}),`
`,(0,n.jsx)(e.li,{children:"检查您用于备份的资料库是否仍在更新。"}),`
`,(0,n.jsx)(e.li,{children:"将您的 Home Assistant 备份存储在自己的 Seafile 服务器上。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一台 Home Assistant 可以访问的 Seafile 服务器。"}),`
`,(0,n.jsx)(e.li,{children:"一个对您要添加的资料库具有访问权限的 Seafile 账户。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Seafile service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=seafile",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=seafile",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Seafile"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"URL"})}),"：您在浏览器中打开 Seafile 时使用的地址，例如 ",(0,n.jsx)(e.code,{children:"https://seafile.example.com"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Username"})}),"：您的 Seafile 账户的电子邮件地址或登录 ID。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Password"})}),"：您的 Seafile 账户的密码。它仅用于创建访问令牌，不会被存储。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Verify SSL certificate"})}),"：如果您的服务器使用自签名证书，请关闭此选项。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果您的账户启用了双因素认证，系统会要求您输入身份验证器应用中的验证码。"}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会用您的密码换取一个访问令牌。在 Seafile 中，该令牌会列在您账户的已关联设备下，名称为 ",(0,n.jsx)(e.strong,{children:"Home Assistant"}),"，后跟括号中的您家庭名称。在该处撤销令牌将断开 Home Assistant 的连接。"]}),`
`,(0,n.jsx)(e.p,{children:"登录后，您可以选择要添加的资料库。您也可以跳过此步骤，稍后再添加资料库。"}),`
`,(0,n.jsxs)(e.h2,{id:"添加资料库",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加资料库",children:"#"}),"添加资料库"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Seafile"})," 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"添加资料库"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"选择您要添加的资料库。"}),`
`,(0,n.jsxs)(e.li,{children:["（可选）打开 ",(0,n.jsx)(e.strong,{children:"存储备份"})," 并选择一个 ",(0,n.jsx)(e.strong,{children:"备份文件夹"}),"。参见",(0,n.jsx)(e.a,{href:"#backups",children:"备份"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要稍后更改资料库的备份设置，请选择该资料库旁边的 [mdi:cog-outline] ",(0,n.jsx)(e.strong,{children:"重新配置资料库"})," 按钮。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Library"})}),"：要添加的资料库。不支持加密资料库。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Store backups"})}),"：使此资料库在 Home Assistant 中可用作备份位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Backup folder"})}),"：资料库中用于存储备份的文件夹。默认为 ",(0,n.jsx)(e.code,{children:"/Home Assistant backups"}),"。它会在上传第一个备份时创建。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"重新配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,n.jsx)(e.p,{children:"如果您的 Seafile 服务器迁移到新地址、其证书发生更改，或者您想使用不同的用户名或密码登录，您可以更新此集成，而无需删除后重新添加。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Seafile"})," 集成。"]}),`
`,(0,n.jsxs)(e.li,{children:["在账户旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["输入 ",(0,n.jsx)(e.strong,{children:"URL"}),"、",(0,n.jsx)(e.strong,{children:"用户名"})," 和 ",(0,n.jsx)(e.strong,{children:"密码"}),"，并根据需要更改 ",(0,n.jsx)(e.strong,{children:"验证 SSL 证书"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会重新登录并创建一个新的访问令牌。然后它会尝试使用之前的 URL 和 SSL 设置撤销旧令牌。如果失败，例如因为旧地址不再可用，旧的 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 条目将保留在您账户的已关联设备下，您可以自行在该处将其删除。您必须登录到之前设置的同一个 Seafile 账户。"]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:"每个资料库都会作为单独的设备添加到 Home Assistant 中，并带有以下实体。"}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"大小"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：资料库中文件的总大小。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"文件"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：资料库中的文件数量。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"最后修改"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：资料库最后一次更改的时间。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"清空回收站"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：永久删除资料库回收站中的文件和文件夹。此操作无法撤销。只有资料库的所有者或管理员才能清空其回收站。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"选择",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"历史记录"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：Seafile 为该资料库保留多少文件历史记录，以便您可以恢复文件的旧版本。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"选项"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保留完整历史记录"}),"：保留所有旧版本。这是 Seafile 中的默认设置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"不保留历史记录"}),"：不保留任何旧版本。Seafile 会删除现有历史记录。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"保留一段历史记录"}),"：将旧版本保留设定的天数。从其他选项切换到此选项时，会设置 30 天的期限。已设置的期限保持不变。可通过 ",(0,n.jsx)(e.strong,{children:"历史记录天数"})," 更改天数。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅适用于您拥有或管理的资料库。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"数字",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"历史记录天数"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"描述"}),"：Seafile 为资料库中的文件保留旧版本的天数，范围为 1 到 3650 天。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"备注"}),"：仅在 ",(0,n.jsx)(e.strong,{children:"历史记录"})," 设置为 ",(0,n.jsx)(e.strong,{children:"保留一段历史记录"})," 时可用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"备份",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份",children:"#"}),"备份"]}),`
`,(0,n.jsxs)(e.p,{children:["每个启用了 ",(0,n.jsx)(e.strong,{children:"存储备份"})," 的资料库都可在 Home Assistant 中用作备份位置，以账户和资料库命名，例如 ",(0,n.jsxs)(e.strong,{children:[(0,n.jsx)(e.a,{href:"mailto:admin@example.com",children:"admin@example.com"})," (seafile.example.com) - Documents"]}),"。在设置集成时选择的资料库默认关闭备份；通过重新配置资料库来开启它。"]}),`
`,(0,n.jsxs)(e.p,{children:["每个备份都以 ",(0,n.jsx)(e.code,{children:".tar"})," 文件的形式存储在备份文件夹中，旁边有一个描述该备份的 ",(0,n.jsx)(e.code,{children:"_meta.json"})," 文件。不要只重命名或删除两个文件中的一个：缺少任一文件的备份将不会显示。"]}),`
`,(0,n.jsx)(e.p,{children:"备份以 50 MiB 的分片上传，因此即使 Seafile 位于限制请求大小的代理（如 Cloudflare）之后也能正常工作。"}),`
`,(0,n.jsxs)(e.p,{children:["有关备份的更多信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#backups",children:"备份"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Seafile"})," 集成每 5 分钟轮询一次您的 Seafile 服务器。"]}),`
`,(0,n.jsx)(e.p,{children:"备份列表会缓存 5 分钟。您直接在 Seafile 中添加或删除的备份可能需要长达 5 分钟才会显示在 Home Assistant 中。"}),`
`,(0,n.jsxs)(e.h2,{id:"seafile-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#seafile-自动化示例",children:"#"}),"Seafile 自动化示例"]}),`
`,(0,n.jsxs)(e.p,{children:["以下示例使用名为 ",(0,n.jsx)(e.strong,{children:"Documents"})," 的资料库和名为 ",(0,n.jsx)(e.strong,{children:"Laptop backup"})," 的资料库。请将实体替换为您自己资料库的实体。以下是一些帮助您入门的示例。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化资料库增长过大时通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化资料库增长过大时通知",children:"#"}),"自动化：资料库增长过大时通知"]}),`
`,(0,n.jsxs)(e.p,{children:["当 ",(0,n.jsx)(e.strong,{children:"Documents"})," 资料库超过 50 GiB 时，此自动化会发送通知。阈值使用 ",(0,n.jsx)(e.strong,{children:"大小"})," 传感器显示的单位，默认为 GiB。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：数值状态超过阈值
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"实体"}),"：Documents Size"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"高于"}),"：",(0,n.jsx)(e.code,{children:"50"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device (",(0,n.jsx)(e.code,{children:"notify.my_device"}),")"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：",(0,n.jsx)(e.code,{children:"The Documents library in Seafile is now {{ states('sensor.documents_size') }} GiB."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"资料库增长过大时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Seafile library grows too large"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.documents_size"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 50"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: \"The Documents library in Seafile is now {{ states('sensor.documents_size') }} GiB.\""})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化每周清空资料库的回收站",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每周清空资料库的回收站",children:"#"}),"自动化：每周清空资料库的回收站"]}),`
`,(0,n.jsxs)(e.p,{children:["此自动化每周日凌晨 03:00 清空 ",(0,n.jsx)(e.strong,{children:"Documents"})," 资料库的回收站。回收站中的文件会被永久删除，因此仅对不需要恢复已删除文件的资料库使用此功能。只有资料库的所有者或管理员才能清空其回收站。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"时间"}),"：",(0,n.jsx)(e.code,{children:"03:00:00"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"星期"}),"：星期日"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：按下按钮
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：Documents Empty trash"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"每周清空回收站的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Empty Seafile trash weekly"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "03:00:00"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday: sun"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: button.press"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: button.documents_empty_trash"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化备份资料库停止更新时通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化备份资料库停止更新时通知",children:"#"}),"自动化：备份资料库停止更新时通知"]}),`
`,(0,n.jsxs)(e.p,{children:["当 ",(0,n.jsx)(e.strong,{children:"Laptop backup"})," 资料库连续 7 天没有更改时，此自动化会发送通知，这可能意味着您的备份已停止运行。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：模板，该资料库的 ",(0,n.jsx)(e.strong,{children:"最后修改"})," 传感器超过 7 天"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device (",(0,n.jsx)(e.code,{children:"notify.my_device"}),")"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：",(0,n.jsx)(e.code,{children:"The Laptop backup library in Seafile has not changed for 7 days."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"备份资料库停止更新时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Seafile backup library not updated"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: template"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {% set modified = states('sensor.laptop_backup_last_modified') | as_datetime(None) %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ modified is not none and now() - modified > timedelta(days=7) }}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The Laptop backup library in Seafile has not changed for 7 days."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的版本",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的版本",children:"#"}),"支持的版本"]}),`
`,(0,n.jsx)(e.p,{children:"此集成已在 Seafile 13 和 14（社区版）上进行了测试。"}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"不支持加密资料库，它们也不会显示在资料库列表中。"}),`
`,(0,n.jsx)(e.li,{children:"一个服务器上的账户只能添加一次。"}),`
`,(0,n.jsx)(e.li,{children:"当资料库在 Seafile 服务器上被删除，或您的账户失去对它的访问权限时，Home Assistant 不会自动将其移除，因为该资料库可能只是暂时不可用。取而代之的是，会生成一个修复问题让您将其移除。"}),`
`,(0,n.jsxs)(e.li,{children:["如果 Seafile 服务器管理员关闭了资料库历史记录设置，更改 ",(0,n.jsx)(e.strong,{children:"历史记录"})," 或 ",(0,n.jsx)(e.strong,{children:"历史记录天数"})," 将因权限错误而失败。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"症状资料库的传感器不可用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状资料库的传感器不可用",children:"#"}),"症状：资料库的传感器不可用"]}),`
`,(0,n.jsxs)(e.p,{children:["一个或多个资料库的实体显示为不可用。您可能还会看到一个名为 ",(0,n.jsxs)(e.strong,{children:['Seafile library "',(0,n.jsx)(e.em,{children:"name"}),'" not found']})," 的修复问题，其中 ",(0,n.jsx)(e.em,{children:"name"})," 是您的资料库名称。"]}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 无法访问 Seafile 服务器，或者该资料库对您的账户不再可用：它在服务器上被删除了，或者您的账户失去了对它的访问权限。当服务器无法访问时，该账户的传感器也不可用。当服务器可以访问但资料库已不存在时，Home Assistant 会创建一个修复问题，并且该资料库不能再用作备份位置。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["检查 Home Assistant 是否可以访问 Seafile 服务器，并在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 中查找连接错误。"]}),`
`,(0,n.jsx)(e.li,{children:"使用同一账户登录 Seafile 网页界面，检查该资料库是否仍在列表中。如果资料库恢复了，例如因为重新共享给您，修复问题会在几分钟内自动消失。"}),`
`,(0,n.jsxs)(e.li,{children:["如果资料库已永久消失，请在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})})," 中打开该修复问题并选择 ",(0,n.jsx)(e.strong,{children:"提交"}),"。这将从 Home Assistant 中移除该资料库、其设备和实体，以及其备份位置。您也可以在 ",(0,n.jsx)(e.strong,{children:"Seafile"})," 集成页面上删除该资料库条目。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"症状资料库未列为备份位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状资料库未列为备份位置",children:"#"}),"症状：资料库未列为备份位置"]}),`
`,(0,n.jsx)(e.p,{children:"创建备份时，该资料库未显示为位置。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["该资料库的 ",(0,n.jsx)(e.strong,{children:"存储备份"})," 已关闭，或者 Seafile 账户未加载。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Seafile"})," 集成页面上，选择该资料库旁边的 [mdi:cog-outline] ",(0,n.jsx)(e.strong,{children:"重新配置资料库"})," 按钮。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.strong,{children:"存储备份"})," 并选择 ",(0,n.jsx)(e.strong,{children:"提交"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果该资料库仍未列出，请检查集成是否已加载且其传感器可用。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"症状home-assistant-要求您重新登录-seafile",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-要求您重新登录-seafile",children:"#"}),"症状：Home Assistant 要求您重新登录 Seafile"]}),`
`,(0,n.jsx)(e.p,{children:"Seafile 集成需要注意，其实体不可用。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(e.p,{children:["集成的访问令牌已被撤销或不再有效，例如，因为 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 条目已从您账户的已关联设备中删除。"]}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，然后在 Seafile 集成上选择 ",(0,n.jsx)(e.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"使用同一个 Seafile 账户的用户名和密码登录。如果该账户启用了双因素认证，还需输入验证码。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 会创建一个新的访问令牌并重新加载集成。使用其他账户登录将不被接受。"}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果还要从 Seafile 中移除访问令牌，请从您账户的已关联设备中删除 ",(0,n.jsx)(e.strong,{children:"Home Assistant"})," 条目。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fseafile.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加资料库",text:"添加资料库",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"选择",text:"选择",depth:3},{id:"数字",text:"数字",depth:3},{id:"备份",text:"备份",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"seafile-自动化示例",text:"Seafile 自动化示例",depth:2},{id:"自动化资料库增长过大时通知",text:"自动化：资料库增长过大时通知",depth:3},{id:"自动化每周清空资料库的回收站",text:"自动化：每周清空资料库的回收站",depth:3},{id:"自动化备份资料库停止更新时通知",text:"自动化：备份资料库停止更新时通知",depth:3},{id:"支持的版本",text:"支持的版本",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状资料库的传感器不可用",text:"症状：资料库的传感器不可用",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状资料库未列为备份位置",text:"症状：资料库未列为备份位置",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状home-assistant-要求您重新登录-seafile",text:"症状：Home Assistant 要求您重新登录 Seafile",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Seafile",headingTitle:"Seafile",frontmatter:{title:"Seafile",ha_categories:["computers_network.nas_servers"],ha_release:2026.11,ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@erwindouna"],ha_domain:"seafile",ha_platforms:["button","diagnostics","number","select","sensor"],ha_integration_type:"service",ha_quality_scale:"silver",ha_category:["NAS & servers"],description:"如何将 Seafile 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Seafile 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);