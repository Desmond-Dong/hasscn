"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3cr"],{EUV(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"webdav",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webdav",children:"#"}),"WebDAV"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成允许您使用兼容 ",(0,r.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/WebDAV",rel:"noopener noreferrer",target:"_blank",children:"WebDAV"})," 的服务器作为 ",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"Home Assistant 备份"}),"的存储位置。您还可以使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/webdav.upload/index.html",children:"上传文件"}),"动作将 Home Assistant 中的文件（例如摄像头快照）上传到您的 WebDAV 服务器。"]}),`
`,(0,r.jsxs)(s.h2,{id:"安装",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装",children:"#"}),"安装"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 WebDAV service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=webdav",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=webdav",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"WebDAV"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"URL"})}),"：WebDAV 服务器的 URL。下面提供了常见的示例。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Username"})}),"：WebDAV 服务器的用户名。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：WebDAV 服务器的密码。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Backup path"})}),"：备份存储文件夹的路径。该路径相对于 WebDAV 服务器的根目录。此路径仅用于备份。通过",(0,r.jsx)(s.strong,{children:"上传文件"}),"动作上传的文件会保存到您在动作中选择的目标文件夹。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Verify SSL"})}),"：验证 WebDAV 服务器的 SSL 证书。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"常见的-webdav-url",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见的-webdav-url",children:"#"}),"常见的 WebDAV URL"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://nextcloud.com/",rel:"noopener noreferrer",target:"_blank",children:"Nextcloud"}),"：",(0,r.jsx)(s.code,{children:"https://<your-nextcloud-domain>/remote.php/webdav/"}),`，或者您也可以在 Nextcloud 实例的界面中找到它。
为此，请打开文件概览，并点击左侧栏中的“设置”。`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://owncloud.com/",rel:"noopener noreferrer",target:"_blank",children:"Owncloud"}),"：",(0,r.jsx)(s.code,{children:"https://<your-owncloud-domain>/remote.php/webdav/"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://www.hetzner.com/storage/storage-box",rel:"noopener noreferrer",target:"_blank",children:"Hetzner Storage Box"}),"：",(0,r.jsx)(s.code,{children:"https://<username>.your-storagebox.de"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://www.strato.de/",rel:"noopener noreferrer",target:"_blank",children:"Strato HiDrive"}),"：",(0,r.jsx)(s.code,{children:"https://webdav.hidrive.strato.com"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://manual.seafile.com/13.0/extension/webdav/",rel:"noopener noreferrer",target:"_blank",children:"Seafile"}),"：",(0,r.jsx)(s.code,{children:"https://<your-seafile-domain>/seafdav"}),"，如果您的 Seafile 运行在反向代理之后，请确保添加相应的端口，默认情况下 WebDAV 在端口 8080 上提供服务。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://cloudbeeline.ru/",rel:"noopener noreferrer",target:"_blank",children:"Beeline Cloud"}),"：",(0,r.jsx)(s.code,{children:"https://webdav.cloudbeeline.ru"})," – 免费 10GB（永久），要启用 WebDAV – 前往“个人资料” → “安全”并切换该设置（截图和",(0,r.jsx)(s.a,{href:"https://t.me/another_mvp/49",rel:"noopener noreferrer",target:"_blank",children:"详细说明请见此处"}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"https://cloud.mail.ru/",rel:"noopener noreferrer",target:"_blank",children:"Mail.ru Cloud"}),"：",(0,r.jsx)(s.code,{children:"https://webdav.cloud.mail.ru/"})," – 免费 8GB（永久）。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"webdav-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webdav-自动化示例",children:"#"}),"WebDAV 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"除了存储备份之外，您还可以使用 WebDAV 将 Home Assistant 中的文件（例如摄像头快照）副本保存到自己的服务器上。以下是一些帮助您入门的示例。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化检测到移动时上传快照",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化检测到移动时上传快照",children:"#"}),"自动化：检测到移动时上传快照"]}),`
`,(0,r.jsx)(s.p,{children:"当前门检测到移动时，拍摄快照并将其上传到您的 WebDAV 服务器，这样即使 Home Assistant 离线，您也有一份副本。快照每次都使用相同的文件名，因此每次上传都会替换服务器上的上一个快照。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：前门移动传感器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"到"}),"：已检测"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：拍摄摄像头快照
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：前门摄像头"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"文件名"}),"：",(0,r.jsx)(s.code,{children:"/config/www/snapshots/front_door.jpg"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：上传文件
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"配置条目"}),"：您的 WebDAV 服务器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"文件名"}),"：",(0,r.jsx)(s.code,{children:"/config/www/snapshots/front_door.jpg"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标文件夹"}),"：",(0,r.jsx)(s.code,{children:"Snapshots"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"检测到移动时上传快照的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Upload a snapshot when motion is detected"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.front_door_motion"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: camera.snapshot"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: camera.front_door"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        filename: /config/www/snapshots/front_door.jpg"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: webdav.upload"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        config_entry_id: a1bee602deade2b09bc522749bbce48e"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        filename: /config/www/snapshots/front_door.jpg"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        destination_folder: Snapshots"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"自动化每晚上传所有快照",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化每晚上传所有快照",children:"#"}),"自动化：每晚上传所有快照"]}),`
`,(0,r.jsxs)(s.p,{children:["每晚将 ",(0,r.jsx)(s.code,{children:"snapshots"})," 文件夹中的所有快照上传到您的 WebDAV 服务器。通配符会匹配文件夹中的每个 JPG 文件，因此您无需逐个列出文件。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：时间
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"在时间"}),"：",(0,r.jsx)(s.code,{children:"23:00"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：上传文件
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"配置条目"}),"：您的 WebDAV 服务器"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"文件名"}),"：",(0,r.jsx)(s.code,{children:"/config/www/snapshots/*.jpg"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标文件夹"}),"：",(0,r.jsx)(s.code,{children:"Snapshots/Archive"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"每晚上传所有快照的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Upload all snapshots every night"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: webdav.upload"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        config_entry_id: a1bee602deade2b09bc522749bbce48e"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        filename: /config/www/snapshots/*.jpg"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        destination_folder: Snapshots/Archive"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需执行额外的步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果您移除该集成，备份文件夹不会被自动删除。您必须手动删除它。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"已知问题--限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知问题--限制",children:"#"}),"已知问题 / 限制"]}),`
`,(0,r.jsx)(s.p,{children:`由于 WebDAV 的特性，服务器需要具有相当高的文件上传限制。
如果您在备份时遇到问题，请检查服务器配置或咨询您的 WebDAV 服务提供商。`}),`
`,(0,r.jsx)(s.p,{children:"以下 WebDAV 服务已知在与 Home Assistant 备份配合使用时存在问题："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"不支持 Yandex Disk，因为使用 WebDAV 时速度会被人为限制。"}),`
`,(0,r.jsx)(s.li,{children:"pCloud 的 WebDAV 实现被证明不稳定，不推荐用于备份。"}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwebdav.md"]={toc:[{id:"安装",text:"安装",depth:2},{id:"配置",text:"配置",depth:2},{id:"常见的-webdav-url",text:"常见的 WebDAV URL",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"webdav-自动化示例",text:"WebDAV 自动化示例",depth:2},{id:"自动化检测到移动时上传快照",text:"自动化：检测到移动时上传快照",depth:3},{id:"自动化每晚上传所有快照",text:"自动化：每晚上传所有快照",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3},{id:"已知问题--限制",text:"已知问题 / 限制",depth:2}],title:"WebDAV",headingTitle:"WebDAV",frontmatter:{title:"WebDAV",ha_release:2025.3,ha_domain:"webdav",related:[{docs:"/common-tasks/general/backups/"},{title:"备份"}],ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@jpbede"],description:"关于如何设置用于备份和文件上传的 WebDAV 位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何设置用于备份和文件上传的 WebDAV 位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:t})}}]);