"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["fmzm"],{sxA(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:["这是一个使用 ",(0,r.jsx)(e.a,{href:"https://openwrt.org/docs/techref/ubus",rel:"noopener noreferrer",target:"_blank",children:"ubus"})," 的 ",(0,r.jsx)(e.a,{href:"https://openwrt.org/",rel:"noopener noreferrer",target:"_blank",children:"OpenWrt"})," 在线状态检测扫描器。它扫描 ",(0,r.jsx)(e.code,{children:"hostapd.*"})," 中的变化，从而检测并报告连接到 OpenWrt 设备接入点的客户端设备的变化。"]}),`
`,(0,r.jsx)(a.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
该集成应配置在提供无线接入点的 OpenWrt 设备上，而不是仅充当路由器的设备上。`})}),`
`,(0,r.jsxs)(e.p,{children:["在使用此扫描器之前，您必须在 OpenWrt 上安装 ubus RPC 软件包（18.06.x 之前的版本不需要 ",(0,r.jsx)(e.code,{children:"uhttpd-mod-ubus"})," 软件包）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"apk"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" update"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"apk"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" add"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" rpcd-mod-file"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" uhttpd-mod-ubus"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["添加一个新的系统用户 ",(0,r.jsx)(e.code,{children:"hass"}),"（或者用您喜欢的任何其他方式操作）："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.code,{children:"/etc/passwd"})," 中添加一行：",(0,r.jsx)(e.code,{children:"hass:x:10001:10001:hass:/var:/bin/false"})]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.code,{children:"/etc/shadow"})," 中添加一行：",(0,r.jsx)(e.code,{children:"hass:x:0:0:99999:7:::"})]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["然后为 ",(0,r.jsx)(e.code,{children:"hass"})," 用户设置密码："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"passwd"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass"})]})})})}),`
`,(0,r.jsxs)(e.p,{children:["编辑 ",(0,r.jsx)(e.code,{children:"/etc/config/rpcd"})," 并添加以下行："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"config login"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        option username 'hass'"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        option password '$p$hass'"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        list read hass"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        list read unauthenticated"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"        list write hass"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["然后，在 ",(0,r.jsx)(e.code,{children:"/usr/share/rpcd/acl.d/hass.json"})," 为用户 ",(0,r.jsx)(e.code,{children:"hass"})," 创建一个 ACL 文件："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "hass"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "description"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Access role for OpenWrt ubus integration"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "read"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "ubus"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "hostapd.*"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"get_clients"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "uci"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"get"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "dhcp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"ipv4leases"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "file"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"read"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "uci"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"dhcp"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "file"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "/tmp/dhcp.leases"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"read"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "write"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.em,{children:"检查您的租约文件路径："})," ",(0,r.jsx)(e.code,{children:"/tmp/dhcp.leases"})," 是 OpenWrt 中 dnsmasq 的默认路径。如果您使用自定义配置，请在设备上运行 ",(0,r.jsx)(e.code,{children:"uci get dhcp.@dnsmasq[0].leasefile"}),"。如果它返回不同的路径，则必须更新上面的 ",(0,r.jsx)(e.code,{children:"hass.json"})," 文件以匹配该路径，否则客户端设备名称将无法正确解析。如果您的设备上已禁用 dnsmasq，则可以忽略此步骤。"]}),`
`,(0,r.jsx)(e.p,{children:"重启服务。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# /etc/init.d/rpcd restart && /etc/init.d/uhttpd restart"})})})})}),`
`,(0,r.jsxs)(e.p,{children:["检查 ",(0,r.jsx)(e.code,{children:"file"})," 命名空间是否已注册到 RPC 服务器。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# ubus list | grep file"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"file"})})]})})}),`
`,(0,r.jsxs)(a.P,{type:"tip",title:"Tip",children:[(0,r.jsxs)(e.p,{children:[`
如果尚未执行此操作，请将 ACL 文件路径添加到 `,(0,r.jsx)(e.code,{children:"/etc/sysupgrade.conf"}),"，以便在更新/升级 OpenWrt 固件后该文件仍然保留。"]}),(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'# echo "/usr/share/rpcd/acl.d/hass.json" >> /etc/sysupgrade.conf'})})})})})]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 OpenWrt (ubus) hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ubus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ubus",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"OpenWrt (ubus)"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：您的 OpenWrt 设备的 IP 地址，例如 ",(0,r.jsx)(e.code,{children:"192.168.1.1"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Username"})}),"：您在 OpenWrt 设备上创建的账户的用户名。请使用专用的 ",(0,r.jsx)(e.code,{children:"hass"})," 用户而不是 ",(0,r.jsx)(e.code,{children:"root"}),"，以遵循最小权限原则。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Password"})}),"：上述用户的密码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Uses an SSL certificate"})}),"：通过 HTTPS 而不是 HTTP 连接到您的 OpenWrt 设备。默认关闭。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verify SSL certificate"})}),"：当您通过 HTTPS 连接时，检查 OpenWrt 设备的 SSL 证书。OpenWrt 默认使用自签名证书，因此您可能需要关闭此选项。默认开启。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"DHCP software"})}),"：您的 OpenWrt 设备上使用的 DHCP 软件：",(0,r.jsx)(e.code,{children:"dnsmasq"}),"、",(0,r.jsx)(e.code,{children:"odhcpd"})," 或 ",(0,r.jsx)(e.code,{children:"none"}),"。如果设备上未使用这两种服务，请使用 ",(0,r.jsx)(e.code,{children:"none"}),"，例如，当它是桥接接入点时。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"如果您配置了多台 OpenWrt 设备，请为每台设备分别添加一次该集成。"}),`
`,(0,r.jsxs)(e.p,{children:["如果您之前在 YAML 中设置过此集成，Home Assistant 会自动导入该配置。然后您可以从 ",(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件中删除 ",(0,r.jsx)(e.code,{children:"ubus"})," 条目。"]}),`
`,(0,r.jsxs)(e.h2,{id:"跟踪人员",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跟踪人员",children:"#"}),"跟踪人员"]}),`
`,(0,r.jsx)(e.p,{children:"该集成为它在您的 OpenWrt 设备上看到的每个客户端设备创建一个设备跟踪器实体。这些实体默认处于禁用状态。"}),`
`,(0,r.jsx)(e.p,{children:"要使用其中一个设备跟踪人员："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 并选择 ",(0,r.jsx)(e.strong,{children:"OpenWrt (ubus)"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择您要跟踪的设备，然后",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"启用"}),"其设备跟踪器实体。"]}),`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})}),"，选择该人员，并通过 ",(0,r.jsx)(e.strong,{children:"选择要跟踪的设备"})," 添加该设备跟踪器实体。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您发现它从未创建 ",(0,r.jsx)(e.code,{children:"known_devices.yaml"}),"，或者您需要有关 Home Assistant 与 OpenWrt 之间通信链路的更多信息，请按照以下步骤抓取数据包流，以深入了解正在发生的情况。"]}),`
`,(0,r.jsxs)(e.h3,{id:"提高日志级别",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提高日志级别",children:"#"}),"提高日志级别"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在您的 Home Assistant 设备上，停止 Home Assistant"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["调整 ",(0,r.jsx)(e.code,{children:"configuration.yaml"}),"，为 ",(0,r.jsx)(e.code,{children:"device_tracker"})," 集成记录更多详细信息。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" warn"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.device_tracker"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在另一个窗口中，观察日志。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["如果使用基于 Home Assistant Supervisor 的安装方式，例如 Home Assistant Operating System，请通过 ",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#installing-and-using-the-ssh-app",children:"SSH 附加组件"})," 登录并运行以下命令："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" logs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --follow"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" grep"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" device_tracker"})]})})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果未使用 Home Assistant Supervisor，请在配置目录中跟踪日志文件："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"tail"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" home-assistant.log"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  |"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" grep"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" device_tracker"})]})})})}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果您看到如下所示的 Python 堆栈跟踪，请检查您的配置中的用户名/密码是否正确。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker from homeassistant.components.device_tracker"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:30 INFO (MainThread) [homeassistant.loader] Loaded device_tracker.ubus from homeassistant.components.device_tracker.ubus"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:30 INFO (MainThread) [homeassistant.setup] Setting up device_tracker"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:31 INFO (MainThread) [homeassistant.components.device_tracker] Setting up device_tracker.ubus"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:31 ERROR (MainThread) [homeassistant.components.device_tracker] Error setting up platform ubus"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/__init__.py", line 152, in async_setup_platform'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 36, in get_scanner'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 58, in __init__'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 156, in _get_session_id'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'  File "/opt/homeassistant/venv/lib/python3.4/site-packages/homeassistant/integrations/device_tracker/ubus.py", line 147, in _req_json_rpc'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event service_registered[L]: domain=device_tracker, service=see>"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:43:31 INFO (MainThread) [homeassistant.core] Bus:Handling <Event component_loaded[L]: component=device_tracker>"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"如果您看到类似以下的行以与配置中的检查间隔相对应的时间间隔（默认为 12 秒）重复出现，则说明 Home Assistant 正在正确轮询路由器，您需要查看路由器返回的内容。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"17-04-28 10:50:34 INFO (Thread-7) [homeassistant.components.device_tracker.ubus] Checking ARP"})})})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"使用-tcpdump-检查数据包",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-tcpdump-检查数据包",children:"#"}),"使用 TCPDump 检查数据包"]}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsxs)(e.em,{children:["这些步骤要求您的 Home Assistant 设备上已安装 ",(0,r.jsx)(e.code,{children:"tcpdump"}),"，并且您拥有诸如 ",(0,r.jsx)(e.a,{href:"https://www.wireshark.org",rel:"noopener noreferrer",target:"_blank",children:"Wireshark"})," 之类的工具来查看数据包。它还假设 Home Assistant 是通过 HTTP 而不是 HTTPS 与您的路由器通信的。"]})}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在您的 Home Assistant 设备上，停止 Home Assistant"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"在 Home Assistant 设备上的另一个 shell 中，启动 tcpdump"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"sudo"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" tcpdump"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -nnvXSs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 0"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -w"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /var/tmp/dt.out"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'host <router_ip> and port 80'"})]})})})}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在此示例中，我们只查找进出端口 80 的流量，并将数据包流写入 ",(0,r.jsx)(e.code,{children:"/var/tmp/dt.out"})]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"启动 Home Assistant"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["几秒钟后，您应该会看到类似 ",(0,r.jsx)(e.code,{children:"Got xx"})," 的行，其中 ",(0,r.jsx)(e.code,{children:"xx"})," 是一个递增的数字。这表明它已捕获到与我们的过滤器匹配的数据包。当您看到此数字递增几次（>20）后，可以按 ",(0,r.jsx)(e.code,{children:"Ctrl-C"})," 取消捕获。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["将 ",(0,r.jsx)(e.code,{children:"/var/tmp/dt.out"})," 传输到您运行 Wireshark 的机器上，然后将其拖放到 Wireshark 窗口中，或使用 File/Open 打开捕获文件。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在打开的窗口中，找到第一行显示 ",(0,r.jsx)(e.code,{children:"POST /ubus"})," 的内容。右键单击此行，选择 Follow，然后选择 HTTP Stream，以仅查看此连接的 HTTP 流。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["第一个 ",(0,r.jsx)(e.code,{children:"POST"})," 将显示 Home Assistant 登录 ubus 并接收返回的会话标识符。它看起来类似于这样："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"POST /ubus HTTP/1.1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Host: 10.68.0.1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Accept: */*"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"User-Agent: python-requests/2.13.0"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Connection: keep-alive"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Accept-Encoding: gzip, deflate"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Content-Length: 161"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'{"jsonrpc": "2.0", "params": ["00000000000000000000000000000000", "session", "login", {"password": "<password>", "username": "root"}], "method": "call", "id": 1}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"HTTP/1.1 200 OK"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Content-Type: application/json"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Transfer-Encoding: chunked"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Connection: keep-alive"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'{"jsonrpc":"2.0","id":1,"result":[0,{"ubus_rpc_session":"8b4e1632389fcfd09e96a792e01c332c","timeout":300,"expires":300,"acls":{"access-group":{"unauthenticated":["read"],"user":["read"]},"ubus":{"*":["*"],"session":["access","login"]},"uci":{"*":["read"]}},"data":{"username":"root"}}]}'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在上面的响应中，显示 ",(0,r.jsx)(e.code,{children:'"result":[0,'})," 的部分表明 ubus 成功接受了登录。如果这不是 ",(0,r.jsx)(e.code,{children:"0"}),"，请在线搜索您收到的数字对应的 ubus 状态，并解决它所揭示的任何问题。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["否则，回到 Wireshark 主窗口，点击过滤器栏右侧显示 ",(0,r.jsx)(e.code,{children:"tcp.stream eq 0"})," 处的 ",(0,r.jsx)(e.code,{children:"x"}),"。向下滚动，直到找到下一个 ",(0,r.jsx)(e.code,{children:"POST /ubus"})," 行，然后再次查看 HTTP 流。此请求是 Home Assistant 实际请求信息，看起来类似于以下内容："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"POST /ubus HTTP/1.1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Host: 10.68.0.1"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Accept: */*"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"User-Agent: python-requests/2.13.0"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Connection: keep-alive"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Accept-Encoding: gzip, deflate"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Content-Length: 114"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'{"jsonrpc": "2.0", "params": ["8b4e1632389fcfd09e96a792e01c332c", "hostapd.*", "", {}], "method": "list", "id": 1}'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"HTTP/1.1 200 OK"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Content-Type: application/json"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Transfer-Encoding: chunked"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"Connection: keep-alive"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'{"jsonrpc":"2.0","id":1,"result":{}}'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["在这种情况下，我们实际上收到了一个没有数据的有效响应。该请求表明我们正在从 ",(0,r.jsx)(e.code,{children:"hostapd.*"}),"（即路由器上的接入点）查找 ARP 信息。在我的环境中，我没有使用路由器上的 AP，因此它正确地返回了空数据。根据这些信息，我知道我无法使用此集成进行设备跟踪或在线状态检测。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"清理",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清理",children:"#"}),"清理"]}),`
`,(0,r.jsx)(e.p,{children:"完成故障排除后，请记住重置您的日志配置，并删除任何包含敏感信息的捕获文件。"})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fubus.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"跟踪人员",text:"跟踪人员",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"提高日志级别",text:"提高日志级别",depth:3},{id:"使用-tcpdump-检查数据包",text:"使用 TCPDump 检查数据包",depth:3},{id:"清理",text:"清理",depth:3}],title:"OpenWrt (ubus)",headingTitle:"",frontmatter:{title:"OpenWrt (ubus)",ha_release:"0.7.6",ha_domain:"ubus",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"hub",ha_category:["Network presence","Routers & network"],ha_iot_class:"Local Polling",ha_quality_scale:"legacy",ha_config_flow:!0,ha_platforms:["device_tracker"],description:"将 OpenWrt 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 OpenWrt 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);