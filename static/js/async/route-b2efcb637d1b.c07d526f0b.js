"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["l7u"],{n34(e,r,s){s.N(r);var n=s.r("X1"),a=s.r("l"),i=s.r("A");function t(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"z-waveme",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#z-waveme",children:"#"}),"Z-Wave.Me"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Z-Wave.Me"})," 集成 允许您通过 ",(0,n.jsx)(r.a,{href:"https://z-wave.me/z-way/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave.Me Z-Way"})," 控制 Z-Wave 网络。它将 Z-Way 内置诊断工具的性能和强大功能与 Home Assistant 的灵活性相结合。该集成（integration）将所有 Z-Way 设备引入 Home Assistant，包括 Z-Wave、Zigbee、EnOcean、基于 HTTP 的设备以及其他设备。"]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Z-Wave.Me hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zwave_me",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=zwave_me",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Z-Wave.Me"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"URL"})}),"：Z-Way 服务器的 IP 地址和端口。您可以在地址前加上 ",(0,n.jsx)(r.code,{children:"wss://"})," 以使用安全的 WebSocket 连接（例如，在使用 ",(0,n.jsx)(r.code,{children:"find.z-wave.me"})," 远程访问服务或带 TLS 的公网 IP 时）。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"API Token"})}),"：Z-Way 服务器的 API 访问令牌。要获取令牌，请进入 Z-Way 智能家居 UI，选择 ",(0,n.jsx)(r.strong,{children:"Menu"})," > ",(0,n.jsx)(r.strong,{children:"Settings"})," > ",(0,n.jsx)(r.strong,{children:"Users"})," > ",(0,n.jsx)(r.strong,{children:"Administrator"})," > ",(0,n.jsx)(r.strong,{children:"API token"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["通过 ",(0,n.jsx)(r.a,{href:"https://find.z-wave.me",rel:"noopener noreferrer",target:"_blank",children:"find.z-wave.me"})," 远程访问服务连接时，您需要使用具有全局作用域的令牌。要创建此类令牌，请在 ",(0,n.jsx)(r.a,{href:"https://find.z-wave.me",rel:"noopener noreferrer",target:"_blank",children:"find.z-wave.me"})," 登录 Z-Way。"]}),`
`,(0,n.jsx)(r.p,{children:"在本地网络中连接到 Z-Way 的示例："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["URL: ",(0,n.jsx)(r.code,{children:"192.168.1.39:8083"})]}),`
`,(0,n.jsxs)(r.li,{children:["API Token: ",(0,n.jsx)(r.code,{children:"/112f7a4a-0051-cc2b-3b61-1898181b9950"})]}),`
`]}),`
`,(0,n.jsxs)(r.p,{children:["通过 ",(0,n.jsx)(r.code,{children:"find.z-wave.me"})," 远程访问服务连接到 Z-Way 的示例："]}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["URL: ",(0,n.jsx)(r.code,{children:"wss://find.z-wave.me"})]}),`
`,(0,n.jsxs)(r.li,{children:["API Token: ",(0,n.jsx)(r.code,{children:"0481effe8a5c6f757b455babb678dc0e764feae279/112f7a4a-0051-cc2b-3b61-1898181b9950"})]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"使用静态公网 IP 地址连接到 Z-Way 的示例："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:["URL: ",(0,n.jsx)(r.code,{children:"wss://87.250.250.242:8083"})]}),`
`,(0,n.jsxs)(r.li,{children:["API Token: ",(0,n.jsx)(r.code,{children:"/112f7a4a-0051-cc2b-3b61-1898181b9950"})]}),`
`]}),`
`,(0,n.jsx)(i.P,{type:"warning",title:"Warning",children:(0,n.jsx)(r.p,{children:`
要仅授予对某些设备的访问权限，请创建一个新用户并从列表中选择所需的设备，然后使用该用户的 API 令牌。不要使用管理员的 API 令牌。`})}),`
`,(0,n.jsx)(i.P,{type:"tip",title:"Tip",children:(0,n.jsx)(r.p,{children:`
您可以将 Z-Wave.Me UI 及其增强的 Z-Wave 网络诊断工具与 Home Assistant UI 一起使用。`})}),`
`,(0,n.jsxs)(r.h2,{id:"硬件要求",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件要求",children:"#"}),"硬件要求"]}),`
`,(0,n.jsx)(r.p,{children:"Z-Wave.Me Z-Way 需要 Z-Wave.Me 硬件："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.a,{href:"https://z-wave.me/products/razberry/",rel:"noopener noreferrer",target:"_blank",children:"RaZberry 7"})," 和 ",(0,n.jsx)(r.a,{href:"https://z-wave.me/products/razberry/",rel:"noopener noreferrer",target:"_blank",children:"RaZberry 7 Pro"})]}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/wirenboard-7/",rel:"noopener noreferrer",target:"_blank",children:"Wiren Board 7"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/z-station/",rel:"noopener noreferrer",target:"_blank",children:"Z-Station"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/mpcie/",rel:"noopener noreferrer",target:"_blank",children:"Z-Wave & Zigbee mPCIe"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/razberry-old/",rel:"noopener noreferrer",target:"_blank",children:"RaZberry (old)"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/uzb/",rel:"noopener noreferrer",target:"_blank",children:"UZB1"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://z-wave.me/products/hub/",rel:"noopener noreferrer",target:"_blank",children:"Hub1"})}),`
`,(0,n.jsx)(r.li,{children:"任何其他基于 Z-Wave.Me 的控制器"}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"安装-z-way",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装-z-way",children:"#"}),"安装 Z-Way"]}),`
`,(0,n.jsxs)(r.p,{children:["Z-Wave.Me Z-Way 可在多种平台上运行，包括 Raspberry Pi OS、Linux 和 Windows。请按照 ",(0,n.jsx)(r.a,{href:"https://z-wave.me/z-way/download-z-way/",rel:"noopener noreferrer",target:"_blank",children:"Z-Way 安装说明"})," 进行设置。"]}),`
`,(0,n.jsxs)(r.h2,{id:"迁移到-z-way",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#迁移到-z-way",children:"#"}),"迁移到 Z-Way"]}),`
`,(0,n.jsx)(r.p,{children:"要从任何其他 Z-Wave 控制器迁移到 Z-Way，请将 Z-Way 作为辅助控制器加入网络（启用安全模式，以便 Z-Way 学习网络密钥）。然后使用 Z-Way 迁移工具使该控制器成为您网络中的主控制器。"})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...a.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fzwave_me.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"硬件要求",text:"硬件要求",depth:2},{id:"安装-z-way",text:"安装 Z-Way",depth:2},{id:"迁移到-z-way",text:"迁移到 Z-Way",depth:2}],title:"Z-Wave.Me",headingTitle:"Z-Wave.Me",frontmatter:{title:"Z-Wave.Me",ha_release:2022.3,ha_domain:"zwave_me",ha_integration_type:"hub",ha_category:["Smart home hubs"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@lawfulchaos","@Z-Wave-Me","@PoltoS"],ha_platforms:["binary_sensor","button","climate","cover","fan","light","lock","number","sensor","siren","switch"],description:"通过 Z-Wave.Me Z-Way 将 Z-Wave 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过 Z-Wave.Me Z-Way 将 Z-Wave 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);