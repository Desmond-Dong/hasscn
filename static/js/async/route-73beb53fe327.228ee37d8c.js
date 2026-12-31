"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4ze"],{Wci(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"benq-projector-infrared",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#benq-projector-infrared",children:"#"}),"BenQ Projector Infrared"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"BenQ Projector Infrared"})," 集成 集成允许你使用之前在 Home Assistant 中配置的任意红外发射器来控制 BenQ 投影仪。"]}),`
`,(0,i.jsxs)(s.p,{children:["你可以在设置过程中选择性地添加一个红外接收器。当接收器捕获到投影仪自带遥控器发出的命令时，该集成会更新媒体播放器以保持一致。例如，用遥控器打开投影仪后，Home Assistant 中的媒体播放器会更新为",(0,i.jsx)(s.strong,{children:"开启"}),"状态。"]}),`
`,(0,i.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到投影仪，但没有反馈通道来确认当前状态。因此该集成使用假定状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"开始看电影时，打开投影仪并切换到正确的输入源。"}),`
`,(0,i.jsx)(s.li,{children:"当你关闭家庭影院的其他设备，或所有人都离开家时，关闭投影仪。"}),`
`,(0,i.jsx)(s.li,{children:"继续使用投影仪自带的遥控器。有了红外接收器，媒体播放器会跟随你用遥控器所做的更改。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成使用 BenQ 投影仪维修手册中代码列表里的 IR 码，并结合从多款 BenQ 家庭影院和商用投影仪遥控器捕获的代码。BenQ 投影仪共享同一个 IR 地址（BenQ 称之为自定义代码 0x30），因此大多数 BenQ 投影仪预计都能正常工作。"}),`
`,(0,i.jsx)(s.p,{children:"并非每台投影仪都支持所有命令。例如，大多数家庭影院投影仪只有 HDMI 输入，而较旧的和商用投影仪还有 PC、分量、视频和 S-Video 输入。"}),`
`,(0,i.jsxs)(s.p,{children:["如果你拥有的 BenQ 投影仪使用的代码未被本集成覆盖，你可以通过",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"提交 issue"})," 并附上从遥控器捕获的 IR 信号来提供帮助。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"要发送命令，你需要一个红外发射器，其位置应使红外 LED 能够照射到投影仪的 IR 窗口。许多 BenQ 投影仪在前面和后面都有 IR 窗口。"}),`
`,(0,i.jsx)(s.p,{children:"要跟随投影仪自带的遥控器，你可以选择性地设置一个红外接收器，其位置应能够捕获遥控器发出的命令。接收器可以在使用遥控器时保持媒体播放器同步，但从 Home Assistant 控制投影仪并不需要它。"}),`
`,(0,i.jsx)(s.p,{children:"例如，你可以使用一个 ESPHome 设备，将 IR LED 对准投影仪来发送命令，并使用 IR 接收器模块来捕获遥控器的命令。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 BenQ Projector Infrared device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=benq_projector_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=benq_projector_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"BenQ Projector Infrared"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于向投影仪发送命令的红外发射器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好 IR 发射器的实体。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared receiver"})}),"：用于捕获投影仪自带遥控器命令的可选红外接收器实体。这必须是由硬件集成（如 ESPHome）提供的、且已设置好 IR 接收器的实体。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你可以为每个红外发射器添加一台投影仪。"}),`
`,(0,i.jsxs)(s.h2,{id:"选项",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(s.p,{children:"要为 BenQ Projector Infrared 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"如果配置了多个 BenQ Projector Infrared 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Warm-up time"})}),"：投影仪开机后忽略命令的时长（秒）。在此期间发送的命令会被拒绝。默认为 60 秒。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Cool-down time"})}),"：投影仪关机后忽略命令的时长（秒）。在此期间发送的命令会被拒绝。默认为 60 秒。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"请将这些设置调整为与你的投影仪匹配。更改选项后，集成会重新加载。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsx)(s.p,{children:"每台投影仪会有一个媒体播放器实体。"}),`
`,(0,i.jsxs)(s.h4,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：开启、关闭、音量增大、音量减小、静音和选择信号源。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"信号源"}),"：HDMI 1、HDMI 2、PC 1、PC 2、Component 1、Component 2、Video 1、Video 2、S-Video 1、S-Video 2、DVI-D 和 USB reader。"]}),`
`,(0,i.jsx)(s.li,{children:"最后选择的信号源和电源状态会在 Home Assistant 重启后被记住。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"关闭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭",children:"#"}),"关闭"]}),`
`,(0,i.jsx)(s.p,{children:"BenQ 投影仪只有在关闭命令被第二次确认后才会关闭。当你从 Home Assistant 关闭投影仪时，集成会间隔一秒发送两次关闭命令。"}),`
`,(0,i.jsxs)(s.h3,{id:"预热和冷却",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#预热和冷却",children:"#"}),"预热和冷却"]}),`
`,(0,i.jsxs)(s.p,{children:["在开机或关机后，BenQ 投影仪在预热或冷却期间会忽略所有命令。在此期间，集成会拒绝来自 Home Assistant 的命令而不是发送它们，并显示一条错误信息，说明还剩多少秒。你可以在",(0,i.jsx)(s.a,{href:"#options",children:"选项"}),"中更改这两个时间。"]}),`
`,(0,i.jsx)(s.p,{children:"预热或冷却在电源状态改变时开始，无论你是从 Home Assistant 还是通过接收器用遥控器开关投影仪。对已经开机的投影仪发送开机命令不会重新开始预热。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"该集成不会轮询投影仪。发送命令后，它会更新媒体播放器以反映预期的结果。"}),`
`,(0,i.jsx)(s.p,{children:"如果你配置了红外接收器，当接收器捕获到投影仪遥控器的命令时，集成也会更新假定状态："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"开启"}),"：将媒体播放器设置为开启。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"关闭"}),"：在第二次按下后将媒体播放器设置为关闭，与投影仪要求你确认的方式相同。如果第二次按下没有在大约四秒内发生，第一次按下会被忽略，就像投影仪的确认提示消失一样。在期间按下任何其他按键也会取消它。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"输入键"}),"，例如 ",(0,i.jsx)(s.strong,{children:"HDMI 1"}),"：设置信号源。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Source"}),"：此键会循环切换输入源，因此集成无法知道选择了哪个输入。它会清除信号源。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"其他按键以及其他遥控器的命令不会改变状态。在预热或冷却期间捕获的命令会被忽略，因为投影仪也会忽略它们。"}),`
`,(0,i.jsxs)(s.h2,{id:"benq-projector-infrared-自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#benq-projector-infrared-自动化示例",children:"#"}),"BenQ Projector Infrared 自动化示例"]}),`
`,(0,i.jsx)(s.p,{children:`这个集成的真正威力在于将投影仪与家庭影院的其他设备结合使用。
以下是一些帮助你入门的想法。`}),`
`,(0,i.jsx)(d.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(s.kbd,{children:"Cmd"}),"+",(0,i.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"自动化打开投影仪并选择输入源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化打开投影仪并选择输入源",children:"#"}),"自动化：打开投影仪并选择输入源"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化会在你的流媒体盒子开机时打开投影仪，等待投影仪预热完成，然后切换到 HDMI 1。"}),`
`,(0,i.jsx)(s.p,{children:"要在自动化编辑器中创建此自动化："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})})," 并选择",(0,i.jsx)(s.strong,{children:"创建自动化"})," > ",(0,i.jsx)(s.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"当"}),"下，为你的流媒体盒子的媒体播放器实体添加一个",(0,i.jsx)(s.strong,{children:"状态"}),"触发器，并将",(0,i.jsx)(s.strong,{children:"到"}),"设置为",(0,i.jsx)(s.strong,{children:"开启"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在",(0,i.jsx)(s.strong,{children:"那么执行"}),"下，添加",(0,i.jsx)(s.strong,{children:"打开媒体播放器"}),"动作，并选择 BenQ 投影仪作为目标。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加一个 1 分钟的",(0,i.jsx)(s.strong,{children:"等待时间流逝（延迟）"}),"动作，这与默认的预热时间相匹配。在预热结束前发送的命令会被拒绝。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加",(0,i.jsx)(s.strong,{children:"选择媒体播放器信号源"}),"动作，选择 BenQ 投影仪作为目标，并将",(0,i.jsx)(s.strong,{children:"信号源"}),"设置为 ",(0,i.jsx)(s.strong,{children:"HDMI 1"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"保存自动化。"}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"打开投影仪并选择 HDMI 1 的 YAML 示例"}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn on the projector with the streaming box"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: media_player.living_room_streaming_box"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.turn_on"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.benq_projector"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - delay:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        minutes: 1"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.select_source"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.benq_projector"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        source: hdmi_1"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取投影仪的实际状态。没有红外接收器时，用遥控器或投影仪上的按钮所做的更改不会反映在 Home Assistant 中。有接收器时，只会跟随遥控器，接收器漏掉的命令仍会导致状态偏差。"}),`
`,(0,i.jsx)(s.li,{children:"预热和冷却时间是在选项中设置的估计值。集成无法检测投影仪何时就绪。"}),`
`,(0,i.jsx)(s.li,{children:"进行中的预热或冷却不会在 Home Assistant 重启后被记住。"}),`
`,(0,i.jsx)(s.li,{children:"音量控制仅支持步进调节；无法设置绝对音量级别。"}),`
`,(0,i.jsx)(s.li,{children:"BenQ 投影仪只有一个静音切换键，没有单独的静音开和静音关命令。静音和取消静音都发送切换命令，且不跟踪静音状态。"}),`
`,(0,i.jsx)(s.li,{children:"所有 BenQ 投影仪都响应相同的 IR 码。如果多台 BenQ 投影仪都能看到红外发射器，它们都会响应。"}),`
`,(0,i.jsxs)(s.li,{children:["一些商用投影仪只有一个电源键，按两次也会关闭投影仪。有接收器时，集成仅将该键视为",(0,i.jsx)(s.strong,{children:"开启"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"投影仪没有响应"}),`
`,(0,i.jsxs)(s.h3,{id:"症状投影仪对命令没有响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状投影仪对命令没有响应",children:"#"}),"症状：投影仪对命令没有响应"]}),`
`,(0,i.jsx)(s.p,{children:"从 Home Assistant 发送的命令无法打开或关闭投影仪，或无法更改其输入源或音量。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"红外信号可能没有到达投影仪。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方案",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,i.jsxs)(s.p,{children:["确保红外发射器对准投影仪的某个 IR 窗口，并且两者之间没有任何东西阻挡。有关更多步骤，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#the-device-does-not-respond-to-commands",children:"设备对命令没有响应"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"由于投影仪正在预热或冷却，命令被拒绝"}),`
`,(0,i.jsxs)(s.h3,{id:"症状命令因预热或冷却错误而被拒绝",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状命令因预热或冷却错误而被拒绝",children:"#"}),"症状：命令因预热或冷却错误而被拒绝"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 显示一条错误信息，说明投影仪接受命令前还剩多少秒。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"投影仪在开机或关机后会有一段时间忽略命令，因此集成会在该期间拒绝命令。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方案-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-1",children:"#"}),"解决方案"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"等待错误信息中的时间过去后再试。"}),`
`,(0,i.jsx)(s.li,{children:"在自动化中，在打开或关闭投影仪后添加延迟。"}),`
`,(0,i.jsxs)(s.li,{children:["如果你的投影仪比集成预期的更早或更晚就绪，请在",(0,i.jsx)(s.a,{href:"#options",children:"选项"}),"中更改预热和冷却时间。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"投影仪无法关闭"}),`
`,(0,i.jsxs)(s.h3,{id:"症状投影仪无法关闭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状投影仪无法关闭",children:"#"}),"症状：投影仪无法关闭"]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 发送了关闭命令，但投影仪保持开启或显示确认提示。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"投影仪只有在两个关闭命令都到达时才会关闭。如果投影仪仍显示确认提示，则第二个命令可能被漏掉了。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方案-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-2",children:"#"}),"解决方案"]}),`
`,(0,i.jsx)(s.p,{children:"检查红外发射器是否能够可靠地到达投影仪，例如将其移近或调整角度。"}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"遥控器的命令不会更新媒体播放器"}),`
`,(0,i.jsxs)(s.h3,{id:"症状按下投影仪的遥控器不会更新媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状按下投影仪的遥控器不会更新媒体播放器",children:"#"}),"症状：按下投影仪的遥控器不会更新媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"投影仪可以用遥控器开关机，但 Home Assistant 中的媒体播放器没有变化。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"只有在设置了红外接收器并且接收器能够拾取遥控器信号时，集成才能跟随遥控器。在预热或冷却期间捕获的命令会被忽略。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方案-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-3",children:"#"}),"解决方案"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保你在设置过程中选择了红外接收器。"}),`
`,(0,i.jsxs)(s.li,{children:["检查按下遥控器按钮时红外接收器实体是否更新。如果没有，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#an-infrared-receiver-does-not-pick-up-signals",children:"红外接收器无法拾取信号"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"请记住，在预热或冷却期间捕获的命令会被忽略。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"移除红外发射器或接收器后集成设置失败"}),`
`,(0,i.jsxs)(s.h3,{id:"症状集成设置失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成设置失败",children:"#"}),"症状：集成设置失败"]}),`
`,(0,i.jsx)(s.p,{children:'投影仪未设置，集成显示错误"The infrared emitter used by this BenQ projector no longer exists"或"The infrared receiver used by this BenQ projector no longer exists"。'}),`
`,(0,i.jsxs)(s.h4,{id:"描述-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"投影仪使用的红外发射器或接收器已被移除，因此集成无法找到它。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方案-4",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-4",children:"#"}),"解决方案"]}),`
`,(0,i.jsx)(s.p,{children:"移除投影仪，然后使用另一个发射器或接收器重新添加。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbenq_projector_infrared.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"媒体播放器",text:"媒体播放器",depth:4},{id:"关闭",text:"关闭",depth:3},{id:"预热和冷却",text:"预热和冷却",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"benq-projector-infrared-自动化示例",text:"BenQ Projector Infrared 自动化示例",depth:2},{id:"自动化打开投影仪并选择输入源",text:"自动化：打开投影仪并选择输入源",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状投影仪对命令没有响应",text:"症状：投影仪对命令没有响应",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方案",text:"解决方案",depth:4},{id:"症状命令因预热或冷却错误而被拒绝",text:"症状：命令因预热或冷却错误而被拒绝",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方案-1",text:"解决方案",depth:4},{id:"症状投影仪无法关闭",text:"症状：投影仪无法关闭",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方案-2",text:"解决方案",depth:4},{id:"症状按下投影仪的遥控器不会更新媒体播放器",text:"症状：按下投影仪的遥控器不会更新媒体播放器",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方案-3",text:"解决方案",depth:4},{id:"症状集成设置失败",text:"症状：集成设置失败",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方案-4",text:"解决方案",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"BenQ Projector Infrared",headingTitle:"BenQ Projector Infrared",frontmatter:{title:"BenQ Projector Infrared",ha_release:2026.12,ha_domain:"benq_projector_infrared",related:[{docs:"/integrations/infrared/"},{title:"红外集成"}],ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Assumed State",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@rrooggiieerr"],ha_platforms:["media_player"],description:"使用红外发射器控制 BenQ 投影仪的集成，并可通过红外接收器跟随投影仪自带的遥控器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"使用红外发射器控制 BenQ 投影仪的集成，并可通过红外接收器跟随投影仪自带的遥控器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);