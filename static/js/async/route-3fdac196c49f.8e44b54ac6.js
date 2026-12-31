"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ai"],{In(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),d=r.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",hr:"hr",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"android-debug-bridge",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-debug-bridge",children:"#"}),"Android Debug Bridge"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Android Debug Bridge"})," 集成 允许您控制 Android 设备或 ",(0,i.jsx)(e.a,{href:"https://www.amazon.com/b/?node=8521791011",rel:"noopener noreferrer",target:"_blank",children:"Amazon Fire TV"})," 设备。"]}),`
`,(0,i.jsx)(d.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
设置此 集成 时，建议您不要使用 ADB 服务器，而应使用内置的 Python ADB 实现。这可以简化设置，并使问题排查更容易。如果此方法存在稳定性问题，则您可能希望尝试使用 ADB 服务器。有关更多信息，请参阅 `,(0,i.jsx)(e.a,{href:"#adb-setup",children:"ADB 设置"})," 部分。"]})}),`
`,(0,i.jsxs)(e.h2,{id:"设备准备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备准备",children:"#"}),"设备准备"]}),`
`,(0,i.jsx)(e.p,{children:"要设置您的设备，您需要找到其 IP 地址并启用 ADB 调试。对于 Android 设备，请查阅您设备的文档。"}),`
`,(0,i.jsx)(e.p,{children:"对于 Fire TV 设备，说明如下："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`在您的 Amazon Fire TV 上开启 ADB 调试：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"在主界面（启动器）上，选择“设置”。"}),`
`,(0,i.jsx)(e.li,{children:"选择“我的 Fire TV”>“开发者选项”。"}),`
`,(0,i.jsx)(e.li,{children:"选择“ADB 调试”。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`查找 Amazon Fire TV 设备的 IP 地址：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"在主界面（启动器）上，选择“设置”。"}),`
`,(0,i.jsx)(e.li,{children:"选择“我的 Fire TV”>“关于”>“网络”。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果“设置”中没有“开发者选项”，请选择“我的 Fire TV”，并在“关于”上按按钮七次。请注意，在某些 Fire TV 设备上（例如 Insignia F30 系列），在您登录设备上的 Amazon 账户之前，无法启用“开发者选项”。"}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Android Debug Bridge device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=androidtv",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=androidtv",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Android Debug Bridge"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,i.jsx)(e.p,{children:"要为 Android Debug Bridge 定义选项，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在 Home Assistant 中，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"如果配置了多个 Android Debug Bridge 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此设备的选项。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/screenshots/device-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["编辑选项，然后选择 ",(0,i.jsx)(e.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"配置应用程序列表"})}),"：在此处可以定义后端库不会自动检测到的应用程序，其中键是应用 ID，值是将显示在 UI 中的应用名称。如果未提供名称，并且启用了 ",(0,i.jsx)(e.code,{children:"Exclude apps with unknown name"})," 选项，则该应用将永远不会显示在源列表中。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"将正在运行的应用检索为源列表"})}),"：是否将正在运行的应用检索为源列表。如果选中此选项，将检索正在运行的应用并将其用作源。如果未选中，则只有一个源：当前应用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"排除名称未知的应用"})}),"：从源列表中排除名称未知的应用。如果选中此选项，则源中只会列出在 ",(0,i.jsx)(e.code,{children:"Configured Application List"})," 选项中配置的应用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"用于专辑封面截屏的间隔（分钟）"})}),"：每隔多少分钟对设备截屏一次并将其显示为专辑封面。当前台应用发生变化时，也会进行新的截屏。截屏可能会使某些设备变慢。设置为 0 可将其关闭。默认值为 5，最大值为 15。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"ADB shell 关闭命令"})}),"：用于覆盖默认关闭命令的 ADB shell 命令。留空以使用默认值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"ADB shell 开启命令"})}),"：用于覆盖默认开启命令的 ADB shell 命令。留空以使用默认值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"配置状态检测规则"})}),"：在此处可以配置规则列表，其中规则键是应用 ID，值是状态检测规则列表。例如，检测规则的有效值为 ",(0,i.jsx)(e.code,{children:'["standby", {"playing":{"media_session_state":4}}, {"paused":{"media_session_state":3, "wake_lock_size":4}}]'}),"。请注意，规则值必须始终放在方括号（",(0,i.jsx)(e.code,{children:"[...]"}),"）内。有关更多信息，请参阅",(0,i.jsx)(e.a,{href:"#custom-state-detection",children:"自定义状态检测"}),"部分。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"adb-设置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adb-设置",children:"#"}),"ADB 设置"]}),`
`,(0,i.jsx)(e.p,{children:"此集成通过向您的 Android / Fire TV 设备发送 ADB 命令来工作。有两种方法可以实现这一点。"}),`
`,(0,i.jsx)(d.P,{type:"important",title:"Important",children:(0,i.jsx)(e.p,{children:`
首次连接到您的设备时，您的 Android / Fire TV 上会出现一个对话框，要求您批准连接。勾选“始终允许从此设备连接”复选框，然后点击“确定”。`})}),`
`,(0,i.jsxs)(e.h3,{id:"1-python-adb-实现",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#1-python-adb-实现",children:"#"}),"1. Python ADB 实现"]}),`
`,(0,i.jsxs)(e.p,{children:["默认方法是使用 ",(0,i.jsx)(e.code,{children:"adb-shell"})," Python 包连接到您的设备。从 Home Assistant 0.101 起，如果身份验证需要密钥，而 ",(0,i.jsx)(e.code,{children:"ADB Key"})," 设置选项未提供该密钥，则 Home Assistant 会为您生成一个密钥。"]}),`
`,(0,i.jsx)(e.p,{children:"在 Home Assistant 0.101 之前，此方法对较新的设备效果不佳。已经努力解决这些问题，但如果您遇到问题，则应使用 ADB 服务器选项。"}),`
`,(0,i.jsxs)(e.h3,{id:"2-adb-服务器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#2-adb-服务器",children:"#"}),"2. ADB 服务器"]}),`
`,(0,i.jsx)(e.p,{children:"第二种选择是使用 ADB 服务器连接到您的 Android 和 Fire TV 设备。"}),`
`,(0,i.jsxs)(e.p,{children:["使用此方法，Home Assistant 会将 ADB 命令发送到服务器，服务器随后将这些命令发送到 Android / Fire TV 设备，并向 Home Assistant 报告。要使用此选项，请将 ",(0,i.jsx)(e.code,{children:"adb_server_ip"})," 选项添加到您的配置中。如果您在与 Home Assistant 相同的机器上运行服务器，则可以将此值设置为 ",(0,i.jsx)(e.code,{children:"127.0.0.1"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"adb-故障排查",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#adb-故障排查",children:"#"}),"ADB 故障排查"]}),`
`,(0,i.jsx)(e.p,{children:"如果您的 Android 或 Fire TV 设备设置失败，则可能是您的 ADB 连接存在问题。以下是一些可能的原因。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"设备的 IP 地址不正确。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"您的设备上未启用 ADB。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"您已从另一台设备通过 ADB 连接到该 Android / Fire TV。只能连接一台设备，因此请断开另一台设备，重启 Android / Fire TV（以确保万无一失），然后重启 Home Assistant。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["您需要批准 ADB 连接；请参阅上文 ",(0,i.jsx)(e.a,{href:"#adb-setup",children:"ADB 设置"})," 部分中的说明。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"某些 Android 设备（例如运行 Android TV 的 Philips 电视）仅通过其 Wi-Fi 接口接受初始 ADB 连接请求。如果您的电视使用有线连接，则需要将其连接到 Wi-Fi 并再次尝试初始连接。一旦通过 Wi-Fi 授予身份验证，您也可以通过有线接口连接到电视。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果您的设备断开 Wi-Fi，导致 ADB 连接中断并使 实体 在 Home Assistant 中变为不可用，您可以安装唤醒锁定实用程序（例如 ",(0,i.jsx)(e.a,{href:"https://github.com/d4rken/wakelock-revamp",rel:"noopener noreferrer",target:"_blank",children:"Wakelock"}),"）来防止这种情况发生。一些用户报告了 Xiaomi Mi Box 设备的此问题。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["如果您使用上文提到的 ",(0,i.jsx)(e.a,{href:"#1-python-adb-implementation",children:"Python ADB 实现"})," 方法，则较新的设备可能存在一些问题。在这种情况下，您应改用 ",(0,i.jsx)(e.a,{href:"#2-adb-server",children:"ADB 服务器"})," 方法。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"设备仅提供无线调试"}),`
`,(0,i.jsxs)(e.p,{children:["某些搭载较新 Android 版本的设备仅提供",(0,i.jsx)(e.strong,{children:"无线调试"}),"，而不是端口 5555 上的 ADB。该屏幕上显示的连接端口不是 5555，并且可能会变化。要将此类设备切换到端口 5555，请使用安装了 ",(0,i.jsx)(e.a,{href:"https://developer.android.com/tools/releases/platform-tools",rel:"noopener noreferrer",target:"_blank",children:"Android SDK Platform Tools"})," 的计算机："]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在设备上，开启",(0,i.jsx)(e.strong,{children:"无线调试"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["选择",(0,i.jsx)(e.strong,{children:"使用配对码配对设备"}),"。使用该处显示的地址运行以下命令，并在提示时输入配对码："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"adb"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" pair"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"pairing_por"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["返回主",(0,i.jsx)(e.strong,{children:"无线调试"}),"屏幕。它会显示一个使用不同端口的地址。连接到该地址："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"adb"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" connect"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"por"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["将 ADB 切换到端口 5555。与",(0,i.jsx)(e.strong,{children:"无线调试"}),"不同，端口 5555 上的连接未加密，因此仅在您信任的网络上使用："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"adb"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -s"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" <"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"i"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"p"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"por"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"t"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:">"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" tcpip"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 5555"})]})})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"在 Home Assistant 中，使用设备的 IP 地址和端口 5555 设置该集成。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["不同设备和软件版本的行为有所不同，并且您可能需要在设备重启后重复这些步骤。有关更多信息，请参阅 ",(0,i.jsx)(e.a,{href:"https://developer.android.com/tools/adb",rel:"noopener noreferrer",target:"_blank",children:"Android Debug Bridge 文档"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"设备不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备不可用",children:"#"}),"设备不可用"]}),`
`,(0,i.jsx)(e.p,{children:"某些设备（例如 Insignia F30 系列）在关机后会从网络中消失。这表现为设备在 Home Assistant 中变为不可用（日志显示 TCP 超时错误）、从网络中消失，并且不响应 ping。通常，在关机状态下，每小时中约有 50 分钟会出现这种情况。可以通过在设备上打开“设置”应用，并使用“显示和声音”->“电源控制”->“电视屏幕关闭时的语音命令”来修复此问题。将此值更改为“开启”，并接受有关功耗增加的警告。这将使设备始终保持监听网络，以便可以通过 Home Assistant 将其开启。请注意，在拔下电源或断电后，需要先手动开启设备一次，此设置才会再次生效。"}),`
`,(0,i.jsxs)(e.h2,{id:"启动和停止应用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动和停止应用",children:"#"}),"启动和停止应用"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"media_player.select_source"})," 动作允许您在设备上启动应用。将应用 ID 作为 ",(0,i.jsx)(e.code,{children:"source"})," 提供。您还可以通过在应用 ID 前加上 ",(0,i.jsx)(e.code,{children:"!"})," 来停止应用。例如，您可以定义 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"})," 来按如下方式启动和停止 Netflix："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"start_netflix"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.fire_tv_living_room"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "com.netflix.ninja"'})]}),`
`,(0,i.jsx)(e.span,{className:"line"}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"stop_netflix"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  sequence"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.fire_tv_living_room"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "!com.netflix.ninja"'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"动作列表",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"自定义状态检测",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自定义状态检测",children:"#"}),"自定义状态检测"]}),`
`,(0,i.jsxs)(e.p,{children:["Android Debug Bridge 集成 通过定期轮询 Android / Fire TV 设备并收集少量属性来工作。不幸的是，没有一种所有应用都遵循的标准 API 来确定设备状态。相反，后端 ",(0,i.jsx)(e.code,{children:"androidtv"})," 包使用其收集的三个属性来确定状态：",(0,i.jsx)(e.code,{children:"audio_state"}),"、",(0,i.jsx)(e.code,{children:"media_session_state"})," 和 ",(0,i.jsx)(e.code,{children:"wake_lock_size"}),"。确定状态的正确逻辑因当前应用而异，后端 ",(0,i.jsx)(e.code,{children:"androidtv"})," 包为少数应用实现了特定于应用的状态检测逻辑。当然，为 ",(0,i.jsx)(e.code,{children:"androidtv"})," 包中的每个应用实现自定义逻辑并不可行。此外，正确的状态检测逻辑可能因设备和设备配置而异。"]}),`
`,(0,i.jsxs)(e.p,{children:["此问题的解决方案是 ",(0,i.jsx)(e.code,{children:"state_detection_rules"})," 配置参数，它允许您提供自己的状态检测规则。键是应用 ID，值是按顺序评估的规则列表。有效规则包括："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"'standby'"}),"、",(0,i.jsx)(e.code,{children:"'playing'"}),"、",(0,i.jsx)(e.code,{children:"'paused'"}),"、",(0,i.jsx)(e.code,{children:"'idle'"})," 或 ",(0,i.jsx)(e.code,{children:"'off'"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果这不是映射，则当此应用是当前应用时，将始终报告此状态"}),`
`,(0,i.jsxs)(e.li,{children:[`如果这是一个映射，则其条目是将要检查的条件。如果所有条件都为真，则将报告此状态。有效条件涉及 3 个属性（参见上面的示例配置）：
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"'media_session_state'"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"'audio_state'"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.code,{children:"'wake_lock_size'"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"'media_session_state'"})," = 尝试使用 ",(0,i.jsx)(e.code,{children:"media_session_state"})," 属性来确定状态"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"'audio_state'"})," = 尝试使用 ",(0,i.jsx)(e.code,{children:"audio_state"})," 属性来确定状态"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["要确定这些规则应该是什么，您可以使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/androidtv.adb_command/index.html",children:"ADB 命令"})," 动作并搭配命令 ",(0,i.jsx)(e.code,{children:"GET_PROPERTIES"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"遥控器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成支持 ",(0,i.jsx)(e.code,{children:"remote"})," 平台。遥控器允许您使用 ",(0,i.jsx)(e.code,{children:"remote.send_command"})," 动作向设备发送命令。您可以向 Android / Fire TV 设备发送按键或 ADB shell 命令。支持的按键因 Android 型号和版本而异。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"完整键码列表"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"电源键"})}),`





























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"按键"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"POWER"'}),(0,i.jsx)(e.td,{children:"电源切换"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SLEEP"'}),(0,i.jsx)(e.td,{children:"睡眠模式"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"RESUME"'}),(0,i.jsx)(e.td,{children:"恢复"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SUSPEND"'}),(0,i.jsx)(e.td,{children:"挂起模式"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"WAKEUP"'}),(0,i.jsx)(e.td,{children:"唤醒"})]})]})]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"输入键"})}),`





















































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"按键"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"COMPONENT1"'}),(0,i.jsx)(e.td,{children:"分量 1"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"COMPONENT2"'}),(0,i.jsx)(e.td,{children:"分量 2"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"COMPOSITE1"'}),(0,i.jsx)(e.td,{children:"复合 1"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"COMPOSITE2"'}),(0,i.jsx)(e.td,{children:"复合 2"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"HDMI1"'}),(0,i.jsx)(e.td,{children:"HDMI 输出端口 1"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"HDMI2"'}),(0,i.jsx)(e.td,{children:"HDMI 输出端口 2"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"HDMI3"'}),(0,i.jsx)(e.td,{children:"HDMI 输出端口 3"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"HDMI4"'}),(0,i.jsx)(e.td,{children:"HDMI 输出端口 4"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"INPUT"'}),(0,i.jsx)(e.td,{children:"切换输入"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SAT"'}),(0,i.jsx)(e.td,{children:"卫星"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"VGA"'}),(0,i.jsx)(e.td,{children:"VGA"})]})]})]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"音量键"})}),`





















`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"按键"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"VOLUME_DOWN"'}),(0,i.jsx)(e.td,{children:"音量减小"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"VOLUME_UP"'}),(0,i.jsx)(e.td,{children:"音量增大"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"MUTE"'}),(0,i.jsx)(e.td,{children:"静音"})]})]})]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"颜色键"})}),`

























`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"按键"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"BLUE"'}),(0,i.jsx)(e.td,{children:"蓝色"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"GREEN"'}),(0,i.jsx)(e.td,{children:"绿色"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"YELLOW"'}),(0,i.jsx)(e.td,{children:"黄色"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"RED"'}),(0,i.jsx)(e.td,{children:"红色"})]})]})]}),`
`,(0,i.jsx)(e.hr,{}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"其他键"})}),`





































































































`,(0,i.jsxs)(e.table,{children:[(0,i.jsx)(e.thead,{children:(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.th,{children:"按键"}),(0,i.jsx)(e.th,{children:"描述"})]})}),(0,i.jsxs)(e.tbody,{children:[(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"BACK"'}),(0,i.jsx)(e.td,{children:"返回"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"CENTER"'}),(0,i.jsx)(e.td,{children:"中央"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"DOWN"'}),(0,i.jsx)(e.td,{children:"向下"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"END"'}),(0,i.jsx)(e.td,{children:"结束"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"ENTER"'}),(0,i.jsx)(e.td,{children:"回车"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"ESCAPE"'}),(0,i.jsx)(e.td,{children:"退出"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"FAST_FORWARD"'}),(0,i.jsx)(e.td,{children:"快进"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"HOME"'}),(0,i.jsx)(e.td,{children:"主页"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"LEFT"'}),(0,i.jsx)(e.td,{children:"向左"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"MENU"'}),(0,i.jsx)(e.td,{children:"菜单"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"MOVE_HOME"'}),(0,i.jsx)(e.td,{children:"移动主页"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"PAIRING"'}),(0,i.jsx)(e.td,{children:"配对"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"REWIND"'}),(0,i.jsx)(e.td,{children:"快退"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"RIGHT"'}),(0,i.jsx)(e.td,{children:"向右"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SEARCH"'}),(0,i.jsx)(e.td,{children:"搜索"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SETTINGS"'}),(0,i.jsx)(e.td,{children:"设置"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SYSDOWN"'}),(0,i.jsx)(e.td,{children:"系统向下"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SYSLEFT"'}),(0,i.jsx)(e.td,{children:"系统向左"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SYSRIGHT"'}),(0,i.jsx)(e.td,{children:"系统向右"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"SYSUP"'}),(0,i.jsx)(e.td,{children:"系统向上"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"TEXT"'}),(0,i.jsx)(e.td,{children:"文本"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"TOP"'}),(0,i.jsx)(e.td,{children:"顶部"})]}),(0,i.jsxs)(e.tr,{children:[(0,i.jsx)(e.td,{children:'"UP"'}),(0,i.jsx)(e.td,{children:"向上"})]})]})]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["您还可以使用语法 ",(0,i.jsx)(e.code,{children:"input keyevent {key}"})," 发送其他 Android 按键，将 ",(0,i.jsx)(e.code,{children:"{key}"})," 替换为 Android 数字按键事件。有关详细信息，请参阅 ",(0,i.jsx)(e.a,{href:"https://developer.android.com/reference/android/view/KeyEvent",rel:"noopener noreferrer",target:"_blank",children:"Android TV KeyEvent"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"发送命令序列的示例："})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  device_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 12345f9b4c9863e28ddd52c87dcebe05"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"MENU"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"RIGHT"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"UP"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"UP"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"ENTER"})]}),`
`,(0,i.jsx)(e.span,{className:"line"})]})})})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fandroidtv.md"]={toc:[{id:"设备准备",text:"设备准备",depth:2},{id:"配置",text:"配置",depth:2},{id:"选项",text:"选项",depth:2},{id:"adb-设置",text:"ADB 设置",depth:2},{id:"1-python-adb-实现",text:"1. Python ADB 实现",depth:3},{id:"2-adb-服务器",text:"2. ADB 服务器",depth:3},{id:"adb-故障排查",text:"ADB 故障排查",depth:2},{id:"设备不可用",text:"设备不可用",depth:2},{id:"启动和停止应用",text:"启动和停止应用",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"自定义状态检测",text:"自定义状态检测",depth:2},{id:"遥控器",text:"遥控器",depth:2}],title:"Android Debug Bridge",headingTitle:"Android Debug Bridge",frontmatter:{title:"Android Debug Bridge",ha_release:"0.7.6",ha_domain:"androidtv",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@JeffLIrion","@ollo69"],ha_platforms:["diagnostics","media_player","remote"],description:"有关如何将 Android 和 Fire TV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 Android 和 Fire TV 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:c})}}]);