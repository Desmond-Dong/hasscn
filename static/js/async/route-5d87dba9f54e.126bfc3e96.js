"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m0l"],{Ws0(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份",children:"#"}),"备份"]}),`
`,(0,r.jsxs)(e.p,{children:["定期备份您的 Home Assistant 设置非常重要。您可能已经花费了大量时间来配置系统和创建自动化。请妥善保管您的配置，以便能够",(0,r.jsx)(e.a,{href:"#restoring-a-backup",children:"恢复"}),"系统或将 Home Assistant 迁移到新硬件。"]}),`
`,(0,r.jsxs)(e.h2,{id:"备份包含的内容及其存储位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份包含的内容及其存储位置",children:"#"}),"备份包含的内容及其存储位置"]}),`
`,(0,r.jsx)(e.p,{children:"备份默认是加密的，并以压缩归档文件（.tar）的形式存储。默认情况下，Home Assistant 将其存储在本地以下文件夹之一："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，备份位于 ",(0,r.jsx)(e.code,{children:"/backup"})," 文件夹中。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Container 上，例如当您在 Docker 中运行 Home Assistant 时，备份位于配置目录的 ",(0,r.jsx)(e.code,{children:"backups"})," 文件夹中。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant OS 上，您可以选择备份包含的内容。创建备份时，可以选择以下部分："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant 设置"}),"是恢复系统所需的最低要求。它包括 ",(0,r.jsx)(e.code,{children:"config"})," 文件夹和 ",(0,r.jsx)(e.code,{children:"ssl"})," 文件夹中的 SSL 证书。自动备份始终包含它们。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"历史记录"}),"是传感器的历史数据，包括您的能源仪表盘。它存储在默认数据库中。如果您在其他系统上使用 MariaDB 或 PostgreSQL 数据库，则不包含该数据库。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"媒体"}),"是 ",(0,r.jsx)(e.code,{children:"media"})," 文件夹，例如包含摄像头录像。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"共享文件夹"}),"是 ",(0,r.jsx)(e.code,{children:"share"})," 文件夹。应用程序经常使用它来存放自定义或较旧的配置。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"本地应用文件夹"}),"包含您自己创建的应用的文件。已安装的应用及其数据在",(0,r.jsx)(e.strong,{children:"应用"}),"下备份。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"应用"}),"允许您包含所有应用、不包含任何应用，或选择您想要的应用。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["某些操作仍使用较旧的术语。完整备份包含所有这些部分，除非您排除了历史记录。部分备份仅包含您选择的部分。例如，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_full/index.html",children:"创建完整备份"}),"和",(0,r.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_partial/index.html",children:"创建部分备份"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant Container 上，备份包含 Home Assistant 设置，以及（如果您选择的话）历史记录。应用、媒体和共享文件夹以及网络存储仅在 Home Assistant OS 上可用。"}),`
`,(0,r.jsxs)(e.h2,{id:"备份中不包含的内容",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份中不包含的内容",children:"#"}),"备份中不包含的内容"]}),`
`,(0,r.jsx)(e.p,{children:"某些文件永远不会包含在备份中，因为 Home Assistant 会重新创建它们，或者因为它们会使备份变得非常大。备份不包含以下文件："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["日志文件，例如 ",(0,r.jsx)(e.code,{children:"home-assistant.log"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["缓存和临时文件，例如包含缓存的文本转语音音频的 ",(0,r.jsx)(e.code,{children:"tts"})," 文件夹，以及 ",(0,r.jsx)(e.code,{children:".cache"})," 文件夹。"]}),`
`,(0,r.jsxs)(e.li,{children:["配置文件夹内 ",(0,r.jsx)(e.code,{children:"backups"})," 和 ",(0,r.jsx)(e.code,{children:"tmp_backups"})," 文件夹中的备份文件，这样备份就不会包含较旧的备份。您复制到配置文件夹中其他位置的备份文件则会被包含。"]}),`
`,(0,r.jsx)(e.li,{children:"在 Home Assistant Operating System 上，被 Home Assistant 标记为损坏的文件。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["历史记录只有在您选择它时才会被包含。在 Home Assistant Operating System 上，媒体文件夹、共享文件夹和应用也是如此。要查看可以选择哪些部分，请参阅",(0,r.jsx)(e.a,{href:"#what-a-backup-contains-and-where-its-stored",children:"备份包含的内容及其存储位置"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"如果 Home Assistant 将其历史记录存储在另一个数据库中，例如 MariaDB 或 PostgreSQL，则该数据库不属于备份中的 Home Assistant 设置。它的备份方式取决于其运行位置："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，如果您以应用的形式运行该数据库，例如 ",(0,r.jsx)(e.strong,{children:"MariaDB"})," 应用，则该数据库会随应用一起备份。请将该应用包含在备份中。"]}),`
`,(0,r.jsx)(e.li,{children:"如果数据库运行在另一个系统上，则它永远不会包含在备份中。请单独备份它，例如使用该数据库的备份工具。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["有关其他数据库的更多信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html#custom-database-engines",children:"自定义数据库引擎"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"准备备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#准备备份",children:"#"}),"准备备份"]}),`
`,(0,r.jsx)(e.p,{children:"在创建备份之前，请检查是否可以减小备份的大小。如果您想使用备份将系统迁移到新硬件（例如从 Raspberry Pi Compute Module 4 迁移到 Raspberry Pi Compute Module 5），这一点尤其重要。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`检查您的配置目录中是否包含大型数据库文件：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_health/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_health.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["从三个点 [mdi:dots-vertical] 菜单中选择",(0,r.jsx)(e.strong,{children:"系统信息"}),"，在",(0,r.jsx)(e.strong,{children:"Recorder"}),"部分下查找",(0,r.jsx)(e.strong,{children:"预计数据库大小（MiB）"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["默认情况下，数据保留 10 天。如果您已将其修改为更长的期限，请查看 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:(0,r.jsx)(e.code,{children:"recorder"})})," 集成页面，了解将数据库数据保持在不会引起问题的大小的选项。"]}),`
`,(0,r.jsxs)(e.li,{children:["记下 ",(0,r.jsx)(e.code,{children:"purge_keep_days"})," 选项以及包含和排除选项。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant OS 上，要检查您总共使用了多少空间，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_health/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_health.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["从三个点 [mdi:dots-vertical] 菜单中选择",(0,r.jsx)(e.strong,{children:"系统信息"}),"，然后在 ",(0,r.jsx)(e.strong,{children:"Home Assistant Supervisor"})," > ",(0,r.jsx)(e.strong,{children:"磁盘使用情况"}),"下查看。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您安装了不再使用的应用，请卸载这些应用。有些应用需要相当多的空间。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/apps/index.html#uninstalling-an-app",children:"卸载应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果您想将备份存储在网络存储上，而不仅仅是本地系统上，请按照",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#add-a-new-network-storage",children:"添加新网络存储"}),"上的步骤操作，并选择",(0,r.jsx)(e.strong,{children:"备份"}),"选项。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"设置自动备份流程",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置自动备份流程",children:"#"}),"设置自动备份流程"]}),`
`,(0,r.jsx)(e.p,{children:"自动备份流程会按计划创建备份，并删除旧的自动备份。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"设置备份"}),"卡片上，选择",(0,r.jsx)(e.strong,{children:"设置备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：将打开",(0,r.jsx)(e.strong,{children:"加密密钥"}),"步骤。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"下载应急工具包"}),"下，选择",(0,r.jsx)(e.strong,{children:"下载"}),`，并将文件存储在安全的地方。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您需要应急工具包中的加密密钥来恢复您的备份。"}),`
`,(0,r.jsxs)(e.li,{children:["要了解有关备份加密的更多信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),"的文档。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`选择如何设置您的自动备份：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要使用推荐的设置，请选择",(0,r.jsx)(e.strong,{children:"推荐"}),`。Home Assistant 每天备份除媒体、共享文件夹和本地应用文件夹之外的所有内容，并保留最近 3 个备份。它将备份存储在此系统上，如果您已登录，还会存储在 Home Assistant Link 上。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：Home Assistant 保存设置并创建第一个备份。您已完成。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要选择您自己的设置，请选择",(0,r.jsx)(e.strong,{children:"自定义"}),"，然后继续下一步。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"自动备份"}),`步骤中，定义计划：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"计划"}),"下，选择",(0,r.jsx)(e.strong,{children:"每天"}),"，或选择",(0,r.jsx)(e.strong,{children:"自定义日期"}),"以在特定日期备份。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"时间"}),"下，选择",(0,r.jsx)(e.strong,{children:"系统最佳"}),"让 Home Assistant 在清理其数据库后选择一个时间。要自己选择时间，请选择",(0,r.jsx)(e.strong,{children:"自定义"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"确保选择一个所有备份位置都可用的时间。否则，不可用位置的备份将失败。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"保留"}),`下，定义要保留多少个备份或保留多少天。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"较旧的自动备份会被删除。例如：如果您每天备份并保留 7 个备份，则超过 7 天的备份会被删除。"}),`
`,(0,r.jsx)(e.li,{children:"这些保留设置不会删除手动备份。但是，每当上传新备份时，Home Assistant Link 都会替换其之前的备份，即使之前的备份是手动创建的。"}),`
`,(0,r.jsxs)(e.li,{children:["应用更新备份有自己的限制。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"#app-update-backups",children:"应用更新备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"备份数据"}),"步骤中，定义您要备份的数据，然后选择",(0,r.jsx)(e.strong,{children:"下一步"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"建议不包含媒体和共享文件夹，以减小备份的大小。"}),`
`,(0,r.jsx)(e.li,{children:"大型备份的恢复时间也更长。"}),`
`,(0,r.jsx)(e.li,{children:"有些应用可能也相当大。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"位置"}),`步骤中，打开您要存储备份的位置。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要了解有关位置的更多信息，请参阅",(0,r.jsx)(e.a,{href:"#defining-backup-locations",children:"定义备份位置"}),"部分。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"保存并创建备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：Home Assistant 保存设置并创建第一个备份。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要稍后更改这些设置，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，然后在",(0,r.jsx)(e.strong,{children:"自动备份"}),"卡片上选择",(0,r.jsx)(e.strong,{children:"配置备份设置"}),"。在 Home Assistant OS 上，此页面还有",(0,r.jsx)(e.strong,{children:"更新时的备份偏好"}),"。它定义 Home Assistant 是否在更新之前创建备份。您可以在每次更新时更改此设置。"]}),`
`,(0,r.jsxs)(e.p,{children:["要再次下载应急工具包，或显示或更改您的加密密钥，请使用备份页面上的",(0,r.jsx)(e.strong,{children:"加密密钥"}),"卡片。"]}),`
`,(0,r.jsxs)(e.h2,{id:"定义备份位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义备份位置",children:"#"}),"定义备份位置"]}),`
`,(0,r.jsx)(e.p,{children:"在系统崩溃的情况下，您可能需要备份。如果您只将备份存储在设备本身上，您将无法轻松访问它们。建议在另一个系统上（Home Assistant 之外）保留一份副本，最好还有一份异地副本。"}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
您可以在`,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/index.html#backup",children:"这里"}),"找到提供备份位置的集成概览。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"关于-home-assistant-link-上的备份存储",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-home-assistant-link-上的备份存储",children:"#"}),"关于 Home Assistant Link 上的备份存储"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您拥有 Home Assistant Link，您可以在 Home Assistant Link 上存储最大 5 GB 的备份。此云存储空间可供所有现有和新的 Home Assistant Link 订阅者使用，无需额外费用。它存储一个备份文件：最后保存到 Home Assistant Link 的备份。这些备份始终是加密的。要恢复加密的备份，您需要存储在",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),"中的加密密钥。"]}),`
`,(0,r.jsxs)(e.h3,{id:"定义自动备份的备份位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定义自动备份的备份位置",children:"#"}),"定义自动备份的备份位置"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，然后在",(0,r.jsx)(e.strong,{children:"自动备份"}),"卡片上选择",(0,r.jsx)(e.strong,{children:"配置备份设置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"位置"}),`下，打开您要使用的所有备份位置。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您在列表中没有看到 Home Assistant Link，说明您没有",(0,r.jsx)(e.a,{href:"https://www.nabucasa.com/config/",rel:"noopener noreferrer",target:"_blank",children:"登录"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您想备份到您的 NAS（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/synology_dsm/index.html#backup-location",children:"Synology"}),"）或云服务提供商（例如 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/google_drive/index.html",children:"Google Drive"})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/onedrive/index.html",children:"Microsoft OneDrive"}),"），请查看它们的集成文档，了解设置 Home Assistant 备份的具体说明。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您没有看到您的网络存储或本地磁盘，说明您尚未以",(0,r.jsx)(e.strong,{children:"备份"}),"用途添加它。请按照",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#add-a-new-network-storage",children:"添加新网络存储"}),"或",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#adding-a-local-disk",children:"添加本地磁盘"}),"上的步骤操作，并选择",(0,r.jsx)(e.strong,{children:"备份"}),"用途。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`要更改某个位置的加密或保留设置，请选择其旁边的齿轮图标 [mdi:cog]。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"加密"}),"下，选择",(0,r.jsx)(e.strong,{children:"关闭"}),"或",(0,r.jsx)(e.strong,{children:"打开"}),"。Home Assistant Link 上的备份始终是加密的。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"此系统的保留设置"}),"或其他位置的保留设置下，选择",(0,r.jsx)(e.strong,{children:"使用全局设置"}),"，或仅为该位置设置保留策略。Home Assistant Link 始终只保留一个备份。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"使用备份动作创建备份自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用备份动作创建备份自动化",children:"#"}),"使用备份动作创建备份自动化"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 UI 中提供的备份自动化设置不符合您的使用场景，您可以使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/backup.create_automatic/index.html",children:(0,r.jsx)(e.code,{children:"backup.create_automatic"})})," 动作手动配置您自己的备份自动化。"]}),`
`,(0,r.jsxs)(e.p,{children:["在您自己的自动化中使用 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_perform_action/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_perform_action.svg",alt:"Open Settings > Developer tools > Actions in your Home Assistant instance."})})," 动作，可以让您按照您喜欢的任何计划创建自动备份，甚至可以在其周围添加条件和动作。例如，您可以创建一个由日历触发、打开您的 NAS、等待其上线，然后触发备份的自动化。"]}),`
`,(0,r.jsxs)(e.p,{children:["要在自动备份失败时收到通知，请使用",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/backup/index.html#event-entity",children:"备份集成"}),"的事件实体和传感器。"]}),`
`,(0,r.jsxs)(e.h2,{id:"创建手动备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建手动备份",children:"#"}),"创建手动备份"]}),`
`,(0,r.jsx)(e.p,{children:"这会立即创建一个备份。您可以随时创建手动备份，与您可能定义的任何自动备份无关。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在右下角，选择",(0,r.jsx)(e.strong,{children:"立即备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您尚未设置备份，则会打开设置页面。请按照",(0,r.jsx)(e.a,{href:"#setting-up-an-automatic-backup-process",children:"设置自动备份流程"}),"上的步骤操作。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"手动备份"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"备份数据"}),"步骤中，定义您要备份的数据，然后选择",(0,r.jsx)(e.strong,{children:"下一步"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"建议不包含媒体和共享文件夹，以减小备份的大小。"}),`
`,(0,r.jsx)(e.li,{children:"大型备份的恢复时间也更长。"}),`
`,(0,r.jsx)(e.li,{children:"有些应用可能也相当大。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"同步"}),"步骤中，输入",(0,r.jsx)(e.strong,{children:"备份名称"}),"，并选择",(0,r.jsx)(e.strong,{children:"位置"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要了解有关位置的更多信息，请参阅",(0,r.jsx)(e.a,{href:"#defining-backup-locations",children:"定义备份位置"}),"部分。"]}),`
`,(0,r.jsx)(e.li,{children:"要将备份存储在 Home Assistant Link 上，请在备份数据中包含 Home Assistant 设置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要开始备份过程，请选择",(0,r.jsx)(e.strong,{children:"创建备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"备份"}),"页面顶部的进度条会显示进度，包括向某些位置的上传进度。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"下载您的本地备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载您的本地备份",children:"#"}),"下载您的本地备份"]}),`
`,(0,r.jsx)(e.p,{children:"当您从 Home Assistant 备份页面下载备份时，它会被即时解密，以便您可以使用自己喜欢的归档工具查看数据。这适用于所有备份位置，包括 Home Assistant Link，前提是备份使用您当前的加密密钥。如果备份使用不同的密钥，Home Assistant 会要求输入该密钥。您也可以下载加密的备份。"}),`
`,(0,r.jsx)(e.p,{children:"要将本地备份存储到另一个设备上，您可以从备份页面下载它，或从备份文件夹中复制它。"}),`
`,(0,r.jsxs)(e.h3,{id:"从备份页面下载备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从备份页面下载备份",children:"#"}),"从备份页面下载备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})})," 下，选择 ",(0,r.jsx)(e.strong,{children:"显示所有备份"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在列表中，在您要下载的备份所在行，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,r.jsx)(e.strong,{children:"下载"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：备份将存储在您计算机的 ",(0,r.jsx)(e.strong,{children:"下载"})," 文件夹中。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果备份存储在多个位置，您可以选择从哪里下载：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["选择该备份，然后在 ",(0,r.jsx)(e.strong,{children:"位置"})," 下，选择三个点 [mdi:dots-vertical]，并选择 ",(0,r.jsx)(e.strong,{children:"从此位置下载"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"从备份文件夹复制备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从备份文件夹复制备份",children:"#"}),"从备份文件夹复制备份"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant Operating System 上，您还可以直接从 ",(0,r.jsx)(e.code,{children:"backup"})," 文件夹复制备份。"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果尚未操作，请使用其中列出的一种方法",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#configuring-access-to-files",children:"配置对 Home Assistant 文件的访问"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["例如，",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-share-app",children:"使用 Samba share 应用"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在文件资源管理器中，访问 Home Assistant，打开 ",(0,r.jsx)(e.code,{children:"backup"})," 文件夹并将文件复制到您的计算机。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"从-home-assistant-link-下载备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-link-下载备份",children:"#"}),"从 Home Assistant Link 下载备份"]}),`
`,(0,r.jsx)(e.p,{children:"如果您在创建备份时已登录 Home Assistant Link 并启用了 Link 备份，则您的最新备份会存储在 Home Assistant Link 上。"}),`
`,(0,r.jsx)(e.p,{children:"您可以从 Home Assistant 的备份页面下载备份，也可以从您的 Home Assistant Link 账户下载。"}),`
`,(0,r.jsxs)(e.h3,{id:"从备份页面下载-home-assistant-link-备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从备份页面下载-home-assistant-link-备份",children:"#"}),"从备份页面下载 Home Assistant Link 备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，并选择 ",(0,r.jsx)(e.strong,{children:"显示所有备份"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"从列表中选择该备份。"}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"位置"})," 下，选择三个点 [mdi:dots-vertical]，并选择 ",(0,r.jsx)(e.strong,{children:"从此位置下载"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"从您的-home-assistant-link-账户下载备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从您的-home-assistant-link-账户下载备份",children:"#"}),"从您的 Home Assistant Link 账户下载备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录您的 ",(0,r.jsx)(e.a,{href:"https://account.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link 账户"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Link 服务"})," > ",(0,r.jsx)(e.strong,{children:"备份"})," 下，找到最新的可用备份文件，并选择 ",(0,r.jsx)(e.strong,{children:"下载"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"应用更新备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用更新备份",children:"#"}),"应用更新备份"]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant Operating System 上，Home Assistant 可以在更新应用之前创建该应用的备份。此应用更新备份包含该应用及其数据，因此您可以在需要时回退到应用的先前版本。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["应用更新备份存储在默认的本地备份位置。默认是系统本身，除非您添加了用于备份的网络存储或本地磁盘。您添加的第一个具有 ",(0,r.jsx)(e.strong,{children:"备份"})," 用途的存储将成为默认位置。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#default-local-backup-location",children:"默认本地备份位置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"默认情况下，Home Assistant 为每个应用保留一个应用更新备份，并删除较旧的备份。"}),`
`,(0,r.jsx)(e.li,{children:"自动备份的保留策略不会删除应用更新备份。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"更改应用更新备份设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改应用更新备份设置",children:"#"}),"更改应用更新备份设置"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，并选择 ",(0,r.jsx)(e.strong,{children:"应用更新备份"}),` 卡片。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：将打开 ",(0,r.jsx)(e.strong,{children:"应用更新备份"})," 页面。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"更新时的备份偏好"})," 下，选择 ",(0,r.jsx)(e.strong,{children:"更新前备份"})," 或 ",(0,r.jsx)(e.strong,{children:"跳过备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您仍然可以在每次更新应用时更改此设置。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"保留"})," 下，输入每个应用要保留的应用更新备份数量。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"删除过时的备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除过时的备份",children:"#"}),"删除过时的备份"]}),`
`,(0,r.jsx)(e.p,{children:"如果您为自动备份定义了保留策略，旧的自动备份将被自动删除。保留策略不会删除手动备份，因此您可能仍有一些想要删除的旧备份。Home Assistant Link 是个例外：它只保留最后上传到它的备份，即使是手动备份也是如此。"}),`
`,(0,r.jsx)(e.p,{children:"您可以在 Home Assistant 中删除备份。Home Assistant Link 上的备份也可以从您的 Home Assistant Link 账户中删除。"}),`
`,(0,r.jsxs)(e.h3,{id:"在-home-assistant-中删除备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中删除备份",children:"#"}),"在 Home Assistant 中删除备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，并选择 ",(0,r.jsx)(e.strong,{children:"显示所有备份"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`删除一个或多个备份：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要删除单个备份，请从列表中选择它。然后，选择三个点 [mdi:dots-vertical] 菜单，并选择 ",(0,r.jsx)(e.strong,{children:"删除"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要删除多个备份，请选择 [mdi:format-list-checks] ",(0,r.jsx)(e.strong,{children:"进入选择模式"})," 按钮。选择您要删除的备份，然后选择 ",(0,r.jsx)(e.strong,{children:"删除所选"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"建议至少保留一个最近的备份，以便在需要时恢复您的系统。"}),`
`,(0,r.jsx)(e.li,{children:"结果：备份将从其所有位置删除，包括 Home Assistant Link。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"从您的-home-assistant-link-账户删除备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从您的-home-assistant-link-账户删除备份",children:"#"}),"从您的 Home Assistant Link 账户删除备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录您的 ",(0,r.jsx)(e.a,{href:"https://account.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link 账户"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"备份"})," 下，删除该备份。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"恢复备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恢复备份",children:"#"}),"恢复备份"]}),`
`,(0,r.jsx)(e.p,{children:"使用备份有两种方式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在您当前的系统上恢复您的设置。"}),`
`,(0,r.jsx)(e.li,{children:"在引导设置（onboarding）过程中，将您的配置迁移到新设备或已恢复出厂设置的设备上。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"预计耗时",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预计耗时",children:"#"}),"预计耗时"]}),`
`,(0,r.jsx)(e.p,{children:"恢复备份所需的时间取决于备份的大小和您的硬件。Home Assistant 会重新安装 Home Assistant Core 和所有应用。对于较大的安装，恢复大约需要 45 分钟。"}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 直接从备份进行恢复，而不会先创建临时副本。这可以节省可用空间和时间，尤其是对于网络存储上的备份。"}),`
`,(0,r.jsxs)(e.p,{children:["在恢复运行期间，请不要关闭或拔掉系统电源。要检查恢复是否仍在运行，请参阅",(0,r.jsx)(e.a,{href:"#symptom-the-restore-seems-stuck-or-shows-not-found",children:"恢复似乎卡住或显示“未找到”"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"在引导设置过程中恢复备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在引导设置过程中恢复备份",children:"#"}),"在引导设置过程中恢复备份"]}),`
`,(0,r.jsx)(e.p,{children:"您可以在引导设置过程中使用备份来恢复您的配置。"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"迁移"}),"：如果您想从一台设备迁移到另一台设备，此步骤同样适用。在这种情况下，在新设备上使用旧设备的备份。目标设备可以是不同的设备类型。例如，您可以从 Raspberry Pi 迁移到另一台设备。"]}),`
`,(0,r.jsxs)(e.h4,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["此步骤假设您已经在目标设备上完成了",(0,r.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装"}),"步骤，并且现在正在查看",(0,r.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"引导设置"}),"过程中的欢迎界面。"]}),`
`,(0,r.jsx)(e.li,{children:"您创建备份所用设备的登录凭据。"}),`
`,(0,r.jsxs)(e.li,{children:["包含解密备份所需密钥的",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`在 Home Assistant Operating System 上，系统必须满足以下条件，否则恢复不会开始：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"已连接到互联网。"}),`
`,(0,r.jsxs)(e.li,{children:[`上传备份后至少有 2\xa0GB 的可用存储空间。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["您无法在引导设置过程中检查可用存储空间。您可以改为查看旧系统使用了多少存储空间：在旧系统上，前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),"。从三个点 [mdi:dots-vertical] 菜单中，选择 ",(0,r.jsx)(e.strong,{children:"系统信息"}),"。在 ",(0,r.jsx)(e.strong,{children:"Home Assistant Supervisor"})," 下，查看 ",(0,r.jsx)(e.strong,{children:"磁盘已用"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"新设备的存储空间必须大于此值，再加上至少 2 GB。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["系统状态良好。要检查，请在浏览器中前往 ",(0,r.jsx)(e.code,{children:"http://homeassistant.local:4357"}),"。Observer 将打开，并在 ",(0,r.jsx)(e.strong,{children:"健康状态"})," 下显示 ",(0,r.jsx)(e.strong,{children:"健康"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果由于上述条件之一导致恢复未开始，请参阅",(0,r.jsx)(e.a,{href:"#symptom-the-restore-is-blocked-from-execution",children:"恢复被阻止执行"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"所需存储容量"}),`：如果您要将安装迁移到新设备，请确保新设备的存储容量大于现有设备。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"迁移之前，在旧系统上检查您使用了多少存储空间。"}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_health/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_health.svg",alt:"Open Settings > System > Repairs > ... > System Information in your Home Assistant instance."})})}),"，在 ",(0,r.jsx)(e.strong,{children:"Home Assistant Supervisor"})," 下，查看 ",(0,r.jsx)(e.strong,{children:"磁盘已用"}),` 值。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"目标设备必须有比源设备更多的可用空间。"}),`
`,(0,r.jsx)(e.li,{children:"如果您的目标设备是 Home Assistant Yellow，请注意相关的是 eMMC 的大小。"}),`
`,(0,r.jsx)(e.li,{children:"恢复过程主要使用 eMMC，而不是 NVMe。"}),`
`,(0,r.jsxs)(e.li,{children:["备份文件的大小并不能说明您安装的大小。要了解您安装的大小，您需要检查上面提到的 ",(0,r.jsx)(e.strong,{children:"磁盘已用"})," 值。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您正在迁移到新设备：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您无需将备份传输到 USB 或 SD 卡上以带到您的设备。"}),`
`,(0,r.jsx)(e.li,{children:"您将能够从您正在访问引导设置的设备上传备份文件。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"在引导设置过程中恢复备份-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在引导设置过程中恢复备份-1",children:"#"}),"在引导设置过程中恢复备份"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`如果您正在迁移到新设备，并且之前连接了控制器或无线电（例如 Z-Wave 棒或 Connect\xa0ZBT-2）：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"请确保将它们插入新设备。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`选择您要恢复的备份。它可以是您计算机上的备份文件，也可以是存储在 Home Assistant Link 上的备份。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`要从您的计算机恢复备份文件：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在欢迎界面上，选择 ",(0,r.jsx)(e.strong,{children:"上传备份"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"选择备份文件"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"文件资源管理器将在您正在查看 Home Assistant 用户界面的设备上打开。"}),`
`,(0,r.jsx)(e.li,{children:"您可以从那里访问任何已连接的网络驱动器。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"选择备份文件。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`要从 Home Assistant Link 恢复备份：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在欢迎界面上，选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Link"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"登录 Home Assistant Link。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`在对话框中，选择您要恢复的所有部分。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您当前的系统将被您选择恢复的部分覆盖。"}),`
`,(0,r.jsx)(e.li,{children:"如果您想恢复包含所有目录和应用的完整配置，请选择所有内容。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["输入存储在创建备份的系统的",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),`中的加密密钥。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["恢复后，新备份将使用保存在已恢复设置中的加密密钥。通常，这就是您输入的密钥。为确保您拥有正确的密钥，请在恢复后重新",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html#storing-the-backup-emergency-kit-somewhere-safe",children:"下载应急工具包"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果密钥不被接受，请参阅",(0,r.jsx)(e.a,{href:"#symptom-the-provided-encryption-key-was-incorrect",children:"加密密钥不被接受"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要开始该过程，请选择 ",(0,r.jsx)(e.strong,{children:"恢复备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"恢复可能需要一段时间，具体取决于数据量。"}),`
`,(0,r.jsxs)(e.li,{children:[`请不要刷新页面。只需等待。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果您刷新页面，您将看到“未找到”消息。这是因为系统正在关闭、擦除并从备份重新安装。在此期间，它将无法访问。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果您之前的安装直接为 ",(0,r.jsxs)(e.a,{href:"/home-assistant/integrations/http.html",children:[(0,r.jsx)(e.code,{children:"http"})," 集成"]})," 启用了证书，则恢复完成后，它将不再响应 ",(0,r.jsx)(e.code,{children:"http://"})," 请求。在这种情况下，请改用 ",(0,r.jsx)(e.code,{children:"https://"}),"（添加了 ",(0,r.jsx)(e.code,{children:"s"}),"）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`在登录界面，输入您创建备份所用系统的凭据。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"登录密码和用户名必须与您创建备份时使用的相同。"}),`
`,(0,r.jsx)(e.li,{children:"您的仪表盘应显示与您创建备份时相同的所有元素。"}),`
`,(0,r.jsx)(e.li,{children:"如果某些设备显示为不可用，您可能需要唤醒电池供电的设备。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果您在之前的系统上连接了",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#network-storage",children:"网络存储"}),"，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open 设置 > 系统 > 存储 in your Home Assistant instance."})}),`，并检查每个网络存储是否已列出并已连接。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果在恢复过程中无法访问某个共享，其设置仍会被恢复。请确保该共享可用。然后，在网络存储旁边，选择重新加载 [mdi:reload] 按钮。"}),`
`,(0,r.jsxs)(e.li,{children:["如果缺少某个网络存储，请重新添加。步骤请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#add-a-new-network-storage",children:"添加新的网络存储"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您有 Zigbee 设备，并且迁移到了内置 Zigbee 无线电的新设备：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["由于这现在是不同的 Zigbee 无线电，您需要",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/zha/index.html#migrating-to-a-new-zigbee-adapter-inside-zha",children:"迁移 Zigbee"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"在您当前的系统上恢复备份",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在您当前的系统上恢复备份",children:"#"}),"在您当前的系统上恢复备份"]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant Operating System 上，只有当系统满足以下条件时，恢复才会开始："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"已连接到互联网。"}),`
`,(0,r.jsxs)(e.li,{children:["至少有 2 GB 的可用存储空间。要检查，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/system_dashboard/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/system_dashboard.svg",alt:"Open 设置 > 系统 in your Home Assistant instance."})}),"。在 ",(0,r.jsx)(e.strong,{children:"存储"})," 下，描述会显示有多少可用存储空间，例如 ",(0,r.jsx)(e.code,{children:"35% used - 20.5 GB free"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["系统状态良好。要检查，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})}),"。如果没有列出 ",(0,r.jsx)(e.strong,{children:"系统不健康 - …"})," 修复项，则系统状态良好。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["如果由于上述条件之一导致恢复未开始，请参阅",(0,r.jsx)(e.a,{href:"#symptom-the-restore-is-blocked-from-execution",children:"恢复被阻止执行"}),"。"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open 设置 > 系统 > 备份 in your Home Assistant instance."})}),"，并选择 ",(0,r.jsx)(e.strong,{children:"显示所有备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要从您的计算机恢复备份文件，请先上传它：选择三个点 [mdi:dots-vertical] 菜单，选择 ",(0,r.jsx)(e.strong,{children:"上传备份"}),"，然后选择 ",(0,r.jsx)(e.strong,{children:"选择备份文件"}),"。选择文件，然后选择 ",(0,r.jsx)(e.strong,{children:"上传备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"从备份列表中，选择您要从中恢复的备份。"}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"选择要恢复的内容"}),` 下，选择您要恢复的部分：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您当前的系统将被您选择恢复的部分覆盖。"}),`
`,(0,r.jsx)(e.li,{children:"如果您想恢复包含所有目录和应用的完整配置，请选择所有内容。"}),`
`,(0,r.jsx)(e.li,{children:"如果您只想恢复特定元素，请仅选择您要恢复的文件夹和应用。"}),`
`,(0,r.jsxs)(e.li,{children:[`列表仅显示此备份中包含的部分：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设置和历史记录"})," 包含 Home Assistant 的设置和传感器的历史记录。如果备份不包含历史记录，则此选项称为 ",(0,r.jsx)(e.strong,{children:"设置"}),"。其旁边的版本是创建该备份的 Home Assistant 版本。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"共享文件夹"})," 是 ",(0,r.jsx)(e.code,{children:"share"})," 文件夹。应用经常将其用于自定义或较旧的配置。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"本地应用文件夹"})," 包含您自己创建的应用的文件。"]}),`
`,(0,r.jsxs)(e.li,{children:["通过 ",(0,r.jsx)(e.strong,{children:"SSL 证书"}),"，您可以恢复包含您的 SSL 证书的 ",(0,r.jsx)(e.code,{children:"ssl"})," 文件夹。创建备份时，它们是 Home Assistant 设置的一部分。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"媒体"})," 是 ",(0,r.jsx)(e.code,{children:"media"})," 文件夹，例如包含摄像头录像。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"应用"})," 下，列表会显示备份中的应用。每个应用都会与其数据一起恢复。您可以单独选择每个应用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["更多详情，请参阅",(0,r.jsx)(e.a,{href:"#what-a-backup-contains-and-where-its-stored",children:"备份包含的内容及其存储位置"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在 Home Assistant Operating System 上，备份中的网络存储也会被恢复。如果此系统已有一个同名的网络存储，备份中的那个将替换它。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"恢复"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：将打开 ",(0,r.jsx)(e.strong,{children:"恢复备份"})," 对话框。"]}),`
`,(0,r.jsx)(e.li,{children:"如果备份使用的加密密钥与此系统上的不同，请输入该密钥。"}),`
`,(0,r.jsxs)(e.li,{children:["如果您恢复 Home Assistant 设置，新备份将使用保存在这些设置中的加密密钥。为确保您拥有正确的密钥，请在恢复后重新",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html#storing-the-backup-emergency-kit-somewhere-safe",children:"下载应急工具包"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果密钥不被接受，请参阅",(0,r.jsx)(e.a,{href:"#symptom-the-provided-encryption-key-was-incorrect",children:"加密密钥不被接受"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要开始恢复，请选择 ",(0,r.jsx)(e.strong,{children:"恢复"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"这可能需要一段时间，具体取决于需要压缩或解压缩的数据量。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`恢复完成后，Home Assistant 将重启以应用新设置。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您将失去与 UI 的连接，重启完成后它将恢复。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"在登录界面，输入与创建备份时相同的密码和用户名。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"备份故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#备份故障排除",children:"#"}),"备份故障排除"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份失败且未显示原因"}),`
`,(0,r.jsxs)(e.h3,{id:"症状上次自动备份失败或创建备份失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状上次自动备份失败或创建备份失败",children:"#"}),"症状：“上次自动备份失败”或“创建备份失败”"]}),`
`,(0,r.jsx)(e.p,{children:"自动备份或手动备份失败，且 Home Assistant 未说明原因。"}),`
`,(0,r.jsxs)(e.h4,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"原因在 Home Assistant 的日志中。在 Home Assistant Operating System 上，备份由 Supervisor 创建。因此 Home Assistant Core 日志中只显示错误的摘要。详细信息在 Supervisor 日志中。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Search logs"})," 中输入 ",(0,r.jsx)(e.code,{children:"backup"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：列表中显示备份错误。它们以 ",(0,r.jsx)(e.code,{children:"Error creating backup:"})," 开头，并包含原因，例如 ",(0,r.jsx)(e.code,{children:"Could not lock database within 30 seconds"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，还要检查 Supervisor 日志。在右上角，选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),"。然后，在 ",(0,r.jsx)(e.strong,{children:"Search logs"})," 中再次输入 ",(0,r.jsx)(e.code,{children:"backup"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：Supervisor 日志显示详细信息，例如哪个应用或文件夹无法备份，以及原因。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在下方的问题中查找原因。如果未列出，请用它搜索",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份因 I/O 错误或只读文件系统而失败"}),`
`,(0,r.jsxs)(e.h3,{id:"症状errno-5-io-error或errno-30-read-only-file-system",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状errno-5-io-error或errno-30-read-only-file-system",children:"#"}),"症状：“[Errno 5] I/O error”或“[Errno 30] Read-only file system”"]}),`
`,(0,r.jsxs)(e.p,{children:["备份失败，日志中显示 ",(0,r.jsx)(e.code,{children:"[Errno 5] I/O error"})," 或 ",(0,r.jsx)(e.code,{children:"[Errno 30] Read-only file system"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["系统无法可靠地读取或写入备份要写入的存储。这可能是 Home Assistant 自身的存储，或者是您用作备份位置的",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#network-storage",children:"网络存储"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"如果是 Home Assistant 自身的存储，备份往往是最先失败的操作，因为它要读写大量文件。同样的问题也可能影响 Home Assistant 的其他部分，例如记录历史或保存设置。"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Read-only file system"})," 表示存储不接受任何更改。在 Home Assistant 自身的存储上，发生严重错误后系统会停止写入，以保护其中的数据。在系统重启之前，Home Assistant 无法保存任何更改。在网络存储上，共享可能被设置为只读。"]}),`
`,(0,r.jsx)(e.p,{children:"这可能由以下问题之一引起："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"存储设备（如 SD 卡或 SSD）已磨损或即将故障。"}),`
`,(0,r.jsx)(e.li,{children:"与存储的连接不稳定，例如外置 SSD 的 USB 线缆或适配器。"}),`
`,(0,r.jsx)(e.li,{children:"用作备份位置的网络存储出现问题。例如，共享为只读，或连接中断。"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(e.p,{children:"首先，确定是哪个存储出现问题。如果是 Home Assistant 自身的存储，请确保您在另一台设备上有备份及其加密密钥。然后，查找并修复原因。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`如果您使用网络存储作为备份位置，请检查错误是否与它有关。
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，在右上角选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"找到该错误。其中包含无法读取或写入的文件的路径。"}),`
`,(0,r.jsxs)(e.li,{children:["如果路径中包含 ",(0,r.jsx)(e.code,{children:"mounts/"})," 后跟您的网络存储名称，则问题出在网络存储上。请检查共享是否可用，以及您在 Home Assistant 中输入的用户是否有写入权限。其他步骤不适用。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["检查您是否在其他位置（如 ",(0,r.jsx)(e.a,{href:"#about-the-backup-storage-on-home-assistant-link",children:"Home Assistant Link"}),` 或网络存储）有最近的备份。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"，选择 ",(0,r.jsx)(e.strong,{children:"Show all backups"}),"。",(0,r.jsx)(e.strong,{children:"Locations"})," 列显示每个备份的存储位置。"]}),`
`,(0,r.jsx)(e.li,{children:"其他位置上的备份不受该存储问题的影响。如果您有最近的备份，请继续执行第 6 步。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您完全无法访问 Home Assistant，请使用来自其他位置的备份。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果您在其他位置没有备份，则无法通过 Home Assistant 获取本地备份。"}),`
`,(0,r.jsxs)(e.li,{children:["要将以后的备份也存储到其他位置，请参阅",(0,r.jsx)(e.a,{href:"#defining-backup-locations",children:"定义备份位置"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您的所有备份都存储在本地，请将最新的一个复制到另一台设备。可使用以下方式之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["从备份页面",(0,r.jsx)(e.a,{href:"#downloading-your-local-backups",children:"下载它"}),"。即使 Home Assistant 只能在",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/recovery_mode/index.html",children:"恢复模式"}),"下启动，此方法也有效。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，如果已安装 ",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-samba-share-app",children:"Samba share 应用"}),"，可以从 ",(0,r.jsx)(e.code,{children:"backup"})," 文件夹复制它。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"如果您无法下载或复制备份，它可能已损坏。请尝试更早的备份。"}),`
`,(0,r.jsxs)(e.li,{children:["确保您拥有要恢复的备份的加密密钥。密钥位于",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),`中。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您已没有应急工具包，请立即下载：前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。在 ",(0,r.jsx)(e.strong,{children:"Encryption key"})," 卡片上，在 ",(0,r.jsx)(e.strong,{children:"Download emergency kit"})," 旁边选择 ",(0,r.jsx)(e.strong,{children:"Download"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"此应急工具包包含您当前的密钥。如果您在创建备份之后更改了密钥，则需要更改之前的应急工具包。Home Assistant 已不再保留旧密钥。"}),`
`,(0,r.jsx)(e.li,{children:"当前密钥也存储在受影响的存储上。如果您在保存密钥之前更换了存储，则无法恢复使用该密钥的备份。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`重启系统，然后创建一个新备份。某些错误（如只读文件系统）在重启后可能会消失。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要重启，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#rebooting-the-system",children:"重启系统"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果存储通过 USB 连接（如外置 SSD），请改为",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#shutting-down-the-system",children:"关闭系统"}),"。重新连接线缆，然后再次启动系统。"]}),`
`,(0,r.jsx)(e.li,{children:"如果错误再次出现且存储通过 USB 连接，请尝试更换线缆或适配器。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，检查存储设备的磨损程度。前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Disk metrics"})," 卡片上，",(0,r.jsx)(e.strong,{children:"Lifetime"})," 显示设备预期寿命已使用的比例。设备以估算值的形式报告此数据。"]}),`
`,(0,r.jsx)(e.li,{children:"较高的数值可以解释这些错误。较低的数值也不能排除设备故障的可能。"}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Lifetime"})," 仅对报告其磨损程度的 NVMe SSD 和 eMMC 存储显示。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果错误持续出现，请更换存储设备。然后，在新存储上",(0,r.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"安装 Home Assistant"}),"，并在",(0,r.jsx)(e.a,{href:"#restoring-a-backup-during-onboarding",children:"引导设置期间恢复备份"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您在 Home Assistant Operating System 上更换 SD 卡，也可以将数据迁移到 SSD。具体步骤请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#using-external-data-disk",children:"使用外部数据盘"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 还显示修复项 ",(0,r.jsx)(e.strong,{children:"Unhealthy system - Operating System error: Bad message"}),"，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/unhealthy/oserror_bad_message/index.html",children:"Operating System error: Bad message"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份因数据库无法锁定而失败"}),`
`,(0,r.jsxs)(e.h3,{id:"症状could-not-lock-database-within-30-seconds",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状could-not-lock-database-within-30-seconds",children:"#"}),"症状：“Could not lock database within 30 seconds”"]}),`
`,(0,r.jsxs)(e.p,{children:["备份失败，日志中显示 ",(0,r.jsx)(e.code,{children:"Error during pre-backup: Could not lock database within 30 seconds"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 创建备份之前，",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html",children:"Recorder"})," 会停止向其数据库写入，以确保备份中的数据库是完整的。Recorder 会先完成它正在处理的工作。如果这花费的时间超过 30 秒，备份就会失败。"]}),`
`,(0,r.jsx)(e.p,{children:"例如，这可能由以下情况之一引起："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Recorder 正在执行维护。默认情况下，它每晚 04:12 清理旧数据，并在每月的第二个星期日重新打包数据库。"}),`
`,(0,r.jsx)(e.li,{children:"数据库很大，或者 Home Assistant 向其中写入大量数据。"}),`
`,(0,r.jsxs)(e.li,{children:["存储速度慢。例如，您使用 U 盘作为",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#using-external-data-disk",children:"数据盘"}),"。SSD 要快得多。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这只在使用默认的 SQLite 数据库时发生。如果您使用 MariaDB 或 PostgreSQL，Home Assistant 不会锁定数据库，因此不会出现此错误。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-2",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"等待几分钟，然后再次创建备份。"}),`
`,(0,r.jsxs)(e.li,{children:["如果自动备份失败，请更改其运行时间。默认的 ",(0,r.jsx)(e.strong,{children:"System optimal"}),` 在 04:45 到 05:45 之间启动。这在 04:12 的 Recorder 维护之后不久，而较长的重新打包可能仍在进行中。
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。在 ",(0,r.jsx)(e.strong,{children:"Automatic backup"})," 卡片上，选择 ",(0,r.jsx)(e.strong,{children:"Configure backup settings"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Backup cycle"})," 下，将 ",(0,r.jsx)(e.strong,{children:"Time"})," 设置为 ",(0,r.jsx)(e.strong,{children:"Custom"}),`，并选择一天中较晚的时间。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["仅当 ",(0,r.jsx)(e.strong,{children:"Schedule"})," 设置为 ",(0,r.jsx)(e.strong,{children:"Daily"})," 或 ",(0,r.jsx)(e.strong,{children:"Custom days"})," 时才显示 ",(0,r.jsx)(e.strong,{children:"Time"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果备份持续失败，请缩小数据库。例如，保留更少天数的历史记录，或排除经常变化的实体。详情请参阅",(0,r.jsx)(e.a,{href:"#preparing-for-a-backup",children:"为备份做准备"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份位置不可用"}),`
`,(0,r.jsxs)(e.h3,{id:"症状备份位置不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状备份位置不可用",children:"#"}),"症状：“备份位置……不可用”"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"The backup location … is unavailable"}),"。标题显示的是该位置的内部 ID，而不是其名称。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"该位置仍被选为自动备份的位置，但 Home Assistant 无法使用它。这发生在提供该位置的集成（integration）未加载时。例如，您移除或禁用了该集成，或者它启动失败。在该位置再次可用之前，自动备份会跳过它。"}),`
`,(0,r.jsx)(e.p,{children:"当该位置再次可用，或您从自动备份设置中移除它时，该修复项就会消失。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-3",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您仍想使用该位置，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),`，检查提供它的集成。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果集成显示错误，请修复它。具体步骤请参阅该集成的文档。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果您不再使用该位置，请从自动备份设置中移除它：
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_backups/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_backups.svg",alt:"Open Settings > System > Backups in your Home Assistant instance."})}),"。在 ",(0,r.jsx)(e.strong,{children:"Automatic backup"})," 卡片上，选择 ",(0,r.jsx)(e.strong,{children:"Configure backup settings"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"Locations"})," > ",(0,r.jsx)(e.strong,{children:"Unavailable locations"})," 下，在该位置旁边选择删除 [mdi:delete] 图标。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"自动备份未上传到所有位置"}),`
`,(0,r.jsxs)(e.h3,{id:"症状自动备份无法上传到已配置的位置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状自动备份无法上传到已配置的位置",children:"#"}),"症状：“自动备份无法上传到已配置的位置”"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Automatic backup could not be uploaded to the configured locations"}),"。该修复项列出了失败的位置。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-4",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 已创建备份，但无法将其存储到一个或多个所选位置。例如，该位置处于离线状态或已满。备份仍存储在其他位置上。"}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 只为自动备份显示此修复项。在下一次无错误完成的自动备份之后，该修复项就会消失。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-4",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-4",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在日志中查找原因。具体步骤请参阅",(0,r.jsx)(e.a,{href:"#symptom-last-automatic-backup-failed-or-failed-to-create-backup",children:"“上次自动备份失败”或“创建备份失败”"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"修复该位置的问题。例如，释放其上的空间。"}),`
`,(0,r.jsxs)(e.li,{children:["要立即验证修复效果，请在该位置上",(0,r.jsx)(e.a,{href:"#creating-a-manual-backup",children:"创建手动备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"自动备份未包含所有应用"}),`
`,(0,r.jsxs)(e.h3,{id:"症状并非所有应用都能包含在自动备份中",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状并非所有应用都能包含在自动备份中",children:"#"}),"症状：“并非所有应用都能包含在自动备份中”"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Not all apps could be included in automatic backup"}),"。该修复项列出了失败的应用。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-5",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 已创建备份，但无法备份一个或多个应用。备份中不包含这些应用。备份的详情页面也会在 ",(0,r.jsx)(e.strong,{children:"Failed apps"})," 下显示它们。"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 只为自动备份显示此修复项。在下一次无错误完成的自动备份之后，该修复项就会消失。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-5",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-5",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，在右上角选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"日志中显示了该应用无法备份的原因。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`根据日志中的错误，执行以下操作：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Failed running pre-/post backup command"}),"：应用自身的备份准备工作失败。要查看原因，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"，选择该应用，并打开 ",(0,r.jsx)(e.strong,{children:"Log"})," 标签页。重启该应用，然后重试。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Can't write backup tarfile for app"}),`：Home Assistant 无法将应用的一个文件添加到备份中。错误末尾指出了文件和原因：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"I/O error"}),"：存储无法读取该文件。请参阅",(0,r.jsx)(e.a,{href:"#symptom-errno-5-io-error-or-errno-30-read-only-file-system",children:"备份因 I/O 错误或只读文件系统而失败"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"No such file or directory"}),"：文件在备份运行期间被移除。请重新创建备份。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Permission denied"}),"：Home Assistant 无权读取该文件。这可能发生在由其他应用或工具创建的文件上。请使用创建该文件的工具更改其权限。只有在确定不再需要该文件时才删除它。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"对于其他错误，请更新或重启该应用，然后重试。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要立即验证修复效果，请",(0,r.jsx)(e.a,{href:"#creating-a-manual-backup",children:"创建手动备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"自动备份未包含所有文件夹"}),`
`,(0,r.jsxs)(e.h3,{id:"症状并非所有文件夹都能包含在自动备份中",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状并非所有文件夹都能包含在自动备份中",children:"#"}),"症状：“并非所有文件夹都能包含在自动备份中”"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Not all folders could be included in automatic backup"}),"。该修复项列出了失败的文件夹，例如 ",(0,r.jsx)(e.code,{children:"media"})," 或 ",(0,r.jsx)(e.code,{children:"share"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-6",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-6",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 已创建备份，但无法备份一个或多个文件夹。备份中不包含这些文件夹。备份的详情页面也会在 ",(0,r.jsx)(e.strong,{children:"Failed folders"})," 下显示它们。"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 只为自动备份显示此修复项。在下一次无错误完成的自动备份之后，该修复项就会消失。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-6",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-6",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，在右上角选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"日志中显示了该文件夹无法备份的原因。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["找到以 ",(0,r.jsx)(e.code,{children:"Can't backup folder"}),` 开头的错误。错误末尾指出了无法添加的文件和原因：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"I/O error"}),"：存储无法读取该文件。请参阅",(0,r.jsx)(e.a,{href:"#symptom-errno-5-io-error-or-errno-30-read-only-file-system",children:"备份因 I/O 错误或只读文件系统而失败"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"No such file or directory"}),"：文件在备份运行期间被移除。请重新创建备份。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Permission denied"}),"：Home Assistant 无权读取该文件。这可能发生在由其他应用或工具创建的文件上。请使用创建该文件的工具更改其权限。只有在确定不再需要该文件时才删除它。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要立即验证修复效果，请",(0,r.jsx)(e.a,{href:"#creating-a-manual-backup",children:"创建手动备份"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"自动备份创建时出现错误"}),`
`,(0,r.jsxs)(e.h3,{id:"症状自动备份创建时出现错误",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状自动备份创建时出现错误",children:"#"}),"症状：“自动备份创建时出现错误”"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 中，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"Automatic backup was created with errors"}),"。该修复项列出了以下内容："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"备份无法上传到的位置"}),`
`,(0,r.jsx)(e.li,{children:"无法备份的应用"}),`
`,(0,r.jsx)(e.li,{children:"无法备份的文件夹"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-7",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-7",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 创建了备份，但发生了不止一种问题。例如，某个应用无法备份，并且上传到某个位置失败。列表中的短横线（",(0,r.jsx)(e.code,{children:"-"}),"）表示没有该类问题。"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 只针对自动备份显示此修复项。在下一次没有错误的自动备份完成后，该修复项会消失。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-7",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-7",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(e.p,{children:"修复列表中的每个问题："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["对于位置，请参考 ",(0,r.jsx)(e.a,{href:"#symptom-automatic-backup-could-not-be-uploaded-to-the-configured-locations",children:"自动备份未上传到所有位置"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于应用，请参考 ",(0,r.jsx)(e.a,{href:"#symptom-not-all-apps-could-be-included-in-automatic-backup",children:"自动备份未包含所有应用"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于文件夹，请参考 ",(0,r.jsx)(e.a,{href:"#symptom-not-all-folders-could-be-included-in-automatic-backup",children:"自动备份未包含所有文件夹"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份提示部分数据缺失"}),`
`,(0,r.jsxs)(e.h3,{id:"症状this-backup-was-not-created-successfully-some-data-is-missing",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状this-backup-was-not-created-successfully-some-data-is-missing",children:"#"}),'症状："This backup was not created successfully. Some data is missing."']}),`
`,(0,r.jsxs)(e.p,{children:["当你打开一个备份时，其详情页面显示 ",(0,r.jsx)(e.strong,{children:"This backup was not created successfully. Some data is missing."}),"。在它下方，页面列出了 ",(0,r.jsx)(e.strong,{children:"Failed apps"}),"、",(0,r.jsx)(e.strong,{children:"Failed folders"}),"，或两者都有。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-8",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-8",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"备份已创建，但某些应用或文件夹无法备份。备份中不包含它们。备份的其余部分照常存储。"}),`
`,(0,r.jsx)(e.p,{children:"这适用于自动备份和手动备份。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-8",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-8",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"，在右上角选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"日志中显示了应用或文件夹无法备份的原因。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`要了解错误的含义以及如何修复，请参考以下条目之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#symptom-not-all-apps-could-be-included-in-automatic-backup",children:"自动备份未包含所有应用"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#symptom-not-all-folders-could-be-included-in-automatic-backup",children:"自动备份未包含所有文件夹"})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.a,{href:"#creating-a-manual-backup",children:"创建一个新备份"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在你拥有完整备份之前，请保留这个有缺失数据的备份。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"恢复无法启动"}),`
`,(0,r.jsxs)(e.h3,{id:"症状恢复被阻止执行",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状恢复被阻止执行",children:"#"}),"症状：恢复被阻止执行"]}),`
`,(0,r.jsxs)(e.p,{children:["你启动了一次恢复，但它没有开始。Home Assistant 显示一个包含 ",(0,r.jsx)(e.code,{children:"blocked from execution"})," 的错误。该错误以以下原因之一结尾："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"no supervisor internet connection"})," 或 ",(0,r.jsx)(e.code,{children:"no host internet connection"})]}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"not enough free space (…GB) left on the device"})}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"system is not healthy"}),"，后面跟着发现的问题"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-9",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-9",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant Operating System 上，只有当系统满足以下所有条件时，恢复才会开始："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["已连接到互联网。Home Assistant 通过联系 ",(0,r.jsx)(e.code,{children:"checkonline.home-assistant.io"})," 来检查这一点。"]}),`
`,(0,r.jsx)(e.li,{children:"至少有 2 GB 的可用存储空间。"}),`
`,(0,r.jsx)(e.li,{children:"系统状态健康。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这也适用于入门引导期间的恢复。没有互联网访问的系统（例如离线安装）无法启动恢复。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-9",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-9",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`如果错误与互联网连接有关，请将系统连接到互联网。然后，再次启动恢复。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果防火墙或 DNS 过滤器阻止了 ",(0,r.jsx)(e.code,{children:"checkonline.home-assistant.io"}),"，请为恢复允许它。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果错误与可用空间有关，请释放存储空间。然后，再次启动恢复。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["错误会显示有多少可用存储空间，例如 ",(0,r.jsx)(e.code,{children:"not enough free space (1.2GB) left on the device"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["要查看有多少可用存储空间以及是什么占用了它，请参考 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/free-space/index.html#viewing-the-available-disk-space",children:"查看可用磁盘空间"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["有关释放存储空间的方法（例如删除过时的备份），请参考 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/free-space/index.html",children:"清理存储空间"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"已上传的备份也会占用存储空间。在小型存储设备上，一个大型备份可能导致剩余空间不足 2 GB。在这种情况下，请使用更大的存储设备。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`如果错误提示系统不健康，请修复错误中列出的每个问题。然后，再次启动恢复。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["问题列在短横线之后。例如，",(0,r.jsx)(e.code,{children:"system is not healthy - docker"})," 列出了问题 ",(0,r.jsx)(e.code,{children:"docker"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`每个问题都有自己的页面，其中包含修复步骤。要打开该页面，请在以下位置之一选择该问题：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果你已登录：在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 中，它被列为 ",(0,r.jsx)(e.strong,{children:"Unhealthy system - …"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在入门引导期间：在 Observer 的 ",(0,r.jsx)(e.strong,{children:"Health"})," 下。要打开 Observer，请在浏览器中访问 ",(0,r.jsx)(e.code,{children:"http://homeassistant.local:4357"}),"。如果此地址不起作用，请使用你系统的 IP 地址，例如 ",(0,r.jsx)(e.code,{children:"http://192.168.0.10:4357"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"恢复似乎卡住了"}),`
`,(0,r.jsxs)(e.h3,{id:"症状恢复似乎卡住了或显示-not-found",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状恢复似乎卡住了或显示-not-found",children:"#"}),'症状：恢复似乎卡住了或显示 "Not found"']}),`
`,(0,r.jsxs)(e.p,{children:["恢复运行的时间比你预期的长，并且页面没有变化。当你重新加载页面时，它显示 ",(0,r.jsx)(e.code,{children:"Not found"}),"，或者页面根本无法加载。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-10",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-10",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(e.p,{children:["在恢复期间，Home Assistant 会关闭，系统在后台恢复备份。在完成之前，Home Assistant 的用户界面无法访问。这就是页面显示 ",(0,r.jsx)(e.code,{children:"Not found"})," 的原因。恢复仍在运行。当恢复完成后，Home Assistant 会重新启动，你会看到登录界面。"]}),`
`,(0,r.jsx)(e.p,{children:"恢复需要多长时间取决于备份的大小和你的硬件。"}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-10",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-10",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"不要关闭或拔掉系统电源。让恢复继续运行。"}),`
`,(0,r.jsxs)(e.li,{children:["要检查恢复是否仍在运行，在 Home Assistant Operating System 上，打开 Observer。在浏览器中访问 ",(0,r.jsx)(e.code,{children:"http://homeassistant.local:4357"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果此地址不起作用，请使用你系统的 IP 地址，例如 ",(0,r.jsx)(e.code,{children:"http://192.168.0.10:4357"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"结果：Observer 显示 Supervisor 的状态，以及在恢复期间它的日志。"}),`
`,(0,r.jsx)(e.li,{children:"Observer 不会自动更新。要查看日志中的新行，请重新加载 Observer 页面。不要重新加载恢复页面。"}),`
`,(0,r.jsx)(e.li,{children:"日志中的新行表明恢复正在取得进展。某些步骤（例如恢复一个大型应用）可能需要一段时间而没有新行出现。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果日志显示错误，恢复可能已失败。如果错误与读取备份文件有关，例如 ",(0,r.jsx)(e.code,{children:"unexpected end of data"}),"，请参考 ",(0,r.jsx)(e.a,{href:"#symptom-a-backup-cant-be-read",children:"备份无法读取"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于其他错误，使用该错误在 ",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"})," 中搜索。如果你没有找到答案，可以在那里提问。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"备份已损坏或不完整"}),`
`,(0,r.jsxs)(e.h3,{id:"症状备份无法读取",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状备份无法读取",children:"#"}),"症状：备份无法读取"]}),`
`,(0,r.jsx)(e.p,{children:"上传失败，或者备份在上传后没有显示。或者，恢复或下载失败。日志显示以下错误之一："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"unexpected end of data"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"filename './backup.json' not found"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"Invalid password or corrupted backup."})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要查看日志，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"。在 Home Assistant Operating System 上，还要检查 Supervisor 日志：在右上角，选择 ",(0,r.jsx)(e.strong,{children:"Home Assistant Core"})," > ",(0,r.jsx)(e.strong,{children:"Supervisor"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["恢复也可能失败并显示 ",(0,r.jsx)(e.strong,{children:"The provided encryption key was incorrect, please try again."}),"，即使密钥是正确的。"]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-11",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-11",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"这些错误的含义如下："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"unexpected end of data"}),"：备份文件不完整。例如，下载、上传或复制在完成之前停止了。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"filename './backup.json' not found"}),"：该文件不是 Home Assistant 备份，或者其内容被更改了。例如，该文件被解压后又重新打包。每个备份都包含一个描述该备份的 ",(0,r.jsx)(e.code,{children:"backup.json"})," 文件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"Invalid password or corrupted backup."}),"：Home Assistant 无法解密该备份。要么是加密密钥错误，要么是文件已损坏。Home Assistant 无法区分这两种情况。这就是为什么损坏的备份也可能显示关于加密密钥不正确的消息。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-11",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-11",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["检查加密密钥。使用创建该备份的系统的 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),` 中的密钥。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果你在创建备份之后更改了加密密钥，请使用旧密钥。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["使用备份的另一个副本。例如，",(0,r.jsx)(e.a,{href:"#downloading-a-backup-from-home-assistant-link",children:"从 Home Assistant Link 重新下载它"}),`，或者使用来自你的网络存储或其他备份位置的副本。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果你自己复制了该文件，请重新复制一次。然后，检查副本与原始文件大小是否相同。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["按原样上传 ",(0,r.jsx)(e.code,{children:".tar"})," 文件。不要解压后再重新打包。"]}),`
`,(0,r.jsx)(e.li,{children:"如果备份的所有副本都无法使用，则该备份无法使用。请使用较旧的备份。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"加密密钥不被接受"}),`
`,(0,r.jsxs)(e.h3,{id:"症状the-provided-encryption-key-was-incorrect",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状the-provided-encryption-key-was-incorrect",children:"#"}),'症状："The provided encryption key was incorrect"']}),`
`,(0,r.jsxs)(e.p,{children:["当你恢复备份时，Home Assistant 显示 ",(0,r.jsx)(e.strong,{children:"The provided encryption key was incorrect, please try again."})]}),`
`,(0,r.jsxs)(e.h4,{id:"描述-12",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-12",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"备份只能使用创建备份时所用的密钥来解密。每个 Home Assistant 系统都有自己的密钥。在以下情况之一中，密钥不会被接受："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"你输入的是你要恢复到的系统的密钥，而不是创建备份的系统的密钥。例如，新安装的系统有自己的密钥。"}),`
`,(0,r.jsx)(e.li,{children:"你在创建备份之后更改了加密密钥。备份仍然使用旧密钥。"}),`
`,(0,r.jsx)(e.li,{children:"你在下载应急工具包之后，从另一个备份恢复了 Home Assistant 设置。这也恢复了保存在那些设置中的加密密钥，因此恢复之后创建的备份会使用该密钥。"}),`
`,(0,r.jsxs)(e.li,{children:["备份是通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_full/index.html",children:(0,r.jsx)(e.strong,{children:"Create a full backup"})})," 或 ",(0,r.jsx)(e.a,{href:"/home-assistant/actions/hassio.backup_partial/index.html",children:(0,r.jsx)(e.strong,{children:"Create a partial backup"})})," 动作创建的，并且该动作设置了自己的 ",(0,r.jsx)(e.strong,{children:"Password"}),"。备份随后会使用该密码，而不是应急工具包中的密钥。"]}),`
`,(0,r.jsx)(e.li,{children:"备份已损坏。Home Assistant 无法区分损坏的备份和错误的密钥。"}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-12",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-12",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["找到创建该备份的系统的 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html",children:"备份应急工具包"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["应急工具包是一个文本文件，文件名类似于 ",(0,r.jsx)(e.code,{children:"home_assistant_backup_emergency_kit_<date>.txt"}),"。在 ",(0,r.jsx)(e.code,{children:"Instance:"})," 下方显示系统的名称，在 ",(0,r.jsx)(e.code,{children:"Date:"})," 下方显示你下载它的时间。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果你在创建备份之后更改了加密密钥，请使用更改之前的应急工具包。当你更改密钥时，Home Assistant 会将其作为 ",(0,r.jsx)(e.strong,{children:"Download old emergency kit"})," 提供。"]}),`
`,(0,r.jsxs)(e.li,{children:[`从应急工具包中复制密钥并粘贴。密钥由七组四个字符组成，用连字符分隔。请包含连字符。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果备份是由某个动作使用其自己的 ",(0,r.jsx)(e.strong,{children:"Password"})," 创建的，请改为输入该密码。它不具有应急工具包密钥的格式。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果密钥仍然不被接受，备份可能已损坏。请参考 ",(0,r.jsx)(e.a,{href:"#symptom-a-backup-cant-be-read",children:"备份无法读取"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果你不再拥有密钥，请参考 ",(0,r.jsx)(e.a,{href:"/home-assistant/more-info/backup-emergency-kit/index.html#i-lost-my-backup-encryption-key-how-can-i-get-it-back",children:"我丢失了备份加密密钥"}),"。"]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fgeneral%2Fbackups.md"]={toc:[{id:"备份包含的内容及其存储位置",text:"备份包含的内容及其存储位置",depth:2},{id:"备份中不包含的内容",text:"备份中不包含的内容",depth:2},{id:"准备备份",text:"准备备份",depth:2},{id:"设置自动备份流程",text:"设置自动备份流程",depth:2},{id:"定义备份位置",text:"定义备份位置",depth:2},{id:"关于-home-assistant-link-上的备份存储",text:"关于 Home Assistant Link 上的备份存储",depth:3},{id:"定义自动备份的备份位置",text:"定义自动备份的备份位置",depth:3},{id:"使用备份动作创建备份自动化",text:"使用备份动作创建备份自动化",depth:2},{id:"创建手动备份",text:"创建手动备份",depth:2},{id:"下载您的本地备份",text:"下载您的本地备份",depth:2},{id:"从备份页面下载备份",text:"从备份页面下载备份",depth:3},{id:"从备份文件夹复制备份",text:"从备份文件夹复制备份",depth:3},{id:"从-home-assistant-link-下载备份",text:"从 Home Assistant Link 下载备份",depth:2},{id:"从备份页面下载-home-assistant-link-备份",text:"从备份页面下载 Home Assistant Link 备份",depth:3},{id:"从您的-home-assistant-link-账户下载备份",text:"从您的 Home Assistant Link 账户下载备份",depth:3},{id:"应用更新备份",text:"应用更新备份",depth:2},{id:"更改应用更新备份设置",text:"更改应用更新备份设置",depth:3},{id:"删除过时的备份",text:"删除过时的备份",depth:2},{id:"在-home-assistant-中删除备份",text:"在 Home Assistant 中删除备份",depth:3},{id:"从您的-home-assistant-link-账户删除备份",text:"从您的 Home Assistant Link 账户删除备份",depth:3},{id:"恢复备份",text:"恢复备份",depth:2},{id:"预计耗时",text:"预计耗时",depth:3},{id:"在引导设置过程中恢复备份",text:"在引导设置过程中恢复备份",depth:3},{id:"前提条件",text:"前提条件",depth:4},{id:"在引导设置过程中恢复备份-1",text:"在引导设置过程中恢复备份",depth:4},{id:"在您当前的系统上恢复备份",text:"在您当前的系统上恢复备份",depth:3},{id:"备份故障排除",text:"备份故障排除",depth:2},{id:"症状上次自动备份失败或创建备份失败",text:"症状：“上次自动备份失败”或“创建备份失败”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状errno-5-io-error或errno-30-read-only-file-system",text:"症状：“[Errno 5] I/O error”或“[Errno 30] Read-only file system”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状could-not-lock-database-within-30-seconds",text:"症状：“Could not lock database within 30 seconds”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状备份位置不可用",text:"症状：“备份位置……不可用”",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"症状自动备份无法上传到已配置的位置",text:"症状：“自动备份无法上传到已配置的位置”",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方法-4",text:"解决方法",depth:4},{id:"症状并非所有应用都能包含在自动备份中",text:"症状：“并非所有应用都能包含在自动备份中”",depth:3},{id:"描述-5",text:"描述",depth:4},{id:"解决方法-5",text:"解决方法",depth:4},{id:"症状并非所有文件夹都能包含在自动备份中",text:"症状：“并非所有文件夹都能包含在自动备份中”",depth:3},{id:"描述-6",text:"描述",depth:4},{id:"解决方法-6",text:"解决方法",depth:4},{id:"症状自动备份创建时出现错误",text:"症状：“自动备份创建时出现错误”",depth:3},{id:"描述-7",text:"描述",depth:4},{id:"解决方法-7",text:"解决方法",depth:4},{id:"症状this-backup-was-not-created-successfully-some-data-is-missing",text:'症状："This backup was not created successfully. Some data is missing."',depth:3},{id:"描述-8",text:"描述",depth:4},{id:"解决方法-8",text:"解决方法",depth:4},{id:"症状恢复被阻止执行",text:"症状：恢复被阻止执行",depth:3},{id:"描述-9",text:"描述",depth:4},{id:"解决方法-9",text:"解决方法",depth:4},{id:"症状恢复似乎卡住了或显示-not-found",text:'症状：恢复似乎卡住了或显示 "Not found"',depth:3},{id:"描述-10",text:"描述",depth:4},{id:"解决方法-10",text:"解决方法",depth:4},{id:"症状备份无法读取",text:"症状：备份无法读取",depth:3},{id:"描述-11",text:"描述",depth:4},{id:"解决方法-11",text:"解决方法",depth:4},{id:"症状the-provided-encryption-key-was-incorrect",text:'症状："The provided encryption key was incorrect"',depth:3},{id:"描述-12",text:"描述",depth:4},{id:"解决方法-12",text:"解决方法",depth:4}],title:"备份",headingTitle:"备份",frontmatter:{title:"备份",description:"如何创建、存储、下载和恢复 Home Assistant 的备份，包括自动备份、备份位置、加密和故障排除。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/backup/"},{title:"备份集成"},{docs:"/more-info/backup-emergency-kit/"},{title:"备份应急工具包"},{docs:"/common-tasks/os/#network-storage"},{title:"网络存储"}],search:!1},description:"如何创建、存储、下载和恢复 Home Assistant 的备份，包括自动备份、备份位置、加密和故障排除。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);