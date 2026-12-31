"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qsh"],{xy(s,e,r){r.N(e);var i=r.r("X1"),n=r.r("l"),o=r.r("A");function t(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components},r=e["lite-youtube"];return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(e.p,{children:"多因素认证（Multi-factor Authentication，MFA）模块要求您在输入密码后再完成第二重验证。"}),`
`,(0,i.jsx)(e.p,{children:"密码可能通过多种方式被泄露，例如，如果密码过于简单就可能被猜到。MFA 通过要求以下两项提供了第二层防御："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"您所知道的信息，例如用户名和密码，以及"}),`
`,(0,i.jsx)(e.li,{children:"您所拥有的东西，例如发送到您手机的一次性密码。"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"您可以将 MFA 与任何其他认证提供程序（authentication provider）一起使用。如果启用了多个 MFA 模块，您可以在登录时选择其中一个。"}),`
`,(0,i.jsxs)(e.p,{children:["您可以在 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_security/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_security.svg",alt:"Open 用户资料 > 安全 in your Home Assistant instance."})})," 页面为您的用户账户开启或关闭 MFA。更多信息，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/authentication/index.html#managing-account-access",children:"管理账户访问"}),"。"]}),`
`,(0,i.jsxs)(e.h2,{id:"可用的-mfa-模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用的-mfa-模块",children:"#"}),"可用的 MFA 模块"]}),`
`,(0,i.jsxs)(e.h3,{id:"基于时间的一次性密码-mfa-模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基于时间的一次性密码-mfa-模块",children:"#"}),"基于时间的一次性密码 MFA 模块"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Time-based_One-time_Password_algorithm",rel:"noopener noreferrer",target:"_blank",children:"基于时间的一次性密码"}),"（TOTP）在现代认证系统中被广泛采用。"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 会生成一个与您手机上的应用同步的密钥。大约每三十秒，手机应用会生成一个随机的六位数字。由于 Home Assistant 知道该密钥，因此它知道会生成哪个数字。如果您输入了正确的数字，即可登录。"}),`
`,(0,i.jsxs)(e.h4,{id:"设置-totp",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-totp",children:"#"}),"设置 TOTP"]}),`
`,(0,i.jsxs)(e.p,{children:["在您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 中像这样启用 TOTP："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_mfa_modules"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" totp"})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["如果在 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 中没有定义 ",(0,i.jsx)(e.code,{children:"auth_mfa_modules"})," 配置部分，则会自动加载一个名为 ",(0,i.jsx)(e.strong,{children:"Authenticator app"}),"（身份验证器应用）的 TOTP 模块。"]}),`
`,(0,i.jsxs)(e.p,{children:["您需要在手机上安装一个身份验证器应用。我们推荐 ",(0,i.jsx)(e.a,{href:"https://support.google.com/accounts/answer/1066447",rel:"noopener noreferrer",target:"_blank",children:"Google Authenticator"})," 或 ",(0,i.jsx)(e.a,{href:"https://authy.com/",rel:"noopener noreferrer",target:"_blank",children:"Authy"}),"。两者都适用于 iOS 或 Android。"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"重启 Home Assistant。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["前往您的 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_security/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_security.svg",alt:"Open 用户资料 > 安全 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["在",(0,i.jsx)(e.strong,{children:"多因素认证模块"}),"部分，选择",(0,i.jsx)(e.strong,{children:"启用"}),"，将会生成一个新的密钥。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"打开您手机上的应用并输入该密钥，可以通过扫描二维码，或手动输入二维码下方的密钥。"}),`
 `,(0,i.jsx)(e.img,{src:"/home-assistant/images/docs/authentication/mfa.png",alt:"Screenshot of setting up multi-factor authentication",style:{border:"0",boxShadow:"none"}}),`
`,(0,i.jsx)(o.P,{type:"caution",title:"Caution",children:(0,i.jsx)(e.p,{children:`
请像对待密码一样保管好该密钥——切勿泄露给他人。`})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["您的手机应用现在将大约每三十秒生成一个不同的六位代码。将其中的一个输入到 Home Assistant 中二维码下方要求输入",(0,i.jsx)(e.strong,{children:"代码"}),"的位置。"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"结果：Home Assistant 和您的手机应用现在已同步，您可以使用应用中显示的代码登录了。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"使用-totp",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-totp",children:"#"}),"使用 TOTP"]}),`
`,(0,i.jsx)(e.p,{children:"启用 TOTP 后，Home Assistant 会要求您提供手机应用中最新的代码，然后才能登录。"}),`
`,(0,i.jsx)(o.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
TOTP 是_基于时间_的，因此它依赖于 Home Assistant 的时钟准确。如果验证一直失败，请确保 Home Assistant 上的时钟是正确的。`})}),`
`,(0,i.jsxs)(e.h3,{id:"notify-多因素认证模块",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#notify-多因素认证模块",children:"#"}),"Notify 多因素认证模块"]}),`
`,(0,i.jsxs)(e.p,{children:["Notify MFA 模块使用 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/notify/index.html",children:"notify 集成"}),"向您发送",(0,i.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/HMAC-based_One-time_Password_algorithm",rel:"noopener noreferrer",target:"_blank",children:"基于 HMAC 的一次性密码"}),"。它通常发送到您的手机，但也可以发送到 ",(0,i.jsx)(e.code,{children:"notify"})," 动作支持的任何目的地。您使用此密码登录。"]}),`
`,(0,i.jsxs)(e.h4,{id:"设置-mfa-notify",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-mfa-notify",children:"#"}),"设置 MFA notify"]}),`
`,(0,i.jsxs)(e.p,{children:["在您的 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 文件中像这样添加 Notify MFA："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_mfa_modules"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"notify_entity"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"exclude"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您想要排除的通知实体列表。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"include"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 您想要包含的通知实体列表。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 消息模板。"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration, with a message template."})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"homeassistant"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  auth_mfa_modules"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" totp"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      name"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Authenticator app"'})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify"})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "I almost forget, to get into my clubhouse, you need to say {}"'})]})]})})}),`
`,(0,i.jsxs)(e.p,{children:["重启 Home Assistant 后，前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_security/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_security.svg",alt:"Open 用户资料 > 安全 in your Home Assistant instance."})}),"。在",(0,i.jsx)(e.strong,{children:"多因素认证模块"}),"部分的 ",(0,i.jsx)(e.strong,{children:"Notify one-time password"})," 下，选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsx)(e.p,{children:"尝试退出登录，然后重新登录。系统会要求您输入发送到您的通知实体（entity）的六位一次性密码。输入该密码即可登录。"}),`
`,(0,i.jsx)(e.p,{children:"如果验证失败，将重新发送一个新的一次性密码。"}),`
`,(0,i.jsx)(o.P,{type:"note",title:"Note",children:(0,i.jsx)(e.p,{children:`
Notify MFA 模块无法判断一次性密码是否成功送达。如果您没有收到通知，将无法登录。`})}),`
`,(0,i.jsxs)(e.h4,{id:"禁用-mfa-notify",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用-mfa-notify",children:"#"}),"禁用 MFA notify"]}),`
`,(0,i.jsx)(e.p,{children:"禁用 MFA notify 只会影响您的 Home Assistant 用户账户。同一 Home Assistant 实例上的其他用户不受影响。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确保您仍然可以使用密码以及账户中将保持启用的任何其他 MFA 方式登录。"}),`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_security/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_security.svg",alt:"Open 用户资料 > 安全 in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(e.strong,{children:"Notify one-time password"})," 下，选择",(0,i.jsx)(e.strong,{children:"禁用"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"移除-mfa-notify",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除-mfa-notify",children:"#"}),"移除 MFA notify"]}),`
`,(0,i.jsx)(e.p,{children:"移除 MFA notify 会使此 MFA 选项对 Home Assistant 实例上的所有用户不可用。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"确保所有受影响的用户仍然可以使用其密码以及账户中将保持启用的任何其他 MFA 方式登录。"}),`
`,(0,i.jsxs)(e.li,{children:["从 ",(0,i.jsx)(e.code,{children:"configuration.yaml"})," 的 ",(0,i.jsx)(e.code,{children:"auth_mfa_modules"})," 中移除 Notify MFA 条目，然后重启 Home Assistant。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"视频教程",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频教程",children:"#"}),"视频教程"]}),`
`,(0,i.jsx)(e.p,{children:"本视频教程逐步讲解如何在 Home Assistant 中设置多因素认证。"}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(r,{videoid:"FW0iO5YKF6I",videotitle:"How To Set Up Multi-Factor Authentication in Home Assistant",posterquality:"maxresdefault"})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fauthentication%2Fmulti-factor-auth.md"]={toc:[{id:"可用的-mfa-模块",text:"可用的 MFA 模块",depth:2},{id:"基于时间的一次性密码-mfa-模块",text:"基于时间的一次性密码 MFA 模块",depth:3},{id:"设置-totp",text:"设置 TOTP",depth:4},{id:"使用-totp",text:"使用 TOTP",depth:4},{id:"notify-多因素认证模块",text:"Notify 多因素认证模块",depth:3},{id:"设置-mfa-notify",text:"设置 MFA notify",depth:4},{id:"禁用-mfa-notify",text:"禁用 MFA notify",depth:4},{id:"移除-mfa-notify",text:"移除 MFA notify",depth:4},{id:"视频教程",text:"视频教程",depth:2}],title:"多因素认证",headingTitle:"",frontmatter:{title:"多因素认证",description:"配置不同多因素认证模块的指南。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"配置不同多因素认证模块的指南。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);