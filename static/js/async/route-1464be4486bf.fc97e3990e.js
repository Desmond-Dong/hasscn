"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([[51],{ZUC(s,e,t){t.N(e);var n=t.r("X1"),i=t.r("l");function r(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"无可用-url",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无可用-url",children:"#"}),"无可用 URL"]}),`
`,(0,n.jsx)(e.p,{children:"当 Home Assistant 向您显示“无可用 URL”消息时，您可能正在尝试设置或配置一个需要关联您账户的集成（integration）。"}),`
`,(0,n.jsxs)(e.h2,{id:"发生了什么",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发生了什么",children:"#"}),"发生了什么"]}),`
`,(0,n.jsx)(e.p,{children:"关联此类账户所使用的身份验证方法称为 OAuth2，这是一种现代且更常见的系统互联方式，通过登录数据提供方来完成关联。"}),`
`,(0,n.jsx)(e.p,{children:"这意味着 Home Assistant 会将您重定向到提供方进行登录。登录成功后，第三方提供方会将您重定向回您的 Home Assistant 实例。"}),`
`,(0,n.jsx)(e.p,{children:"为了让第三方在身份验证后能够将您重定向/关联回 Home Assistant，Home Assistant 需要告知第三方应用程序用于访问 Home Assistant 的 URL / 重定向回的地址。遗憾的是，如果出现“无可用 URL”错误，说明 Home Assistant 未能确定该 URL。"}),`
`,(0,n.jsxs)(e.h2,{id:"如何解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何解决",children:"#"}),"如何解决"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 会尝试查找您当前在浏览器中使用的 URL，并将其用作身份验证的重定向 URL。然而，只有当该 URL 已在配置中设置时，Home Assistant 才能确定它。"}),`
`,(0,n.jsx)(e.p,{children:"有多种可选方案："}),`
`,(0,n.jsxs)(e.h3,{id:"使用-nabu-casa-home-assistant-link",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-nabu-casa-home-assistant-link",children:"#"}),"使用 Nabu Casa Home Assistant Link"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您拥有 Nabu Casa 的 ",(0,n.jsx)(e.a,{href:"https://support.nabucasa.com/hc/en-us/categories/24734619902749",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"，解决此问题最简单的方法是通过远程 URL 访问您的 Home Assistant 实例。"]}),`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/link/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/link.svg",alt:"Open Settings > Home Assistant Link in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsx)(e.p,{children:"通过远程 URL 访问您的实例。现在您可以正常设置集成，而不会出现“无可用 URL”消息。"}),`
`,(0,n.jsxs)(e.h3,{id:"通过-ip-地址访问您的实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-ip-地址访问您的实例",children:"#"}),"通过 IP 地址访问您的实例"]}),`
`,(0,n.jsx)(e.p,{children:"如果您在家庭网络中，可以使用实例的 IP 地址访问您的实例。"}),`
`,(0,n.jsxs)(e.p,{children:["例如，",(0,n.jsx)(e.code,{children:"https://192.168.1.2:8123"})]}),`
`,(0,n.jsx)(e.p,{children:"请将 IP 替换为您的 Home Assistant 实例的 IP 地址。如果您不知道该地址，也可以跳过此步骤，尝试下一个解决方案。"}),`
`,(0,n.jsx)(e.p,{children:"现在您可以正常设置集成，而不会出现“无可用 URL”消息。"}),`
`,(0,n.jsxs)(e.h3,{id:"配置实例-url",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置实例-url",children:"#"}),"配置实例 URL"]}),`
`,(0,n.jsx)(e.p,{children:"另一个不错的解决方案是在 Home Assistant 中配置 Home Assistant 实例的 URL。通过让 Home Assistant 知道您用于访问它的 URL，Home Assistant 将能够在类似情况下妥善处理。"}),`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在此页面上，有两个字段可以解决此问题：",(0,n.jsx)(e.strong,{children:"本地网络"}),"和",(0,n.jsx)(e.strong,{children:"互联网"}),"。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"本地网络"}),"：当您",(0,n.jsx)(e.strong,{children:"在家"}),"并连接到家庭网络时，在浏览器中输入的 URL。例如，",(0,n.jsx)(e.code,{children:"http://homeassistant.local:8123"})]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"互联网"}),"：当您",(0,n.jsx)(e.strong,{children:"不在家"}),"、未连接到家庭网络时，在浏览器中输入的 URL。例如，",(0,n.jsx)(e.code,{children:"https://example.duckdns.org"})]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"一些补充说明："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"请勿在任何这些字段中使用 Nabu Casa 远程 UI URL。远程访问会自动正确处理。"}),`
`,(0,n.jsxs)(e.li,{children:["如果您在“在家”和“不在家”两种情况下使用的地址相同，建议仅使用",(0,n.jsx)(e.strong,{children:"外部 URL"}),"字段。"]}),`
`,(0,n.jsxs)(e.li,{children:["内部 URL 最好不要使用 SSL（即包含 ",(0,n.jsx)(e.code,{children:"https://"}),"），因为这可能会导致投屏到媒体设备时出现问题。"]}),`
`,(0,n.jsx)(e.li,{children:"如果您的 Home Assistant 实例没有外部地址，请将该字段留空。"}),`
`,(0,n.jsxs)(e.li,{children:["确保您提供的 URL 与浏览器实际用于访问实例的真实地址一致。许多流行的浏览器会隐藏 www 子域名；如果您尝试配置 ",(0,n.jsx)(e.code,{children:"http://foo.bar"}),"，但实际上位于 ",(0,n.jsx)(e.code,{children:"http://www.foo.bar"}),"，OAuth 将会失败，您会收到此错误。您可以在地址栏中粘贴 ",(0,n.jsx)(e.code,{children:"javascript:alert(document.location)"})," 并按回车键，随时查看实际域名。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"设置完 URL 后，点击保存。无需重启 Home Assistant，您的更改会立即生效。"}),`
`,(0,n.jsx)(e.p,{children:"现在您可以正常设置集成，而不会出现“无可用 URL”消息。"})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(r,{...s})}):r(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fmore-info%2Fno-url-available.md"]={toc:[{id:"发生了什么",text:"发生了什么",depth:2},{id:"如何解决",text:"如何解决",depth:2},{id:"使用-nabu-casa-home-assistant-link",text:"使用 Nabu Casa Home Assistant Link",depth:3},{id:"通过-ip-地址访问您的实例",text:"通过 IP 地址访问您的实例",depth:3},{id:"配置实例-url",text:"配置实例 URL",depth:3}],title:"无可用 URL",headingTitle:"无可用 URL",frontmatter:{title:"无可用 URL",description:"有关如何解决 Home Assistant 中“无可用 URL”消息的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{url:"https://support.nabucasa.com/hc/categories/24734619902749"},{title:"Home Assistant Link 用户文档"}],search:!1},description:"有关如何解决 Home Assistant 中“无可用 URL”消息的更多信息。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:a})}}]);