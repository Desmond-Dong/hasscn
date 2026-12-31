"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ede"],{Dp(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"music-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#music-assistant",children:"#"}),"Music Assistant"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Music Assistant"}),"（MA）集成 允许你将 Home Assistant 连接到 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant Server"}),"。配置完成后，所有 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/player-support/",rel:"noopener noreferrer",target:"_blank",children:"MA 播放器"})," 都会显示为 Home Assistant 的",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/media_player/index.html",children:"媒体播放器实体"}),"。媒体播放器可以让你控制媒体播放并查看当前正在播放的项目。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"此集成会连接到 Music Assistant 服务器。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果你运行 Home Assistant Operating System，则无需做任何准备。Home Assistant 可以在设置过程中为你安装并启动官方的 Music Assistant 应用。"}),`
`,(0,n.jsxs)(e.li,{children:["对于其他安装类型，或者如果你想在别处运行 Music Assistant 服务器，请确保你已有一个正在运行的 Music Assistant 服务器。相关说明请参阅 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/installation/",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant 文档"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Music Assistant service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=music_assistant",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=music_assistant",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Music Assistant"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"使用-music-assistant-应用进行设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-music-assistant-应用进行设置",children:"#"}),"使用 Music Assistant 应用进行设置"]}),`
`,(0,n.jsx)(e.p,{children:"如果你运行 Home Assistant Operating System，设置过程会询问你是否要使用官方的 Music Assistant 应用。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["保持选中 ",(0,n.jsx)(e.strong,{children:"Use the official Music Assistant app"}),"，然后选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果该应用尚未安装，Home Assistant 会安装它。这可能需要几分钟时间。"}),`
`,(0,n.jsx)(e.li,{children:"如果该应用未在运行，Home Assistant 会启动它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`如果这是全新的 Music Assistant 安装，Music Assistant 将在新的浏览器标签页中打开。在那里完成其初始设置。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Music Assistant 设置完成后，Home Assistant 会自动继续。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["如果你已经以其他方式运行 Music Assistant，例如在另一个应用中、在你自己的容器中或在另一台机器上，请取消勾选 ",(0,n.jsx)(e.strong,{children:"Use the official Music Assistant app"})," 复选框。然后你可以手动输入 Music Assistant 服务器的 URL。"]}),`
`,(0,n.jsxs)(e.h3,{id:"手动配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置",children:"#"}),"手动配置"]}),`
`,(0,n.jsx)(e.p,{children:"在正常情况下，Home Assistant 会自动发现你正在运行的 Music Assistant 服务器。如果 Home Assistant 或 Music Assistant 的设置有特殊之处（例如，Music Assistant 服务器作为远程 Docker 容器运行），或者自动发现不起作用，你可以手动指定 Music Assistant 服务器的 URL。"}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:"目前支持以下 Home Assistant 平台："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#media-player-entities",children:"媒体播放器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#dashboards",children:"仪表盘显示"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#favorite-current-song-button",children:"按钮"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#queue-settings",children:"开关"})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["根据播放器提供方的不同，还支持其他平台：",(0,n.jsx)(e.a,{href:"#player-options",children:"Number、Select、Sensor、Switch、Text"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["Music Assistant 播放器实体支持所有 Home Assistant ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/media_player/index.html#media-control-actions",children:"媒体播放器控制动作"}),"。仪表盘显示实体仅支持媒体播放、媒体浏览和关闭。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果使用 ",(0,n.jsx)(e.code,{children:"media_player.play_media"}),"，请注意 ",(0,n.jsx)(e.code,{children:"media_content_id"})," 载荷可以是以下任意一种："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["曲目、艺术家或专辑的名称。例如 ",(0,n.jsx)(e.code,{children:"Queen"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["曲目或专辑加上艺术家的名称。例如 ",(0,n.jsx)(e.code,{children:"Queen - Innuendo"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["流媒体提供方的 URI。例如 ",(0,n.jsx)(e.code,{children:"spotify://artist/12345"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["流媒体提供方的 URL。例如 ",(0,n.jsx)(e.code,{children:"https://open.spotify.com/track/31cWPvM99ZHxMl3mdgiw4I"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"media_player.play_media"})," 动作会以发出请求的 Home Assistant 用户身份运行（如果其用户名与某个 Music Assistant 用户匹配）。这会影响播放日志条目以及为该用户配置的任何提供方过滤。",(0,n.jsx)(e.code,{children:"media_player.play_media"})," 动作不允许你选择用户，因此如果你从脚本或自动化中调用它并希望将请求归属于特定用户，请改用 Music Assistant 的 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.play_media/index.html",children:"Play media"})," 动作并设置其 ",(0,n.jsx)(e.strong,{children:"Username"})," 字段。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果使用 ",(0,n.jsx)(e.code,{children:"media_player.browse_media"}),"，则 ",(0,n.jsx)(e.code,{children:"media_content_id"})," 载荷必须是 ",(0,n.jsx)(e.code,{children:"library://artist/1"}),"、",(0,n.jsx)(e.code,{children:"library://album/20"})," 或 ",(0,n.jsx)(e.code,{children:"spotify://album/5zj4Ej0FrlJQaSo0d6cttH"})," 形式的 URI。URI 所指的项目类型必须是专辑或艺术家。"]}),`
`,(0,n.jsxs)(e.p,{children:["例如，这些 URI 可以从 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.get_library/index.html",children:"Get library items"})," 或 ",(0,n.jsx)(e.a,{href:"/home-assistant/actions/music_assistant.search/index.html",children:"Search Music Assistant"})," 动作的输出中获取，也可以从 Home Assistant 的 ",(0,n.jsx)(e.code,{children:"media_player.browse_media"})," 动作中获取。"]}),`
`,(0,n.jsx)(e.p,{children:"流媒体提供方的 URL 可以从该提供方的网页界面获取。"}),`
`,(0,n.jsxs)(e.h3,{id:"媒体播放器实体",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器实体",children:"#"}),"媒体播放器实体"]}),`
`,(0,n.jsx)(e.p,{children:"Music Assistant 集成为 MA 中所有可用的播放器和分组创建媒体播放器实体，包括从 Home Assistant 导入的那些。这是提供 Music Assistant 全部功能所必需的。这些完整功能包括将正在播放的音乐队列从一个播放器转移到另一个播放器、在播报期间自动暂停播放，以及更丰富的媒体选择选项。这些实体会显示媒体信息、播放进度和播放控制。"}),`
`,(0,n.jsxs)(e.h3,{id:"仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仪表盘",children:"#"}),"仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["Music Assistant 可以在显示设备上显示仪表盘，例如派对队列或“正在播放”屏幕，这些设备可以是运行 Music Assistant receiver 的 Chromecast、Fully Kiosk 浏览器或 Apple TV。每个显示设备都会成为其自己的 Home Assistant 设备（“仪表盘显示”），并带有一个使用 ",(0,n.jsx)(e.code,{children:"tv"})," 设备类别的媒体播放器实体。显示设备在其提供方运行期间会获得其实体，而当显示设备断开连接时，实体会变为 ",(0,n.jsx)(e.code,{children:"unavailable"}),"。在 Music Assistant 网页界面上打开的浏览器标签页不是显示设备。"]}),`
`,(0,n.jsxs)(e.p,{children:["要通过自动化或脚本显示仪表盘，请对该显示实体执行 ",(0,n.jsx)(e.code,{children:"media_player.play_media"})," 动作。最简单的设置方法是在编辑器中添加该动作，并使用 ",(0,n.jsx)(e.strong,{children:"Pick media"})," 浏览到你想要的仪表盘。Home Assistant 会为你自动填入媒体内容 ID 和类型。"]}),`
`,(0,n.jsxs)(e.p,{children:["媒体内容类型始终为 ",(0,n.jsx)(e.code,{children:"dashboard"}),"。媒体内容 ID 为 ",(0,n.jsx)(e.code,{children:"party"}),"、",(0,n.jsx)(e.code,{children:"music_quiz"}),"，或特定 Music Assistant 播放器的“正在播放”屏幕对应的 ",(0,n.jsx)(e.code,{children:"now_playing/<player id>"}),"。例如："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.kitchen_display"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" dashboard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" now_playing/<player id>"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"你也可以从实体的媒体浏览器中选择仪表盘。它会列出该显示设备支持的仪表盘，其中包含一个“正在播放”文件夹，用于选择要显示的 Music Assistant 播放器。"}),`
`,(0,n.jsxs)(e.p,{children:["要再次隐藏仪表盘，请调用 ",(0,n.jsx)(e.code,{children:"media_player.turn_off"}),"。即使当前没有显示任何内容，或显示设备已断开连接，调用它也是安全的。"]}),`
`,(0,n.jsxs)(e.p,{children:["显示仪表盘时，实体的状态为 ",(0,n.jsx)(e.code,{children:"playing"}),"，媒体标题和图像为该仪表盘的名称和封面图。当没有显示任何内容时，它会恢复为 ",(0,n.jsx)(e.code,{children:"idle"}),"；如果显示设备断开连接，则会变为 ",(0,n.jsx)(e.code,{children:"unavailable"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["显示未知或不受支持的仪表盘，或在没有播放器的情况下使用 ",(0,n.jsx)(e.code,{children:"now_playing"}),"，会返回明确的错误消息。"]}),`
`,(0,n.jsxs)(e.p,{children:["Music Assistant 动作（例如 ",(0,n.jsx)(e.strong,{children:"Play media"}),"、",(0,n.jsx)(e.strong,{children:"Play announcement"}),"、",(0,n.jsx)(e.strong,{children:"Transfer queue"})," 和 ",(0,n.jsx)(e.strong,{children:"Get queue"}),"）仅适用于扬声器实体。要显示仪表盘，请使用上文所述的标准 ",(0,n.jsx)(e.code,{children:"media_player.play_media"})," 动作。"]}),`
`,(0,n.jsx)(e.p,{children:"此功能需要 Music Assistant 服务器版本 2.10 或更高版本。"}),`
`,(0,n.jsxs)(e.h3,{id:"收藏当前歌曲按钮",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收藏当前歌曲按钮",children:"#"}),"收藏当前歌曲按钮"]}),`
`,(0,n.jsx)(e.p,{children:"Music Assistant 集成为每个播放器创建一个按钮实体，用于收藏当前歌曲。按下此按钮（手动或通过自动化）会将当前歌曲添加到你的 Music Assistant 收藏夹中。这适用于本地存储的歌曲以及来自流媒体提供方的曲目。它也适用于远程内容，例如 Spotify Connect、AirPlay 或电台，只要外部来源提供艺术家和标题的组合（以及可选的专辑）即可。"}),`
`,(0,n.jsxs)(e.h3,{id:"队列设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#队列设置",children:"#"}),"队列设置"]}),`
`,(0,n.jsx)(e.p,{children:"Music Assistant 集成为每个播放器的队列创建两个开关实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Crossfade"}),"：将每首曲目的结尾淡入下一首的开头。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Autoplay"}),"：当队列播完后继续播放相似的音乐。在开启重复播放时无法开启自动播放。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这些开关属于播放器自己的队列。当一个播放器与另一个播放器一起播放时，请在另一个播放器上更改它们。"}),`
`,(0,n.jsx)(e.p,{children:"这些实体需要 Music Assistant 服务器版本 2.11 或更高版本。"}),`
`,(0,n.jsxs)(e.h3,{id:"播放器选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放器选项",children:"#"}),"播放器选项"]}),`
`,(0,n.jsxs)(e.p,{children:["如果播放器提供方支持播放器选项，Music Assistant 集成会公开额外的实体。例如，你可能会有一个数字实体来调整媒体播放器的低音或高音值。请参阅",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/player-support/",rel:"noopener noreferrer",target:"_blank",children:"播放器文档"}),"以了解你的播放器是否支持此功能。"]}),`
`,(0,n.jsxs)(e.h2,{id:"动作列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"说明",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#说明",children:"#"}),"说明"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"添加到 Music Assistant 的任何 Home Assistant 播放器都会出现重复，因为会创建该播放器的 MA 版本。如果需要，可以隐藏原始的 HA 播放器。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(e.p,{children:"此集成需要 Music Assistant 服务器版本 2.4 或更高版本。该集成可以连接以应用形式托管或在单独 Docker 容器中托管的 Music Assistant 服务器。"}),`
`,(0,n.jsxs)(e.p,{children:["Music Assistant 原生支持",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/player-support/",rel:"noopener noreferrer",target:"_blank",children:"广泛的设备"}),"，也可以通过 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/player-support/home-assistant/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 提供方"}),"支持。安装 Home Assistant 提供方后，任何 Home Assistant 媒体播放器都可以作为播放器出现在 Music Assistant 中，从而受益于 Music Assistant 提供的高级播放功能。一般而言，如果有原生的 Music Assistant 提供方，则应通过该方法添加设备，而不是使用 Home Assistant 媒体播放器。与各提供方相关的限制在 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant 文档"}),"中相应的播放器提供方页面上有说明。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.p,{children:["如果项目不在资料库中（例如，直接从 Spotify 选择的项目进行播放），",(0,n.jsx)(e.code,{children:"get_queue"})," 动作返回的数据将受到部分限制。诸如收藏状态、露骨内容状态、上次播放时间、播放次数和唱片封面 URL 等元数据仅适用于 MA 资料库中的项目。"]}),`
`,(0,n.jsxs)(e.p,{children:["电台模式仅适用于某些音乐提供方，如果尝试在未链接到这些提供方之一的项目上启用电台模式，将会显示错误。请查阅 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/music-providers/#summary",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant 文档"}),"以确定哪些提供方支持此功能。"]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.h3,{id:"找不到-ma-动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#找不到-ma-动作",children:"#"}),"找不到 MA 动作"]}),`
`,(0,n.jsxs)(e.h4,{id:"症状编辑器中未显示-music-assistant-动作",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状编辑器中未显示-music-assistant-动作",children:"#"}),"症状：编辑器中未显示 Music Assistant 动作"]}),`
`,(0,n.jsx)(e.p,{children:"在通过 GUI 设置脚本或自动化时，找不到任何 MA 动作。"}),`
`,(0,n.jsxs)(e.h5,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"这表示应用可能已安装，但集成尚未安装。"}),`
`,(0,n.jsxs)(e.h5,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.p,{children:["前往",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/music_assistant/index.html#configuration",children:"配置部分"}),"并安装该集成。"]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["删除集成后，前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Settings > Apps in your Home Assistant instance."})})," 并从那里也移除 ",(0,n.jsx)(e.strong,{children:"Music Assistant"})," 应用（如果已安装）。"]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmusic_assistant.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"使用-music-assistant-应用进行设置",text:"使用 Music Assistant 应用进行设置",depth:3},{id:"手动配置",text:"手动配置",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器实体",text:"媒体播放器实体",depth:3},{id:"仪表盘",text:"仪表盘",depth:3},{id:"收藏当前歌曲按钮",text:"收藏当前歌曲按钮",depth:3},{id:"队列设置",text:"队列设置",depth:3},{id:"播放器选项",text:"播放器选项",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"说明",text:"说明",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"找不到-ma-动作",text:"找不到 MA 动作",depth:3},{id:"症状编辑器中未显示-music-assistant-动作",text:"症状：编辑器中未显示 Music Assistant 动作",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Music Assistant",headingTitle:"Music Assistant",frontmatter:{title:"Music Assistant",featured:!0,ha_release:2024.12,ha_domain:"music_assistant",ha_integration_type:"service",ha_category:["Music & radio services"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@music-assistant","@arturpragacz"],ha_platforms:["button","diagnostics","media_player","number","select","switch","text"],description:"将 Music Assistant 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Music Assistant 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);