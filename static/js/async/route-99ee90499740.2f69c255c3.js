"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["im"],{kM(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"语音支持",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音支持",children:"#"}),"语音支持"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"语音支持"}),"（Voice support）集成 集成让您可以测试 Home Assistant 中的下一代语音功能。"]}),`
`,(0,r.jsxs)(e.p,{children:["它将 Home Assistant 连接到 ",(0,r.jsx)(e.strong,{children:"Voice Support"})," 应用，该应用会对您的语音卫星设备听到的内容提供第二重判断："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"唤醒词验证"}),'：您的卫星设备在设备本身上检测唤醒词。这一检测必须快速完成，所以它有点过于敏感。当卫星设备被唤醒时，Home Assistant 会将音频发送给该应用，由它使用一个大得多的模型进行校验。如果实际上并不是唤醒词，例如电视说出了听起来像 "Okay Nabu" 的话，该命令就会被丢弃，什么也不会发生。']}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"唤醒词后无需停顿"}),'：您可以将唤醒词和命令连在一起说，例如 "Okay Nabu, turn on the lights"。在没有下一代语音的情况下，您的卫星设备会播放唤醒提示音，您需要等它播放完再说话。开启下一代语音后，则没有唤醒提示音。']}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"命令结束检测"}),"：该应用还会监听您何时停止说话。它更擅长听清较小的声音和儿童的声音，因此您的命令被截断的情况会更少。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["下一代语音是 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/labs/index.html",children:"Home Assistant Labs"})," 中的预览功能。它仍在开发中，可能会有所变化。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["一个会向 Home Assistant 发送其被唤醒前那一段音频的语音卫星设备。",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/voice-pe/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Voice Preview Edition"})," 需要为此安装 beta 固件。请参阅",(0,r.jsx)(e.a,{href:"#installing-the-beta-firmware-on-the-voice-preview-edition",children:"在 Voice Preview Edition 上安装 beta 固件"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["该应用可以验证的唤醒词。它目前可以验证 ",(0,r.jsx)(e.strong,{children:"Okay Nabu"}),"、",(0,r.jsx)(e.strong,{children:"Hey Jarvis"})," 和 ",(0,r.jsx)(e.strong,{children:"Hey Mycroft"}),"。卫星设备上启用的每个唤醒词都必须是其中之一。如果卫星设备还启用了其他唤醒词，例如自定义唤醒词，Home Assistant 将不会验证它的任何唤醒词。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"不受支持的卫星设备和唤醒词将继续完全按照今天的方式工作，没有第二重判断。"}),`
`,(0,r.jsxs)(e.h3,{id:"在-voice-preview-edition-上安装-beta-固件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-voice-preview-edition-上安装-beta-固件",children:"#"}),"在 Voice Preview Edition 上安装 beta 固件"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，打开您的 Voice Preview Edition 的设备页面。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"配置"}),"下，启用 ",(0,r.jsx)(e.strong,{children:"Beta 固件"}),"开关。它默认是禁用的。请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用实体"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您可以通过它的试管图标 [mdi:test-tube] 识别该开关。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["打开 ",(0,r.jsx)(e.strong,{children:"Beta 固件"}),`开关。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：稍等片刻后，该设备的固件更新实体将提供 beta 固件。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"配置"}),`下，选择该固件更新实体。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["这个实体没有自己的名称，因此它会以您的设备名称列出。其状态为",(0,r.jsx)(e.strong,{children:"已是最新"}),"或",(0,r.jsx)(e.strong,{children:"有可用更新"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"开启下一代语音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启下一代语音",children:"#"}),"开启下一代语音"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open 设置 > 系统 > Labs in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开",(0,r.jsx)(e.strong,{children:"下一代语音"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"接下来会发生什么取决于您运行 Home Assistant 的方式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant OS"}),"：Home Assistant 会为您安装并启动 Voice Support 应用，并设置好集成。无需其他操作。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Home Assistant Container"}),"：您需要自己运行 Voice Support 应用。请按照",(0,r.jsx)(e.a,{href:"#running-the-app-in-a-container",children:"在容器中运行应用"}),"中的步骤操作。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"应用首次启动时，会下载一个约 174 MB 的语音模型。在下载完成之前，唤醒词的检查将在没有该模型的情况下进行。"}),`
`,(0,r.jsxs)(e.h2,{id:"在容器中运行应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在容器中运行应用",children:"#"}),"在容器中运行应用"]}),`
`,(0,r.jsx)(e.p,{children:"如果您在容器中运行 Home Assistant，Home Assistant 无法为您安装应用。请改为在同一台机器或网络中的另一台机器上运行该应用的独立镜像。"}),`
`,(0,r.jsxs)(e.h3,{id:"docker-compose",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-compose",children:"#"}),"Docker Compose"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"services"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  voice-support"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    container_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" voice-support"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ghcr.io/ohf-voice/app-voice-support-standalone:latest"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    network_mode"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" host"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    volumes"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"./voice-support:/data"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    restart"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unless-stopped"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"docker-cli",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#docker-cli",children:"#"}),"Docker CLI"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" voice-support"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --network=host"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /PATH_TO_YOUR_DATA:/data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --restart=unless-stopped"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  ghcr.io/ohf-voice/app-voice-support-standalone:latest"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["该应用监听端口 ",(0,r.jsx)(e.code,{children:"10900"}),"。",(0,r.jsx)(e.code,{children:"/data"})," 卷用于保存已下载的语音模型，这样在容器重建时就不会重新下载。"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 与该应用之间通过未加密的 HTTP 通信，这些流量包含来自您卫星设备麦克风的音频。请在可信的网络上运行该应用，并且不要将端口 ",(0,r.jsx)(e.code,{children:"10900"})," 暴露到互联网上。"]}),`
`,(0,r.jsxs)(e.p,{children:["使用主机网络时，该应用会在您的网络上自我宣告，Home Assistant 会发现它。如果您无法使用主机网络，请改用 ",(0,r.jsx)(e.code,{children:"-p 10900:10900"}),"（或在 Docker Compose 中使用 ",(0,r.jsx)(e.code,{children:'ports: ["10900:10900"]'}),"）发布端口，并手动添加集成。"]}),`
`,(0,r.jsxs)(e.h3,{id:"将-home-assistant-连接到应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-home-assistant-连接到应用",children:"#"}),"将 Home Assistant 连接到应用"]}),`
`,(0,r.jsxs)(e.p,{children:["请先在 Labs 中开启",(0,r.jsx)(e.strong,{children:"下一代语音"}),"。在此之前，Home Assistant 会忽略该应用。如果您在开启该功能之前应用已经在运行，请重启 Home Assistant 或手动添加集成。"]}),`
`,(0,r.jsxs)(e.p,{children:["您可以将 Home Assistant 连接到一个 Voice Support 应用。如果 Home Assistant 发现了该应用，它会显示在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 下。选择",(0,r.jsx)(e.strong,{children:"添加"}),"来进行设置。否则，请手动添加集成："]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 语音支持 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=voice_support",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=voice_support",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"语音支持"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：运行 Voice Support 应用的机器的主机名或 IP 地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Port"})}),"：Voice Support 应用监听的端口。默认为 ",(0,r.jsx)(e.code,{children:"10900"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"请保持应用为最新版本。如果 Home Assistant 和该应用使用的协议版本不同，集成将无法连接，并会要求您更新应用或 Home Assistant。在 Home Assistant OS 上，Home Assistant 会自动保持其安装的应用为最新版本。"}),`
`,(0,r.jsxs)(e.h2,{id:"如果应用已停止",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如果应用已停止",children:"#"}),"如果应用已停止"]}),`
`,(0,r.jsx)(e.p,{children:"一切都不会停止工作。唤醒词将在没有第二重判断的情况下被接受，Home Assistant 会自行检测您命令的结束。这就是没有该应用时您的卫星设备的行为方式。"}),`
`,(0,r.jsxs)(e.h2,{id:"关闭下一代语音",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关闭下一代语音",children:"#"}),"关闭下一代语音"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/labs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/labs.svg",alt:"Open 设置 > 系统 > Labs in your Home Assistant instance."})})," 中关闭",(0,r.jsx)(e.strong,{children:"下一代语音"}),"。"]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant OS 上，Home Assistant 会自动移除集成并卸载它所安装的 Voice Support 应用。它会先为该应用创建备份。"}),`
`,(0,r.jsx)(e.p,{children:"如果您自己安装了该应用，或在容器中运行它，Home Assistant 会将其保留在原处。请自行移除集成，并卸载该应用或停止其容器。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法设置-voice-support-应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置-voice-support-应用",children:"#"}),"无法设置 Voice Support 应用"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant OS 上，当 Home Assistant 无法安装或启动该应用时，会创建一个修复问题。请在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor_store/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor_store.svg",alt:"Open 设置 > 应用 > 安装应用 in your Home Assistant instance."})})," 中检查该应用，然后重启 Home Assistant 再试一次。"]}),`
`,(0,r.jsxs)(e.h3,{id:"home-assistant-无法连接到应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-无法连接到应用",children:"#"}),"Home Assistant 无法连接到应用"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"检查应用的容器是否正在运行，以及其日志中是否没有错误。"}),`
`,(0,r.jsxs)(e.li,{children:["检查 Home Assistant 是否可以通过端口 ",(0,r.jsx)(e.code,{children:"10900"})," 访问该应用，例如使用 ",(0,r.jsx)(e.code,{children:"curl http://HOST:10900/info"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"如果您发布端口而不是使用主机网络，请输入运行该容器的机器的 IP 地址，而不是容器的名称。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsxs)(e.p,{children:["请先按照",(0,r.jsx)(e.a,{href:"#turning-off-next-generation-voice",children:"关闭下一代语音"}),"中的说明关闭",(0,r.jsx)(e.strong,{children:"下一代语音"}),"。在 Home Assistant OS 上，这已经会移除集成。如果您在该功能仍然开启时移除集成，Home Assistant OS 会在下次 Home Assistant 启动时重新设置它。"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant OS 上，如果是 Home Assistant 安装的 Voice Support 应用，移除集成时也会备份并卸载该应用。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvoice_support.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"在-voice-preview-edition-上安装-beta-固件",text:"在 Voice Preview Edition 上安装 beta 固件",depth:3},{id:"开启下一代语音",text:"开启下一代语音",depth:2},{id:"在容器中运行应用",text:"在容器中运行应用",depth:2},{id:"docker-compose",text:"Docker Compose",depth:3},{id:"docker-cli",text:"Docker CLI",depth:3},{id:"将-home-assistant-连接到应用",text:"将 Home Assistant 连接到应用",depth:3},{id:"配置",text:"配置",depth:2},{id:"如果应用已停止",text:"如果应用已停止",depth:2},{id:"关闭下一代语音",text:"关闭下一代语音",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置-voice-support-应用",text:"无法设置 Voice Support 应用",depth:3},{id:"home-assistant-无法连接到应用",text:"Home Assistant 无法连接到应用",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"语音支持",headingTitle:"语音支持",frontmatter:{title:"语音支持",ha_release:2026.12,ha_domain:"voice_support",related:[{docs:"/integrations/labs/"},{title:"Home Assistant Labs"},{docs:"/voice_control/"},{title:"Assist"}],ha_integration_type:"service",ha_category:["Voice assistants"],ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@synesthesiam","@arturpragacz"],description:"测试 Home Assistant 中的下一代语音功能。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"测试 Home Assistant 中的下一代语音功能。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:a})}}]);