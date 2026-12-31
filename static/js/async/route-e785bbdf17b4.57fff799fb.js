"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["yjb"],{pIO(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"网络",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网络",children:"#"}),"网络"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下更改 Home Assistant 系统的主机名、IP 地址和 Wi-Fi 网络。这些设置仅在 Home Assistant Operating System 上可用。"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"网络"}),"页面还包含 Home Assistant URL、网络适配器和 HTTP 服务器的设置。相关内容请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"远程访问 Home Assistant"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/network/index.html#auto-detection",children:"Network 集成"}),"和 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/http/index.html#http-server-settings",children:"HTTP 集成"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["更改主机名或 IP 地址后打开 Home Assistant 时，请保持地址的其余部分不变：",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"}),"，以及端口（如果您的地址包含端口）。例如，",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123"})," 变为 ",(0,n.jsx)(e.code,{children:"http://kitchen.local:8123"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"在 Home Assistant Container 上，网络由您计算机的操作系统管理。要更改 IP 地址、Wi-Fi 网络或主机名，请使用该操作系统的设置。"}),`
`,(0,n.jsxs)(e.h2,{id:"更改主机名",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改主机名",children:"#"}),"更改主机名"]}),`
`,(0,n.jsxs)(e.p,{children:["主机名是您的系统在网络上的名称。默认情况下，它是 ",(0,n.jsx)(e.code,{children:"homeassistant"}),"，因此您可以通过 ",(0,n.jsx)(e.code,{children:"homeassistant.local"})," 访问 Home Assistant。如果您有多个 Home Assistant 系统，请为每个系统设置不同的主机名，以避免主机名冲突。"]}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"更改主机名的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改主机名的步骤",children:"#"}),"更改主机名的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"主机名"}),"部分，输入新名称，然后选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`重启系统。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#rebooting-the-system",children:"重启系统"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`使用新名称打开 Home Assistant。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，如果新主机名是 ",(0,n.jsx)(e.code,{children:"kitchen"}),"，则地址中的 ",(0,n.jsx)(e.code,{children:"homeassistant.local"})," 变为 ",(0,n.jsx)(e.code,{children:"kitchen.local"}),"。保持 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"})," 以及端口不变。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"设置静态-ip-地址",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置静态-ip-地址",children:"#"}),"设置静态 IP 地址"]}),`
`,(0,n.jsx)(e.p,{children:"默认情况下，您的路由器会为 Home Assistant 分配一个 IP 地址。该地址可能会变化，例如在路由器重启之后。静态 IP 地址则不会变化。"}),`
`,(0,n.jsx)(e.p,{children:"除了设置静态 IP 地址，您还可以在路由器中为 Home Assistant 保留一个 IP 地址。这称为 DHCP 保留。这样路由器将始终分配相同的地址。具体步骤请参阅您的路由器文档。"}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,n.jsx)(e.li,{children:"您要使用的 IP 地址。请选择一个其他设备未使用、且不在路由器自动分配地址范围内的地址。"}),`
`,(0,n.jsx)(e.li,{children:"您路由器的 IP 地址，通常就是网关地址。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"设置静态-ip-地址的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置静态-ip-地址的步骤",children:"#"}),"设置静态 IP 地址的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"配置网络接口"}),"部分，选择您的网络接口对应的标签页，例如 ",(0,n.jsx)(e.code,{children:"eth0"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["展开 ",(0,n.jsx)(e.strong,{children:"IPv4"}),"，然后选择",(0,n.jsx)(e.strong,{children:"静态"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对于 IPv6 地址，请改为展开 ",(0,n.jsx)(e.strong,{children:"IPv6"}),"。它使用",(0,n.jsx)(e.strong,{children:"子网前缀"}),"而不是",(0,n.jsx)(e.strong,{children:"子网掩码"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要为该接口关闭某个 IP 版本，请选择",(0,n.jsx)(e.strong,{children:"已禁用"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`输入以下设置：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"IP 地址"}),"下，输入您要使用的地址。要添加更多地址，请选择",(0,n.jsx)(e.strong,{children:"添加地址"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"子网掩码"}),"下，输入您网络的子网掩码，例如 ",(0,n.jsx)(e.code,{children:"255.255.255.0"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"网关地址"}),"下，输入您路由器的 IP 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"DNS 服务器"}),"下，选择一个 DNS 服务器，或选择",(0,n.jsx)(e.strong,{children:"自定义"}),"并输入您路由器的 IP 地址。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 会警告您可能会失去连接。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["使用新的 IP 地址打开 Home Assistant，并保持与之前相同的 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"}),` 以及端口。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果无法访问 Home Assistant，请参阅",(0,n.jsx)(e.a,{href:"#symptom-i-cant-reach-home-assistant-after-changing-the-network-settings",children:"更改网络设置后无法访问 Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"连接到-wi-fi-网络",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接到-wi-fi-网络",children:"#"}),"连接到 Wi-Fi 网络"]}),`
`,(0,n.jsx)(e.p,{children:"如果您的系统带有 Wi-Fi 适配器，Home Assistant 可以通过 Wi-Fi 而不是以太网线缆连接到您的网络。"}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`,(0,n.jsx)(e.li,{children:"一台带有 Wi-Fi 适配器的设备。"}),`
`,(0,n.jsx)(e.li,{children:"您 Wi-Fi 网络的名称和密码。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"连接到-wi-fi-网络的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接到-wi-fi-网络的步骤",children:"#"}),"连接到 Wi-Fi 网络的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"配置网络接口"}),"部分，选择您的 Wi-Fi 接口对应的标签页，例如 ",(0,n.jsx)(e.code,{children:"wlan0"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果没有 Wi-Fi 接口的标签页，说明 Home Assistant 未在您的设备上找到 Wi-Fi 适配器。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["展开 ",(0,n.jsx)(e.strong,{children:"Wi-Fi"}),"，然后选择",(0,n.jsx)(e.strong,{children:"搜索网络"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"从列表中选择您的 Wi-Fi 网络。"}),`
`,(0,n.jsxs)(e.li,{children:["选择您网络的安全类型：",(0,n.jsx)(e.strong,{children:"Open"}),"、",(0,n.jsx)(e.strong,{children:"WEP"})," 或 ",(0,n.jsx)(e.strong,{children:"WPA-PSK"}),"，并输入 ",(0,n.jsx)(e.strong,{children:"Wi-Fi 密码"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 会警告您可能会失去连接。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["使用路由器分配给 Wi-Fi 接口的地址或主机名打开 Home Assistant，例如 ",(0,n.jsx)(e.code,{children:"homeassistant.local"}),"。保持 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"}),` 以及端口不变。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果无法访问 Home Assistant，请参阅",(0,n.jsx)(e.a,{href:"#symptom-i-cant-reach-home-assistant-after-changing-the-network-settings",children:"更改网络设置后无法访问 Home Assistant"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"重置网络接口",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置网络接口",children:"#"}),"重置网络接口"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您更改了网络接口的设置并想重新开始，可以将其重置。这会将 ",(0,n.jsx)(e.strong,{children:"IPv4"})," 和 ",(0,n.jsx)(e.strong,{children:"IPv6"})," 恢复为",(0,n.jsx)(e.strong,{children:"自动"}),"，移除 DNS 服务器，并忘记 Wi-Fi 网络。"]}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-3",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant Operating System。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"重置网络接口的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重置网络接口的步骤",children:"#"}),"重置网络接口的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"配置网络接口"}),"部分，选择该网络接口对应的标签页。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"重置配置"}),"，然后选择",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["重置只有在您选择",(0,n.jsx)(e.strong,{children:"保存"}),"后才会生效。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"从命令行更改网络设置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从命令行更改网络设置",children:"#"}),"从命令行更改网络设置"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您无法在浏览器中访问 Home Assistant，可以在命令行上更改网络设置。在 Home Assistant Operating System 上，将显示器和键盘连接到您的系统，或打开虚拟机的控制台。控制台会显示 ",(0,n.jsx)(e.code,{children:"ha >"})," 提示符。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"ha >"})," 提示符下，您可以直接输入命令，无需先输入 ",(0,n.jsx)(e.code,{children:"ha"}),"。如果您使用的是 ",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-ssh-app",children:"SSH 应用"}),"的命令行，则每条命令都要以 ",(0,n.jsx)(e.code,{children:"ha"})," 开头，例如 ",(0,n.jsx)(e.code,{children:"ha network info"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["要查找网络接口的名称，请输入 ",(0,n.jsx)(e.code,{children:"network info"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["接口名称因设备而异，例如 ",(0,n.jsx)(e.code,{children:"eth0"}),"、",(0,n.jsx)(e.code,{children:"end0"})," 或 ",(0,n.jsx)(e.code,{children:"enp0s3"}),"。在以下命令中，请将 ",(0,n.jsx)(e.code,{children:"eth0"})," 和 ",(0,n.jsx)(e.code,{children:"wlan0"})," 替换为您接口的名称。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`更改您需要的设置：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要让路由器重新分配 IP 地址，请输入 ",(0,n.jsx)(e.code,{children:"network update eth0 --ipv4-method auto"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要设置静态 IP 地址，请输入带有子网前缀的地址、您的网关和 DNS 服务器，例如："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"network"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" eth0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ipv4-method"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" static"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ipv4-address"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" 192.168.1.50/24"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ipv4-gateway"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ipv4-nameserver"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 192.168.1.1"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要连接到 Wi-Fi 网络，请先输入 ",(0,n.jsx)(e.code,{children:"network scan wlan0"})," 查看附近的网络。然后，输入您网络的名称和密码，例如："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"network"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" wlan0"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wifi-mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" infrastructure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wifi-ssid"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "MyWiFi"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wifi-auth"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" wpa-psk"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --wifi-psk"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "password"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --ipv4-method"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" auto"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要更改主机名，请输入 ",(0,n.jsx)(e.code,{children:"host options --hostname kitchen"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"更改网络设置后无法访问 Home Assistant"}),`
`,(0,n.jsxs)(e.h3,{id:"症状更改网络设置后无法访问-home-assistant",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状更改网络设置后无法访问-home-assistant",children:"#"}),"症状：更改网络设置后无法访问 Home Assistant"]}),`
`,(0,n.jsx)(e.p,{children:"更改 IP 地址或 Wi-Fi 网络后，Home Assistant 无法再在浏览器中打开。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 现在使用不同的 IP 地址或网络，但您的浏览器仍在使用旧地址。如果新设置有误，例如地址不在您的网络范围内或 Wi-Fi 密码错误，Home Assistant 将完全无法连接到您的网络。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在浏览器中尝试新地址或主机名，例如 ",(0,n.jsx)(e.code,{children:"homeassistant.local"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果您更改了主机名，请使用新名称，例如 ",(0,n.jsx)(e.code,{children:"kitchen.local"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["保持 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"})," 以及端口（如果您的地址包含端口）不变。例如，",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"如果 Home Assistant 仍然无法打开，请将显示器和键盘连接到您的系统，或打开虚拟机的控制台。"}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.code,{children:"ha >"})," 提示符下，让路由器重新分配 IP 地址。输入 ",(0,n.jsx)(e.code,{children:"network update eth0 --ipv4-method auto"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["将 ",(0,n.jsx)(e.code,{children:"eth0"})," 替换为您接口的名称。要查找它，请输入 ",(0,n.jsx)(e.code,{children:"network info"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果您的系统仅通过 Wi-Fi 连接，请先连接以太网线缆。或者，使用",(0,n.jsx)(e.a,{href:"#changing-network-settings-from-the-command-line",children:"从命令行更改网络设置"}),"中的命令更正 Wi-Fi 设置。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要查找路由器分配的地址，请输入 ",(0,n.jsx)(e.code,{children:"network info"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["使用该地址或主机名打开 Home Assistant。保持 ",(0,n.jsx)(e.code,{children:"http://"})," 或 ",(0,n.jsx)(e.code,{children:"https://"})," 以及端口不变。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"更改虚拟机的网络适配器后没有网络"}),`
`,(0,n.jsxs)(e.h3,{id:"症状更改虚拟机的网络适配器后没有网络",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状更改虚拟机的网络适配器后没有网络",children:"#"}),"症状：更改虚拟机的网络适配器后没有网络"]}),`
`,(0,n.jsx)(e.p,{children:"您在虚拟机中运行 Home Assistant Operating System。更改其虚拟网络适配器的类型后，Home Assistant 没有网络访问。"}),`
`,(0,n.jsxs)(e.h4,{id:"描述-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(e.p,{children:"新的网络适配器在虚拟机内部会获得不同的接口名称。已保存的网络设置不再匹配，因此虚拟机启动时没有网络访问。"}),`
`,(0,n.jsxs)(e.h4,{id:"解决方法-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开虚拟机的控制台。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"ha >"})," 提示符下，输入 ",(0,n.jsx)(e.code,{children:"login"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：您现在进入了操作系统的 shell。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要移除已保存的网络设置并重启，请输入以下命令。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"这会移除所有网络接口的已保存设置，而不仅仅是更改的那个。这包括已保存的 Wi-Fi 网络和静态 IP 地址。重启后，需要重新设置它们。"}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"rm"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -r"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /mnt/overlay/etc/NetworkManager/system-connections"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"reboot"})})]})})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：Home Assistant OS 会在重启期间为新接口创建新的网络设置。您的路由器会自动分配 IP 地址。"}),`
`]}),`
`]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fnetwork.md"]={toc:[{id:"更改主机名",text:"更改主机名",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"更改主机名的步骤",text:"更改主机名的步骤",depth:3},{id:"设置静态-ip-地址",text:"设置静态 IP 地址",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"设置静态-ip-地址的步骤",text:"设置静态 IP 地址的步骤",depth:3},{id:"连接到-wi-fi-网络",text:"连接到 Wi-Fi 网络",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"连接到-wi-fi-网络的步骤",text:"连接到 Wi-Fi 网络的步骤",depth:3},{id:"重置网络接口",text:"重置网络接口",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"重置网络接口的步骤",text:"重置网络接口的步骤",depth:3},{id:"从命令行更改网络设置",text:"从命令行更改网络设置",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状更改网络设置后无法访问-home-assistant",text:"症状：更改网络设置后无法访问 Home Assistant",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状更改虚拟机的网络适配器后没有网络",text:"症状：更改虚拟机的网络适配器后没有网络",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4}],title:"网络",headingTitle:"网络",frontmatter:{title:"网络",description:"更改 Home Assistant 系统的网络设置，例如主机名、静态 IP 地址或其连接的 Wi-Fi 网络。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/network/"},{title:"Network integration"},{docs:"/integrations/http/"},{title:"HTTP integration"},{docs:"/docs/configuration/remote/"},{title:"Remote access to Home Assistant"}],search:!1},description:"更改 Home Assistant 系统的网络设置，例如主机名、静态 IP 地址或其连接的 Wi-Fi 网络。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);