"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["owt"],{PI2(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function o(s){let e={a:"a",code:"code",h2:"h2",h3:"h3",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Google Pub/Sub"})," 集成 允许您接入 Home Assistant 事件总线，并将事件发送到 ",(0,r.jsx)(e.a,{href:"https://cloud.google.com/pubsub/docs/overview",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Pub/Sub"}),"。GCP 当前的",(0,r.jsx)(e.a,{href:"https://cloud.google.com/free/",rel:"noopener noreferrer",target:"_blank",children:"免费层"}),"应该允许您平均每 2 秒同步约 1 个事件（每月 200 万次调用）。"]}),`
`,(0,r.jsxs)(e.h2,{id:"首次设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#首次设置",children:"#"}),"首次设置"]}),`
`,(0,r.jsxs)(e.p,{children:["这里假设您已经拥有一个 Google Cloud 项目。如果没有，请在 ",(0,r.jsx)(e.a,{href:"https://console.cloud.google.com/projectcreate",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Console"})," 中创建一个。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 ",(0,r.jsx)(e.a,{href:"https://console.cloud.google.com/cloudpubsub/topicList",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud API Console"})," 中创建一个 Google Pub/Sub 主题。主题名称将类似于 ",(0,r.jsx)(e.code,{children:"projects/project-198373/topics/topic-name"}),"。只需记下最后一部分（您选择的名称）：",(0,r.jsx)(e.code,{children:"topic-name"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["接下来，您需要在 ",(0,r.jsx)(e.a,{href:"https://console.cloud.google.com/apis/credentials/serviceaccountkey",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud API Console"})," 中创建一个服务账号（Service Account）密钥。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:'选择新建 "New Service Account"，为其命名，并将密钥类型保留为 JSON'}),`
`,(0,r.jsx)(e.li,{children:"选择角色：Pub/Sub Publisher"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这会将服务账号 JSON 密钥下载到您的计算机上。请勿与任何人分享此文件。将该文件放在您的 Home Assistant 配置文件夹中。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsxs)(e.p,{children:["将以下几行添加到您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"google_pubsub"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  project_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_PROJECT_ID"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  topic_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_TOPIC_NAME"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  credentials_json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" CREDENTIALS_FILENAME"})]})]})})}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"project_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 来自 Google 控制台的项目 ID（类似于 `words-2ab12`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"topic_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Pub/Sub [相对](https://cloud.google.com/pubsub/docs/admin#resource_names)主题名称（类似于 `hass`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"credentials_json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Google 服务账号 JSON 文件的文件名。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"filter"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 为 Google Cloud Pub/Sub 过滤域和实体。（[配置过滤器](#configure-filter)）"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的域列表（例如，`light`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_domains"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的域列表（例如，`light`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有匹配所列模式的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entity_globs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 排除所有匹配所列模式的实体（例如，`sensor.weather_*`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entities"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如，`light.attic`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如，`light.attic`）。"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
如果不过滤域或实体，每个事件都会被发送到 Google PubSub，从而很快达到免费层的限制。请务必填写此配置参数，或者订阅 Google Cloud 付费服务。`})}),`
`,(0,r.jsxs)(e.h3,{id:"配置过滤器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置过滤器",children:"#"}),"配置过滤器"]}),`
`,(0,r.jsxs)(e.p,{children:["默认情况下，不会排除任何实体。要限制哪些实体暴露给 ",(0,r.jsx)(e.code,{children:"Google Pub/Sub"}),"，您可以使用 ",(0,r.jsx)(e.code,{children:"filter"})," 参数。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"google_pubsub"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  project_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_PROJECT_ID"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  topic_name"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_TOPIC_NAME"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  credentials_json"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" CREDENTIALS_FILENAME"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,r.jsx)(e.p,{children:"过滤器按以下方式应用："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`无过滤器
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"包含所有实体"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`仅包含
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`仅排除
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体列在 exclude 中：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`domain 和/或 glob 包含（可能也有排除）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体列在 entities exclude 中：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`domain 和/或 glob 排除（无 domain 和/或 glob 包含）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体列在 exclude 中：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,r.jsx)(e.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`无 domain 和/或 glob 包含或排除
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,r.jsx)(e.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"实体 glob 中可以使用以下字符："}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"*"}),` - 星号代表零个、一个或多个字符
`,(0,r.jsx)(e.code,{children:"?"})," - 问号代表零个或一个字符"]}),`
`,(0,r.jsxs)(e.h3,{id:"使用-google-cloud-function-保存数据",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-google-cloud-function-保存数据",children:"#"}),"使用 Google Cloud Function 保存数据"]}),`
`,(0,r.jsxs)(e.p,{children:["要将您的数据自动保存到 BigQuery，请按照",(0,r.jsx)(e.a,{href:"https://github.com/timvancann/home-assistant-pubsub-cloud-function",rel:"noopener noreferrer",target:"_blank",children:"此处的说明"}),"操作。GCP 当前的",(0,r.jsx)(e.a,{href:"https://cloud.google.com/free/",rel:"noopener noreferrer",target:"_blank",children:"免费层"}),"应该允许您存储最多 10GB 的数据。"]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_pubsub.md"]={toc:[{id:"首次设置",text:"首次设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"配置过滤器",text:"配置过滤器",depth:3},{id:"使用-google-cloud-function-保存数据",text:"使用 Google Cloud Function 保存数据",depth:3}],title:"Google Pub/Sub",headingTitle:"",frontmatter:{title:"Google Pub/Sub",ha_release:.88,ha_domain:"google_pubsub",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_quality_scale:"legacy",description:"Google Pub/Sub 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Google Pub/Sub 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);