"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["x9hf"],{kO6(e,s,r){r.N(s);var t=r.r("X1"),i=r.r("l"),n=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(s.h1,{id:"slimproto-squeezebox-players",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#slimproto-squeezebox-players",children:"#"}),"SlimProto (Squeezebox players)"]}),`
`,(0,t.jsxs)(s.p,{children:[(0,t.jsx)(s.strong,{children:"SlimProto"})," 集成 集成允许您直接从 Home Assistant 控制 ",(0,t.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Squeezebox_%28network_music_player%29",rel:"noopener noreferrer",target:"_blank",children:"Squeezebox"})," 音乐播放器，而无需诸如 Logitech Media Server 之类的外部媒体服务器。这使您可以控制 Classic、Transporter、Duet、Boom、Radio 和 Touch 等 Squeezebox 硬件，以及 ",(0,t.jsx)(s.a,{href:"https://github.com/ralph-irving/squeezelite",rel:"noopener noreferrer",target:"_blank",children:"Squeezelite"}),"、",(0,t.jsx)(s.a,{href:"https://www.picoreplayer.org/",rel:"noopener noreferrer",target:"_blank",children:"PiCorePlayer"})," 或 ",(0,t.jsx)(s.a,{href:"https://www.max2play.com/en/",rel:"noopener noreferrer",target:"_blank",children:"Max2Play"})," 等软件播放器。对于真正的 DIY 爱好者，",(0,t.jsx)(s.a,{href:"https://github.com/sle118/squeezelite-esp32",rel:"noopener noreferrer",target:"_blank",children:"甚至还有适用于 ESP32 的播放器"}),"。"]}),`
`,(0,t.jsxs)(s.h2,{id:"配置",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(s.p,{children:"要将 SlimProto (Squeezebox players) device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(s.p,{children:(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=slimproto",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(s.details,{children:[`
`,(0,t.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["转到 ",(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:[`在右下角，选择
`,(0,t.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=slimproto",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsxs)(s.p,{children:["搜索 ",(0,t.jsx)(s.strong,{children:"SlimProto (Squeezebox players)"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(s.li,{children:[`
`,(0,t.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsx)(n.P,{type:"note",title:"Note",children:(0,t.jsxs)(s.p,{children:[`
此集成直接与运行 "SLIM" 协议的播放器通信，实际上是将 Home Assistant 变成媒体服务器，因此您不需要像 Logitech Media Server 或 Roon 这样的外部媒体服务器。这意味着您想播放的媒体可以在 Home Assistant 本身中获取，例如通过 `,(0,t.jsx)(s.a,{href:"/home-assistant/integrations/radio_browser.html",children:"Radio Browser"})," 集成或自定义的 ",(0,t.jsx)(s.a,{href:"https://github.com/music-assistant/hass-music-assistant",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant"})," 集成。"]})}),`
`,(0,t.jsxs)(s.h2,{id:"仅支持基本功能",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仅支持基本功能",children:"#"}),"仅支持基本功能"]}),`
`,(0,t.jsx)(s.p,{children:"此集成旨在尽可能简单，允许从 Home Assistant 对播放器进行基本控制，并可以向播放器发送要流式播放的 URL。"}),`
`,(0,t.jsx)(s.p,{children:"在撰写本文时，以下功能尚不支持："}),`
`,(0,t.jsxs)(s.ul,{children:[`
`,(0,t.jsx)(s.li,{children:"播放器分组（同步的多房间音频）- 将在后续版本中添加。"}),`
`,(0,t.jsx)(s.li,{children:"显示屏支持（针对官方 Squeezebox 硬件）- 如果有足够的兴趣，可能会在后续版本中添加。"}),`
`]}),`
`,(0,t.jsxs)(s.h2,{id:"高级播放器事件",children:[(0,t.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#高级播放器事件",children:"#"}),"高级：播放器事件"]}),`
`,(0,t.jsx)(s.p,{children:"集成本身未处理的播放器发出的事件（例如按下播放器上的“下一曲”按钮）将被转发到 Home Assistant 事件总线，供您采取行动，例如使用自动化（automation）。"}),`
`,(0,t.jsxs)(s.p,{children:["提交的事件是 ",(0,t.jsx)(s.code,{children:"slimproto_event"}),"。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,t.jsx)(s,{...e,children:(0,t.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fslimproto.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"仅支持基本功能",text:"仅支持基本功能",depth:2},{id:"高级播放器事件",text:"高级：播放器事件",depth:2}],title:"SlimProto (Squeezebox players)",headingTitle:"SlimProto (Squeezebox players)",frontmatter:{title:"SlimProto (Squeezebox players)",ha_release:2022.5,ha_domain:"slimproto",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@marcelveldt"],ha_platforms:["media_player"],description:"关于如何将基于 SlimProto 的播放器（例如 Squeezebox）集成到 Home Assistant 中，而无需媒体服务器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将基于 SlimProto 的播放器（例如 Squeezebox）集成到 Home Assistant 中，而无需媒体服务器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);