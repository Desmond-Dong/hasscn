"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5x"],{kPG(e,s,t){t.N(s);var r=t.r("X1"),i=t.r("l"),n=t.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"media-extractor",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media-extractor",children:"#"}),"Media extractor"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Media extractor"})," 集成 集成会获取流媒体 URL 并将其发送到媒体播放器实体。如果进行了相应配置，此集成可以提取特定于实体的流。"]}),`
`,(0,r.jsx)(n.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
Media extractor 不会转码流，它只是尝试查找与请求的查询相匹配的流。`})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Media extractor integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=media_extractor",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=media_extractor",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Media extractor"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"格式查询",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#格式查询",children:"#"}),"格式查询"]}),`
`,(0,r.jsx)(s.p,{children:`该查询可用于选择合适的媒体。
查询示例及说明：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"bestvideo"}),"：最佳纯视频流"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"best"}),"：最佳视频 + 音频流"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"bestaudio[ext=m4a]"}),"：M4A 格式的最佳音频流"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"worst"}),"：最差视频 + 音频流"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"bestaudio[ext=m4a]/bestaudio[ext=ogg]/bestaudio"}),"：最佳 M4A 音频，否则为最佳 OGG 音频，最后才是任意最佳音频"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["有关查询的更多信息，请参阅",(0,r.jsx)(s.a,{href:"https://github.com/ytdl-org/youtube-dl#format-selection",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"cookies",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#cookies",children:"#"}),"Cookies"]}),`
`,(0,r.jsx)(s.p,{children:`某些受支持的视频服务在您登录后能提供更好的体验。例如，如果您使用 Twitch Turbo 或订阅了某位 Twitch 主播，登录后可以避免视频流在广告结束前显示“正在播放广告，请稍后再来”的消息。其他例子还有私有的或已购买的 YouTube 视频，只有登录后才能观看。
您可以在 Home Assistant 配置目录中添加 Netscape 格式的 cookie 文件。每次加载流时都会加载该 cookie 文件：`}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.code,{children:"config/media_extractor/cookies.txt"})}),`
`,(0,r.jsxs)(s.p,{children:["要生成 cookie 文件，您可以使用浏览器扩展（例如 ",(0,r.jsx)(s.a,{href:"https://chromewebstore.google.com/detail/get-cookiestxt-locally/cclelndahbckbenkjhflpdbgdldlbecc",rel:"noopener noreferrer",target:"_blank",children:"Get Cookies.txt LOCALLY"}),"）。如果您想手动创建一个，请遵循此规范：",(0,r.jsx)(s.a,{href:"https://curl.se/rfc/cookie_spec.html",rel:"noopener noreferrer",target:"_blank",children:"https://curl.se/rfc/cookie_spec.html"}),"。"]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmedia_extractor.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"格式查询",text:"格式查询",depth:2},{id:"cookies",text:"Cookies",depth:2}],title:"Media extractor",headingTitle:"Media extractor",frontmatter:{title:"Media extractor",ha_release:.49,ha_domain:"media_extractor",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Media & entertainment"],ha_iot_class:"calculated",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@joostlek"],description:"关于如何将 Media extractor 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Media extractor 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:o})}}]);