"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3ub"],{Zz(s,e,t){t.N(e);var i=t.r("X1"),r=t.r("l");function n(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"清理存储空间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清理存储空间",children:"#"}),"清理存储空间"]}),`
`,(0,i.jsx)(e.p,{children:"当您的存储空间达到上限时，本页面将为您提供帮助。"}),`
`,(0,i.jsx)(e.p,{children:"您可以采取以下几种措施来释放一些空间："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#cleaning-the-database",children:"清理数据库"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#reducing-space-used-for-backups",children:"减少备份占用的空间"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#uninstalling-unused-apps",children:"卸载未使用的应用"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"#expanding-storage",children:"扩展存储空间"})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"查看可用磁盘空间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看可用磁盘空间",children:"#"}),"查看可用磁盘空间"]}),`
`,(0,i.jsx)(e.p,{children:"按照以下步骤检查可用的空闲磁盘空间。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 ",(0,i.jsx)(e.strong,{children:"Disk metrics"})," 下，将鼠标悬停在状态栏上以查看详细信息。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["[mdi:information-outline] 您添加的",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#network-storage",children:"网络存储"}),"和",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#local-disk-storage",children:"本地磁盘"}),"会列在 ",(0,i.jsx)(e.strong,{children:"Additional storage"})," 下。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/storage_view_free-diskspace.png",alt:'Screenshot of the "Move datadisk" feature'})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Disk metrics"})," 和 ",(0,i.jsx)(e.strong,{children:"Additional storage"})," 卡片仅在带有 Supervisor 的安装类型上显示，例如 Home Assistant Operating System。在其他安装类型上，例如 Home Assistant Container，",(0,i.jsx)(e.strong,{children:"Storage"})," 页面仅显示 ",(0,i.jsx)(e.strong,{children:"Database"})," 卡片。要在那里检查空闲磁盘空间，请使用您操作系统的工具。"]}),`
`,(0,i.jsxs)(e.h2,{id:"清理数据库",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清理数据库",children:"#"}),"清理数据库"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 数据库可能会变得非常大。按照以下步骤减小数据库的大小。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["要查看数据库中哪些内容占用了最多空间，请前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/storage/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/storage.svg",alt:"Open Settings > System > Storage in your Home Assistant instance."})}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Database"})," 卡片在所有安装类型上都可用。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Database"})," 卡片上，选择 ",(0,i.jsx)(e.strong,{children:"Calculate"}),"。在大型数据库上这可能需要一些时间。"]}),`
`,(0,i.jsx)(e.li,{children:"该卡片会显示数据库及其表的大小，以及哪些实体（entity）和统计数据占用了最多空间。大小为估算值，在 MariaDB 和 MySQL 上尤其如此。"}),`
`,(0,i.jsxs)(e.li,{children:["要查找特定实体，请使用 ",(0,i.jsx)(e.strong,{children:"Search entities"}),"。要更改某个实体的设置，请在列表中选择它。"]}),`
`,(0,i.jsxs)(e.li,{children:["该卡片会显示这些数字的计算时间。要更新它们，请选择 ",(0,i.jsx)(e.strong,{children:"Recalculate"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html#service-purge",children:"清除数据库内容"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["要减缓数据库的增长速度，请对发送到数据库的内容进行",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/recorder/index.html#configure-filter",children:"筛选"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用 ",(0,i.jsxs)(e.a,{href:"/home-assistant/integrations/recorder/index.html#purge_keep_days",children:[(0,i.jsx)(e.code,{children:"purge_keep_days"})," setting"]})," 更改数据保留的时长。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"减少备份占用的空间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#减少备份占用的空间",children:"#"}),"减少备份占用的空间"]}),`
`,(0,i.jsxs)(e.h3,{id:"删除过时的备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除过时的备份",children:"#"}),"删除过时的备份"]}),`
`,(0,i.jsx)(e.p,{children:"创建新备份时不会包含之前的备份。但它们确实会占用空间。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["要删除旧备份，请按照",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#deleting-obsolete-backups",children:"删除过时的备份"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(e.li,{children:[`理想情况下，备份一开始就不应该在系统上不断堆积。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要定义自动备份在系统上保留的时长，请按照",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#setting-up-an-automatic-backup-process",children:"设置自动备份流程"}),"中的步骤操作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"将备份存储在-home-assistant-之外",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将备份存储在-home-assistant-之外",children:"#"}),"将备份存储在 Home Assistant 之外"]}),`
`,(0,i.jsxs)(e.p,{children:["将备份存储在 Home Assistant 之外可以确保它们从一开始就不会占用 Home Assistant 的空间。这还能确保在您当前的安装出现问题时，可以",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"从备份恢复 Home Assistant"}),"。请按照",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#defining-backup-locations",children:"定义备份位置"}),"中的步骤操作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"卸载未使用的应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卸载未使用的应用",children:"#"}),"卸载未使用的应用"]}),`
`,(0,i.jsx)(e.p,{children:"应用可能会占用大量空间，不仅是应用本身，还包括它们的数据。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > Apps in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"查看您已安装的应用，找出不再使用的应用。"}),`
`,(0,i.jsxs)(e.li,{children:["要移除应用，请选择该应用并选择 ",(0,i.jsx)(e.strong,{children:"Uninstall"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"扩展存储空间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扩展存储空间",children:"#"}),"扩展存储空间"]}),`
`,(0,i.jsx)(e.p,{children:"如果上述释放空间的步骤没有帮助，您需要扩展存储空间。"}),`
`,(0,i.jsxs)(e.h3,{id:"扩展存储空间home-assistant-operating-system",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扩展存储空间home-assistant-operating-system",children:"#"}),"扩展存储空间：Home Assistant Operating System"]}),`
`,(0,i.jsx)(e.p,{children:"当您运行 Home Assistant Operating System 时，可以使用以下选项来扩展存储空间："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["将当前的存储介质（例如 SD 卡）更换为更大的。使用备份在新 SD 卡上",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/backups/index.html#restoring-a-backup",children:"从备份恢复 Home Assistant"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#using-external-data-disk",children:"使用外部数据磁盘"})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"在虚拟机vm上扩展存储空间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在虚拟机vm上扩展存储空间",children:"#"}),"在虚拟机（VM）上扩展存储空间"]}),`
`,(0,i.jsx)(e.p,{children:`如果您以虚拟机（VM）方式运行 Home Assistant，请查阅您的虚拟机管理程序（hypervisor）关于如何为虚拟机扩展磁盘的文档。
Home Assistant 会自动扩展以使用新添加的空间。`})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(n,{...s})}):n(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Ffree-space.md"]={toc:[{id:"查看可用磁盘空间",text:"查看可用磁盘空间",depth:2},{id:"清理数据库",text:"清理数据库",depth:2},{id:"减少备份占用的空间",text:"减少备份占用的空间",depth:2},{id:"删除过时的备份",text:"删除过时的备份",depth:3},{id:"将备份存储在-home-assistant-之外",text:"将备份存储在 Home Assistant 之外",depth:3},{id:"卸载未使用的应用",text:"卸载未使用的应用",depth:2},{id:"扩展存储空间",text:"扩展存储空间",depth:2},{id:"扩展存储空间home-assistant-operating-system",text:"扩展存储空间：Home Assistant Operating System",depth:3},{id:"在虚拟机vm上扩展存储空间",text:"在虚拟机（VM）上扩展存储空间",depth:3}],title:"清理存储空间",headingTitle:"清理存储空间",frontmatter:{title:"清理存储空间",description:"有关如何在 Home Assistant 中清理存储空间的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/recorder/#action-purge"},{title:"purge the contents of the database"},{docs:"/common-tasks/os/#network-storage"},{title:"Add network storage"},{docs:"/common-tasks/os/#using-external-data-disk"},{title:"Using an external data disk"},{URL:"https://support.nabucasa.com/hc/articles/25549332241949"},{title:"Adding an SSD to Home Assistant Yellow"}],search:!1},description:"有关如何在 Home Assistant 中清理存储空间的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:a})}}]);