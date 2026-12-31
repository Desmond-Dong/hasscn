"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t9n"],{olt(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),a=r.r("A");function h(e){let s={a:"a",abbr:"abbr",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"thread",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thread",children:"#"}),"Thread"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Thread"})," 集成 集成可帮助您跟踪家中的不同 Thread 网络，并管理 Thread 网络凭据（类似于 Wi-Fi 密码）。"]}),`
`,(0,n.jsxs)(s.p,{children:["本页面介绍 ",(0,n.jsx)(s.strong,{children:"Thread"})," 集成。要了解更多关于 Thread 的信息，请参阅 ",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/thread/index.html",children:"Thread"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["您无需安装此集成。当 Home Assistant 检测到",(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/thread/index.html#about-thread-border-routers",children:"边界路由器"}),"时，Thread 集成会自动显示。"]}),`
`,(0,n.jsxs)(s.h2,{id:"将-home-assistant-变成-thread-边界路由器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-home-assistant-变成-thread-边界路由器",children:"#"}),"将 Home Assistant 变成 Thread 边界路由器"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想使用 Yellow、Connect ZBT-1、",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Connect ZBT-2"})," 或其他兼容无线设备的 Thread 无线电，将 Home Assistant 变成 Thread 边界路由器，请按照以下步骤操作。"]}),`
`,(0,n.jsx)(s.p,{children:"要查看您是否已有 Thread 网络："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"连接"})," 下没有列出 ",(0,n.jsx)(s.strong,{children:"Thread"}),"，请先 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=thread",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open 添加 Thread 集成 in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果链接无法使用，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"添加集成"}),"，然后搜索 ",(0,n.jsx)(s.strong,{children:"Thread"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`检查是否能看到任何 Thread 网络。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果您还没有任何 Thread 网络，面板会在 ",(0,n.jsx)(s.strong,{children:"首选网络"})," 下显示 ",(0,n.jsx)(s.strong,{children:"您还没有首选网络。"}),"，并且没有 ",(0,n.jsx)(s.strong,{children:"其他网络"}),"。请按照 ",(0,n.jsx)(s.a,{href:"#case-1-making-home-assistant-your-first-thread-network",children:"情况 1：让 Home Assistant 成为您第一个 Thread 网络"})," 操作。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您已有网络，它们会列在 ",(0,n.jsx)(s.strong,{children:"首选网络"})," 或 ",(0,n.jsx)(s.strong,{children:"其他网络"})," 下。请按照 ",(0,n.jsx)(s.a,{href:"#case-2-creating-a-home-assistant-border-router-when-there-is-an-existing-network",children:"情况 2：在已有网络的情况下创建 Home Assistant 边界路由器"})," 操作。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"情况-1让-home-assistant-成为您第一个-thread-网络",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#情况-1让-home-assistant-成为您第一个-thread-网络",children:"#"}),"情况 1：让 Home Assistant 成为您第一个 Thread 网络"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您想使用 Yellow、Connect ZBT-1、Connect ZBT-2 或其他兼容无线设备的 Thread 无线电，将 Home Assistant 变成 Thread 边界路由器，并且目前还没有任何第三方 Thread 网络，请按照以下步骤操作。这将自动创建一个名为 ",(0,n.jsx)(s.code,{children:"ha-thread-xxxx"})," 的新 Thread 网络。最后四位数字是网络专属标识符（PAN ID）。"]}),`
`,(0,n.jsxs)(s.h4,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["带有支持 Thread 的无线电的设备，例如 Home Assistant Yellow、Connect ZBT-1、",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Connect ZBT-2"})," 或其他兼容无线电"]}),`
`,(0,n.jsx)(s.li,{children:"Android 手机或 iPhone"}),`
`,(0,n.jsx)(s.li,{children:"没有第三方 Thread 网络"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"让-home-assistant-成为您第一个-thread-网络的步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#让-home-assistant-成为您第一个-thread-网络的步骤",children:"#"}),"让 Home Assistant 成为您第一个 Thread 网络的步骤"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要在 Home Assistant Yellow、Connect ZBT-1 或 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/connect/zbt-2/",rel:"noopener noreferrer",target:"_blank",children:"Connect ZBT-2"})," 上启用 Thread 支持，您需要安装 ",(0,n.jsx)(s.strong,{children:"OpenThread Border Router"})," 应用。请按照对应的操作流程："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/31260019451421",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-2 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/26122472719517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-1 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25742476767517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Yellow 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#adding-a-third-party-thread-adapter-to-home-assistant",children:"向 Home Assistant 添加 Thread 适配器"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"确保 Home Assistant Thread 网络已被定义为首选网络。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"这应该会自动完成，但请检查确认。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["您应该在 ",(0,n.jsx)(s.strong,{children:"首选网络"})," 下看到 Home Assistant 标志。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/thread/thread-preferred-network-ha-only.png",alt:"image"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"在添加基于 Matter 的 Thread 设备之前，您的手机需要知道新建 Thread 网络的凭据。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`要与 Android 手机共享凭据，请打开 Home Assistant Companion 应用。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 Companion 应用中，前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"Companion 应用"})," > ",(0,n.jsx)(s.strong,{children:"故障排除"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"同步 Thread 凭据"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"按照屏幕上的说明操作。"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：您会看到 ",(0,n.jsx)(s.strong,{children:"已将网络从 Home Assistant 添加到此设备"})," 的消息。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`要与 iPhone 共享凭据，请打开 Home Assistant Companion 应用并使用 Home Assistant 管理员账户登录。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 Home Assistant 侧边栏中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"连接"})," 仅对管理员可见。"]}),`
`,(0,n.jsxs)(s.li,{children:["在首选网络框的底部，选择 ",(0,n.jsx)(s.strong,{children:"将凭据发送到手机"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要添加基于 Matter 的 Thread 设备，请按照 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/matter/index.html#adding-a-matter-device-to-home-assistant",children:"将 Matter 设备添加到 Home Assistant"})," 中的步骤操作。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"情况-2在已有网络的情况下创建-home-assistant-边界路由器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#情况-2在已有网络的情况下创建-home-assistant-边界路由器",children:"#"}),"情况 2：在已有网络的情况下创建 Home Assistant 边界路由器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想使用 Yellow、Connect ZBT-1 或其他兼容无线电的 Thread 无线电，将 Home Assistant 变成 Thread 边界路由器，但您已经有第三方 Thread 网络，请按照以下步骤操作。这些步骤会将 Home Assistant Thread 边界路由器加入现有的 Thread 网络。"}),`
`,(0,n.jsx)(s.p,{children:"如果您同时拥有 Google 和 Apple 的 Thread 网络，请决定要将 Home Assistant 边界路由器加入哪一个。"}),`
`,(0,n.jsxs)(s.h4,{id:"前提条件-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"带有支持 Thread 的无线电的设备，例如 Home Assistant Yellow、Connect ZBT-1、Connect ZBT-2 或其他兼容无线电"}),`
`,(0,n.jsx)(s.li,{children:"已列出第三方 Thread 网络"}),`
`,(0,n.jsx)(s.li,{children:"如果您有 Google Thread 网络，则需要 Android 手机；如果您有 Apple Thread 网络，则需要 iPhone"}),`
`]}),`
`,(0,n.jsxs)(s.h4,{id:"在已有网络的情况下创建-home-assistant-边界路由器的步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在已有网络的情况下创建-home-assistant-边界路由器的步骤",children:"#"}),"在已有网络的情况下创建 Home Assistant 边界路由器的步骤"]}),`
`,(0,n.jsx)(s.p,{children:"注意：此处的步骤和图片展示的是使用 Google Thread 网络的过程。但如果您使用 iPhone 和 Apple Thread 网络，过程也非常相似。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"确保您有一部 Android/iPhone 手机，并且手机与您的 Google 边界路由器处于同一个 Wi-Fi 网络。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"首先，您需要导入 Google Thread 网络的 Thread 凭据。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 Companion 应用中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"将凭据发送到 Home Assistant"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：在 Android 上，您会看到 ",(0,n.jsx)(s.strong,{children:"已导入凭据"})," 的消息。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"刷新屏幕。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["该网络的卡片现在应显示 ",(0,n.jsx)(s.strong,{children:"网络信息"}),"，表明 Home Assistant 已拥有该网络的凭据。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["选择 ",(0,n.jsx)(s.strong,{children:"设为首选网络"}),"。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：所选网络现在显示为首选网络。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/thread/thread-google-br.png",alt:"image"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["要启用 Thread 支持，您需要安装 ",(0,n.jsx)(s.strong,{children:"OpenThread Border Router"})," 应用。请按照对应的操作流程："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25742476767517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Yellow 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/26122472719517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-1 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/31260019451421",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-2 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#adding-a-third-party-thread-adapter-to-home-assistant",children:"向 Home Assistant 添加 Thread 适配器"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),`：该网络现在显示为首选网络，并已加入第三方网络。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"OpenThread 边界路由器只有在还没有 Thread 网络时才会加入首选网络。如果您的适配器使用多协议模式，首选网络也需要使用相同的信道。否则，边界路由器会创建一个新的 Thread 网络。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/thread/thread-ha-preferred.png",alt:"image"})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"🎉 您已成功创建 Home Assistant Thread 网络并将其加入已有的第三方网络。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"向-home-assistant-添加第三方-thread-适配器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-home-assistant-添加第三方-thread-适配器",children:"#"}),"向 Home Assistant 添加第三方 Thread 适配器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您想设置第三方 Thread 适配器，请按照以下步骤操作。"}),`
`,(0,n.jsx)(s.p,{children:"如果您拥有的是 Home Assistant Thread 适配器，请改为按照对应的说明操作："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/25742476767517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Yellow 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/26122472719517",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-1 上启用 Thread"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/sections/31260019451421",rel:"noopener noreferrer",target:"_blank",children:"在 Home Assistant Connect ZBT-2 上启用 Thread"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["智能家居集线器上已安装 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/glossary/index.html#home-assistant-operating-system",children:"Home Assistant Operating System"}),`。例如：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在预装了 Home Assistant OS 的 Home Assistant Green 上"}),`
`,(0,n.jsx)(s.li,{children:"在 Home Assistant Yellow 或 Raspberry Pi 上"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"已安装最新更新"}),`
`,(0,n.jsxs)(s.li,{children:[`一个新的 Thread 适配器和一根 USB 延长线
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`如果您的适配器支持多种协议：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"它们可能默认安装了其他固件（例如 Zigbee）。"}),`
`,(0,n.jsx)(s.li,{children:"请查看其文档，并在适配器上安装 OpenThread 固件。"}),`
`,(0,n.jsx)(s.li,{children:"请查看其文档，并记下波特率。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"将-thread-适配器添加到-openthread-border-router-应用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-thread-适配器添加到-openthread-border-router-应用",children:"#"}),"将 Thread 适配器添加到 OpenThread Border Router 应用"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["安装 ",(0,n.jsx)(s.strong,{children:"OpenThread Border Router"}),` 应用。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open 设置 > 应用 > OpenThread Border Router in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"安装"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"将适配器插入延长线，然后将其插入 Home Assistant 集线器。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open 设置 > 应用 > OpenThread Border Router in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"配置"})," 选项卡。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"设备"})," 下，选择您的适配器。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"波特率"}),` 下，选择适配器文档中指定的波特率。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果找不到波特率，请保留默认值 ",(0,n.jsx)(s.code,{children:"460800"})," 或联系制造商的支持部门。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保存"})," 您的更改。"]}),`
`,(0,n.jsxs)(s.li,{children:[`故障排除：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"检查日志。"}),`
`,(0,n.jsxs)(s.li,{children:["如果应用崩溃或无法与 Thread 集成通信：切换 ",(0,n.jsx)(s.strong,{children:"硬件流控制"})," 选项并重试。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`启动应用（如果已在运行则重启）。等待其启动完成，然后检查日志。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["Home Assistant 随后会自动添加 ",(0,n.jsx)(s.strong,{children:"OpenThread Border Router"})," 集成。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：您现在应该能看到您的 OpenThread 边界路由器。"]}),`
`,(0,n.jsx)(s.li,{children:"如果您已有首选网络，而新适配器还没有 Thread 网络，边界路由器会加入您的首选网络。如果您的适配器使用多协议模式，首选网络也需要使用相同的信道。"}),`
`,(0,n.jsxs)(s.li,{children:["否则，边界路由器会创建一个名为 ",(0,n.jsx)(s.code,{children:"ha-thread-xxxx"})," 的新 Thread 网络。如果您还没有首选网络，并且 Home Assistant 在该网络上未找到其他边界路由器，则新网络将成为您的首选网络。"]}),`
`,(0,n.jsx)(s.li,{children:"故障排除：如果在那里看不到该网络，请返回应用配置，根据需要调整设置，然后重试。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"将-thread-网络迁移到新适配器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将-thread-网络迁移到新适配器",children:"#"}),"将 Thread 网络迁移到新适配器"]}),`
`,(0,n.jsx)(s.p,{children:"如果您已经有一个正在运行的 Thread 适配器，但想更换为新适配器，请按照以下步骤操作。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您想迁移到 Home Assistant Connect ZBT-2，请按照 ",(0,n.jsx)(s.a,{href:"https://support.nabucasa.com/hc/articles/32087461954589",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Connect ZBT-2 文档"})," 中的步骤操作。"]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["智能家居集线器上已安装 ",(0,n.jsx)(s.a,{href:"/home-assistant/docs/glossary/index.html#home-assistant-operating-system",children:"Home Assistant Operating System"}),`。例如：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在预装了 Home Assistant OS 的 Home Assistant Green 上"}),`
`,(0,n.jsx)(s.li,{children:"在 Home Assistant Yellow 或 Raspberry Pi 上"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"已有 Thread 适配器连接到您的 Home Assistant 集线器"}),`
`,(0,n.jsx)(s.li,{children:"已安装最新更新"}),`
`,(0,n.jsxs)(s.li,{children:[`一个新的 Thread 适配器和一根 USB 延长线
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`如果您的适配器支持多种协议：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"它们可能默认安装了其他固件（例如 Zigbee）。"}),`
`,(0,n.jsx)(s.li,{children:"请查看其文档，并在适配器上安装 OpenThread 固件。"}),`
`,(0,n.jsx)(s.li,{children:"请查看其文档，并记下波特率。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"Thread 设备"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"将现有-thread-网络迁移到新适配器的步骤",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将现有-thread-网络迁移到新适配器的步骤",children:"#"}),"将现有 Thread 网络迁移到新适配器的步骤"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"将新适配器插入延长线，然后将其插入 Home Assistant 集线器。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open 设置 > 应用 > OpenThread Border Router in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(s.strong,{children:"配置"})," 选项卡。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"设备"})," 下，选择您的新适配器。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"波特率"}),` 下，选择适配器文档中指定的波特率。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果找不到波特率，请尝试默认值 ",(0,n.jsx)(s.code,{children:"460800"}),"，或联系制造商的支持部门。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保存"})," 您的更改。"]}),`
`,(0,n.jsxs)(s.li,{children:[`故障排除：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"检查日志。"}),`
`,(0,n.jsxs)(s.li,{children:["如果应用崩溃或无法与 Thread 集成通信：切换 ",(0,n.jsx)(s.strong,{children:"硬件流控制"})," 选项并重试。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`重启应用并检查日志。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"信息"}),"：您的 Thread 网络由 Home Assistant 管理，并不存储在适配器上。迁移适配器意味着 Home Assistant 将开始使用新适配器的无线电，而不是旧的。"]}),`
`,(0,n.jsxs)(s.li,{children:["应用启动时，会为新适配器迁移 OTBR 设置。在日志中，您会看到 ",(0,n.jsx)(s.strong,{children:"Migrating OTBR settings if needed..."}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open 设置 > 连接 > Thread in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结果"}),"：您现在应该能看到 Thread 网络仍然存在。"]}),`
`,(0,n.jsx)(s.li,{children:"故障排除：如果在那里看不到该网络，请返回应用配置，根据需要调整设置，然后重试。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"如果您不再需要使用旧适配器，现在可以将其拔下。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"了解-thread-配置页面",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解-thread-配置页面",children:"#"}),"了解 Thread 配置页面"]}),`
`,(0,n.jsx)(s.p,{children:"本节介绍为什么您可能会在 Thread 配置页面上看到多个网络，以及这对您的网络意味着什么。"}),`
`,(0,n.jsxs)(s.h3,{id:"关于不同的-thread-网络",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于不同的-thread-网络",children:"#"}),"关于不同的 Thread 网络"]}),`
`,(0,n.jsx)(s.p,{children:"如今，每个厂商在您开始使用其产品时都会组建自己的 Thread 网络。这意味着您家中可能同时存在 Home Assistant、Apple 和 Google 的 Thread 网络。Thread 配置面板会列出所有 Thread 边界路由器，并按 Thread 网络对它们进行分组。"}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[(0,n.jsx)(s.img,{width:"400",src:"/home-assistant/images/integrations/thread/thread-no-3rd-party-credentials.png"}),`
Thread 配置页面显示了三个特定于厂商的 Thread 网络。
`]}),`
`,(0,n.jsx)(s.p,{children:"这些都是使用不同凭证的独立网络。这意味着设备无法在 Thread 网络之间漫游。"}),`
`,(0,n.jsxs)(s.p,{children:["网络卡片上的 ",(0,n.jsx)(s.strong,{children:"Network information"})," 行表示 Home Assistant 拥有该网络的凭证。选择它可查看网络的详细信息，例如其信道和 PAN ID。在这种情况下，只有 ",(0,n.jsx)(s.code,{children:"home-assistant"})," 网络的凭证是已知的。"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 会发现您网络中的所有 Thread 边界路由器，因为它们会发送 mDNS/DNS-SD 通告。这些本地通告不包含网络凭证。这就是为什么您能在那里看到网络，却看不到凭证的原因。"}),`
`,(0,n.jsxs)(s.h4,{id:"关于首选网络",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于首选网络",children:"#"}),"关于首选网络"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 中 ",(0,n.jsx)(s.strong,{children:"Preferred network"}),"（首选网络）的用意是在添加基于 Thread 的设备时将其用作默认网络。"]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
`,(0,n.jsx)(s.strong,{children:"首选网络"}),"功能尚未完全实现。特别是，通过伴侣应用（companion app）添加 Matter 设备时，使用的是移动设备的首选网络。"]})}),`
`,(0,n.jsxs)(s.h4,{id:"将某个网络设为您的首选网络",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将某个网络设为您的首选网络",children:"#"}),"将某个网络设为您的首选网络"]}),`
`,(0,n.jsx)(s.p,{children:"只有在凭证已知的情况下，您才能将某个 Thread 网络设为首选网络。"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`要导入 Thread 凭证，您需要 Android 或 iOS 伴侣应用。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Android 应用会发送您手机的首选 Thread 网络。"}),`
`,(0,n.jsx)(s.li,{children:"iOS 应用会发送您 iPhone 的首选 Thread 网络，以及该应用可以访问的任何其他 Thread 网络。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在您的伴侣应用中，前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open Settings > Connectivity > Thread in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在页面底部，您应该会看到一个 ",(0,n.jsx)(s.strong,{children:"Send credentials to Home Assistant"})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"选择它，然后刷新屏幕。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"导入凭证后，由 Google 或 Apple 创建的 Thread 网络就可以成为 Home Assistant 的首选网络。"}),`
`,(0,n.jsx)(s.img,{width:"400",src:"/home-assistant/images/integrations/thread/thread-preferred-network.png"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果显示了 ",(0,n.jsx)(s.strong,{children:"Make preferred network"}),` 按钮，请选择它。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["有关更多信息，请参阅",(0,n.jsx)(s.a,{href:"#combining-thread-networks",children:"合并 Thread 网络"}),"一节。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"合并-thread-网络",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#合并-thread-网络",children:"#"}),"合并 Thread 网络"]}),`
`,(0,n.jsxs)(s.p,{children:["拥有来自不同厂商的多个 ",(0,n.jsx)(s.abbr,{title:"Thread border routers",children:"TBR"})," 可能会导致使用不同凭证的独立网络。这会阻止设备在 Thread 网络之间漫游。理论上，将所有 Thread 网络合并为一个网络会更好，以扩大网状网络的规模。密集的网状网络应能带来更好的 ",(0,n.jsx)(s.abbr,{title:"radio frequency",children:"RF"})," 覆盖和更好的链路质量，从而降低传输延迟，使通信更快。"]}),`
`,(0,n.jsxs)(s.p,{children:["新的 Home Assistant 边界路由器可以加入来自其他厂商的现有 Thread 网络。具体步骤请参阅",(0,n.jsx)(s.a,{href:"#case-2-creating-a-home-assistant-border-router-when-there-is-an-existing-network",children:"情形 2：在已有网络的情况下创建 Home Assistant 边界路由器"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsx)(s.p,{children:"本节帮助您解决 Thread 网络和设备调试（commissioning）中的常见问题。"}),`
`,(0,n.jsxs)(s.h3,{id:"ipv6-无法工作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ipv6-无法工作",children:"#"}),"IPv6 无法工作"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状otbr-应用日志中出现ipv6-routingforwarding-is-not-enabled警告或-thread-设备加入了网络但无法访问",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状otbr-应用日志中出现ipv6-routingforwarding-is-not-enabled警告或-thread-设备加入了网络但无法访问",children:"#"}),"症状：OTBR 应用日志中出现“IPv6 routing/forwarding is not enabled”警告，或 Thread 设备加入了网络但无法访问"]}),`
`,(0,n.jsx)(s.p,{children:"Thread 是仅支持 IPv6 的协议。要让 Thread 设备与 Home Assistant 以及您网络中的其他设备通信，您的 Home Assistant 系统必须具备可用的 IPv6 连接。在在网络之间路由流量的设置中，充当路由器的系统还必须启用 IPv6 转发。如果任何必需的层级缺少 IPv6 支持，Thread 设备可能会加入网状网络，但无法与其外部通信。"}),`
`,(0,n.jsxs)(s.h5,{id:"需要检查的层级",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需要检查的层级",children:"#"}),"需要检查的层级"]}),`
`,(0,n.jsx)(s.p,{children:"每种设置都应具备以下基础条件："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Home Assistant 主机"})," — 运行 Home Assistant 的系统必须具备可用的 IPv6 连接"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"网络路由器"})," — 管理本地网络流量的设备必须支持您网络的 IPv6 路由"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"根据 Home Assistant 的部署方式，可能还有其他需要检查的层级："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"虚拟化管理程序主机"})," — 如果 Home Assistant 运行在虚拟机中，例如 Proxmox、ESXi 或 VirtualBox，请确保连接到 Home Assistant 虚拟机的虚拟网卡具有 IPv6 连接。在桥接设置中，虚拟化管理程序通常不需要 IPv6 转发。如果虚拟化管理程序在路由流量，则可能需要在那里启用 IPv6 转发"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Docker 守护进程"})," — 如果 Home Assistant 作为容器运行，Docker 可能需要在其配置中启用 IPv6"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"主机操作系统"})," — 如果 Home Assistant 作为容器在 Linux 上运行，当主机在路由容器流量时，主机操作系统可能需要在内核级别启用 IPv6 转发"]}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
OTBR 应用日志中的警告只能检测 Home Assistant 主机本身是否启用了 IPv6 转发。虚拟化管理程序、Docker、主机操作系统、虚拟网络或路由器层级的问题不会触发此警告，但仍可能阻止 Thread 设备通信。`})}),`
`,(0,n.jsxs)(s.h5,{id:"home-assistant-operating-system",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-operating-system",children:"#"}),"Home Assistant Operating System"]}),`
`,(0,n.jsx)(s.p,{children:"您的 Home Assistant OS 安装中，Docker 可能未启用 IPv6。目前此设置没有 UI 选项——必须通过命令行更改。要检查并启用它："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["打开 ",(0,n.jsx)(s.strong,{children:"Terminal & SSH"})," 应用（或任何等效的终端应用）。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"检查当前设置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"ha docker info"})})})})}),`
`,(0,n.jsxs)(s.p,{children:["如果 ",(0,n.jsx)(s.code,{children:"enable_ipv6"})," 显示为 ",(0,n.jsx)(s.code,{children:"null"})," 或 ",(0,n.jsx)(s.code,{children:"false"}),"，请启用它："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"ha docker options --enable-ipv6=true"})})})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"重新启动 Home Assistant 主机以使更改生效："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"ha host reboot"})})})})}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果 Home Assistant OS 运行在虚拟机中，请确保该虚拟机具有 IPv6 连接。如果虚拟化管理程序在路由流量（而非桥接），则可能还需要启用 IPv6 转发。有关说明，请参阅您的虚拟化管理程序的文档。"}),`
`,(0,n.jsxs)(s.h5,{id:"home-assistant-container",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-container",children:"#"}),"Home Assistant Container"]}),`
`,(0,n.jsx)(s.p,{children:"如果您运行的是 Home Assistant Container，则在托管容器的机器上还有两个额外的层级需要检查："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Docker 守护进程"})," — 必须在 Docker 守护进程配置中启用 IPv6。有关说明，请参阅",(0,n.jsx)(s.a,{href:"https://docs.docker.com/config/daemon/ipv6/",rel:"noopener noreferrer",target:"_blank",children:"关于启用 IPv6 的 Docker 文档"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"主机操作系统"})," — Linux 主机需要在内核级别启用 IPv6 转发。有关启用 IPv6 转发的说明，请参阅您发行版的文档。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果主机本身就是虚拟机，请确保该虚拟机具有 IPv6 连接。如果虚拟化管理程序在路由流量（而非桥接），则可能还需要启用 IPv6 转发。有关说明，请参阅您的虚拟化管理程序的文档。"}),`
`,(0,n.jsxs)(s.h5,{id:"网络路由器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络路由器",children:"#"}),"网络路由器"]}),`
`,(0,n.jsx)(s.p,{children:"您的网络路由器需要启用 IPv6 转发，以便 IPv6 流量可以在您的本地网络和 Thread 网状网络之间流动。有关启用 IPv6 支持和转发的详细信息，请参阅您的路由器文档。"}),`
`,(0,n.jsxs)(s.h3,{id:"更改-thread-信道",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改-thread-信道",children:"#"}),"更改 Thread 信道"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状频繁配对失败或设备通信不佳",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状频繁配对失败或设备通信不佳",children:"#"}),"症状：频繁配对失败或设备通信不佳"]}),`
`,(0,n.jsx)(s.p,{children:"如果您遇到频繁的配对失败或设备掉线，Thread 信道可能正受到干扰。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Thread 使用 IEEE 802.15.4 无线电标准，该标准工作在 2.4 GHz 频段，与 Wi-Fi 和蓝牙使用的频段相同。Thread 信道 11 到 24 可能与 2.4 GHz Wi-Fi 重叠，包括常见的 Wi-Fi 信道 1、6 和 11。这种重叠可能导致干扰，使 Thread 无线电无法成功传输。"}),`
`,(0,n.jsxs)(s.p,{children:["OTBR 应用日志中出现干扰的一个迹象是反复出现 ",(0,n.jsx)(s.code,{children:"ChannelAccessFailure"})," 错误。这意味着无线电尝试发送帧，但信道过于繁忙，即使经过多次重试也是如此。"]}),`
`,(0,n.jsx)(s.p,{children:"Thread 信道 26 最不容易受到 Wi-Fi 干扰。信道 25 也有助于减少干扰，但根据信道宽度，它可能仍与某些 Wi-Fi 配置部分重叠。对于 Wi-Fi 流量繁重的环境，通常推荐使用信道 26。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsx)(s.p,{children:"您可以通过 Home Assistant 中的 Thread 集成更改 Thread 信道。"}),`
`,(0,n.jsxs)(s.p,{children:[`:::note
`,(0,n.jsx)(s.strong,{children:"信道更改后 Thread 设备可能变为不可用的风险"})]}),`
`,(0,n.jsx)(s.p,{children:"某些 Thread 设备可能不会自动切换到新信道。在它们出现在 Home Assistant 中之前，您可能需要将它们重新添加到您的 Thread 网络。如果新信道繁忙，您的 Thread 设备也可能不时变为不可用。您只能通过再次更改信道来撤销更改。"}),`
`,(0,n.jsx)(s.p,{children:"为避免这种情况："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:`如果可能，请在添加 Thread 设备之前更改信道。
:::`}),`
`]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_thread/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_thread.svg",alt:"Open Settings > Connectivity > Thread in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在您的 OpenThread 边界路由器旁边，选择 ",(0,n.jsx)(s.strong,{children:"Overflow menu"})," [mdi:dots-vertical]，然后选择 ",(0,n.jsx)(s.strong,{children:"Change channel"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["输入您想要的信道（例如 ",(0,n.jsx)(s.strong,{children:"26"}),"），然后选择 ",(0,n.jsx)(s.strong,{children:"Change channel"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"确认更改后，网络将继续在当前信道上正常运行。边界路由器会将切换安排在大约五分钟后进行，以便网状网络上的所有设备都能获知新信道并同时切换。在此等待期间，似乎什么都没有变化。这是正常现象。在切换待处理期间，请勿重新启动边界路由器或进行其他更改。"}),`
`,(0,n.jsx)(s.li,{children:"切换完成后，检查您的 Thread 设备。如果某个设备没有恢复，请将其重新添加到您的 Thread 网络。"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"thread-设备配对失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#thread-设备配对失败",children:"#"}),"Thread 设备配对失败"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状设备处于配对模式但调试commissioning未完成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状设备处于配对模式但调试commissioning未完成",children:"#"}),"症状：设备处于配对模式，但调试（commissioning）未完成"]}),`
`,(0,n.jsx)(s.p,{children:"您正在尝试通过 Home Assistant 伴侣应用添加 Thread 设备，但该过程失败或超时。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"配对 Thread 设备涉及多个自动执行的步骤：您的手机通过低功耗蓝牙（BLE）连接到设备，共享 Thread 网络凭证，然后设备加入 Thread 网状网络并被调试（commissioned）到 Home Assistant 中。这些步骤中的任何一步失败都可能导致配对失败。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["首先，请确保您已遵循添加 Matter 设备的所有前提条件，包括手机设置和蓝牙要求。完整清单请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/matter/index.html#adding-a-matter-device-to-home-assistant",children:"将 Matter 设备添加到 Home Assistant"})," 流程。"]}),`
`,(0,n.jsx)(s.p,{children:"如果在验证前提条件后配对仍然失败，请检查以下各项："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备仍处于配对模式。"})," 大多数设备只在配对模式下保持有限的时间。如果超时，请将设备重置为配对模式并重试。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"重启您的手机。"})," 如果调试失败或停滞，完全重启手机可以清除过期的蓝牙状态或过期的 Thread 路由，通常可以解决该问题。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"网状 Wi-Fi 接入点未阻止组播。"})," 某些网状 Wi-Fi 系统会积极过滤 Wi-Fi 上的组播流量。这可能会阻止您的手机通过 mDNS 发现边界路由器。如果您怀疑是这种情况，请检查您的网状系统设置中与组播、IGMP 侦听或 mDNS 相关的选项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"您的容器平台内核功能有限。"})," 如果您在 NAS 或类似设备上将 Home Assistant 作为容器运行，主机内核可能缺少 Thread 所需的 IPv6 路由支持。Thread 边界路由器会向主机通告路由，如果内核无法处理这些通告，则无法访问 Thread 设备——即使配对似乎已成功。最可靠的解决方案是迁移到具有功能完备内核的平台，例如运行 ",(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html",children:"Home Assistant Operating System"})," 的专用设备，或运行标准 Linux 发行版的虚拟机。有关技术细节，请参阅 ",(0,n.jsx)(s.a,{href:"https://github.com/home-assistant-libs/python-matter-server/blob/main/docs/os_requirements.md",rel:"noopener noreferrer",target:"_blank",children:"Matter Server OS 要求"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"了解-otbr-日志消息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#了解-otbr-日志消息",children:"#"}),"了解 OTBR 日志消息"]}),`
`,(0,n.jsx)(s.p,{children:"OpenThread 边界路由器应用日志中可能包含一些看起来令人担忧但通常是正常行为的消息。以下是一些最常见消息的含义。"}),`
`,(0,n.jsxs)(s.h4,{id:"channelaccessfailure",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#channelaccessfailure",children:"#"}),"ChannelAccessFailure"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"Handle transmit done failed: ChannelAccessFailure"})})})})}),`
`,(0,n.jsx)(s.p,{children:"这意味着无线电尝试传输，但信道过于繁忙。无线电在发送前会执行“空闲信道评估”，如果检测到其他流量，它会退避并重试。在 16 次尝试失败后，它会报告此错误。"}),`
`,(0,n.jsxs)(s.p,{children:["偶尔出现 ",(0,n.jsx)(s.code,{children:"ChannelAccessFailure"})," 消息是正常的，尤其是在与 Wi-Fi 重叠的信道上。如果您频繁看到它们（每分钟多次），请考虑",(0,n.jsx)(s.a,{href:"#changing-the-thread-channel",children:"更改 Thread 信道"}),"为干扰较小的信道，例如信道 25 或 26。"]}),`
`,(0,n.jsxs)(s.h4,{id:"noack",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#noack",children:"#"}),"NoAck"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"Failed to send IPv6 UDP msg... error:NoAck"})})})})}),`
`,(0,n.jsx)(s.p,{children:"这意味着边界路由器向某个设备发送了消息，但该设备没有确认。对于电池供电的设备（称为休眠终端设备，Sleepy End Device），这是正常现象。这些设备大部分时间关闭无线电以节省电量，只定期唤醒以检查消息。边界路由器会将消息排队，并在设备唤醒时投递。"}),`
`,(0,n.jsxs)(s.p,{children:["如果您看到某个本应通电且可响应的设备出现 ",(0,n.jsx)(s.code,{children:"NoAck"})," 错误，则该设备可能超出范围或存在硬件问题。"]}),`
`,(0,n.jsxs)(s.h4,{id:"mdnsplatformsendudp-错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mdnsplatformsendudp-错误",children:"#"}),"mDNSPlatformSendUDP 错误"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"mDNSPlatformSendUDP got error 99"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"(Cannot assign requested address)"})})]})})}),`
`,(0,n.jsxs)(s.p,{children:["这些错误通常出现在 Docker 虚拟网络接口（",(0,n.jsx)(s.code,{children:"veth"})," 设备）上，属于表面性问题。OTBR 容器内的 mDNS 响应器会尝试在所有网络接口上发送组播，包括无法发送组播的 Docker 内部桥接接口。这些错误不会影响边界路由器在您实际网络上进行通告的能力。"]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fthread.md"]={toc:[{id:"将-home-assistant-变成-thread-边界路由器",text:"将 Home Assistant 变成 Thread 边界路由器",depth:2},{id:"情况-1让-home-assistant-成为您第一个-thread-网络",text:"情况 1：让 Home Assistant 成为您第一个 Thread 网络",depth:3},{id:"前提条件",text:"前提条件",depth:4},{id:"让-home-assistant-成为您第一个-thread-网络的步骤",text:"让 Home Assistant 成为您第一个 Thread 网络的步骤",depth:4},{id:"情况-2在已有网络的情况下创建-home-assistant-边界路由器",text:"情况 2：在已有网络的情况下创建 Home Assistant 边界路由器",depth:3},{id:"前提条件-1",text:"前提条件",depth:4},{id:"在已有网络的情况下创建-home-assistant-边界路由器的步骤",text:"在已有网络的情况下创建 Home Assistant 边界路由器的步骤",depth:4},{id:"向-home-assistant-添加第三方-thread-适配器",text:"向 Home Assistant 添加第三方 Thread 适配器",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"将-thread-适配器添加到-openthread-border-router-应用",text:"将 Thread 适配器添加到 OpenThread Border Router 应用",depth:3},{id:"将-thread-网络迁移到新适配器",text:"将 Thread 网络迁移到新适配器",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"将现有-thread-网络迁移到新适配器的步骤",text:"将现有 Thread 网络迁移到新适配器的步骤",depth:3},{id:"了解-thread-配置页面",text:"了解 Thread 配置页面",depth:2},{id:"关于不同的-thread-网络",text:"关于不同的 Thread 网络",depth:3},{id:"关于首选网络",text:"关于首选网络",depth:4},{id:"将某个网络设为您的首选网络",text:"将某个网络设为您的首选网络",depth:4},{id:"合并-thread-网络",text:"合并 Thread 网络",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"ipv6-无法工作",text:"IPv6 无法工作",depth:3},{id:"症状otbr-应用日志中出现ipv6-routingforwarding-is-not-enabled警告或-thread-设备加入了网络但无法访问",text:"症状：OTBR 应用日志中出现“IPv6 routing/forwarding is not enabled”警告，或 Thread 设备加入了网络但无法访问",depth:4},{id:"更改-thread-信道",text:"更改 Thread 信道",depth:3},{id:"症状频繁配对失败或设备通信不佳",text:"症状：频繁配对失败或设备通信不佳",depth:4},{id:"thread-设备配对失败",text:"Thread 设备配对失败",depth:3},{id:"症状设备处于配对模式但调试commissioning未完成",text:"症状：设备处于配对模式，但调试（commissioning）未完成",depth:4},{id:"了解-otbr-日志消息",text:"了解 OTBR 日志消息",depth:3},{id:"channelaccessfailure",text:"ChannelAccessFailure",depth:4},{id:"noack",text:"NoAck",depth:4},{id:"mdnsplatformsendudp-错误",text:"mDNSPlatformSendUDP 错误",depth:4}],title:"Thread",headingTitle:"Thread",frontmatter:{title:"Thread",ha_release:2023.2,ha_domain:"thread",related:[{docs:"/connectivity/thread/"},{title:"关于 Thread"},{docs:"/integrations/matter/"},{title:"Matter"},{docs:"/integrations/homekit_controller/"},{title:"HomeKit"},{docs:"/integrations/matter/#adding-a-matter-device-to-home-assistant"},{title:"将 Matter 设备添加到 Home Assistant"},{docs:"/integrations/homekit_controller/#adding-a-homekit-device-through-thread"},{title:"通过 Thread 添加 Apple HomeKit 设备"},{url:"https://support.nabucasa.com/hc/sections/26122472719517"},{title:"在 Connect ZBT-1 上启用 Thread"},{url:"https://support.nabucasa.com/hc/sections/31260019451421"},{title:"在 Connect ZBT-2 上启用 Thread"},{url:"https://support.nabucasa.com/hc/articles/25742476767517"},{title:"在 Yellow 上启用 Thread"}],ha_integration_type:"service",ha_category:["Wireless protocols"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@home-assistant/core"],ha_platforms:["diagnostics"],description:"**Thread** 集成 集成可帮助您跟踪家中的不同 Thread 网络，并管理 Thread 网络凭据（类似于 Wi-Fi 密码）。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"**Thread** 集成 集成可帮助您跟踪家中的不同 Thread 网络，并管理 Thread 网络凭据（类似于 Wi-Fi 密码）。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);