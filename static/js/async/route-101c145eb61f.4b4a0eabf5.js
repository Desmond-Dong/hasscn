"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cyb"],{P7(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l"),l=i.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"webhook",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook",children:"#"}),"Webhook"]}),`
`,(0,n.jsxs)(e.p,{children:["当其他应用或服务需要在 Home Assistant 中启动自动化时，",(0,n.jsx)(e.strong,{children:"Webhook"})," 触发器非常有用。每个 webhook 都有自己的保密地址。当应用或服务向该地址发送网络请求时，触发器就会做出反应。例如，构建服务器可以通知你构建失败，或者手机快捷方式可以启动一个场景。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在用户界面中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在用户界面中使用此触发器",children:"#"}),"在用户界面中使用此触发器"]}),`
`,(0,n.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化，Home Assistant 会逐步引导您完成此触发器的配置。您只需选择要监视的对象，调整几个选项，然后保存即可。无需任何 YAML 知识。"}),`
`,(0,n.jsx)(e.p,{children:"要在自动化中使用此触发器："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开现有的自动化，或选择 ",(0,n.jsx)(e.strong,{children:"创建自动化"})," > ",(0,n.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"当…时"})," 部分，选择 ",(0,n.jsx)(e.strong,{children:"添加触发器"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["搜索并选择 ",(0,n.jsx)(e.strong,{children:"Webhook"}),` 触发器。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：Home Assistant 会填入一个难以猜测的 ",(0,n.jsx)(e.strong,{children:"Webhook ID"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要复制 webhook 的地址，请选择 ",(0,n.jsx)(e.strong,{children:"复制 URL 到剪贴板"}),` [mdi:content-copy]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在应该启动该自动化的应用或服务中使用此地址。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["可选：要更改 webhook 接受哪些请求，请选择 ",(0,n.jsx)(e.strong,{children:"Webhook 设置"}),` [mdi:cog]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["选择要允许的请求方法：",(0,n.jsx)(e.strong,{children:"GET"}),"、",(0,n.jsx)(e.strong,{children:"HEAD"}),"、",(0,n.jsx)(e.strong,{children:"POST"})," 或 ",(0,n.jsx)(e.strong,{children:"PUT"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要接受来自本地网络之外的请求，请关闭 ",(0,n.jsx)(e.strong,{children:"仅可从本地网络访问"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Webhook ID"})}),"（必需）：webhook 的 ID。webhook 的地址是 ",(0,n.jsx)(e.code,{children:"/api/webhook/"})," 加上此 ID。请像对待密码一样对待此 ID，并保密。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Webhook settings"})}),"（可选）：- webhook 接受的请求方法：",(0,n.jsx)(e.strong,{children:"GET"}),"、",(0,n.jsx)(e.strong,{children:"HEAD"}),"、",(0,n.jsx)(e.strong,{children:"POST"})," 和 ",(0,n.jsx)(e.strong,{children:"PUT"}),"。默认为 ",(0,n.jsx)(e.strong,{children:"POST"})," 和 ",(0,n.jsx)(e.strong,{children:"PUT"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"仅可从本地网络访问"}),"：开启后，webhook 仅接受来自本地网络的请求。默认开启。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"在-home-assistant-link-中使用-webhook",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-link-中使用-webhook",children:"#"}),"在 Home Assistant Link 中使用 webhook"]}),`
`,(0,n.jsxs)(e.p,{children:["使用 ",(0,n.jsx)(e.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),"，webhook 会获得一个公开地址。应用和服务随后可以从任何地方访问它，而无需将你的 Home Assistant 暴露在互联网上。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在自动化中，选择触发器上的 ",(0,n.jsx)(e.strong,{children:"Webhook 设置"})," [mdi:cog]，并关闭 ",(0,n.jsx)(e.strong,{children:"仅可从本地网络访问"}),"。然后选择 ",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"通过 Home Assistant Link 的请求不算作本地请求，因此 webhook 必须接受来自本地网络之外的请求。仅接受本地请求的 webhook 不会出现在 Home Assistant Link webhook 列表中。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/link/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/link.svg",alt:"Open 设置 > Home Assistant Link in your Home Assistant instance."})}),"，并选择 ",(0,n.jsx)(e.strong,{children:"Webhooks"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`在你的自动化旁边，打开开关。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：对话框会显示 webhook 的 ",(0,n.jsx)(e.strong,{children:"公开地址"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在应用或服务中使用该公开地址。以后要再次查看该地址，请选择自动化旁边的 ",(0,n.jsx)(e.strong,{children:"管理"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"向-webhook-发送请求",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-webhook-发送请求",children:"#"}),"向 webhook 发送请求"]}),`
`,(0,n.jsxs)(e.p,{children:["要启动自动化，请向 webhook 的地址发送网络请求，例如使用 ",(0,n.jsx)(e.strong,{children:"curl"})," 命令行程序。在示例中，请将地址替换为你通过 ",(0,n.jsx)(e.strong,{children:"复制 URL 到剪贴板"})," 复制的地址。此示例通过 POST 请求发送表单数据："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'key=value&key2=value2'"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID"})})]})})}),`
`,(0,n.jsxs)(e.p,{children:["要发送 JSON 数据，请将 ",(0,n.jsx)(e.code,{children:"Content-Type"})," 标头设置为 ",(0,n.jsx)(e.code,{children:"application/json"}),"："]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"shell",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"curl"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -X"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" POST"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -H"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Content-Type: application/json"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:" -d"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'{ "key": "value" }\''}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" \\"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  http://YOUR_HOME_ASSISTANT_ADDRESS/api/webhook/YOUR_WEBHOOK_ID"})})]})})}),`
`,(0,n.jsx)(e.p,{children:"如果你已使用 SSL/TLS 保护了 Home Assistant，请使用 HTTPS 地址。"}),`
`,(0,n.jsxs)(e.p,{children:["自动化可以在模板中使用请求的数据。表单数据位于 ",(0,n.jsx)(e.code,{children:"trigger.data"})," 中，JSON 数据位于 ",(0,n.jsx)(e.code,{children:"trigger.json"})," 中，URL 查询参数位于 ",(0,n.jsx)(e.code,{children:"trigger.query"})," 中。有关所有属性，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#webhook-triggers",children:"Webhook 触发器"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"在-yaml-中使用此触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此触发器",children:"#"}),"在 YAML 中使用此触发器"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了您在 YAML 中使用的字段名称、它们的类型，以及哪些是必填项。有关如何在 YAML 中构建自动化，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["当此触发器启动自动化时，它会将所发生事件的相关数据传递给自动化。您可以在条件和动作的模板中使用这些触发器数据。要查看哪些数据可用，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger-data/index.html#trigger-properties",children:"模板中的触发器数据"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 YAML 中，使用 ",(0,n.jsx)(e.code,{children:"trigger: webhook"}),"。一个基本示例如下所示："]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger: webhook"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  webhook_id: "YOUR_WEBHOOK_ID"'})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当 Home Assistant 收到对 ",(0,n.jsx)(e.code,{children:"/api/webhook/YOUR_WEBHOOK_ID"})," 的请求时，此配置会运行。默认情况下，webhook 仅接受来自本地网络的 POST 和 PUT 请求。要更改此设置，请使用 ",(0,n.jsx)(e.code,{children:"allowed_methods"})," 和 ",(0,n.jsx)(e.code,{children:"local_only"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"trigger"})}),"（",(0,n.jsx)(e.code,{children:"string"}),"，必需）：触发器类型。对于此触发器，使用 ",(0,n.jsx)(e.code,{children:"webhook"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"webhook_id"})}),"（",(0,n.jsx)(e.code,{children:"[string, template]"}),"，必需）：webhook 的 ID。webhook 的地址是 ",(0,n.jsx)(e.code,{children:"/api/webhook/"})," 加上此 ID。你也可以使用",(0,n.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"allowed_methods"})}),"（",(0,n.jsx)(e.code,{children:"list"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"[POST, PUT]"}),"）：webhook 接受的请求方法。可以使用 ",(0,n.jsx)(e.code,{children:"GET"}),"、",(0,n.jsx)(e.code,{children:"HEAD"}),"、",(0,n.jsx)(e.code,{children:"POST"})," 和 ",(0,n.jsx)(e.code,{children:"PUT"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"local_only"})}),"（",(0,n.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,n.jsx)(e.code,{children:"true"}),"）：设置为 ",(0,n.jsx)(e.code,{children:"true"})," 表示仅接受来自本地网络的请求。设置为 ",(0,n.jsx)(e.code,{children:"false"})," 表示也接受来自互联网的请求，包括通过 Home Assistant Link 的请求。"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"此示例基于触发器变量，为 webhook ID 使用了模板："}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  trigger_variables:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    webhook_id_variable: "template_webhook_id"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: webhook"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      webhook_id: "{{ webhook_id_variable }}"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      allowed_methods:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        - POST"})})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"webhook-安全性",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-安全性",children:"#"}),"Webhook 安全性"]}),`
`,(0,n.jsx)(e.p,{children:"webhook 不需要密码或令牌。任何知道 webhook ID 的人都可以向它发送请求。为确保 webhook 的安全："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"不要将 webhook 用于具有破坏性或可能造成安全问题的自动化。例如，不要使用 webhook 来解锁门锁或打开车库门。"}),`
`,(0,n.jsx)(e.li,{children:"像对待密码一样对待 webhook ID：使用难以猜测的唯一值，并保密。"}),`
`,(0,n.jsx)(e.li,{children:"不要从公共来源（包括蓝图）复制 webhook ID。始终自己创建。"}),`
`,(0,n.jsxs)(e.li,{children:["如果不需要从互联网访问，请保持 ",(0,n.jsx)(e.strong,{children:"仅可从本地网络访问"}),"（",(0,n.jsx)(e.code,{children:"local_only"}),"）开启。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"值得了解的信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#值得了解的信息",children:"#"}),"值得了解的信息"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 在设置触发器时（即自动化加载、重新加载或开启时）只渲染一次 ",(0,n.jsx)(e.code,{children:"webhook_id"})," 模板。当 webhook 调用到来时，或模板所使用的状态发生变化时，它不会再次渲染该模板。在 ",(0,n.jsx)(e.strong,{children:"等待触发器"})," 步骤中，Home Assistant 会在每次等待开始时渲染模板，并且模板可以使用本次运行的变量。"]}),`
`,(0,n.jsx)(e.li,{children:"多个触发器可以使用相同的 webhook ID，包括在不同自动化中的触发器。它们都会对每个请求做出反应。请为它们设置相同的 webhook 设置，因为 Home Assistant 使用它最先设置的触发器的设置。"}),`
`,(0,n.jsx)(e.li,{children:"通过 Home Assistant Link 的请求不算作本地请求。这包括 Home Assistant Link 的 webhook 地址和 Home Assistant Link 的远程访问地址。"}),`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 几乎总是以 ",(0,n.jsx)(e.code,{children:"200 OK"})," 回应 webhook 请求，这样任何人都无法得知某个 webhook ID 是否存在。当 webhook ID 不存在时，或当来自本地网络之外的请求到达仅接受本地请求的 webhook 时，它也会回应 ",(0,n.jsx)(e.code,{children:"200 OK"}),"。只有不被允许的请求方法才会得到 ",(0,n.jsx)(e.code,{children:"405 Method Not Allowed"}),"。如果 webhook 没有反应，请查看 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})})," 中的日志。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"HEAD"})," 请求总是得到 ",(0,n.jsx)(e.code,{children:"200 OK"}),"，以便应用和服务可以检查该地址是否存在。如果 ",(0,n.jsx)(e.strong,{children:"HEAD"})," 不在允许的方法之列，触发器不会对其做出反应。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"自己动手试试",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,n.jsxs)(e.p,{children:["准备好测试了吗？前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，创建一个新的自动化，并添加此触发器。保存自动化，然后让触发器产生反应。例如，更改目标 实体 的状态，打开触发器监控的灯，或更改其亮度。要检查自动化是否已运行，请",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html#viewing-the-traces-of-an-automation",children:"打开其跟踪"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["对于此触发器，请按照",(0,n.jsx)(e.a,{href:"#sending-a-request-to-a-webhook",children:"向 webhook 发送请求"}),"中所述，向 webhook 的地址发送请求。"]}),`
`,(0,n.jsxs)(e.h2,{id:"更多示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,n.jsx)(e.p,{children:"此触发器在自动化和脚本中触发的实际场景。复制任意示例，并根据你的设置进行调整。在可视化编辑器中，如果示例中列出的 UI 选项可用，请选择这些选项，或者粘贴 YAML 代码。"}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(e.kbd,{children:"Cmd"}),"+",(0,n.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(e.h3,{id:"自动化构建失败时发送通知",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化构建失败时发送通知",children:"#"}),"自动化：构建失败时发送通知"]}),`
`,(0,n.jsx)(e.p,{children:"当你的构建服务器报告构建失败时，向你的手机发送通知。设置构建服务器在构建失败时向 webhook 的地址发送 POST 请求。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：Webhook
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Webhook ID"}),"：Home Assistant 生成的 ID"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：构建失败。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"构建失败时发送通知的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when a build fails"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: webhook"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      webhook_id: "YOUR_WEBHOOK_ID"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "The build failed."'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化转发请求中的消息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化转发请求中的消息",children:"#"}),"自动化：转发请求中的消息"]}),`
`,(0,n.jsxs)(e.p,{children:["当 NAS 上的备份软件完成一个任务时，它可以发送一条带有消息的 JSON 请求，例如 ",(0,n.jsx)(e.code,{children:'{ "message": "Backup finished" }'}),"。此自动化会将该消息发送到你的手机。设置备份软件向 webhook 的地址发送带有 JSON 主体的 POST 请求。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：Webhook
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Webhook ID"}),"：Home Assistant 生成的 ID"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(e.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"消息"}),"：来自请求的消息（",(0,n.jsx)(e.code,{children:"{{ trigger.json.message }}"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"转发请求中消息的 YAML 示例"}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Forward messages from the NAS"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: webhook"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      webhook_id: "YOUR_WEBHOOK_ID"'})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "{{ trigger.json.message }}"'})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"仍然没有解决",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然没有解决",children:"#"}),"仍然没有解决？"]}),`
`,(0,n.jsxs)(e.p,{children:["要找出触发器没有反应的原因，请进行它应该响应的更改，然后打开该自动化的跟踪信息。如果自动化没有运行，通常不会有跟踪记录，但某些触发器会记录一条 ",(0,n.jsx)(e.strong,{children:"未触发"})," 的跟踪信息。详情请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果这些方法都没有帮助，Home Assistant 社区能快速提供帮助：加入 ",(0,n.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,n.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发帖，说明你正在使用的触发器以及期望发生的情况，或者在",(0,n.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"}),"上分享。"]}),`
`,(0,n.jsx)(l.P,{type:"tip",title:"Tip",children:(0,n.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也能解释触发器，或者在你用通俗语言描述需求时，为你推荐合适的触发器。`})}),`
`,(0,n.jsxs)(e.h2,{id:"相关触发器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关触发器",children:"#"}),"相关触发器"]}),`
`,(0,n.jsx)(e.p,{children:"探索相关触发器："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/event/index.html",children:"收到手动事件"}),"：当 Home Assistant 事件总线上触发某个事件时触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/triggers/template/index.html",children:"模板"}),"：当模板从 false 变为 true 时触发。"]}),`
`]}),`
`]})]})}function h(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Ftriggers%2Fwebhook.md"]={toc:[{id:"在用户界面中使用此触发器",text:"在用户界面中使用此触发器",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-home-assistant-link-中使用-webhook",text:"在 Home Assistant Link 中使用 webhook",depth:2},{id:"向-webhook-发送请求",text:"向 webhook 发送请求",depth:2},{id:"在-yaml-中使用此触发器",text:"在 YAML 中使用此触发器",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"webhook-安全性",text:"Webhook 安全性",depth:2},{id:"值得了解的信息",text:"值得了解的信息",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化构建失败时发送通知",text:"自动化：构建失败时发送通知",depth:3},{id:"自动化转发请求中的消息",text:"自动化：转发请求中的消息",depth:3},{id:"仍然没有解决",text:"仍然没有解决？",depth:2},{id:"相关触发器",text:"相关触发器",depth:2}],title:"Webhook",headingTitle:"Webhook",frontmatter:{title:"Webhook",trigger:"webhook",domain:"homeassistant",description:"当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_triggers:["event","template"],search:!1},description:"当 Home Assistant 收到发送到 webhook 地址的网络请求时触发。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:h})}}]);