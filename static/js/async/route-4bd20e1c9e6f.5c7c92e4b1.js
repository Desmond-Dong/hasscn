"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9j"],{POE(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),a=i.r("A");function d(e){let s={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"media-source",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media-source",children:"#"}),"Media source"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"媒体源"}),"（Media source）集成 让各个集成能够与 Home Assistant 共享媒体。您可以在媒体浏览器中浏览这些媒体，并在支持的媒体播放器（如 Google Cast 设备）上播放。"]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 会自动设置此集成。它是 ",(0,r.jsx)(s.code,{children:"default_config"})," 的一部分，提供媒体的集成也会加载它。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您的配置没有使用 ",(0,r.jsx)(s.code,{children:"default_config"}),"，请将以下内容添加到您的 configuration.yaml 中："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"media_source"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})})})}),`
`,(0,r.jsxs)(s.h2,{id:"本地媒体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#本地媒体",children:"#"}),"本地媒体"]}),`
`,(0,r.jsxs)(s.p,{children:["您自己的媒体文件位于您的媒体文件夹中。在 Home Assistant Operating System 和 Home Assistant Container 上，此文件夹默认为 ",(0,r.jsx)(s.code,{children:"/media"}),"。在媒体浏览器中，它显示为 ",(0,r.jsx)(s.strong,{children:"我的媒体"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要设置该文件夹，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/more-info/local-media/setup-media/index.html",children:"设置本地媒体源"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["要添加文件，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/more-info/local-media/add-media/index.html",children:"将您的媒体添加到 Home Assistant"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["媒体文件夹中的文件仅对已登录 Home Assistant 的用户可用。这与 ",(0,r.jsxs)(s.a,{href:"/home-assistant/integrations/http/index.html#hosting-files",children:[(0,r.jsx)(s.code,{children:"www"})," 文件夹"]}),"不同，后者的文件无需登录即可访问。"]}),`
`,(0,r.jsxs)(s.p,{children:["要链接到某个文件（例如在伴侣应用的通知中），请使用 ",(0,r.jsx)(s.code,{children:"/media/local/"})," 加上文件的路径。如果您设置了其他媒体文件夹，请使用该文件夹的名称代替 ",(0,r.jsx)(s.code,{children:"local"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"使用自定义或额外的媒体文件夹",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用自定义或额外的媒体文件夹",children:"#"}),"使用自定义或额外的媒体文件夹"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以添加更多媒体文件夹，例如来自网络存储的文件夹。具体步骤请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/more-info/local-media/setup-media/index.html#adding-additional-media-directories",children:"添加额外的媒体目录"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"浏览您的媒体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#浏览您的媒体",children:"#"}),"浏览您的媒体"]}),`
`,(0,r.jsxs)(s.p,{children:["媒体浏览器会显示您自己的媒体，例如 ",(0,r.jsx)(s.code,{children:"/media"})," 文件夹中的文件。它还会显示来自其他集成的媒体，例如来自 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/radio_browser/index.html",children:"Radio Browser"})," 的电台。要添加您自己的文件，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/more-info/local-media/add-media/index.html",children:"将您的媒体添加到 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["在侧边栏中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/media_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/media_browser.svg",alt:"Open 媒体 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[`在右下角，打开播放器列表，并选择您想在哪里打开媒体。媒体浏览器列出的内容取决于播放器：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要查看所有媒体，并在浏览器中查看或播放，请选择 ",(0,r.jsx)(s.strong,{children:"Web 浏览器"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"要在媒体播放器（如 Sonos 音箱）上播放媒体，请选择该播放器。此时媒体浏览器只会列出该播放器可以播放的内容，例如音频文件和播放器的收藏。"}),`
`,(0,r.jsxs)(s.li,{children:["如果某个播放器不在列表中或显示为灰色，请参阅",(0,r.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["选择一个媒体源，例如 ",(0,r.jsx)(s.strong,{children:"我的媒体"}),"，然后打开一个文件夹浏览其中的文件。"]}),`
`,(0,r.jsx)(s.li,{children:"选择一个项目即可查看或播放它。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"从媒体源播放媒体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从媒体源播放媒体",children:"#"}),"从媒体源播放媒体"]}),`
`,(0,r.jsxs)(s.p,{children:["在自动化或脚本中，使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,r.jsx)(s.strong,{children:"播放指定媒体"})}),"动作。在 ",(0,r.jsx)(s.strong,{children:"媒体"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"选择媒体"}),"，然后在媒体浏览器中选择文件。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，使用其媒体源 ID 来引用文件：",(0,r.jsx)(s.code,{children:"media-source://media_source/<media_dir>/<path>"}),"。默认的 ",(0,r.jsx)(s.code,{children:"media_dir"})," 是 ",(0,r.jsx)(s.code,{children:"local"}),"。例如："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room_tv"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "video/mp4"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "media-source://media_source/local/videos/favorites/holiday.mp4"'})]})]})})}),`
`,(0,r.jsx)(a.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
Home Assistant 不会转换媒体文件。您的媒体播放器或 Web 浏览器必须支持该文件的格式。Web 浏览器和 Google Cast 媒体播放器仅支持少数几种视频格式。如果视频无法播放，请查看您的媒体播放器或 Web 浏览器的文档，了解其支持的格式。`})}),`
`,(0,r.jsxs)(s.h3,{id:"从媒体浏览器识别媒体源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从媒体浏览器识别媒体源",children:"#"}),"从媒体浏览器识别媒体源"]}),`
`,(0,r.jsx)(s.p,{children:"要在 YAML 中使用某个文件，您需要它的媒体源 ID。最简单的查找方法是在 UI 中选择该文件，然后查看 YAML。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open 设置 > 工具 > 动作 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"动作"})," 下拉列表中，选择 ",(0,r.jsx)(s.strong,{children:"播放指定媒体"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"添加目标"}),"，并选择一个支持浏览媒体的媒体播放器。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"媒体"})," 下，选择 ",(0,r.jsx)(s.strong,{children:"选择媒体"}),"，然后在媒体浏览器中选择该文件。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"YAML 模式"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["结果：YAML 会在 ",(0,r.jsx)(s.code,{children:"media_content_id"})," 下显示该文件的媒体源 ID。例如，",(0,r.jsx)(s.code,{children:"media-source://media_source/local/NAS_Media/my-music.mp3"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"症状某个播放器不在播放器列表中",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状某个播放器不在播放器列表中",children:"#"}),"症状：某个播放器不在播放器列表中"]}),`
`,(0,r.jsx)(s.p,{children:"您想在媒体播放器（如音箱）上打开媒体，但该播放器没有出现在媒体浏览器右下角的播放器列表中。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsxs)(s.p,{children:["播放器列表首先显示 ",(0,r.jsx)(s.strong,{children:"Web 浏览器"}),"。之后，它只显示允许 Home Assistant 浏览其媒体的媒体播放器。播放器是否支持此功能取决于其集成。该列表还会省略实体被隐藏或已禁用的播放器。"]}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsx)(s.p,{children:"检查该播放器属于以下哪种情况："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`播放器的实体被隐藏了。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要重新显示它，请在其设置中打开 ",(0,r.jsx)(s.strong,{children:"可见"}),"。具体步骤请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#hiding-an-entity",children:"隐藏实体"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`播放器的实体被禁用了。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["要启用它，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"禁用或启用实体"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`播放器可见且已启用，但仍然不在列表中。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["该播放器不支持浏览其媒体。您仍然可以在其上播放媒体，例如使用",(0,r.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,r.jsx)(s.strong,{children:"播放指定媒体"})}),"动作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"症状某个播放器在播放器列表中显示为灰色",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状某个播放器在播放器列表中显示为灰色",children:"#"}),"症状：某个播放器在播放器列表中显示为灰色"]}),`
`,(0,r.jsx)(s.p,{children:"播放器在播放器列表中，但显示为灰色，无法选择。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"该播放器不可用。Home Assistant 目前无法连接到它。例如，音箱被拔掉了电源，或者失去了网络连接。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方法-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`检查播放器是否已开机并连接到您的网络。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"结果：当播放器恢复可用后，您就可以在列表中选择它了。"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"如果播放器仍然不可用，请查看其集成文档中的故障排除部分。"}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmedia_source.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"本地媒体",text:"本地媒体",depth:2},{id:"使用自定义或额外的媒体文件夹",text:"使用自定义或额外的媒体文件夹",depth:2},{id:"浏览您的媒体",text:"浏览您的媒体",depth:2},{id:"从媒体源播放媒体",text:"从媒体源播放媒体",depth:2},{id:"从媒体浏览器识别媒体源",text:"从媒体浏览器识别媒体源",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"症状某个播放器不在播放器列表中",text:"症状：某个播放器不在播放器列表中",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状某个播放器在播放器列表中显示为灰色",text:"症状：某个播放器在播放器列表中显示为灰色",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4}],title:"Media source",headingTitle:"Media source",frontmatter:{title:"Media source",ha_release:.115,ha_domain:"media_source",ha_categories:["media_entertainment"],related:[{docs:"/more-info/local-media/setup-media/"},{title:"设置本地媒体源"},{docs:"/more-info/local-media/add-media/"},{title:"将您的媒体添加到 Home Assistant"},{docs:"/integrations/media_player/"},{title:"媒体播放器"},{docs:"/actions/media_player.play_media/"},{title:"播放指定媒体动作"},{docs:"/integrations/radio_browser/"},{title:"Radio Browser"},{docs:"/integrations/homeassistant/#media_dirs"},{title:"媒体目录配置"}],ha_integration_type:"system",ha_quality_scale:"internal",ha_codeowners:["@hunterjm"],description:"有关如何使用 Home Assistant 访问媒体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何使用 Home Assistant 访问媒体的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);