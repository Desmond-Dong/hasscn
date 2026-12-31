"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ktx"],{Ks(s,e,t){t.N(e);var l=t.r("X1"),n=t.r("l");function i(s){let e={a:"a",code:"code",img:"img",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...n.R(),...s.components};return(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(e.p,{children:[(0,l.jsx)(e.strong,{children:"Syslog"})," 集成 集成允许您将 Home Assistant 的通知发送到本地 syslog。"]}),`
`,(0,l.jsxs)(e.p,{children:["要在您的安装中启用 syslog 通知，请将以下内容添加到您的 ",(0,l.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,l.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,l.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,l.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,l.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,l.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,l.jsxs)(e.code,{children:[(0,l.jsx)(e.span,{className:"line",children:(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"notify"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" NOTIFIER_NAME"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    platform"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" syslog"})]})]})})}),`
`,(0,l.jsx)(l.Fragment,{children:(0,l.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,l.jsxs)(e.code,{children:[(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 设置可选参数 `name` 可以创建多个通知器（notifier）。该通知器将绑定到 `notify.NOTIFIER_NAME` 动作。"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"facility"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 根据 RFC 3164 (https://tools.ietf.org/html/rfc3164) 的 facility。请查看下表中的条目。"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" syslog"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"option"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 日志选项。请查看下表中的条目。"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" pid"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"priority"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "消息的优先级：`5`（紧急）、`4`（警报）、`3`（严重）、`2`（错误）、`1`（警告）、`0`（注意）、`-1`（信息）或 `-2`（调试）。"'})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" -1"})]}),`
`,(0,l.jsxs)(e.span,{className:"line",children:[(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,l.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" integer"})]})]})})}),`
`,(0,l.jsxs)(e.p,{children:["该表包含可在您的 ",(0,l.jsx)(e.code,{children:"configuration.yaml"})," 文件中使用的值。"]}),`




































































































`,(0,l.jsxs)(e.table,{children:[(0,l.jsx)(e.thead,{children:(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.th,{style:{textAlign:"left"},children:"facility"}),(0,l.jsx)(e.th,{style:{textAlign:"left"},children:"option"}),(0,l.jsx)(e.th,{style:{textAlign:"left"},children:"priority"})]})}),(0,l.jsxs)(e.tbody,{children:[(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"kernel"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"pid"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"5"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"user"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"cons"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"4"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"mail"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"ndelay"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"3"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"daemon"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"nowait"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"2"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"auth"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"perror"}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"1"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"LPR"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"0"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"news"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"-1"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"uucp"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"-2"})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"cron"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"syslog"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local0"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local1"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local2"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local3"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local4"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local5"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local6"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]}),(0,l.jsxs)(e.tr,{children:[(0,l.jsx)(e.td,{style:{textAlign:"left"},children:"local7"}),(0,l.jsx)(e.td,{style:{textAlign:"left"}}),(0,l.jsx)(e.td,{style:{textAlign:"left"}})]})]})]}),`
`,(0,l.jsxs)(e.p,{children:["有关 facility、option 和 priority 的详细信息，请参阅",(0,l.jsx)(e.a,{href:"https://en.wikipedia.org/wiki/Syslog",rel:"noopener noreferrer",target:"_blank",children:"维基百科文章"}),"和 ",(0,l.jsx)(e.a,{href:"https://tools.ietf.org/html/rfc3164",rel:"noopener noreferrer",target:"_blank",children:"RFC 3164"}),"。"]}),`
`,(0,l.jsxs)(e.p,{children:["要使用通知，请参阅",(0,l.jsx)(e.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门页面"}),"。"]})]})}function r(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,l.jsx)(e,{...s,children:(0,l.jsx)(i,{...s})}):i(s)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsyslog.md"]={toc:[],title:"Syslog",headingTitle:"",frontmatter:{title:"Syslog",ha_release:"pre 0.7",ha_domain:"syslog",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Monitoring"],ha_iot_class:"Local Push",ha_quality_scale:"legacy",ha_platforms:["notify"],description:"关于如何向 Home Assistant 添加 syslog 通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何向 Home Assistant 添加 syslog 通知的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(e,{},{default:r})}}]);