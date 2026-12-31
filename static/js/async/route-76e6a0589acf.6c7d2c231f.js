"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["nwj"],{VqO(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"paperless-ngx",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#paperless-ngx",children:"#"}),"Paperless-ngx"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Paperless-ngx"})," 集成 允许您将 ",(0,n.jsx)(e.a,{href:"https://docs.paperless-ngx.com/",rel:"noopener noreferrer",target:"_blank",children:"Paperless-ngx"})," 实例连接到 Home Assistant，并监控其状态和活动。"]}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(e.p,{children:[`
此集成仅在 `,(0,n.jsx)(e.strong,{children:"Paperless-ngx 2.19 或更高版本"}),"上得到完全支持。不支持更早的版本。"]})}),`
`,(0,n.jsxs)(e.p,{children:["为确保此集成的完整功能，您必须对所有与文档相关的资源（包括文档、标签、文档类型和通信人）拥有",(0,n.jsx)(e.strong,{children:"读取权限"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["要启用诊断传感器的监控，您必须拥有",(0,n.jsx)(e.strong,{children:"管理员权限"}),"。如果没有管理员权限，将无法访问特定的 API 端点，传感器状态也将不可用。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"创建访问令牌"}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["登录您的 ",(0,n.jsx)(e.strong,{children:"Paperless-ngx"})," 实例。"]}),`
`,(0,n.jsx)(e.li,{children:"在右上角，选择您的个人资料图标。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"My Profile"}),"（我的个人资料）。"]}),`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"API Auth Token"})," 下，选择文本框旁边的 ",(0,n.jsx)(e.strong,{children:"Refresh"}),"（刷新）按钮以生成新令牌。确认时选择 ",(0,n.jsx)(e.strong,{children:"yes"}),"（是）。"]}),`
`,(0,n.jsx)(e.li,{children:"复制该令牌，并在 Home Assistant 的集成设置过程中使用它。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Paperless-ngx service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=paperless_ngx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=paperless_ngx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Paperless-ngx"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"URL"})}),"：用于连接 Paperless-ngx 实例的 URL。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：用于连接 Paperless-ngx API 的 API 密钥。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Verify SSL certificate"})}),"：验证 Paperless-ngx 实例的 SSL 证书。如果您使用的是自签名证书，请禁用此选项。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"使用场景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsx)(e.p,{children:`此集成可用于构建自动化，以帮助您并通知您 paperless 实例中的新文档。
更新传感器可以在有新的 paperless-ngx 版本可用时通知您。`}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(e.p,{children:`Paperless-ngx 集成为 Home Assistant 提供统计和诊断实体。
以下是这些实体及其功能的概览。`}),`
`,(0,n.jsxs)(e.h2,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"此集成为来自 Paperless-ngx 的以下信息提供 传感器："}),`





































































`,(0,n.jsxs)(e.table,{children:[(0,n.jsx)(e.thead,{children:(0,n.jsxs)(e.tr,{children:[(0,n.jsx)(e.th,{children:"传感器"}),(0,n.jsx)(e.th,{children:"描述"})]})}),(0,n.jsxs)(e.tbody,{children:[(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Correspondents"}),"（通信人）"]}),(0,n.jsx)(e.td,{children:"表示已定义的通信人总数。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Document types"}),"（文档类型）"]}),(0,n.jsx)(e.td,{children:"表示已定义的文档类型总数。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Documents in inbox"}),"（收件箱中的文档）"]}),(0,n.jsx)(e.td,{children:"表示当前收件箱中的文档数量。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Tags"}),"（标签）"]}),(0,n.jsx)(e.td,{children:"表示已定义的标签总数"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Total characters"}),"（总字符数）"]}),(0,n.jsx)(e.td,{children:"表示从所有文档中提取的字符总数。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Total documents"}),"（文档总数）"]}),(0,n.jsx)(e.td,{children:"表示已存储的文档总数。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Total storage"}),"（总存储空间）"]}),(0,n.jsx)(e.td,{children:"表示 Paperless-ngx 使用的总磁盘空间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Available storage"}),"（可用存储空间）"]}),(0,n.jsx)(e.td,{children:"表示 Paperless-ngx 剩余的可用磁盘空间。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status database"}),"（数据库状态）"]}),(0,n.jsx)(e.td,{children:"表示数据库是否可访问且正常运行。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status index"}),"（索引状态）"]}),(0,n.jsx)(e.td,{children:"表示文档索引服务是否正常运行。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status classifier"}),"（分类器状态）"]}),(0,n.jsx)(e.td,{children:"表示文档分类器服务是否正常运行。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status Celery"}),"（Celery 状态）"]}),(0,n.jsx)(e.td,{children:"表示 Celery 任务队列是否处于活动状态并正在处理任务。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status Redis"}),"（Redis 状态）"]}),(0,n.jsx)(e.td,{children:"表示用于任务排队的 Redis 服务是否可用。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Status sanity"}),"（完整性状态）"]}),(0,n.jsx)(e.td,{children:"表示 Paperless-ngx 文档的完整性。"})]}),(0,n.jsxs)(e.tr,{children:[(0,n.jsxs)(e.td,{children:[(0,n.jsx)(e.strong,{children:"Software"}),"（软件）"]}),(0,n.jsx)(e.td,{children:"表示是否有新的 Paperless-ngx 更新可用。"})]})]})]}),`
`,(0,n.jsxs)(e.h2,{id:"自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"有新文档可用时发送推送通知"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" New document push notification"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Sends a push notification if a new document is available"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.paperless_documents_inbox"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% if trigger.from_state is not none and trigger.to_state is not none %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        {{ trigger.to_state.state > trigger.from_state.state }}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% else %}"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        false"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      {% endif %}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    metadata"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {}"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" A new document is available."})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"此集成使用基于拉取的机制获取数据。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"统计传感器"}),"每 ",(0,n.jsx)(e.strong,{children:"120 秒"}),"拉取一次"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"诊断传感器"}),"每 ",(0,n.jsx)(e.strong,{children:"300 秒"}),"拉取一次"]}),`
`,(0,n.jsxs)(e.li,{children:["用于检测新 Paperless-ngx 版本的",(0,n.jsx)(e.strong,{children:"更新检查"}),"每 ",(0,n.jsx)(e.strong,{children:"24 小时"}),"执行一次"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsx)(e.p,{children:"使用此集成存在一些已知的限制："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["此集成仅在 ",(0,n.jsx)(e.strong,{children:"Paperless-ngx 2.19 或更高版本"}),"上得到完全支持。不支持更早的版本。"]}),`
`,(0,n.jsxs)(e.li,{children:["要启用诊断传感器的监控，您必须拥有",(0,n.jsx)(e.strong,{children:"管理员权限"}),"。如果没有管理员权限，将无法访问特定的 API 端点，传感器状态也将不可用。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"消息：'Invalid hostname or IP address'"}),`
`,(0,n.jsxs)(e.p,{children:["如果您收到 ",(0,n.jsx)(e.strong,{children:"Invalid hostname or IP address"}),"（无效的主机名或 IP 地址）消息，请尝试以下步骤："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["确保您输入了完整的 URL，例如 ",(0,n.jsx)(e.code,{children:"https://paperless.example.com"})," 或 ",(0,n.jsx)(e.code,{children:"https://192.168.178.11:8011"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["SSL 默认处于启用状态。如果您使用的是未加密的连接，则必须在 URL 中显式使用 ",(0,n.jsx)(e.code,{children:"http://"})," 而不是 ",(0,n.jsx)(e.code,{children:"https://"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果您使用的是自签名证书，请禁用 ",(0,n.jsx)(e.strong,{children:"Verify SSL certificate"}),"（验证 SSL 证书）选项。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"消息：'The token does not have permission to access the API'"}),`
`,(0,n.jsxs)(e.p,{children:["如果您收到 ",(0,n.jsx)(e.strong,{children:"The token does not have permission to access the API"}),"（令牌无权访问 API）消息，请尝试以下步骤："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"验证令牌是否仍然有效，以及是否已正确分配给该用户。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`使用位于
`,(0,n.jsx)(e.code,{children:"https://paperless.example.com/api/schema/view/"}),`
的 Swagger 界面测试该令牌`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Swagger UI 中点击 ",(0,n.jsx)(e.strong,{children:'"Authorize"'}),"（授权），在 ",(0,n.jsx)(e.strong,{children:"tokenAuth (apiKey)"})," 处输入您的令牌。"]}),`
`,(0,n.jsxs)(e.li,{children:["然后，尝试访问相关端点（如 ",(0,n.jsx)(e.code,{children:"/api/statistics/"}),"），以确保它们按预期响应。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["如果在 Swagger 中一切正常，但集成仍然失败，请检查反向代理（例如 NGINX）是否返回了 ",(0,n.jsx)(e.strong,{children:"HTTP 403 错误"}),"。如果是，集成也可能将此报告为权限问题。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fpaperless_ngx.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2}],title:"Paperless-ngx",headingTitle:"Paperless-ngx",frontmatter:{title:"Paperless-ngx",ha_release:2025.6,ha_domain:"paperless_ngx",related:[{url:"https://docs.paperless-ngx.com/"},{title:"Paperless-ngx"}],ha_integration_type:"service",ha_category:["Documents & photos"],ha_iot_class:"Local Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@fvgarrel"],ha_platforms:["diagnostics","sensor","update"],description:"将 Paperless-ngx 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Paperless-ngx 集成到 Home Assistant 的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:d})}}]);