"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["wxk"],{MqY(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsx)(e.p,{children:"身份验证提供程序（authentication provider）是 Home Assistant 在你登录时用于验证身份的方法。它决定了你_如何_证明自己是谁：通过输入用户名和密码、通过从受信任的网络连接，或通过使用外部命令。"}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 自带一个默认启用的内置身份验证提供程序。大多数人从不需要更改此设置。只有当你想使用其他方法（例如在家庭网络中跳过登录提示）时，才需要手动配置 ",(0,n.jsx)(e.code,{children:"auth_providers"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置身份验证提供程序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置身份验证提供程序",children:"#"}),"配置身份验证提供程序"]}),`
`,(0,n.jsx)(e.p,{children:"如果你想使用多个身份验证提供程序，或者想使用特定的提供程序，可以更改配置。"}),`
`,(0,n.jsxs)(l.P,{type:"important",title:"Important",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"因缺少身份验证提供程序而被锁在门外的风险"})]}),(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中添加 ",(0,n.jsx)(e.code,{children:"auth_providers"})," 会禁用所有未列出的提供程序。一个拼写错误或缺失的条目可能会阻止对 Home Assistant 的所有访问。无法通过 UI 恢复。你需要直接访问文件系统中的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 才能修复它。"]}),(0,n.jsx)(e.p,{children:"为避免因缺少身份验证提供程序而被锁在门外："}),(0,n.jsxs)(e.p,{children:["请始终在 ",(0,n.jsx)(e.code,{children:"auth_providers"})," 列表中包含 ",(0,n.jsx)(e.code,{children:"type: homeassistant"})," 作为后备。"]})]}),`
`,(0,n.jsxs)(l.P,{type:"important",title:"Important",children:[(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.strong,{children:"因缺少身份验证提供程序而导致本地网络存在未经验证访问的风险"})]}),(0,n.jsxs)(e.p,{children:["仅使用 ",(0,n.jsx)(e.code,{children:"trusted_networks"})," 而不使用 ",(0,n.jsx)(e.code,{children:"type: homeassistant"})," 作为后备，意味着受信任网络上的任何人都可以通过选择用户名来登录，无需密码。"]}),(0,n.jsx)(e.p,{children:"为避免因缺少身份验证提供程序而导致本地网络存在未经验证的访问："}),(0,n.jsxs)(e.p,{children:["请始终包含 ",(0,n.jsx)(e.code,{children:"type: homeassistant"})," 作为后备身份验证提供程序。"]})]}),`
`,(0,n.jsxs)(e.h3,{id:"配置身份验证提供程序的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置身份验证提供程序的步骤",children:"#"}),"配置身份验证提供程序的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["打开你的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["有关如何访问和编辑配置文件的信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#editing-configurationyaml",children:"编辑 configuration.yaml"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.code,{children:"homeassistant:"})," 下添加一个 ",(0,n.jsx)(e.code,{children:"auth_providers"})," 块，并列出你想使用的每个身份验证提供程序。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"任何未列出的提供程序都将被禁用。"}),`
`,(0,n.jsxs)(e.li,{children:["请参阅",(0,n.jsx)(e.a,{href:"#list-of-available-authentication-providers",children:"可用身份验证提供程序列表"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["重要提示：为避免本地网络存在未经验证的访问，并保持基于密码的登录可用，请始终包含 ",(0,n.jsx)(e.code,{children:"type: homeassistant"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trusted_networks"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      trusted_networks"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.0.0/24"})]})]})})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果你正在将配置迁移到包（packages）中，请将 ",(0,n.jsx)(e.code,{children:"auth_providers"})," 配置保留在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中。它不能被移动到包文件中。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"重启 Home Assistant 以应用更改。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{id:"available-auth-providers"})}),`
`,(0,n.jsxs)(e.h2,{id:"可用身份验证提供程序列表",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用身份验证提供程序列表",children:"#"}),"可用身份验证提供程序列表"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 有三个内置的身份验证提供程序："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#home-assistant-authentication-provider",children:"Home Assistant"}),"：默认提供程序，使用本地存储的用户名和密码。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#trusted-networks",children:"受信任网络"}),"：对来自指定 IP 地址的连接跳过登录提示。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"#command-line",children:"命令行"}),"：将身份验证委托给外部 shell 命令。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"home-assistant-身份验证提供程序",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-身份验证提供程序",children:"#"}),"Home Assistant 身份验证提供程序"]}),`
`,(0,n.jsx)(e.p,{children:"这是默认的身份验证提供程序。创建的第一个用户被指定为_所有者_，可以创建其他用户。"}),`
`,(0,n.jsxs)(e.p,{children:["用户详细信息存储在 ",(0,n.jsx)(e.code,{children:"[your config]/.storage"})," 目录中。所有密码都以加盐哈希的方式存储，即使攻击者能够访问该文件，也几乎不可能破解出密码。"]}),`
`,(0,n.jsxs)(e.p,{children:["用户可以由所有者在 Home Assistant 中管理。选择 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/users/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/users.svg",alt:"Open Settings > People in your Home Assistant instance."})})," 并打开 ",(0,n.jsx)(e.strong,{children:"Users"})," 标签页。"]}),`
`,(0,n.jsxs)(e.p,{children:["以下是 Home Assistant 身份验证提供程序在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中的条目："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["如果你在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中没有指定任何 ",(0,n.jsx)(e.code,{children:"auth_providers"})," 部分，则此提供程序将被自动设置。"]}),`
`,(0,n.jsxs)(e.h3,{id:"受信任网络",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受信任网络",children:"#"}),"受信任网络"]}),`
`,(0,n.jsx)(e.p,{children:"受信任网络身份验证提供程序定义了一个无需身份验证的 IP 地址范围（也称为“白名单”）。例如，你可以将本地网络加入白名单，这样当你从家中访问 Home Assistant 时就不会被要求输入密码。"}),`
`,(0,n.jsx)(e.p,{children:"当你从这些网络之一登录时，系统会询问你要使用哪个用户帐户，而无需输入密码。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
如果你使用此身份验证提供程序，`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/authentication/multi-factor-auth/index.html",children:"多因素身份验证模块"}),"将不会参与登录过程。"]})}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
你不能信任任何在 `,(0,n.jsx)(e.a,{href:"/home-assistant/integrations/http/index.html#reverse-proxies",children:"trusted_proxies"})," 中使用的网络。",(0,n.jsx)(e.code,{children:"trusted_networks"})," 身份验证将失败并显示消息：Your computer is not allowed"]})}),`
`,(0,n.jsxs)(e.p,{children:["以下是在 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 中设置受信任网络的示例："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trusted_networks"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      trusted_networks"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.0.0/24"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"fd00::/8"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trusted_networks"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你想加入白名单的 IP 地址或 IP 网络列表。它同时接受 IPv4 和 IPv6 的 IP 地址或网络"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trusted_users"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你还可以指定当用户从某个特定 IP 地址或网络访问登录页面时，可以选择哪些用户。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    USER_ID"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在此 IP 地址或网络上可供选择的用户 ID 列表。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"list"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" string"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"]"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"allow_bypass_login"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 如果只有一个用户可供选择，你可以绕过登录页面。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]})]})})}),`
`,(0,n.jsxs)(e.h4,{id:"受信任用户示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受信任用户示例",children:"#"}),"受信任用户示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trusted_networks"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      trusted_networks"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.0.0/24"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.10.0/24"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"fd00::/8"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      trusted_users"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"        192.168.0.1"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" user1_id"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        192.168.0.0/24"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"user1_id"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"user2_id"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "fd00::/8"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"user1_id"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"group"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" system-users"})]})]})})}),`
`,(0,n.jsxs)(e.p,{children:["首先要注意，对于 ",(0,n.jsx)(e.code,{children:"trusted_users"})," 配置，你需要使用 ",(0,n.jsx)(e.code,{children:"user id"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["要查找用户 ID，请在浏览器中确保你的 Home Assistant URL 以 ",(0,n.jsx)(e.code,{children:"config/users/"}),` 结尾。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如：",(0,n.jsx)(e.code,{children:"homeassistant:8123/config/users"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`从列表中选择该用户，并复制其 ID。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如：",(0,n.jsx)(e.code,{children:"acbbff56461748718f3650fb914b88c9"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"trusted_users"})," 配置不会验证用户是否存在，因此请确保你输入了正确的用户 ID。"]}),`
`,(0,n.jsx)(e.li,{children:"带有 IPv6 地址的受信任用户必须将 IPv6 地址放在引号中，如图所示。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在上面的示例中，如果用户尝试从 192.168.0.1 访问 Home Assistant，他们将只有一个用户可供选择。如果从 192.168.0.38（来自 192.168.0.0/24 网络）访问，则有两个用户可供选择。如果从 192.168.10.0/24 网络访问，他们可以从所有可用用户（非系统且处于活动状态的用户）中进行选择。"}),`
`,(0,n.jsxs)(e.p,{children:["特别地，你可以使用 ",(0,n.jsx)(e.code,{children:"group: GROUP_ID"})," 将某个 ",(0,n.jsx)(e.code,{children:"user group"})," 中的所有用户指定为可供选择。组和用户可以混合搭配使用。"]}),`
`,(0,n.jsxs)(e.h4,{id:"跳过登录页面示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跳过登录页面示例",children:"#"}),"跳过登录页面示例"]}),`
`,(0,n.jsxs)(e.p,{children:["此功能旨在让你找回用户系统实现之前的部分体验。如果你从受信任网络访问、",(0,n.jsx)(e.code,{children:"allow_bypass_login"})," 已开启，并且登录表单中只有一个可用用户可供选择，你可以直接跳转到主页面。"]}),`
`,(0,n.jsx)(e.p,{children:"如果你允许绕过登录，那么你的 cookie 将不会被存储，并且每次在 Home Assistant 中刷新页面时都会创建一个新的登录。这是因为绕过登录不会为你提供保存登录的选项。"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# assuming you have only one non-system user"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" trusted_networks"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      trusted_networks"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"192.168.0.0/24"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"127.0.0.1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"::1"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      allow_bypass_login"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"假设你在引导过程中只创建了所有者，并且没有创建任何其他用户，此配置让你可以从内部网络（192.168.0.0/24）或 localhost（127.0.0.1）直接访问 Home Assistant 主页面。如果遇到登录中止错误，你可以在从网络外部访问 Home Assistant 实例时使用 Home Assistant 身份验证提供程序登录。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
如果你启用了 `,(0,n.jsx)(e.code,{children:"allow_bypass_login"})," 并且只有一个可用用户，Home Assistant 会自动让该用户从受信任网络登录。登录屏幕不会显示，因此在这些绕过条件成立时，你无法选择 Home Assistant 身份验证提供程序。"]})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(e.p,{children:[`
`,(0,n.jsx)(e.code,{children:"auth_providers"}),` 的顺序至关重要，因为身份验证提供程序是从上到下评估的。
要按预期启用跳过登录，`,(0,n.jsx)(e.code,{children:"trusted_networks"})," 提供程序必须列在 ",(0,n.jsx)(e.code,{children:"homeassistant"})," 提供程序之前。如果 ",(0,n.jsx)(e.code,{children:"type: homeassistant"})," 被配置在最前面，Home Assistant 将立即显示登录页面，即使客户端位于受信任网络上，跳过登录的逻辑也永远不会被执行。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"命令行",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#命令行",children:"#"}),"命令行"]}),`
`,(0,n.jsxs)(e.p,{children:["命令行身份验证提供程序执行一个可配置的 shell 命令来执行用户身份验证。两个环境变量 ",(0,n.jsx)(e.code,{children:"username"})," 和 ",(0,n.jsx)(e.code,{children:"password"})," 会被传递给该命令。当命令成功退出（退出代码为 0）时，访问将被授予。"]}),`
`,(0,n.jsx)(e.p,{children:"此提供程序可用于将 Home Assistant 与任意外部身份验证服务集成，从明文数据库到 LDAP 再到 RADIUS。"}),`
`,(0,n.jsx)(e.p,{children:"以下是一个配置示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_providers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" command_line"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      command"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /absolute/path/to/command"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Optionally, define a list of arguments to pass to the command."})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:'      #args: ["--first", "--second"]'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Uncomment to enable parsing of meta variables (see below)."})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"      #meta: true"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["当在身份验证提供程序的配置中设置了 ",(0,n.jsx)(e.code,{children:"meta: true"})," 时，你的命令可以向标准输出写入一些变量，以便为在 Home Assistant 中创建的用户帐户填充额外数据。这些变量必须以以下形式打印："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"name = John Doe"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"group = system-users"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"local_only = true"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["前导和尾随空格以及以 ",(0,n.jsx)(e.code,{children:"#"})," 开头的行都会被忽略。支持以下变量。未来可能会添加更多变量。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"name"}),"：要在用户个人资料中显示的用户真实姓名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"group"}),"：用户组，管理员使用值 ",(0,n.jsx)(e.code,{children:"system-admin"}),"（这是默认值），普通用户使用 ",(0,n.jsx)(e.code,{children:"system-users"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"local_only"}),"：如果你将此值设置为 ",(0,n.jsx)(e.code,{children:"true"}),"，则该用户只能从本地网络登录。如果你未定义此变量，则该用户可以从任何地方登录。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"Stderr 完全不会被读取，而是直接传递给 Home Assistant 进程的 stderr，因此你可以用它来输出状态消息等。"}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
在将用户名传递给配置的命令之前，任何前导和尾随空格都会被去除。例如，“ hello  ”将被改写为“hello”。`})}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
目前，元变量仅在特定用户首次进行身份验证时被采用。在后续对同一用户进行身份验证时，将重用之前创建的带有旧值的用户对象。`})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fauthentication%2Fproviders.md"]={toc:[{id:"配置身份验证提供程序",text:"配置身份验证提供程序",depth:2},{id:"配置身份验证提供程序的步骤",text:"配置身份验证提供程序的步骤",depth:3},{id:"可用身份验证提供程序列表",text:"可用身份验证提供程序列表",depth:2},{id:"home-assistant-身份验证提供程序",text:"Home Assistant 身份验证提供程序",depth:3},{id:"受信任网络",text:"受信任网络",depth:3},{id:"受信任用户示例",text:"受信任用户示例",depth:4},{id:"跳过登录页面示例",text:"跳过登录页面示例",depth:4},{id:"命令行",text:"命令行",depth:3}],title:"身份验证提供程序",headingTitle:"",frontmatter:{title:"身份验证提供程序",description:"关于配置不同身份验证提供程序的指南。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/"},{title:"configuration.yaml 文件"}],search:!1},description:"关于配置不同身份验证提供程序的指南。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);