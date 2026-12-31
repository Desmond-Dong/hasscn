"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["lx1"],{os(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function a(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"将媒体添加到-home-assistant",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将媒体添加到-home-assistant",children:"#"}),"将媒体添加到 Home Assistant"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 内置了一个媒体浏览器，可用于浏览、查看和播放本地媒体文件。此功能在 Home Assistant Operating System 和 Home Assistant Container 上可用。您可以在侧边栏的 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/media_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/media_browser.svg",alt:"Open 媒体 > 我的媒体 in your Home Assistant instance."})})," 中找到它。有关浏览和播放媒体的更多信息，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_source/index.html",children:"媒体源"})," 集成。"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant Operating System 上，媒体文件夹会自动创建并可直接使用。在 Home Assistant Container 上，您需要在启动容器时将一个卷挂载到 ",(0,n.jsx)(s.code,{children:"/media"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用媒体浏览器添加媒体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用媒体浏览器添加媒体",children:"#"}),"使用媒体浏览器添加媒体"]}),`
`,(0,n.jsx)(s.p,{children:"您可以使用内置的媒体浏览器添加媒体文件。此方法适合一次上传少量文件。"}),`
`,(0,n.jsx)(s.p,{children:"您可以添加图片、视频和音频文件。每个文件最大为 20 MB。文件会放入您当前打开的文件夹中。此方法不支持创建文件夹。"}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"管理员权限。"}),`
`,(0,n.jsxs)(s.li,{children:["在 Home Assistant Container 上，需要一个",(0,n.jsx)(s.a,{href:"/more-info/local-media/setup-media",children:"本地媒体文件夹"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"使用媒体浏览器添加媒体-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用媒体浏览器添加媒体-1",children:"#"}),"使用媒体浏览器添加媒体"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/media_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/media_browser.svg",alt:"Open 媒体 > 我的媒体 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"打开您想要添加文件的文件夹。"}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 [mdi:folder-edit] ",(0,n.jsx)(s.strong,{children:"管理"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["结果：",(0,n.jsx)(s.strong,{children:"媒体管理"}),"对话框打开。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择 [mdi:upload] ",(0,n.jsx)(s.strong,{children:"添加媒体"}),`，然后在您的设备上选择文件。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["结果：文件会显示在列表中。如果文件无法上传，Home Assistant 会显示 ",(0,n.jsx)(s.strong,{children:"Upload failed"}),"（上传失败）及原因。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果您上传了错误的文件，可以",(0,n.jsx)(s.a,{href:"#removing-media-using-the-media-browser",children:"将其移除"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用媒体浏览器移除媒体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用媒体浏览器移除媒体",children:"#"}),"使用媒体浏览器移除媒体"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用内置的媒体浏览器移除媒体文件。此方法适合一次删除少量文件。此方法不支持删除文件夹。如果文件夹中只包含其他文件夹，对话框会显示 ",(0,n.jsx)(s.strong,{children:"Folders cannot be managed via the UI."}),"（无法通过用户界面管理文件夹。）"]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"管理员权限。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"使用媒体浏览器移除媒体-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用媒体浏览器移除媒体-1",children:"#"}),"使用媒体浏览器移除媒体"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/media_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/media_browser.svg",alt:"Open 媒体 > 我的媒体 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"打开包含这些文件的文件夹。"}),`
`,(0,n.jsxs)(s.li,{children:["在右上角，选择 [mdi:folder-edit] ",(0,n.jsx)(s.strong,{children:"管理"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["勾选您想要移除的每个文件的复选框。要选择所有文件，请选择 ",(0,n.jsx)(s.strong,{children:"全选"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["结果：",(0,n.jsx)(s.strong,{children:"添加媒体"}),"按钮会变为带有文件数量的 ",(0,n.jsx)(s.strong,{children:"删除"}),"按钮，例如 ",(0,n.jsx)(s.strong,{children:"Delete 2"}),"（删除 2 个）。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"删除"}),"按钮。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"确定"}),"以确认。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"在-home-assistant-os-上使用网络文件共享添加媒体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-os-上使用网络文件共享添加媒体",children:"#"}),"在 Home Assistant OS 上使用网络文件共享添加媒体"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您正在运行 Home Assistant Operating System，可以使用 ",(0,n.jsx)(s.strong,{children:"Samba share"})," 应用进行批量文件传输。此方法适合使用电脑的文件资源管理器（File Explorer、macOS Finder 或 Linux 文件管理器）一次传输大文件或大量文件。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["要安装并使用 Samba share 应用，请按照",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-share-app",children:"安装和使用 Samba share 应用"}),"中的说明操作。"]}),`
`,(0,n.jsx)(s.li,{children:"设置完成后，您可以在文件资源管理器中通过拖放将媒体文件复制或移动到您的设备上。"}),`
`,(0,n.jsx)(s.li,{children:"您还可以创建文件夹来整理您的媒体。"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["其他应用（如 ",(0,n.jsx)(s.strong,{children:"Terminal & SSH"}),"）也可以访问媒体文件夹。"]}),`
`,(0,n.jsxs)(s.h2,{id:"在-home-assistant-container-上添加媒体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-container-上添加媒体",children:"#"}),"在 Home Assistant Container 上添加媒体"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant Container 上，您的媒体文件夹是主机上的一个文件夹，在容器中挂载为 ",(0,n.jsx)(s.code,{children:"/media"}),"。在更新或重新创建容器时，该挂载会保留您的文件。您可以直接在主机上向此文件夹添加文件。此方法适合添加大量文件，或使用文件夹整理您的媒体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant Container 安装类型。"}),`
`,(0,n.jsxs)(s.li,{children:["在 Home Assistant Container 上添加媒体文件之前，您需要在启动容器时将一个卷挂载到 ",(0,n.jsx)(s.code,{children:"/media"})," 目录，以",(0,n.jsx)(s.a,{href:"/more-info/local-media/setup-media",children:"设置本地媒体文件夹"}),"。此操作必须在容器启动时完成。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"在-home-assistant-container-上添加媒体-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-container-上添加媒体-1",children:"#"}),"在 Home Assistant Container 上添加媒体"]}),`
`,(0,n.jsx)(s.p,{children:"挂载卷之后，您可以直接向主机上的文件夹添加媒体文件。这使您可以直接访问文件系统来添加媒体文件并创建文件夹进行整理。"}),`
`,(0,n.jsx)(s.p,{children:"您的媒体会自动显示在 Home Assistant 媒体浏览器中。您可以通过以下方式管理文件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["使用",(0,n.jsx)(s.a,{href:"#adding-media-using-the-media-browser",children:"内置媒体浏览器"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"在主机上直接访问文件系统。"}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Flocal-media%2Fadd-media.md"]={toc:[{id:"使用媒体浏览器添加媒体",text:"使用媒体浏览器添加媒体",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"使用媒体浏览器添加媒体-1",text:"使用媒体浏览器添加媒体",depth:3},{id:"使用媒体浏览器移除媒体",text:"使用媒体浏览器移除媒体",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"使用媒体浏览器移除媒体-1",text:"使用媒体浏览器移除媒体",depth:3},{id:"在-home-assistant-os-上使用网络文件共享添加媒体",text:"在 Home Assistant OS 上使用网络文件共享添加媒体",depth:2},{id:"在-home-assistant-container-上添加媒体",text:"在 Home Assistant Container 上添加媒体",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"在-home-assistant-container-上添加媒体-1",text:"在 Home Assistant Container 上添加媒体",depth:3}],title:"将媒体添加到 Home Assistant",headingTitle:"将媒体添加到 Home Assistant",frontmatter:{title:"将媒体添加到 Home Assistant",description:"有关如何将媒体添加到 Home Assistant 的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/actions/media_player.play_media/"},{title:"播放指定媒体动作"},{docs:"/integrations/media_source/#identifying-a-media-source-from-the-media-browser"},{title:"从媒体浏览器中识别媒体源"}],search:!1},description:"有关如何将媒体添加到 Home Assistant 的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);