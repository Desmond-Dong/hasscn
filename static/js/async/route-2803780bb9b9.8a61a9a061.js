"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qr"],{Fm(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"官方已经确定弃用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#官方已经确定弃用",children:"#"}),"官方已经确定弃用"]}),`
`,(0,n.jsxs)(e.h2,{id:"️-home-assistant-supervised-极速版",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-home-assistant-supervised-极速版",children:"#"}),(0,n.jsx)(e.strong,{children:"🖥️ Home Assistant Supervised 极速版"})]}),`
`,(0,n.jsxs)(e.h3,{id:"-版本修改作者alone",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-版本修改作者alone",children:"#"}),"👨‍💻 版本修改作者：",(0,n.jsx)(e.a,{href:"https://anlo.ng/",rel:"noopener noreferrer",target:"_blank",children:"Alone"})]}),`
`,(0,n.jsxs)(e.h3,{id:"️-系统要求",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-系统要求",children:"#"}),"⚠️ 系统要求"]}),`
`,(0,n.jsxs)(e.p,{children:["请确保您已了解",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/architecture/blob/master/adr/0014-home-assistant-supervised.md",rel:"noopener noreferrer",target:"_blank",children:"系统要求"})]}),`
`,(0,n.jsxs)(e.h3,{id:"-简介",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-简介",children:"#"}),"📖 简介"]}),`
`,(0,n.jsx)(e.p,{children:"此安装方法可在常规操作系统上提供完整的 Home Assistant 体验。这意味着将使用 Home Assistant 方法中的所有组件，除了 Home Assistant 操作系统。该系统将运行 Home Assistant Supervisor。Supervisor 不仅仅是一个应用程序，它是一个管理整个系统的完整设备。如果设置不再符合预期值，它将进行清理、修复或将设置重置为默认值。"}),`
`,(0,n.jsx)(e.p,{children:"由于不使用 Home Assistant 操作系统，用户需要负责确保所有必需的组件都已安装并维护。所需的组件及其版本会随着时间的推移而变化。Home Assistant Supervised 作为社区支持的 DIY 解决方案的基础，按原样提供。我们只接受在全新安装、完全更新且没有额外软件包的 Debian 系统上重现的问题的错误报告。"}),`
`,(0,n.jsx)(e.p,{children:"此方法被认为是高级的，仅适用于精通 Linux 操作系统、Docker 和网络管理的专家。"}),`
`,(0,n.jsxs)(e.h3,{id:"️-安装指南",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-安装指南",children:"#"}),"🛠️ 安装指南"]}),`
`,(0,n.jsxs)(e.p,{children:["以 root 身份运行以下命令（在安装了 sudo 的机器上使用 ",(0,n.jsx)(e.code,{children:"su -"})," 或 ",(0,n.jsx)(e.code,{children:"sudo su -"}),"）："]}),`
`,(0,n.jsx)(e.p,{children:"步骤 1：使用以下命令安装依赖项："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"apt"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"apparmor \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"bluez \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"cifs-utils \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"curl \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"dbus \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"iproute2 \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"jq \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"libglib2.0-bin \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"lsb-release \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"network-manager \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"nfs-common \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"systemd-journal-remote \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"systemd-resolved \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"systemd-timesyncd \\"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"udisks2 \\"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"wget "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"-y"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"如果您之前没有使用过 NetworkManager，您可能会看到有关如何让 NetworkManager 管理当前网络接口的说明。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"Setting"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" up"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" network-manager"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" (1.42.4-1) ..."})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"The"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" following"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" network"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" interfaces"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" were"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" found"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" in"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /etc/network/interfaces"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"which"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" means"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" they"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" are"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" currently"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configured"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" by"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ifupdown:"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"-"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" enp1s0"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"If"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" you"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" want"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" to"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" manage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" those"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" interfaces"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" with"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" NetworkManager"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" instead"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"remove"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" their"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" configuration"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" from"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /etc/network/interfaces."})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"..."})})]})})}),`
`,(0,n.jsx)(e.p,{children:"在继续之前，请按照以下步骤操作！"}),`
`,(0,n.jsx)(e.p,{children:"步骤 2：使用以下命令安装 Docker-CE："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" get.docker.com"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" sh"})]})})})}),`
`,(0,n.jsx)(e.p,{children:"步骤 3：安装 OS-Agent："}),`
`,(0,n.jsxs)(e.p,{children:["OS-Agent 的安装说明可以在",(0,n.jsx)(e.a,{href:"https://github.com/home-assistant/os-agent/tree/main#using-home-assistant-supervised-on-debian",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到"]}),`
`,(0,n.jsx)(e.p,{children:"步骤 4：安装 Home Assistant Supervised Debian 包："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"wget"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -O"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant-supervised.deb"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://github.com/hasscc/supervised-installer/releases/latest/download/homeassistant-supervised.deb"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"apt"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" install"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ./homeassistant-supervised.deb"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"️-支持的机器类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-支持的机器类型",children:"#"}),"🖥️ 支持的机器类型"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"generic-x86-64"}),`
`,(0,n.jsx)(e.li,{children:"odroid-c2"}),`
`,(0,n.jsx)(e.li,{children:"odroid-c4"}),`
`,(0,n.jsx)(e.li,{children:"odroid-n2"}),`
`,(0,n.jsx)(e.li,{children:"odroid-xu"}),`
`,(0,n.jsx)(e.li,{children:"qemuarm"}),`
`,(0,n.jsx)(e.li,{children:"qemuarm-64"}),`
`,(0,n.jsx)(e.li,{children:"qemux86"}),`
`,(0,n.jsx)(e.li,{children:"qemux86-64"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi2"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi3"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi4"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi3-64"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi4-64"}),`
`,(0,n.jsx)(e.li,{children:"raspberrypi5-64"}),`
`,(0,n.jsx)(e.li,{children:"tinker"}),`
`,(0,n.jsx)(e.li,{children:"khadas-vim3"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"️-配置说明",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-配置说明",children:"#"}),"⚙️ 配置说明"]}),`
`,(0,n.jsxs)(e.p,{children:["默认的 ",(0,n.jsx)(e.code,{children:"$DATA_SHARE"})," 路径是 ",(0,n.jsx)(e.code,{children:"/var/lib/homeassistant"}),"（之前是 ",(0,n.jsx)(e.code,{children:"/usr/share/hassio"}),`）。
该路径用于存储所有与 Home Assistant 相关的内容。`]}),`
`,(0,n.jsx)(e.p,{children:"您可以在安装时通过以下方式重新配置该路径："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"DATA_SHARE"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/my/own/homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" dpkg"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --force-confdef"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --force-confold"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -i"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant-supervised.deb"})]})})})}),`
`,(0,n.jsxs)(e.h3,{id:"️-问题排查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-问题排查",children:"#"}),"🛠️ 问题排查"]}),`
`,(0,n.jsxs)(e.p,{children:["如果遇到问题，可以使用 ",(0,n.jsx)(e.code,{children:"journalctl -f"})," 查看系统日志。如果您不熟悉 Linux 系统及其问题排查方法，我们建议您使用 Home Assistant OS。"]}),`
`,(0,n.jsxs)(e.h2,{id:"-home-assistant-superviseddocker-极速版",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-home-assistant-superviseddocker-极速版",children:"#"}),(0,n.jsx)(e.strong,{children:"🏠 Home Assistant Supervised(Docker) 极速版"})]}),`
`,(0,n.jsxs)(e.h3,{id:"-版本修改作者alone-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-版本修改作者alone-1",children:"#"}),"👨‍💻 版本修改作者：",(0,n.jsx)(e.a,{href:"https://anlo.ng/",rel:"noopener noreferrer",target:"_blank",children:"Alone"})]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["通过Docker安装",(0,n.jsx)(e.a,{href:"https://github.com/hasscc/supervised-installer",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Supervised"})," (HassIO)，并对国内网络环境进行优化"]}),`
`]}),`






















































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{style:{textAlign:"center"},children:"　　　"}),(0,n.jsx)(e.th,{style:{textAlign:"center"},children:"HAOS"}),(0,n.jsx)(e.th,{style:{textAlign:"center"},children:"Supervised"}),(0,n.jsx)(e.th,{style:{textAlign:"center"},children:"Container"}),(0,n.jsx)(e.th,{style:{textAlign:"center"},children:"Core"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"自动化"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"仪表盘"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"集　成"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"加载项"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"❌"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"升　级"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"❌"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"❌"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"备　份"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"}),(0,n.jsx)(e.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),`
`,(0,n.jsxs)(e.h3,{id:"-compose-安装",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-compose-安装",children:"#"}),"🐳 Compose 安装"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"HASSIO"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"/usr/share/hassio"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"mkdir"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -p"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" $HASSIO"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"cd"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" $HASSIO"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"wget"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" https://ghrp2.hacs.vip/raw/hasscc/hass-super/main/compose.yml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" compose"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" up"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"})]})]})})}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"/usr/share/hassio"}),"用于存储HassIO数据，包括HA配置及Add-ons配置等，可更改为其他路径"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.code,{children:"compose.yml"}),"中的",(0,n.jsx)(e.code,{children:"docker_lib"}),"用于存储HassIO容器及镜像等数据，会占用较大的空间，且对存储驱动有特殊要求，不要挂载到本地目录"]}),`
`,(0,n.jsxs)(e.p,{children:["仅当",(0,n.jsx)(e.code,{children:"DEFAULT_TZ=Asia/Shanghai"}),"时才会对国内网络环境进行优化"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"️-命令安装",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-命令安装",children:"#"}),"🖥️ 命令安装"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 新建用于存储容器及镜像等数据的卷，对存储驱动有特殊要求，因此不能挂载到本地目录"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" volume"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" create"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass_super_docker"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# 运行容器"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /opt/hassio:/var/lib/homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /run/dbus:/run/dbus:ro"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass_super_docker:/var/lib/docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  -e"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" DEFAULT_TZ=Asia/Shanghai"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --device"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /dev/net/tun"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --restart"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" unless-stopped"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --network"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" host"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --hostname"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hassio"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  --privileged"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  ghcr.nju.edu.cn/hasscc/hass-super"})})]})})}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsx)(e.p,{children:"首次安装时，需要较长时间安装环境及拉取镜像，请耐心等待"}),`
`,(0,n.jsxs)(e.p,{children:["通过",(0,n.jsx)(e.code,{children:"http://192.168.xx.xx:4357"}),"可以查看系统状态"]}),`
`,(0,n.jsxs)(e.p,{children:["通过",(0,n.jsx)(e.code,{children:"http://192.168.xx.xx:8123"}),"进入Home Assistant"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"️-问题排查-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#️-问题排查-1",children:"#"}),"🛠️ 问题排查"]}),`
`,(0,n.jsxs)(e.blockquote,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果提示无网络连接",(0,n.jsx)(e.code,{children:"no host internet connection"}),"，请尝试在",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:"网络配置"}),"中禁用IPv6"]}),`
`,(0,n.jsx)(e.p,{children:"如果安装后超过10分钟仍然无法进入Home Assistant，请尝试执行以下命令查看日志"}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" tail"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" /tmp/hassio.log"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -n"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 500"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" journalctl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -u"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -n"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" journalctl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -u"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hassio-supervisor"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -n"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 200"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" logs"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -f"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hassio_supervisor"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ha"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" info"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" exec"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -it"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" hass-super"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" ha"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" core"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" start"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"-鸣谢",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-鸣谢",children:"#"}),"🎉 鸣谢"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"https://doc.nju.edu.cn/books/e1654/page/ghcr",rel:"noopener noreferrer",target:"_blank",children:"NJU Mirror"})}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["deprecated.md"]={toc:[{id:"️-home-assistant-supervised-极速版",text:"**🖥️ Home Assistant Supervised 极速版**",depth:2},{id:"-版本修改作者alone",text:"👨‍💻 版本修改作者：Alone",depth:3},{id:"️-系统要求",text:"⚠️ 系统要求",depth:3},{id:"-简介",text:"📖 简介",depth:3},{id:"️-安装指南",text:"🛠️ 安装指南",depth:3},{id:"️-支持的机器类型",text:"🖥️ 支持的机器类型",depth:3},{id:"️-配置说明",text:"⚙️ 配置说明",depth:3},{id:"️-问题排查",text:"🛠️ 问题排查",depth:3},{id:"-home-assistant-superviseddocker-极速版",text:"**🏠 Home Assistant Supervised(Docker) 极速版**",depth:2},{id:"-版本修改作者alone-1",text:"👨‍💻 版本修改作者：Alone",depth:3},{id:"-compose-安装",text:"🐳 Compose 安装",depth:3},{id:"️-命令安装",text:"🖥️ 命令安装",depth:3},{id:"️-问题排查-1",text:"🛠️ 问题排查",depth:3},{id:"-鸣谢",text:"🎉 鸣谢",depth:3}],title:"已弃用内容说明",headingTitle:"官方已经确定弃用",frontmatter:{title:"已弃用内容说明",description:"请确保您已了解系统要求(https://github.com/home-assistant/architecture/blob/master/adr/0014-home-assistant-supervised.md)。 本页属于 Home Assistant 中文网文档内容。"},description:"请确保您已了解系统要求(https://github.com/home-assistant/architecture/blob/master/adr/0014-home-assistant-supervised.md)。 本页属于 Home Assistant 中文网文档内容。"},r.d(e,{},{default:t})}}]);