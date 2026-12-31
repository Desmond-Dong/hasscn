"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["s2p"],{JzN(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"nad-红外",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nad-红外",children:"#"}),"NAD 红外"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"NAD 红外"}),"集成 集成让您可以使用已在 Home Assistant 中设置好的红外发射器来控制 NAD 音频设备。它支持 NAD 接收机、功放、CD 播放机和卡座。"]}),`
`,(0,i.jsx)(s.p,{children:"由于该集成通过红外通信，它以单向、即发即忘的方式工作：命令会发送到设备，但没有反馈通道来确认当前状态。因此该集成使用假定状态（assumed state）。"}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"当您的电视或媒体播放器打开时，打开接收机并切换到正确的输入源。"}),`
`,(0,i.jsx)(s.li,{children:"通过单击或晨间例程，将接收机切换到调谐器和您喜爱的聆听模式。"}),`
`,(0,i.jsx)(s.li,{children:"当所有人离开家或您上床睡觉时关闭接收机。"}),`
`,(0,i.jsx)(s.li,{children:"在与系统其余部分相同的仪表盘上控制 NAD CD 播放机或卡座。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.p,{children:["此集成需要一个已在 Home Assistant 中设置完成、并提供 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/infrared/index.html",children:"红外"})," 实体 的红外遥控适配器（代理）。有关可以使用的遥控适配器，请参阅 ",(0,i.jsx)(s.a,{href:"/home-assistant/connectivity/infrared/index.html#infrared-remote-adapters",children:"红外遥控适配器"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"例如，您可以使用带有红外 LED 的 ESPHome 设备，将其对准您的 NAD 设备。"}),`
`,(0,i.jsxs)(s.p,{children:["NAD 接收机和功放可以设置为多个红外通道之一，这样同一房间内的两台 NAD 设备就可以被分别控制。此集成仅适用于",(0,i.jsx)(s.strong,{children:"红外通道 0"}),"，即出厂默认设置。如果您的接收机没有响应，请检查其红外通道设置。在许多 NAD 接收机上，您可以同时按下面板上的 ",(0,i.jsx)(s.strong,{children:"Source <"})," 和 ",(0,i.jsx)(s.strong,{children:"Power"})," 按钮来切换红外通道。"]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 NAD 红外 device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nad_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nad_infrared",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"NAD 红外"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"添加集成时，首先选择您要控制的 NAD 设备类型，然后选择红外发射器。"}),`
`,(0,i.jsx)(s.p,{children:"添加集成时，首先选择您要控制的 NAD 设备类型，然后选择红外发射器。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Device type"})}),"：要控制的 NAD 设备类型：",(0,i.jsx)(s.strong,{children:"Receiver (amplifier with tuner)"}),"（带调谐器的功放）、",(0,i.jsx)(s.strong,{children:"Amplifier"}),"（功放）、",(0,i.jsx)(s.strong,{children:"CD player"}),"（CD 播放机）或 ",(0,i.jsx)(s.strong,{children:"Cassette deck"}),"（卡座）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Infrared emitter"})}),"：用于发送命令的红外发射器实体。该实体来自另一个已设置好红外发射器的集成，例如 ESPHome。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您可以多次添加该集成，每个要控制的 NAD 设备添加一次。不同类型的设备可以共享同一个红外发射器。每种设备类型和发射器的组合只能添加一次。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsxs)(s.p,{children:["该集成使用 NAD 为其设备发布的红外代码，并结合来自开放的 ",(0,i.jsx)(s.a,{href:"https://github.com/probonopd/irdb",rel:"noopener noreferrer",target:"_blank",children:"IRDB"})," 的代码以及从 NAD AVR 4 遥控器捕获的代码。所有 NAD 组件共享相同的红外地址，因此预计同一时代的大多数 NAD 设备都可以工作。"]}),`
`,(0,i.jsx)(s.p,{children:"以下接收机已确认使用这些代码："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"NAD T 175、T 187、T 765、T 775、T 777、T 785 和 T 787"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"并非每个型号都支持所有命令。例如，并非每个接收机都有所有输入源或所有聆听模式。"}),`
`,(0,i.jsxs)(s.p,{children:["如果您拥有的 NAD 设备使用了此集成未涵盖的代码，您可以通过",(0,i.jsx)(s.a,{href:"https://github.com/home-assistant/core/issues",rel:"noopener noreferrer",target:"_blank",children:"提交 issue"})," 并附上从您的遥控器捕获的红外信号来提供帮助。"]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(s.p,{children:"每个 NAD 设备都有一个媒体播放器实体。其功能取决于您选择的设备类型。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"接收机和功放"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：打开、关闭、音量增大、音量减小、静音、音源选择和声音模式选择。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"音源"}),"：Input 1 至 Input 7、Front、MP 和 Tuner。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"声音模式"}),"：Dolby Pro Logic IIx Movie、Dolby Pro Logic IIx Music、Dolby Surround EX、DTS Neo:6 Cinema、DTS Neo:6 Music、Matrix 7.1、EARS、Enhanced stereo、Stereo downmix、Direct 和 Bypass。"]}),`
`,(0,i.jsx)(s.li,{children:"最后选择的音源、声音模式和电源状态会在 Home Assistant 重启后被记住。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"CD 播放机"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：播放、暂停、停止、下一曲和上一曲。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"卡座"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"支持的功能"}),"：播放、暂停和停止。"]}),`
`,(0,i.jsx)(s.li,{children:"命令会发送到卡座 B。单卡座设备也会响应卡座 B 的命令。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"nad-红外自动化示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nad-红外自动化示例",children:"#"}),"NAD 红外自动化示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"自动化打开接收机并选择输入源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化打开接收机并选择输入源",children:"#"}),"自动化：打开接收机并选择输入源"]}),`
`,(0,i.jsx)(s.p,{children:"此自动化在电视打开时打开接收机并切换到 Input 1。"}),`
`,(0,i.jsx)(s.p,{children:"要在自动化编辑器中创建此自动化："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"Create automation"})," > ",(0,i.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"When"})," 下，为电视的媒体播放器实体添加一个 ",(0,i.jsx)(s.strong,{children:"State"})," 触发器，并将 ",(0,i.jsx)(s.strong,{children:"To"})," 设置为 ",(0,i.jsx)(s.strong,{children:"On"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"Then do"})," 下，添加 ",(0,i.jsx)(s.strong,{children:"Media player: Turn on"})," 动作，并选择 NAD 接收机作为目标。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加一个 2 秒的 ",(0,i.jsx)(s.strong,{children:"Wait for time to pass (delay)"})," 动作，给接收机启动时间。"]}),`
`,(0,i.jsxs)(s.li,{children:["添加 ",(0,i.jsx)(s.strong,{children:"Media player: Select source"})," 动作，选择 NAD 接收机作为目标，并将 ",(0,i.jsx)(s.strong,{children:"Source"})," 设置为 ",(0,i.jsx)(s.strong,{children:"Input 1"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"保存自动化。"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"或者，您可以在 YAML 中添加此自动化："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn on NAD receiver with the TV"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.living_room_tv"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_on"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.nad_receiver"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          seconds"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.nad_receiver"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          source"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_1"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"该集成使用假定状态，这意味着 Home Assistant 无法读取设备的实际状态（例如，它是开还是关、当前音量是多少，或哪个音源处于活动状态）。使用物理遥控器或前面板所做的更改不会反映在 Home Assistant 中。"}),`
`,(0,i.jsx)(s.li,{children:"音量控制仅支持步进调节；无法设置绝对音量级别。"}),`
`,(0,i.jsx)(s.li,{children:"NAD 接收机和功放只有静音切换功能，没有单独的静音开和静音关命令。静音和取消静音都会发送切换命令，且不跟踪静音状态。"}),`
`,(0,i.jsxs)(s.li,{children:["在已选择 Tuner 的情况下再次选择 ",(0,i.jsx)(s.strong,{children:"Tuner"})," 作为音源会切换到下一个波段（AM → FM → DAB），与在遥控器上按两次该键相同。"]}),`
`,(0,i.jsx)(s.li,{children:"目前不知道 NAD CD 播放机和卡座的电源命令，因此它们的媒体播放器无法打开或关闭它们。"}),`
`,(0,i.jsx)(s.li,{children:"卡座上的快进、快退、倒放和录音功能不可用。"}),`
`,(0,i.jsx)(s.li,{children:"仅支持红外通道 0。在红外通道 1 至 4 上，NAD 使用不同的帧格式。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"设备没有响应",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备没有响应",children:"#"}),"设备没有响应"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确保红外发射器与 NAD 设备前面的红外接收器之间有清晰的视线。"}),`
`,(0,i.jsx)(s.li,{children:"检查 NAD 设备是否设置为红外通道 0。"}),`
`,(0,i.jsx)(s.li,{children:"检查红外发射器本身是否工作，例如用它控制另一台设备。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"选择音源或声音模式没有任何效果",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择音源或声音模式没有任何效果",children:"#"}),"选择音源或声音模式没有任何效果"]}),`
`,(0,i.jsx)(s.p,{children:"并非每个 NAD 型号都有所有输入源或所有聆听模式。选择您的型号所没有的音源或声音模式不会产生任何效果。"}),`
`,(0,i.jsxs)(s.h3,{id:"移除红外发射器后集成设置失败",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除红外发射器后集成设置失败",children:"#"}),"移除红外发射器后集成设置失败"]}),`
`,(0,i.jsx)(s.p,{children:"如果 NAD 设备使用的红外发射器实体已被移除，该集成将无法设置该设备，并显示错误：“此 NAD 设备使用的红外发射器已不存在。”请移除该 NAD 设备，然后使用另一个红外发射器重新添加。"}),`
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
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnad_infrared.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"nad-红外自动化示例",text:"NAD 红外自动化示例",depth:2},{id:"自动化打开接收机并选择输入源",text:"自动化：打开接收机并选择输入源",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"设备没有响应",text:"设备没有响应",depth:3},{id:"选择音源或声音模式没有任何效果",text:"选择音源或声音模式没有任何效果",depth:3},{id:"移除红外发射器后集成设置失败",text:"移除红外发射器后集成设置失败",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"NAD 红外",headingTitle:"NAD 红外",frontmatter:{title:"NAD 红外",ha_categories:["media_entertainment.speakers_audio"],ha_release:2026.12,ha_iot_class:"Assumed State",ha_codeowners:["@rrooggiieerr"],ha_domain:"nad_infrared",ha_config_flow:!0,ha_platforms:["media_player"],ha_integration_type:"device",ha_quality_scale:"silver",ha_category:["Speakers & audio"],description:"通过红外发射器控制 NAD 接收机、功放、CD 播放机和卡座的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"通过红外发射器控制 NAD 接收机、功放、CD 播放机和卡座的集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:a})}}]);