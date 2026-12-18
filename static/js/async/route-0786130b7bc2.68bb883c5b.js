"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t3q"],{KsQ(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"tailscale",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tailscale",children:"#"}),"Tailscale"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Tailscale"})," 集成 集成可从 Home Assistant 监控您的 ",(0,i.jsx)(e.a,{href:"https://www.tailscale.com",rel:"noopener noreferrer",target:"_blank",children:"Tailscale"})," 网络（Tailnet）中的设备。Tailscale 是一项 VPN 服务，它使用 WireGuard 在您的设备之间创建安全连接。"]}),`
`,(0,i.jsx)(e.p,{children:"对于 Tailnet 中的每台设备，该集成会显示诸如设备最后在线时间、其 Tailscale IP 地址、密钥到期时间以及是否有客户端更新可用等详细信息。您可以用它来关注您的网络状况，或在设备需要关注时（例如需要更新或密钥即将到期）收到通知。"}),`
`,(0,i.jsxs)(l.P,{type:"important",title:"Important",children:[(0,i.jsx)(e.p,{children:`
此集成仅监控您的 Tailscale 网络。它不会使 Home Assistant 本身可以通过 Tailscale 访问。`}),(0,i.jsxs)(e.p,{children:["要通过 Tailscale 远程访问 Home Assistant，请按照 ",(0,i.jsx)(e.a,{href:"https://tailscale.com/blog/remotely-access-home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Tailscale 安装指南"})," 在您的 Home Assistant 设备上安装 Tailscale。"]})]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(e.p,{children:["要设置此集成，您需要 Tailnet 名称以及来自 ",(0,i.jsx)(e.a,{href:"https://login.tailscale.com/admin",rel:"noopener noreferrer",target:"_blank",children:"Tailscale 管理控制台"})," 的 OAuth 客户端："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Tailnet 名称"}),"：您的 Tailscale 网络的名称。您可以在管理控制台的左上角、Tailscale 标志旁边找到它。它通常是一个电子邮件地址或组织名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"OAuth 客户端"}),"：在管理控制台中打开 ",(0,i.jsxs)(e.a,{href:"https://console.tailscale.com/admin/settings/trust-credentials",rel:"noopener noreferrer",target:"_blank",children:[(0,i.jsx)(e.strong,{children:"Trust credentials"})," 页面"]}),"，然后选择 ",(0,i.jsx)(e.strong,{children:"Credential"})," > ",(0,i.jsx)(e.strong,{children:"OAuth"}),"。为其授予 ",(0,i.jsx)(e.strong,{children:"Devices"})," > ",(0,i.jsx)(e.strong,{children:"Core"})," > ",(0,i.jsx)(e.strong,{children:"Read"})," 权限范围，选择 ",(0,i.jsx)(e.strong,{children:"Generate credential"}),"，然后复制客户端 ID 和客户端密钥。客户端密钥只显示一次。OAuth 客户端不会过期，因此您无需定期更换它们。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Tailscale hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tailscale",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tailscale",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Tailscale"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Tailnet"})}),"：您的 Tailnet 的名称，例如电子邮件地址或组织名称。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"OAuth client ID"})}),"：您的 Tailscale OAuth 客户端的客户端 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"OAuth client secret"})}),"：您的 Tailscale OAuth 客户端的客户端密钥。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsx)(e.p,{children:"该集成会为 Tailnet 中的每台设备在 Home Assistant 中创建一个设备，并带有以下实体。"}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Last seen"}),"：设备最后在您的 Tailnet 上在线的日期和时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"IP address"}),"：设备的 Tailscale IP 地址。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Expires"}),"：设备密钥到期的日期和时间。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"二进制传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Client"}),"：该设备是否有 Tailscale 客户端更新可用。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Connected to control"}),"：设备最近是否连接到 Tailscale 的协调服务器（控制平面）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Key expiry disabled"}),"：该设备是否已关闭密钥到期功能，即其密钥不会过期。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Supports IPv6"}),"：设备的客户端是否支持 IPv6。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Supports UDP"}),"：设备的客户端是否支持 UDP。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Supports UPnP"}),"：设备的客户端是否支持 UPnP。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Supports NAT-PMP"}),"：设备的客户端是否支持 NAT-PMP。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Supports PCP"}),"：设备的客户端是否支持 PCP。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h3,{id:"当-tailscale-客户端更新可用时发送通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当-tailscale-客户端更新可用时发送通知",children:"#"}),"当 Tailscale 客户端更新可用时发送通知"]}),`
`,(0,i.jsx)(e.p,{children:"当您的某台设备有更新可用时发送通知，以便您保持 Tailscale 客户端为最新版本："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Tailscale update available"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.work_laptop_client"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Tailscale"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "A Tailscale client update is available for the work laptop."'})]})]})})}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"该集成每分钟通过 轮询 Tailscale API 获取最新的设备和网络信息。"}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"该集成是只读的。您无法从 Home Assistant 更改设备或您的 Tailnet。"}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Connected to control"})," 二进制传感器表示最近的控制平面连接情况，而 ",(0,i.jsx)(e.strong,{children:"Last seen"})," 传感器表示最近在线情况。两者都不能保证点对点的可达性或流量。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.h3,{id:"集成连接失败",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成连接失败",children:"#"}),"集成连接失败"]}),`
`,(0,i.jsx)(e.p,{children:"如果设置因连接或身份验证错误而失败："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确保正确复制了 OAuth 客户端 ID 和密钥，没有多余的空格。"}),`
`,(0,i.jsxs)(e.li,{children:["检查 OAuth 客户端是否具有 ",(0,i.jsx)(e.strong,{children:"Devices"})," > ",(0,i.jsx)(e.strong,{children:"Core"})," > ",(0,i.jsx)(e.strong,{children:"Read"})," 权限范围。没有它，Tailscale 会拒绝该请求。"]}),`
`,(0,i.jsx)(e.li,{children:"确认 Tailnet 名称与管理控制台左上角显示的名称一致。"}),`
`,(0,i.jsx)(e.li,{children:"确保您的 Home Assistant 实例可以访问互联网。"}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"更新后-home-assistant-要求您重新进行身份验证",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新后-home-assistant-要求您重新进行身份验证",children:"#"}),"更新后 Home Assistant 要求您重新进行身份验证"]}),`
`,(0,i.jsx)(e.p,{children:"该集成使用 OAuth 客户端连接到 Tailscale。如果您是使用 Tailscale API 访问令牌设置的，Home Assistant 会要求您重新进行身份验证。"}),`
`,(0,i.jsxs)(e.p,{children:["按照",(0,i.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"中的说明创建一个 OAuth 客户端，并输入其客户端 ID 和客户端密钥。您只需执行一次此操作，因为 OAuth 客户端不会过期。"]}),`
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
`]}),`
`,(0,i.jsxs)(e.p,{children:["移除集成不会撤销您的 Tailscale 凭据。如果您不再需要该 OAuth 客户端，请在 Tailscale 管理控制台中打开 ",(0,i.jsxs)(e.a,{href:"https://console.tailscale.com/admin/settings/trust-credentials",rel:"noopener noreferrer",target:"_blank",children:[(0,i.jsx)(e.strong,{children:"Trust credentials"})," 页面"]}),"，并在其旁边选择 ",(0,i.jsx)(e.strong,{children:"Revoke"}),"。如果您之前在此集成中使用了 API 访问令牌，并且不再需要它，请在 ",(0,i.jsxs)(e.a,{href:"https://console.tailscale.com/admin/settings/keys",rel:"noopener noreferrer",target:"_blank",children:[(0,i.jsx)(e.strong,{children:"Keys"})," 页面"]})," 的 ",(0,i.jsx)(e.strong,{children:"API access tokens"})," 部分中撤销该令牌。迁移到 OAuth 不会撤销旧版 API 访问令牌。"]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftailscale.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"当-tailscale-客户端更新可用时发送通知",text:"当 Tailscale 客户端更新可用时发送通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"集成连接失败",text:"集成连接失败",depth:3},{id:"更新后-home-assistant-要求您重新进行身份验证",text:"更新后 Home Assistant 要求您重新进行身份验证",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Tailscale",headingTitle:"Tailscale",frontmatter:{title:"Tailscale",ha_release:2021.12,ha_domain:"tailscale",ha_integration_type:"hub",ha_category:["Routers & network"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@frenck"],ha_platforms:["binary_sensor","diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Tailscale 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Tailscale 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:t})}}]);