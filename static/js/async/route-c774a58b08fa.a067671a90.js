"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["b95"],{lRO(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function o(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"http",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#http",children:"#"}),"HTTP"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"HTTP"})," 集成 集成为 Home Assistant 前端和 API 提供服务。您可以在 UI 中通过 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 管理 HTTP 服务器设置。"]}),`
`,(0,r.jsx)(e.p,{children:"该集成支持以下实体（entity）类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"#sensor",children:"传感器"})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"http-服务器设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#http-服务器设置",children:"#"}),"HTTP 服务器设置"]}),`
`,(0,r.jsxs)(e.p,{children:["要更改 Home Assistant 提供网页界面的方式，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"，然后找到 ",(0,r.jsx)(e.strong,{children:"HTTP 服务器"})," 部分。"]}),`
`,(0,r.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Server port"})}),"（必需）：Home Assistant 监听的端口。从 Home Assistant 2026.8 开始，Home Assistant Operating System 的默认端口为 ",(0,r.jsx)(e.code,{children:"80"}),"。对于 Home Assistant Container，默认端口仍为 ",(0,r.jsx)(e.code,{children:"8123"}),"。本页示例使用 ",(0,r.jsx)(e.code,{children:"8123"}),"；如果您的安装使用了其他端口，请将其替换为您配置的服务器端口。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您的安装方式允许为 Home Assistant 设置环境变量，",(0,r.jsx)(e.code,{children:"SETUP_PORT"})," 会在启动时覆盖这些默认值。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.em,{children:"注意"}),`：如果您使用
`,(0,r.jsx)(e.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion 应用"}),"，请在更改此端口后更新应用中的 Home Assistant URL。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Listen addresses"})}),"（可选）：Home Assistant 绑定的 IP 地址。留空则监听所有网络接口。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSL certificate path"})}),"（可选）：TLS 证书的绝对路径，例如 ",(0,r.jsx)(e.code,{children:"/ssl/fullchain.pem"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSL key path"})}),"（可选）：TLS 私钥的绝对路径，例如 ",(0,r.jsx)(e.code,{children:"/ssl/privkey.pem"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSL peer certificate path"})}),"（可选）：用于签署客户端证书的证书颁发机构文件的绝对路径。如果设置了此项，本地安全连接将需要由其签署的客户端证书。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Require client certificates for remote access"})}),"（可选）：默认情况下，SSL 对等证书仅适用于到 Home Assistant 的本地连接。启用此项后，通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 进行的远程访问也需要客户端证书。需要设置 ",(0,r.jsx)(e.strong,{children:"SSL peer certificate path"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"SSL profile"})}),"（可选）：",(0,r.jsx)(e.a,{href:"https://docs.tlsref.org/server-side-tls.html",rel:"noopener noreferrer",target:"_blank",children:"Mozilla 服务器端 TLS 配置文件"}),"，决定客户端可以使用哪些 TLS 版本和密码套件进行连接。每个配置文件以其遵循的指南版本命名。"]}),`
`,(0,r.jsx)(e.p,{children:"该配置文件仅影响通过 HTTPS 连接到 Home Assistant 的设备和应用，例如浏览器、Home Assistant 应用、壁挂平板、调用 webhook 的设备，以及播放来自 Home Assistant 的文字转语音或媒体的音箱。Home Assistant 对您的设备和服务发起的连接不受影响。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Intermediate v6"})," 是推荐的选项，也是新安装的默认值。它接受使用当前密码套件的 TLS 1.2 和 TLS 1.3，因此几乎适用于所有设备和应用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Modern v6"})," 仅接受 TLS 1.3。只有在您确定所有连接到 Home Assistant 的设备都支持 TLS 1.3 时才选择此项。当前的浏览器都支持，但一些智能家居设备、较旧的音箱，以及 Android 10 之前的手机或平板不支持。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Modern v4"})," 和 ",(0,r.jsx)(e.strong,{children:"Intermediate v4"})," 遵循过时的指南，保留给在配置文件分版本之前就使用它们的安装。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"使用当前配置文件可以连接的最旧客户端："}),`
































`,(0,r.jsxs)(e.table,{children:[(0,r.jsx)(e.thead,{children:(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.th,{children:"Profile"}),(0,r.jsx)(e.th,{children:"Chrome"}),(0,r.jsx)(e.th,{children:"Firefox"}),(0,r.jsx)(e.th,{children:"Safari"}),(0,r.jsx)(e.th,{children:"iOS"}),(0,r.jsx)(e.th,{children:"Android"}),(0,r.jsx)(e.th,{children:"Edge"})]})}),(0,r.jsxs)(e.tbody,{children:[(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Intermediate v6"}),(0,r.jsx)(e.td,{children:"49"}),(0,r.jsx)(e.td,{children:"31"}),(0,r.jsx)(e.td,{children:"9"}),(0,r.jsx)(e.td,{children:"9"}),(0,r.jsx)(e.td,{children:"4.4"}),(0,r.jsx)(e.td,{children:"15"})]}),(0,r.jsxs)(e.tr,{children:[(0,r.jsx)(e.td,{children:"Modern v6"}),(0,r.jsx)(e.td,{children:"70"}),(0,r.jsx)(e.td,{children:"63"}),(0,r.jsx)(e.td,{children:"12.1"}),(0,r.jsx)(e.td,{children:"12.2"}),(0,r.jsx)(e.td,{children:"10"}),(0,r.jsx)(e.td,{children:"75"})]})]})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Modern v4"})," 和 ",(0,r.jsx)(e.strong,{children:"Intermediate v4"})," 接受与 ",(0,r.jsx)(e.strong,{children:"Intermediate v6"})," 相同的客户端，外加依赖它们仍允许的较旧密码套件的客户端。Modern v4 增加了 CBC 套件，使用 RSA 证书的 Windows 7 和 8.1 客户端需要这些套件。Intermediate v4 还允许 RSA 密钥交换和 DHE。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Trust X-Forwarded-For"})}),"（可选）：当 Home Assistant 位于反向代理之后时，信任 ",(0,r.jsx)(e.code,{children:"X-Forwarded-For"})," 请求头。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Trusted proxies"})}),"（可选）：允许设置 ",(0,r.jsx)(e.code,{children:"X-Forwarded-For"})," 的反向代理 IP 地址或 CIDR 网络。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Enable IP banning"})}),"（可选）：在多次登录失败后自动封禁 IP 地址。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Unlimited login attempts"})}),"（可选）：无论登录失败多少次，都不封禁 IP 地址。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Login attempts before ban"})}),"（必需）：IP 地址被封禁前的登录失败次数，范围为 1 到 1000。仅在 ",(0,r.jsx)(e.strong,{children:"Unlimited login attempts"})," 关闭时显示。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"CORS allowed origins"})}),"（可选）：允许发起跨域请求的来源。需包含协议，例如 ",(0,r.jsx)(e.code,{children:"https://example.com"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Send X-Frame-Options"})}),"（可选）：发送 ",(0,r.jsx)(e.code,{children:"X-Frame-Options"})," 请求头以帮助防止点击劫持。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"保存 HTTP 服务器设置会重启 Home Assistant。Home Assistant 重启后，会要求管理员确认新设置。如果 5 分钟内未确认，Home Assistant 会自动恢复到之前的设置。"}),`
`,(0,r.jsxs)(e.h2,{id:"从-yaml-迁移",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-yaml-迁移",children:"#"}),"从 YAML 迁移"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 2026.8 之前，HTTP 集成是在 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中配置的。升级后 Home Assistant 首次启动时，您现有的 ",(0,r.jsx)(e.code,{children:"http:"})," 配置块会被导入到 UI 中，并在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open 设置 > 系统 > 修复 in your Home Assistant instance."})})," 下产生一个修复问题，提醒您将其移除。"]}),`
`,(0,r.jsx)(e.p,{children:"要完成迁移："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"HTTP 服务器"})," 部分，检查导入的值是否正确。如果 Home Assistant 要求您确认设置，请确认。"]}),`
`,(0,r.jsxs)(e.li,{children:["从 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中移除 ",(0,r.jsx)(e.code,{children:"http:"})," 配置块。"]}),`
`,(0,r.jsx)(e.li,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"http:"})," 配置块移除后，修复问题即会清除。有关迁移期间或之后可能出现的修复问题，请参阅",(0,r.jsx)(e.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"反向代理",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#反向代理",children:"#"}),"反向代理"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{id:"use_x_forwarded_for"})}),`
`,(0,r.jsxs)(e.p,{children:["使用反向代理时，请开启 ",(0,r.jsx)(e.strong,{children:"Trust X-Forwarded-For"})," 并将代理添加到 ",(0,r.jsx)(e.strong,{children:"Trusted proxies"}),"。如果未设置这些选项，来自反向代理的请求将被阻止。"]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
提供网络掩码时，必须使用网络地址（例如 `,(0,r.jsx)(e.code,{children:"192.168.1.0/24"}),"），而不是主机地址（例如 ",(0,r.jsx)(e.code,{children:"192.168.1.50/24"}),"）。"]})}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.strong,{children:"Trust X-Forwarded-For"})," 和 ",(0,r.jsx)(e.strong,{children:"Trusted proxies"})," 设置仅在 Home Assistant 位于传统反向代理（如 NGINX、Caddy、Traefik 或 HAProxy）之后时才适用。如果您使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 进行远程访问，请求是通过安全隧道而非反向代理到达的。这些设置对云连接没有影响，您无需为远程访问配置它们。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"反向代理或-cdn-后面的缓存",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#反向代理或-cdn-后面的缓存",children:"#"}),"反向代理或 CDN 后面的缓存"]}),`
`,(0,r.jsx)(e.p,{children:"如果您的反向代理或内容分发网络（CDN）会缓存响应，请进行设置，确保浏览器在更新后始终获取最新的 Home Assistant 前端："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["不要缓存 ",(0,r.jsx)(e.code,{children:"404"}),"（未找到）响应。"]}),`
`,(0,r.jsxs)(e.li,{children:["不要缓存 HTML 页面，例如主应用页面（",(0,r.jsx)(e.code,{children:"index.html"}),"），或 service worker 文件（",(0,r.jsx)(e.code,{children:"/sw-modern.js"})," 和 ",(0,r.jsx)(e.code,{children:"/sw-legacy.js"}),"）。缓存的 service worker 会在更新后继续提供旧的前端。"]}),`
`,(0,r.jsxs)(e.li,{children:["不要缓存来自 ",(0,r.jsx)(e.code,{children:"/api/"})," 或 ",(0,r.jsx)(e.code,{children:"/auth/"})," 的响应。这些包含实时数据和登录页面，缓存它们可能导致显示过时的状态或无法登录。"]}),`
`,(0,r.jsxs)(e.li,{children:["可以缓存 ",(0,r.jsx)(e.code,{children:"/frontend_latest/"}),"、",(0,r.jsx)(e.code,{children:"/frontend_es5/"})," 和 ",(0,r.jsx)(e.code,{children:"/static/"})," 下的文件。Home Assistant 已经告知浏览器将这些缓存最多一个月。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"大多数反向代理和 CDN（如 NGINX 和 Cloudflare）默认不缓存 HTML。只有当您添加了自己的缓存规则时才需要检查这一点。"}),`
`,(0,r.jsxs)(e.h2,{id:"api",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#api",children:"#"}),"API"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.code,{children:"http"})," 集成之上，可以使用 ",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/rest-api/",rel:"noopener noreferrer",target:"_blank",children:"REST API"}),"、",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/integrations/api-library/",rel:"noopener noreferrer",target:"_blank",children:"Python API"})," 和 ",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/websocket-api/",rel:"noopener noreferrer",target:"_blank",children:"WebSocket API"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"http"})," 平台并不是 Home Assistant 相关术语意义上的真正平台。Home Assistant 的 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/developers/rest_api/",rel:"noopener noreferrer",target:"_blank",children:"REST API"})," 通过 HTTP 发送和接收消息。"]}),`
`,(0,r.jsxs)(e.h2,{id:"http-传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#http-传感器",children:"#"}),"HTTP 传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["要使用 HTTP ",(0,r.jsx)(e.a,{href:"#sensor",children:"传感器"}),"或",(0,r.jsx)(e.a,{href:"#binary-sensor",children:"二进制传感器"}),"，您无需在 Home Assistant 中进行任何配置。所有配置都在设备本身上完成。这意味着您必须能够编辑目标 URL 或端点以及有效载荷。实体在第一条消息到达后创建。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您想使用 HTTP 传感器，请在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_security/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_security.svg",alt:"Open 用户个人资料 > 安全 in your Home Assistant instance."})})," 页面上创建一个",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens",rel:"noopener noreferrer",target:"_blank",children:"长期访问令牌（Long-Lived Access Token）"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["所有",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/rest-api/#post-apistatesentity_id",rel:"noopener noreferrer",target:"_blank",children:"请求"}),"都需要发送到设备的端点，并使用 ",(0,r.jsx)(e.strong,{children:"POST"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"ip-过滤与封禁",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ip-过滤与封禁",children:"#"}),"IP 过滤与封禁"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您想应用额外的 IP 过滤并自动封禁暴力破解尝试，请开启 ",(0,r.jsx)(e.strong,{children:"Enable IP banning"}),"，并将 ",(0,r.jsx)(e.strong,{children:"Login attempts before ban"})," 设置为触发封禁前的最大尝试次数。首次封禁后，会在根配置文件夹中创建一个 ",(0,r.jsx)(e.code,{children:"ip_bans.yaml"})," 文件。其中包含被封禁的 IP 地址以及添加时的 UTC 时间："]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
如果您使用 `,(0,r.jsx)(e.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"})," 进行远程访问，Home Assistant 看到的是远程客户端的源 IP 地址。封禁仅适用于该 IP 地址，其他云连接不受影响。"]})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"203.0.113.42"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  banned_at"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2016-11-16T19:20:03"'})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"添加封禁后，Home Assistant 前端会出现一条持久通知。"}),`
`,(0,r.jsx)(e.p,{children:"IP 封禁不会自动过期。要清除 IP 封禁，您可以："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["从 ",(0,r.jsx)(e.code,{children:"ip_bans.yaml"})," 中移除特定的 IP 条目。"]}),`
`,(0,r.jsxs)(e.li,{children:["删除整个 ",(0,r.jsx)(e.code,{children:"ip_bans.yaml"})," 文件。下次发生封禁时会自动重新创建。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"进行更改后，重启 Home Assistant 以使其生效。"}),`
`,(0,r.jsxs)(e.h2,{id:"托管文件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#托管文件",children:"#"}),"托管文件"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您想使用 Home Assistant 托管或提供静态文件，请在配置路径（",(0,r.jsx)(e.code,{children:"/config"}),"）下创建一个名为 ",(0,r.jsx)(e.code,{children:"www"})," 的目录。",(0,r.jsx)(e.code,{children:"www/"})," 中的静态文件可以通过以下 URL 访问：",(0,r.jsx)(e.code,{children:"http://your.domain:8123/local/"}),"，例如 ",(0,r.jsx)(e.code,{children:"audio.mp3"})," 可以通过 ",(0,r.jsx)(e.code,{children:"http://your.domain:8123/local/audio.mp3"})," 访问。"]}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsxs)(e.p,{children:[`
如果您是首次创建 `,(0,r.jsx)(e.code,{children:"www/"})," 文件夹，则需要重启 Home Assistant。"]})}),`
`,(0,r.jsx)(t.P,{type:"caution",title:"Caution",children:(0,r.jsxs)(e.p,{children:[`
从 `,(0,r.jsx)(e.code,{children:"www"})," 文件夹（",(0,r.jsx)(e.code,{children:"/local/"})," URL）提供的文件不受 Home Assistant 身份验证保护。如果 URL 已知，存储在此文件夹中的文件可以被任何人无需身份验证地访问。"]})}),`
`,(0,r.jsxs)(e.h2,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(e.p,{children:"HTTP 二进制传感器是在对其 URL 发出第一个请求时动态创建的。您无需先在配置中定义它。"}),`
`,(0,r.jsx)(e.p,{children:"传感器将在 Home Assistant 运行期间一直存在。Home Assistant 重启后，传感器将消失，直到再次被触发。"}),`
`,(0,r.jsx)(e.p,{children:"二进制传感器的 URL 如下例所示："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"http://IP_ADDRESS:8123/api/states/binary_sensor.DEVICE_NAME"})})})})}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
您应选择一个唯一的设备名称（DEVICE_NAME），以避免与其他设备冲突。`})}),`
`,(0,r.jsx)(e.p,{children:"JSON 有效载荷必须包含新的状态，并且可以包含友好名称。友好名称在前端中用于命名传感器。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "attributes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"friendly_name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Radio"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["为了快速测试，",(0,r.jsx)(e.code,{children:"curl"})," 可以用来“模拟”一个设备。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    -d"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"state": "off", "attributes": {"friendly_name": "Radio"}}\''}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    http://localhost:8123/api/states/binary_sensor.radio"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["要检查传感器是否正常工作，请再次使用 ",(0,r.jsx)(e.code,{children:"curl"})," 获取",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/rest-api/",rel:"noopener noreferrer",target:"_blank",children:"当前状态"}),"。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" GET"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       http://localhost:8123/api/states/binary_sensor.radio"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "attributes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'        "friendly_name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Radio"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    },"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "entity_id"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "binary_sensor.radio"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "last_changed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "16:45:51 05-02-2016"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "last_updated"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "16:45:51 05-02-2016"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"要删除传感器，请使用 curl 发送 DELETE 请求"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" DELETE"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       http://localhost:8123/api/states/binary_sensor.radio"})})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,r.jsxs)(e.p,{children:["在本节中，除了前面展示的 ",(0,r.jsx)(e.code,{children:"curl"})," 之外，您还可以找到一些如何使用此传感器的实际示例。"]}),`
`,(0,r.jsxs)(e.h4,{id:"使用-python-request-模块",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-python-request-模块",children:"#"}),"使用 Python request 模块"]}),`
`,(0,r.jsxs)(e.p,{children:["正如 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/developers/rest_api/",rel:"noopener noreferrer",target:"_blank",children:"API"})," 页面已经展示的，使用 Python 和 ",(0,r.jsx)(e.a,{href:"https://requests.kennethreitz.org/en/latest/",rel:"noopener noreferrer",target:"_blank",children:"Requests"})," 模块与 Home Assistant 交互非常简单。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"python",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"response "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" requests"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"post"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"("})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'    "http://localhost:8123/api/states/binary_sensor.radio"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    headers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"{"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "Authorization"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "content-type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"application/json"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    },"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"    data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"json."}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"dumps"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"({"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"on"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:", "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"attributes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:": {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"friendly_name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:": "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Radio"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"}}),"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:")"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"print"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:"(response.text)"})]})]})})}),`
`,(0,r.jsxs)(e.h4,{id:"使用-httpie",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-httpie",children:"#"}),"使用 ",(0,r.jsx)(e.code,{children:"httpie"})]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://github.com/httpie/httpie",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.code,{children:"httpie"})})," 是一个用户友好的命令行 HTTP 客户端。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -v"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" http://localhost:8123/api/states/binary_sensor.radio"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"      'Authorization:Bearer LONG_LIVED_ACCESS_TOKEN'"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" content-type:application/json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" state=off"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      attributes:="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'\'{"friendly_name": "Radio"}\''})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"HTTP 传感器是在对其 URL 发出第一个请求时动态创建的。您无需先在配置中定义它。"}),`
`,(0,r.jsx)(e.p,{children:"传感器将在 Home Assistant 运行期间一直存在。Home Assistant 重启后，传感器将消失，直到再次被触发。"}),`
`,(0,r.jsx)(e.p,{children:"传感器的 URL 如下例所示："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"http://IP_ADDRESS:8123/api/states/sensor.DEVICE_NAME"})})})})}),`
`,(0,r.jsx)(t.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
您应选择一个唯一的设备名称（DEVICE_NAME），以避免与其他设备冲突。`})}),`
`,(0,r.jsx)(e.p,{children:"JSON 有效载荷必须包含新的状态，并应包含计量单位和友好名称。友好名称在前端中用于命名传感器。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "20"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "attributes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'"unit_of_measurement"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "°C"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:' "friendly_name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bathroom Temperature"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}}"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["为了快速测试，",(0,r.jsx)(e.code,{children:"curl"})," 可以用来“模拟”一个设备。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       -d"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{"state": "20", "attributes": {"unit_of_measurement": "°C", "friendly_name": "Bathroom Temp"}}\''}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       http://localhost:8123/api/states/sensor.bathroom_temperature"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["然后您可以再次使用 ",(0,r.jsx)(e.code,{children:"curl"})," 获取",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/rest-api/",rel:"noopener noreferrer",target:"_blank",children:"当前传感器状态"}),"，以验证传感器是否正常工作。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"$"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" curl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" GET"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authorization: Bearer LONG_LIVED_ACCESS_TOKEN"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       -H"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"       http://localhost:8123/api/states/sensor.bathroom_temperature"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "attributes"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'        "friendly_name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Bathroom Temp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'        "unit_of_measurement"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "\\u00b0C"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    },"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "entity_id"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "sensor.bathroom_temperature"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "last_changed"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "09:46:17 06-02-2016"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "last_updated"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "09:48:46 06-02-2016"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:'    "state"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "20"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["更多示例请访问 ",(0,r.jsx)(e.a,{href:"#examples",children:"HTTP 二进制传感器"}),"页面。"]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"http-服务器无法启动",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#http-服务器无法启动",children:"#"}),"HTTP 服务器无法启动"]}),`
`,(0,r.jsx)(e.p,{children:"如果某项已保存的设置导致 HTTP 服务器无法启动，例如 SSL 证书文件缺失或配置的端口已被占用，Home Assistant 会回退到上一个已知正常的配置，以便您重新获得访问权限。如果没有可用的正常配置，Home Assistant 将以您安装方式的默认 HTTP 设置启动，不使用 SSL。"}),`
`,(0,r.jsxs)(e.p,{children:["要解决此问题，请查看日志以了解底层错误。然后，打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下的 ",(0,r.jsx)(e.strong,{children:"HTTP 服务器"})," 部分，更正数值并保存。"]}),`
`,(0,r.jsxs)(e.h3,{id:"关于-yaml-配置的修复问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-yaml-配置的修复问题",children:"#"}),"关于 YAML 配置的修复问题"]}),`
`,(0,r.jsxs)(e.p,{children:["迁移到 UI 配置后，如果 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中仍保留 ",(0,r.jsx)(e.code,{children:"http:"})," 配置块，Home Assistant 会产生一个修复问题："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"The HTTP YAML configuration is deprecated"})," 在您的配置被导入后立即出现。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HTTP YAML configuration is ignored after migration"})," 在后续启动时，如果 ",(0,r.jsx)(e.code,{children:"http:"})," 配置块仍然存在则会出现。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Failed to import HTTP YAML configuration"})," 在某个值无法导入时出现。Home Assistant 将以默认 HTTP 设置启动；请查看日志了解原因。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["要清除前两个问题，请从 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 中移除 ",(0,r.jsx)(e.code,{children:"http:"})," 配置块并重启 Home Assistant。对于导入失败的情况，请在 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下更正数值并保存。"]})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhttp.md"]={toc:[{id:"http-服务器设置",text:"HTTP 服务器设置",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"从-yaml-迁移",text:"从 YAML 迁移",depth:2},{id:"反向代理",text:"反向代理",depth:2},{id:"反向代理或-cdn-后面的缓存",text:"反向代理或 CDN 后面的缓存",depth:3},{id:"api",text:"API",depth:2},{id:"http-传感器",text:"HTTP 传感器",depth:2},{id:"ip-过滤与封禁",text:"IP 过滤与封禁",depth:2},{id:"托管文件",text:"托管文件",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"示例",text:"示例",depth:3},{id:"使用-python-request-模块",text:"使用 Python request 模块",depth:4},{id:"使用-httpie",text:"使用 `httpie`",depth:4},{id:"传感器",text:"传感器",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"http-服务器无法启动",text:"HTTP 服务器无法启动",depth:3},{id:"关于-yaml-配置的修复问题",text:"关于 YAML 配置的修复问题",depth:3}],title:"HTTP",headingTitle:"HTTP",frontmatter:{title:"HTTP",ha_release:"pre 0.7",ha_domain:"http",related:[{docs:"/docs/configuration/remote/"},{title:"配置远程访问"}],ha_integration_type:"system",ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_codeowners:["@home-assistant/core"],description:"配置为 Home Assistant 前端和 API 提供服务的 HTTP 服务器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"配置为 Home Assistant 前端和 API 提供服务的 HTTP 服务器。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:l})}}]);