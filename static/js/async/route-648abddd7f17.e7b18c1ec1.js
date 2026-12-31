"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t2u"],{H5(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function a(s){let e={a:"a",abbr:"abbr",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"mikrotik",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mikrotik",children:"#"}),"MikroTik"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"MikroTik"})," 集成 集成为运行 RouterOS 的 ",(0,r.jsx)(e.a,{href:"https://mikrotik.com",rel:"noopener noreferrer",target:"_blank",children:"MikroTik"})," 路由器、交换机和云托管路由器（CHR）提供在线检测和设备管理功能。"]}),`
`,(0,r.jsx)(e.p,{children:"常见用例包括："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"跟踪已连接的设备以进行在线检测，当家庭成员到家或离开时触发自动化。"}),`
`,(0,r.jsx)(e.li,{children:"监控路由器健康状况，例如 CPU、内存和磁盘使用率，或设备温度和电源电压。"}),`
`,(0,r.jsx)(e.li,{children:"接收 RouterOS 和 RouterBOARD 固件更新通知，并从 Home Assistant 安装更新。"}),`
`,(0,r.jsxs)(e.li,{children:["启用或禁用特定的以太网或 Wi-Fi 接口，或支持该功能的接口上的 ",(0,r.jsx)(e.abbr,{title:"Power over Ethernet",children:"PoE"})," 输出。"]}),`
`,(0,r.jsx)(e.li,{children:"作为自动化的一部分重启或关闭路由器。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"此集成适用于任何运行 MikroTik RouterOS 的设备，包括物理路由器和交换机，以及云托管路由器（CHR）虚拟设备，支持 RouterOS 6 和 7 版本。"}),`
`,(0,r.jsx)(e.p,{children:"某些实体取决于硬件和固件功能，只有当路由器报告相应数据时才会创建："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"RouterBOARD"})," 更新实体仅在拥有 RouterBOARD 的物理设备上可用。它不会出现在云托管路由器（CHR）或其他没有 RouterBOARD 的 RouterOS 安装上。"]}),`
`,(0,r.jsxs)(e.li,{children:["无线相关实体取决于路由器使用的无线系统：",(0,r.jsx)(e.code,{children:"CAPsMAN"}),"，或 ",(0,r.jsx)(e.code,{children:"wireless"}),"、",(0,r.jsx)(e.code,{children:"wifiwave2"})," 或 ",(0,r.jsx)(e.code,{children:"wifi"})," 软件包。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"您必须在路由器上启用 RouterOS API 访问才能使用此平台。"}),`
`,(0,r.jsxs)(e.p,{children:["RouterOS 使用 ping 测试来确定客户端是否在线，请确保您没有在客户端上阻止此功能（Windows 防火墙的默认行为），否则将导致所提供的 ",(0,r.jsx)(e.code,{children:"device_tracker"})," 处于 ",(0,r.jsx)(e.code,{children:"not_home"})," 状态。"]}),`
`,(0,r.jsx)(e.p,{children:"终端："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/ip"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"set"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" api"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disabled=no"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" port="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"8728"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"Web 前端："}),`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.strong,{children:"IP"})," > ",(0,r.jsx)(e.strong,{children:"Services"})," > ",(0,r.jsx)(e.strong,{children:"API"})," 并启用它。"]}),`
`,(0,r.jsx)(e.p,{children:"请确保端口 8728 或您选择的端口可以从您的网络访问。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 MikroTik device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mikrotik",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=mikrotik",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"MikroTik"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 MikroTik 路由器的主机名或 IP 地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Username"})}),"：用于通过 RouterOS API 进行身份验证的用户名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：上述用户名的密码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Port"})}),"：RouterOS API 监听的端口。默认为 ",(0,r.jsx)(e.code,{children:"8728"}),"。如果您使用 SSL，默认的 ",(0,r.jsx)(e.code,{children:"api-ssl"})," 端口为 ",(0,r.jsx)(e.code,{children:"8729"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verify SSL certificate"})}),"：启用后，将验证路由器提供的 SSL 证书。如果您使用自签名证书，请禁用此选项。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置选项",children:"#"}),"配置选项"]}),`
`,(0,r.jsx)(e.p,{children:"该集成提供以下配置选项："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Force scanning using DHCP"})}),"：禁用时（默认），集成从无线注册表（CAPSman、wireless、wifiwave2 或 wifi）检测设备。启用时，它改用 DHCP 租约表。如果您还想检测连接到路由器的有线（非无线）设备，请启用此选项。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Enable ARP ping"})}),"：启用后，集成会向每个拥有活动 DHCP 地址的非无线设备发送 ARP ping，以验证该设备在网络中确实可达。这可以防止过期的 DHCP 租约在设备离开后仍将其标记为在家。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Consider home interval"})}),"：设备在被视为离开之前必须未被看到的时间（以秒为单位）。默认为 300 秒（5 分钟）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"使用证书",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用证书",children:"#"}),"使用证书"]}),`
`,(0,r.jsxs)(e.p,{children:["要使用 SSL 连接到 API（通过 ",(0,r.jsx)(e.code,{children:"api-ssl"})," 服务而不是 ",(0,r.jsx)(e.code,{children:"api"})," 服务），需要在 RouterOS 端进行额外配置。您必须上传或生成证书，并配置 ",(0,r.jsx)(e.code,{children:"api-ssl"})," 服务使用它。以下是一个自签名证书的示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/certificate"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" common-name="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Self signed demo certificate for API"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" days-valid="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"3650"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" name="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Self signed demo certificate for API"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" key-usage=digital-signature,key-encipherment,tls-server,key-cert-sign,crl-sign"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/certificate"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" sign"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Self signed demo certificate for API"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/ip"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" api-ssl"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" certificate="}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Self signed demo certificate for API"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/ip"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" api-ssl"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["如果一切正常，您可以在 RouterOS 中禁用纯 ",(0,r.jsx)(e.code,{children:"api"})," 服务："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/ip"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" service"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" disable"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" api"})]})})})}),`
`,(0,r.jsxs)(e.h2,{id:"routeros-中的用户权限",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#routeros-中的用户权限",children:"#"}),"RouterOS 中的用户权限"]}),`
`,(0,r.jsx)(e.p,{children:"要使用此设备跟踪器，您只需要有限的权限。为了增强 MikroTik 设备的安全性，可以创建一个仅具有 API 和 ping 测试权限的“只读”组，并将用户添加到该组："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/user"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"group"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" name=homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" policy=read,api,test"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"add"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" group=homeassistant"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" name=homeassistant"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"系统会提示您为新创建的用户设置密码。根据您的 RouterOS 版本和配置，您可能需要自行设置密码："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"/user"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" set"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" [find "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"username=homeassistant]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" password=PASSWORD"})]})})})}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"MikroTik"})," 集成 集成提供以下实体。"]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsx)(e.p,{children:"当所连接的设备公开相关信息时，集成会创建二进制传感器实体。并非每个设备都支持每个传感器。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"接口"}),"：以太网、Wi-Fi、网桥连接状态"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsx)(e.p,{children:"当所连接的设备公开相关信息时，集成会创建传感器实体。并非每个设备都支持每个传感器。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"运行时间"}),`
`,(0,r.jsx)(e.li,{children:"内存使用率"}),`
`,(0,r.jsx)(e.li,{children:"磁盘使用率"}),`
`,(0,r.jsx)(e.li,{children:"CPU 使用率"}),`
`,(0,r.jsx)(e.li,{children:"设备温度"}),`
`,(0,r.jsx)(e.li,{children:"设备电源电压"}),`
`,(0,r.jsxs)(e.li,{children:["风扇 1 转速（",(0,r.jsx)(e.abbr,{title:"revolutions per minute",children:"RPM"}),"）"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsx)(e.p,{children:"集成会创建以下按钮实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Restart"}),"：重启 MikroTik 设备。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Shutdown"}),"：关闭 MikroTik 设备电源。关机后，设备将无法通过网络访问，也无法从 Home Assistant 远程重新开机。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"选择",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择",children:"#"}),"选择"]}),`
`,(0,r.jsx)(e.p,{children:"当所连接的设备公开相关信息时，集成会创建选择实体。并非每个设备都支持每个选择实体。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Poe (out)"}),"：为特定接口设置 PoE 输出行为：",(0,r.jsx)(e.code,{children:"off"}),"、",(0,r.jsx)(e.code,{children:"auto-on"}),"、",(0,r.jsx)(e.code,{children:"forced-on"})]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsx)(e.p,{children:"当所连接的设备公开相关信息时，集成会创建开关实体。并非每个设备都支持每个传感器。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"以太网"}),`
`,(0,r.jsx)(e.li,{children:"Wi-Fi"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新",children:"#"}),"更新"]}),`
`,(0,r.jsx)(e.p,{children:"集成会创建以下更新实体："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"RouterOS"}),"：更新操作系统固件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"RouterBOARD"}),"：更新 BOARD 固件。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"mikrotik-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#mikrotik-自动化示例",children:"#"}),"MikroTik 自动化示例"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化家庭成员到家时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化家庭成员到家时通知",children:"#"}),"自动化：家庭成员到家时通知"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：John 的手机"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"到"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,r.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"在线检测通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a family member arrives home"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: device_tracker.johns_phone"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "home"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "John is home."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化就寝时关闭访客-wi-fi",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化就寝时关闭访客-wi-fi",children:"#"}),"自动化：就寝时关闭访客 Wi-Fi"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"时间"}),"：",(0,r.jsx)(e.code,{children:"22:00:00"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：关闭开关
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：访客 Wi-Fi（",(0,r.jsx)(e.code,{children:"switch.guest_wifi"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"就寝时关闭访客 Wi-Fi 的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Turn off the guest Wi-Fi at bedtime"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "22:00:00"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_off"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.guest_wifi"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"MikroTik"})," 集成 集成每 10 秒轮询一次路由器的 RouterOS API，以获取设备、接口和系统信息。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在线检测仅跟踪连接到 集成 集成中所配置路由器的客户端。如果您的网络中有多台 MikroTik 设备，例如独立的无线接入点或 CAPsMAN 集群，请将每台设备添加为单独的集成条目，以跟踪连接到它的设备。"}),`
`,(0,r.jsx)(e.li,{children:"RouterBOARD 更新实体仅在报告 RouterBOARD 信息的设备上创建。它在云托管路由器（CHR）或其他没有 RouterBOARD 的安装上不可用。"}),`
`,(0,r.jsxs)(e.li,{children:["跟踪并不限于 MikroTik 品牌的设备，但并非每个已连接的客户端都会被跟踪。无线客户端通过路由器的无线注册表进行跟踪，即使没有 DHCP 租约也是如此。有线客户端从 DHCP 租约表进行跟踪，当无线注册表未返回任何设备或启用 ",(0,r.jsx)(e.strong,{children:"Force scanning using DHCP"})," 时，集成会使用该表。没有 DHCP 租约的有线设备（例如手动配置静态 IP 地址的设备）不会被跟踪。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"有线设备已连接却显示不在家",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有线设备已连接却显示不在家",children:"#"}),"有线设备已连接却显示不在家"]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.p,{children:["集成从路由器的 DHCP 租约表跟踪有线设备，当无线注册表未返回任何设备时会自动使用该表，而在启用 ",(0,r.jsx)(e.strong,{children:"Force scanning using DHCP"})," 时则始终使用该表。如果拥有 DHCP 租约的有线设备在已连接的情况下仍显示为 ",(0,r.jsx)(e.code,{children:"not_home"}),"，请启用 ",(0,r.jsx)(e.strong,{children:"Force scanning using DHCP"})," ",(0,r.jsx)(e.a,{href:"#configuration-options",children:"配置选项"}),"，以便始终扫描租约表，并可选择启用 ",(0,r.jsx)(e.strong,{children:"Enable ARP ping"}),"，让集成验证设备是否仍然可达，而不是直接信任租约。没有 DHCP 租约的有线设备（例如手动配置静态 IP 地址的设备）无法被跟踪。"]}),`
`,(0,r.jsxs)(e.h3,{id:"设置因连接或身份验证错误而失败",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置因连接或身份验证错误而失败",children:"#"}),"设置因连接或身份验证错误而失败"]}),`
`,(0,r.jsxs)(e.h4,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["确保 RouterOS API 服务已启用，并且可以在所配置的端口上访问，如",(0,r.jsx)(e.a,{href:"#prerequisites",children:"前提条件"}),"所述。"]}),`
`,(0,r.jsxs)(e.li,{children:["确保用户名和密码正确，并且用户至少拥有 ",(0,r.jsx)(e.code,{children:"read"}),"、",(0,r.jsx)(e.code,{children:"api"})," 和 ",(0,r.jsx)(e.code,{children:"test"})," ",(0,r.jsx)(e.a,{href:"#the-user-privileges-in-routeros",children:"权限"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您使用 ",(0,r.jsx)(e.code,{children:"api-ssl"})," 服务，请确保 ",(0,r.jsx)(e.strong,{children:"Verify SSL certificate"})," 与您的证书设置相匹配。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmikrotik.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置选项",text:"配置选项",depth:2},{id:"使用证书",text:"使用证书",depth:2},{id:"routeros-中的用户权限",text:"RouterOS 中的用户权限",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"选择",text:"选择",depth:3},{id:"开关",text:"开关",depth:3},{id:"更新",text:"更新",depth:3},{id:"mikrotik-自动化示例",text:"MikroTik 自动化示例",depth:2},{id:"自动化家庭成员到家时通知",text:"自动化：家庭成员到家时通知",depth:3},{id:"自动化就寝时关闭访客-wi-fi",text:"自动化：就寝时关闭访客 Wi-Fi",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"有线设备已连接却显示不在家",text:"有线设备已连接却显示不在家",depth:3},{id:"解决方法",text:"解决方法",depth:4},{id:"设置因连接或身份验证错误而失败",text:"设置因连接或身份验证错误而失败",depth:3},{id:"解决方法-1",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"MikroTik",headingTitle:"MikroTik",frontmatter:{title:"MikroTik",ha_release:.44,ha_domain:"mikrotik",ha_integration_type:"device",ha_category:["Routers & network","Network presence"],ha_iot_class:"Local Polling",ha_quality_scale:"gold",ha_config_flow:!0,ha_codeowners:["@engrbm87","@chemelli74"],ha_platforms:["binary_sensor","button","device_tracker","diagnostics","select","sensor","switch","update"],description:"将基于 MikroTik/RouterOS 的设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将基于 MikroTik/RouterOS 的设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);