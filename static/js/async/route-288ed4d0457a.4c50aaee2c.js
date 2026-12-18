"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ehj"],{Mj(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"wiim",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#wiim",children:"#"}),"WiiM"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"WiiM"})," 集成 允许您从 Home Assistant 控制不同的 ",(0,n.jsx)(s.a,{href:"https://www.wiimhome.com",rel:"noopener noreferrer",target:"_blank",children:"WiiM"})," 设备。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"将 WiiM 播放器添加到 Home Assistant 媒体仪表盘中。"}),`
`,(0,n.jsx)(s.li,{children:"通过自动化启动收藏的预设。"}),`
`,(0,n.jsx)(s.li,{children:"使用标准媒体播放器分组动作同步多个 WiiM 播放器。"}),`
`,(0,n.jsx)(s.li,{children:"在自动化中使用播放、音量、静音和音源状态。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成支持通过 ",(0,n.jsx)(s.code,{children:"_linkplay._tcp.local."})," zeroconf 服务进行广播、并在本地网络上提供 WiiM UPnP/HTTP 控制接口的 WiiM 和 Audio Pro 音箱与流媒体播放器。"]}),`
`,(0,n.jsx)(s.p,{children:"以下 WiiM 设备已知受支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"WiiM Mini"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Pro"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Pro Plus"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Amp"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Amp Pro"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Ultra"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Amp Ultra"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Sound"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Sound Lite"}),`
`,(0,n.jsx)(s.li,{children:"WiiM Bar"}),`
`,(0,n.jsx)(s.li,{children:"WiiM CI MOD S"}),`
`,(0,n.jsx)(s.li,{children:"WiiM CI MOD A80"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"使用 LinkPlay/WiiM 固件的兼容 Audio Pro 设备，只要提供所需的 zeroconf 和本地控制接口，也可能正常工作。其他基于 LinkPlay 的产品不保证兼容。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"WiiM 设备必须已通电，并与 Home Assistant 连接到同一本地网络。"}),`
`,(0,n.jsx)(s.li,{children:"Home Assistant 必须配置了有效的内部 URL，以便设备能够发送本地 UPnP 事件回调。"}),`
`,(0,n.jsx)(s.li,{children:"本地网络发现必须允许 mDNS/zeroconf 流量。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 WiiM device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wiim",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=wiim",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"WiiM"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Host"})}),"：WiiM 设备的主机名或 IP 地址。您可以在 WiiM 应用或路由器中找到设备的 IP 地址。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.h3,{id:"媒体播放器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,n.jsx)(s.p,{children:"媒体播放器实体让您可以从 Home Assistant 完全控制 WiiM 设备。除了标准播放功能外，它还提供："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"播放控制"}),"：直接从 Home Assistant 界面或自动化中控制播放状态、跳过曲目、调节音量、跳转、选择输入音源，以及设置重复或随机播放模式。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"多房间音频"}),"：无缝将多个 WiiM 设备分组，实现同步的多房间播放。使用标准的 Home Assistant 服务：",(0,n.jsx)(s.code,{children:"media_player.join"})," 和 ",(0,n.jsx)(s.code,{children:"media_player.unjoin"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"媒体浏览"}),"：浏览预设、播放列表以及设备当前的播放队列，从而可以从 Home Assistant 界面动态选择媒体。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"音频输出",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#音频输出",children:"#"}),"音频输出"]}),`
`,(0,n.jsxs)(s.p,{children:["支持 HTTP API 的设备会提供一个",(0,n.jsx)(s.strong,{children:"音频输出"}),"（Audio Output）选择实体。使用它可以在设备报告的输出之间切换，例如 Line Out 或 Optical Out。可用选项取决于设备及其连接的音频硬件。"]}),`
`,(0,n.jsx)(s.p,{children:"当设备报告输出变化时（包括在 WiiM 应用中所做的更改），该选择实体也会更新。即使媒体播放器实体被禁用，它仍会继续接收更新。"}),`
`,(0,n.jsxs)(s.p,{children:["当当前输出无法通过此实体选择时，其状态为",(0,n.jsx)(s.strong,{children:"未知"}),"（Unknown）。如果设备未报告任何可选输出，则该实体为",(0,n.jsx)(s.strong,{children:"不可用"}),"（Unavailable）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsxs)(s.h3,{id:"按计划播放预设",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按计划播放预设",children:"#"}),"按计划播放预设"]}),`
`,(0,n.jsx)(s.p,{children:"使用以下蓝图（blueprint）每天在配置的时间播放选定的 WiiM 预设："}),`
`,(0,n.jsxs)(s.h3,{id:"播放预设",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放预设",children:"#"}),"播放预设"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.code,{children:"media_player.play_media"})," 动作并指定数字预设 ID："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.play_media"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.living_room_wiim"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    media_content_type: music"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    media_content_id: "1"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"将两个-wiim-播放器分组",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将两个-wiim-播放器分组",children:"#"}),"将两个 WiiM 播放器分组"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: media_player.join"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: media_player.living_room_wiim"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    group_members:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      - media_player.kitchen_wiim"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"选择音频输出",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择音频输出",children:"#"}),"选择音频输出"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.code,{children:"select.select_option"})," 动作，并选择设备的音频输出实体列出的选项之一："]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: select.select_option"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: select.living_room_wiim_audio_output"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    option: "Optical Out"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"WiiM 的更新通过 UPnP 事件订阅在本地接收。Home Assistant 还会每 60 秒执行一次轻量级的可用性 轮询，以便在设备停止响应时将实体标记为不可用。"}),`
`,(0,n.jsx)(s.p,{children:"播放元数据、音量、静音状态、音源、分组状态和传输控制能力会从设备刷新，并反映在媒体播放器实体上。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"该集成仅支持在本地网络上可访问的设备。"}),`
`,(0,n.jsx)(s.li,{children:"某些播放音源提供的传输控制能力有限，因此下一曲、上一曲、重复或随机播放控件可能会根据当前音源出现或消失。"}),`
`,(0,n.jsx)(s.li,{children:"直接 URL 播放和 Home Assistant 媒体源浏览需要设备的 HTTP API 可用。"}),`
`,(0,n.jsx)(s.li,{children:"该集成不使用 WiiM 应用中的身份验证和云账户功能。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"未发现设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未发现设备",children:"#"}),"未发现设备"]}),`
`,(0,n.jsx)(s.p,{children:"请检查 WiiM 设备和 Home Assistant 是否在同一本地网络上，以及 mDNS/zeroconf 流量是否未被路由器、VLAN、防火墙或接入点阻止。"}),`
`,(0,n.jsxs)(s.h3,{id:"实体不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体不可用",children:"#"}),"实体不可用"]}),`
`,(0,n.jsx)(s.p,{children:"请确认设备已通电并且可以从 Home Assistant 访问。如果设备的 IP 地址发生了变化且发现功能未自动更新，请使用集成的重新配置流程，输入当前的主机名或 IP 地址。"}),`
`,(0,n.jsxs)(s.h3,{id:"播放控件缺失",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放控件缺失",children:"#"}),"播放控件缺失"]}),`
`,(0,n.jsx)(s.p,{children:"可用的媒体播放器功能取决于当前音源以及设备报告的能力。请尝试更换音源或从 WiiM 应用开始播放，然后刷新 Home Assistant。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwiim.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"音频输出",text:"音频输出",depth:3},{id:"示例",text:"示例",depth:2},{id:"按计划播放预设",text:"按计划播放预设",depth:3},{id:"播放预设",text:"播放预设",depth:3},{id:"将两个-wiim-播放器分组",text:"将两个 WiiM 播放器分组",depth:3},{id:"选择音频输出",text:"选择音频输出",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"未发现设备",text:"未发现设备",depth:3},{id:"实体不可用",text:"实体不可用",depth:3},{id:"播放控件缺失",text:"播放控件缺失",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"WiiM",headingTitle:"WiiM",frontmatter:{title:"WiiM",ha_domain:"wiim",ha_release:2026.4,ha_integration_type:"device",ha_category:["Speakers & audio"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Linkplay2020"],ha_platforms:["diagnostics","media_player","select"],description:"将 WiiM 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 WiiM 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);