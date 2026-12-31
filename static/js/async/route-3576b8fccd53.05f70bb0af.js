"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4gz"],{ZUk(s,e,t){t.N(e);var n=t.r("X1"),r=t.r("l"),i=t.r("A");function a(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"mutesync",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mutesync",children:"#"}),"mutesync"]}),`
`,(0,n.jsxs)(i.P,{type:"important",title:"Important",children:[(0,n.jsxs)(e.p,{children:[`
此集成所依赖的 `,(0,n.jsx)(e.strong,{children:"mutesync"})," 桌面应用已于 ",(0,n.jsx)(e.a,{href:"https://mutesync.com/download",rel:"noopener noreferrer",target:"_blank",children:"2024 年 11 月 16 日停止服务"}),"。mütesync 此后被 MuteMe 收购，MuteSync 设备现在通过 MuteMe 软件获得支持，但该软件不再提供兼容的 API。"]}),(0,n.jsx)(e.p,{children:"因此，已无法再新建此集成的配置。依赖 mütesync 桌面应用的现有安装可能仍能继续工作一段时间，但一旦您迁移到 MuteMe 软件，它们将停止工作。"})]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 的 ",(0,n.jsx)(e.strong,{children:"mutesync"})," 集成连接到 ",(0,n.jsx)(e.a,{href:"https://mutesync.com/",rel:"noopener noreferrer",target:"_blank",children:"mütesync 虚拟按钮"}),"。mütesync 托盘应用可与 Zoom、Google Meet、Discord 和 Teams 等流行的视频会议工具配对。"]}),`
`,(0,n.jsx)(e.p,{children:"通过此集成，Home Assistant 可以跟踪您是否正在开会以及麦克风是否静音。"}),`
`,(0,n.jsx)(e.p,{children:"目前 Home Assistant 支持以下平台："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"二进制传感器（binary sensor）：麦克风静音/取消静音，以及会议进行中/未进行"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 mutesync service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mutesync",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mutesync",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"mutesync"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["在设置集成时，界面会要求输入 ",(0,n.jsx)(e.strong,{children:"Host"}),"（主机）。这是运行 mütesync 的机器的主机名或 IP 地址，很可能是您的台式电脑。"]})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmutesync.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"mutesync",headingTitle:"mutesync",frontmatter:{title:"mutesync",ha_release:2021.5,ha_domain:"mutesync",ha_integration_type:"service",ha_category:["Computers & network"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@currentoor"],ha_platforms:["binary_sensor"],description:"将 mütesync 按钮与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 mütesync 按钮与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:o})}}]);