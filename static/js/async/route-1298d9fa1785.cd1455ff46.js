"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["znp"],{gk(e,s,i){i.N(s);var n=i.r("X1"),l=i.r("l"),r=i.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...l.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"jellyfin",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#jellyfin",children:"#"}),"Jellyfin"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Jellyfin"})," 集成 集成将 ",(0,n.jsx)(s.a,{href:"https://jellyfin.org/",rel:"noopener noreferrer",target:"_blank",children:"Jellyfin"})," 服务器作为媒体源暴露在 Home Assistant 中。该集成已在 Jellyfin 服务器 10.6.4 及更高版本上测试通过。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Jellyfin service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=jellyfin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=jellyfin",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Jellyfin"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"URL"})}),"：Jellyfin 服务器的 URL。请提供完整的 URL，包括协议和可选的 webroot。例如 ",(0,n.jsx)(s.code,{children:"https://media.example.com"}),"、",(0,n.jsx)(s.code,{children:"http://10.1.1.100:8096"})," 或 ",(0,n.jsx)(s.code,{children:"http://home.example.com/jellyfin"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Username"})}),"：您想要获取其媒体库的 Jellyfin 用户。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Password"})}),"：所提供用户的密码。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,n.jsx)(s.p,{children:"要为 Jellyfin 定义选项，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"如果配置了多个 Jellyfin 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,n.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Audio Codec"})}),"：将音频编码编解码器设置为 Jellyfin API 支持的编解码器（aac、mp3、vorbis、wma）"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsxs)(s.h3,{id:"媒体播放器实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器实体",children:"#"}),"媒体播放器实体"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成将连接到 Jellyfin 服务器的每个媒体会话设置为 Home Assistant 中的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html",children:"媒体播放器"}),"。这些实体显示媒体信息、播放进度和播放控制。"]}),`
`,(0,n.jsxs)(s.h3,{id:"遥控器实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器实体",children:"#"}),"遥控器实体"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成还会为每个客户端创建一个 ",(0,n.jsx)(s.code,{children:"remote"})," 实体 实体，用于向其发送 ",(0,n.jsx)(s.a,{href:"https://github.com/jellyfin/jellyfin/blob/master/MediaBrowser.Model/Session/GeneralCommandType.cs",rel:"noopener noreferrer",target:"_blank",children:"Jellyfin 遥控命令"}),"（如果客户端支持）。例如，可以使用以下脚本让客户端向右导航两次、向下导航一次，然后选中焦点项："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Jellyfin Remote Script"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  sequence:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: remote.send_command"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: remote.jellyfin_client"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        delay_secs: 1.5"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        command:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - MoveRight"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - MoveRight"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - MoveDown"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - Select"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["Jellyfin 媒体播放器实体还支持以下共享的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html#list-of-actions",children:"媒体播放器动作"}),"，具体取决于 Jellyfin 客户端的功能："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.browse_media/index.html",children:"浏览媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.search_media/index.html",children:"搜索媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:"播放指定媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.media_play/index.html",children:"播放媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.media_pause/index.html",children:"暂停媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.media_play_pause/index.html",children:"播放/暂停媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.media_stop/index.html",children:"停止媒体"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.media_seek/index.html",children:"跳转媒体"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.volume_set/index.html",children:"设置媒体播放器音量"}),"，如果客户端支持设置音量"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.volume_up/index.html",children:"调高媒体播放器音量"}),"和",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.volume_down/index.html",children:"调低媒体播放器音量"}),"，如果客户端支持设置音量"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.volume_mute/index.html",children:"静音/取消静音媒体播放器"}),"，如果客户端支持静音和取消静音"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Jellyfin 支持",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:"播放指定媒体"}),"动作的 ",(0,n.jsx)(s.code,{children:"next"})," 和 ",(0,n.jsx)(s.code,{children:"add"})," 排队选项。",(0,n.jsx)(s.code,{children:"play"})," 和 ",(0,n.jsx)(s.code,{children:"replace"})," 选项会替换当前播放队列，就像未设置 ",(0,n.jsx)(s.code,{children:"enqueue"})," 一样。",(0,n.jsx)(s.code,{children:"media_content_type"})," 的选择对 Jellyfin 通常无关紧要，可以在此处提供任何字符串以通过验证。"]}),`
`,(0,n.jsxs)(s.p,{children:["要找到您想要播放的内容的 ",(0,n.jsx)(s.code,{children:"media_content_id"}),"，请使用",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.browse_media/index.html",children:"浏览媒体"}),"和",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.search_media/index.html",children:"搜索媒体"}),"动作浏览或搜索您的媒体库。"]}),`
`,(0,n.jsxs)(s.h2,{id:"jellyfin-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#jellyfin-自动化示例",children:"#"}),"Jellyfin 自动化示例"]}),`
`,(0,n.jsxs)(s.p,{children:["以下示例展示了您可以添加到自动化或脚本中以播放 Jellyfin 媒体的动作。请将 ",(0,n.jsx)(s.code,{children:"media_content_id"})," 的值替换为您自己 Jellyfin 媒体库中的 ID。"]}),`
`,(0,n.jsx)(r.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化播放电影",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化播放电影",children:"#"}),"自动化：播放电影"]}),`
`,(0,n.jsx)(s.p,{children:"在支持播放的 Jellyfin 客户端上播放一部电影。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：客厅（",(0,n.jsx)(s.code,{children:"media_player.living_room"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"媒体内容 ID"}),"：",(0,n.jsx)(s.code,{children:"a982a31451450daeda02c89952e6d7cf"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"媒体内容类型"}),"：",(0,n.jsx)(s.code,{children:"movie"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"播放电影的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: a982a31451450daeda02c89952e6d7cf"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: movie"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化将剧集加入队列",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化将剧集加入队列",children:"#"}),"自动化：将剧集加入队列"]}),`
`,(0,n.jsx)(s.p,{children:"将一集电视剧添加到 Jellyfin 客户端的下一个播放。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：客厅（",(0,n.jsx)(s.code,{children:"media_player.living_room"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"媒体内容 ID"}),"：",(0,n.jsx)(s.code,{children:"5ae55567cae75c26671a0a6b027bdd5b"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"媒体内容类型"}),"：",(0,n.jsx)(s.code,{children:"episode"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"排队"}),"：下一个播放"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"将剧集加入队列的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: 5ae55567cae75c26671a0a6b027bdd5b"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: episode"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    enqueue: next"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"目前仅支持音乐、电影和电视剧媒体库。其他媒体库不会出现在媒体浏览器中。"}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...l.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fjellyfin.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"实体",text:"实体",depth:2},{id:"媒体播放器实体",text:"媒体播放器实体",depth:3},{id:"遥控器实体",text:"遥控器实体",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"jellyfin-自动化示例",text:"Jellyfin 自动化示例",depth:2},{id:"自动化播放电影",text:"自动化：播放电影",depth:3},{id:"自动化将剧集加入队列",text:"自动化：将剧集加入队列",depth:3},{id:"已知限制",text:"已知限制",depth:2}],title:"Jellyfin",headingTitle:"Jellyfin",frontmatter:{title:"Jellyfin",ha_release:2021.12,ha_domain:"jellyfin",ha_integration_type:"service",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@RunC0deRun","@ctalkington"],ha_platforms:["diagnostics","media_player","remote","sensor"],description:"关于如何将 Jellyfin 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Jellyfin 集成接入 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);