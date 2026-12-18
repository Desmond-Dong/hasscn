"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c3"],{yAz(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function t(e){let s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3",i:"i","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...n.R(),...e.components},r=s["iconify-icon"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"raspberry-pi",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi",children:"#"}),"Raspberry Pi"]}),`
`,(0,i.jsxs)(s.h2,{id:"建议的硬件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#建议的硬件",children:"#"}),"建议的硬件"]}),`
`,(0,i.jsx)(s.p,{children:"我们需要准备一些东西来开始安装 Home Assistant。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B0CRSPKPNG",rel:"noopener noreferrer",target:"_blank",children:"Raspberry Pi 5"})," 或 ",(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B07TC2BK1X",rel:"noopener noreferrer",target:"_blank",children:"Raspberry Pi 4"}),"，以及",(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B07TYQRXTK",rel:"noopener noreferrer",target:"_blank",children:"电源适配器"}),"（请确保选择至少有 2 GB 内存的型号）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B07G3GMRYF",rel:"noopener noreferrer",target:"_blank",children:"Micro SD 卡"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["理想情况下，请选择 ",(0,i.jsx)(s.a,{href:"https://www.sdcard.org/developers/overview/application/index.html",rel:"noopener noreferrer",target:"_blank",children:"Application Class 2"})," 的卡。查看卡上的 ",(0,i.jsx)(s.strong,{children:"A2"})," 标签。Application Class 2 的卡在小读写操作方面表现更好，更适合承载应用程序。"]}),`
`,(0,i.jsx)(s.li,{children:"请确保使用至少 32 GB 的卡。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["SD 卡读卡器。大多数笔记本电脑已内置，但如果没有，可以购买一个",(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B0B9QZ4W4Y",rel:"noopener noreferrer",target:"_blank",children:"独立的 USB 适配器"}),"。品牌无所谓，选最便宜的即可。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.amazon.com/dp/B00N2VISLW",rel:"noopener noreferrer",target:"_blank",children:"以太网线"}),"。安装时必需。安装完成后，Home Assistant 可以通过 Wi-Fi 工作，但以太网连接更可靠，强烈推荐使用。"]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
请记住确保为您的 Raspberry Pi 使用`,(0,i.jsx)(s.a,{href:"https://www.raspberrypi.com/documentation/computers/raspberry-pi.html#power-supply",rel:"noopener noreferrer",target:"_blank",children:"合适的电源适配器"}),"。手机充电器可能不适用，因为有些充电器只设计为对该厂商的手机提供满功率。电脑上的 USB 端口也无法提供足够的电力，切勿使用。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"安装-home-assistant-operating-system",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-operating-system",children:"#"}),"安装 Home Assistant Operating System"]}),`
`,(0,i.jsx)(s.p,{children:"本指南介绍如何使用 Raspberry Pi Imager 将 Home Assistant Operating System 安装到您的 Raspberry Pi 上。"}),`
`,(0,i.jsxs)(s.h3,{id:"将镜像写入-sd-卡",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将镜像写入-sd-卡",children:"#"}),"将镜像写入 SD 卡"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["按照 ",(0,i.jsx)(s.a,{href:"https://www.raspberrypi.com/software/",rel:"noopener noreferrer",target:"_blank",children:"https://www.raspberrypi.com/software/"}),` 上的说明，在您的电脑上下载并安装 Raspberry Pi Imager。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["故障排除：如果您的平台不支持 Raspberry Pi Imager，您可以",(0,i.jsx)(s.a,{href:"#downloading-the-home-assistant-image",children:"下载 Home Assistant 镜像"}),"，并使用其他镜像烧录工具，例如 Balena Etcher。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["打开 Raspberry Pi Imager 并选择 ",(0,i.jsx)(s.strong,{children:"OS"}),`。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/installation/rpi_imager_start.png",alt:"Open Raspberry Pi Imager"})]}),`
`,(0,i.jsxs)(s.li,{children:[`选择操作系统类型：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["依次选择 ",(0,i.jsx)(s.strong,{children:"Other specific-purpose OS"})," > ",(0,i.jsx)(s.strong,{children:"Home automation"})," > ",(0,i.jsx)(s.strong,{children:"Home Assistant"}),`。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/installation/rpi-ha-1.webp",alt:"Choose the operating system type: Other specific-purpose OS"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`选择与您的硬件匹配的 Home Assistant OS（RPi\xa04 或 RPi\xa05）。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/installation/rpi-ha-2.webp",alt:"Choose the Home Assistant OS"})]}),`
`,(0,i.jsxs)(s.li,{children:[`选择存储设备：
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"将 SD 卡插入电脑。注意：卡上的内容将被覆盖。"}),`
`,(0,i.jsxs)(s.li,{children:[`选择您的 SD 卡。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/installation/rpi-select-sd-card.png",alt:"Select the storage"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`将安装程序写入 SD 卡：
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["要开始该过程，请选择 ",(0,i.jsx)(s.strong,{children:"Next"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"Write"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`等待 Home Assistant OS 写入 SD 卡。
`,(0,i.jsx)(s.img,{src:"/home-assistant/images/installation/rpi_choose_write.png",alt:"Select write"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"Finish"})," 并弹出 SD 卡。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"启动您的-raspberry-pi",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动您的-raspberry-pi",children:"#"}),"启动您的 Raspberry Pi"]}),`
`,(0,i.jsx)(s.p,{children:"您无需先在 Raspberry Pi 上安装或配置其他操作系统。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"将 SD 卡插入您的 Raspberry Pi。"}),`
`,(0,i.jsx)(s.li,{children:"将以太网线的一端连接到 Raspberry Pi，另一端连接到路由器或网络交换机。使用与您的电脑相同的网络，并确保该网络可以访问互联网。"}),`
`,(0,i.jsx)(s.li,{children:"连接电源以启动设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"访问-home-assistant",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#访问-home-assistant",children:"#"}),"访问 Home Assistant"]}),`
`,(0,i.jsx)(s.p,{children:"在连接 Raspberry Pi 后的几分钟内，您就可以访问您的新 Home Assistant。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在桌面系统的浏览器中，输入 ",(0,i.jsx)(s.a,{href:"http://homeassistant.local",target:"_blank",rel:"noopener noreferrer",children:"homeassistant.local"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(a.P,{type:"note",title:"Note",children:[(0,i.jsxs)(s.p,{children:[`
如果您运行的是较旧版本的 Windows，或者网络配置较为严格，您可能需要通过 `,(0,i.jsx)(s.a,{href:"http://homeassistant",target:"_blank",rel:"noopener noreferrer",children:"homeassistant"})," 或 ",(0,i.jsx)(s.code,{children:"http://X.X.X.X"}),"（将 X.X.X.X 替换为您的 Raspberry Pi 的 IP 地址）来访问 Home Assistant。"]}),(0,i.jsxs)(s.p,{children:["如果 Home Assistant 在不带端口号的情况下无法打开，请尝试 ",(0,i.jsx)(s.a,{href:"http://homeassistant.local:8123",target:"_blank",rel:"noopener noreferrer",children:"homeassistant.local:8123"}),"、",(0,i.jsx)(s.a,{href:"http://homeassistant:8123",target:"_blank",rel:"noopener noreferrer",children:"homeassistant:8123"})," 或 ",(0,i.jsx)(s.code,{children:"http://X.X.X.X:8123"}),`。
如果端口 `,(0,i.jsx)(s.code,{children:"80"})," 已被占用（例如您使用了反向代理），Home Assistant 会使用端口 ",(0,i.jsx)(s.code,{children:"8123"}),"。"]})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`此页面变为可用所需的时间取决于您的硬件。在 Raspberry Pi 4 或 5 上，此页面应在一分钟内可用。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`如果在 Pi 4 或 5 上 5 分钟后仍未显示，可能是镜像未正确写入。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"请尝试重新烧录 SD 卡，甚至可以尝试更换一张 SD 卡。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`如果仍然无效，请查看 Raspberry Pi 上的控制台输出。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"为此，请通过 HDMI 连接一台显示器。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"恭喜！您已完成 Raspberry Pi 的设置！"}),`
`,(0,i.jsxs)(s.h3,{id:"下载-home-assistant-镜像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载-home-assistant-镜像",children:"#"}),"下载 Home Assistant 镜像"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的平台不支持 Raspberry Pi Imager，您可以下载 Home Assistant 镜像并使用其他镜像烧录工具，例如 Balena Etcher。"}),`
`,(0,i.jsx)(s.p,{children:"要将镜像下载到您的电脑，请复制适用于 Raspberry Pi 4 或 5 的正确 URL（注意：下面有两个不同的链接！）："}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant Operating System 安装完成并可访问后，您现在可以继续进行入门引导（onboarding）。"}),`
`,(0,i.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:`
    `}),(0,i.jsxs)(s.div,{className:"material-card text",children:[(0,i.jsxs)(s.a,{href:"/home-assistant/getting-started/onboarding/",className:"link-card next-step",children:[`
        `,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(r,{inline:"",icon:""}),"  Onboarding"]}),`
        `,(0,i.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,i.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsx)(s.code,{children:(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{children:"</div>"})})})})}),`
`]}),`
`,(0,i.jsxs)(s.div,{style:{marginTop:"50px"},children:[`
`,(0,i.jsxs)(s.p,{children:[`
    `,(0,i.jsx)(s.i,{children:"我们可能会从本文中链接的购买中获得佣金。"})]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"安装-home-assistant-container",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-home-assistant-container",children:"#"}),"安装 Home Assistant Container"]}),`
`,(0,i.jsxs)(s.p,{children:["虽然我们推荐使用 Home Assistant Operating System，但您也可以使用 Home Assistant Container 方法来安装 Home Assistant。要了解其限制和安装说明，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/installation/raspberrypi-other/index.html",children:"Home Assistant Container on Raspberry Pi"}),"。"]})]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Finstallation%2Fraspberrypi.md"]={toc:[{id:"建议的硬件",text:"建议的硬件",depth:2},{id:"安装-home-assistant-operating-system",text:"安装 Home Assistant Operating System",depth:2},{id:"将镜像写入-sd-卡",text:"将镜像写入 SD 卡",depth:3},{id:"启动您的-raspberry-pi",text:"启动您的 Raspberry Pi",depth:3},{id:"访问-home-assistant",text:"访问 Home Assistant",depth:3},{id:"下载-home-assistant-镜像",text:"下载 Home Assistant 镜像",depth:3},{id:"安装-home-assistant-container",text:"安装 Home Assistant Container",depth:2}],title:"Raspberry Pi",headingTitle:"Raspberry Pi",frontmatter:{title:"Raspberry Pi",description:"在 Raspberry Pi 上安装 Home Assistant 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",installation_type:"raspberrypi",search:!1},description:"在 Raspberry Pi 上安装 Home Assistant 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);