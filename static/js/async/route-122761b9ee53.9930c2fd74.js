"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bo"],{tf(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"安装和管理应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装和管理应用",children:"#"}),"安装和管理应用"]}),`
`,(0,i.jsx)(e.p,{children:"应用（Apps，以前称为加载项（add-on））是与 Home Assistant 在同一系统上一起运行的应用程序，例如文件编辑器。您可以从应用商店安装应用。对于您安装的每个应用，您可以选择它的启动方式、崩溃后是否重启，以及使用哪些网络端口。您还可以查看应用占用的系统资源，并卸载不再需要的应用。"}),`
`,(0,i.jsx)(e.p,{children:"应用仅在 Home Assistant Operating System 上可用。"}),`
`,(0,i.jsxs)(e.h2,{id:"应用商店",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用商店",children:"#"}),"应用商店"]}),`
`,(0,i.jsxs)(e.p,{children:["应用商店列出了您可以安装的应用。要打开它，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"应用商店按存储库对应用进行分组。存储库是某人发布的应用集合。应用商店默认包含以下存储库："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Official apps"})," 包含 Home Assistant 发布的应用。要浏览它们，请参阅",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/apps",rel:"noopener noreferrer",target:"_blank",children:"官方应用存储库"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Home Assistant Community Apps"})," 包含社区维护的应用。要浏览它们，请参阅 ",(0,i.jsx)(e.a,{href:"https://github.com/hassio-addons/repository",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Community Apps 存储库"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"ESPHome"})," 包含 ESPHome 项目的应用，例如 ESPHome Device Builder。要浏览它们，请参阅 ",(0,i.jsx)(e.a,{href:"https://github.com/esphome/home-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:"ESPHome 应用存储库"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Music Assistant"})," 包含 Music Assistant 项目的应用。要浏览它们，请参阅 ",(0,i.jsx)(e.a,{href:"https://github.com/music-assistant/home-assistant-addon",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant 应用存储库"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Local apps"})," 包含存储在您自己系统上的应用，例如您自己开发的应用。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["您还可以添加来自社区的应用存储库。具体步骤请参阅",(0,i.jsx)(e.a,{href:"#adding-an-app-repository",children:"添加应用存储库"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要检查应用的新版本，请在应用商店中选择 ",(0,i.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"Check for updates"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"添加应用存储库",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加应用存储库",children:"#"}),"添加应用存储库"]}),`
`,(0,i.jsx)(e.p,{children:"任何人都可以在自己的应用存储库中发布应用。要从此类存储库安装应用，请先将其添加到应用商店。"}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 无法保证来自其他存储库的应用的质量或安全性。应用可以访问您的系统和数据。请只添加您信任的作者提供的存储库。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["存储库的网址，例如 ",(0,i.jsx)(e.code,{children:"https://github.com/home-assistant/apps-example"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"存储库的作者通常会在其文档中列出该网址。在 GitHub 上，它就是存储库页面的网址。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"添加应用存储库的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加应用存储库的步骤",children:"#"}),"添加应用存储库的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"Repositories"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：",(0,i.jsx)(e.strong,{children:"Repositories"})," 页面会列出您的应用存储库。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Add"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Add repository"})," 对话框中，在 ",(0,i.jsx)(e.strong,{children:"URL"})," 下输入存储库的网址，然后选择 ",(0,i.jsx)(e.strong,{children:"Add"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：该存储库被添加到列表中。其应用会显示在应用商店中。"}),`
`,(0,i.jsxs)(e.li,{children:["如果存储库没有显示，请参阅",(0,i.jsx)(e.a,{href:"#an-added-repository-doesnt-show-up",children:"已添加的存储库没有显示"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除应用存储库",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除应用存储库",children:"#"}),"移除应用存储库"]}),`
`,(0,i.jsx)(e.p,{children:"如果您不再需要已添加存储库中的应用，可以移除该存储库。只有当该存储库中的应用均未安装时，才能移除它。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["该存储库中的应用均未安装。要卸载应用，请参阅",(0,i.jsx)(e.a,{href:"#uninstalling-an-app",children:"卸载应用"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"移除应用存储库的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除应用存储库的步骤",children:"#"}),"移除应用存储库的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"Repositories"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在存储库旁边，选择 ",(0,i.jsx)(e.strong,{children:"Remove"}),` [mdi:delete]。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果按钮呈灰色，说明该存储库中的应用仍在安装中。按钮会显示 ",(0,i.jsx)(e.strong,{children:"In use by installed apps"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Remove"})," 进行确认。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"安装应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装应用",children:"#"}),"安装应用"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以从应用商店安装应用。关于应用商店包含的存储库，请参阅",(0,i.jsx)(e.a,{href:"#the-app-store",children:"应用商店"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"安装应用的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装应用的步骤",children:"#"}),"安装应用的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open Settings > Apps > Install app in your Home Assistant instance."})}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：",(0,i.jsx)(e.strong,{children:"App store"})," 打开。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`选择您要安装的应用。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"要查找应用，请使用搜索框。"}),`
`,(0,i.jsxs)(e.li,{children:["应用页面在 ",(0,i.jsx)(e.strong,{children:"Documentation"})," 选项卡中显示该应用的文档。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上，选择 ",(0,i.jsx)(e.strong,{children:"Install"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果应用在启动前需要设置，请先进行设置。",(0,i.jsx)(e.strong,{children:"Documentation"})," 选项卡会告诉您需要哪些设置。在 ",(0,i.jsx)(e.strong,{children:"Configuration"})," 选项卡中输入这些设置，然后选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上，选择 ",(0,i.jsx)(e.strong,{children:"Start"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要选择应用是否随系统启动、崩溃后是否重启或是否自动更新，请参阅",(0,i.jsx)(e.a,{href:"#app-options",children:"应用选项"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"应用选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用选项",children:"#"}),"应用选项"]}),`
`,(0,i.jsxs)(e.p,{children:["每个应用在其 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上都有以下选项。某些选项仅对部分应用显示。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Start on boot"}),"：在系统启动时启动应用，例如重启后。重启 Home Assistant 不会启动该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Watchdog"}),`：在应用停止或崩溃后重启它。如果您自己停止了应用，看门狗不会重启它。仅运行一次的应用不显示此选项。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"某些应用还会报告它们是否仍在正常工作。看门狗每 2 分钟检查一次。如果应用连续两次没有响应，看门狗会重启它。"}),`
`,(0,i.jsx)(e.li,{children:"如果重启失败，看门狗会重试，最多 5 次。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Auto update"}),"：当有新版本可用时自动更新应用。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/updating/index.html#updating-apps-automatically",children:"自动更新应用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Show in sidebar"}),"：在侧边栏中显示该应用的快捷方式。仅对拥有自己网页界面的应用显示。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Protection mode"}),"：防止应用获得对系统的完全访问权限。仅对可以请求更多权限（例如对硬件的完全访问权限）的应用显示。保护模式默认开启。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["某些应用由系统管理。在它们的 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上，一个 ",(0,i.jsx)(e.strong,{children:"System managed"})," 框会说明其设置是自动配置的，您的更改可能会被覆盖。它们的选项是锁定的。如果仍要更改这些选项，请在该框中选择 ",(0,i.jsx)(e.strong,{children:"Take control"}),"。Home Assistant 不会保存此选择。重新加载页面后，这些选项将再次锁定。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更改应用的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改应用的选项",children:"#"}),"更改应用的选项"]}),`
`,(0,i.jsxs)(e.p,{children:["您可以随时打开或关闭应用的选项。关于每个选项的作用，请参阅",(0,i.jsx)(e.a,{href:"#app-options",children:"应用选项"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["如果应用显示 ",(0,i.jsx)(e.strong,{children:"System managed"}),"，请先选择 ",(0,i.jsx)(e.strong,{children:"Take control"}),"。详情请参阅",(0,i.jsx)(e.a,{href:"#app-options",children:"应用选项"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更改应用选项的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改应用选项的步骤",children:"#"}),"更改应用选项的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，然后选择该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡的 ",(0,i.jsx)(e.strong,{children:"Controls"}),` 下，打开或关闭相应选项。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"更改会立即保存。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"关闭保护模式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭保护模式",children:"#"}),"关闭保护模式"]}),`
`,(0,i.jsx)(e.p,{children:"保护模式可防止应用获得对系统的完全访问权限。某些应用需要完全访问权限才能工作。"}),`
`,(0,i.jsx)(e.p,{children:"没有保护模式的应用对整个系统拥有完全访问权限。如果该应用被入侵，您的整个系统都将面临风险。请只对您信任的应用关闭保护模式，并且仅在应用需要时才这样做。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-4",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-4",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["应用显示 ",(0,i.jsx)(e.strong,{children:"Protection mode"})," 选项。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果应用显示 ",(0,i.jsx)(e.strong,{children:"System managed"}),"，请先选择 ",(0,i.jsx)(e.strong,{children:"Take control"}),"。详情请参阅",(0,i.jsx)(e.a,{href:"#app-options",children:"应用选项"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"关闭保护模式的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭保护模式的步骤",children:"#"}),"关闭保护模式的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，然后选择该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡的 ",(0,i.jsx)(e.strong,{children:"Controls"})," 下，关闭 ",(0,i.jsx)(e.strong,{children:"Protection mode"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["结果：应用页面显示 ",(0,i.jsx)(e.strong,{children:"Protection mode disabled!"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要重新开启保护模式，请选择 ",(0,i.jsx)(e.strong,{children:"Enable"}),"，然后重启该应用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果应用正在运行，请在 ",(0,i.jsx)(e.strong,{children:"Controls"})," 下选择 ",(0,i.jsx)(e.strong,{children:"Restart"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"此更改仅在应用重新启动后才会生效。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"更改应用的网络端口",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改应用的网络端口",children:"#"}),"更改应用的网络端口"]}),`
`,(0,i.jsx)(e.p,{children:"某些应用会使用网络端口，以便网络上的其他设备可以访问它们。您可以更改系统为该应用使用的端口，例如当其他程序已占用该端口时。您也可以关闭不需要的端口。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-5",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-5",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["应用在其 ",(0,i.jsx)(e.strong,{children:"Configuration"})," 选项卡上有 ",(0,i.jsx)(e.strong,{children:"Network"})," 部分。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更改应用网络端口的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改应用网络端口的步骤",children:"#"}),"更改应用网络端口的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，然后选择该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Configuration"})," 选项卡。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Network"}),` 下，更改端口号。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["每个字段显示应用内部的端口，例如 ",(0,i.jsx)(e.code,{children:"1883/tcp"}),"，以及其用途的说明。"]}),`
`,(0,i.jsxs)(e.li,{children:["要关闭某个端口，请清空其字段。要显示已关闭的端口，请选择 ",(0,i.jsx)(e.strong,{children:"Show disabled ports"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要恢复为应用默认使用的端口，请选择 ",(0,i.jsx)(e.strong,{children:"Reset to defaults"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Save"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果应用正在运行，Home Assistant 会询问是否重启它。新端口将在重启后使用。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"查看应用占用的资源",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看应用占用的资源",children:"#"}),"查看应用占用的资源"]}),`
`,(0,i.jsx)(e.p,{children:"每个应用都会占用系统资源：磁盘空间、内存和处理器时间。在应用运行时，您可以查看它占用了多少内存和处理器时间。"}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-6",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-6",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsx)(e.li,{children:"应用正在运行。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"查看应用资源占用的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看应用资源占用的步骤",children:"#"}),"查看应用资源占用的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，然后选择该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上，查看 ",(0,i.jsx)(e.strong,{children:"CPU usage"})," 和 ",(0,i.jsx)(e.strong,{children:"RAM usage"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"卸载应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卸载应用",children:"#"}),"卸载应用"]}),`
`,(0,i.jsxs)(e.p,{children:["卸载应用时，该应用及其私有数据文件夹中的所有内容都会被删除。这包括数据库、凭据以及应用存储在该处的其他数据。某些应用还有一个配置文件夹。您可以在 ",(0,i.jsx)(e.code,{children:"app_configs"})," 文件夹中找到它，可以使用具有文件访问功能的应用打开它。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuring-access-to-files",children:"配置文件访问权限"}),"。您可以选择保留或删除此文件夹。"]}),`
`,(0,i.jsxs)(e.p,{children:["要保留应用的数据，请在卸载之前创建一个包含该应用的备份。具体步骤请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#creating-a-manual-backup",children:"创建手动备份"}),"。"]}),`
`,(0,i.jsxs)(e.h3,{id:"前提条件-7",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-7",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,i.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,i.jsxs)(e.li,{children:["如果应用显示 ",(0,i.jsx)(e.strong,{children:"System managed"}),"，请先选择 ",(0,i.jsx)(e.strong,{children:"Take control"}),"。详情请参阅",(0,i.jsx)(e.a,{href:"#app-options",children:"应用选项"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"卸载应用的步骤",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卸载应用的步骤",children:"#"}),"卸载应用的步骤"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，然后选择该应用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Info"})," 选项卡上，在 ",(0,i.jsx)(e.strong,{children:"Controls"})," 旁边，选择 ",(0,i.jsx)(e.strong,{children:"Menu"})," [mdi:dots-vertical] > ",(0,i.jsx)(e.strong,{children:"Uninstall"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Uninstall app"}),` 对话框中，选择是否删除该应用的配置文件夹。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要同时删除它，请打开 ",(0,i.jsx)(e.strong,{children:"Also delete the app's configuration folder (if used)"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"要保留它，请保持该选项关闭。这是默认设置。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Uninstall"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"已添加的存储库没有显示",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已添加的存储库没有显示",children:"#"}),"已添加的存储库没有显示"]}),`
`,(0,i.jsx)(e.p,{children:"您添加了一个应用存储库，但它的应用没有显示在应用商店中。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"刷新浏览器。"}),`
`,(0,i.jsxs)(e.li,{children:[`确保该存储库中包含应用。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果它包含的是集成、仪表盘卡片或主题，请改为将其添加到 Marketplace。具体步骤请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/marketplace/index.html#custom-repositories",children:"自定义存储库"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果应用仍未显示，该存储库可能包含无效的配置数据。要查明原因，请查看 ",(0,i.jsx)(e.strong,{children:"Supervisor"}),` 日志。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"。在右上角，选择显示 ",(0,i.jsx)(e.strong,{children:"Home Assistant Core"})," 的按钮，然后选择 ",(0,i.jsx)(e.strong,{children:"Supervisor"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"向存储库的作者报告该问题。"}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fos%2Fapps.md"]={toc:[{id:"应用商店",text:"应用商店",depth:2},{id:"添加应用存储库",text:"添加应用存储库",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"添加应用存储库的步骤",text:"添加应用存储库的步骤",depth:3},{id:"移除应用存储库",text:"移除应用存储库",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"移除应用存储库的步骤",text:"移除应用存储库的步骤",depth:3},{id:"安装应用",text:"安装应用",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"安装应用的步骤",text:"安装应用的步骤",depth:3},{id:"应用选项",text:"应用选项",depth:2},{id:"更改应用的选项",text:"更改应用的选项",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"更改应用选项的步骤",text:"更改应用选项的步骤",depth:3},{id:"关闭保护模式",text:"关闭保护模式",depth:2},{id:"前提条件-4",text:"前提条件",depth:3},{id:"关闭保护模式的步骤",text:"关闭保护模式的步骤",depth:3},{id:"更改应用的网络端口",text:"更改应用的网络端口",depth:2},{id:"前提条件-5",text:"前提条件",depth:3},{id:"更改应用网络端口的步骤",text:"更改应用网络端口的步骤",depth:3},{id:"查看应用占用的资源",text:"查看应用占用的资源",depth:2},{id:"前提条件-6",text:"前提条件",depth:3},{id:"查看应用资源占用的步骤",text:"查看应用资源占用的步骤",depth:3},{id:"卸载应用",text:"卸载应用",depth:2},{id:"前提条件-7",text:"前提条件",depth:3},{id:"卸载应用的步骤",text:"卸载应用的步骤",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"已添加的存储库没有显示",text:"已添加的存储库没有显示",depth:3}],title:"安装和管理应用",headingTitle:"安装和管理应用",frontmatter:{title:"安装和管理应用",description:"如何从应用商店安装应用、选择应用是否开机自启、崩溃后自动重启、自动更新或以保护模式运行、更改其网络端口、查看其资源占用，以及卸载应用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何从应用商店安装应用、选择应用是否开机自启、崩溃后自动重启、自动更新或以保护模式运行、更改其网络端口、查看其资源占用，以及卸载应用。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);