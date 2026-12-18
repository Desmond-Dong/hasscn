"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[547],{jn8(e,n,s){s.N(n);var t=s.r("X1"),r=s.r("l");function i(e){let n={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(n.h1,{id:"owntone",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#owntone",children:"#"}),"OwnTone"]}),`
`,(0,t.jsxs)(n.p,{children:[(0,t.jsx)(n.strong,{children:"OwnTone"})," 集成 允许您从 Home Assistant 控制 ",(0,t.jsx)(n.a,{href:"https://github.com/owntone/owntone-server",rel:"noopener noreferrer",target:"_blank",children:"OwnTone（之前称为 forked-daapd）"})," 服务器。该集成可以控制 OwnTone 的输出（区域），支持有限的播放控制（播放/暂停、上一曲/下一曲）以及媒体信息支持。不支持播放列表操作。"]}),`
`,(0,t.jsxs)(n.h2,{id:"要求",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,t.jsx)(n.p,{children:"OwnTone 集成需要一个启用了 libwebsockets 的 OwnTone 服务器，版本 >= 27.0。"}),`
`,(0,t.jsxs)(n.h2,{id:"配置",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(n.p,{children:"要将 OwnTone integration 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(n.p,{children:(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=forked_daapd",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(n.details,{children:[`
`,(0,t.jsx)(n.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(n.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(n.ul,{children:[`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsx)(n.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:["转到 ",(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:[`在右下角，选择
`,(0,t.jsx)(n.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=forked_daapd",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(n.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsxs)(n.p,{children:["搜索 ",(0,t.jsx)(n.strong,{children:"OwnTone"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(n.li,{children:[`
`,(0,t.jsx)(n.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,t.jsxs)(n.h2,{id:"输出",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#输出",children:"#"}),"输出"]}),`
`,(0,t.jsx)(n.p,{children:"OwnTone 集成设置完成后，输出将从服务器自动加载，并实时添加到 Home Assistant 中。"}),`
`,(0,t.jsxs)(n.h2,{id:"管道",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管道",children:"#"}),"管道"]}),`
`,(0,t.jsx)(n.p,{children:'由于 OwnTone 支持通过管道（pipe）播放音频输入，该集成支持将基本播放器控制（播放、暂停、下一曲、上一曲）直接转发到管道的源。目前仅支持管道源 librespot-java。要使用此功能，请将您的 OwnTone 服务器配置为自动启动管道，并将您的 librespot-java 管道命名为 "librespot-java"（通过名为 "librespot-java.metadata" 的元数据管道，还可以支持随附的元数据）。OwnTone 集成将在数据库中找到 librespot-java 管道，并将其设置为源。'}),`
`,(0,t.jsxs)(n.h2,{id:"播放列表",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放列表",children:"#"}),"播放列表"]}),`
`,(0,t.jsx)(n.p,{children:"OwnTone 集成会将数据库中的播放列表视为源。可以在集成的配置选项中设置显示为源的播放列表数量。"}),`
`,(0,t.jsxs)(n.h2,{id:"spotify",children:[(0,t.jsx)(n.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#spotify",children:"#"}),"Spotify"]}),`
`,(0,t.jsxs)(n.p,{children:["OwnTone 集成支持通过 ",(0,t.jsx)(n.a,{href:"/home-assistant/integrations/spotify.html",children:"Spotify 集成"})," 进行媒体浏览。但是，要播放 Spotify 内容，您的 OwnTone 实例必须已登录 Spotify。这可以通过 OwnTone 自己的网页界面完成。更多详情，请参阅 ",(0,t.jsx)(n.a,{href:"https://owntone.github.io/owntone-server/integrations/spotify/#spotify",rel:"noopener noreferrer",target:"_blank",children:"OwnTone 关于 Spotify 的说明"}),"。您应该为 OwnTone 服务器和 Home Assistant 的 ",(0,t.jsx)(n.a,{href:"/home-assistant/integrations/spotify.html",children:"Spotify 集成"})," 登录同一个 Spotify 账户。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:n}={...r.R(),...e.components};return n?(0,t.jsx)(n,{...e,children:(0,t.jsx)(i,{...e})}):i(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fforked_daapd.md"]={toc:[{id:"要求",text:"要求",depth:2},{id:"配置",text:"配置",depth:2},{id:"输出",text:"输出",depth:2},{id:"管道",text:"管道",depth:2},{id:"播放列表",text:"播放列表",depth:2},{id:"spotify",text:"Spotify",depth:2}],title:"OwnTone",headingTitle:"OwnTone",frontmatter:{title:"OwnTone",ha_release:.11,ha_domain:"forked_daapd",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@uvjustin"],ha_platforms:["media_player"],description:"将 OwnTone 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 OwnTone 服务器集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(n,{},{default:a})}}]);