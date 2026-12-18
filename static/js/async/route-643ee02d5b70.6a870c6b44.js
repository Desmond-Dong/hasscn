"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0lb"],{CY(e,s,r){r.N(s);var a=r.r("X1"),i=r.r("l"),t=r.r("A");function n(e){let s={a:"a",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"raspberry-pi",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi",children:"#"}),"Raspberry Pi"]}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.strong,{children:"Raspberry Pi"})," 集成 会显示 Home Assistant 正在哪个 Raspberry Pi 板子上运行。在 Raspberry Pi 4 或 5 上，它还允许您从 Home Assistant 更新板子的固件。"]}),`
`,(0,a.jsx)(s.p,{children:"您无需进行任何设置。当您在 Raspberry Pi 上运行 Home Assistant Operating System 时，Home Assistant 会自动检测板子并自行添加此集成（integration）。"}),`
`,(0,a.jsxs)(s.p,{children:["如果您想在 Raspberry Pi 上安装 Home Assistant，请参阅 ",(0,a.jsx)(s.a,{href:"/home-assistant/installation/raspberrypi/index.html",children:"Raspberry Pi 安装指南"}),"。"]}),`
`,(0,a.jsxs)(s.h2,{id:"支持的设备",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,a.jsx)(s.p,{children:"当这些板子运行 Home Assistant Operating System 时，集成会识别它们："}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsx)(s.li,{children:"Raspberry Pi 5"}),`
`,(0,a.jsx)(s.li,{children:"Raspberry Pi 4"}),`
`,(0,a.jsx)(s.li,{children:"Raspberry Pi 3"}),`
`,(0,a.jsx)(s.li,{children:"Raspberry Pi 2"}),`
`]}),`
`,(0,a.jsxs)(s.p,{children:[(0,a.jsx)(s.a,{href:"/home-assistant/installation/raspberrypi/index.html",children:"安装指南"})," 列出了 Home Assistant Operating System 当前支持的板子。较旧的板子可能仍会被识别，即使它们已不再受支持。"]}),`
`,(0,a.jsxs)(s.h2,{id:"配置",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,a.jsx)(s.p,{children:"此集成会自动设置，无需进行任何配置。"}),`
`,(0,a.jsxs)(s.h2,{id:"支持的功能",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,a.jsxs)(s.h3,{id:"硬件信息",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件信息",children:"#"}),"硬件信息"]}),`
`,(0,a.jsxs)(s.p,{children:["前往 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/hardware/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/hardware.svg",alt:"Open Settings > System > Hardware in your Home Assistant instance."})})," 查看您正在运行的 Raspberry Pi 板子。"]}),`
`,(0,a.jsxs)(s.h3,{id:"固件更新",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#固件更新",children:"#"}),"固件更新"]}),`
`,(0,a.jsxs)(s.p,{children:["在 Raspberry Pi 5 或从 SD 卡启动的 Raspberry Pi 4 上，集成会为板子的引导加载程序（bootloader）固件添加一个 ",(0,a.jsx)(s.strong,{children:"Firmware"})," 更新实体（entity）。这需要 Home Assistant Operating System 18 或更新版本。当有新版本可用时，它会像其他更新一样显示在 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/updates/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/updates.svg",alt:"Open Settings > System > Updates in your Home Assistant instance."})})," 下。"]}),`
`,(0,a.jsx)(s.p,{children:"要安装固件更新："}),`
`,(0,a.jsxs)(s.ol,{children:[`
`,(0,a.jsxs)(s.li,{children:["前往 ",(0,a.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/updates/",rel:"noopener noreferrer",target:"_blank",children:(0,a.jsx)(s.img,{src:"https://my.home-assistant.io/badges/updates.svg",alt:"Open Settings > System > Updates in your Home Assistant instance."})})," 并选择 Raspberry Pi 固件更新。"]}),`
`,(0,a.jsxs)(s.li,{children:["阅读发行说明，然后选择 ",(0,a.jsx)(s.strong,{children:"Update"}),"。"]}),`
`,(0,a.jsx)(s.li,{children:"更新安装完成后，请重启系统以使新固件生效。"}),`
`]}),`
`,(0,a.jsx)(t.P,{type:"caution",title:"Caution",children:(0,a.jsx)(s.p,{children:`
在固件安装过程中，请勿拔掉或关闭 Raspberry Pi 的电源。固件更新期间断电可能导致板子无法启动。`})}),`
`,(0,a.jsxs)(s.h2,{id:"移除集成",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,a.jsx)(s.p,{children:"您无需移除此集成。如果您移除了它，Home Assistant 下次在 Raspberry Pi 上启动时会再次添加它。"})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fraspberry_pi.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"硬件信息",text:"硬件信息",depth:3},{id:"固件更新",text:"固件更新",depth:3},{id:"移除集成",text:"移除集成",depth:2}],title:"Raspberry Pi",headingTitle:"Raspberry Pi",frontmatter:{title:"Raspberry Pi",ha_release:2022.6,ha_domain:"raspberry_pi",ha_integration_type:"hardware",ha_category:["Boards & hardware interfaces"],ha_quality_scale:"legacy",ha_codeowners:["@home-assistant/core"],ha_platforms:["update"],description:"在 Home Assistant 中显示您的 Raspberry Pi 的信息，并保持其固件为最新。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中显示您的 Raspberry Pi 的信息，并保持其固件为最新。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);