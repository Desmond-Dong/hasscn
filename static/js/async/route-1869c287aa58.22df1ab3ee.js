"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["jh7"],{lpRv(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Spotify"})," 集成 让您可以从 Home Assistant 控制 Spotify 账户的播放，并浏览 ",(0,n.jsx)(e.a,{href:"https://www.spotify.com/",rel:"noopener noreferrer",target:"_blank",children:"Spotify"})," 媒体库。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"一个有效的 Spotify Premium 账户。自 2026 年 2 月起，Spotify 要求使用 Premium 账户才能访问开发者门户并创建应用程序。这意味着该集成仅适用于 Spotify Premium 账户。"}),`
`,(0,n.jsxs)(e.li,{children:["一个支持 Spotify 的播放",(0,n.jsx)(e.a,{href:"#selecting-output-source",children:"源"}),"设备。"]}),`
`,(0,n.jsx)(e.li,{children:"一个 Spotify 开发者应用程序。相关说明见下一步。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"创建-spotify-应用程序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-spotify-应用程序",children:"#"}),"创建 Spotify 应用程序"]}),`
`,(0,n.jsx)(e.p,{children:"为了让 Home Assistant 与 Spotify 通信，我们需要在 Spotify 开发者网站上创建一个应用程序。这将为您提供 Home Assistant 登录 Spotify 账户所需的 Spotify 应用程序凭据。"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`如果之前使用_过时的_凭据将 Spotify 集成到了您的 Home Assistant 中，可能需要使用
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/application_credentials/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/application_credentials.svg",alt:"Open Home Assistant Application Credentials dashboard in your Home Assistant instance."})})," 移除这些旧的 Spotify 账户凭据。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["登录 ",(0,n.jsx)(e.a,{href:"https://developer.spotify.com/dashboard",rel:"noopener noreferrer",target:"_blank",children:"Spotify 开发者仪表盘"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["选择右上角的 ",(0,n.jsx)(e.a,{href:"https://developer.spotify.com/dashboard/create",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.strong,{children:"Create app"})})," 按钮。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/spotify/create-spotify-application.png",alt:"Spotify Developer Dashboard"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"输入名称和描述；您可以随意使用任何您喜欢的名称和描述。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["将 ",(0,n.jsx)(e.em,{children:'"Redirect URI"'})," 设置为以下内容："]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["请复制并粘贴上面的确切 URL。您",(0,n.jsx)(e.strong,{children:"不需要"}),"更改它。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/spotify/create-spotify-application.png",alt:"Creating a Spotify Application"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"选择 Web API。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["勾选同意相关要求的复选框，然后点击 ",(0,n.jsx)(e.strong,{children:"Save"})," 按钮以确认创建应用程序。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["Spotify 现在会显示您刚创建的新应用程序。选择右上角的 ",(0,n.jsx)(e.strong,{children:"Settings"})," 按钮进行配置。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/spotify/edit-settings.png",alt:"Edit the Spotify Application settings"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在开始配置 Home Assistant 之前，我们需要获取 Home Assistant 所需的应用程序凭据。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"View client secret"})," 按钮以显示客户端密钥。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/spotify/show-client-secret.png",alt:"Show the client secret of the Spotify Application"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.em,{children:'"Client ID"'})," 和 ",(0,n.jsx)(e.em,{children:'"Client secret"'})," 是 Home Assistant 与 Spotify 通信所需的两项信息，也就是我们所说的：应用程序凭据。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/integrations/spotify/application-credentials.png",alt:"Get the application credentials from the Spotify Application"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant 中进行 Spotify 集成设置的过程中，您将需要 ",(0,n.jsx)(e.em,{children:'"Client ID"'})," 和 ",(0,n.jsx)(e.em,{children:'"Client secret"'}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"现在您可以继续下一章节，在 Home Assistant 中配置 Spotify 集成。"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,n.jsxs)(e.p,{children:["如果您的安装中没有 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"，您可以改用 ",(0,n.jsx)(e.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的 URL 相同。"]}),`
`,(0,n.jsxs)(e.p,{children:["内部示例：",(0,n.jsx)(e.code,{children:"http://192.168.0.2:8123/auth/external/callback"}),"、",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123/auth/external/callback"}),'。"']}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Spotify service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=spotify",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=spotify",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Spotify"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:`该集成 轮询 至少每 30 秒一次。
如果正在播放的曲目将在 30 秒内结束，集成会在曲目结束后再次轮询以更新状态。`}),`
`,(0,n.jsxs)(e.h2,{id:"使用多个-spotify-账户",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用多个-spotify-账户",children:"#"}),"使用多个 Spotify 账户"]}),`
`,(0,n.jsx)(e.p,{children:"此集成同时支持多个 Spotify 账户。您无需在 Spotify 开发者门户中创建另一个 Spotify 应用程序。多个 Spotify 账户可以关联到_同一个_ Spotify 应用程序。"}),`
`,(0,n.jsxs)(e.p,{children:["您必须将这些账户添加到 Spotify 开发者门户中您应用程序的 ",(0,n.jsx)(e.strong,{children:"User Management"})," 部分。"]}),`
`,(0,n.jsxs)(e.p,{children:["要将其他 Spotify 账户添加到 Home Assistant，请前往 Spotify 网站，退出登录，然后仅重复",(0,n.jsx)(e.a,{href:"#configuration",children:"配置"}),"部分中的步骤。"]}),`
`,(0,n.jsxs)(e.h2,{id:"选择输出源",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择输出源",children:"#"}),"选择输出源"]}),`
`,(0,n.jsxs)(e.p,{children:["要播放媒体，Spotify 首先需要选择一个用于音频输出的设备，即 ",(0,n.jsx)(e.code,{children:"source"}),"。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example code to select an AV receiver as the output device"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.spotify"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  source"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Denon AVR-X2000"'})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["Spotify API 无法向其尚未知晓的设备发起播放。可用设备的源列表可以在 Spotify 媒体播放器控制的 Details 部分以及 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 中的 ",(0,n.jsx)(e.code,{children:"source_list"})," 属性中找到。"]}),`
`,(0,n.jsxs)(e.h2,{id:"播放-spotify-播放列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放-spotify-播放列表",children:"#"}),"播放 Spotify 播放列表"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以使用 ",(0,n.jsx)(e.code,{children:'"media_content_type": "playlist"'}),` 向 Spotify 发送播放列表，它是
`,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/media_player/index.html#action-play-media",children:"media_player.play_media"})," 动作的一部分，例如："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example script to play playlist"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  play_jazz_guitar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    sequence"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.spotify"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://open.spotify.com/playlist/5xddIVAtLrZKtt4YGLM1SQ?si=YcvRqaKNTxOi043Qn4LYkg"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" playlist"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"media_content_id"}),' 值可以从 Spotify 桌面应用中获取：点击专辑封面图片旁边的更多选项（"..."），选择 "Share"，然后选择 "Copy Spotify URI" 或 "Copy Playlist Link"（在 Spotify 手机和网络应用中也可用）。或者，也可以为 ',(0,n.jsx)(e.code,{children:"media_content_id"})," 提供 Spotify URI 字符串（例如 ",(0,n.jsx)(e.code,{children:"spotify:playlist:5xddIVAtLrZKtt4YGLM1SQ"}),"）。"]}),`
`,(0,n.jsxs)(e.h2,{id:"不支持的设备",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Sonos"}),"：虽然 Sonos 是 Spotify Connect 设备，但官方 Spotify API 不支持它。一种在 Spotify 中使用 Sonos 播放器的变通方法是通过 ",(0,n.jsx)(e.a,{href:"https://www.music-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Music Assistant"})," 使用 ",(0,n.jsx)(e.code,{children:"music_assistant.play_media"})," 动作。Music Assistant 会创建另一个以原 media_player 命名的 media_player 实体，您可以用它来播放 Spotify 的内容。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fspotify.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"创建-spotify-应用程序",text:"创建 Spotify 应用程序",depth:3},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"使用多个-spotify-账户",text:"使用多个 Spotify 账户",depth:2},{id:"选择输出源",text:"选择输出源",depth:2},{id:"播放-spotify-播放列表",text:"播放 Spotify 播放列表",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Spotify",headingTitle:"",frontmatter:{title:"Spotify",ha_release:.43,ha_domain:"spotify",ha_integration_type:"service",ha_category:["Music & radio services"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@frenck","@joostlek"],ha_platforms:["diagnostics","media_player"],description:"将 Spotify 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Spotify 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);