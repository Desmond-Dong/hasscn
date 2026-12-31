"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wz"],{Iwd(e,s,r){r.N(s);var n=r.r("X1"),a=r.r("l");function i(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...a.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"threema",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#threema",children:"#"}),"Threema"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Threema"})," 集成 集成允许您通过 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"Threema Gateway"})," 服务，从 Home Assistant 向 ",(0,n.jsx)(s.a,{href:"https://threema.ch",rel:"noopener noreferrer",target:"_blank",children:"Threema"})," 用户发送端到端加密的文本消息。此集成专为 Threema Gateway 的 ",(0,n.jsx)(s.strong,{children:"E2E（端到端）加密模式"}),"设计，消息在发送前会在本地进行加密。如果未配置私钥，集成将回退到",(0,n.jsx)(s.strong,{children:"基本模式"}),"（服务器端加密）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["一个 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"Threema Gateway"})," 账户。出于测试目的，您可以向 Threema ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"申请开发者积分"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["一个 Gateway ID（以 ",(0,n.jsx)(s.code,{children:"*"})," 开头）。您可以使用现有的 ID，也可以在设置过程中创建一个新的。请确保在申请时选择 ",(0,n.jsx)(s.strong,{children:"E2E Gateway"})," 配置。"]}),`
`,(0,n.jsx)(s.li,{children:"来自 Threema Gateway 仪表盘的 API 密钥（API secret）。"}),`
`,(0,n.jsxs)(s.li,{children:["您的 Threema Gateway 账户中需要有消息积分。申请 Gateway ID 本身需要 ",(0,n.jsx)(s.strong,{children:"E2E 模式 1,600 积分"}),"或",(0,n.jsx)(s.strong,{children:"基本模式 800 积分"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"设置 Threema Gateway 分为两个步骤："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`生成加密密钥
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"集成会生成一对公钥和私钥。"}),`
`,(0,n.jsx)(s.li,{children:"在 Threema Gateway 网站上创建 Gateway ID 时，请提供公钥。"}),`
`,(0,n.jsx)(s.li,{children:"Threema 会手动审核并批准每个公钥，这可能需要几天时间。因此，您可能会在密钥生成很久之后才完成 Home Assistant 的设置。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`配置集成
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"一旦您的 Gateway ID 获得批准，请使用 Gateway ID、API 密钥以及之前生成的私钥，在 Home Assistant 中完成集成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在设置过程中，您可以在两个选项之间进行选择："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"添加现有 Gateway ID"}),"：输入您的 Gateway ID、API 密钥以及为其生成的私钥。您还可以选择粘贴您在 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"gateway.threema.ch"})," 注册的公钥。该密钥仅用于验证一次是否与私钥匹配，且不会被存储。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"生成新的加密密钥"}),"：集成会生成一对加密密钥并显示它们。请保存这些密钥。之后您将无法找回它们。然后使用生成的公钥在 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"gateway.threema.ch"})," 注册一个新的 Gateway ID，并使用您的 Gateway 凭据完成设置。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您将私钥留空，集成将改用",(0,n.jsx)(s.strong,{children:"基本模式"}),"，通过 Gateway 发送消息而不进行本地端到端加密。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"加密的工作原理"}),`
`,(0,n.jsx)(s.p,{children:'Threema Gateway 的端到端模式使用与 Threema 应用相同的基于 Curve25519 的 NaCl "box" 构造。要加密消息，您的私钥会与接收方的公钥通过椭圆曲线 Diffie-Hellman 交换相结合，从而派生出共享密钥。该密钥使用 XSalsa20 加密消息，并使用 Poly1305 进行身份验证。接收方以相反的顺序执行相同的操作：他们的私钥与您的公钥相结合会得到相同的共享密钥，因为椭圆曲线上的 Diffie-Hellman 无论使用哪一方的密钥都会产生相同的结果。'}),`
`,(0,n.jsx)(s.p,{children:"这就是为什么配置流程只会要求输入公钥来复核您粘贴的内容：您的私钥才是实际执行加密的密钥，因此被存储的是私钥，而您输入的公钥仅在本地使用一次，用于确认它与该私钥匹配。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Threema service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=threema",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=threema",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Threema"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Gateway ID"})}),"：您的 Threema Gateway ID（以 ",(0,n.jsx)(s.code,{children:"*"})," 开头，总共 8 个字符）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"API secret"})}),"：来自您的 Threema Gateway 仪表盘的 API 密钥。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Private key"})}),"：基本模式下可选，端到端加密模式下必填。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Public key"})}),"：可选。仅用于验证一次是否与私钥匹配；它不会被存储。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您的 API 密钥在 Threema Gateway 端被撤销或更改，您可以在不移除集成的情况下重新进行身份验证。请参阅 ",(0,n.jsx)(s.a,{href:"#home-assistant-asks-you-to-re-authenticate",children:"Home Assistant 要求您重新进行身份验证"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"接收方",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接收方",children:"#"}),"接收方"]}),`
`,(0,n.jsxs)(s.p,{children:["设置好网关后，将接收方添加为",(0,n.jsx)(s.strong,{children:"子条目（subentry）"}),"。前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"Threema"}),"，选择您的网关，然后使用 ",(0,n.jsx)(s.strong,{children:"添加接收方"}),"。输入您想要发送消息的人的 8 位 Threema ID，并可选择输入一个友好的显示名称（例如，“爸爸”）。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备",children:"#"}),"设备"]}),`
`,(0,n.jsxs)(s.p,{children:["每个接收方子条目都会创建自己的",(0,n.jsx)(s.strong,{children:"设备"}),"，以接收方命名，例如“爸爸 (AB1CD2EF)”，如果未提供名称，则仅显示 Threema ID。该设备托管一个用于向该接收方发送消息的 notify 实体。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您为端到端加密配置了私钥，集成还会为网关本身创建一个 ",(0,n.jsx)(s.strong,{children:"Gateway"})," 设备。该设备托管下文所述的二维码图像实体，并且在基本模式下不会创建。"]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Threema"})," 集成提供以下实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"notify",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notify",children:"#"}),"Notify"]}),`
`,(0,n.jsxs)(s.p,{children:["每个接收方设备都有一个 notify 实体，以接收方命名。要查找其实体 ID，请前往 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"Threema"}),"，并打开该接收方的设备。"]}),`
`,(0,n.jsxs)(s.h3,{id:"image",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#image",children:"#"}),"Image"]}),`
`,(0,n.jsxs)(s.p,{children:["在端到端加密模式下，Gateway 设备有一个 ",(0,n.jsx)(s.strong,{children:"Gateway QR code"})," 实体，这是一个诊断实体，包含由您的 Gateway ID 和公钥构建的 ",(0,n.jsx)(s.code,{children:"3mid:"})," 二维码，其格式与 Threema 应用用于验证联系人身份的格式相同。在信任通过网关发送的消息之前，请使用 Threema 应用扫描它，以带外方式确认您配置的网关确实属于您。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作",children:"#"}),"动作"]}),`
`,(0,n.jsxs)(s.p,{children:[`Threema 集成为您配置的每个接收方创建一个 notify 实体。
使用 `,(0,n.jsxs)(s.a,{href:"/home-assistant/actions/notify.send_message/index.html",children:[(0,n.jsx)(s.code,{children:"notify.send_message"})," 动作"]})," 向接收方发送消息。"]}),`
`,(0,n.jsxs)(s.p,{children:["在自动化或脚本中添加该动作时，请选择接收方的 Threema notify 实体作为目标。在下面的 YAML 示例中，将 ",(0,n.jsx)(s.code,{children:"notify.YOUR_RECIPIENT"})," 替换为您接收方的实体 ID。"]}),`
`,(0,n.jsxs)(s.h3,{id:"发送消息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送消息",children:"#"}),"发送消息"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.YOUR_RECIPIENT"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "The front door was opened."'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"发送带有标题的消息",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送带有标题的消息",children:"#"}),"发送带有标题的消息"]}),`
`,(0,n.jsx)(s.p,{children:"Threema 会以粗体显示消息上方的标题。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.YOUR_RECIPIENT"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Security alert"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Motion was detected in the backyard."'})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"设置过程中出现身份验证无效",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置过程中出现身份验证无效",children:"#"}),"设置过程中出现“身份验证无效”"]}),`
`,(0,n.jsxs)(s.p,{children:["请仔细检查您的 Gateway ID 是否以 ",(0,n.jsx)(s.code,{children:"*"})," 开头且正好为 8 个字符。验证 API 密钥是否与 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"Threema Gateway 仪表盘"}),"上显示的一致。如果您同时输入了私钥和公钥，请确保它们属于同一密钥对。否则，设置将因密钥不匹配错误而失败。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{id:"home-assistant-asks-you-to-re-authenticate"})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"Home Assistant 要求您重新进行身份验证"}),`
`,(0,n.jsxs)(s.h3,{id:"症状",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," 下，Home Assistant 要求您重新对 Threema 集成进行身份验证。发送消息失败。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"您的 API 密钥在 Threema Gateway 端被更改或撤销。Home Assistant 会在启动时或下次消息发送失败时检测到这一点。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"需要关注"})," 下，找到 Threema 集成，并选择 ",(0,n.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"重新验证 Threema"})," 对话框中，输入来自 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"gateway.threema.ch"})," 的新 API 密钥，并选择 ",(0,n.jsx)(s.strong,{children:"提交"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"结果：集成将使用新的 API 密钥恢复正常工作。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"消息未送达",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#消息未送达",children:"#"}),"消息未送达"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"确保您的 Threema Gateway 账户中有足够的积分。"}),`
`,(0,n.jsx)(s.li,{children:"验证接收方的 Threema ID 是否正确（8 个字母数字字符）。"}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"系统"})," > ",(0,n.jsx)(s.strong,{children:"日志"})," 中查看来自 ",(0,n.jsx)(s.code,{children:"threema"})," 集成的错误详情。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"配置条目未加载",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置条目未加载",children:"#"}),"“配置条目未加载”"]}),`
`,(0,n.jsxs)(s.p,{children:["这意味着 Home Assistant 启动时集成无法连接到 Threema Gateway，例如由于网络问题或 Threema Gateway 临时中断。Home Assistant 会自动重试。如果问题仍然存在，请检查您的互联网连接，然后尝试从 ",(0,n.jsx)(s.strong,{children:"设置"})," > ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"Threema"})," 重新加载集成。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"仅支持文本消息：不支持图片、文件和其他媒体。"}),`
`,(0,n.jsx)(s.li,{children:"不支持群组消息：仅支持 1 对 1 消息。"}),`
`,(0,n.jsx)(s.li,{children:"仅支持发送：不支持接收消息。"}),`
`,(0,n.jsxs)(s.li,{children:["没有积分余额传感器：请在 ",(0,n.jsx)(s.a,{href:"https://gateway.threema.ch",rel:"noopener noreferrer",target:"_blank",children:"Threema Gateway 仪表盘"}),"上查看您剩余的 Gateway 积分。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...a.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(i,{...e})}):i(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fthreema.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"接收方",text:"接收方",depth:2},{id:"设备",text:"设备",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"notify",text:"Notify",depth:3},{id:"image",text:"Image",depth:3},{id:"动作",text:"动作",depth:2},{id:"发送消息",text:"发送消息",depth:3},{id:"发送带有标题的消息",text:"发送带有标题的消息",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"设置过程中出现身份验证无效",text:"设置过程中出现“身份验证无效”",depth:3},{id:"症状",text:"症状",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"消息未送达",text:"消息未送达",depth:3},{id:"配置条目未加载",text:"“配置条目未加载”",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Threema",headingTitle:"Threema",frontmatter:{title:"Threema",ha_release:2026.1,ha_domain:"threema",ha_integration_type:"service",ha_category:["Chat apps"],ha_iot_class:"Cloud Push",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@LukasQ"],ha_platforms:["image","notify"],description:"关于如何从 Home Assistant 发送 Threema 消息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何从 Home Assistant 发送 Threema 消息的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);