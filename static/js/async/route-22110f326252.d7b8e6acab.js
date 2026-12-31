"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2y"],{T0(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",h1:"h1",h2:"h2",h3:"h3",h4:"h4",li:"li",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-wave-适配器",children:"#"}),"Z-Wave 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"要在 Home Assistant 中使用 Z-Wave，你需要一个兼容的 Z-Wave 适配器。"}),`
`,(0,i.jsxs)(s.h2,{id:"推荐的-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#推荐的-z-wave-适配器",children:"#"}),"推荐的 Z-Wave 适配器"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zwa-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZWA-2"})," 是一款专为 Home Assistant 开发的 800 系列 Z-Wave 适配器。"]}),`
`,(0,i.jsxs)(s.h2,{id:"其他受支持的-z-wave-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他受支持的-z-wave-适配器",children:"#"}),"其他受支持的 Z-Wave 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"本节列出了已确认可与 Z-Wave JS 配合使用的设备。"}),`
`,(0,i.jsx)(s.p,{children:"如果你是 Z-Wave 新手，以下几点建议供参考："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["使用 ",(0,i.jsx)(s.a,{href:"#800-series-usb-adapters",children:"800 系列适配器"}),`（固件已更新至 ≥ 7.23.2）。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"800 系列适配器最具前瞻性，并提供最佳的射频（RF）性能。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`选择 USB 连接方式，而不是模块。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"在 Docker 中直通模块比直通 USB 连接器更复杂。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"800-系列-usb-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#800-系列-usb-适配器",children:"#"}),"800 系列 USB 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"在将 Z-Wave 800 系列适配器连接到 Home Assistant 之前，请确保适配器使用兼容的固件和 SDK 版本。某些 800 系列 Z-Wave 适配器存在影响网络（mesh）稳定性并可能导致适配器无响应的错误。"}),`
`,(0,i.jsx)(s.p,{children:"请将 800 系列适配器的固件升级到推荐版本。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"由于目前没有已知完全修复所有问题的固件版本，建议根据以下标准选择固件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"优先选择 SDK 7.23.x 及更新版本"}),`
`,(0,i.jsx)(s.li,{children:"SDK 7.22.x 版本可以接受"}),`
`,(0,i.jsx)(s.li,{children:"SDK 7.17.2 至 7.19.x 版本可以接受"}),`
`,(0,i.jsx)(s.li,{children:"避免 7.17.2 之前的 SDK 版本"}),`
`,(0,i.jsx)(s.li,{children:"避免 SDK 7.20 至 7.21.3 版本"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"注意"}),"：SDK 版本不必与固件版本一致。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果你不确定某个固件基于哪个 SDK 版本，请联系设备制造商。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"受支持的-800-系列适配器列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受支持的-800-系列适配器列表",children:"#"}),"受支持的 800 系列适配器列表"]}),`
`,(0,i.jsx)(s.p,{children:"以下 800 系列 USB 适配器在使用上述 SDK 和固件版本时，已被报告可与 Home Assistant 配合使用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zwa-2/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZWA-2"}),"（官方推荐适配器）"]}),`
`,(0,i.jsx)(s.li,{children:"HomeSeer SmartStick G8"}),`
`,(0,i.jsx)(s.li,{children:"Zooz 800 Series Z-Wave Long Range S2 Stick (ZST39 LR)"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"700-系列-usb-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#700-系列-usb-适配器",children:"#"}),"700 系列 USB 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"一般来说，不建议使用 700 系列 USB 适配器。"}),`
`,(0,i.jsx)(s.p,{children:"在将 Z-Wave 700 系列适配器连接到 Home Assistant 之前，请确保适配器使用兼容的固件和 SDK 版本。某些 700 系列 Z-Wave 适配器存在影响网络（mesh）稳定性并可能导致适配器无响应的错误。"}),`
`,(0,i.jsx)(s.p,{children:"请将 700 系列适配器的固件升级到推荐版本："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`由于目前没有已知完全修复所有问题的固件版本，建议根据以下标准选择固件：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"优先选择 SDK 7.17.2 至 7.18.x 或 7.21.6 及更新版本"}),`
`,(0,i.jsx)(s.li,{children:"SDK 7.19.x 版本可以接受"}),`
`,(0,i.jsx)(s.li,{children:"避免 7.17.2 之前的 SDK 版本"}),`
`,(0,i.jsx)(s.li,{children:"避免 SDK 7.20 至 7.21.5 版本"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"注意"}),`：SDK 版本不必与固件版本一致。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果你不确定某个固件基于哪个 SDK 版本，请联系设备制造商。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`要升级固件，请搜索与你的系统相匹配的说明。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["对于 Linux，",(0,i.jsx)(s.a,{href:"https://github.com/kpine/zwave-js-server-docker/wiki/700-series-Controller-Firmware-Updates-(Linux)",rel:"noopener noreferrer",target:"_blank",children:"kpine 的升级说明"}),"可能会有帮助。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"受支持的-700-系列-usb-适配器列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受支持的-700-系列-usb-适配器列表",children:"#"}),"受支持的 700 系列 USB 适配器列表"]}),`
`,(0,i.jsx)(s.p,{children:"以下 700 系列 USB 适配器在使用上述 SDK 和固件版本时，已被报告可与 Home Assistant 配合使用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Aeotec Z-Stick 7 USB 适配器（ZWA010）（由于射频性能问题，不建议使用欧盟版本）"}),`
`,(0,i.jsx)(s.li,{children:"HomeSeer SmartStick+ G3"}),`
`,(0,i.jsx)(s.li,{children:"HomeSeer Z-NET G3"}),`
`,(0,i.jsx)(s.li,{children:"Silicon Labs UZB-7 USB 适配器（Silabs SLUSB7000A / SLUSB001A）"}),`
`,(0,i.jsx)(s.li,{children:"Zooz S2 Stick 700 (ZST10 700)"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave.Me Z-Station"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"500-系列-usb-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#500-系列-usb-适配器",children:"#"}),"500 系列 USB 适配器"]}),`
`,(0,i.jsx)(s.p,{children:"以下 500 系列 USB 适配器已被报告可与 Home Assistant 配合使用："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Everspring USB 适配器 - Gen 5"}),`
`,(0,i.jsx)(s.li,{children:"GoControl HUSBZB-1 适配器"}),`
`,(0,i.jsx)(s.li,{children:"Sigma Designs UZB 适配器"}),`
`,(0,i.jsx)(s.li,{children:"Vision USB 适配器 - Gen5"}),`
`,(0,i.jsx)(s.li,{children:"HomeSeer SmartStick+ G2"}),`
`,(0,i.jsx)(s.li,{children:"HomeSeer Z-NET G2"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"raspberry-pi-hat-适配器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#raspberry-pi-hat-适配器",children:"#"}),"Raspberry Pi HAT 适配器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Aeotec Z-Pi 7 Raspberry Pi HAT/扩展板（ZWA025，700 系列）"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave.Me RaZberry 7（ZME_RAZBERRY7，700 系列）"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave.Me RaZberry 7 Pro（ZMEERAZBERRY7_PRO 或 ZMEURAZBERRY7_PRO，700 系列）"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave.Me Razberry 2（500 系列）"}),`
`,(0,i.jsx)(s.li,{children:"Z-Wave.Me Razberry 1（300 系列）"}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fz-wave%2Fcontrollers.md"]={toc:[{id:"推荐的-z-wave-适配器",text:"推荐的 Z-Wave 适配器",depth:2},{id:"其他受支持的-z-wave-适配器",text:"其他受支持的 Z-Wave 适配器",depth:2},{id:"800-系列-usb-适配器",text:"800 系列 USB 适配器",depth:3},{id:"受支持的-800-系列适配器列表",text:"受支持的 800 系列适配器列表",depth:4},{id:"700-系列-usb-适配器",text:"700 系列 USB 适配器",depth:3},{id:"受支持的-700-系列-usb-适配器列表",text:"受支持的 700 系列 USB 适配器列表",depth:4},{id:"500-系列-usb-适配器",text:"500 系列 USB 适配器",depth:3},{id:"raspberry-pi-hat-适配器",text:"Raspberry Pi HAT 适配器",depth:3}],title:"Z-Wave 适配器",headingTitle:"Z-Wave 适配器",frontmatter:{title:"Z-Wave 适配器",description:"设置 Z-Wave 的详细说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/zwave_js/"},{title:"Z-Wave 集成"},{docs:"/connect/zwa-2/"},{title:"Home Assistant Connect ZWA-2"}],search:!1},description:"设置 Z-Wave 的详细说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);