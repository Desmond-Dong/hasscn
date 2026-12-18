"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["7q"],{Pxt(e,s,t){t.N(s);var n=t.r("X1"),r=t.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"vlc-media-player-via-telnet",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#vlc-media-player-via-telnet",children:"#"}),"VLC media player via Telnet"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"通过 Telnet 的 VLC 媒体播放器"}),"集成集成允许您使用内置的 telnet 接口控制 ",(0,n.jsx)(s.a,{href:"https://www.videolan.org/vlc/index.html",rel:"noopener noreferrer",target:"_blank",children:"VLC 媒体播放器"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:[`此操作将控制网络上任何启用了 telnet 接口的 VLC 播放器实例。
要在您的 VLC 播放器上启用 telnet 接口，请阅读 `,(0,n.jsx)(s.a,{href:"https://wiki.videolan.org/Documentation:Modules/telnet/",rel:"noopener noreferrer",target:"_blank",children:"VLC 官方文档"}),"。同时请记得添加防火墙规则，允许入站连接到运行 VLC 的设备上所使用的端口。"]}),`
`,(0,n.jsxs)(s.p,{children:[`如果 VLC 运行在非英语区域设置的主机上，您在调整音量时可能会遇到一些错误。
这是由于其他国家/地区对小数点分隔符的使用不同所致。
请考虑在启动 VLC 之前将区域设置设为 `,(0,n.jsx)(s.code,{children:"en_US"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 VLC media player via Telnet service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vlc_telnet",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=vlc_telnet",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"VLC media player via Telnet"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作时，目前仅支持“music”媒体类型。"]}),`
`,(0,n.jsxs)(s.h2,{id:"适用于-home-assistant-的-vlc-应用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#适用于-home-assistant-的-vlc-应用",children:"#"}),"适用于 Home Assistant 的 VLC 应用"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用官方的 ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant/addons/blob/master/vlc/DOCS.md",rel:"noopener noreferrer",target:"_blank",children:"VLC 应用"}),`在您的 Home Assistant 安装上运行 VLC 媒体播放器。
使用它，您可以播放本地网络、互联网上的文件，或本地保存在 Home Assistant 安装的 `,(0,n.jsx)(s.code,{children:"/share"})," 和 ",(0,n.jsx)(s.code,{children:"/media"})," 文件夹中的文件和播放列表。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvlc_telnet.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作",text:"动作",depth:2},{id:"适用于-home-assistant-的-vlc-应用",text:"适用于 Home Assistant 的 VLC 应用",depth:2}],title:"VLC media player via Telnet",headingTitle:"VLC media player via Telnet",frontmatter:{title:"VLC media player via Telnet",ha_release:.95,ha_domain:"vlc_telnet",ha_integration_type:"service",ha_category:["Media & entertainment"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@rodripf","@MartinHjelmare"],ha_platforms:["media_player"],description:"关于如何使用 telnet 接口将 VLC 媒体播放器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何使用 telnet 接口将 VLC 媒体播放器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:a})}}]);