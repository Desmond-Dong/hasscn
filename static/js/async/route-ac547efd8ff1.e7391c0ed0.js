"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8sm"],{jSQ(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function t(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"泄露的密码与机密信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#泄露的密码与机密信息",children:"#"}),"泄露的密码与机密信息"]}),`
`,(0,n.jsxs)(e.p,{children:["在使用 Home Assistant Supervisor 的安装上，例如 Home Assistant Operating System，Home Assistant 可以检查您的应用配置中的密码是否曾出现在已知的数据泄露事件中。它使用 Have I Been Pwned（HIBP）的 ",(0,n.jsx)(e.a,{href:"https://haveibeenpwned.com/Passwords",rel:"noopener noreferrer",target:"_blank",children:"Pwned Passwords"})," 服务进行此检查。曾出现在数据泄露中的密码也被称为 pwned（已泄露）。"]}),`
`,(0,n.jsxs)(e.p,{children:["您的密码绝不会被发送到任何地方。Home Assistant 只发送每个密码指纹（fingerprint）的前 5 个字符，从中无法还原出密码。详情请参阅",(0,n.jsx)(e.a,{href:"#how-the-check-protects-your-passwords",children:"该检查如何保护您的密码"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["从 Supervisor 2026.10.3 开始，该检查默认关闭。在较旧版本上，或者如果之前保存安全设置时该检查处于启用状态，即使您没有明确开启它，它也可能运行。有关开启或关闭该检查的步骤，请参阅",(0,n.jsx)(e.a,{href:"#turning-the-check-on-or-off",children:"开启或关闭该检查"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"该警告意味着什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#该警告意味着什么",children:"#"}),"该警告意味着什么"]}),`
`,(0,n.jsxs)(e.p,{children:["如果检查发现泄露的密码，Home Assistant 会在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下显示一个修复项：",(0,n.jsx)(e.strong,{children:"在应用配置中检测到不安全的机密信息"}),'。它会告诉您哪个应用使用了曾出现在数据泄露中的密码。例如："应用 Samba share 在其配置中使用的机密信息/密码被检测为不安全。"']}),`
`,(0,n.jsxs)(e.p,{children:["在此警告中，机密信息指的是应用配置中的密码，即应用显示为密码输入框的那些选项。如果应用从您的 ",(0,n.jsx)(e.code,{children:"secrets.yaml"})," 文件中读取密码，该密码也会被检查。"]}),`
`,(0,n.jsx)(e.p,{children:"警告会指出应用名称，但不会指出具体选项或账户。该检查只比较密码，因此不知道密码属于哪个选项或账户。例如，如果 Mosquitto broker 有多个登录账户，警告不会说明是哪个登录使用了泄露的密码。"}),`
`,(0,n.jsx)(e.p,{children:"泄露的密码是公开已知的，因此会让您的系统更容易被入侵。请尽快更换它。"}),`
`,(0,n.jsxs)(e.h2,{id:"查找并更换泄露的密码",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找并更换泄露的密码",children:"#"}),"查找并更换泄露的密码"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/supervisor/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/supervisor.svg",alt:"Open Settings > **Apps in your Home Assistant instance."})}),"，选择警告中提到的应用。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开 ",(0,n.jsx)(e.strong,{children:"Configuration"}),` 选项卡。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Options"})," 下查找密码输入框。带有列表的应用（例如 Mosquitto broker 的登录账户）可能为每个条目都有一个密码输入框。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`确定哪个密码被泄露了：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果某个密码较短、常见，或者您在其他地方也使用它，那它最可能是泄露的那个。"}),`
`,(0,n.jsxs)(e.li,{children:["要检查某个密码，请在 ",(0,n.jsx)(e.a,{href:"https://haveibeenpwned.com/Passwords",rel:"noopener noreferrer",target:"_blank",children:"Pwned Passwords"})," 页面上输入它。该页面会在您的浏览器中以与 Home Assistant 相同的隐私方式进行检查。详情请参阅",(0,n.jsx)(e.a,{href:"#how-the-check-protects-your-passwords",children:"该检查如何保护您的密码"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"如果您无法确定是哪个密码，请将它们全部更换。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["将泄露的密码更换为新的、唯一的密码，然后选择 ",(0,n.jsx)(e.strong,{children:"Save"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果密码来自您的 ",(0,n.jsx)(e.code,{children:"secrets.yaml"})," 文件，请在该文件中修改它。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"在所有使用该密码的地方更新密码。例如，在登录 Mosquitto broker 的设备上，或在连接 Samba share 的计算机上。"}),`
`,(0,n.jsxs)(e.li,{children:[`重启该应用。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 会在大约一小时内再次检查该密码。如果它不再泄露，警告就会消失。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"该检查如何保护您的密码",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#该检查如何保护您的密码",children:"#"}),"该检查如何保护您的密码"]}),`
`,(0,n.jsxs)(e.p,{children:["该检查绝不会将您的密码发送到任何地方。它使用一种称为 ",(0,n.jsx)(e.a,{href:"https://blog.cloudflare.com/validating-leaked-passwords-with-k-anonymity/",rel:"noopener noreferrer",target:"_blank",children:"k-匿名性（k-anonymity）"})," 的方法："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 为每个密码创建 SHA-1 哈希值。哈希值是密码的指纹，从中无法还原出密码。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant 只将该哈希值的前 5 个字符发送给 Pwned Passwords 服务。"}),`
`,(0,n.jsx)(e.li,{children:"该服务返回所有以这 5 个字符开头的泄露密码哈希值。这通常是数百个哈希值。"}),`
`,(0,n.jsx)(e.li,{children:"Home Assistant 在您自己的系统上将它们与完整的哈希值进行比较。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"该服务永远不会看到您的密码或其完整哈希值，因此无法得知您检查的是哪个密码。"}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://blog.cloudflare.com/validating-leaked-passwords-with-k-anonymity/",rel:"noopener noreferrer",target:"_blank",children:"在这篇 Cloudflare 博客文章中阅读更多关于 k-匿名性的内容"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{id:"turning-off-the-pwned-secrets-check"})}),`
`,(0,n.jsxs)(e.h2,{id:"开启或关闭该检查",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启或关闭该检查",children:"#"}),"开启或关闭该检查"]}),`
`,(0,n.jsx)(e.p,{children:"自 Supervisor 2026.10.3 起，该检查默认关闭。如果您之前自己开启或关闭过它，您的选择将保持不变。"}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`使用 Home Assistant Supervisor 的安装，例如 Home Assistant Operating System。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"其他安装类型（例如 Home Assistant Container）没有应用，也不会运行此检查。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["能够访问 Home Assistant 的",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/index.html#home-assistant-via-the-command-line",children:"命令行"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"开启或关闭该检查-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开启或关闭该检查-1",children:"#"}),"开启或关闭该检查"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开 Home Assistant 的命令行。"}),`
`,(0,n.jsxs)(e.li,{children:[`运行以下命令之一：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"开启该检查："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" security"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" options"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --pwned=true"})]})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"关闭该检查："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"bash",children:(0,n.jsx)(e.code,{children:(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"ha"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" security"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" options"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" --pwned=false"})]})})})}),`
`]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Fpwned-passwords.md"]={toc:[{id:"该警告意味着什么",text:"该警告意味着什么",depth:2},{id:"查找并更换泄露的密码",text:"查找并更换泄露的密码",depth:2},{id:"该检查如何保护您的密码",text:"该检查如何保护您的密码",depth:2},{id:"开启或关闭该检查",text:"开启或关闭该检查",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"开启或关闭该检查-1",text:"开启或关闭该检查",depth:3}],title:"泄露的密码与机密信息",headingTitle:"泄露的密码与机密信息",frontmatter:{title:"泄露的密码与机密信息",description:"应用中不安全机密信息的警告意味着什么，如何查找并替换泄露的密码，以及该检查如何保护您的隐私。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"应用中不安全机密信息的警告意味着什么，如何查找并替换泄露的密码，以及该检查如何保护您的隐私。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);