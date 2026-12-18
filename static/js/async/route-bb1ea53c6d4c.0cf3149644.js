"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["a5"],{mL2(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function o(s){let e={a:"a",abbr:"abbr",b:"b",code:"code",div:"div",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",host:"host","iconify-icon":"iconify-icon",img:"img",ins:"ins",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...r.R(),...s.components},n=e["iconify-icon"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"odroid",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#odroid",children:"#"}),"ODROID"]}),`
`,(0,i.jsxs)(e.h2,{id:"安装-home-assistant-operating-system",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-operating-system",children:"#"}),"安装 Home Assistant Operating System"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant Operating System 已安装并可访问后，您可以继续进行入门设置。"}),`
`,(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,i.jsxs)(e.div,{className:"material-card text",children:[(0,i.jsxs)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,i.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,i.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"刷写-odroid-n2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#刷写-odroid-n2",children:"#"}),"刷写 ODROID-N2+"]}),`
`,(0,i.jsx)(e.p,{children:"通过板子正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-N2+。该设备内置 Petitboot 引导加载程序，可使 ODROID-N2+ 的存储器像 U 盘一样显示。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"所有这些说明同样适用于 ODROID-N2（非 plus 版本）。"})}),`
`,(0,i.jsxs)(e.h3,{id:"所需物品",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所需物品",children:"#"}),"所需物品"]}),`
`,(0,i.jsx)(e.p,{children:"要使用 Petitboot 和 OTG-USB 刷写 eMMC，您需要以下物品："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"HDMI 线缆和显示器"}),`
`,(0,i.jsx)(e.li,{children:"USB 键盘"}),`
`,(0,i.jsx)(e.li,{children:"USB 2.0 转 micro-USB 线缆"}),`
`,(0,i.jsx)(e.li,{children:"如果您的板子来自 Home Assistant Blue：需要 2 号内六角扳手来打开外壳"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"启用-spi-启动模式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用-spi-启动模式",children:"#"}),"启用 SPI 启动模式"]}),`
`,(0,i.jsx)(e.p,{children:"要启用 SPI 启动模式："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"拔掉电源线，关闭 ODROID-N2+ 的电源。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"拆下外壳。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/hassio/screenshots/case-removed.jpg",alt:"拆下外壳后的照片"})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"找到启动模式切换开关，将其从 MMC 拨到 SPI。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/hassio/screenshots/toggle_spi.jpg",alt:"SPI 切换开关的照片"})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"通过板子正面的 USB-OTG 端口将 ODROID-N2+ 直接连接到电脑。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"将 USB 键盘和显示器（通过 HDMI）连接到您的 ODROID-N2+。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"插上电源线，为 ODROID-N2+ 通电。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"启用-u-盘模式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用-u-盘模式",children:"#"}),"启用 U 盘模式"]}),`
`,(0,i.jsx)(e.p,{children:"ODROID-N2+ 设置为 SPI 启动模式并通电后，会启动进入终端。要启用 U 盘模式："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["从菜单中选择 ",(0,i.jsx)(e.code,{children:"Exit to shell"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/hassio/screenshots/exit-shell.png",alt:"退出到 shell"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
使用命令行时，可能会返回以下消息：
`,(0,i.jsx)(e.code,{children:"can't access tty; job control turned off."}),`
您可以放心忽略此消息并继续进行安装`]})}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在控制台中使用以下命令确认存储设备节点："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ls"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/mmc*"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["使用 ",(0,i.jsx)(e.code,{children:"ums"}),` 命令将 ODROID-N2+ 上的存储设备设置为大容量存储设备（USB 大容量存储模式）。
这会将 ODROID-N2+ 和 OTG 配置为读卡器：`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ums"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/mmcblk0"})]})})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"刷写-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#刷写-home-assistant",children:"#"}),"刷写 Home Assistant"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"通过 ODROID-N2+ 正面的 micro-USB 端口将 ODROID-N2+ 连接到电脑。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["当 ODROID-N2 被识别为 USB 连接的存储设备后，您可以使用 ",(0,i.jsx)(e.a,{href:"https://www.balena.io/etcher/",rel:"noopener noreferrer",target:"_blank",children:"Etcher"})," 刷写 eMMC。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["使用适用于 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_odroid-n2-.img.xz",rel:"noopener noreferrer",target:"_blank",children:"ODROID-N2+"})," 的最新稳定版 Home Assistant OS（haos_odroid-n2-.img.xz）。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 Balena 中，使用",(0,i.jsx)(e.strong,{children:"从文件刷写"}),"。",(0,i.jsx)(e.strong,{children:"从 URL 刷写"}),"并非在所有系统上都能使用。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"刷写过程完成后，将 ODROID-N2+ 从电脑上断开。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"拔掉电源线。"}),`
`,(0,i.jsx)(e.li,{children:"拔掉 USB 和 HDMI 线缆。"}),`
`,(0,i.jsx)(e.li,{children:"确保将启动模式切换开关拨回 MMC。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"将 ODROID 装回外壳。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"使用以太网线缆将 ODROID-N2+ 连接到网络，确保可以访问互联网，然后插上电源。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果您的路由器支持 mDNS，您可以通过 ",(0,i.jsx)(e.code,{children:"http://homeassistant.local"}),". 访问您的安装实例"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["如果您的网络不支持 mDNS，则必须使用 ODROID-N2+ 的 IP 地址来代替 ",(0,i.jsx)(e.code,{children:"homeassistant.local"}),"。例如，",(0,i.jsx)(e.code,{children:"http://192.168.0.9"}),"."]}),`
`,(0,i.jsx)(e.li,{children:"您应该可以在路由器的管理界面中找到 ODROID-N2+ 的 IP 地址。"}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 未使用默认的 http 端口，请在地址后添加 ",(0,i.jsx)(e.code,{children:":8123"}),"。例如，",(0,i.jsx)(e.code,{children:"http://homeassistant.local:8123"}),"."]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["继续",(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"入门引导"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"刷写-odroid-m1s",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#刷写-odroid-m1s",children:"#"}),"刷写 ODROID-M1S"]}),`
`,(0,i.jsxs)(e.p,{children:[`通过开发板正面的 USB-OTG 接口将设备直接连接到电脑，即可将 Home Assistant 刷写到 ODROID-M1S 上。
与其他 ODROID 开发板不同，M1S 没有用于安装可选 `,(0,i.jsx)(e.abbr,{title:"embedded MultiMediaCard",children:"eMMC"}),` 模块的插槽。它也没有用于存放专用引导加载程序的独立闪存芯片。
相反，M1S 直接在板上焊接了一个内置的 64GB `,(0,i.jsx)(e.abbr,{title:"embedded MultiMediaCard",children:"eMMC"}),"，默认情况下其中存放着引导加载程序。本指南将向您介绍如何将 Home Assistant Operating System 安装到内置的 ",(0,i.jsx)(e.abbr,{title:"embedded MultiMediaCard",children:"eMMC"})," 上。"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.ins,{children:(0,i.jsx)(e.strong,{children:"警告："})}),(0,i.jsxs)(e.strong,{children:[" 安装 Home Assistant OS 会将 ",(0,i.jsx)(e.abbr,{title:"embedded MultiMediaCard",children:"eMMC"})," 上的固件和 ",(0,i.jsx)(e.abbr,{title:"secondary program loader",children:"SPL"})," 替换为 Home Assistant OS 提供的主线版本。因此，将无法再使用带有 EMMC2UMS 镜像的 SD 卡，因为主线 ",(0,i.jsx)(e.abbr,{title:"secondary program loader",children:"SPL"})," 目前（2024 年 2 月）与 EMMC2UMS 镜像中的 U-Boot 不兼容。这对正常使用没有任何影响，只是如果您想恢复到 Hardkernel 提供的操作系统，过程会更加复杂（参见 ",(0,i.jsx)(e.a,{href:"#hk-recovery",children:"HK Recovery"}),"）。"]})]}),`
`,(0,i.jsxs)(e.h3,{id:"您需要准备什么",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#您需要准备什么",children:"#"}),"您需要准备什么"]}),`
`,(0,i.jsxs)(e.p,{children:["要使用 ",(0,i.jsx)(e.abbr,{title:"USB-On-The-Go",children:"USB-OTG"})," 刷写您的 ",(0,i.jsx)(e.abbr,{title:"embedded MultiMediaCard",children:"eMMC"}),"，您需要准备以下物品："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"一张小容量 SD 卡"}),`
`,(0,i.jsx)(e.li,{children:"另一台电脑"}),`
`,(0,i.jsx)(e.li,{children:"USB 2.0 转 micro-USB 数据线"}),`
`,(0,i.jsx)(e.li,{children:"特殊的 Hardkernel eMMC 转 USB 大容量存储镜像"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"启动进入大容量存储模式",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动进入大容量存储模式",children:"#"}),"启动进入大容量存储模式"]}),`
`,(0,i.jsxs)(e.p,{children:["（这些步骤与官方 ",(0,i.jsx)(e.a,{href:"https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide?redirect=1#install_over_usb_from_pc",rel:"noopener noreferrer",target:"_blank",children:"Hardkernel wiki"})," 页面上的步骤完全相同。）"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["下载 ",(0,i.jsx)(e.a,{href:"https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img",rel:"noopener noreferrer",target:"_blank",children:"ODROID-M1S_EMMC2UMS.img"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用 ",(0,i.jsx)(e.a,{href:"https://www.balena.io/etcher/",rel:"noopener noreferrer",target:"_blank",children:"balena Etcher"}),` 或其他工具将 UMS 工具刷写到 SD 卡上。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["使用",(0,i.jsx)(e.strong,{children:"从文件刷写"}),"。",(0,i.jsx)(e.strong,{children:"从 URL 刷写"}),`并非在所有系统上都能使用。
（balena Etcher 会提示刷写过程中出了点问题。您可以忽略此消息）`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"将该 SD 卡插入您的 ODROID-M1S 并启动。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"刷写-home-assistant-m1s",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#刷写-home-assistant-m1s",children:"#"}),"刷写 Home Assistant M1S"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["下载适用于 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant/operating-system/releases/download//haos_odroid-m1s-.img.xz",rel:"noopener noreferrer",target:"_blank",children:"ODROID-M1S"})," 的最新稳定版 Home Assistant OS。"]}),`
`,(0,i.jsxs)(e.li,{children:["除了要刷写的 HAOS 镜像不同（M1S 版本而非 N2+ 版本）之外，您可以按照",(0,i.jsx)(e.a,{href:"/home-assistant/installation/odroid/index.html#flashing-home-assistant",children:"此处"}),"的 N2+ 分步刷写指南进行操作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"hk-recovery",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#hk-recovery",children:"#"}),(0,i.jsx)(e.em,{children:"HK Recovery"})]}),`
`,(0,i.jsx)(e.p,{children:`如果您想将 M1S 恢复到 Hardkernel 的初始状态，就必须恢复 HK 的引导加载程序。
要将 eMMC 重新刷写为您选择的操作系统，一种可靠的方法是使用 Home Assistant OS 刷写 EMMC2UMS 镜像，该镜像会将 ODROID-M1S 变成 USB 大容量存储设备。刷写 EMMC2UMS 镜像后，您就可以再次刷写任何操作系统。您需要一根 micro USB 数据线将 ODROID-M1S 连接到电脑。`}),`
`,(0,i.jsx)(e.p,{children:"注意：这些命令会导致您当前的 Home Assistant OS 安装无法启动！"}),`
`,(0,i.jsxs)(e.p,{children:["使用本地终端（HDMI/键盘）访问系统控制台。在 Home Assistant CLI（命令行）中，输入 ",(0,i.jsx)(e.code,{children:"login"})," 进入 root shell，然后使用 ",(0,i.jsx)(e.code,{children:"curl"})," 下载镜像，并使用 ",(0,i.jsx)(e.code,{children:"dd"})," 将其写入 eMMC 块设备："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"sh",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -L"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -A"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Mozilla/5.0"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://dn.odroid.com/RK3566/ODROID-M1S/Installer/ODROID-M1S_EMMC2UMS.img"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" sudo"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" dd"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" of=/dev/mmcblk0"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" bs=4M"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" status=progress"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" conv=fsync"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["这样，在取出 SD 卡后，设备将在下次启动时进入 UMS 模式。按照",(0,i.jsx)(e.a,{href:"https://wiki.odroid.com/odroid-m1s/getting_started/os_installation_guide#install_over_usb_from_pc",rel:"noopener noreferrer",target:"_blank",children:"从电脑通过 USB 安装"}),"的说明安装其他操作系统。"]}),`
`,(0,i.jsxs)(e.h2,{id:"安装-home-assistant-container",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-container",children:"#"}),"安装 Home Assistant Container"]}),`
`,(0,i.jsxs)(e.p,{children:["以下说明适用于在您自行管理的容器环境中运行 Home Assistant Container 的安装方式。任何兼容 ",(0,i.jsx)(e.a,{href:"https://opencontainers.org/",rel:"noopener noreferrer",target:"_blank",children:"OCI"})," 的运行时都可以使用，但本指南将重点介绍使用 Docker 进行安装。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
此安装类型`,(0,i.jsx)(e.strong,{children:"无法使用应用"}),"。如果您想使用应用，则需要使用其他安装类型。推荐使用 Home Assistant Operating System。请查看",(0,i.jsx)(e.a,{href:"/home-assistant/installation/index.html#about-installation-types",children:"安装类型概览表"}),"以了解各类型之间的差异。"]})}),`
`,(0,i.jsxs)(l.P,{type:"important",title:"Important",children:[(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.b,{children:"前提条件"}),`
本指南假设您已经设置好操作系统并安装了容器运行时（如 Docker）。`]}),(0,i.jsxs)(e.p,{children:["如果您使用 Docker，则需要 Docker Engine 23.0.0 或更高版本。Docker ",(0,i.jsx)(e.em,{children:"Desktop"})," 无法使用；您必须使用 Docker ",(0,i.jsx)(e.em,{children:"Engine"}),"。"]})]}),`
`,(0,i.jsxs)(e.h3,{id:"平台安装",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台安装",children:"#"}),"平台安装"]}),`
`,(0,i.jsx)(e.p,{children:"使用 Docker 安装非常简单。请调整以下命令，使得："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"/PATH_TO_YOUR_CONFIG"})," 指向您希望存储配置并运行它的文件夹。请确保保留 ",(0,i.jsx)(e.code,{children:":/config"})," 部分。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"MY_TIME_ZONE"})," 是一个 ",(0,i.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/List_of_tz_database_time_zones",rel:"noopener noreferrer",target:"_blank",children:"tz 数据库名称"}),"，例如 ",(0,i.jsx)(e.code,{children:"TZ=America/Los_Angeles"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["D-Bus 是可选的，但如果您计划使用",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/bluetooth.html",children:"蓝牙集成"}),"，则是必需的。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    --name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    --privileged"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    --restart=unless-stopped"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    --stop-timeout"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -e"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" TZ=MY_TIME_ZONE"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /PATH_TO_YOUR_CONFIG:/config"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /run/dbus:/run/dbus:ro"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    --network=host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    {{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" site.installation.container"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}:{{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" include.tag"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" default:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'stable'"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}"})]})]})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'    # 如果返回 "Image is up to date"，则可以到此为止'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pull"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" site.installation.container"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}:{{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" include.tag"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" default:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'stable'"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    ```"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"```"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bash"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # 停止正在运行的容器"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" stop"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    ```"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"```"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bash"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # 将其从 Docker 的容器列表中移除"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rm"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    ```"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"```"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"bash"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # 最后，启动一个新容器"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      --name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      --restart=unless-stopped"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      --stop-timeout"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 60"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      --privileged"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      -e"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" TZ=MY_TIME_ZONE"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      -v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /PATH_TO_YOUR_CONFIG:/config"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      -v"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /run/dbus:/run/dbus:ro"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      --network=host"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" site.installation.container"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}:{{"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" include.tag"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" default:"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'stable'"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" }}"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"    ```"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Container"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 运行后，应可通过"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"http://"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<host>:8123"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"` "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"访问"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant（将"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"hos"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 替换为系统的主机名或"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" IP"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 地址）。您可以继续进行初始设置。"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"a href"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"/home-assistant/getting-started/onboarding/" class'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"link-card next-step"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"div"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" class="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"material-card text"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"><iconify-icon "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"inline"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" icon="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'""><'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/iconify-ico"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"n"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">&"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"nbsp"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:";"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"&"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"nbsp"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:";"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Onboarding"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"</p>"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"svg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" viewBox="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"0 0 24 24"><'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"path"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" d="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z" /><'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/sv"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"g"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/div"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:">"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/a"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"### 重启 Home Assistant"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"如果您更改了配置，则必须重启服务器。为此您有"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 种选择。"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"1."}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 前往"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" [![Open "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"**Settings**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" **System**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" in"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" your"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" instance.]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"https://my.home-assistant.io/badges/system_dashboard.svg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:")"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"https://my.home-assistant.io/redirect/system_dashboard/"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:")"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"。在右上角，选择电源"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" [mdi:power] 图标，选择"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"重启 Home Assistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"，然后选择"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"重启"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"2."}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 前往"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" [![Open "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"**Settings**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" **Tools**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" **Actions**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" in"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" your"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" instance.]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"https://my.home-assistant.io/badges/tools_actions.svg"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:")"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"("}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"https://my.home-assistant.io/redirect/tools_actions/"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:")"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"，选择**重启"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant**"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 动作"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"(`"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"homeassistant.restart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`)"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"，然后选择**执行动作**。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"3."}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 从终端重启。"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"有关应用更改的其他方式（例如无需重启的快速重载），请参阅[重载、重启、重新启动和关闭](/home-assistant/common-tasks/general/restarting/#which-option-to-use"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:")。"})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"### 留出时间进行正常关闭"})}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"当容器停止或重启时，Docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 会发送"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" `"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"SIGTERM"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"`"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"，然后在超时后强制停止容器，默认超时为"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 10"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 秒。Home"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" Assistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 可能需要更长时间来关闭其数据库。如果它在完成之前被停止，下次启动时会记录如下警告："})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"```"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"txt"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Ended"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" unfinished"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" session"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"The"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" system"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" could"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" not"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" validate"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" that"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" the"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" sqlite3"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" database"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" at"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" //config/home-assistant_v2.db"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" was"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" shutdown"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" cleanly"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"要给关闭过程更多时间，请增加超时时间："}),`
`,(0,i.jsx)(e.p,{children:"超时是一个上限，而不是延迟：一旦 Home Assistant 退出，Docker 就会继续执行。"}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(e.p,{children:[`
此设置在容器创建时生效，因此重启现有容器会保留其创建时的超时设置。在 `,(0,i.jsx)(e.code,{children:"compose.yaml"})," 中更改该值后，",(0,i.jsx)(e.code,{children:"docker compose up -d"})," 会重新创建容器，因为其配置已发生更改。如果容器未被重新创建，请使用 ",(0,i.jsx)(e.code,{children:"docker compose up -d --force-recreate"}),"。使用 Docker CLI 时，请移除容器并使用新选项重新运行。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"docker-compose",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-compose",children:"#"}),"Docker compose"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
`,(0,i.jsx)(e.code,{children:"docker compose"})," 应该",(0,i.jsx)(e.a,{href:"https://www.docker.com/blog/announcing-compose-v2-general-availability/",rel:"noopener noreferrer",target:"_blank",children:"已经安装"}),"在您的系统上。如果没有，您可以",(0,i.jsx)(e.a,{href:"https://docs.docker.com/compose/install/linux/",rel:"noopener noreferrer",target:"_blank",children:"手动"}),"安装。"]})}),`
`,(0,i.jsxs)(e.p,{children:["随着 Docker 命令变得越来越复杂，切换到 ",(0,i.jsx)(e.code,{children:"docker compose"})," 可能更为合适，并且支持在故障或系统重启时自动重启。创建一个 ",(0,i.jsx)(e.code,{children:"compose.yaml"})," 文件："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  services"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      container_name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      image"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ include.image | default: site.installation.container }}:{{ include.tag | default: 'stable' }}\""})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      volumes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/PATH_TO_YOUR_CONFIG:/config"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/etc/localtime:/etc/localtime:ro"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/run/dbus:/run/dbus:ro"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      restart"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unless-stopped"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      stop_grace_period"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 60s"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      privileged"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      network_mode"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" host"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      environment"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        TZ"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Europe/Amsterdam"})]})]})})}),`
`,(0,i.jsx)(e.p,{children:"通过运行以下命令启动："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" compose"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" up"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"})]})})})}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant Container 运行后，应可通过 ",(0,i.jsx)(e.code,{children:"http://<host>:8123"})," 访问 Home Assistant（将 ",(0,i.jsx)(e.host,{children:" 替换为系统的主机名或 IP 地址）。您可以继续进行初始设置。"})]}),`
`,(0,i.jsx)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,i.jsxs)(e.div,{className:"material-card text",children:[(0,i.jsxs)(e.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(n,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,i.jsx)(e.svg,{viewBox:"0 0 24 24",children:(0,i.jsx)(e.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(e.code,{children:(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"暴露设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#暴露设备",children:"#"}),"暴露设备"]}),`
`,(0,i.jsxs)(e.p,{children:["要使用 Zigbee 或其他需要访问设备的集成，您需要将相应的设备映射到容器中。确保运行容器的用户具有访问 ",(0,i.jsx)(e.code,{children:"/dev/tty*"})," 文件的正确权限，然后将设备映射添加到您的容器指令中："]}),`
`,(0,i.jsxs)(e.h3,{id:"优化",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#优化",children:"#"}),"优化"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant Container 使用替代的内存分配库 ",(0,i.jsx)(e.a,{href:"http://jemalloc.net/",rel:"noopener noreferrer",target:"_blank",children:"jemalloc"}),"，以实现更好的内存管理和 Python 运行时加速。"]}),`
`,(0,i.jsxs)(e.p,{children:["由于所使用的 jemalloc 配置可能会在页大小大于 4K 的某些硬件（如某些特定的基于 ARM64 的 SoC）上引发问题，因此可以通过传入环境变量 ",(0,i.jsx)(e.code,{children:"DISABLE_JEMALLOC"}),"（任意值）来禁用它，例如："]}),`
`,(0,i.jsxs)(e.p,{children:["错误消息 ",(0,i.jsx)(e.code,{children:"<jemalloc>: Unsupported system page size"})," 是一个已知的迹象。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"我们通过本文章中的链接获得的购买会收取佣金。"})})]})]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Fodroid.md"]={toc:[{id:"安装-home-assistant-operating-system",text:"安装 Home Assistant Operating System",depth:2},{id:"刷写-odroid-n2",text:"刷写 ODROID-N2+",depth:2},{id:"所需物品",text:"所需物品",depth:3},{id:"启用-spi-启动模式",text:"启用 SPI 启动模式",depth:3},{id:"启用-u-盘模式",text:"启用 U 盘模式",depth:3},{id:"刷写-home-assistant",text:"刷写 Home Assistant",depth:3},{id:"刷写-odroid-m1s",text:"刷写 ODROID-M1S",depth:2},{id:"您需要准备什么",text:"您需要准备什么",depth:3},{id:"启动进入大容量存储模式",text:"启动进入大容量存储模式",depth:3},{id:"刷写-home-assistant-m1s",text:"刷写 Home Assistant M1S",depth:3},{id:"hk-recovery",text:"*HK Recovery*",depth:4},{id:"安装-home-assistant-container",text:"安装 Home Assistant Container",depth:2},{id:"平台安装",text:"平台安装",depth:3},{id:"docker-compose",text:"Docker compose",depth:3},{id:"暴露设备",text:"暴露设备",depth:3},{id:"优化",text:"优化",depth:3}],title:"ODROID",headingTitle:"ODROID",frontmatter:{title:"ODROID",description:"在 ODROID 上安装 Home Assistant 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_type:"odroid",search:!1},description:"在 ODROID 上安装 Home Assistant 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);