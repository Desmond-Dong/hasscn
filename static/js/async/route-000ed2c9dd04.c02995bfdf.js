"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ju"],{UMO(s,e,r){r.N(e);var i=r.r("X1"),a=r.r("l");function n(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",p:"p",strong:"strong",ul:"ul",...a.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"hassos-3-released-raspberry-pi-4-support",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hassos-3-released-raspberry-pi-4-support",children:"#"}),"HassOS 3 released! Raspberry Pi 4 support"]}),`
`,(0,i.jsx)(e.p,{children:"虽然比原定时间表稍晚一些，但我们很高兴地宣布，Hass.io 操作系统第 3 版：HassOS 已经发布。正好赶上圣诞节！"}),`
`,(0,i.jsx)(e.p,{children:"TL;DR; 变更内容简要总结："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"官方支持 RPi4"}),`
`,(0,i.jsx)(e.li,{children:"Linux LT 4.19"}),`
`,(0,i.jsx)(e.li,{children:"Buildroot LT 2019"}),`
`,(0,i.jsx)(e.li,{children:"RPi3 的 USB 启动功能"}),`
`,(0,i.jsx)(e.li,{children:"通过 USB/GSM 调制解调器实现 SMS 集成"}),`
`,(0,i.jsx)(e.li,{children:"Qemu Agent 支持"}),`
`,(0,i.jsx)(e.li,{children:"针对虚拟设备优化了内核"}),`
`,(0,i.jsx)(e.li,{children:"改进了自动磁盘扩展"}),`
`,(0,i.jsx)(e.li,{children:"为数据分区卸载打下初步基础"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"raspberry-pi",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi",children:"#"}),"Raspberry Pi"]}),`
`,(0,i.jsx)(e.p,{children:"我们现在在这个 HassOS 稳定版本中正式支持 Raspberry Pi 4！Raspberry Pi 4 是一款出色且强大的设备，可以帮助您开始使用 Hass.io 和 Home Assistant。"}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"https://github.com/rbray89",rel:"noopener noreferrer",target:"_blank",children:"@rbray89"})," 在这个版本中努力工作，添加了呼声很高的 USB 启动支持！请注意，目前仅限于 RPi3 设备。请仔细阅读 USB 启动的",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/hassos/blob/rel-3/Documentation/boards/raspberrypi.md#usb-boot",rel:"noopener noreferrer",target:"_blank",children:"工作原理"}),"，并了解",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io/t/hass-io-transfer-from-sd-card-to-ssd-or-usb/97452/19",rel:"noopener noreferrer",target:"_blank",children:"支持的硬件"}),"有限。"]}),`
`,(0,i.jsxs)(e.h2,{id:"虚拟机管理程序--在虚拟机上运行-hassos",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#虚拟机管理程序--在虚拟机上运行-hassos",children:"#"}),"虚拟机管理程序 / 在虚拟机上运行 HassOS"]}),`
`,(0,i.jsx)(e.p,{children:"用于虚拟设备的 HassOS 镜像也得到了一些有用的更新。我们优化了 Linux 内核，以支持更多虚拟硬件。"}),`
`,(0,i.jsx)(e.p,{children:"我们现在已在 HassOS 中包含了 QEMU Agent。因此，如果您运行在基于 QEMU 的虚拟机管理程序上（例如 Proxmox 或 Libvirt），您现在可以在虚拟机管理程序控制面板中看到更多信息，支持正常关机，并改进了虚拟机备份/快照的支持。"}),`
`,(0,i.jsx)(e.p,{children:"最后，自动磁盘扩展也得到了一些更新。因此，如果您的虚拟设备需要更多磁盘空间，只需在虚拟机管理程序中添加，HassOS 会在下次启动时自动识别。"}),`
`,(0,i.jsxs)(e.p,{children:["我们要强调的是，以虚拟机方式运行 Hass.io 是在虚拟化系统上运行 Hass.io 的",(0,i.jsx)(e.strong,{children:"唯一"}),"受支持方法。我们最近看到一些关于如何在 Docker 或 LXC 等容器中运行 Hass.io 的奇怪教程，我们",(0,i.jsx)(e.strong,{children:"不"}),"推荐这样做，您最终会遇到问题。"]}),`
`,(0,i.jsxs)(e.h2,{id:"如何更新到-hassos-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何更新到-hassos-3",children:"#"}),"如何更新到 HassOS 3"]}),`
`,(0,i.jsx)(e.p,{children:"如果您已经在运行 HassOS，那么您就拥有完整的 Hass.io 体验，以及它所提供的所有便利，这次升级将轻而易举！"}),`
`,(0,i.jsxs)(e.p,{children:["要通过用户界面更新，请前往 Home Assistant 前端，点击侧边栏中的 ",(0,i.jsx)(e.strong,{children:"Hass.io"}),' 进入 Hass.io 面板。接下来，点击 System 选项卡，然后在"Host system"面板中按下 ',(0,i.jsx)(e.strong,{children:"UPDATE"}),' 按钮。如果更新尚未显示，请先点击"Hass.io supervisor"框上的 ',(0,i.jsx)(e.strong,{children:"RELOAD"})," 按钮，这会让您的系统立即查找更新。"]}),`
`,(0,i.jsxs)(e.p,{children:["另一种选择是使用我们强大的 CLI，它随 SSH 附加组件一起提供。运行以下命令来触发升级：",(0,i.jsx)(e.code,{children:"hassio os update --version 3.7"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"2019-12-18-更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2019-12-18-更新",children:"#"}),"2019-12-18 更新"]}),`
`,(0,i.jsx)(e.p,{children:"关于支持虚拟环境以及在自定义 Linux 上运行 Hass.io 的声明引起了一些困惑；让我们来澄清一下。"}),`
`,(0,i.jsxs)(e.p,{children:["运行 Hass.io 的受支持方式",(0,i.jsx)(e.a,{href:"/home-assistant/installation/index.html",children:"在此处记录"})]}),`
`,(0,i.jsxs)(e.p,{children:["这也包括使用 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/hassio-installer",rel:"noopener noreferrer",target:"_blank",children:"Generic Linux"})," 安装程序在 Linux 上运行 Hass.io，这是一种受支持的方法。"]}),`
`,(0,i.jsx)(e.p,{children:"Hass.io 部分运行在您的本地机器上，但大部分运行在多个容器中。我们列出的所有安装类型都遵循这一点。"}),`
`,(0,i.jsx)(e.p,{children:"如果您运行 VMWare、ProxMox 或其他虚拟化环境，可以使用 HassOS OVA/VMDK 来运行虚拟机。或者，如果您想使用 Ubuntu 虚拟机，也可以使用受支持的 generic Linux 安装程序。"}),`
`,(0,i.jsxs)(e.p,{children:["我们",(0,i.jsx)(e.strong,{children:"不"}),"支持任何形式的 LXC 变通方法，例如此处列出的：",(0,i.jsx)(e.a,{href:"https://github.com/whiskerz007/proxmox_hassio_lxc",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/whiskerz007/proxmox_hassio_lxc"}),"。这些设置试图将所有内容放入",(0,i.jsx)(e.strong,{children:"单个"}),"容器中，",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io/t/hassio-installation-on-lxd-lxc-container-ubuntu-18-04/151543/2",rel:"noopener noreferrer",target:"_blank",children:"这会给您带来问题"}),"。Hass.io 并非设计为完全运行在像 LXC 这样的容器化系统中。"]}),`
`,(0,i.jsx)(e.p,{children:"我们希望这能澄清我们之前的声明。"})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...a.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(n,{...s})}):n(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2019-12-17-hassos-release-3.md"]={toc:[{id:"raspberry-pi",text:"Raspberry Pi",depth:2},{id:"虚拟机管理程序--在虚拟机上运行-hassos",text:"虚拟机管理程序 / 在虚拟机上运行 HassOS",depth:2},{id:"如何更新到-hassos-3",text:"如何更新到 HassOS 3",depth:2},{id:"2019-12-18-更新",text:"2019-12-18 更新",depth:2}],title:"HassOS 3 released! Raspberry Pi 4 support",headingTitle:"HassOS 3 released! Raspberry Pi 4 support",frontmatter:{title:"HassOS 3 released! Raspberry Pi 4 support",description:"HassOS 更新：Raspberry Pi 4 现已获得官方支持！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"HassOS 更新：Raspberry Pi 4 现已获得官方支持！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:h})}}]);