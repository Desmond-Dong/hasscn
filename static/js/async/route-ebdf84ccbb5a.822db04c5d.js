"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["q0w"],{og(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"sony-bravia-tv",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sony-bravia-tv",children:"#"}),"Sony Bravia TV"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sony Bravia TV"})," 集成 集成允许您从 Home Assistant 控制 ",(0,i.jsx)(e.a,{href:"https://www.sony.com/",rel:"noopener noreferrer",target:"_blank",children:"Sony Bravia TV"}),"。您可以打开和关闭电视、调节音量、切换输入源、打开应用、切换电视频道，以及发送遥控器命令，例如从仪表盘或 自动化 自动化中进行操作。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"以下设备已知可被该集成支持："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["几乎所有 ",(0,i.jsx)(e.a,{href:"https://info.tvsideview.sony.net/en_ww/home_device.html#bravia",rel:"noopener noreferrer",target:"_blank",children:"2013 年及更新的 Sony Bravia TV 型号"})]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"不支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"以下设备不受该集成支持："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["2013 年之前的 Sony Bravia TV 型号。您可以改用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/hdmi_cec/index.html",children:"HDMI-CEC"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/broadlink/index.html",children:"Broadlink"})," 或 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/kodi/index.html",children:"Kodi"})," 集成来控制这些电视。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"该集成通过您的本地网络连接到电视。在添加集成之前，请在电视上允许远程控制，并选择 Home Assistant 的身份验证方式。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"打开电视，并将其连接到与 Home Assistant 相同的网络。"}),`
`,(0,i.jsxs)(e.li,{children:["在电视上，进入 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"Network"})," > ",(0,i.jsx)(e.strong,{children:"Remote device settings"}),"，并启用 ",(0,i.jsx)(e.strong,{children:"Control remotely"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[`选择以下两种身份验证方式之一：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Pre-shared key (PSK)"}),"（预共享密钥）：您在电视上定义的密钥。推荐使用此方式，因为它更可靠、更稳定。要进行设置，请进入 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"Network"})," > ",(0,i.jsx)(e.strong,{children:"Home Network Setup"})," > ",(0,i.jsx)(e.strong,{children:"IP Control"}),"，将 ",(0,i.jsx)(e.strong,{children:"Authentication"})," 设置为 ",(0,i.jsx)(e.strong,{children:"Normal and Pre-Shared Key"})," 或 ",(0,i.jsx)(e.strong,{children:"Pre-Shared Key"}),"，然后输入您选择的密钥。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"PIN code"}),"（PIN 码）：在设置过程中，电视会在屏幕上显示 PIN 码。此方式无需在电视上进行额外设置。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["菜单标题可能因型号而略有不同。如有需要，请参阅您型号的",(0,i.jsx)(e.a,{href:"https://www.sony.com/electronics/support/manuals",rel:"noopener noreferrer",target:"_blank",children:"用户手册"}),"。有关身份验证方式的更多信息，请参阅 Sony 文档中的 ",(0,i.jsx)(e.a,{href:"https://pro-bravia.sony.net/develop/integrate/ip-control/index.html#ip-control-authentication",rel:"noopener noreferrer",target:"_blank",children:"IP Control Authentication"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Sony Bravia TV device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=braviatv",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=braviatv",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Sony Bravia TV"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：电视的主机名或 IP 地址。例如，",(0,i.jsx)(e.code,{children:"192.168.1.100"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Use PSK authentication"})}),"：启用此选项以使用预共享密钥（PSK）而非 PIN 码进行身份验证。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Use SSL connection"})}),"：仅当您的电视支持 SSL 连接时才启用此选项。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"PIN code"})}),"：电视上显示的 PIN 码。仅当您使用 PIN 码身份验证时，Home Assistant 才会要求输入。如果电视未显示 PIN 码，请参阅",(0,i.jsx)(e.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"PSK"})}),"：您在电视上定义的预共享密钥。仅当您使用 PSK 身份验证时，Home Assistant 才会要求输入。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sony Bravia TV"})," 集成提供以下实体。"]}),`
`,(0,i.jsxs)(e.h3,{id:"媒体播放器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(e.p,{children:"媒体播放器 实体 实体显示电视是开启还是关闭、当前输入源、音量级别以及正在播放的电视频道。您可以用它来："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"打开和关闭电视。"}),`
`,(0,i.jsx)(e.li,{children:"设置音量、逐步调节音量，以及静音或取消静音。"}),`
`,(0,i.jsx)(e.li,{children:"选择输入源，例如 HDMI 输入。"}),`
`,(0,i.jsx)(e.li,{children:"播放、暂停和停止播放。"}),`
`,(0,i.jsx)(e.li,{children:"跳到下一个或上一个曲目。观看电视时，这会切换到下一个或上一个频道。"}),`
`,(0,i.jsxs)(e.li,{children:["打开应用或切换到电视频道。详情请参阅",(0,i.jsx)(e.a,{href:"#opening-apps-and-channels-in-automations",children:"在自动化中打开应用和频道"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["浏览已安装的应用和电视频道。详情请参阅",(0,i.jsx)(e.a,{href:"#media-browser",children:"媒体浏览器"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"媒体浏览器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体浏览器",children:"#"}),"媒体浏览器"]}),`
`,(0,i.jsxs)(e.p,{children:["使用媒体浏览器，您可以查看所有已安装应用和电视频道的列表并启动它们。您可以从 Home Assistant 侧边菜单的 ",(0,i.jsx)(e.strong,{children:"Media"})," 部分访问媒体浏览器，或通过媒体播放器卡片上的 ",(0,i.jsx)(e.strong,{children:"Browse media"})," 按钮访问。"]}),`
`,(0,i.jsxs)(e.h4,{id:"在自动化中打开应用和频道",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中打开应用和频道",children:"#"}),"在自动化中打开应用和频道"]}),`
`,(0,i.jsxs)(e.p,{children:["要从自动化或脚本中打开应用或切换到电视频道，请使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/media_player.play_media/index.html",children:(0,i.jsx)(e.strong,{children:"Play specified media"})})," 动作，并选择您的 Bravia TV 媒体播放器作为目标。"]}),`
`,(0,i.jsx)(e.p,{children:"电视会根据媒体内容 ID 选择最匹配的应用或频道。匹配可以使用频道号、精确的应用或频道名称、应用或频道名称的一部分，或 URI 字符串。"}),`
`,(0,i.jsxs)(e.h3,{id:"遥控器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,i.jsxs)(e.p,{children:["遥控器 实体 实体让您可以打开和关闭电视，并向其发送遥控器命令，就像按下电视遥控器上的按钮一样。使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/remote.send_command/index.html",children:(0,i.jsx)(e.strong,{children:"Send remote command"})})," 动作来发送命令。"]}),`
`,(0,i.jsxs)(e.h4,{id:"从自动化发送遥控器命令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从自动化发送遥控器命令",children:"#"}),"从自动化发送遥控器命令"]}),`
`,(0,i.jsx)(e.p,{children:"要从自动化或脚本发送 Bravia 遥控器命令："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(e.strong,{children:"Create automation"})," > ",(0,i.jsx)(e.strong,{children:"Create new automation"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(e.strong,{children:"When"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Then do"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"Add action"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择您要控制的对象。在 ",(0,i.jsx)(e.strong,{children:"By target"})," 下，选择 Bravia TV 遥控器。"]}),`
`,(0,i.jsxs)(e.li,{children:["从该目标显示的动作中，选择 ",(0,i.jsx)(e.strong,{children:"Send remote command"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"输入要发送的命令。"}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["可用命令取决于您的电视型号。要查看您的电视支持哪些命令，可以发送一个不受支持的命令（例如 ",(0,i.jsx)(e.code,{children:"Test"}),"），然后查看 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),"。日志消息会列出所有可用命令。您也可以在 diagnostics 诊断数据中找到它们，可从设备页面的 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=braviatv",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Settings > Devices & services > Sony Bravia TV in your Home Assistant instance."})})," 下载。"]}),`
`,(0,i.jsx)(e.p,{children:"一些常用命令包括："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Up"}),`
`,(0,i.jsx)(e.li,{children:"Down"}),`
`,(0,i.jsx)(e.li,{children:"Left"}),`
`,(0,i.jsx)(e.li,{children:"Right"}),`
`,(0,i.jsx)(e.li,{children:"Confirm"}),`
`,(0,i.jsx)(e.li,{children:"Return"}),`
`,(0,i.jsx)(e.li,{children:"Home"}),`
`,(0,i.jsx)(e.li,{children:"Exit"}),`
`,(0,i.jsx)(e.li,{children:"Rewind"}),`
`,(0,i.jsx)(e.li,{children:"Forward"}),`
`,(0,i.jsx)(e.li,{children:"ActionMenu"}),`
`,(0,i.jsx)(e.li,{children:"SyncMenu"}),`
`,(0,i.jsx)(e.li,{children:"Num0"}),`
`,(0,i.jsx)(e.li,{children:"Num1"}),`
`,(0,i.jsx)(e.li,{children:"Num2"}),`
`,(0,i.jsx)(e.li,{children:"Num3"}),`
`,(0,i.jsx)(e.li,{children:"Num4"}),`
`,(0,i.jsx)(e.li,{children:"Num5"}),`
`,(0,i.jsx)(e.li,{children:"Num6"}),`
`,(0,i.jsx)(e.li,{children:"Num7"}),`
`,(0,i.jsx)(e.li,{children:"Num8"}),`
`,(0,i.jsx)(e.li,{children:"Num9"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"按钮",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Restart"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：重启电视。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Terminate apps"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Description"}),"：关闭电视上正在运行的所有应用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"与-google-cast-一起使用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#与-google-cast-一起使用",children:"#"}),"与 Google Cast 一起使用"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sony Bravia TV"})," 集成 集成提供设备的电源状态、当前输入源和音量信息。它使您能够控制播放、运行应用以及发送遥控器命令。由于 Bravia REST API 的限制，它不提供应用中当前播放内容的信息（应用名称、媒体标题、时长、播放/暂停状态等）。反过来，",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/cast/index.html",children:"Google Cast"})," 集成不提供设备电源状态的可靠信息（例如在主屏幕上），并且无法控制不支持 ",(0,i.jsx)(e.a,{href:"https://developer.android.com/reference/android/media/session/MediaSession",rel:"noopener noreferrer",target:"_blank",children:"MediaSession"})," 的 Android 应用中的播放。不过，它可以显示受支持应用中正在播放内容的完整信息。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果您的电视运行 Android 或 Google TV，您可以将 Google Cast 集成与 Sony Bravia TV 集成一起使用。为方便起见，您可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/universal/index.html",children:"Universal Media Player"})," 集成将两个媒体播放器合并为一个。通用媒体播放器会自动选择合适的活动媒体播放器实体。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"YAML 配置示例"}),`
`,(0,i.jsxs)(e.p,{children:["将 ",(0,i.jsx)(e.code,{children:"media_player.sony_tv_native"})," 替换为您的 Sony Bravia TV 集成媒体播放器 实体 ID。将 ",(0,i.jsx)(e.code,{children:"media_player.sony_tv_cast"})," 替换为您的 Google Cast 集成媒体播放器 实体 ID。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"media_player"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" universal"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Sony TV"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    unique_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sony_tv_combined"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    device_class"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" tv"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    children"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player.sony_tv_cast"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    active_child_template"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% if state_attr('media_player.sony_tv_native', 'media_content_id') %}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"         media_player.sony_tv_native"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% endif %}"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    attributes"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native|source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      source_list"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native|source_list"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    browse_media_entity"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    commands"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      turn_off"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_off"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      turn_on"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_on"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      select_source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "{{ source }}"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_play"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.media_play"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_pause"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.media_pause"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_play_pause"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.media_play_pause"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_previous_track"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.media_previous_track"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      media_next_track"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.media_next_track"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.sony_tv_native"})]})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"sony-bravia-tv-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sony-bravia-tv-自动化示例",children:"#"}),"Sony Bravia TV 自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"这些示例展示了如何从自动化中打开应用、切换频道以及发送遥控器命令。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在设定时间打开-youtube",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在设定时间打开-youtube",children:"#"}),"自动化：在设定时间打开 YouTube"]}),`
`,(0,i.jsx)(e.p,{children:"此自动化每天晚上在 Bravia TV 上打开 YouTube 应用。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Trigger"}),"：Time：19:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Action"}),`：Play specified media
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Target"}),"：Bravia TV 媒体播放器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Media content ID"}),"：",(0,i.jsx)(e.code,{children:"YouTube"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Media content type"}),"：",(0,i.jsx)(e.code,{children:"app"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"在指定时间打开 YouTube 的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Open YouTube on the Bravia TV in the evening"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "19:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.play_media"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.bravia_tv"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        media_content_id: "YouTube"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        media_content_type: app"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化在早上切换到电视频道",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在早上切换到电视频道",children:"#"}),"自动化：在早上切换到电视频道"]}),`
`,(0,i.jsx)(e.p,{children:"此自动化在工作日早上将 Bravia TV 切换到频道 11。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Trigger"}),"：Time：07:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Condition"}),"：Time：周一至周五"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Action"}),`：Play specified media
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Target"}),"：Bravia TV 媒体播放器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Media content ID"}),"：",(0,i.jsx)(e.code,{children:"11"})]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Media content type"}),"：",(0,i.jsx)(e.code,{children:"channel"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"早上切换到电视频道的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Switch the Bravia TV to channel 11 on weekday mornings"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "07:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      weekday:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - mon"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - tue"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - wed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - thu"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - fri"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: media_player.play_media"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: media_player.bravia_tv"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        media_content_id: "11"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        media_content_type: channel"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化打开主屏幕后在电视菜单中向下移动",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化打开主屏幕后在电视菜单中向下移动",children:"#"}),"自动化：打开主屏幕后在电视菜单中向下移动"]}),`
`,(0,i.jsxs)(e.p,{children:["此自动化打开 Bravia TV 主屏幕，稍作等待，然后发送 ",(0,i.jsx)(e.code,{children:"Down"})," 命令。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Trigger"}),"：Time：20:00"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Action"}),`：Send remote command
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Target"}),"：Bravia TV 遥控器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command"}),"：",(0,i.jsx)(e.code,{children:"Home"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Action"}),`：Wait for time to pass（延迟）
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Duration"}),"：",(0,i.jsx)(e.code,{children:"00:00:02"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Action"}),`：Send remote command
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Target"}),"：Bravia TV 遥控器"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command"}),"：",(0,i.jsx)(e.code,{children:"Down"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"打开主屏幕后在电视菜单中向下移动的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Move down in the Bravia TV menu after opening home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "20:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: remote.send_command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: remote.bravia_tv"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        command: "Home"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    - delay: "00:00:02"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: remote.send_command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: remote.bravia_tv"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        command: "Down"'})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Sony Bravia TV"})," 集成通过本地网络 轮询 电视。当电视开启时，集成每 10 秒轮询一次。当电视处于待机状态时，集成每 2 分钟轮询一次。当电视在网络上宣告自身时（例如在您刚打开电视后），集成也会刷新数据。"]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["Bravia REST API 不提供应用中正在播放内容的信息，例如应用名称、媒体标题、时长或播放/暂停状态。当应用运行时，媒体播放器会显示 ",(0,i.jsx)(e.strong,{children:"Smart TV"})," 作为媒体标题。要获取这些信息，请将该集成与 ",(0,i.jsx)(e.a,{href:"#using-with-google-cast",children:"Google Cast"})," 一起使用。"]}),`
`,(0,i.jsx)(e.li,{children:"可用的遥控器命令取决于您的电视型号。"}),`
`,(0,i.jsxs)(e.li,{children:["由于集成会轮询电视，电视在待机时会保持其网络接口处于活动状态。这可能使电视的待机功耗增加到约 15 W。电视上安装的某些应用也会导致相同的行为。如果这对您很重要，您可以在集成的 ",(0,i.jsx)(e.strong,{children:"System options"})," 中禁用轮询，并使用自动化",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。这样，电视状态只会在该自动化运行时更新。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"电视不显示 PIN 码"}),`
`,(0,i.jsxs)(e.h3,{id:"症状设置过程中电视不显示-pin-码",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设置过程中电视不显示-pin-码",children:"#"}),"症状：设置过程中电视不显示 PIN 码"]}),`
`,(0,i.jsx)(e.p,{children:"当您使用 PIN 码身份验证设置集成时，电视不会在屏幕上显示 PIN 码。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"电视只会为它尚不认识的设备生成新的 PIN 码。如果您之前曾使用 PIN 码将此电视与任何 Home Assistant 实例配对，电视仍保留该注册信息，因此不会显示新的 PIN 码。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在电视上，进入 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"Network"})," > ",(0,i.jsx)(e.strong,{children:"Remote device settings"})," > ",(0,i.jsx)(e.strong,{children:"Deregister remote device"}),"，并移除 Home Assistant 的注册。菜单标题可能因型号而略有不同。如有需要，请参阅您型号的",(0,i.jsx)(e.a,{href:"https://www.sony.com/electronics/support/manuals",rel:"noopener noreferrer",target:"_blank",children:"用户手册"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"重新设置集成。电视现在会显示新的 PIN 码。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"集成记录错误且不响应命令"}),`
`,(0,i.jsxs)(e.h3,{id:"症状集成在日志中显示错误且不响应命令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成在日志中显示错误且不响应命令",children:"#"}),"症状：集成在日志中显示错误且不响应命令"]}),`
`,(0,i.jsxs)(e.p,{children:["有时，电视不响应来自 Home Assistant 的命令，并且 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})}),' 中包含以 "the Bravia API service is reloading" 或 "the Bravia API service is stuck" 结尾的消息。']}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["电视上提供 Sony Bravia REST API 的系统服务（称为 ",(0,i.jsx)(e.strong,{children:"WebApiCore"}),"）可能会自发重启或冻结。这种情况尤其发生在电视长时间未重启或正在运行高负载应用时。当电视内存不足时，Android TV 也可能停止该服务。在服务重启期间（大约需要 30 秒），API 不可用，与集成的任何交互都会在日志中产生错误。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["完全重启您的电视。按住遥控器上的 ",(0,i.jsx)(e.strong,{children:"Power"})," 按钮，然后选择 ",(0,i.jsx)(e.strong,{children:"Restart"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["为防止此问题，请定期重启电视。您还可以创建一个 自动化 自动化，使用集成的 ",(0,i.jsx)(e.strong,{children:"Restart"})," 按钮自动重启电视，例如每晚在电视关闭时执行。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果问题频繁出现，请重置 ",(0,i.jsx)(e.strong,{children:"WebApiCore"})," 服务。在电视上，进入 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"Apps"})," > ",(0,i.jsx)(e.strong,{children:"See all apps"}),"，选择 ",(0,i.jsx)(e.strong,{children:"WebApiCore"}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Clear data"}),"。"]}),`
`]}),`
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
`,(0,i.jsxs)(e.p,{children:["如果您使用 PIN 码身份验证设置了集成，移除集成后 Home Assistant 仍会保留在电视上的注册。要移除注册，请在电视上进入 ",(0,i.jsx)(e.strong,{children:"Settings"})," > ",(0,i.jsx)(e.strong,{children:"Network"})," > ",(0,i.jsx)(e.strong,{children:"Remote device settings"})," > ",(0,i.jsx)(e.strong,{children:"Deregister remote device"}),"，并移除 Home Assistant 条目。如果您使用预共享密钥（PSK）设置了集成，则电视上无需进行其他清理。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fbraviatv.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"媒体浏览器",text:"媒体浏览器",depth:4},{id:"在自动化中打开应用和频道",text:"在自动化中打开应用和频道",depth:4},{id:"遥控器",text:"遥控器",depth:3},{id:"从自动化发送遥控器命令",text:"从自动化发送遥控器命令",depth:4},{id:"按钮",text:"按钮",depth:3},{id:"与-google-cast-一起使用",text:"与 Google Cast 一起使用",depth:2},{id:"sony-bravia-tv-自动化示例",text:"Sony Bravia TV 自动化示例",depth:2},{id:"自动化在设定时间打开-youtube",text:"自动化：在设定时间打开 YouTube",depth:3},{id:"自动化在早上切换到电视频道",text:"自动化：在早上切换到电视频道",depth:3},{id:"自动化打开主屏幕后在电视菜单中向下移动",text:"自动化：打开主屏幕后在电视菜单中向下移动",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状设置过程中电视不显示-pin-码",text:"症状：设置过程中电视不显示 PIN 码",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状集成在日志中显示错误且不响应命令",text:"症状：集成在日志中显示错误且不响应命令",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Sony Bravia TV",headingTitle:"Sony Bravia TV",frontmatter:{title:"Sony Bravia TV",ha_release:.23,ha_domain:"braviatv",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@bieniu","@Drafteed"],ha_platforms:["button","diagnostics","media_player","remote"],description:"有关如何将 Sony Bravia TV 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Sony Bravia TV 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);