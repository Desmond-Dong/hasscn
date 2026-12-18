"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kaf"],{gt(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"linkplay",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#linkplay",children:"#"}),"LinkPlay"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 的 ",(0,n.jsx)(s.strong,{children:"LinkPlay"})," 集成 允许您控制各种基于 LinkPlay 协议的媒体播放器。该集成支持通过 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zeroconf.html",children:"Zeroconf"})," 在本地网络上自动发现设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 LinkPlay hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=linkplay",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=linkplay",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"LinkPlay"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"媒体播放器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,n.jsx)(s.p,{children:"媒体播放器实体（entity）提供来自媒体播放器集成的强大控制和播放功能，并额外提供："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"预设播放"}),"：使用动作 ",(0,n.jsx)(s.code,{children:"linkplay.play_preset"})," 播放设备上配置的 LinkPlay 预设。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"多房间（Multiroom）"}),"：将多个 LinkPlay 设备组合成多房间。使用动作 ",(0,n.jsx)(s.code,{children:"media_player.join"})," 和 ",(0,n.jsx)(s.code,{children:"media_player.unjoin"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(s.p,{children:"按钮实体提供设备上可用的一些额外 LinkPlay 功能："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"时间同步"}),"：将设备的内部时钟与 Home Assistant 中的当前时间同步。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"重启设备"}),"：重启设备，便于故障排除和维护。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flinkplay.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"功能",text:"功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"动作列表",text:"动作列表",depth:2}],title:"LinkPlay",headingTitle:"LinkPlay",frontmatter:{title:"LinkPlay",ha_domain:"linkplay",ha_release:2024.8,ha_integration_type:"hub",ha_category:["Speakers & audio"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@Velleman"],ha_platforms:["button","diagnostics","media_player","select"],description:"使用 LinkPlay 集成连接并控制您的 LinkPlay 媒体播放器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用 LinkPlay 集成连接并控制您的 LinkPlay 媒体播放器 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:t})}}]);