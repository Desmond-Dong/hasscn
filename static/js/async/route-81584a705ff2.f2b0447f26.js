"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["y1"],{HM(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(s){let e={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",hr:"hr",img:"img",li:"li",ol:"ol",p:"p",picture:"picture",pre:"pre",source:"source",span:"span",strong:"strong",summary:"summary",sup:"sup",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"常见任务---home-assistant-operating-system",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见任务---home-assistant-operating-system",children:"#"}),"常见任务 - Home Assistant Operating System"]}),`
`,(0,i.jsx)(e.p,{children:"本节将提供一些常见任务的指南，以及运行、维护和编辑 Home Assistant OS 系统所需的信息。有关任何特定主题的更多详细信息，请务必参阅此处列出的特定应用（apps，以前称为加载项）或主题的文档。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置文件访问权限",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置文件访问权限",children:"#"}),"配置文件访问权限"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant Operating System 默认包含五个附加组件存储库：",(0,i.jsx)(e.strong,{children:"Official apps"}),"、",(0,i.jsx)(e.strong,{children:"Home Assistant Community Apps"}),"、",(0,i.jsx)(e.strong,{children:"ESPHome"}),"、",(0,i.jsx)(e.strong,{children:"Music Assistant"})," 和 ",(0,i.jsx)(e.strong,{children:"Local apps"}),"。您可以从附加组件商店安装这里提到的所有附加组件。要打开附加组件商店，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["安装 Home Assistant OS 后，首先要做的事情之一就是让自己能够访问文件。有几种附加组件常用于此目的，大多数用户会混合使用多种附加组件。主机上的默认目录会映射到这些附加组件，以便各个附加组件所提供的服务能够访问它们。在主机系统上，这些目录位于 ",(0,i.jsx)(e.code,{children:"/data"})," 分区上的 ",(0,i.jsx)(e.code,{children:"/mnt/data/supervisor/"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"根据附加组件的不同，您可以访问以下部分或全部文件夹："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"app_configs"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"backup"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"config"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"local_apps"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"media"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"share"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"ssl"})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["一些附加组件使用较早的名称 ",(0,i.jsx)(e.code,{children:"addons"})," 和 ",(0,i.jsx)(e.code,{children:"addon_configs"})," 来指代 ",(0,i.jsx)(e.code,{children:"local_apps"})," 和 ",(0,i.jsx)(e.code,{children:"app_configs"}),"。",(0,i.jsx)(e.strong,{children:"Samba share"})," 附加组件会以这两个名称共享这些文件夹。"]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsxs)(e.h3,{id:"安装和使用-samba-share-附加组件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和使用-samba-share-附加组件",children:"#"}),"安装和使用 Samba share 附加组件"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Samba share"})," 附加组件允许您将 Home Assistant 上的目录共享给网络中的其他系统。安装该附加组件后，您还可以在客户端计算机上使用自己偏好的编辑器来编辑文件。您可以从 ",(0,i.jsx)(e.strong,{children:"Official apps"})," 存储库安装它。"]}),`
`,(0,i.jsx)(e.p,{children:"要安装该附加组件，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Samba share in your Home Assistant instance."})})," 并选择",(0,i.jsx)(e.strong,{children:"安装"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"配置"}),"标签页上，设置",(0,i.jsx)(e.strong,{children:"用户名"}),"和",(0,i.jsx)(e.strong,{children:"密码"}),`，将它们妥善保管，然后保存更改。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您可以指定任意用户名和密码。"}),`
`,(0,i.jsx)(e.li,{children:"它们与您登录 Home Assistant 或登录用于访问文件的计算机时所使用的登录凭据无关。"}),`
`,(0,i.jsx)(e.li,{children:"如果未设置用户名和密码，附加组件将无法启动。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["有关更多配置信息，请参阅",(0,i.jsx)(e.strong,{children:"文档"}),"标签页。"]}),`
`,(0,i.jsxs)(e.li,{children:["要启动附加组件，请在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上选择",(0,i.jsx)(e.strong,{children:"启动"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"要从其他设备访问 Home Assistant 目录，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})})," 并记下",(0,i.jsx)(e.strong,{children:"主机名"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"或者，您也可以在路由器上查找 Home Assistant 的主机名或 IP 地址。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"从其他设备连接到 Home Assistant 的方式取决于您的系统。请使用以下选项之一："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"在 Windows 上"}),"：打开",(0,i.jsx)(e.strong,{children:"文件资源管理器"}),"，在地址栏中输入带两个反斜杠的 IP 地址或主机名，如 ",(0,i.jsx)(e.code,{children:"\\\\your.ha.ip.address"})," 或 ",(0,i.jsx)(e.code,{children:"\\\\hostname"}),"。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/hassio/screenshots/file_explorer.png",alt:"Screenshot of File Explorer displaying the navigation to a file share using an IP address"}),`
    文件资源管理器截图，显示使用 IP 地址导航到文件共享的过程
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"在 macOS 上"}),"：打开 ",(0,i.jsx)(e.strong,{children:"Finder"}),"，选择",(0,i.jsx)(e.strong,{children:"前往"})," > ",(0,i.jsx)(e.strong,{children:"连接服务器..."}),"，然后以 ",(0,i.jsx)(e.code,{children:"smb://your.ha.ip.address"})," 或 ",(0,i.jsx)(e.code,{children:"smb://hostname"})," 的格式输入 IP 地址或主机名。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"在 Ubuntu 上"}),"：打开 ",(0,i.jsx)(e.strong,{children:"Files"}),"，在地址栏中以 ",(0,i.jsx)(e.code,{children:"smb://your.ha.ip.address"})," 或 ",(0,i.jsx)(e.code,{children:"smb://hostname"})," 的格式输入 IP 地址或主机名。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["输入您在 ",(0,i.jsx)(e.strong,{children:"Samba share"})," 附加组件配置中填写的凭据。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您也可以选择让系统保存凭据，这样就无需再次输入。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"完成！现在您已经可以访问这些目录了，之后可以将它们挂载为驱动器或固定到快速访问。"}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsxs)(e.h3,{id:"安装和使用-studio-code-server-附加组件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和使用-studio-code-server-附加组件",children:"#"}),"安装和使用 Studio Code Server 附加组件"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Studio Code Server"})," 附加组件通过功能丰富的基于 Web 的 Visual Studio Code 编辑器版本提供访问。它目前仅支持 AMD64 和 aarch64/ARM64 机器。该附加组件还通过其内置终端提供对 Home Assistant 命令行界面（CLI）的访问，可用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等。（详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"通过命令行使用 Home Assistant"}),"）。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/docs/configuration/config-yaml_via-vscode.png",alt:"Screenshot of an example of a configuration.yaml file, accessed using the Studio Code Server app on a Home Assistant Operating System installation."}),`
在 Home Assistant Operating System 安装上使用 Studio Code Server 附加组件访问 configuration.yaml 文件的示例。
`]}),`
`,(0,i.jsxs)(e.p,{children:["要安装和使用 ",(0,i.jsx)(e.strong,{children:"Studio Code Server"})," 附加组件，请按照以下步骤操作："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Studio Code Server in your Home Assistant instance."})})," 并选择",(0,i.jsx)(e.strong,{children:"安装"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["可选：在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上，开启",(0,i.jsx)(e.strong,{children:"在侧边栏中显示"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["有关此选项的作用，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/apps/index.html#app-options",children:"附加组件选项"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上，选择",(0,i.jsx)(e.strong,{children:"启动"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["有关配置设置的信息，请打开",(0,i.jsx)(e.strong,{children:"文档"}),"标签页。"]}),`
`,(0,i.jsxs)(e.li,{children:["要开始浏览，请在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上选择",(0,i.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsxs)(e.h3,{id:"安装和使用-file-editor-附加组件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和使用-file-editor-附加组件",children:"#"}),"安装和使用 File editor 附加组件"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"File editor"})," 附加组件是一个基于 Web 的文件系统浏览器和文本编辑器。它是 ",(0,i.jsx)(e.strong,{children:"Studio Code Server"})," 附加组件的更基础、更轻量的替代方案。编辑时会自动检查 YAML 文件的语法错误。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/docs/configuration/config-yaml_via-file-editor.png",alt:"Screenshot of an example of a configuration.yaml file, accessed using the File editor app on a Home Assistant Operating System installation."}),`
在 Home Assistant Operating System 安装上使用 File editor 附加组件访问 configuration.yaml 文件的示例。
`]}),`
`,(0,i.jsxs)(e.p,{children:["要安装和使用 ",(0,i.jsx)(e.strong,{children:"File editor"})," 附加组件，请按照以下步骤操作："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > File editor in your Home Assistant instance."})})," 并选择",(0,i.jsx)(e.strong,{children:"安装"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["默认情况下，该附加组件允许您访问 ",(0,i.jsx)(e.code,{children:"/config"})," 目录中的文件。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果您想访问 ",(0,i.jsx)(e.code,{children:"/config"})," 目录以外的目录，请关闭",(0,i.jsx)(e.strong,{children:"强制基本路径"}),`选项：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开",(0,i.jsx)(e.strong,{children:"配置"}),"标签页。"]}),`
`,(0,i.jsxs)(e.li,{children:["关闭",(0,i.jsx)(e.strong,{children:"强制基本路径"}),"，然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"强制基本路径"}),"选项可防止您意外修改 ",(0,i.jsx)(e.code,{children:"/config"})," 目录以外的文件。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["有关其他配置设置的信息，请打开",(0,i.jsx)(e.strong,{children:"文档"}),"标签页。"]}),`
`,(0,i.jsxs)(e.li,{children:["要启动附加组件，请在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上选择",(0,i.jsx)(e.strong,{children:"启动"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要开始浏览，请在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上选择",(0,i.jsx)(e.strong,{children:"打开 Web UI"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsxs)(e.h3,{id:"安装和使用-ssh-附加组件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和使用-ssh-附加组件",children:"#"}),"安装和使用 SSH 附加组件"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您想使用 Home Assistant 命令行或 SSH 客户端，可以通过 ",(0,i.jsx)(e.strong,{children:"Terminal & SSH"})," 附加组件来实现。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Terminal & SSH"})," 附加组件提供以下功能："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"它提供一个 Web 终端，您可以从 Home Assistant 用户界面访问该终端。"}),`
`,(0,i.jsxs)(e.li,{children:[`它允许您使用 Home Assistant 命令行界面（CLI），该界面提供了用于查看日志、停止和启动 Home Assistant 及附加组件、创建/恢复备份等操作的自定义命令。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["有关命令行命令的列表，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"通过命令行使用 Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"它允许使用 SSH 客户端连接到您的系统。"}),`
`,(0,i.jsx)(e.li,{children:"它还包含 nano 和 vi 编辑器等常用工具。"}),`
`,(0,i.jsxs)(e.li,{children:["Terminal & SSH 附加组件",(0,i.jsx)(e.strong,{children:"不提供"}),"对底层主机文件系统的访问。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要开始使用 ",(0,i.jsx)(e.strong,{children:"Terminal & SSH"})," 附加组件，请按照以下步骤操作："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps > Terminal & SSH in your Home Assistant instance."})})," 并选择",(0,i.jsx)(e.strong,{children:"安装"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要使用 Web 终端，请在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上选择",(0,i.jsx)(e.strong,{children:"启动"}),"，然后选择",(0,i.jsx)(e.strong,{children:"打开 Web UI"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["现在，您可以开始输入您的",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`如果您想使用 SSH 客户端进行连接，则需要输入凭据和端口：
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["打开",(0,i.jsx)(e.strong,{children:"配置"}),"标签页。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"授权密钥"}),"下添加您的公钥，或输入",(0,i.jsx)(e.strong,{children:"密码"}),"。然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"网络"}),"下，选择",(0,i.jsx)(e.strong,{children:"显示禁用的端口"}),"。在 ",(0,i.jsx)(e.strong,{children:"SSH 端口"}),"中输入一个端口，例如 ",(0,i.jsx)(e.code,{children:"22"}),"。然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"信息"}),"标签页上，选择",(0,i.jsx)(e.strong,{children:"重启"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份",children:"#"}),"备份"]}),`
`,(0,i.jsxs)(e.p,{children:["要了解如何备份系统或如何从备份恢复系统，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"常见任务"}),"下的备份文档。"]}),`
`,(0,i.jsxs)(e.h3,{id:"替代方法使用-home-assistant-命令行界面创建备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#替代方法使用-home-assistant-命令行界面创建备份",children:"#"}),"替代方法：使用 Home Assistant 命令行界面创建备份"]}),`
`,(0,i.jsxs)(e.p,{children:["一般来说，要创建备份或从备份恢复，请按照",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"常见任务"}),"中描述的步骤操作。但是，如果您安装了 Home Assistant Operating System，也可以从命令行创建备份。请按照以下步骤操作："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"ha backups list"})," - 列出备份及其 slug 名称"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"ha backups restore slugname"})," - 恢复特定备份"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"ha backups new --name nameofbackup"})," - 创建备份"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["有关命令行用法的更多信息，请使用 ",(0,i.jsx)(e.code,{children:"ha help"})," 命令或参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"Home Assistant 命令行文档"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更新-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant",children:"#"}),"更新 Home Assistant"]}),`
`,(0,i.jsx)(e.p,{children:"如果您安装了 Home Assistant Operating System，您会收到来自不同组件的更新通知："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Supervisor"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Core"}),`
`,(0,i.jsx)(e.li,{children:"应用（如果您安装了任何应用）"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"这些组件中的每一个都需要单独更新。"}),`
`,(0,i.jsxs)(e.p,{children:["要更新应用、集成和设备，一次性安装多个更新，或跳过某个更新，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/updating/index.html",children:"更新 Home Assistant、应用和设备"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"更新-home-assistant-operating-system",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant-operating-system",children:"#"}),"更新 Home Assistant Operating System"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant Operating System 的更新独立于其他更新。它们不会触发修复问题，并且通常向后兼容。"}),`
`,(0,i.jsxs)(e.h4,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"备份您的安装"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["确保备份存储在安装 Home Assistant 的设备之外的",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#defining-backup-locations",children:"备份位置"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如，如果 Home Assistant 安装在 ",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/green",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Green"})," 上，请确保备份存储在 ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#about-the-backup-storage-on-home-assistant-link",children:"Home Assistant Link"})," 或其他位置。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["以便在系统出现问题时可以",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"从该备份恢复"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"更新-home-assistant-operating-system-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant-operating-system-1",children:"#"}),"更新 Home Assistant Operating System"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"更改更新期间使用的启动槽位"}),`
`,(0,i.jsxs)(e.h4,{id:"关于更新期间使用的启动槽位",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于更新期间使用的启动槽位",children:"#"}),"关于更新期间使用的启动槽位"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant Operating System 使用两个启动槽位。首次安装时使用启动槽位 A。之后，每次操作系统更新时，另一个启动槽位会被更新并触发重启。在该次重启时，系统从另一个启动槽位启动（A ➝ B ➝ A，...）。当启动失败时，系统会自动使用之前的启动槽位，从而从上一个正常工作的操作系统启动。"}),`
`,(0,i.jsxs)(e.h4,{id:"更改所使用的启动槽位",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改所使用的启动槽位",children:"#"}),"更改所使用的启动槽位"]}),`
`,(0,i.jsx)(e.p,{children:"您可以手动定义使用之前的启动槽位。这在系统能够启动但某些地方似乎仍有问题的情况下会很有用。例如，当设备不再被正确检测到，或者您看到可能与操作系统最新更新相关的其他问题时。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"要检查当前正在使用哪个启动槽位以及各个槽位中安装了哪些操作系统版本，请在 Home Assistant 命令行中输入以下命令："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" os"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"要更改启动槽位，请输入以下命令："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这将启动到另一个（之前的）操作系统版本。"}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" os"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" boot-slot"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" other"})]})})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"或者，如果操作系统运行在使用 GRUB 引导加载程序的平台，启动过程中会较早出现一个启动菜单。可以在此处选择替代的启动槽位，如果随后的启动尝试成功，它将被标记为以后启动的活动槽位。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更新-home-assistant-core",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant-core",children:"#"}),"更新 Home Assistant Core"]}),`
`,(0,i.jsxs)(e.h4,{id:"前提条件-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"备份您的安装"}),"，并将备份和",(0,i.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),`存放在安全的地方。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["这可确保您在需要时能够",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"从备份恢复您的安装"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.a,{href:"https://www.home-assistant.io/blog/categories/core/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 发布说明"}),"中查看不向后兼容的更改。请务必查看您当前运行的版本与要升级到的版本之间的所有发布说明。使用浏览器中的搜索功能（",(0,i.jsx)(e.code,{children:"CTRL + f"})," / ",(0,i.jsx)(e.code,{children:"CMD + f"}),"）并搜索 ",(0,i.jsx)(e.strong,{children:"Backward-incompatible changes"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"更新-home-assistant-core-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新-home-assistant-core-1",children:"#"}),"更新 Home Assistant Core"]}),`
`,(0,i.jsx)(e.p,{children:"要更新 Home Assistant Core，请选择以下选项之一。"}),`
`,(0,i.jsxs)(e.h2,{id:"网络存储",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络存储",children:"#"}),"网络存储"]}),`
`,(0,i.jsxs)(e.p,{children:[`您可以配置网络文件系统（NFS）和 Samba/Windows（CIFS）目标，以便在 Home Assistant 和应用中使用。
要列出当前已连接的所有网络存储，请在 UI 中前往 `,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsxs)(e.picture,{children:[`
    `,(0,i.jsx)(e.source,{srcSet:"/home-assistant/images/screenshots/network-storage/list_dark.png",media:"(prefers-color-scheme: dark)"}),`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/network-storage/list_light.png"}),`
  `]}),`
  存储面板中网络共享列表的截图。
`]}),`
`,(0,i.jsxs)(e.h3,{id:"添加新的网络存储",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加新的网络存储",children:"#"}),"添加新的网络存储"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"添加存储"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["输入您的网络存储的详细信息。有关每个选项的说明，请参阅",(0,i.jsx)(e.a,{href:"#network-storage-configuration",children:"网络存储配置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"连接"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果连接到 Samba/Windows（CIFS）共享失败，会出现 ",(0,i.jsx)(e.strong,{children:"Samba/Windows（CIFS）版本"})," 选项。如果您的存储服务器仅支持较旧的版本，请选择该版本，然后再次选择 ",(0,i.jsx)(e.strong,{children:"连接"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{className:"img",children:[`
  `,(0,i.jsxs)(e.picture,{children:[`
    `,(0,i.jsx)(e.source,{srcSet:"/home-assistant/images/screenshots/network-storage/connect_dark.png",media:"(prefers-color-scheme: dark)"}),`
    `,(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/network-storage/connect_light.png"}),`
  `]}),`
  连接新网络存储的截图。
`]}),`
`,(0,i.jsxs)(e.h4,{id:"网络存储配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络存储配置",children:"#"}),"网络存储配置"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"名称"})}),"：系统上网络存储文件夹的名称。名称只能包含字母、数字和下划线。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"用途"})}),"：选择您希望如何使用该存储。有关选项，请参阅",(0,i.jsx)(e.a,{href:"#usage-types",children:"用途类型"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"类型"})}),"：存储的类型。对于网络存储，请选择 ",(0,i.jsx)(e.strong,{children:"Samba/Windows（CIFS）"})," 或 ",(0,i.jsx)(e.strong,{children:"网络文件系统（NFS）"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"服务器"})}),"：存储服务器的 IP 地址或主机名。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:'"[NFS]<sup>1</sup> 远程共享路径"'})}),"：用于连接到远程存储服务器的路径。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:'"[CIFS]<sup>2</sup> Samba/Windows（CIFS）版本"'})}),"：要使用的 CIFS 协议版本。仅当连接失败，或网络存储已在使用较旧版本时，才会显示此选项。除非您的存储服务器仅支持较旧的版本，否则请保持 ",(0,i.jsx)(e.strong,{children:"自动（2.1+）"}),"。否则请选择 ",(0,i.jsx)(e.strong,{children:"旧版（2.0）"})," 或 ",(0,i.jsx)(e.strong,{children:"旧版（1.0）"}),"。较旧的版本安全性较低。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:'"[CIFS]<sup>2</sup> 远程共享"'})}),"：存储服务器上共享的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:'"[CIFS]<sup>2</sup> 用户名"'})}),"：可选。连接到存储服务器时使用的用户名。域账户请使用用户主体名称（User Principal Name）。例如：",(0,i.jsx)(e.code,{children:"user@domain.com"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:'"[CIFS]<sup>2</sup> 密码"'})}),"：可选。连接到存储服务器时使用的密码。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.sup,{children:"1"})," ",(0,i.jsxs)(e.em,{children:["前缀为 ",(0,i.jsx)(e.code,{children:"[NFS]"})," 的选项仅适用于 NFS 目标。"]}),(0,i.jsx)(e.br,{}),`
`,(0,i.jsx)(e.sup,{children:"2"})," ",(0,i.jsxs)(e.em,{children:["前缀为 ",(0,i.jsx)(e.code,{children:"[CIFS]"})," 的选项仅适用于 CIFS 目标。"]}),(0,i.jsx)(e.br,{})]}),`
`,(0,i.jsxs)(e.h5,{id:"用途类型",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用途类型",children:"#"}),"用途类型"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"备份"})}),"：该存储将成为备份位置。您可以在 ",(0,i.jsx)(e.strong,{children:"备份"})," 页面上为自动备份和手动备份选择它。您添加的第一个具有此用途的存储将成为默认本地备份位置。详情请参阅",(0,i.jsx)(e.a,{href:"#default-local-backup-location",children:"默认本地备份位置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"媒体"})}),"：将在 ",(0,i.jsx)(e.code,{children:"/media"})," 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"共享"})}),"：将在 ",(0,i.jsx)(e.code,{children:"/share"})," 下创建一个以您为存储命名的名称命名的新目录。Home Assistant 和应用可以访问此目录。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"默认本地备份位置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认本地备份位置",children:"#"}),"默认本地备份位置"]}),`
`,(0,i.jsxs)(e.p,{children:["默认情况下，您添加的第一个具有 ",(0,i.jsx)(e.strong,{children:"备份"})," 用途的存储将成为您的默认本地备份位置。它可以是网络存储或本地磁盘。"]}),`
`,(0,i.jsx)(e.p,{children:"默认本地备份位置用于没有指定自身位置的备份。这适用于以下备份："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 在更新应用之前创建的备份。"}),`
`,(0,i.jsx)(e.li,{children:"如果您尚未设置自动备份，Home Assistant 在更新 Home Assistant Core 或 Home Assistant Operating System 之前创建的备份。如果已设置，这些备份将存储在您的自动备份所在的位置。"}),`
`,(0,i.jsxs)(e.li,{children:["您使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_full/index.html",children:(0,i.jsx)(e.strong,{children:"创建完整备份"})})," 或 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_partial/index.html",children:(0,i.jsx)(e.strong,{children:"创建部分备份"})})," 动作创建的备份（如果您将 ",(0,i.jsx)(e.strong,{children:"位置"})," 留空）。这包括自动化使用这些动作创建的备份。"]}),`
`,(0,i.jsxs)(e.li,{children:["您在命令行上使用 ",(0,i.jsx)(e.code,{children:"ha backups new"})," 创建的备份（如果您不使用 ",(0,i.jsx)(e.code,{children:"--location"})," 选项）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"ha core update --backup"})," 和 ",(0,i.jsx)(e.code,{children:"ha apps update --backup"})," 在更新之前创建的备份。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["您在 ",(0,i.jsx)(e.strong,{children:"备份"})," 页面上创建的备份（包括自动备份）将存储在您在该页面选择的位置。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#defining-backup-locations",children:"定义备份位置"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"更改默认本地备份位置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改默认本地备份位置",children:"#"}),"更改默认本地备份位置"]}),`
`,(0,i.jsx)(e.p,{children:"要更改默认本地备份位置，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/backup/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/backup.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"配置备份设置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在右上角，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,i.jsx)(e.strong,{children:"更改默认动作位置"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"默认位置"})," 下，选择您要使用的存储，然后选择 ",(0,i.jsx)(e.strong,{children:"保存"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果没有看到您的存储，请检查您是否以 ",(0,i.jsx)(e.strong,{children:"备份"})," 用途添加了它。列表仅显示具有此用途的存储。"]}),`
`,(0,i.jsxs)(e.li,{children:["要将这些备份重新存储在系统本身上，请选择 ",(0,i.jsx)(e.strong,{children:"使用数据盘进行备份"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"本地磁盘存储",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地磁盘存储",children:"#"}),"本地磁盘存储"]}),`
`,(0,i.jsx)(e.p,{children:"您还可以添加连接到系统的磁盘（例如内置硬盘或 USB 驱动器），并将其用于媒体、共享文件或备份。Home Assistant 会挂载该磁盘，并在重启后重新连接它。"}),`
`,(0,i.jsx)(e.p,{children:"磁盘必须已经完成格式化。支持以下文件系统："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"ext4、ext3 和 ext2"}),`
`,(0,i.jsxs)(e.li,{children:["FAT 和 FAT32，显示为 ",(0,i.jsx)(e.code,{children:"vfat"})]}),`
`,(0,i.jsx)(e.li,{children:"exFAT"}),`
`,(0,i.jsx)(e.li,{children:"NTFS"}),`
`,(0,i.jsx)(e.li,{children:"Btrfs"}),`
`,(0,i.jsx)(e.li,{children:"F2FS（需要 Home Assistant Operating System 18.3 或更高版本）"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 不会为您格式化磁盘。如果您的磁盘使用其他文件系统，请先在计算机上对其进行格式化。"}),`
`,(0,i.jsxs)(e.h3,{id:"添加本地磁盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加本地磁盘",children:"#"}),"添加本地磁盘"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 UI 中前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"添加存储"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于 ",(0,i.jsx)(e.strong,{children:"类型"}),"，选择 ",(0,i.jsx)(e.strong,{children:"本地磁盘"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"填写磁盘的其余信息。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"连接"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"本地磁盘配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地磁盘配置",children:"#"}),"本地磁盘配置"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"名称"})}),"：这是将用于系统上已挂载目录的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"用途"})}),"：选择您希望如何使用该磁盘。有关选项，请参阅",(0,i.jsx)(e.a,{href:"#usage-types",children:"用途类型"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"磁盘"})}),"：您要使用的磁盘。已被使用或属于 Home Assistant 的磁盘不会列出。如果在此对话框打开时连接磁盘，请关闭对话框并重新打开以查看该磁盘。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"只读"})}),"：Home Assistant 从磁盘读取数据，但从不写入。写保护的磁盘只能以只读方式添加。备份存储不能为只读。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"保持本地磁盘连接",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保持本地磁盘连接",children:"#"}),"保持本地磁盘连接"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 通过文件系统标识符（而不是诸如 ",(0,i.jsx)(e.code,{children:"/dev/sda1"})," 之类的设备名称）来记住磁盘。设备名称在重启后或移动驱动器后可能会改变，因此无论哪种情况，您的存储都能继续工作。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果磁盘断开连接，或在系统启动时缺失，Home Assistant 会在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 创建一个修复问题。在磁盘断开连接期间，任何使用该磁盘文件夹的操作都会收到错误，而不会写入内部存储。"]}),`
`,(0,i.jsxs)(e.p,{children:["重新连接磁盘后，Home Assistant 可能需要最多 15 分钟才能重新挂载它，之后修复问题会自行清除。要立即挂载磁盘，请打开该修复问题并选择 ",(0,i.jsx)(e.strong,{children:"重新加载"}),"。如果磁盘使用 Btrfs，并且您在修复问题出现之前重新连接了它，请重启系统以再次使用该磁盘。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您不再想使用该磁盘，请打开该修复问题并选择 ",(0,i.jsx)(e.strong,{children:"移除"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"忘记密码与密码重置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#忘记密码与密码重置",children:"#"}),"忘记密码与密码重置"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您忘记了密码，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/locked_out/index.html",children:"我把自己锁在外面了！"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置检查",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置检查",children:"#"}),"配置检查"]}),`
`,(0,i.jsx)(e.p,{children:"在更改配置或自动化文件后，请在重启 Home Assistant Core 之前检查配置是否有效。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-ui-运行配置检查",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-ui-运行配置检查",children:"#"}),"从 UI 运行配置检查"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(e.strong,{children:"Check and restart"})," 部分中，选择 ",(0,i.jsx)(e.strong,{children:"Check configuration"}),` 按钮。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这是为了确保在重启 Home Assistant 之前没有语法错误。"}),`
`,(0,i.jsx)(e.li,{children:"它会检查 YAML 是否有效以及配置结构是否有效。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果需要进行更全面的配置检查，请",(0,i.jsx)(e.a,{href:"#running-a-configuration-check-from-the-cli",children:"从 CLI 运行检查"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"从-cli-运行配置检查",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-cli-运行配置检查",children:"#"}),"从 CLI 运行配置检查"]}),`
`,(0,i.jsx)(e.p,{children:"使用以下命令检查配置是否有效。命令行配置检查会验证 YAML 文件，检查配置结构是否有效，以及其他一些元素。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" check"})]})})})}),`
`,(0,i.jsxs)(e.h2,{id:"home-assistant-版本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-版本",children:"#"}),"Home Assistant 版本"]}),`
`,(0,i.jsxs)(e.p,{children:["要查看您的系统正在运行哪个版本，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/info/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/info.svg",alt:"Open 设置 > 关于 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"功能预览",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能预览",children:"#"}),"功能预览"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您想预览即将推出的功能，可以在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open 设置 > 系统 > Labs in your Home Assistant instance."})})," 下启用预览。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Labs"})," 允许您预览已稳定但仍在微调中的精选功能。预览不同于安装测试版或开发版，后者用于开发和测试。"]}),`
`,(0,i.jsxs)(e.p,{children:["更多信息，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/labs.html",children:"Labs 文档"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"运行测试版",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行测试版",children:"#"}),"运行测试版"]}),`
`,(0,i.jsx)(e.p,{children:"如果您想在其他人之前测试下一个版本，可以安装测试版。"}),`
`,(0,i.jsxs)(e.h3,{id:"运行开发版本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行开发版本",children:"#"}),"运行开发版本"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你想始终使用最前沿的 Home Assistant Core 开发分支，可以升级到 ",(0,i.jsx)(e.code,{children:"dev"}),"。"]}),`
`,(0,i.jsx)(a.P,{type:"caution",title:"Caution",children:(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.code,{children:"dev"})," 分支很可能不稳定。潜在后果包括数据丢失和实例损坏。"]})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"加入 dev 频道。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" options"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --channel"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dev"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"重新加载 Home Assistant Supervisor。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reload"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"将 Home Assistant Core 更新到最新的 dev 版本。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --backup"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.em,{children:"这里的"})," ",(0,i.jsx)(e.code,{children:"--backup"})," ",(0,i.jsx)(e.em,{children:"参数可确保你对当前设置进行部分备份，以备需要降级时使用。"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"运行特定版本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行特定版本",children:"#"}),"运行特定版本"]}),`
`,(0,i.jsxs)(e.p,{children:["您不必运行最新版本的 Home Assistant Core。您也可以运行特定版本。例如，某次更新可能会导致您使用的某个集成出现问题。此时，您可以继续使用之前的版本，直到修复版本发布。要回退到较早的版本，请参阅",(0,i.jsx)(e.a,{href:"#downgrading-to-an-earlier-version",children:"降级到较早的版本"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"要安装特定版本的 Home Assistant Core，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索并选择 ",(0,i.jsx)(e.strong,{children:"安装更新"})," 动作。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"目标"})," 下，选择 ",(0,i.jsx)(e.strong,{children:"添加目标"}),"，并搜索 ",(0,i.jsx)(e.code,{children:"Home Assistant Core"}),"。然后，选择 ",(0,i.jsx)(e.strong,{children:"Home Assistant Core"})," 设备的 ",(0,i.jsx)(e.strong,{children:"更新"})," 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"版本"}),`，并输入您想要安装的版本。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["例如：",(0,i.jsx)(e.code,{children:"2026.12.0"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["可选：要先为当前设置创建备份，请选择 ",(0,i.jsx)(e.strong,{children:"备份"}),"，并将其开启。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"执行动作"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：Home Assistant 会安装该版本并重新启动。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["您也可以使用命令行（CLI）。下面的示例展示了如何升级到 ",(0,i.jsx)(e.code,{children:"2026.12.0"}),"。要了解如何在 Home Assistant 中开始使用命令行，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-ssh-app",children:"SSH 应用设置说明"}),"。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 2026.12.0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --backup"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"--backup"})," 标志会先为您的当前设置创建一个备份。如果您以后需要回退，可以将其恢复。"]}),`
`,(0,i.jsxs)(e.h4,{id:"降级到较早的版本",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#降级到较早的版本",children:"#"}),"降级到较早的版本"]}),`
`,(0,i.jsxs)(e.p,{children:["要回退到较早的版本，请恢复备份。请使用您在运行该版本时创建的备份。有关步骤，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"恢复备份"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"您也可以在不使用备份的情况下安装较早的版本。但这不会撤销较新版本对您的数据所做的更改。例如，某次更新可能会将您的数据库转换为新的格式，也可能会转换某些集成的设置。较早的版本无法读取新格式。这样，您的历史记录将停止记录，某些集成也无法加载。"}),`
`,(0,i.jsx)(e.p,{children:"对于默认数据库，请使用同时包含 Home Assistant 设置和数据库的备份。如果您使用托管在外部服务器上的数据库，还应恢复在运行较早版本时创建的单独数据库备份。恢复这些备份会将其中包含的数据恢复到您创建备份时的时间点。之后对该数据的任何更改都将丢失。"}),`
`,(0,i.jsx)(e.p,{children:"恢复备份还会恢复您当时运行的 Home Assistant 版本。当您从备份中恢复 Home Assistant 设置时，就会发生这种情况。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用外部数据盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用外部数据盘",children:"#"}),"使用外部数据盘"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant Operating System 支持将数据存储在辅助存储介质上。例如，可以是第二块内置 SSD 或 HDD，也可以是通过 USB 连接的 SSD 或 HDD。该数据盘不仅包含用户数据，还包含大部分 Home Assistant 软件，包括 Home Assistant Core 和附加组件。这意味着一块高速的数据盘将使整个系统快得多。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/haos/usb-data-disk.png",alt:"展示数据盘功能架构的示意图"})}),`
`,(0,i.jsxs)(e.p,{children:["您可以在现有安装上使用数据盘功能而不会丢失数据。系统会自动将现有数据移动到外部数据盘。开始之前，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建一个备份"}),"，其中包含所有内容，并",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#downloading-your-local-backups",children:"下载该备份"}),"。"]}),`
`,(0,i.jsx)(a.P,{type:"caution",title:"Caution",children:(0,i.jsx)(e.p,{children:`
目标磁盘上的所有数据都将被覆盖！`})}),`
`,(0,i.jsx)(a.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
外部数据盘的存储容量必须大于现有（启动）磁盘的存储容量。`})}),`
`,(0,i.jsx)(a.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
如果您之前在 Home Assistant Operating System 中使用过某块数据盘，则需要先使用主机电脑删除其所有分区，`,(0,i.jsx)(e.em,{children:"然后"}),"才能再次将其用作数据盘。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"使用-ui-移动数据分区",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-ui-移动数据分区",children:"#"}),"使用 UI 移动数据分区"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"将数据盘连接到您的系统。"}),`
`,(0,i.jsxs)(e.li,{children:["在 UI 中前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"移动数据盘"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"从可用设备列表中选择该数据盘。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"移动"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"根据数据量的大小，这可能需要一段时间。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"使用-cli-移动数据分区",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-cli-移动数据分区",children:"#"}),"使用 CLI 移动数据分区"]}),`
`,(0,i.jsx)(e.p,{children:"要查看当前的数据盘，请使用："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" os"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"..."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"data_disk:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/mmcblk1p4"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"..."})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["要获取 ",(0,i.jsx)(e.code,{children:"datadisk"})," 可使用的潜在目标列表："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" os"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" datadisk"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" list"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["要开始移动到新数据盘，请使用 ",(0,i.jsx)(e.code,{children:"move"})," 命令："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" os"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" datadisk"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" move"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/sdx"})]})})})}),`
`,(0,i.jsx)(e.p,{children:"系统将准备数据盘并立即重启。重启可能需要 10 分钟或更长时间，具体取决于新数据盘的速度；请耐心等待！"}),`
`,(0,i.jsx)(a.P,{type:"warning",title:"Warning",children:(0,i.jsx)(e.p,{children:`
使用 USB 连接的 SSD 可能会消耗相当多的电力。例如，在 Raspberry Pi 3 上，官方 Raspberry Pi 电源（PSU）只能提供 2.5A，这可能过于紧张。如果遇到问题，请使用功率更大的电源。或者使用带供电的 USB 集线器：将集线器连接到 Raspberry Pi 的一个 USB 接口，并将 SSD 连接到集线器。在这种设置下，集线器的电源将为所连接的设备供电。`})}),`
`,(0,i.jsxs)(e.h3,{id:"将外部数据盘迁移到另一个系统",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将外部数据盘迁移到另一个系统",children:"#"}),"将外部数据盘迁移到另一个系统"]}),`
`,(0,i.jsx)(e.p,{children:`本节介绍如何将外部数据盘从一个系统移动到另一个系统。
如果以下情况符合您的使用场景，这可能是一个可行的选择：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您已经有一个正在使用外部数据盘的、正常运行的 Home Assistant 实例（系统 1）。"}),`
`,(0,i.jsx)(e.li,{children:"您有另一个新的 Home Assistant 实例（系统 2）。"}),`
`,(0,i.jsx)(e.li,{children:"您现在想在系统 2 上使用系统 1 的数据盘。"}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["目标是将数据从系统 1 迁移到系统 2。一种方法是",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"恢复备份"}),"。另一种方法是移动数据盘。如果您的外部磁盘上有大量数据，或者您的外部磁盘比新系统拥有更大的存储容量，这可能是一个值得考虑的选项。"]}),`
`,(0,i.jsxs)(e.h4,{id:"前提条件-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"一个使用外部数据盘的 Home Assistant 实例（系统 1）"}),`
`,(0,i.jsx)(e.li,{children:"一个您想将外部数据盘移动到其上的 Home Assistant 实例（系统 2）"}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"将外部数据盘迁移到另一个系统-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将外部数据盘迁移到另一个系统-1",children:"#"}),"将外部数据盘迁移到另一个系统"]}),`
`,(0,i.jsx)(e.p,{children:"要将外部数据盘从一个系统迁移到另一个系统，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html",children:"为两个系统创建备份"}),"，并将这些备份存储在另一个系统上（并非严格必要，但为以防万一建议这样做，至少对重要数据而言）。"]}),`
`,(0,i.jsx)(e.li,{children:"关闭系统 1 并取出数据盘。"}),`
`,(0,i.jsx)(e.li,{children:"确保系统 2 已安装 Home Assistant OS，并且 Home Assistant 已启动并运行。此时 Home Assistant 正在使用启动盘（如 SD 卡）上的数据盘（分区）。"}),`
`,(0,i.jsxs)(e.li,{children:["确保系统 2 已完成基本的",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"入门引导"}),"步骤，包括自动发现设备的最后几个步骤。"]}),`
`,(0,i.jsxs)(e.li,{children:["将外部磁盘插入系统 2，然后前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open Settings > System in your Home Assistant instance."})}),"。接着，选择右上角的电源 [mdi:power] 图标，选择 ",(0,i.jsx)(e.strong,{children:"更多选项"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"重启系统"}),`。
结果：将显示一个修复问题 `,(0,i.jsx)(e.strong,{children:"检测到多个数据盘"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"出现该修复问题是因为系统 2 现在看到了两个名称相同的文件系统。重启期间，会与现有数据盘发生名称冲突，因为无法确定应使用哪个文件系统。这可能导致系统随机选择其中一个。因此您必须做出决定。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`打开该修复问题并选择以下选项之一：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"使用检测到的数据盘代替当前系统"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这将覆盖系统 2 当前的文件系统，改用您的外部数据盘。"}),`
`,(0,i.jsx)(e.li,{children:"您将无法再访问当前的 Home Assistant 数据。它将被标记为非活动数据盘。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`如果您改变了使用外部数据盘的想法：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"拔出外部数据盘。"}),`
`,(0,i.jsxs)(e.li,{children:["如果由于某种原因无法拔出外部数据盘，请选择 ",(0,i.jsx)(e.strong,{children:"标记为非活动数据盘（重命名文件系统）"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"这可确保重启后不会发生名称冲突。"}),`
`,(0,i.jsx)(e.li,{children:"这也意味着您无法使用存储在外部磁盘上的文件系统。"}),`
`,(0,i.jsx)(e.li,{children:"您将继续使用系统 2 当前的文件系统。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,`
`,(0,i.jsxs)(e.h2,{id:"通过命令行使用-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过命令行使用-home-assistant",children:"#"}),"通过命令行使用 Home Assistant"]}),`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-ssh-app",children:"SSH 应用"})," 的命令行中，你可以使用 ",(0,i.jsx)(e.code,{children:"ha"})," 命令来获取日志、查看已连接硬件的详细信息等。"]}),`
`,(0,i.jsxs)(e.h3,{id:"home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant",children:"#"}),"Home Assistant"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" check"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" logs"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" options"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rebuild"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" restart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --safe-mode"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stats"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"supervisor",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#supervisor",children:"#"}),"Supervisor"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" logs"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reload"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" supervisor"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"主机",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主机",children:"#"}),"主机"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" reboot"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" shutdown"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"硬件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件",children:"#"}),"硬件"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hardware"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hardware"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" audio"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"使用示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用示例",children:"#"}),"使用示例"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Home Assistant 更新到特定版本，请使用以下命令："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --version"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" x.y.z"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["将 ",(0,i.jsx)(e.code,{children:"x.y.z"})," 替换为你想要的版本，例如 ",(0,i.jsx)(e.code,{children:"--version 2026.12.0"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["你可以输入 ",(0,i.jsx)(e.code,{children:"ha help"})," 来更好地了解 CLI 的功能："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"The Home Assistant CLI is a small and simple command line utility that allows"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"you to control and configure different aspects of Home Assistant"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Usage:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  ha [command]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Available Commands:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  apps              Install, update, remove and configure Home Assistant apps"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  audio             Audio device handling."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  authentication    Authentication for Home Assistant users."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  available-updates Provides information about current pending updates"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  backups           Create, restore and remove backups"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  banner            Prints the CLI Home Assistant banner along with some useful information"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  cli               Get information, update or configure the Home Assistant cli backend"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  completion        Generate the autocompletion script for the specified shell"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  core              Provides control of the Home Assistant Core"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  dns               Get information, update or configure the Home Assistant DNS server"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  docker            Docker backend specific for info and OCI configuration"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  hardware          Provides hardware information about your system"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  help              Help about any command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  host              Control the host/system that Home Assistant is running on"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  info              Provides a general Home Assistant information overview"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  jobs              Get information and manage running jobs"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  mounts            Get information, update or configure mounts in Supervisor"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  multicast         Get information, update or configure the Home Assistant Multicast"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  network           Network specific for updating, info and configuration imports"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  observer          Get information, update or configure the Home Assistant observer"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  os                Operating System specific for updating, info and configuration imports"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  refresh-updates   Reload stores and version information"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  resolution        Resolution center of Supervisor, show issues and suggest solutions"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  security          Get information and manage security functionality"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  store             Install and update Home Assistant apps and manage stores"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  supervisor        Monitor, control and configure the Home Assistant Supervisor"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  time              Get information or configure Home Assistant OS time settings"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"Flags:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --api-token string   Home Assistant Supervisor API token"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --config string      Optional config file (default is $HOME/.homeassistant.yaml)"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --endpoint string    Endpoint for Home Assistant Supervisor (default is 'supervisor')"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"  -h, --help               help for ha"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --log-level string   Log level (defaults to WARN)"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --no-progress        Disable the progress spinner"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"      --raw-json           Output raw JSON from the API"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:'Use "ha [command] --help" for more information about a command.'})})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"控制台访问",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#控制台访问",children:"#"}),"控制台访问"]}),`
`,(0,i.jsx)(e.p,{children:"你也可以通过直接连接的键盘和显示器（即控制台）访问 Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.h4,{id:"从命令行清除数据盘",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从命令行清除数据盘",children:"#"}),"从命令行清除数据盘"]}),`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant Operating System 中，",(0,i.jsx)(e.code,{children:"ha os datadisk wipe"})," 命令会清除数据盘。该命令会删除所有用户数据以及 Home Assistant Core、Supervisor 和所有已安装的应用。"]}),`
`,(0,i.jsxs)(e.p,{children:["命令 ",(0,i.jsx)(e.code,{children:"ha os datadisk wipe"})," 会将数据分区（无论是 eMMC 内部分区、SD 卡，还是外接的数据盘）标记为在下次重启时清除。该命令会自动重启系统。重启后，数据将被清除。随后系统继续启动，并重新安装所有 Home Assistant 组件的最新版本。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"ha os datadisk wipe"})," 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。"]}),`
`,(0,i.jsx)(e.p,{children:"某些系统配有可清除数据盘的重置按钮。能否使用该按钮取决于你的系统："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 5，请使用上述命令行步骤。"}),`
`,(0,i.jsxs)(e.li,{children:["如果你的 Home Assistant Yellow 搭载 Raspberry Pi Compute Module 4，则有一个用于清除数据盘的红色硬件按钮。请按照",(0,i.jsx)(e.a,{href:"https://support.nabucasa.com/hc/articles/25463622043165",rel:"noopener noreferrer",target:"_blank",children:"重置 Home Assistant Yellow"})," 中的步骤操作。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你的 Home Assistant Green，则有一个用于清除数据盘的黑色硬件按钮。请按照",(0,i.jsx)(e.a,{href:"https://support.nabucasa.com/hc/en-us/articles/25161225495837",rel:"noopener noreferrer",target:"_blank",children:"重置 Home Assistant Green"})," 中的步骤操作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"从命令行列出所有用户",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从命令行列出所有用户",children:"#"}),"从命令行列出所有用户"]}),`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant Operating System 中，",(0,i.jsx)(e.code,{children:"ha auth list"})," 命令会列出你的 Home Assistant 中注册的所有用户。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"ha auth list"})," 命令只能在本地终端中运行。请连接显示器和键盘并使用终端。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fos.md"]={toc:[{id:"配置文件访问权限",text:"配置文件访问权限",depth:2},{id:"安装和使用-samba-share-附加组件",text:"安装和使用 Samba share 附加组件",depth:3},{id:"安装和使用-studio-code-server-附加组件",text:"安装和使用 Studio Code Server 附加组件",depth:3},{id:"安装和使用-file-editor-附加组件",text:"安装和使用 File editor 附加组件",depth:3},{id:"安装和使用-ssh-附加组件",text:"安装和使用 SSH 附加组件",depth:3},{id:"备份",text:"备份",depth:2},{id:"替代方法使用-home-assistant-命令行界面创建备份",text:"替代方法：使用 Home Assistant 命令行界面创建备份",depth:3},{id:"更新-home-assistant",text:"更新 Home Assistant",depth:2},{id:"更新-home-assistant-operating-system",text:"更新 Home Assistant Operating System",depth:3},{id:"前提条件",text:"前提条件",depth:4},{id:"更新-home-assistant-operating-system-1",text:"更新 Home Assistant Operating System",depth:4},{id:"关于更新期间使用的启动槽位",text:"关于更新期间使用的启动槽位",depth:4},{id:"更改所使用的启动槽位",text:"更改所使用的启动槽位",depth:4},{id:"更新-home-assistant-core",text:"更新 Home Assistant Core",depth:3},{id:"前提条件-1",text:"前提条件",depth:4},{id:"更新-home-assistant-core-1",text:"更新 Home Assistant Core",depth:4},{id:"网络存储",text:"网络存储",depth:2},{id:"添加新的网络存储",text:"添加新的网络存储",depth:3},{id:"网络存储配置",text:"网络存储配置",depth:4},{id:"默认本地备份位置",text:"默认本地备份位置",depth:3},{id:"更改默认本地备份位置",text:"更改默认本地备份位置",depth:3},{id:"本地磁盘存储",text:"本地磁盘存储",depth:2},{id:"添加本地磁盘",text:"添加本地磁盘",depth:3},{id:"本地磁盘配置",text:"本地磁盘配置",depth:4},{id:"保持本地磁盘连接",text:"保持本地磁盘连接",depth:3},{id:"忘记密码与密码重置",text:"忘记密码与密码重置",depth:2},{id:"配置检查",text:"配置检查",depth:2},{id:"从-ui-运行配置检查",text:"从 UI 运行配置检查",depth:3},{id:"从-cli-运行配置检查",text:"从 CLI 运行配置检查",depth:3},{id:"home-assistant-版本",text:"Home Assistant 版本",depth:2},{id:"功能预览",text:"功能预览",depth:3},{id:"运行测试版",text:"运行测试版",depth:3},{id:"运行开发版本",text:"运行开发版本",depth:3},{id:"运行特定版本",text:"运行特定版本",depth:3},{id:"降级到较早的版本",text:"降级到较早的版本",depth:4},{id:"使用外部数据盘",text:"使用外部数据盘",depth:2},{id:"使用-ui-移动数据分区",text:"使用 UI 移动数据分区",depth:3},{id:"使用-cli-移动数据分区",text:"使用 CLI 移动数据分区",depth:3},{id:"将外部数据盘迁移到另一个系统",text:"将外部数据盘迁移到另一个系统",depth:3},{id:"前提条件-2",text:"前提条件",depth:4},{id:"将外部数据盘迁移到另一个系统-1",text:"将外部数据盘迁移到另一个系统",depth:4},{id:"通过命令行使用-home-assistant",text:"通过命令行使用 Home Assistant",depth:2},{id:"home-assistant",text:"Home Assistant",depth:3},{id:"supervisor",text:"Supervisor",depth:3},{id:"主机",text:"主机",depth:3},{id:"硬件",text:"硬件",depth:3},{id:"使用示例",text:"使用示例",depth:3},{id:"控制台访问",text:"控制台访问",depth:3},{id:"从命令行清除数据盘",text:"从命令行清除数据盘",depth:4},{id:"从命令行列出所有用户",text:"从命令行列出所有用户",depth:4}],title:"常见任务 - Home Assistant Operating System",headingTitle:"常见任务 - Home Assistant Operating System",frontmatter:{title:"常见任务 - Home Assistant Operating System",description:"针对 Home Assistant Operating System 安装的特定任务，例如更新操作系统、使用网络存储以及访问底层系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation:"os",installation_name:"Operating System",related:[{docs:"/docs/configuration/"}],search:!1},description:"针对 Home Assistant Operating System 安装的特定任务，例如更新操作系统、使用网络存储以及访问底层系统。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);