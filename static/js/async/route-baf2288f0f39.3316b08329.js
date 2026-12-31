"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["os"],{p6(e,r,n){n.N(r);var l=n.r("X1"),s=n.r("l");function t(e){let r={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",ul:"ul",...s.R(),...e.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(r.h1,{id:"034新增-remote-组件websocketssonarrgpslogger",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#034新增-remote-组件websocketssonarrgpslogger",children:"#"}),"0.34：新增 Remote 组件、Websockets、Sonarr、GPSLogger"]}),`
`,(0,l.jsxs)(r.p,{children:['来了……0.34。我们把它称为"圣诞老人"版本。鲁道夫比预期跑得更快，雪橇上装满了好东西。当然，还有 ',(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"})," 和 ",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 在异步编程方面的更多工作、新组件、新平台、重大改进等等。"]}),`
`,(0,l.jsxs)(r.h3,{id:"gpslogger",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#gpslogger",children:"#"}),"GPSLogger"]}),`
`,(0,l.jsxs)(r.p,{children:[(0,l.jsx)(r.a,{href:"https://github.com/dainok",rel:"noopener noreferrer",target:"_blank",children:"@dainok"})," 的工作让你可以在 Android 设备上启用地理定位功能，使用 ",(0,l.jsx)(r.a,{href:"https://github.com/mendhak/gpslogger/releases",rel:"noopener noreferrer",target:"_blank",children:"GPSLogger"})," 应用通过 GPS 或 WiFi 网络进行自我追踪。GPSLogger 可以使用多种数据源：被动模式只是获取 Android 最近一次已知的位置，而不会激活 GPS 传感器或扫描 WiFi 网络。"]}),`
`,(0,l.jsxs)(r.h3,{id:"remote-组件",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#remote-组件",children:"#"}),"Remote 组件"]}),`
`,(0,l.jsxs)(r.p,{children:["由 ",(0,l.jsx)(r.a,{href:"https://github.com/iandday",rel:"noopener noreferrer",target:"_blank",children:"@iandday"})," 制作的全新 ",(0,l.jsx)(r.a,{href:"/integrations/remote/",children:(0,l.jsx)(r.code,{children:"remote"})})," 组件将简化各种遥控设备的集成。本版本中包含了 ",(0,l.jsx)(r.a,{href:"/integrations/harmony",children:"Harmony"})," 的第一个平台。"]}),`
`,(0,l.jsxs)(r.h3,{id:"homematic",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#homematic",children:"#"}),"HomeMatic"]}),`
`,(0,l.jsxs)(r.p,{children:[(0,l.jsx)(r.a,{href:"/integrations/homematic/",children:"HomeMatic"})," 组件收到了一些值得一提的更新："]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:[`新增服务
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:[(0,l.jsx)(r.code,{children:"reconnect"}),"：无需重启 Home Assistant 即可重新连接到你的 CCU/Homegear。"]}),`
`,(0,l.jsxs)(r.li,{children:[(0,l.jsx)(r.code,{children:"set_dev_value"}),"：手动控制设备，即使 Home Assistant 尚不支持该设备。"]}),`
`]}),`
`]}),`
`,(0,l.jsx)(r.li,{children:"支持多个 HomeMatic 主机"}),`
`,(0,l.jsx)(r.li,{children:"支持 HomeMatic Wired（大多数设备）和 HomeMatic IP（少数设备）"}),`
`,(0,l.jsx)(r.li,{children:"各种改进和修复，尤其是针对 HM-Sec-Key（KeyMatic）"}),`
`]}),`
`,(0,l.jsxs)(r.p,{children:["对多主机的支持是允许无线、有线和 IP 设备混合配置的结果。这带来的缺点是使本次更新成为破坏性变更（连同重命名的 ",(0,l.jsx)(r.code,{children:"set_value"})," 服务）。不过，所获得的收益和可能性将是值得的。"]}),`
`,(0,l.jsxs)(r.h3,{id:"websocket-api",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#websocket-api",children:"#"}),"Websocket API"]}),`
`,(0,l.jsxs)(r.p,{children:["本版本包含了由 ",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"})," 开发的基于 ",(0,l.jsx)(r.a,{href:"/developers/websocket_api/",children:"websockets"})," 的新 API，用于驱动下一代 Home Assistant 前端。当前前端已部分迁移以使用它，未来还将进一步迁移。"]}),`
`,(0,l.jsxs)(r.h2,{id:"所有变更",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#所有变更",children:"#"}),"所有变更"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["为 ",(0,l.jsx)(r.a,{href:"/integrations/homematic/",children:"HomeMatic"})," 新增服务并改进设备支持（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"@danielperna84"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["设备追踪器：新增对 ",(0,l.jsx)(r.a,{href:"/integrations/gpslogger",children:"GPSLogger"})," 的支持（",(0,l.jsx)(r.a,{href:"https://github.com/dainok",rel:"noopener noreferrer",target:"_blank",children:"@dainok"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器：支持 ",(0,l.jsx)(r.a,{href:"/integrations/sonarr",children:"Sonarr"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/hborawski",rel:"noopener noreferrer",target:"_blank",children:"@hborawski"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器：",(0,l.jsx)(r.a,{href:"/integrations/waqi",children:"世界空气质量指数"})," 传感器（",(0,l.jsx)(r.a,{href:"https://github.com/valentinalexeev",rel:"noopener noreferrer",target:"_blank",children:"@valentinalexeev"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器：支持 ",(0,l.jsx)(r.a,{href:"/integrations/dsmr",children:"荷兰智能电表要求"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/aequitas",rel:"noopener noreferrer",target:"_blank",children:"@aequitas"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["开关：hooksmarthome.com 提供的 Hook 支持（",(0,l.jsx)(r.a,{href:"https://github.com/dasos",rel:"noopener noreferrer",target:"_blank",children:"@dasos"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["摄像头：",(0,l.jsx)(r.a,{href:"/integrations/nest#camera",children:"Nest 摄像头"})," 集成（",(0,l.jsx)(r.a,{href:"https://github.com/technicalpickles",rel:"noopener noreferrer",target:"_blank",children:"@technicalpickles"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["灯光：支持灯光效果（",(0,l.jsx)(r.a,{href:"https://github.com/Diaoul",rel:"noopener noreferrer",target:"_blank",children:"@Diaoul"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器：新增 ",(0,l.jsx)(r.a,{href:"/integrations/threshold",children:"Threshold"})," 传感器（",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["媒体播放器：新增 ",(0,l.jsx)(r.a,{href:"/integrations/dunehd",children:"DuneHD"})," 集成（",(0,l.jsx)(r.a,{href:"https://github.com/valentinalexeev",rel:"noopener noreferrer",target:"_blank",children:"@valentinalexeev"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["媒体播放器：支持控制 ",(0,l.jsx)(r.a,{href:"/integrations/philips_js",children:"Philips 电视"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/aequitas",rel:"noopener noreferrer",target:"_blank",children:"@aequitas"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["摄像头：支持 ",(0,l.jsx)(r.a,{href:"/integrations/amcrest",children:"Amcrest"})," 摄像头（",(0,l.jsx)(r.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器：支持监控 ",(0,l.jsx)(r.a,{href:"/integrations/nut",children:"Network UPS Tools (NUT)"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/mezz64",rel:"noopener noreferrer",target:"_blank",children:"@mezz64"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["媒体播放器 - Denon：支持音源选择（",(0,l.jsx)(r.a,{href:"https://github.com/Gilles95",rel:"noopener noreferrer",target:"_blank",children:"@Gilles95"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器 - MinMax：精度现在可配置（",(0,l.jsx)(r.a,{href:"https://github.com/exxamalte",rel:"noopener noreferrer",target:"_blank",children:"@exxamalte"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["Tellstick：大规模",(0,l.jsx)(r.a,{href:"/integrations/tellstick/",children:"改进"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/magicus",rel:"noopener noreferrer",target:"_blank",children:"@magicus"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["灯光 - Osram：新增要求（",(0,l.jsx)(r.a,{href:"https://github.com/tfriedel",rel:"noopener noreferrer",target:"_blank",children:"@tfriedel"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器 - Systemmonitor：支持可移动网络适配器（",(0,l.jsx)(r.a,{href:"https://github.com/mnoorenberghe",rel:"noopener noreferrer",target:"_blank",children:"@mnoorenberghe"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["LiteJet：新增触发器选项（",(0,l.jsx)(r.a,{href:"https://github.com/joncar",rel:"noopener noreferrer",target:"_blank",children:"@joncar"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["媒体播放器 - Bose：添加 Bose SoundTouch 设备支持（",(0,l.jsx)(r.a,{href:"https://github.com/CharlesBlonde",rel:"noopener noreferrer",target:"_blank",children:"@CharlesBlonde"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["HTTP：重组并支持 ",(0,l.jsx)(r.a,{href:"/developers/websocket_api/",children:"websockets"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["HTTP：高级 ",(0,l.jsx)(r.a,{href:"/integrations/http/",children:"IP 过滤"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/vkorn",rel:"noopener noreferrer",target:"_blank",children:"@vkorn"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器 - KNX：修复测量单位（",(0,l.jsx)(r.a,{href:"https://github.com/cyberjunky",rel:"noopener noreferrer",target:"_blank",children:"@cyberjunky"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["温控：新增精度属性（",(0,l.jsx)(r.a,{href:"https://github.com/sdague",rel:"noopener noreferrer",target:"_blank",children:"@sdague"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器 - TEMPer：在地址变更时重置",(0,l.jsx)(r.a,{href:"/integrations/temper",children:"设备"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/vemek",rel:"noopener noreferrer",target:"_blank",children:"@vemek"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["核心：颜色名称现在遵循 w3.org 的建议（",(0,l.jsx)(r.a,{href:"https://github.com/srcLurker",rel:"noopener noreferrer",target:"_blank",children:"@srcLurker"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["更新器：健壮性改进（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"]）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["媒体播放器 - MPD：重新连接到守护进程（",(0,l.jsx)(r.a,{href:"https://github.com/janLo",rel:"noopener noreferrer",target:"_blank",children:"@janLo"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["设备追踪器：MAC 地址查询的回退机制（",(0,l.jsx)(r.a,{href:"https://github.com/aequitas",rel:"noopener noreferrer",target:"_blank",children:"@aequitas"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["传感器 - Efergy：获取",(0,l.jsx)(r.a,{href:"/integrations/efergy",children:"已消耗电量"}),"（",(0,l.jsx)(r.a,{href:"https://github.com/gonzalezcalleja",rel:"noopener noreferrer",target:"_blank",children:"@gonzalezcalleja"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["Zeroconf：修复 IPv6 支持（",(0,l.jsx)(r.a,{href:"https://github.com/rcloran",rel:"noopener noreferrer",target:"_blank",children:"@rcloran"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.li,{children:[`
`,(0,l.jsxs)(r.p,{children:["由 ",(0,l.jsx)(r.a,{href:"https://github.com/turbokongen",rel:"noopener noreferrer",target:"_blank",children:"@turbokongen"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/sdague",rel:"noopener noreferrer",target:"_blank",children:"@sdague"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/fabaff",rel:"noopener noreferrer",target:"_blank",children:"@fabaff"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/chapple",rel:"noopener noreferrer",target:"_blank",children:"@chapple"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/mweinelt",rel:"noopener noreferrer",target:"_blank",children:"@mweinelt"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/Khabi",rel:"noopener noreferrer",target:"_blank",children:"@Khabi"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/mnestor",rel:"noopener noreferrer",target:"_blank",children:"@mnestor"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/kellerza",rel:"noopener noreferrer",target:"_blank",children:"@kellerza"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/Morrisai",rel:"noopener noreferrer",target:"_blank",children:"@Morrisai"}),`,
`,(0,l.jsx)(r.a,{href:"https://github.com/michaelarnauts",rel:"noopener noreferrer",target:"_blank",children:"@michaelarnauts"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/tchellomello",rel:"noopener noreferrer",target:"_blank",children:"@tchellomello"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/lwis",rel:"noopener noreferrer",target:"_blank",children:"@lwis"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/bjarniivarsson",rel:"noopener noreferrer",target:"_blank",children:"@bjarniivarsson"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/danielperna84",rel:"noopener noreferrer",target:"_blank",children:"@danielperna84"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/LinuxChristian",rel:"noopener noreferrer",target:"_blank",children:"@LinuxChristian"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/MartinHjelmare",rel:"noopener noreferrer",target:"_blank",children:"@MartinHjelmare"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/dethpickle",rel:"noopener noreferrer",target:"_blank",children:"@dethpickle"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/jnewland",rel:"noopener noreferrer",target:"_blank",children:"@jnewland"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/lichtteil",rel:"noopener noreferrer",target:"_blank",children:"@lichtteil"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/brandonweeks",rel:"noopener noreferrer",target:"_blank",children:"@brandonweeks"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/partofthething",rel:"noopener noreferrer",target:"_blank",children:"@partofthething"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/mnoorenberghe",rel:"noopener noreferrer",target:"_blank",children:"@mnoorenberghe"}),", ",(0,l.jsx)(r.a,{href:"https://github.com/bah2830",rel:"noopener noreferrer",target:"_blank",children:"@bah2830"}),", 和 ",(0,l.jsx)(r.a,{href:"https://github.com/albertoarias",rel:"noopener noreferrer",target:"_blank",children:"@albertoarias"})," 贡献的或大或小的功能和错误修复。"]}),`
`]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0341-版本---12-月-4-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0341-版本---12-月-4-日",children:"#"}),"0.34.1 版本 - 12 月 4 日"]}),`
`,(0,l.jsx)(r.p,{children:"本版本包含一系列错误修复，其中包括一个重大修复：emulated_hue 现在可以与 Google Home 一起工作了！我们通常将补丁版本保留给小的错误修复，但我们认为这个影响较大的错误修复非常重要，因此现在就包含它，而不是让人们再等两周。"}),`
`,(0,l.jsx)(r.p,{children:"为了使修复向后兼容（毕竟这是一个补丁版本），你需要在 emulated_hue 中添加两个新的配置选项，才能使其与 Google Home 一起工作："}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,l.jsxs)(r.code,{children:[(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"emulated_hue"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" google_home"})]}),`
`,(0,l.jsx)(r.span,{className:"line",children:(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-comment)"},children:"  # This is important. Sadly, Google Home will not work with other ports."})}),`
`,(0,l.jsxs)(r.span,{className:"line",children:[(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  listen_port"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(r.span,{style:{color:"var(--shiki-token-constant)"},children:" 80"})]})]})})}),`
`,(0,l.jsx)(r.p,{children:"我们正在为 0.35 开发更好的解决方案。"}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复 emulated_hue 与 Google Home 的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Sonos 无效配置错误（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Synology DSM 在事件循环内进行 I/O 操作的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 摄像头问题（",(0,l.jsx)(r.a,{href:"https://github.com/technicalpickles",rel:"noopener noreferrer",target:"_blank",children:"@technicalpickles"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Homematic 偶尔卡死的问题（",(0,l.jsx)(r.a,{href:"https://github.com/pvizeli",rel:"noopener noreferrer",target:"_blank",children:"@pvizeli"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["回退 TP-Link 升级以修复问题（",(0,l.jsx)(r.a,{href:"https://github.com/mweinelt",rel:"noopener noreferrer",target:"_blank",children:"@mweinelt"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 CORS（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0342-版本---12-月-5-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0342-版本---12-月-5-日",children:"#"}),"0.34.2 版本 - 12 月 5 日"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 将摄氏度误认为华氏度并进行转换的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 传感器平台抛出错误的问题（",(0,l.jsx)(r.a,{href:"https://github.com/technicalpickles",rel:"noopener noreferrer",target:"_blank",children:"@technicalpickles"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["前端现在始终显示 persistent_notification 和 configurator 实体，即使它们不属于当前活动视图（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复媒体播放器卡片占用不必要空间的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0343-版本---12-月-6-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0343-版本---12-月-6-日",children:"#"}),"0.34.3 版本 - 12 月 6 日"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复 Hook 连接（",(0,l.jsx)(r.a,{href:"https://github.com/dasos",rel:"noopener noreferrer",target:"_blank",children:"@dasos"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复随机的 websocket 连接（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Google Home 有时找不到我们的 emulated_hue 的问题（",(0,l.jsx)(r.a,{href:"https://github.com/jawilson",rel:"noopener noreferrer",target:"_blank",children:"@jawilson"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 EnOcean 配置验证（",(0,l.jsx)(r.a,{href:"https://github.com/rubund",rel:"noopener noreferrer",target:"_blank",children:"@rubund"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0344-版本---12-月-7-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0344-版本---12-月-7-日",children:"#"}),"0.34.4 版本 - 12 月 7 日"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复无身份验证的 InfluxDB（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复无身份验证的 Kodi（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 /api/error_log 的错误缓存（",(0,l.jsx)(r.a,{href:"https://github.com/armills",rel:"noopener noreferrer",target:"_blank",children:"@armills"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复服务调用的错误顺序，该问题可能导致开启多个实体之间出现延迟（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 温控温度问题（",(0,l.jsx)(r.a,{href:"https://github.com/technicalpickles",rel:"noopener noreferrer",target:"_blank",children:"@technicalpickles"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"0345-版本---12-月-12-日",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#0345-版本---12-月-12-日",children:"#"}),"0.34.5 版本 - 12 月 12 日"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 传感器在事件循环内进行 I/O 操作的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Nest 版本升级未触发重新安装的问题（",(0,l.jsx)(r.a,{href:"https://github.com/EarthlingRich",rel:"noopener noreferrer",target:"_blank",children:"@EarthlingRich"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复没有活动区域的 Nest 摄像头（",(0,l.jsx)(r.a,{href:"https://github.com/technicalpickles",rel:"noopener noreferrer",target:"_blank",children:"@technicalpickles"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:["修复 Plex 在事件循环内进行 I/O 操作的问题（",(0,l.jsx)(r.a,{href:"https://github.com/balloob",rel:"noopener noreferrer",target:"_blank",children:"@balloob"}),"）"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"向后不兼容的变更",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向后不兼容的变更",children:"#"}),"向后不兼容的变更"]}),`
`,(0,l.jsxs)(r.ul,{children:[`
`,(0,l.jsxs)(r.li,{children:[(0,l.jsx)(r.a,{href:"/integrations/homematic/",children:"HomeMatic"})," 组件现在对主机使用不同的语法，并且 ",(0,l.jsx)(r.code,{children:"set_value"})," 服务已被重命名。"]}),`
`,(0,l.jsxs)(r.li,{children:["所有 ",(0,l.jsx)(r.a,{href:"/integrations/rfxtrx/",children:"RFXtrx"})," 传感器将获得新的实体 ID。"]}),`
`,(0,l.jsxs)(r.li,{children:["前端现在使用 websockets。如果你在 Home Assistant 前面运行了一个服务器，你将需要更新你的配置（示例见 ",(0,l.jsx)(r.a,{href:"/docs/ecosystem/nginx",children:"nginx"}),"）"]}),`
`,(0,l.jsxs)(r.li,{children:[(0,l.jsx)(r.a,{href:"/integrations/nest/",children:"Nest"})," 包含一些需要你注意的变更。"]}),`
`]}),`
`,(0,l.jsxs)(r.h3,{id:"如果你需要帮助",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果你需要帮助",children:"#"}),"如果你需要帮助……"]}),`
`,(0,l.jsxs)(r.p,{children:["……请随时使用我们的",(0,l.jsx)(r.a,{href:"https://community.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"论坛"}),"或加入我们的",(0,l.jsx)(r.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"聊天"}),"。发布说明已启用评论，但更建议你使用这些沟通渠道。谢谢。"]}),`
`,(0,l.jsxs)(r.h3,{id:"报告问题",children:[(0,l.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报告问题",children:"#"}),"报告问题"]}),`
`,(0,l.jsxs)(r.p,{children:["遇到了本版本引入的问题？请在我们的",(0,l.jsx)(r.a,{href:"https://github.com/home-assistant/home-assistant/issues",rel:"noopener noreferrer",target:"_blank",children:"问题追踪器"}),"中报告。请确保填写问题模板中的所有字段。"]})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...s.R(),...e.components};return r?(0,l.jsx)(r,{...e,children:(0,l.jsx)(t,{...e})}):t(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2016-12-03-remote-websockets-sonarr.md"]={toc:[{id:"gpslogger",text:"GPSLogger",depth:3},{id:"remote-组件",text:"Remote 组件",depth:3},{id:"homematic",text:"HomeMatic",depth:3},{id:"websocket-api",text:"Websocket API",depth:3},{id:"所有变更",text:"所有变更",depth:2},{id:"0341-版本---12-月-4-日",text:"0.34.1 版本 - 12 月 4 日",depth:3},{id:"0342-版本---12-月-5-日",text:"0.34.2 版本 - 12 月 5 日",depth:3},{id:"0343-版本---12-月-6-日",text:"0.34.3 版本 - 12 月 6 日",depth:3},{id:"0344-版本---12-月-7-日",text:"0.34.4 版本 - 12 月 7 日",depth:3},{id:"0345-版本---12-月-12-日",text:"0.34.5 版本 - 12 月 12 日",depth:3},{id:"向后不兼容的变更",text:"向后不兼容的变更",depth:3},{id:"如果你需要帮助",text:"如果你需要帮助……",depth:3},{id:"报告问题",text:"报告问题",depth:3}],title:"0.34：新增 Remote 组件、Websockets、Sonarr、GPSLogger",headingTitle:"0.34：新增 Remote 组件、Websockets、Sonarr、GPSLogger",frontmatter:{title:"0.34：新增 Remote 组件、Websockets、Sonarr、GPSLogger",description:"HomeMatic、Tellstick、HTTP 组件的重大改进，以及更多内容。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"HomeMatic、Tellstick、HTTP 组件的重大改进，以及更多内容。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},n.d(r,{},{default:i})}}]);