"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3o"],{l2v(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"bluesound",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bluesound",children:"#"}),"Bluesound"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Bluesound"})," 集成 让您可以从 Home Assistant 控制您的 ",(0,n.jsx)(s.a,{href:"https://www.bluesound.com/",rel:"noopener noreferrer",target:"_blank",children:"Bluesound"})," 以及其他 BluOS 播放器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在您的 Home Assistant 仪表盘中控制播放器，与家中其他设备放在一起。"}),`
`,(0,n.jsx)(s.li,{children:"将不同房间的播放器分组，让整个家播放相同的音乐。"}),`
`,(0,n.jsx)(s.li,{children:"通过自动化启动 BluOS 预设或睡眠定时器。"}),`
`,(0,n.jsx)(s.li,{children:"在自动化中使用播放器的播放、音量和音源。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"该集成支持运行 BluOS 的播放器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Bluesound 无线音箱，例如 PULSE 和 PULSE FLEX"}),`
`,(0,n.jsx)(s.li,{children:"Bluesound 流媒体播放器和功放，例如 NODE、POWERNODE 和 VAULT"}),`
`,(0,n.jsx)(s.li,{children:"其他品牌运行 BluOS 的播放器"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Bluesound device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bluesound",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=bluesound",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Bluesound"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会自动发现您的播放器。如果某个播放器未被发现，请使用以下字段手动添加："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：播放器的主机名或 IP 地址。例如 ",(0,n.jsx)(s.code,{children:"192.168.1.100"}),"。您可以在路由器中找到 IP 地址。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Port"})}),"：播放器上 BluOS API 的端口。通常是 ",(0,n.jsx)(s.code,{children:"11000"}),"，即默认值。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
如果您的播放器获得了新的 IP 地址，Home Assistant 在再次发现该播放器时会自动更新。如果您因为播放器未被发现而手动添加了它，请在路由器中为播放器设置固定 IP 地址。`})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"该集成会为每个播放器创建一个设备，并包含以下实体。"}),`
`,(0,n.jsxs)(s.h3,{id:"媒体播放器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,n.jsx)(s.p,{children:"媒体播放器实体使用您播放器的名称。通过它，您可以："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"查看正在播放的内容：标题、艺术家、专辑、封面图以及曲目中的位置"}),`
`,(0,n.jsx)(s.li,{children:"播放、暂停和停止播放"}),`
`,(0,n.jsx)(s.li,{children:"跳到下一首或上一首曲目"}),`
`,(0,n.jsx)(s.li,{children:"在曲目内跳转，前提是当前流支持"}),`
`,(0,n.jsx)(s.li,{children:"开启或关闭随机播放"}),`
`,(0,n.jsx)(s.li,{children:"更改音量并将播放器静音"}),`
`,(0,n.jsx)(s.li,{children:"选择音源：播放器的预设和输入"}),`
`,(0,n.jsxs)(s.li,{children:["播放媒体并浏览 Home Assistant 的音频源，例如 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/radio_browser/index.html",children:"Radio Browser"})," 或您的本地媒体"]}),`
`,(0,n.jsxs)(s.li,{children:["使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.join/index.html",children:(0,n.jsx)(s.strong,{children:"Join media players"})})," 和 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/media_player.unjoin/index.html",children:(0,n.jsx)(s.strong,{children:"Unjoin media player"})})," 动作将播放器分组"]}),`
`,(0,n.jsx)(s.li,{children:"清除播放队列"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,n.jsx)(s.p,{children:"以下是可用的按钮实体："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"button.speaker_name_set_sleep_timer"}),"：设置睡眠定时器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"button.speaker_name_clear_sleep_timer"}),"：清除睡眠定时器。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["将 ",(0,n.jsx)(s.code,{children:"speaker_name"})," 替换为您的音箱名称。"]}),`
`,(0,n.jsxs)(s.h4,{id:"按钮-buttonspeaker_name_set_sleep_timer",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮-buttonspeaker_name_set_sleep_timer",children:"#"}),"按钮 ",(0,n.jsx)(s.code,{children:"button.speaker_name_set_sleep_timer"})]}),`
`,(0,n.jsx)(s.p,{children:"设置一个睡眠定时器，在时间到时停止播放。每次按下会将定时器推进到下一步：15、30、45、60 和 90 分钟。在 90 分钟时再次按下会移除定时器。"}),`
`,(0,n.jsx)(s.p,{children:"如果定时器已在运行，按下会将其推进到下一步。例如，剩余 13 分钟时，定时器会被设置为 15 分钟。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
该按钮`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]})}),`
`,(0,n.jsxs)(s.h4,{id:"按钮-buttonspeaker_name_clear_sleep_timer",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮-buttonspeaker_name_clear_sleep_timer",children:"#"}),"按钮 ",(0,n.jsx)(s.code,{children:"button.speaker_name_clear_sleep_timer"})]}),`
`,(0,n.jsx)(s.p,{children:"清除音箱上的睡眠定时器（如果已设置）。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
该按钮默认禁用。`})}),`
`,(0,n.jsxs)(s.h2,{id:"bluesound-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#bluesound-自动化示例",children:"#"}),"Bluesound 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"以下是一些帮助您入门的想法。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化当所有人离开家时停止音乐",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化当所有人离开家时停止音乐",children:"#"}),"自动化：当所有人离开家时停止音乐"]}),`
`,(0,n.jsx)(s.p,{children:"当最后一个人离开家时，此自动化会停止播放器上的音乐。将您的所有播放器选为目标。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：区域占用清除
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"区域"}),"：家 (",(0,n.jsx)(s.code,{children:"zone.home"}),")"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：停止媒体
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：客厅 (",(0,n.jsx)(s.code,{children:"media_player.living_room"}),") 和厨房 (",(0,n.jsx)(s.code,{children:"media_player.kitchen"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"当所有人离开家时停止音乐的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Stop the music when everyone leaves home"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: zone.occupancy_cleared"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      options:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        zone: zone.home"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.media_stop"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - media_player.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          - media_player.kitchen"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化在早晨启动预设",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在早晨启动预设",children:"#"}),"自动化：在早晨启动预设"]}),`
`,(0,n.jsx)(s.p,{children:"每天早上 7:00，此自动化会设置厨房播放器的音量并启动其某个 BluOS 预设。预设会作为播放器的音源出现，因此您可以按其在 BluOS 中的名称选择它们。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：时间，07:00"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`设置媒体播放器音量
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：厨房 (",(0,n.jsx)(s.code,{children:"media_player.kitchen"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"级别"}),"：0.2"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`选择媒体播放器音源
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：厨房 (",(0,n.jsx)(s.code,{children:"media_player.kitchen"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"音源"}),"：您的预设名称，例如 ",(0,n.jsx)(s.code,{children:"Morning radio"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"在早晨启动预设的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Start a preset in the morning"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.volume_set"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.kitchen"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        volume_level: 0.2"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.select_source"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.kitchen"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        source: "Morning radio"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"自动化电视开启时重置音量",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化电视开启时重置音量",children:"#"}),"自动化：电视开启时重置音量"]}),`
`,(0,n.jsx)(s.p,{children:"如果您的电视通过 Bluesound 播放器播放声音，音量可能仍然是您上次播放音乐时的高音量。当电视开启时，此自动化会将播放器设置为舒适的音量。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：媒体播放器已开启
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：客厅电视 (",(0,n.jsx)(s.code,{children:"media_player.living_room_tv"}),")"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：设置媒体播放器音量
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：客厅 (",(0,n.jsx)(s.code,{children:"media_player.living_room"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"级别"}),"：0.3"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"电视开启时重置音量的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Reset the volume when the TV turns on"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: media_player.turned_on"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.living_room_tv"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.volume_set"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.living_room"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        volume_level: 0.3"})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"该集成会向每个播放器询问变更，播放器会在发生变化时立即作出回应。这样，播放、音量和分组的变更几乎会立即显示在 Home Assistant 中。该集成每 15 分钟轮询每个播放器的预设和输入。"}),`
`,(0,n.jsx)(s.p,{children:"如果无法连接到某个播放器，该集成会将其标记为不可用，并每 3 分钟重试一次。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成仅通过 IPv4 连接播放器。手动添加播放器时，请使用其 IPv4 地址。仅以 IPv6 地址发现的播放器不会提供设置。"}),`
`,(0,n.jsx)(s.li,{children:"当播放器属于某个分组且不是领导者时，它会显示为空闲，并且不会显示正在播放的内容。它仅提供音量、静音和分组控制。要查看正在播放的内容并控制播放，请改用分组领导者。"}),`
`,(0,n.jsx)(s.li,{children:"当播放器正在为其音乐库建立索引时，播放控制和音源选择不可用。"}),`
`,(0,n.jsx)(s.li,{children:"当播放器的音量在 BluOS 中被固定时，音量控制不可用。"}),`
`,(0,n.jsx)(s.li,{children:"媒体浏览器显示的是 Home Assistant 的音频源，而不是 BluOS 的音乐库或流媒体服务。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"症状播放器未被发现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状播放器未被发现",children:"#"}),"症状：播放器未被发现"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 使用 mDNS 查找播放器。如果 mDNS 无法到达 Home Assistant，例如由于播放器位于不同的网络或 VLAN 上，则不会发现该播放器。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确保来自播放器的 mDNS 流量能到达 Home Assistant。例如，将两者放在同一网络上，或开启路由器的 mDNS 代理或反射器，以在您的网络之间转发 mDNS。"}),`
`,(0,n.jsx)(s.li,{children:"如果无法做到，请使用其 IP 地址手动添加播放器。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"症状failed-to-connect-或播放器不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状failed-to-connect-或播放器不可用",children:"#"}),'症状："Failed to connect" 或播放器不可用']}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 无法通过其 IP 地址和端口连接到播放器。当播放器断电或失去网络连接、更改了 IP 地址，或者 Home Assistant 与播放器之间的端口 ",(0,n.jsx)(s.code,{children:"11000"})," 被阻止时，会发生这种情况。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"确保播放器已接通电源并连接到您的网络。"}),`
`,(0,n.jsx)(s.li,{children:"如果您手动添加了播放器，请检查其 IP 地址是否已更改。请在路由器中为播放器设置固定 IP 地址，使其地址保持不变。"}),`
`,(0,n.jsxs)(s.li,{children:["确保可以从 Home Assistant 访问播放器上的端口 ",(0,n.jsx)(s.code,{children:"11000"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"该集成遵循标准集成移除流程。无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbluesound.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"按钮-buttonspeaker_name_set_sleep_timer",text:"按钮 `button.speaker_name_set_sleep_timer`",depth:4},{id:"按钮-buttonspeaker_name_clear_sleep_timer",text:"按钮 `button.speaker_name_clear_sleep_timer`",depth:4},{id:"bluesound-自动化示例",text:"Bluesound 自动化示例",depth:2},{id:"自动化当所有人离开家时停止音乐",text:"自动化：当所有人离开家时停止音乐",depth:3},{id:"自动化在早晨启动预设",text:"自动化：在早晨启动预设",depth:3},{id:"自动化电视开启时重置音量",text:"自动化：电视开启时重置音量",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状播放器未被发现",text:"症状：播放器未被发现",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状failed-to-connect-或播放器不可用",text:'症状："Failed to connect" 或播放器不可用',depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Bluesound",headingTitle:"Bluesound",frontmatter:{title:"Bluesound",ha_release:.51,ha_domain:"bluesound",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@thrawnarn","@LouisChrist"],ha_platforms:["button","media_player"],description:"如何将 Bluesound 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何将 Bluesound 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);