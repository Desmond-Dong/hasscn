"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4uc"],{UJ(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l");function a(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"home-assistant-os-release-5",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-os-release-5",children:"#"}),"Home Assistant OS Release 5"]}),`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2020-12-13-os5/social.png",style:{border:"0",boxShadow:"none"}}),`
`,(0,i.jsx)(r.p,{children:"今天我们还发布了 Home Assistant OS 5.8，这是 5.x 发布系列的第一个稳定版本。"}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"亮点"}),"："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"改进了操作系统级别的多播名称解析"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"外部数据磁盘功能"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"提高了针对容器损坏的可靠性"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"新支持：Raspberry Pi 4 – 8GB"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"新支持：ASUS Tinker Board S"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"新支持：ODROID-C4"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"改进：OVA 虚拟镜像包含更多驱动程序"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"目录",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#目录",children:"#"}),"目录"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#table-of-contents",children:"目录"})}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#operating-system-changes",children:"操作系统变更"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#multicast-name-resolution",children:"多播名称解析"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#external-data-disk",children:"外部数据磁盘"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#improved-reliability",children:"提高的可靠性"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#under-the-hood",children:"底层变更"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#board-support",children:"开发板支持"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#raspberry-pi",children:"Raspberry Pi"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#odroid",children:"ODROID"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#open-virtualization-appliance-intel-nuc",children:"Open Virtualization Appliance/Intel NUC"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#new-board-suport",children:"新开发板支持"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#other-changes",children:"其他变更"})}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"操作系统变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作系统变更",children:"#"}),"操作系统变更"]}),`
`,(0,i.jsxs)(r.h3,{id:"多播名称解析",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多播名称解析",children:"#"}),"多播名称解析"]}),`
`,(0,i.jsxs)(r.p,{children:["5 版本使用 systemd-resolved 在操作系统级别提供 DNS 服务，并充当多播名称解析响应器。除了 mDNS 之外，systemd-resolved 还支持 LLMNR 主机名解析协议。在实践中，这使得在大多数情况下都能发现新安装的 Home Assistant OS，无论是使用 ",(0,i.jsx)(r.code,{children:"http://homeassistant.local:8123"})," 还是 ",(0,i.jsx)(r.code,{children:"http://homeassistant:8123"}),"."]}),`
`,(0,i.jsxs)(r.h3,{id:"外部数据磁盘",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#外部数据磁盘",children:"#"}),"外部数据磁盘"]}),`
`,(0,i.jsxs)(r.p,{children:["在 4 版本中我们引入了外部数据磁盘支持。命令 ",(0,i.jsx)(r.code,{children:"datactl"})," 允许将主数据分区移动到连接到系统的任何磁盘上。引导分区和主操作系统分区仍保留在引导介质（通常是 SD 卡）上。这种方法比从 USB 引导系统更可靠。从 USB 引导需要软件堆栈的多个部分重新发现外部存储。在 5 版本中，我们使外部数据磁盘功能更加健壮，初始移动过程也快了很多。我们计划进一步改进该功能，并期待您的反馈！"]}),`
`,(0,i.jsxs)(r.h3,{id:"提高的可靠性",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提高的可靠性",children:"#"}),"提高的可靠性"]}),`
`,(0,i.jsx)(r.p,{children:"用于启动 Home Assistant Supervisor 的主系统服务现在更加可靠。Home Assistant OS 现在能够在大多数情况下检测到损坏的 supervisor 容器，并自动下载新版本。文件系统检查也已扩展到引导分区，确保现在所有文件系统都会被检查。"}),`
`,(0,i.jsxs)(r.h3,{id:"底层变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#底层变更",children:"#"}),"底层变更"]}),`
`,(0,i.jsx)(r.p,{children:"在底层，我们更新到了 Buildroot 2020.11，它带来了大量新的软件版本以及错误和安全修复。一些获得更新的关键组件包括 systemd 246 和 AppArmor 3.0 版本。"}),`
`,(0,i.jsxs)(r.h2,{id:"开发板支持",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开发板支持",children:"#"}),"开发板支持"]}),`
`,(0,i.jsxs)(r.h3,{id:"raspberry-pi",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi",children:"#"}),"Raspberry Pi"]}),`
`,(0,i.jsx)(r.p,{children:"所有 Raspberry Pi 版本现在都使用 Linux Kernel 5.4，与 Raspberry Pi OS 相同。随着迁移到 U-Boot 2020.10，我们现在也支持配备 8GB 内存的 Raspberry Pi。借助新内核和 U-Boot，Home Assistant OS 现在还可以在 Compute Module 4 以及 Pi 400（键盘电脑）上运行。对于像 Home Assistant OS 这样的无头系统来说，键盘可能不是理想的形态，但它自带良好的散热，所以也不算最差的选择 :-）。我们最近对 64 位版本的 Home Assistant OS 进行了更多测试，可以放心地为 Raspberry Pi 4 推荐 64 位版本。"}),`
`,(0,i.jsxs)(r.h3,{id:"odroid",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#odroid",children:"#"}),"ODROID"]}),`
`,(0,i.jsx)(r.p,{children:"ODROID 平台现在使用 Linux 5.9，为所有 ODROID 平台（如 ODROID N2(+)）带来了改进的支持。对于 N2(+)，现在还支持实时时钟。"}),`
`,(0,i.jsxs)(r.h3,{id:"open-virtualization-applianceintel-nuc",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#open-virtualization-applianceintel-nuc",children:"#"}),"Open Virtualization Appliance/Intel NUC"]}),`
`,(0,i.jsx)(r.p,{children:"x86 平台（Intel NUC、OVA - Open Virtualization Appliance）现在使用 Linux 5.9。OVA 镜像的内核启用了新驱动程序，支持带虚拟功能的 Intel 网络设备、Hyper-V 的 PCIe 直通，以及音频支持（HDA 音频设备）。"}),`
`,(0,i.jsxs)(r.h3,{id:"新开发板支持",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#新开发板支持",children:"#"}),"新开发板支持"]}),`
`,(0,i.jsx)(r.p,{children:"除了 ASUS Tinker Board 之外，我们现在还支持 Tinker Board S，这是配备高速板载 eMMC 存储的变体。感谢 [@ubergeek801]，我们现在还支持 ODROID-C4，这是一种与 Raspberry Pi 形态相似且更具性价比的替代方案。"}),`
`,(0,i.jsxs)(r.h2,{id:"其他变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他变更",children:"#"}),"其他变更"]}),`
`,(0,i.jsx)(r.p,{children:"构建流水线现在使用 GitHub Actions，并且我们使用 xz 压缩算法而不是 gz 来压缩镜像。烧录过程保持不变：Etcher 支持从 gz 和 xz 进行烧录。"}),`
`,(0,i.jsxs)(r.p,{children:["目前我能想到的就是这些。5.8 版本将于今天发布到稳定通道，请留意 Supervisor 部分的更新通知。镜像可在 ",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/operating-system/releases",rel:"noopener noreferrer",target:"_blank",children:"GitHub"})," 上的发布部分获取。"]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2020-12-13-home-assistant-os-release-5.md"]={toc:[{id:"目录",text:"目录",depth:2},{id:"操作系统变更",text:"操作系统变更",depth:2},{id:"多播名称解析",text:"多播名称解析",depth:3},{id:"外部数据磁盘",text:"外部数据磁盘",depth:3},{id:"提高的可靠性",text:"提高的可靠性",depth:3},{id:"底层变更",text:"底层变更",depth:3},{id:"开发板支持",text:"开发板支持",depth:2},{id:"raspberry-pi",text:"Raspberry Pi",depth:3},{id:"odroid",text:"ODROID",depth:3},{id:"open-virtualization-applianceintel-nuc",text:"Open Virtualization Appliance/Intel NUC",depth:3},{id:"新开发板支持",text:"新开发板支持",depth:3},{id:"其他变更",text:"其他变更",depth:2}],title:"Home Assistant OS Release 5",headingTitle:"Home Assistant OS Release 5",frontmatter:{title:"Home Assistant OS Release 5",description:"改进名称解析、支持外部数据磁盘、更高可靠性，并新增支持 3 个新设备！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"改进名称解析、支持外部数据磁盘、更高可靠性，并新增支持 3 个新设备！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:d})}}]);