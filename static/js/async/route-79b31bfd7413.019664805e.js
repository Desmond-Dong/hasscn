"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f1a"],{Vf(e,r,s){s.N(r);var i=s.r("X1"),a=s.r("l");function n(e){let r={a:"a",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...a.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"home-assistant-os-release-8",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-os-release-8",children:"#"}),"Home Assistant OS Release 8"]}),`
`,(0,i.jsxs)(r.a,{href:"https://github.com/home-assistant/operating-system/releases/tag/8.0",rel:"noopener noreferrer",target:"_blank",children:[`
`,(0,i.jsx)(r.img,{title:"Home Assistant OS Release 8",alt:"Home Assistant OS Release 8 Logo",src:"/home-assistant/images/blog/2022-05-16-os8/social.png",style:{border:"0",boxShadow:"none"}}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant OS 8.0 稳定版现已发布！"}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"亮点"}),"："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"基于 UEFI 的系统使用 GRUB2"}),`
`,(0,i.jsx)(r.li,{children:"支持更多 Wi-Fi 和蓝牙设备"}),`
`,(0,i.jsx)(r.li,{children:"新镜像：Generic AArch64，适用于基于 UEFI 的 AArch64 虚拟机和开发板"}),`
`,(0,i.jsx)(r.li,{children:"新镜像：Home Assistant Yellow"}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"对于现有安装，无需任何手动操作！您可以放心更新，无需阅读这些较为技术性的发布说明。"}),`
`,(0,i.jsxs)(r.h2,{id:"目录",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#目录",children:"#"}),"目录"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#table-of-contents",children:"目录"})}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#operating-system-changes",children:"操作系统变更"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#grub2-for-uefi-based-systems",children:"基于 UEFI 的系统使用 GRUB2"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#under-the-hood",children:"底层变更"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#other-changes",children:"其他变更"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#device-support",children:"设备支持"}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#raspberry-pi",children:"Raspberry Pi"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#home-assistant-yellow",children:"Home Assistant Yellow"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#generic-x86-64",children:"Generic x86-64"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.a,{href:"#generic-aarch64-support",children:"Generic AArch64 支持"})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"操作系统变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作系统变更",children:"#"}),"操作系统变更"]}),`
`,(0,i.jsxs)(r.h3,{id:"基于-uefi-的系统使用-grub2",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于-uefi-的系统使用-grub2",children:"#"}),"基于 UEFI 的系统使用 GRUB2"]}),`
`,(0,i.jsx)(r.p,{children:"对于 Generic x86-64、OVA 以及新的 Generic AArch64，Home Assistant 现在使用 GRUB2 作为引导加载程序。GRUB2（GRand Unified Bootloader）是大多数 Linux 发行版所使用的事实标准引导加载程序。从 Barebox 切换到 GRUB2 的主要原因是 Barebox 缺少 AArch64 UEFI 启动支持。我们还期望 GRUB2 更加稳定，尤其是在桌面风格的 x86-64 系统上，因为通用 Linux 发行版都使用 GRUB2，所以它的用户要多得多。不过，我们实际上在 RC 阶段遇到了 GRUB2 的一个 bug，希望这只是个例。🤞"}),`
`,(0,i.jsx)(r.img,{src:"/home-assistant/images/blog/2022-05-16-os8/haos-grub2-menu.png",alt:"Screenshot showing GRUB2 menu of Home Assistant OS"}),`
`,(0,i.jsx)(r.p,{children:"启动菜单显示两个启动槽位。通常您无需在此更改选择，除非您有意想启动之前安装的 Home Assistant OS 版本。"}),`
`,(0,i.jsx)(r.p,{children:"注意：从任何 7.x 版本升级都是安全的，但我们建议从前一个主要版本的最新版本升级。这也是测试最充分的升级路径。从任何使用 GRUB2 的版本开始，只能安全地降级到 7.6！降级到 7.6 之前的版本，需要先降级到 7.6。"}),`
`,(0,i.jsxs)(r.h3,{id:"底层变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#底层变更",children:"#"}),"底层变更"]}),`
`,(0,i.jsx)(r.p,{children:"在底层，操作系统更新到了最新的上游 Linux 5.15 内核以及 Buildroot 2022.02.1。最新的 Buildroot 版本带来了各种核心组件的新版本，如 systemd 250、NetworkManager 1.34.0 和 Docker 20.10.14。"}),`
`,(0,i.jsxs)(r.p,{children:["额外的网络驱动程序和设置为 Home Assistant OS 承载 ",(0,i.jsx)(r.a,{href:"https://github.com/home-assistant/addons-development/tree/master/openthread_border_router",rel:"noopener noreferrer",target:"_blank",children:"OpenThread Border Router add-on"})," 做好了准备。"]}),`
`,(0,i.jsxs)(r.h3,{id:"其他变更",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他变更",children:"#"}),"其他变更"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"为高级防火墙功能提供 IP set 支持（OTBR 附加组件也会使用）。"}),`
`,(0,i.jsx)(r.li,{children:"支持通过 DHCP 进行 NTP 配置。"}),`
`,(0,i.jsx)(r.li,{children:"Google Coral 支持现在使用 Google 最新的驱动程序。这增加了对更多 Coral 设备的支持，例如 PCI Dual Edge TPU。"}),`
`,(0,i.jsx)(r.li,{children:"现已启用 wpa_supplicant 的旧版 wext 后端，以支持更多 Wi-Fi 设备。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"设备支持",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备支持",children:"#"}),"设备支持"]}),`
`,(0,i.jsxs)(r.h3,{id:"raspberry-pi",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi",children:"#"}),"Raspberry Pi"]}),`
`,(0,i.jsx)(r.p,{children:"所有 Raspberry Pi 版本均使用来自 Raspberry Pi 团队的最新 LTS Linux 内核 5.15 和固件（tag 1.20220331）。这些版本与 Raspberry Pi OS 目前使用的版本相同。"}),`
`,(0,i.jsxs)(r.h3,{id:"home-assistant-yellow",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-yellow",children:"#"}),"Home Assistant Yellow"]}),`
`,(0,i.jsx)(r.p,{children:"这是第一个支持 Home Assistant Yellow 的版本。由于 Home Assistant Yellow 使用 Raspberry Pi Compute Module 4，因此该支持目前基于常规的 Raspberry Pi 支持。Yellow 镜像使用相同的内核和固件版本。对于使用 CM4 Lite（不带 eMMC 存储）的用户，Yellow 开发板还支持直接从 NVMe 设备启动。"}),`
`,(0,i.jsxs)(r.h3,{id:"generic-x86-64",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#generic-x86-64",children:"#"}),"Generic x86-64"]}),`
`,(0,i.jsx)(r.p,{children:"除了迁移到 GRUB2 之外，Generic x86-64 还增加了不少额外的设备支持。现在支持 3945ABG/BG/4965AGN 和 22000 系列 Wi-Fi 设备。"}),`
`,(0,i.jsx)(r.p,{children:"其他变更："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"支持 32 位 UEFI 启动。这是较旧的 Intel Atom 系统所必需的。请注意，只有引导加载程序是 32 位的，其余部分使用与 64 位 UEFI 启动相同的 64 位二进制文件。"}),`
`,(0,i.jsx)(r.li,{children:"包含 Broadcom BNX2/BNX2X 网络接口的驱动程序和固件。"}),`
`]}),`
`,(0,i.jsxs)(r.h3,{id:"generic-aarch64-支持",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#generic-aarch64-支持",children:"#"}),"Generic AArch64 支持"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.a,{href:"https://github.com/Doridian",rel:"noopener noreferrer",target:"_blank",children:"@Doridian"})," 为使用 UEFI 启动流程的通用 AArch64 系统贡献了支持。它应该既支持真实的开发板，也支持虚拟机。到目前为止，它已在 KVM 虚拟机上成功测试。"]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...a.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2022-05-16-home-assistant-os-release-8.md"]={toc:[{id:"目录",text:"目录",depth:2},{id:"操作系统变更",text:"操作系统变更",depth:2},{id:"基于-uefi-的系统使用-grub2",text:"基于 UEFI 的系统使用 GRUB2",depth:3},{id:"底层变更",text:"底层变更",depth:3},{id:"其他变更",text:"其他变更",depth:3},{id:"设备支持",text:"设备支持",depth:2},{id:"raspberry-pi",text:"Raspberry Pi",depth:3},{id:"home-assistant-yellow",text:"Home Assistant Yellow",depth:3},{id:"generic-x86-64",text:"Generic x86-64",depth:3},{id:"generic-aarch64-支持",text:"Generic AArch64 支持",depth:3}],title:"Home Assistant OS Release 8",headingTitle:"Home Assistant OS Release 8",frontmatter:{title:"Home Assistant OS Release 8",description:"基于 UEFI 的系统现已使用 GRUB2，新增 Home Assistant Yellow 支持，并支持基于 UEFI 的 AArch64 系统！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"基于 UEFI 的系统现已使用 GRUB2，新增 Home Assistant Yellow 支持，并支持基于 UEFI 的 AArch64 系统！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},s.d(r,{},{default:h})}}]);