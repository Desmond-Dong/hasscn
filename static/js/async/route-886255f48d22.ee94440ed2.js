"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1nb"],{GiO(s,e,r){r.N(e);var i=r.r("X1"),a=r.r("l");function n(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...a.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"基于-hassos-的全新-hassio-镜像",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于-hassos-的全新-hassio-镜像",children:"#"}),"基于 HassOS 的全新 Hass.io 镜像"]}),`
`,(0,i.jsx)(e.p,{children:"经过 4 个月的努力，我们很高兴地宣布基于 HassOS 的全新 Hass.io 镜像。HassOS 是我们专门为运行 Hass.io 而打造的全新操作系统。没错，它支持 Raspberry Pi 3 B+！"}),`
`,(0,i.jsxs)(e.h2,{id:"有什么新变化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有什么新变化",children:"#"}),"有什么新变化"]}),`
`,(0,i.jsx)(e.p,{children:"我们基于 [Buildroot] 框架构建了 HassOS。该系统的设计重点是一个极其小巧、高效的操作系统，像 hypervisor 一样运行 Docker。它只安装了刚好够运行 Supervisor 的软件。我们还注重安全性，例如，系统中没有默认密码，并且我们使用 [AppArmor] 来保护 HassOS 上的应用程序和容器。"}),`
`,(0,i.jsx)(e.p,{children:"主要特性："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"通过 [Rauc] 经由 USB 或互联网（OTA）进行安全可靠的更新"}),`
`,(0,i.jsx)(e.li,{children:"使用 LZ4 压缩的根文件系统和部分内存"}),`
`,(0,i.jsx)(e.li,{children:"只读根文件系统，专为在嵌入式系统上运行而设计"}),`
`,(0,i.jsx)(e.li,{children:"通过 Dbus 连接的主机服务"}),`
`,(0,i.jsx)(e.li,{children:"最新的 LT Linux 内核"}),`
`,(0,i.jsx)(e.li,{children:"最新的 Docker-ce 版本"}),`
`,(0,i.jsx)(e.li,{children:"完全支持 NetworkManager"}),`
`,(0,i.jsx)(e.li,{children:"使用 Bluez 提供蓝牙支持"}),`
`,(0,i.jsx)(e.li,{children:"支持多种不同的硬件"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"迁移",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移",children:"#"}),"迁移"]}),`
`,(0,i.jsx)(e.p,{children:"HassOS 的设计与 ResinOS 不同。因此，我们无法提供从旧的 ResinOS 系统到新的基于 HassOS 系统的 OTA 更新。"}),`
`,(0,i.jsx)(e.p,{children:"你需要执行以下步骤来完成升级："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"如果你安装了蓝牙附加组件，请将其移除，因为它已不再需要。"}),`
`,(0,i.jsx)(e.li,{children:"为当前系统制作一个 Hass.io 快照，并将其下载到你的电脑上。"}),`
`,(0,i.jsx)(e.li,{children:"下载最新的 [Hass.io 稳定版][installation]。"}),`
`,(0,i.jsx)(e.li,{children:"使用 [balenaEtcher] 将下载好的 Hass.io 镜像烧录到你的 SD 卡上。"}),`
`,(0,i.jsxs)(e.li,{children:["Raspberry Pi：如果你修改过 ",(0,i.jsx)(e.code,{children:"config.txt"}),"（位于启动分区中），那么你还需要将这些更改应用到 HassOS。",(0,i.jsx)(e.strong,{children:"不要"}),"只是将旧系统中的文件复制到 HassOS 中！请手动应用这些更改！"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你使用自定义网络配置，或者已配置 SSH 开发访问，你需要创建一个配置 [U 盘][USB stick]。将 resin-sample 复制到 U 盘上的 ",(0,i.jsx)(e.code,{children:"network"})," 文件夹中，然后将其插入你的设备。"]}),`
`,(0,i.jsx)(e.li,{children:"将刚烧录好 HassOS 的 SD 卡放入你的设备，然后开机启动。"}),`
`,(0,i.jsx)(e.li,{children:"使用 SSH 或 Samba 附加组件将快照复制到主机上。"}),`
`,(0,i.jsx)(e.li,{children:"通过 Hass.io 面板恢复你的快照。"}),`
`,(0,i.jsx)(e.li,{children:"完成！"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"未来",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未来",children:"#"}),"未来"]}),`
`,(0,i.jsx)(e.p,{children:"HassOS 是一个出色的基础系统，让我们可以着手将各种精彩的功能集成到 Hass.io 中（并将它们带到 UI 上）。例如，我们计划在 UI 中加入网络和蓝牙配置功能。我们的目标是打造一个功能齐全的中枢系统，让任何人都能使用 Home Assistant。"}),`
`,(0,i.jsx)(e.p,{children:"Hass.io API 十分丰富，我们也会将它的更多功能引入 Home Assistant。例如，可以让你监控附加组件甚至 Home Assistant 本身系统使用情况的传感器。"}),`
`,(0,i.jsx)(e.p,{children:"向所有为我们捐款购买硬件的人致以衷心的感谢！谢谢你们！我们已经开始让 HassOS 兼容各种硬件，目前的目标是每 7-14 天发布对新设备的支持，并一直坚持下去，直到支持所有主流 IoT 开发板。"}),`
`,(0,i.jsx)(e.p,{children:"欢迎随时加入这个项目，帮助我们改进文档，或参与其他能帮助我们前进的工作。"}),`
`,(0,i.jsxs)(e.p,{children:[`[Rauc]: Safe and Secure Updating
[Buildroot]: `,(0,i.jsx)(e.a,{href:"https://buildroot.org/",rel:"noopener noreferrer",target:"_blank",children:"https://buildroot.org/"}),`
[AppArmor]: `,(0,i.jsx)(e.a,{href:"https://gitlab.com/apparmor/apparmor/wikis/home/",rel:"noopener noreferrer",target:"_blank",children:"https://gitlab.com/apparmor/apparmor/wikis/home/"}),`
[USB stick]: `,(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/hassos/blob/rel-1/Documentation/configuration.md#automatic",rel:"noopener noreferrer",target:"_blank",children:"https://github.com/home-assistant/hassos/blob/rel-1/Documentation/configuration.md#automatic"}),`
[installation]: /hassio/installation/
[balenaEtcher]: `,(0,i.jsx)(e.a,{href:"https://www.balena.io/etcher",rel:"noopener noreferrer",target:"_blank",children:"https://www.balena.io/etcher"})]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...a.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(n,{...s})}):n(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2018-07-11-hassio-images.md"]={toc:[{id:"有什么新变化",text:"有什么新变化",depth:2},{id:"迁移",text:"迁移",depth:2},{id:"未来",text:"未来",depth:2}],title:"基于 HassOS 的全新 Hass.io 镜像",headingTitle:"基于 HassOS 的全新 Hass.io 镜像",frontmatter:{title:"基于 HassOS 的全新 Hass.io 镜像",description:"我们发布了 HassOS，一个专为运行 Hass.io 而打造的全新操作系统 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"我们发布了 HassOS，一个专为运行 Hass.io 而打造的全新操作系统 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:t})}}]);