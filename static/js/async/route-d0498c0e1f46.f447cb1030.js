"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["03c"],{tV(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"musiccast",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#musiccast",children:"#"}),"MusicCast"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Yamaha MusicCast"})," 集成 允许您从 Home Assistant 控制 ",(0,r.jsx)(e.a,{href:"https://usa.yamaha.com/products/audio_visual/musiccast/index.html",rel:"noopener noreferrer",target:"_blank",children:"Yamaha MusicCast 接收器"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["支持的设备列表可在其",(0,r.jsx)(e.a,{href:"https://usa.yamaha.com/products/contents/audio_visual/musiccast/musiccast-compatiblity.html",rel:"noopener noreferrer",target:"_blank",children:"网站"}),"上查看。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 MusicCast device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=yamaha_musiccast",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=yamaha_musiccast",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"MusicCast"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"分组功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#分组功能",children:"#"}),"分组功能"]}),`
`,(0,r.jsx)(e.p,{children:"Yamaha MusicCast 集成 实现了分组操作。MusicCast 系统在分组方面存在一些限制："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"无法让同一设备（例如不同区域）的媒体播放器实体处于不同的分组中。"}),`
`,(0,r.jsx)(e.li,{children:"如果非主区域是某个分组的主体，则无法让同一设备的其他媒体播放器加入该分组。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"播放媒体功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放媒体功能",children:"#"}),"播放媒体功能"]}),`
`,(0,r.jsx)(e.p,{children:"MusicCast 集成 支持设备所支持的所有流媒体服务的 Home Assistant 媒体浏览器。对于 Deezer 等服务，您需要使用官方 MusicCast 应用登录。此外，还可以通过此动作播放本地 HTTP URL，包括 Home Assistant 的文本转语音（text-to-speech）动作。"}),`
`,(0,r.jsxs)(e.p,{children:['还可以使用播放媒体动作调用 NetUSB 预设。为此，需要在动作中将 "presets:<preset_num>" 用作 ',(0,r.jsx)(e.code,{children:"media_content_id"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例："]}),`
`,(0,r.jsx)(e.p,{children:"以下示例动作播放来自本地网络 Web 服务器（例如 Home Assistant 内置 Web 服务器）的音频文件："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sonos"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "music"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "http://192.168.188.18:8123/local/sound_files/doorbell-front.mp3"'})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"以下示例调用展示了如何调用 netusb 预设 1："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.buro"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "presets:1"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "music"'})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"配置--诊断实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置--诊断实体",children:"#"}),"配置 / 诊断实体"]}),`
`,(0,r.jsx)(e.p,{children:"根据设备支持的功能，每个 MusicCast 设备都会添加若干实体。其中一些实体与 MusicCast 设备相关，另一些则与设备的某个区域相关。所有与设备和主区域相关的实体都会分配给主区域的 Home Assistant 设备。与其他区域相关的实体将分配给相应区域的 Home Assistant 设备。"}),`
`,(0,r.jsxs)(e.h3,{id:"数字number实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number实体",children:"#"}),"数字（number）实体"]}),`
`,(0,r.jsx)(e.p,{children:"如果 MusicCast 设备支持，将添加以下实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`均衡器（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"高、中、低各添加一个数字 实体"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`音调控制（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"低音和高音各添加一个数字 实体"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`对白电平（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设置对白相对于整体音量的音量"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`对白提升（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设置对白在环绕声系统中的垂直位置"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`DTS 对白控制（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"控制 DTS:X 内容中对白的音量"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择select实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select实体",children:"#"}),"选择（select）实体"]}),`
`,(0,r.jsx)(e.p,{children:"如果 MusicCast 设备支持，将添加以下实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`调光器（配置，设备级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设置显示屏亮度"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`环绕声解码器类型（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果声音程序设置为环绕声解码器，可在此选择解码器类型"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`睡眠（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"为设备设置睡眠定时器"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`均衡器模式（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"某些设备支持多种不同的均衡器模式"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`音调控制模式（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"某些设备支持多种不同的音调控制模式"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`链接音频延迟（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"某些设备允许用户选择是优先保持音频与视频同步，还是优先保持分组中已链接扬声器的音频"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`链接控制（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"某些设备支持分组的压缩音频"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`链接音频质量（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"设置分组扬声器的音频质量"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关switch实体",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch实体",children:"#"}),"开关（switch）实体"]}),`
`,(0,r.jsx)(e.p,{children:"如果 MusicCast 设备支持，将添加以下实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`扬声器 A（配置，设备级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"用于打开扬声器组 A 的开关"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`扬声器 B（配置，设备级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"用于打开扬声器组 B 的开关"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`派对模式（配置，设备级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"让所有区域播放与主区域相同的内容"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`低音扩展（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"将低音扩展到更多扬声器（在没有低音炮的配置中特别有用）"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`额外低音（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"似乎与低音扩展相同，但适用于其他设备"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`增强器（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"增强压缩音频格式"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`纯直通（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"让设备直接播放音频，不进行任何额外处理"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`自适应 DRC（配置，区域级别）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"调整高频和低频的音量，以在低音量下获得更好的音质"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(e.p,{children:"本节记录了已知问题及其解决方法。"}),`
`,(0,r.jsxs)(e.h3,{id:"处理-udp-消息时的错误",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#处理-udp-消息时的错误",children:"#"}),"处理 UDP 消息时的错误"]}),`
`,(0,r.jsx)(e.p,{children:"Yamaha MusicCast 集成 使用设备发送到 Home Assistant 的更新进行工作，而不是每隔几秒拉取所有信息。这些消息中没有错误纠正机制，因此只能处理 100% 正确的消息。每当出现损坏的消息时，Yamaha MusicCast 集成将更新所有设备信息并记录如下错误消息："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"Received invalid message: <message>"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"Received non UTF-8 compliant message: b'<binary>'"})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您频繁收到这些错误，应首先尝试将 MusicCast 设备断电，等待 30 秒后重新通电。如果问题仍未解决，可以尝试使用 LAN 网线代替 WiFi 将设备连接到网络。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fyamaha_musiccast.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"分组功能",text:"分组功能",depth:2},{id:"播放媒体功能",text:"播放媒体功能",depth:2},{id:"示例",text:"示例：",depth:3},{id:"配置--诊断实体",text:"配置 / 诊断实体",depth:2},{id:"数字number实体",text:"数字（number）实体",depth:3},{id:"选择select实体",text:"选择（select）实体",depth:3},{id:"开关switch实体",text:"开关（switch）实体",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"处理-udp-消息时的错误",text:"处理 UDP 消息时的错误",depth:3}],title:"MusicCast",headingTitle:"MusicCast",frontmatter:{title:"MusicCast",ha_release:.53,ha_domain:"yamaha_musiccast",ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@vigonotion","@micha91"],ha_platforms:["diagnostics","media_player","number","select","switch"],description:"将 Yamaha MusicCast 接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Yamaha MusicCast 接收器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);