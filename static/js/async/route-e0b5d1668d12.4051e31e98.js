"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["six"],{KkV(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"yoto",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yoto",children:"#"}),"Yoto"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Yoto"})," 集成 让您可以从 Home Assistant 控制 ",(0,i.jsx)(e.a,{href:"https://yotoplay.com",rel:"noopener noreferrer",target:"_blank",children:"Yoto"})," 音频播放器。您可以播放和暂停卡片、调节音量、跳过曲目、在曲目内快进快退、查看当前正在播放的内容，以及浏览您的卡片库以启动特定的卡片、章节或曲目。您还可以监控每个播放器的电池电量、正在播放的内容来源，以及其当前的日间或夜间模式。"]}),`
`,(0,i.jsx)(e.p,{children:"该集成通过 OAuth2 与官方 Yoto 云通信，并通过 MQTT 接收播放更新，因此在播放器上发生的变化（包括播放器上线或离线）几乎会立即显示在 Home Assistant 中。"}),`
`,(0,i.jsx)(e.p,{children:"将播放器连接后，您可以将它们融入日常例程。例如，您可以在睡前启动一张舒缓的卡片，或在所有人离开家时自动暂停播放。您还可以在播放器电量不足时收到通知。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"以下 Yoto 播放器已知受支持："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Yoto Player（第 2 代）"}),`
`,(0,i.jsx)(e.li,{children:"Yoto Player（第 3 代）"}),`
`,(0,i.jsx)(e.li,{children:"Yoto Player（第 4 代）"}),`
`,(0,i.jsx)(e.li,{children:"Yoto Mini"}),`
`,(0,i.jsx)(e.li,{children:"Yoto Mini（第 4 代）"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"要使用该集成，您需要一个 Yoto 账户，并且在 Yoto 应用中至少关联了一台播放器。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Yoto hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=yoto",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=yoto",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Yoto"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"在设置过程中，Home Assistant 会打开 Yoto 授权页面，以便您授予访问权限。批准后，Home Assistant 会为家庭中的每台 Yoto 播放器创建一个 设备，每个设备都包含其媒体播放器、传感器和其他 实体。"}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.h3,{id:"媒体播放器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(e.p,{children:"该集成为每台 Yoto 播放器提供一个媒体播放器实体。每个实体支持："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"播放、暂停和停止"}),`
`,(0,i.jsx)(e.li,{children:"跳到上一首或下一首曲目"}),`
`,(0,i.jsx)(e.li,{children:"在当前曲目内定位到某个位置"}),`
`,(0,i.jsx)(e.li,{children:"直接设置音量，或按播放器使用的 16 级硬件音量逐级调节"}),`
`,(0,i.jsx)(e.li,{children:"显示当前播放的曲目名称、卡片名称和作者，并将卡片封面作为媒体插图显示"}),`
`,(0,i.jsx)(e.li,{children:"浏览您的 Yoto 卡片库并开始播放卡片、章节或曲目"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"Yoto 播放器无法远程开机或唤醒。当播放器离线时，其媒体播放器、传感器和二进制传感器会显示为不可用。日间和夜间模式设置仍然可用，因为它们来自 Yoto 云而非播放器本身。"}),`
`,(0,i.jsx)(e.p,{children:"要浏览您的 Yoto 卡片库，请打开 Yoto 播放器的 更多信息对话框，然后选择浏览媒体按钮。在那里，您可以选择一张卡片、章节或曲目来开始播放。"}),`
`,(0,i.jsxs)(e.p,{children:["要从脚本或自动化中开始播放，请调用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/media_player/index.html#action-media_playerplay_media",children:(0,i.jsx)(e.code,{children:"media_player.play_media"})})," 动作，并使用 ",(0,i.jsx)(e.code,{children:"media_content_type: music"})," 和一个 ",(0,i.jsx)(e.code,{children:"yoto://"})," URI："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"yoto://card/<card_id>"})," 播放该卡片，并遵循其自身的续播设置。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"yoto://card/<card_id>/<chapter_key>"})," 从第一章开始播放该章节。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"yoto://card/<card_id>/<chapter_key>/<track_key>"})," 从头开始播放该曲目。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["URI 区分大小写。在媒体浏览器中选择卡片时，对应的 URI 就是传递给 ",(0,i.jsx)(e.code,{children:"media_content_id"})," 的值。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.yoto_player"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "music"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  media_content_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "yoto://card/abc123/01/02"'})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#时间",children:"#"}),"时间"]}),`
`,(0,i.jsx)(e.p,{children:"Yoto 播放器可以在日间显示和夜间显示之间切换。设置每种模式的开始时间："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式开始时间"}),"：播放器切换到日间模式的时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"夜间模式开始时间"}),"：播放器切换到夜间模式的时间。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"数字",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字",children:"#"}),"数字"]}),`
`,(0,i.jsx)(e.p,{children:"设置每种模式的显示亮度和音量限制："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式亮度"}),"：日间模式下的显示亮度，范围为 0% 到 100%。当日间模式使用自动亮度时不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"夜间模式亮度"}),"：夜间模式下的显示亮度，范围为 0% 到 100%。当夜间模式使用自动亮度时不可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式最大音量"}),"：日间模式下播放器可达到的最高音量，范围为 0 到 16。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"夜间模式最大音量"}),"：夜间模式下播放器可达到的最高音量，范围为 0 到 16。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"选择",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,i.jsx)(e.p,{children:"设置播放器在每种模式下的氛围灯颜色，可从固定调色板中选择。适用于带有氛围灯的播放器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式颜色"}),"：日间模式下的氛围灯颜色。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"夜间模式颜色"}),"：夜间模式下的氛围灯颜色。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"开关",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,i.jsx)(e.p,{children:"打开或关闭以下播放器设置："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"蓝牙配对"}),"：启用蓝牙，以便您可以配对音频设备。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"耳机最大音量"}),"：限制连接耳机时的音量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式自动亮度"}),"：在日间模式下自动调节显示亮度（仅适用于带有光线传感器的播放器）。关闭此选项会将亮度设置为 100%。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"夜间模式自动亮度"}),"：在夜间模式下自动调节显示亮度（仅适用于带有光线传感器的播放器）。关闭此选项会将亮度设置为 100%。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsx)(e.p,{children:"每台 Yoto 播放器还提供多个二进制传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"充电中"}),"：播放器电池是否正在充电。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"耳机"}),"：是否有耳机连接到播放器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"蓝牙音频"}),"：是否有蓝牙音频设备连接到播放器。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"每台 Yoto 播放器还提供多个传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电池"}),"：播放器的电池电量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"内容来源"}),"：播放器正在从何处播放，例如实体卡片、应用或流媒体内容。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"日间模式"}),"：播放器当前的模式（日间或夜间）。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsx)(e.p,{children:"以下是在自动化中使用 Yoto 播放器的几种方式。"}),`
`,(0,i.jsxs)(e.h3,{id:"通过床头按钮播放卡片",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过床头按钮播放卡片",children:"#"}),"通过床头按钮播放卡片"]}),`
`,(0,i.jsxs)(e.p,{children:["将无线按钮与播放器配对，以便按需启动卡片，例如按一下床边的按钮就播放睡前故事。最简单的设置方法是在自动化编辑器中：将您的按钮添加为触发器，然后添加播放卡片的动作。具体的触发器取决于您的按钮。下面的示例使用一个提供事件实体的按钮。通过在媒体浏览器中浏览您自己的卡片库并复制所需卡片的 ",(0,i.jsx)(e.code,{children:"media_content_id"}),"，将卡片 ID 替换为您自己卡片库中的 ID。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Play the bedtime card from the bedside button"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.bedside_button"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.play_media"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.yoto_player"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "music"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          media_content_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "yoto://card/abc123"'})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"在周末设置更晚的唤醒时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在周末设置更晚的唤醒时间",children:"#"}),"在周末设置更晚的唤醒时间"]}),`
`,(0,i.jsxs)(e.p,{children:["每台播放器都有一个 ",(0,i.jsx)(e.strong,{children:"日间模式开始时间"})," 时间实体，用于控制其切换到日间模式的时间。此自动化会更改该时间，使播放器在周末更晚亮起。在午夜刚过时，它会在周六和周日将日间模式开始时间设置为上午 8:00，在其他日子恢复为上午 7:00。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Later wake-up on weekends"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "00:01:00"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            weekday"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"              - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sat"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"              - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sun"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        then"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time.set_value"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time.yoto_player_day_mode_start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              time"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "08:00:00"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        else"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time.set_value"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time.yoto_player_day_mode_start"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"              time"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "07:00:00"'})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"电量不足时通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电量不足时通知",children:"#"}),"电量不足时通知"]}),`
`,(0,i.jsx)(e.p,{children:"当播放器的电量低于 20% 时，此自动化会向您的手机发送通知。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when the Yoto battery is low"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" numeric_state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.yoto_player_battery"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        below"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_phone"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The Yoto player battery is below 20%."'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成通过三种方式更新每台 Yoto 播放器的数据："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"媒体播放器和播放状态通过 MQTT 实时推送，因此播放、暂停、音量和曲目更改会立即显示在 Home Assistant 中。播放器上线或离线也以相同方式推送，因此其媒体播放器、传感器和二进制传感器会立即切换为可用或不可用。"}),`
`,(0,i.jsx)(e.li,{children:"传感器值每分钟刷新一次，此时集成会向每台播放器请求状态快照。"}),`
`,(0,i.jsx)(e.li,{children:"配置（例如日间和夜间模式设置）通过 轮询 每 5 分钟从 Yoto 云刷新一次。新关联的播放器也会在此期间被添加。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"无法从 Home Assistant 开启或关闭 Yoto 播放器。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"媒体播放器和传感器显示为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器和传感器显示为不可用",children:"#"}),"媒体播放器和传感器显示为不可用"]}),`
`,(0,i.jsx)(e.p,{children:"为了节省电量，Yoto 播放器会在一段时间不活动后自动关机。关机期间，它会与 Yoto 云断开连接，因此其媒体播放器、传感器和二进制传感器在 Home Assistant 中显示为不可用。日间和夜间模式设置仍然可用。要让其他功能恢复，请按播放器上的按钮或插入卡片来唤醒播放器，或将其接通电源以保持唤醒状态。"}),`
`,(0,i.jsxs)(e.h3,{id:"home-assistant-要求您重新登录",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-要求您重新登录",children:"#"}),"Home Assistant 要求您重新登录"]}),`
`,(0,i.jsx)(e.p,{children:"对您 Yoto 账户的访问权限可能会过期或被撤销，例如当您更改了 Yoto 密码时。发生这种情况时，Home Assistant 会启动重新认证流程并显示通知。按照提示重新登录以恢复连接。"}),`
`,(0,i.jsxs)(e.h3,{id:"播放控制无响应",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放控制无响应",children:"#"}),"播放控制无响应"]}),`
`,(0,i.jsx)(e.p,{children:"Yoto 播放器无法远程开机，因此在播放器关机或断开连接时，播放操作不会生效。请按播放器上的按钮或插入卡片来唤醒播放器，然后重试。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用您自己的客户端-id-进行开发和测试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用您自己的客户端-id-进行开发和测试",children:"#"}),"使用您自己的客户端 ID 进行开发和测试"]}),`
`,(0,i.jsx)(e.p,{children:"仅当您需要使用自己的 OAuth 应用程序（例如在开发或测试该集成时）时，才需要执行以下步骤。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"设置你自己的客户端 ID"}),`
`,(0,i.jsxs)(e.p,{children:["要使用您自己的开发凭据设置该集成，请在 ",(0,i.jsx)(e.a,{href:"https://dashboard.yoto.dev/",rel:"noopener noreferrer",target:"_blank",children:"Yoto 开发者仪表盘"})," 中创建一个 ",(0,i.jsx)(e.strong,{children:"Confidential Client"})," 应用程序，并使用以下设置："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Allowed Callback URLs"})," 下，输入 ",(0,i.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Scopes"}),` 下，选择：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"offline_access"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"family:view"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"family:devices:view"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"family:devices:control"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"family:devices:manage"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"family:library:view"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"user:content:view"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"user:icons:manage"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["复制 ",(0,i.jsx)(e.strong,{children:"Client ID"})," 和 ",(0,i.jsx)(e.strong,{children:"Client secret"}),"，并在开始集成设置之前将它们添加为",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用程序凭据"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["更多详情，请参阅 ",(0,i.jsx)(e.a,{href:"https://yoto.dev/get-started/start-here/",rel:"noopener noreferrer",target:"_blank",children:"Yoto Developers 文档"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"移除集成后，如果您不再需要，还可以删除在 Yoto 开发者门户上创建的开发者应用程序。"})]})}function o(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fyoto.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"时间",text:"时间",depth:3},{id:"数字",text:"数字",depth:3},{id:"选择",text:"选择",depth:3},{id:"开关",text:"开关",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"通过床头按钮播放卡片",text:"通过床头按钮播放卡片",depth:3},{id:"在周末设置更晚的唤醒时间",text:"在周末设置更晚的唤醒时间",depth:3},{id:"电量不足时通知",text:"电量不足时通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"媒体播放器和传感器显示为不可用",text:"媒体播放器和传感器显示为不可用",depth:3},{id:"home-assistant-要求您重新登录",text:"Home Assistant 要求您重新登录",depth:3},{id:"播放控制无响应",text:"播放控制无响应",depth:3},{id:"使用您自己的客户端-id-进行开发和测试",text:"使用您自己的客户端 ID 进行开发和测试",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Yoto",headingTitle:"Yoto",frontmatter:{title:"Yoto",ha_release:2026.6,ha_domain:"yoto",ha_integration_type:"hub",ha_category:["Speakers & audio"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@cdnninja","@piitaya"],ha_platforms:["binary_sensor","diagnostics","media_player","number","select","sensor","switch","time"],description:"有关如何将 Yoto 播放器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Yoto 播放器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:o})}}]);