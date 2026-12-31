"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vt"],{bV(e,s,n){n.N(s);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...r.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"plex-media-server",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#plex-media-server",children:"#"}),"Plex Media Server"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Plex Media Server"})," 集成 允许您将 Home Assistant 连接到 ",(0,i.jsx)(s.a,{href:"https://plex.tv",rel:"noopener noreferrer",target:"_blank",children:"Plex Media Server"}),"。配置完成后，正在播放的 ",(0,i.jsx)(s.a,{href:"https://www.plex.tv/apps-devices/",rel:"noopener noreferrer",target:"_blank",children:"Plex 客户端"})," 会作为",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html",children:"媒体播放器"}),"显示，并通过 Home Assistant 中的",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/sensor/index.html",children:"传感器"}),"报告播放状态和媒体库大小。媒体播放器允许您控制媒体播放并查看当前正在播放的项目。"]}),`
`,(0,i.jsxs)(s.p,{children:["在关联的 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/sonos/index.html",children:"Sonos"})," 扬声器上直接播放音乐的支持，请参见 ",(0,i.jsx)(s.a,{href:"#sonos-playback",children:"Sonos 播放"})," 部分。"]}),`
`,(0,i.jsx)(s.p,{children:"目前 Home Assistant 支持以下设备类型："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#button",children:"按钮"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#update",children:"更新"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#media-player",children:"媒体播放器"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果 Plex 服务器已通过",(0,i.jsx)(s.a,{href:"https://plex.tv/claim",rel:"noopener noreferrer",target:"_blank",children:"认领界面"}),"被某个 Plex 账户认领，Home Assistant 将需要身份验证才能连接。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Plex Media Server service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=plex",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=plex",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"Plex Media Server"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在设置过程中，您需要以服务器管理员身份登录。该集成会检查连接到您的 Plex 服务器的所有可能方式，即本地或公共地址、HTTP 或 HTTPS、通过 IP 或使用 ",(0,i.jsx)(s.code,{children:"plex.direct"})," 的子域名，或者在所有其他方法都失败时使用 Plex 中继。集成会优先选择本地而非公共、安全而非不安全，按此顺序。所选地址显示在集成页面的 Plex 卡片上。"]}),`
`,(0,i.jsxs)(s.p,{children:["如果您的路由器启用了 DNS 重绑定保护，连接到本地 ",(0,i.jsx)(s.code,{children:"plex.direct"})," 主机名可能会失败（参见 ",(0,i.jsx)(s.a,{href:"https://support.plex.tv/articles/206225077-how-to-use-secure-server-connections/#dnsrebinding",rel:"noopener noreferrer",target:"_blank",children:"Plex 文档"}),"）。为避免此问题，请按照文档链接中的说明配置路由器，允许对 ",(0,i.jsx)(s.code,{children:"plex.direct"})," 进行 DNS 重绑定。"]}),`
`,(0,i.jsxs)(s.h3,{id:"集成选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成选项",children:"#"}),"集成选项"]}),`
`,(0,i.jsxs)(s.p,{children:["提供了多个选项来调整 ",(0,i.jsx)(s.code,{children:"media_player"})," 实体的行为。可以在集成页面的 ",(0,i.jsx)(s.strong,{children:"Plex"})," > ",(0,i.jsx)(s.strong,{children:"选项"})," 中进行更改。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"使用剧集图片"}),"：显示电视剧集图片而不是电视节目图片。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"受监控的用户"}),"：有权访问 Plex 服务器的账户列表。只有选中的用户才会创建 ",(0,i.jsx)(s.code,{children:"media_player"})," 实体。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"忽略新的受管/共享用户"}),"：启用后将忽略被授予服务器访问权限的新 Plex 账户。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"忽略 Plex Web 客户端"}),"：不为 Plex Web 客户端创建 ",(0,i.jsx)(s.code,{children:"media_player"})," 实体。"]}),`
`,(0,i.jsxs)(s.h3,{id:"手动配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动配置",children:"#"}),"手动配置"]}),`
`,(0,i.jsx)(s.p,{children:"或者，您可以在配置 Plex 集成时选择“手动配置 Plex 服务器”来手动配置 Plex 服务器连接。这将允许您指定服务器连接选项，这些选项将在设置完成前进行验证。可用选项如下所述："}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"主机"}),"：您的 Plex 服务器的 IP 地址或主机名。如果提供了“Token”则为可选。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"端口"}),"：您的 Plex 服务器的端口。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"使用 SSL"}),"：使用 HTTPS 连接到 Plex 服务器。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"验证 SSL 证书"}),"：验证您的 Plex 服务器的 SSL 证书。在使用 IP 连接或使用自签名证书时可能会用到。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"Token"}),"：您的 Plex 服务器的有效授权令牌。如果在不提供“主机”的情况下提供，将从 Plex 获取连接 URL。"]}),`
`,(0,i.jsxs)(s.h2,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(s.p,{children:"活动传感器提供当前正在从 Plex 服务器观看媒体的用户数量。选择该传感器可查看活动用户和媒体流的详细信息。"}),`
`,(0,i.jsx)(s.p,{children:"媒体库传感器显示每个媒体库中的项目数量。根据媒体库的内容，传感器会在其属性中显示额外的详细信息。例如，电视节目的媒体库传感器将表示媒体库中剧集的总数，其属性还会报告所包含的节目数和季数。每个媒体库传感器还会提供最后添加的媒体项目（电影、专辑或剧集）以及显示其添加时间的时间戳。"}),`
`,(0,i.jsx)(s.p,{children:"除了项目数量外，每个媒体库传感器还会提供最后添加的媒体项目（电影、专辑或剧集）以及显示其添加时间的时间戳。"}),`
`,(0,i.jsxs)(s.h3,{id:"自动化添加新媒体时通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化添加新媒体时通知",children:"#"}),"自动化：添加新媒体时通知"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以使用媒体库传感器上的 ",(0,i.jsx)(s.code,{children:"last_added_item"})," 属性，在添加新媒体时通知您。"]}),`
`,(0,i.jsx)(s.p,{children:"要在 UI 中创建此自动化："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加三个 ",(0,i.jsx)(s.strong,{children:"状态改变"}),` 触发器：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：电影媒体库传感器，例如 ",(0,i.jsx)(s.code,{children:"sensor.plex_library_movies"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：音乐媒体库传感器，例如 ",(0,i.jsx)(s.code,{children:"sensor.plex_library_music"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"实体"}),"：电视节目媒体库传感器，例如 ",(0,i.jsx)(s.code,{children:"sensor.plex_library_tv_shows"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"发送通知消息"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：我的设备（",(0,i.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"输入通知标题和消息。"}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"新媒体通知的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when Plex adds new media"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.plex_library_movies"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      id: movie"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.plex_library_music"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      id: album"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.plex_library_tv_shows"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      id: episode"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "New {{ trigger.id }} added"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "{{ trigger.to_state.attributes.last_added_item }}"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
媒体库传感器`,(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，但可以在 Plex 集成页面上启用。启用传感器后，您可能需要向媒体库添加一个新项目，最后添加的媒体属性才会被填充。"]})}),`
`,(0,i.jsxs)(s.h2,{id:"按钮",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"button.scan_clients"})," 实体可用于发现新的可控制的 Plex 客户端。在控制 Plex 客户端应用程序的脚本或自动化中，如果底层设备必须先打开，则可能需要此功能。此按钮优于旧版的 ",(0,i.jsx)(s.code,{children:"plex.scan_for_clients"})," 动作。"]}),`
`,(0,i.jsxs)(s.h3,{id:"脚本在电视上播放-plex",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本在电视上播放-plex",children:"#"}),"脚本：在电视上播放 Plex"]}),`
`,(0,i.jsx)(s.p,{children:"您可以在脚本中使用扫描客户端按钮，该脚本会在电视上打开 Plex，扫描 Plex 客户端，然后开始播放。"}),`
`,(0,i.jsx)(s.p,{children:"要在 UI 中创建此脚本："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/scripts/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/scripts.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"创建脚本"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["为您的电视媒体播放器添加一个 ",(0,i.jsx)(s.strong,{children:"选择媒体播放器源"})," 动作，并选择 ",(0,i.jsx)(s.strong,{children:"Plex"})," 作为源。"]}),`
`,(0,i.jsx)(s.li,{children:"添加一个等待，直到电视媒体播放器打开。"}),`
`,(0,i.jsxs)(s.li,{children:["为 Plex 扫描客户端按钮添加一个 ",(0,i.jsx)(s.strong,{children:"按下按钮"}),` 动作。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：扫描客户端 Plex（",(0,i.jsx)(s.code,{children:"button.scan_clients_plex"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:"添加一个等待模板，检查 Plex 媒体播放器是否可用。"}),`
`,(0,i.jsxs)(s.li,{children:["为 Plex 媒体播放器添加一个 ",(0,i.jsx)(s.strong,{children:"播放指定媒体"}),` 动作。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Plex 智能电视（",(0,i.jsx)(s.code,{children:"media_player.plex_smart_tv"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"在电视上播放 Plex 的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"script"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  play_plex_on_tv:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    sequence:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: media_player.select_source"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: media_player.smart_tv"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          source: "Plex"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - wait_for_trigger:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            entity_id: media_player.smart_tv"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        timeout:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          seconds: 10"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: button.press"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: button.scan_clients_plex"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - wait_template: >-"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ not is_state('media_player.plex_smart_tv', 'unavailable') }}"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        timeout: "00:00:10"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        continue_on_timeout: false"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: media_player.plex_smart_tv"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'            {"library_name": "Movies", "title": "Zoolander"}'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          media_content_type: movie"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,i.jsx)(s.p,{children:"Plex Media Server 新版本的发布通知通过更新实体显示。并提供详细的发布说明。"}),`
`,(0,i.jsx)(s.p,{children:"对于某些安装类型（例如 Windows 和某些 NAS 设备），可以触发 Plex Media Server 的自动升级。"}),`
`,(0,i.jsxs)(s.h2,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"Plex 媒体播放器平台将为每个已连接的客户端设备创建媒体播放器实体。这些实体将显示媒体信息、播放进度和播放控制（如果流媒体设备支持）。"}),`
`,(0,i.jsxs)(s.p,{children:["默认情况下，Plex 集成将为 Plex 服务器上的所有本地、受管和共享用户创建媒体播放器实体。要自定义要监控的用户或客户端类型，请调整",(0,i.jsx)(s.a,{href:"#integration-options",children:"集成选项"}),"下描述的“",(0,i.jsx)(s.em,{children:"受监控的用户"}),"”、“",(0,i.jsx)(s.em,{children:"忽略新的受管/共享用户"}),"”和“",(0,i.jsx)(s.em,{children:"忽略 Plex Web 客户端"}),"”选项。"]}),`
`,(0,i.jsxs)(s.h3,{id:"在自动化中播放-plex-媒体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中播放-plex-媒体",children:"#"}),"在自动化中播放 Plex 媒体"]}),`
`,(0,i.jsxs)(s.p,{children:["要播放 Plex 服务器上托管的媒体，请使用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,i.jsx)(s.strong,{children:"播放指定媒体"})}),"动作，并选择您的 Plex 媒体播放器作为目标。您可以播放音乐、播放列表、电视剧集、电影以及来自 Plex 媒体库的搜索结果。"]}),`
`,(0,i.jsx)(s.p,{children:"要在自动化或脚本中使用此动作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(s.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器。它们在被其他东西调用时运行。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(s.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择您要控制的内容。在 ",(0,i.jsx)(s.strong,{children:"按目标"})," 下，选择 Plex 媒体播放器。"]}),`
`,(0,i.jsxs)(s.li,{children:["从该目标显示的动作中，选择 ",(0,i.jsx)(s.strong,{children:"播放指定媒体"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["从媒体浏览器中选择媒体，或输入 ",(0,i.jsx)(s.strong,{children:"媒体内容 ID"})," 和 ",(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"media_content_id"})," 值可以是一个标识要播放的 Plex 媒体的 JSON 载荷。该载荷可以包含以下常用搜索参数："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"library_name"}),"：要搜索的 Plex 媒体库。大多数搜索都需要。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"shuffle"}),"：打乱媒体的播放顺序。使用 ",(0,i.jsx)(s.code,{children:"true"})," 启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"resume"}),"：如果可用，从上次部分观看的位置恢复播放。否则，从头开始播放。对于电视节目，播放从 Plex 中该节目的 On Deck 剧集开始。这是您正在观看的剧集，位于您停止的位置，或者是下一个未观看的剧集。如果该节目没有 On Deck 剧集，则从第一集开始播放。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"offset"}),"：以秒为单位的播放起始位置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"allow_multiple"}),"：允许搜索中的多个匹配项，并将所有找到的项目加入播放队列。使用 ",(0,i.jsx)(s.code,{children:"true"})," 启用。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"username"}),"：要使用的本地 Plex 用户账户。仅当 Plex 服务器有多个用户且您想为特定用户播放媒体时才需要。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"continuous"}),"：自动播放该系列的下一集。使用 ",(0,i.jsx)(s.code,{children:"true"})," 启用。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["搜索会尝试根据搜索中最具体的媒体类型来查找媒体类型。例如，使用 ",(0,i.jsx)(s.code,{children:"artist.title"})," 和 ",(0,i.jsx)(s.code,{children:"album.year"})," 的搜索会查找该艺术家在那一年发行的专辑。如果您添加 ",(0,i.jsx)(s.code,{children:"track.title"}),"，搜索则会查找曲目。要直接选择媒体类型，请添加 ",(0,i.jsx)(s.code,{children:"libtype"}),"，其值可以是：",(0,i.jsx)(s.code,{children:"movie"}),"、",(0,i.jsx)(s.code,{children:"episode"}),"、",(0,i.jsx)(s.code,{children:"season"}),"、",(0,i.jsx)(s.code,{children:"show"}),"、",(0,i.jsx)(s.code,{children:"track"}),"、",(0,i.jsx)(s.code,{children:"album"})," 或 ",(0,i.jsx)(s.code,{children:"artist"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于音乐，JSON 载荷可以包含 ",(0,i.jsx)(s.code,{children:"artist_name"}),"、",(0,i.jsx)(s.code,{children:"artist.title"}),"、",(0,i.jsx)(s.code,{children:"album_name"}),"、",(0,i.jsx)(s.code,{children:"album.title"}),"、",(0,i.jsx)(s.code,{children:"track_name"}),"、",(0,i.jsx)(s.code,{children:"track.title"}),"、",(0,i.jsx)(s.code,{children:"track_number"})," 和 ",(0,i.jsx)(s.code,{children:"track.index"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于播放列表，JSON 载荷可以包含 ",(0,i.jsx)(s.code,{children:"playlist_name"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于电视剧集，JSON 载荷可以包含 ",(0,i.jsx)(s.code,{children:"show_name"}),"、",(0,i.jsx)(s.code,{children:"show.title"}),"、",(0,i.jsx)(s.code,{children:"season_number"}),"、",(0,i.jsx)(s.code,{children:"season.index"}),"、",(0,i.jsx)(s.code,{children:"episode_number"})," 和 ",(0,i.jsx)(s.code,{children:"episode.index"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于电影，JSON 载荷可以包含 ",(0,i.jsx)(s.code,{children:"title"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["对于更具体的搜索，JSON 载荷还可以包含 Plex 支持的过滤器，例如 ",(0,i.jsx)(s.code,{children:"actor"}),"、",(0,i.jsx)(s.code,{children:"collection"}),"、",(0,i.jsx)(s.code,{children:"contentRating"}),"、",(0,i.jsx)(s.code,{children:"decade"}),"、",(0,i.jsx)(s.code,{children:"director"}),"、",(0,i.jsx)(s.code,{children:"genre"}),"、",(0,i.jsx)(s.code,{children:"resolution"}),"、",(0,i.jsx)(s.code,{children:"sort"}),"、",(0,i.jsx)(s.code,{children:"unwatched"})," 和 ",(0,i.jsx)(s.code,{children:"year"}),"。某些搜索可能需要 ",(0,i.jsx)(s.code,{children:"maxresults"})," 来将结果限制为单个项目。"]}),`
`,(0,i.jsxs)(s.p,{children:["更多搜索参数可在 ",(0,i.jsxs)(s.a,{href:"https://python-plexapi.readthedocs.io/en/latest/modules/library.html#plexapi.library.LibrarySection.search",rel:"noopener noreferrer",target:"_blank",children:[(0,i.jsx)(s.code,{children:"plexapi"})," 库文档"]}),"中找到。"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(s.p,{children:[`
必须使用令牌配置集成，播放命令才能生效。如果您使用 Plex 服务器的 `,(0,i.jsx)(s.strong,{children:"List of IP addresses and networks that are allowed without auth"})," 选项，请在该选项临时禁用的情况下配置集成。"]})}),`
`,(0,i.jsxs)(s.h4,{id:"动作从-plex-媒体库播放电影",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作从-plex-媒体库播放电影",children:"#"}),"动作：从 Plex 媒体库播放电影"]}),`
`,(0,i.jsx)(s.p,{children:"此示例在 Plex 媒体播放器上播放 Plex 媒体库中的一部电影。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Plex 播放器（",(0,i.jsx)(s.code,{children:"media_player.plex_player"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"：movie"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容 ID"}),"：",(0,i.jsx)(s.code,{children:'{"library_name": "Movies", "title": "Blade"}'})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"从 Plex 媒体库播放电影的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.plex_player"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: movie"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      {"library_name": "Movies", "title": "Blade"}'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"动作从-plex-媒体库播放随机电视剧集",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作从-plex-媒体库播放随机电视剧集",children:"#"}),"动作：从 Plex 媒体库播放随机电视剧集"]}),`
`,(0,i.jsx)(s.p,{children:"此示例在 Plex 媒体播放器上播放 Plex 媒体库中的一个随机电视剧集。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Plex 播放器（",(0,i.jsx)(s.code,{children:"media_player.plex_player"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"：episode"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容 ID"}),"：包含 ",(0,i.jsx)(s.code,{children:"library_name"}),"、",(0,i.jsx)(s.code,{children:"show_name"})," 和 ",(0,i.jsx)(s.code,{children:"shuffle"})," 的 JSON 载荷"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"播放随机电视剧集的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.plex_player"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: episode"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "library_name": "Kids TV",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "show_name": "Sesame Street",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "shuffle": true'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      }"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"动作从-plex-合集播放最早的未观看电影",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作从-plex-合集播放最早的未观看电影",children:"#"}),"动作：从 Plex 合集播放最早的未观看电影"]}),`
`,(0,i.jsx)(s.p,{children:"此示例在 Plex 媒体播放器上播放 Plex 合集中最早的未观看电影。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Plex 播放器（",(0,i.jsx)(s.code,{children:"media_player.plex_player"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"：movie"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容 ID"}),"：包含 ",(0,i.jsx)(s.code,{children:"library_name"}),"、",(0,i.jsx)(s.code,{children:"collection"}),"、",(0,i.jsx)(s.code,{children:"unwatched"}),"、",(0,i.jsx)(s.code,{children:"sort"})," 和 ",(0,i.jsx)(s.code,{children:"maxresults"})," 的 JSON 载荷"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"播放最早的未观看电影的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.plex_player"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: movie"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "library_name": "Movies",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "collection": "Back to the Future",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "unwatched": true,'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "sort": "year:asc",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "maxresults": 1'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      }"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"兼容性",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#兼容性",children:"#"}),"兼容性"]}),`





































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"客户端"}),(0,i.jsx)(s.th,{children:"限制"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"远程客户端"}),(0,i.jsx)(s.td,{children:"控制不可用"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Apple TV"}),(0,i.jsx)(s.td,{children:"无"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"iOS"}),(0,i.jsx)(s.td,{children:"无"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"NVidia Shield"}),(0,i.jsx)(s.td,{children:"无"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Plexamp"}),(0,i.jsx)(s.td,{children:"无（仅音乐播放）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Plex Desktop & Web"}),(0,i.jsx)(s.td,{children:"控制不可用（截至 2022 年 6 月）"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"Plex HTPC"}),(0,i.jsx)(s.td,{children:"无"})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"sonos-播放",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sonos-播放",children:"#"}),"Sonos 播放"]}),`
`,(0,i.jsx)(s.p,{children:"要将 Plex 音乐直接播放到 Sonos 扬声器，必须满足以下要求："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"您的 Plex 服务器已启用远程访问。"}),`
`,(0,i.jsxs)(s.li,{children:["Sonos 扬声器已链接到您的 Plex 账户。有关设置说明，请参阅",(0,i.jsx)(s.a,{href:"https://support.plex.tv/articles/control-sonos-playback-with-a-plex-app/",rel:"noopener noreferrer",target:"_blank",children:"使用 Plex 应用控制 Sonos 播放"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["已配置 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/sonos/index.html",children:"Sonos"})," 集成。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["调用",(0,i.jsx)(s.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:"播放指定媒体"}),"动作，使用 Sonos 集成设备的 ",(0,i.jsx)(s.code,{children:"entity_id"}),"，并将 ",(0,i.jsx)(s.code,{children:"media_content_type"})," 以 ",(0,i.jsx)(s.code,{children:"plex://"})," 为前缀。有效的 ",(0,i.jsx)(s.code,{children:"media_content_type"})," 值为 ",(0,i.jsx)(s.code,{children:"music"})," 和 ",(0,i.jsx)(s.code,{children:"playlist"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"动作在-sonos-扬声器上播放-plex-曲目",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作在-sonos-扬声器上播放-plex-曲目",children:"#"}),"动作：在 Sonos 扬声器上播放 Plex 曲目"]}),`
`,(0,i.jsx)(s.p,{children:"此示例直接在 Sonos 扬声器上播放一首曲目。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Sonos 扬声器（",(0,i.jsx)(s.code,{children:"media_player.sonos_speaker"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"：",(0,i.jsx)(s.code,{children:"plex://music"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容 ID"}),"：包含 ",(0,i.jsx)(s.code,{children:"library_name"}),"、",(0,i.jsx)(s.code,{children:"artist_name"}),"、",(0,i.jsx)(s.code,{children:"album_name"})," 和 ",(0,i.jsx)(s.code,{children:"track_name"})," 的 JSON 载荷"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"在 Sonos 上播放 Plex 曲目的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.sonos_speaker"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: plex://music"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "library_name": "Music",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "artist_name": "Adele",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "album_name": "25",'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        "track_name": "Hello"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      }"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"动作在-sonos-扬声器上播放-plex-播放列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作在-sonos-扬声器上播放-plex-播放列表",children:"#"}),"动作：在 Sonos 扬声器上播放 Plex 播放列表"]}),`
`,(0,i.jsx)(s.p,{children:"此示例直接在 Sonos 扬声器上播放一个 Plex 播放列表。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"动作"}),`：播放指定媒体
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"目标"}),"：Sonos 扬声器（",(0,i.jsx)(s.code,{children:"media_player.sonos_speaker"}),"）"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容类型"}),"：",(0,i.jsx)(s.code,{children:"plex://playlist"})]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"媒体内容 ID"}),"：",(0,i.jsx)(s.code,{children:'{"playlist_name": "Party Mix"}'})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"在 Sonos 上播放 Plex 播放列表的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.sonos_speaker"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: plex://playlist"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_id: >"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      {"playlist_name": "Party Mix"}'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"动作列表",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"注意事项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#注意事项",children:"#"}),"注意事项"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Plex 集成支持多个 Plex 服务器。可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 下配置其他连接。"]}),`
`,(0,i.jsx)(s.li,{children:"电影必须位于 Plex 媒体库的“Movies”部分下，才能正确显示“正在播放”状态。"}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fplex.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"集成选项",text:"集成选项",depth:3},{id:"手动配置",text:"手动配置",depth:3},{id:"传感器",text:"传感器",depth:2},{id:"自动化添加新媒体时通知",text:"自动化：添加新媒体时通知",depth:3},{id:"按钮",text:"按钮",depth:2},{id:"脚本在电视上播放-plex",text:"脚本：在电视上播放 Plex",depth:3},{id:"更新",text:"更新",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:2},{id:"在自动化中播放-plex-媒体",text:"在自动化中播放 Plex 媒体",depth:3},{id:"动作从-plex-媒体库播放电影",text:"动作：从 Plex 媒体库播放电影",depth:4},{id:"动作从-plex-媒体库播放随机电视剧集",text:"动作：从 Plex 媒体库播放随机电视剧集",depth:4},{id:"动作从-plex-合集播放最早的未观看电影",text:"动作：从 Plex 合集播放最早的未观看电影",depth:4},{id:"兼容性",text:"兼容性",depth:3},{id:"sonos-播放",text:"Sonos 播放",depth:2},{id:"动作在-sonos-扬声器上播放-plex-曲目",text:"动作：在 Sonos 扬声器上播放 Plex 曲目",depth:3},{id:"动作在-sonos-扬声器上播放-plex-播放列表",text:"动作：在 Sonos 扬声器上播放 Plex 播放列表",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"注意事项",text:"注意事项",depth:2}],title:"Plex Media Server",headingTitle:"Plex Media Server",frontmatter:{title:"Plex Media Server",featured:!0,ha_release:"0.7.4",ha_domain:"plex",ha_integration_type:"service",ha_category:["TV & streaming"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@jjlawren"],ha_platforms:["button","diagnostics","media_player","sensor","update"],description:"将 Plex 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Plex 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);