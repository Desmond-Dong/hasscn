"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1ng"],{a7T(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"samsung-tv-via-exlink",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#samsung-tv-via-exlink",children:"#"}),"Samsung TV via ExLink"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"通过 ExLink 连接的三星电视"}),"集成允许您通过连接三星消费级电视的 RS-232 串口来控制它们，该串口由三星以 ",(0,i.jsx)(e.strong,{children:"ExLink"}),"（也写作 EX-Link 或 EXT Link）的名称销售。由于 Home Assistant 直接与电视通信，控制是本地且快速的，并且它也适用于缺乏智能功能或网络连接的电视。"]}),`
`,(0,i.jsx)(e.p,{children:"通过 ExLink 控制电视比使用电视的网络或红外接口更可靠、响应更迅速。它还允许您控制没有智能功能或网络连接的电视。"}),`
`,(0,i.jsxs)(e.p,{children:["此集成仅使用串口控制协议；它不使用电视的网络或 Wi-Fi API。如需网络控制，请改用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/samsungtv/index.html",children:"Samsung Smart TV"})," 集成。"]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(e.p,{children:"以下设备已通过此集成进行测试："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Samsung The Frame（LS03B，2022 年），使用 3.5 mm 线缆"}),`
`,(0,i.jsx)(e.li,{children:"Samsung QN55S84FAFXZC，使用 3.5 mm 线缆"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"一般来说，凡是带有 ExLink 控制端口的三星消费级电视（The Frame、Q 系列、8000 系列及类似型号）均受支持。"}),`
`,(0,i.jsx)(e.p,{children:"三星电视以以下两种方式之一提供 ExLink："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"原生 3.5 mm ExLink 插孔，见于较高端的机型（Q70 及以上）。"}),`
`,(0,i.jsx)(e.li,{children:"USB 端口配合三星专有的 USB 转 ExLink 加密狗，用于 8000 和 Q60 系列。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"不支持的设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"没有 ExLink 插孔且不支持三星 USB 转 ExLink 加密狗的三星电视。"}),`
`,(0,i.jsx)(e.li,{children:"使用 MDC 协议而非 ExLink 的三星商用显示器。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成需要与您的设备进行串行连接。您可以将设备连接到运行 Home Assistant 的系统上的串行端口，也可以通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome"})," 串行代理在网络中访问该设备。更多详情，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/connectivity/serial/index.html#setting-up-a-serial-connection-in-home-assistant",children:"设置串行连接"}),"。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"在三星电视上，将串口线缆连接到 ExLink 插孔，或使用三星 USB 转 ExLink 加密狗。串口设置为 9600 波特率、8 个数据位、无校验位、1 个停止位（8N1）。"}),`
`,(0,i.jsxs)(e.li,{children:["在使用 USB 转 ExLink 加密狗的电视上，必须在电视的隐藏服务菜单中启用 ",(0,i.jsx)(e.strong,{children:"EXT Link Support"})," 和 ",(0,i.jsx)(e.strong,{children:"USB Serial"}),"。要打开该菜单，请在电视关机状态下，使用红外遥控器依次按下 ",(0,i.jsx)(e.strong,{children:"Mute → 1 → 8 → 2 → Power"}),"。这些设置的具体位置因型号而异，请查阅您电视的文档。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Samsung TV via ExLink device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=samsung_exlink",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=samsung_exlink",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Samsung TV via ExLink"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Port"})}),"：电视所连接的串口。从 Home Assistant 发现的端口列表中选择，其中包括您的串口代理共享的端口。对于其他系统上的端口，请选择 ",(0,i.jsx)(e.strong,{children:"Enter manually"})," 并输入其 URL，例如 ",(0,i.jsx)(e.code,{children:"socket://192.168.1.10:4001"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"TV generation"})}),"：可选。选择您电视的代数，以便 Home Assistant 能将当前活动输入转换回命名源（例如 ",(0,i.jsx)(e.code,{children:"HDMI 1"}),"）。三星对每一代电视对此回读值的编码方式不同。如果您的型号未列出，请留空；您仍然可以切换源，但当前活动输入将仅根据 Home Assistant 发送的命令进行跟踪。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"此集成为电视添加一个媒体播放器实体。"}),`
`,(0,i.jsxs)(e.h3,{id:"媒体播放器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsx)(e.p,{children:"对于受支持的电视，您可以使用 Home Assistant："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"打开和关闭电视。"}),`
`,(0,i.jsx)(e.li,{children:"更改音量，以及增大或减小音量。"}),`
`,(0,i.jsx)(e.li,{children:"使电视静音和取消静音。"}),`
`,(0,i.jsx)(e.li,{children:"选择输入源。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"遥控器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,i.jsxs)(e.p,{children:["此集成还会为电视创建一个遥控器实体。您可以使用它打开或关闭电视，或通过 ",(0,i.jsx)(e.a,{href:"/home-assistant/actions/remote.send_command/index.html",children:(0,i.jsx)(e.strong,{children:"Send remote command"})})," 动作发送一个或多个遥控器按键命令。请使用 Samsung ExLink 按键名称，例如 ",(0,i.jsx)(e.code,{children:"KEY_HOME"})," 或 ",(0,i.jsx)(e.code,{children:"KEY_VOLUP"}),"。完整列表请参阅 ",(0,i.jsx)(e.a,{href:"https://github.com/home-assistant-libs/samsung-exlink/blob/main/src/samsung_exlink/const.py",rel:"noopener noreferrer",target:"_blank",children:"samsung-exlink 库中的按键名称"}),"。某个按键是否有效取决于您的电视型号。"]}),`
`,(0,i.jsx)(e.p,{children:"遥控器实体的状态跟随电视报告的电源状态。当串口连接丢失时，它将变为不可用。"}),`
`,(0,i.jsx)(e.p,{children:"要从用户界面发送按键命令："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Send remote command"}),"（",(0,i.jsx)(e.code,{children:"remote.send_command"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Add target"})," 并选择您电视的遥控器实体。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"Command"})," 中输入 ",(0,i.jsx)(e.code,{children:"KEY_HOME"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Perform action"}),"。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢 YAML，请使用以下动作并指定您电视的遥控器实体 ID："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.send_command"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" remote.samsung_tv"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  command"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" KEY_HOME"})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"三星电视不会通过 ExLink 主动报告变化，因此 Home Assistant 每 5 秒轮询一次电视的电源状态、音量、静音状态和输入源。"}),`
`,(0,i.jsx)(e.p,{children:"当电视处于待机状态时，它不会响应状态查询。这被视为电视已关闭（而非不可用），并且音量、静音和输入源控件仅在电视开机后才会提供。"}),`
`,(0,i.jsx)(e.p,{children:"只有在设置过程中选择了电视代数，才会从电视回读当前活动输入源。否则，显示的源反映的是 Home Assistant 最后选择的输入，使用电视自带遥控器所做的更改将不会被检测到。"}),`
`,(0,i.jsxs)(e.h2,{id:"自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"此集成的真正威力在于将电视与您家中的其他设备联系起来。"}),`
`,(0,i.jsx)(a.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"当所有人离开家时关闭电视",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当所有人离开家时关闭电视",children:"#"}),"当所有人离开家时关闭电视"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn off the living room TV when away"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" zone.home"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_off"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.samsung_tv"})]})]})})}),`
`,(0,i.jsxs)(e.h3,{id:"在开启电影之夜时切换到-hdmi-输入",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在开启电影之夜时切换到-hdmi-输入",children:"#"}),"在开启电影之夜时切换到 HDMI 输入"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Movie night switches the TV to HDMI 1"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_boolean.movie_night"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.turn_on"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.samsung_tv"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.select_source"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" media_player.samsung_tv"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          source"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "HDMI 1"'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"当电视处于待机状态时，它只接受开机命令。音量、静音和输入源控件在电视开机之前是隐藏的。"}),`
`,(0,i.jsx)(e.li,{children:"回读当前活动输入源需要在设置过程中选择一个已知的电视代数。否则，显示的输入仅反映 Home Assistant 最后选择的内容。"}),`
`,(0,i.jsx)(e.li,{children:"不同代的三星电视对源回读值的编码方式不同。如果您的型号不在已知代数列表中，则无法自动命名当前活动输入。"}),`
`,(0,i.jsx)(e.li,{children:"某些电视和固件完全不响应状态查询。在这些设备上，电源状态和其他属性仅根据 Home Assistant 发送的命令进行跟踪。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"无法设置设备",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置设备",children:"#"}),"无法设置设备"]}),`
`,(0,i.jsxs)(e.h4,{id:"症状failed-to-connect",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状failed-to-connect",children:"#"}),'症状："Failed to connect"']}),`
`,(0,i.jsx)(e.p,{children:'在尝试设置集成时，表单显示消息 "Failed to connect"。'}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 无法通过串口与电视通信。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(e.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在使用 USB 转 ExLink 加密狗的电视上，确保在电视的服务菜单中启用了 ",(0,i.jsx)(e.strong,{children:"EXT Link Support"})," 和 ",(0,i.jsx)(e.strong,{children:"USB Serial"}),"（要打开该菜单，请在电视关机状态下依次按下 ",(0,i.jsx)(e.strong,{children:"Mute → 1 → 8 → 2 → Power"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您使用 3.5 mm ExLink 插孔，请尝试在电视设置中关闭 ",(0,i.jsx)(e.strong,{children:"USB Serial"}),"。在某些型号上，启用此设置会禁用 3.5 mm 连接。"]}),`
`,(0,i.jsx)(e.li,{children:"检查线缆是否已连接到电视的 3.5 mm ExLink 插孔（或三星 USB 转 ExLink 加密狗），并且已完全插紧。"}),`
`,(0,i.jsx)(e.li,{children:"确认选择了正确的串口，并且没有其他软件正在使用它。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"电视变为不可用",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电视变为不可用",children:"#"}),"电视变为不可用"]}),`
`,(0,i.jsx)(e.p,{children:"如果串口连接丢失，实体会变为不可用，Home Assistant 会自动重新连接。请检查线缆，对于网络串口代理，请检查 Home Assistant 与代理之间的网络连接。"}),`
`,(0,i.jsx)(e.p,{children:"请注意，处于待机状态的电视显示为关闭，而非不可用。只有当串口连接本身断开时，实体才会变为不可用。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsamsung_exlink.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"遥控器",text:"遥控器",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"当所有人离开家时关闭电视",text:"当所有人离开家时关闭电视",depth:3},{id:"在开启电影之夜时切换到-hdmi-输入",text:"在开启电影之夜时切换到 HDMI 输入",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置设备",text:"无法设置设备",depth:3},{id:"症状failed-to-connect",text:'症状："Failed to connect"',depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"电视变为不可用",text:"电视变为不可用",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Samsung TV via ExLink",headingTitle:"Samsung TV via ExLink",frontmatter:{title:"Samsung TV via ExLink",ha_release:2026.9,ha_domain:"samsung_exlink",ha_integration_type:"device",ha_category:["TV & streaming"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@balloob"],ha_platforms:["media_player","remote"],description:"有关如何通过 ExLink（RS-232）串口将三星电视集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何通过 ExLink（RS-232）串口将三星电视集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);