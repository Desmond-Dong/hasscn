"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m1e"],{VK(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",blockquote:"blockquote",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"-hacs-极速版",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#-hacs-极速版",children:"#"}),"🏠 HACS 极速版 ",(0,n.jsx)(s.a,{href:"https://github.com/hacs-china/integration/stargazers",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://img.shields.io/github/stars/hacs-china/integration",alt:"stars"})})]}),`
`,(0,n.jsx)(l.P,{type:"info",title:"版权",children:(0,n.jsxs)(s.p,{children:[`
版本修改作者：`,(0,n.jsx)(s.a,{href:"https://anlo.ng/",rel:"noopener noreferrer",target:"_blank",children:"Alone"}),"，如果你已经是",(0,n.jsx)(s.code,{children:"Home Assistant OS 极速版"}),"则无需重复安装，已内置"]})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://hacs.xyz",rel:"noopener noreferrer",target:"_blank",children:"HACS"}),"是一款优秀的 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant"}),` 集成商店，然而国人想要使用它下载插件或前端卡片却困难重重，主要原因就是国内的网络环境。
本项目使用了`,(0,n.jsx)(s.a,{href:"https://gitmirror.com",rel:"noopener noreferrer",target:"_blank",children:"gitmirror.com"}),"和",(0,n.jsx)(s.a,{href:"https://fastgit.org",rel:"noopener noreferrer",target:"_blank",children:"fastgit.org"}),"等提供的Github代理服务，可以让大家更快的下载商店里的插件。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"我们需要你的帮助",children:(0,n.jsxs)(s.p,{children:[`
HACS极速版是依赖于有github帐号的玩家共享token来实现免帐号使用的，如果您愿意共享您的token，请`,(0,n.jsx)(s.a,{href:"https://tokenhub.hacs.vip/",rel:"noopener noreferrer",target:"_blank",children:"点此"}),"来帮助有需要的人"]})}),`
`,(0,n.jsxs)(s.h2,{id:"安装更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安装更新",children:"#"}),"安装/更新"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
本项目是HACS官方集成的修改版，安装本项目会覆盖官方的集成，但是无需重新配置集成(共用一套配置)，因此你可以放心安装。如果想切换到官方版本，使用官方的shell命令再安装即可。`})}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
以下几种方法任选其一！`})}),`
`,(0,n.jsxs)(s.h3,{id:"方法1️⃣-使用命令安装",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法1️⃣-使用命令安装",children:"#"}),"方法1️⃣: 使用命令安装"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"wget"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -O"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" https://get.hacs.vip"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" bash"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# 或"})}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -fsSL"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" get.hacs.vip"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:" bash"})]})]})})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["如果是haos/hassio/supervised版本的HA，可直接在宿主机或",(0,n.jsx)(s.code,{children:"Terminal & SSH"}),"加载项中执行上面的命令"]}),`
`,(0,n.jsx)(s.li,{children:"如果是core/docker版本的HA，需要ssh登陆宿主机后，并cd进入到HA配置目录再执行安装命令"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"方法2️⃣-加载项安装器-httpshacsvipget-addon",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法2️⃣-加载项安装器-httpshacsvipget-addon",children:"#"}),"方法2️⃣: ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgitee.com%2Fhacs-china%2Faddons",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"加载项安装器: https://hacs.vip/get-addon"})})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsx)(s.p,{children:"需要HAOS或Supervised版本的HA"}),`
`]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["添加加载项仓库 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=https%3A%2F%2Fgitee.com%2Fhacs-china%2Faddons",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"https://gitee.com/hacs-china/addons"})})]}),`
`,(0,n.jsxs)(s.li,{children:["找到",(0,n.jsx)(s.code,{children:"HACS极速版安装器"}),"并安装加载项"]}),`
`,(0,n.jsx)(s.li,{children:"启动加载项并观察日志"}),`
`,(0,n.jsx)(s.li,{children:"重启HA"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"方法3️⃣-upgrade服务",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法3️⃣-upgrade服务",children:"#"}),"方法3️⃣: ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/developer_call_service/?service=hacs.upgrade",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"upgrade"})}),"服务"]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsx)(s.p,{children:"需要已安装HACS极速版v1.33.0.3版本及以上"}),`
`]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["在开发者工具中执行服务 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/developer_call_service/?service=hacs.upgrade",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"service: hacs.upgrade"})})]}),`
`,(0,n.jsx)(s.li,{children:"重启HA使更新后的HACS生效"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"方法4️⃣-shell_command服务",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法4️⃣-shell_command服务",children:"#"}),"方法4️⃣: ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/developer_call_service/?service=shell_command.update_hacs_china",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"shell_command"})}),"服务"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["复制代码到HA配置文件 ",(0,n.jsx)(s.code,{children:"configuration.yaml"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"shell_command"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  update_hacs_china"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |-"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    wget -O - https://get.hacs.vip | bash -"})})]})})}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"重启HA使配置生效"}),`
`,(0,n.jsxs)(s.li,{children:["在开发者工具中执行动作 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/developer_call_service/?service=shell_command.update_hacs_china",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"action: shell_command.update_hacs_china"})})]}),`
`,(0,n.jsx)(s.li,{children:"再次重启HA使更新后的HACS生效"}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"方法5️⃣-docker安装",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法5️⃣-docker安装",children:"#"}),"方法5️⃣: ",(0,n.jsx)(s.a,{href:"https://hub.docker.com/r/hacn/hacn",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.code,{children:"Docker安装"})})]}),`
`,(0,n.jsxs)(s.blockquote,{children:[`
`,(0,n.jsxs)(s.p,{children:["仅针对未安装HACS的",(0,n.jsx)(s.strong,{children:"Docker"}),"版本的HA"]}),`
`]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`使用命令方式安装
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"docker"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" run"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" homeassistant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --privileged"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --restart=unless-stopped"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -e"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" TZ=Asia/Shanghai"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /PATH_TO_YOUR_CONFIG:/config"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  -v"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:" /run/dbus:/run/dbus:ro"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  --network=host"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  hacn/hacn:stable"})})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`使用Compose安装
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"services"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  homeassistant"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    container_name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    image"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hacn/hacn:stable"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    volumes"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/PATH_TO_YOUR_CONFIG:/config"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/etc/localtime:/etc/localtime:ro"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"/run/dbus:/run/dbus:ro"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    restart"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" unless-stopped"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    privileged"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    network_mode"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" host"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["启动后",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hacs",rel:"noopener noreferrer",target:"_blank",children:"添加HACS集成"})]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"方法6️⃣-手动安装",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#方法6️⃣-手动安装",children:"#"}),"方法6️⃣: 手动安装"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://github.com/hacs-china/integration/releases/latest/download/hacs.zip",rel:"noopener noreferrer",target:"_blank",children:"点击这里下载"}),"安装包并解压 (如果下载不了请点",(0,n.jsx)(s.a,{href:"https://ghproxy.com/github.com/hacs-china/integration/releases/latest/download/hacs.zip",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"或",(0,n.jsx)(s.a,{href:"https://hub.fastgit.xyz/hacs-china/integration/releases/latest/download/hacs.zip",rel:"noopener noreferrer",target:"_blank",children:"这里"}),")"]}),`
`,(0,n.jsxs)(s.li,{children:[`通过samba/ftp进入HA配置目录，通常为以下目录：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"/usr/share/hassio/homeassistant"})," haos/hassio宿主机"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"/config"})," haos/hassio的",(0,n.jsx)(s.code,{children:"Samba"}),"或",(0,n.jsx)(s.code,{children:"Terminal & SSH"}),"加载项"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"$HOME/.homeassistant"})," 以core方式安装的HA默认配置目录"]}),`
`,(0,n.jsxs)(s.li,{children:["docker安装的HA为",(0,n.jsx)(s.code,{children:"-v"}),"参数后面映射的目录"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在HA配置目录下创建",(0,n.jsx)(s.code,{children:"custom_components"}),"文件夹 (如果已有请忽略)"]}),`
`,(0,n.jsxs)(s.li,{children:["在",(0,n.jsx)(s.code,{children:"custom_components"}),"目录下创建",(0,n.jsx)(s.code,{children:"hacs"}),"文件夹 (如果已有请删除重新创建)"]}),`
`,(0,n.jsxs)(s.li,{children:["將解压出来的文件复制到刚创建的",(0,n.jsx)(s.code,{children:"hacs"}),"文件夹"]}),`
`,(0,n.jsx)(s.li,{children:"重启HA"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=hacs",rel:"noopener noreferrer",target:"_blank",children:"添加HACS集成"})," (仅首次安装)"]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["hacscn.md"]={toc:[{id:"安装更新",text:"安装/更新",depth:2},{id:"方法1️⃣-使用命令安装",text:"方法1️⃣: 使用命令安装",depth:3},{id:"方法2️⃣-加载项安装器-httpshacsvipget-addon",text:"方法2️⃣: `加载项安装器: https://hacs.vip/get-addon`",depth:3},{id:"方法3️⃣-upgrade服务",text:"方法3️⃣: `upgrade`服务",depth:3},{id:"方法4️⃣-shell_command服务",text:"方法4️⃣: `shell_command`服务",depth:3},{id:"方法5️⃣-docker安装",text:"方法5️⃣: `Docker安装`",depth:3},{id:"方法6️⃣-手动安装",text:"方法6️⃣: 手动安装",depth:3}],title:"🏠 HACS 极速版",headingTitle:"🏠 HACS 极速版",frontmatter:{description:"版本修改作者：Alone(https://anlo.ng/)，如果你已经是Home Assistant OS 极速版则无需重复安装，已内置。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。",layout:"doc"},description:"版本修改作者：Alone(https://anlo.ng/)，如果你已经是Home Assistant OS 极速版则无需重复安装，已内置。 本页属于 Home Assistant 中文网文档内容，适合继续浏览相关安装、使用与进阶说明。"},r.d(s,{},{default:o})}}]);