"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[57],{YQf(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",abbr:"abbr",br:"br",code:"code",details:"details",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Apple TV"})," 集成 集成允许您控制 Apple TV（任何一代）。"]}),`
`,(0,n.jsx)(s.p,{children:"目前支持 Apple TV 设备中的以下实体（entity）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#media-player",children:"媒体播放器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"#remote",children:"遥控器"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#keyboard",children:"键盘"})," ",(0,n.jsx)(s.code,{children:"binary_sensor"})," 和文本输入操作"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Apple TV device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=apple_tv",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=apple_tv",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Apple TV"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["If Home Assistant asks for a pairing PIN but none appears on your TV, see the ",(0,n.jsx)(s.a,{href:"#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen",children:"PIN troubleshooting steps"}),"."]}),`
`,(0,n.jsxs)(s.h2,{id:"media-player",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media-player",children:"#"}),"Media player"]}),`
`,(0,n.jsx)(s.p,{children:`Apple TV 媒体播放器平台会为网络上发现的每台 Apple TV 创建一个媒体播放器实体。
该实体会显示当前运行的应用和播放控制。`}),`
`,(0,n.jsxs)(s.h3,{id:"启动应用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动应用",children:"#"}),"启动应用"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用 ",(0,n.jsx)(s.code,{children:"media_player.select_source"})," 操作启动应用，也可以使用媒体浏览器中的“应用”文件夹。"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 操作，您还可以使用 ",(0,n.jsx)(s.code,{children:"Deep Links"}),"（深层链接）在应用中启动特定内容。"]}),`
`,(0,n.jsxs)(s.p,{children:["一些热门应用的 ",(0,n.jsx)(s.code,{children:"Deep Links"})," 示例："]}),`

























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"应用"}),(0,n.jsx)(s.th,{children:"URL"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"YouTube"}),(0,n.jsx)(s.td,{children:"youtube://watch/dQw4w9WgXcQ"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Netflix"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://www.netflix.com/title/80234304",rel:"noopener noreferrer",target:"_blank",children:"https://www.netflix.com/title/80234304"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Disney+"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://www.disneyplus.com/series/the-beatles-get-back/7DcWEeWVqrkE",rel:"noopener noreferrer",target:"_blank",children:"https://www.disneyplus.com/series/the-beatles-get-back/7DcWEeWVqrkE"})})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"Apple TV+"}),(0,n.jsx)(s.td,{children:(0,n.jsx)(s.a,{href:"https://tv.apple.com/show/severance/umc.cmc.1srk2goyh2q2zdxcx605w8vtx",rel:"noopener noreferrer",target:"_blank",children:"https://tv.apple.com/show/severance/umc.cmc.1srk2goyh2q2zdxcx605w8vtx"})})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["查找有用的 ",(0,n.jsx)(s.code,{children:"Deep Links"}),` 最简单的方法是使用 iOS 或 macOS 版应用中的“分享”功能。分享面板通常会有“拷贝”或“拷贝链接”功能。对于有网页版的应用，从浏览器复制的链接通常也可以使用。如果开发者维护着独立的 iOS 和 tvOS 应用，此类链接可能无法使用。有关发现应用所支持链接的更多方法，请参阅
`,(0,n.jsx)(s.a,{href:"https://pyatv.dev/development/apps/#app-deep-links",rel:"noopener noreferrer",target:"_blank",children:"pyatv 文档"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Open the Netflix app at a specific title"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" url"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://www.netflix.com/title/80234304"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room_apple_tv"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Open a specific YouTube video:"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" url"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" youtube://watch/dQw4w9WgXcQ"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room_apple_tv"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"遥控器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,n.jsx)(s.p,{children:`Apple TV 遥控器平台会为 Home Assistant 实例中配置的每台 Apple TV 自动创建一个遥控器（Remote）实体。
这些实体允许您打开/关闭设备以及发送控制命令。`}),`
`,(0,n.jsx)(s.p,{children:"目前支持以下命令："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"wakeup"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"suspend"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"home"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"top_menu"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"menu"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"control_center"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"turn_on"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"turn_off"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"select"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"play"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"pause"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"up"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"down"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"left"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"right"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"volume_up"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"volume_down"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"previous"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"next"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"skip_backward"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.code,{children:"skip_forward"})}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"注意："})," 并非所有 Apple TV 版本都支持所有命令。"]}),`
`,(0,n.jsxs)(s.h3,{id:"操作-send_command",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作-send_command",children:"#"}),"操作 ",(0,n.jsx)(s.code,{children:"send_command"})]}),`



































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsxs)(s.th,{children:["服务数据",(0,n.jsx)(s.br,{}),"属性"]}),(0,n.jsx)(s.th,{children:"可选"}),(0,n.jsx)(s.th,{children:"描述"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"entity_id"})}),(0,n.jsx)(s.td,{children:"否"}),(0,n.jsxs)(s.td,{children:["Apple TV 的 ",(0,n.jsx)(s.code,{children:"entity_id"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"command"})}),(0,n.jsx)(s.td,{children:"否"}),(0,n.jsx)(s.td,{children:"要发送的命令或命令列表"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"num_repeats"})}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsx)(s.td,{children:"命令重复的次数"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"delay_secs"})}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsxs)(s.td,{children:["两次发送之间的间隔（秒）",(0,n.jsx)(s.br,{})," 这是一个 ",(0,n.jsx)(s.code,{children:"float"})," 值，例如 1、1.2 等。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"hold_secs"})}),(0,n.jsx)(s.td,{children:"是"}),(0,n.jsxs)(s.td,{children:["按住按钮的秒数。",(0,n.jsx)(s.br,{})," 这是一个 ",(0,n.jsx)(s.code,{children:"float"})," 值，但请使用 0 表示不按住，使用 1 表示按住按钮。"]})]})]})]}),`
`,(0,n.jsxs)(s.h3,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"创建一个脚本，根据应用图标在主屏幕上的固定位置来启动 Netflix 应用："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"lounge_appletv_netflix"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Select Netflix"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.lounge_appletv"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        delay_secs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.5"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"top_menu"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"home"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"right"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"select"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"使用快捷操作菜单让 Apple TV 进入睡眠并关闭媒体播放器的脚本："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"apple_tv_sleep"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Make the Apple TV sleep"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.lounge_appletv"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        command"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"suspend"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_off"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.lounge_appletv"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["发送 3 个 ",(0,n.jsx)(s.code,{children:"left"})," 命令，每个命令之间有延迟："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.apple_tv"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  num_repeats"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  delay_secs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2.5"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"left"})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"键盘",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#键盘",children:"#"}),"键盘"]}),`
`,(0,n.jsx)(s.p,{children:"Apple TV 遥控器平台会为 Home Assistant 实例中配置的每台 Apple TV 自动创建一个二进制传感器（Binary sensor）实体，用于确定屏幕键盘是否处于活动状态。"}),`
`,(0,n.jsxs)(s.h3,{id:"示例-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例-1",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"创建一个自动化，在屏幕键盘被激活时清除搜索文本："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Always start with clear Apple TV search text"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.my_apple_tv_keyboard_focused"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" apple_tv.clear_keyboard_text"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      config_entry_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CONFIG_ENTRY_ID"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["有三个操作可用于向焦点所在的输入框发送文本：",(0,n.jsx)(s.a,{href:"/home-assistant/actions/apple_tv.set_keyboard_text/index.html",children:"设置键盘文本"}),"、",(0,n.jsx)(s.a,{href:"/home-assistant/actions/apple_tv.append_keyboard_text/index.html",children:"追加键盘文本"})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/apple_tv.clear_keyboard_text/index.html",children:"清除键盘文本"}),"。它们要求键盘当前在设备上处于焦点状态。"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"config_entry_id"})," 可以在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," > ",(0,n.jsx)(s.strong,{children:"Apple TV"})," > 您的设备下找到。它是查看设备页面时 URL 的最后一部分。"]}),`
`,(0,n.jsxs)(s.h3,{id:"示例-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例-2",children:"#"}),"示例"]}),`
`,(0,n.jsx)(s.p,{children:"当键盘出现时输入搜索查询："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Search for a show on Apple TV"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.my_apple_tv_keyboard_focused"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" apple_tv.set_keyboard_text"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      config_entry_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_CONFIG_ENTRY_ID"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Severance"'})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"常见问题",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#常见问题",children:"#"}),"常见问题"]}),`
`,(0,n.jsxs)(s.h3,{id:"我在前端按下开关时apple-tv-没有打开关闭",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我在前端按下开关时apple-tv-没有打开关闭",children:"#"}),"我在前端按下开/关时，Apple TV 没有打开/关闭"]}),`
`,(0,n.jsx)(s.p,{children:"这是正常的；它只会切换 Home Assistant 中的电源状态。请参阅上面的示例来使用快捷操作菜单。这适用于运行 tvOS 14.0 或更高版本的 Apple TV。"}),`
`,(0,n.jsxs)(s.h3,{id:"是否可以在不与设备交互的情况下查看设备是否已开启",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#是否可以在不与设备交互的情况下查看设备是否已开启",children:"#"}),"是否可以在不与设备交互的情况下查看设备是否已开启"]}),`
`,(0,n.jsx)(s.p,{children:"不可以"}),`
`,(0,n.jsxs)(s.h3,{id:"添加新设备时要求输入-pin-码但屏幕上没有显示",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加新设备时要求输入-pin-码但屏幕上没有显示",children:"#"}),"添加新设备时要求输入 PIN 码，但屏幕上没有显示"]}),`
`,(0,n.jsx)(s.p,{children:"This can happen when pairing the AirPlay protocol if the Apple TV is asleep, AirPlay is turned off, or the AirPlay access settings are too restrictive. Do the following:"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"Wake the Apple TV and make sure your TV is turned on and switched to the Apple TV input so the on-screen PIN prompt can appear."}),`
`,(0,n.jsxs)(s.li,{children:["On your Apple TV, go to ",(0,n.jsx)(s.strong,{children:"Settings"})," > ",(0,n.jsx)(s.strong,{children:"AirPlay and HomeKit"}),", make sure ",(0,n.jsx)(s.strong,{children:"AirPlay"})," is turned on, and set ",(0,n.jsx)(s.strong,{children:"Allow Access"})," to ",(0,n.jsx)(s.strong,{children:"Anyone on the Same Network"})," (or ",(0,n.jsx)(s.strong,{children:"Everyone on the Same Network"})," on older tvOS versions), then try again."]}),`
`,(0,n.jsxs)(s.li,{children:["If that does not resolve the issue, open the ",(0,n.jsx)(s.strong,{children:"Home"})," app on your iPhone or iPad, go to ",(0,n.jsx)(s.strong,{children:"Home Settings"})," > ",(0,n.jsx)(s.strong,{children:"Speakers & TV"}),", and set access to ",(0,n.jsx)(s.strong,{children:"Everyone"}),". In some network configurations, restricting access to the same network prevents the Apple TV from displaying the PIN prompt or completing pairing."]}),`
`,(0,n.jsxs)(s.li,{children:["Make sure Home Assistant and your Apple TV are on the same local network. Check that your router does not isolate guest devices or block ",(0,n.jsx)(s.abbr,{title:"multicast Domain Name System",children:"mDNS"})," traffic."]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮播放暂停等不起作用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮播放暂停等不起作用",children:"#"}),"按钮（播放、暂停等）不起作用"]}),`
`,(0,n.jsxs)(s.p,{children:[`tvOS 应用本身决定它们支持哪些命令以及何时支持。很可能您正在使用的应用不支持您尝试执行的操作。在为此提交 issue 之前，请先验证在 iOS 的遥控器应用中是否可以执行相同的操作。如果可以，请在
`,(0,n.jsx)(s.a,{href:"https://github.com/postlund/pyatv/issues/new?assignees=&labels=bug&template=bug_report.yml",rel:"noopener noreferrer",target:"_blank",children:"pyatv"}),`
中提交一个 bug，并附上日志（参见下方的调试部分）。`]}),`
`,(0,n.jsxs)(s.h3,{id:"在我的-apple-tv-上调节音量不起作用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在我的-apple-tv-上调节音量不起作用",children:"#"}),"在我的 Apple TV 上调节音量不起作用"]}),`
`,(0,n.jsx)(s.p,{children:`音量控制功能取决于 Apple TV 的设置方式。如果 Apple TV 连接到
HomePod 或 HomePod 立体声组合，所有音量控制都应该可以工作。如果 Apple TV 连接到
电视扬声器并通过 HDMI CEC 控制音量（设置 -> 遥控器和设备 -> 音量控制），则只有音量
增大/减小控制可以工作。如果音量控制是通过红外（IR）进行的，则无法通过 Apple TV 远程控制音量，但您可以直接集成您的
电视或回音壁。`}),`
`,(0,n.jsxs)(s.h3,{id:"我正在尝试通过-airplay-播放流媒体但不起作用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我正在尝试通过-airplay-播放流媒体但不起作用",children:"#"}),"我正在尝试通过 AirPlay 播放流媒体，但不起作用"]}),`
`,(0,n.jsx)(s.p,{children:`Apple TV 对播放的格式相当挑剔。最好的选择是 MP4。如果不起作用，
很可能是由于媒体格式的原因。`}),`
`,(0,n.jsxs)(s.h3,{id:"设置过程中出现未在网络中找到设备错误即使通过-ip-连接也是如此",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置过程中出现未在网络中找到设备错误即使通过-ip-连接也是如此",children:"#"}),"设置过程中出现“未在网络中找到设备”错误，即使通过 IP 连接也是如此"]}),`
`,(0,n.jsxs)(s.p,{children:["请确保 AirPlay 已启用并正确配置。请参阅",(0,n.jsx)(s.a,{href:"#when-adding-a-new-device-a-pin-code-is-requested-but-none-is-shown-on-the-screen",children:"此常见问题条目"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"调试",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试",children:"#"}),"调试"]}),`
`,(0,n.jsx)(s.p,{children:"如果您遇到任何问题并打算提交 issue，请确保附上相关的日志。对于此集成，您可以像这样启用它们："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    pyatv"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.apple_tv"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"在创建 issue 时直接提供日志，您很可能会更快地获得帮助。"})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fapple_tv.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"media-player",text:"Media player",depth:2},{id:"启动应用",text:"启动应用",depth:3},{id:"遥控器",text:"遥控器",depth:2},{id:"操作-send_command",text:"操作 `send_command`",depth:3},{id:"示例",text:"示例",depth:3},{id:"键盘",text:"键盘",depth:2},{id:"示例-1",text:"示例",depth:3},{id:"示例-2",text:"示例",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"常见问题",text:"常见问题",depth:2},{id:"我在前端按下开关时apple-tv-没有打开关闭",text:"我在前端按下开/关时，Apple TV 没有打开/关闭",depth:3},{id:"是否可以在不与设备交互的情况下查看设备是否已开启",text:"是否可以在不与设备交互的情况下查看设备是否已开启",depth:3},{id:"添加新设备时要求输入-pin-码但屏幕上没有显示",text:"添加新设备时要求输入 PIN 码，但屏幕上没有显示",depth:3},{id:"按钮播放暂停等不起作用",text:"按钮（播放、暂停等）不起作用",depth:3},{id:"在我的-apple-tv-上调节音量不起作用",text:"在我的 Apple TV 上调节音量不起作用",depth:3},{id:"我正在尝试通过-airplay-播放流媒体但不起作用",text:"我正在尝试通过 AirPlay 播放流媒体，但不起作用",depth:3},{id:"设置过程中出现未在网络中找到设备错误即使通过-ip-连接也是如此",text:"设置过程中出现“未在网络中找到设备”错误，即使通过 IP 连接也是如此",depth:3},{id:"调试",text:"调试",depth:2}],title:"Apple TV",headingTitle:"",frontmatter:{title:"Apple TV",ha_release:.49,ha_domain:"apple_tv",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@postlund"],ha_platforms:["binary_sensor","diagnostics","media_player","remote"],description:"关于如何将 Apple TV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何将 Apple TV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);