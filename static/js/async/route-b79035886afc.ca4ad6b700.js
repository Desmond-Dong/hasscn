"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["5ag"],{iyz(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),a=n.r("A");function l(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"aws-s3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#aws-s3",children:"#"}),"AWS S3"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"AWS S3"})," 集成 集成允许您将 ",(0,i.jsx)(e.a,{href:"https://aws.amazon.com/s3/",rel:"noopener noreferrer",target:"_blank",children:"AWS S3"})," 存储桶与 Home Assistant Backups 一起使用。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(a.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
此集成专为`,(0,i.jsx)(e.strong,{children:"仅与 Amazon AWS S3"})," 配合使用而设计，不适用于声称兼容 S3 API 的第三方存储提供商。不支持 Wasabi、DigitalOcean Spaces、Backblaze B2、Infomaniak 等第三方提供商。"]})}),`
`,(0,i.jsx)(e.p,{children:"此集成需要一个现有的 S3 存储桶以及一个有权访问该存储桶的 IAM 用户。出于安全原因，强烈建议将 IAM 策略的范围尽可能缩小到仅包含所需的操作和资源。"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"创建新的 S3 存储桶"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["登录 ",(0,i.jsx)(e.a,{href:"https://console.aws.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"AWS Management Console"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["从服务菜单中导航到 ",(0,i.jsx)(e.strong,{children:"S3"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["点击 ",(0,i.jsx)(e.strong,{children:"Create bucket"}),"（创建存储桶）。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择一个唯一的",(0,i.jsx)(e.strong,{children:"存储桶名称"}),"（例如，",(0,i.jsx)(e.code,{children:"home-assistant-backups-123456"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择您偏好的 AWS ",(0,i.jsx)(e.strong,{children:"区域"}),"（例如，",(0,i.jsx)(e.code,{children:"eu-central-1"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:[`调整设置：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["✅ ",(0,i.jsx)(e.strong,{children:"Block all public access"}),"（阻止所有公开访问）（默认启用，推荐）"]}),`
`,(0,i.jsxs)(e.li,{children:["⚠️ ",(0,i.jsx)(e.strong,{children:"Enable Bucket Versioning"}),"（启用存储桶版本控制）（可选）。这使您可以在 Home Assistant 删除备份后恢复它们，但",(0,i.jsx)(e.strong,{children:"可能会增加存储成本"}),"。禁用此项以允许根据保留设置进行永久删除。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["点击 ",(0,i.jsx)(e.strong,{children:"Create bucket"}),"（创建存储桶）。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"记下存储桶名称——稍后您会需要它。"}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"创建 IAM 用户"}),`
`,(0,i.jsx)(e.p,{children:"要创建一个可以访问 S3 存储桶的新 IAM 用户："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 AWS Management Console 中转到 ",(0,i.jsx)(e.strong,{children:"IAM > Users"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["点击 ",(0,i.jsx)(e.strong,{children:"Add users"}),"（添加用户）。"]}),`
`,(0,i.jsxs)(e.li,{children:["使用类似 ",(0,i.jsx)(e.code,{children:"home-assistant-backup"})," 的名称。"]}),`
`,(0,i.jsxs)(e.li,{children:["仅勾选 ",(0,i.jsx)(e.strong,{children:"Access key - Programmatic access"}),"（访问密钥 - 编程访问）。"]}),`
`,(0,i.jsxs)(e.li,{children:["点击 ",(0,i.jsx)(e.strong,{children:"Next: Permissions"}),"（下一步：权限）。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"现在，让我们创建并附加一个自定义 IAM 策略，为用户授予对该存储桶的必要权限："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["点击 ",(0,i.jsx)(e.strong,{children:"Create policy"}),"（创建策略），转到 ",(0,i.jsx)(e.strong,{children:"JSON"})," 选项卡，并粘贴以下内容（替换 ",(0,i.jsx)(e.code,{children:"YOUR_BUCKET_NAME"}),"）："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "Version"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "2012-10-17"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "Statement"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "Sid"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "AllowS3BackupOperations"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "Effect"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Allow"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "Action"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "s3:ListBucket"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "s3:GetObject"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "s3:PutObject"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "s3:DeleteObject"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "s3:AbortMultipartUpload"'})}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "Resource"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "arn:aws:s3:::YOUR_BUCKET_NAME"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'        "arn:aws:s3:::YOUR_BUCKET_NAME/*"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["为策略命名（例如，",(0,i.jsx)(e.code,{children:"HomeAssistantS3Policy"}),"）并创建它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"返回用户创建向导并附加新策略。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"完成用户设置。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["保存 ",(0,i.jsx)(e.strong,{children:"Access Key ID"}),"（访问密钥 ID）和 ",(0,i.jsx)(e.strong,{children:"Secret Access Key"}),"（秘密访问密钥）——在 Home Assistant 中设置 AWS S3 集成时您会需要这些信息。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:":::note"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"避免使用您的 AWS 根账户或拥有超出必要权限的 IAM 用户的凭据。"}),`
`,(0,i.jsx)(e.li,{children:`通过将凭据限制到特定存储桶，您可以降低风险并帮助确保您的 AWS 账户安全。
:::`}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 AWS S3 service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aws_s3",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[`在右下角，选择
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=aws_s3",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"AWS S3"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Access Key ID"})}),"：您的 AWS S3 账户的访问密钥 ID。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Secret Access Key"})}),"：您的 AWS S3 账户的秘密访问密钥。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Bucket Name"})}),"：用于存储备份的 S3 存储桶名称。存储桶必须已存在，并且所提供的凭据对其具有写入权限。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Endpoint URL"})}),"：提供给 ",(0,i.jsx)(e.a,{href:"https://boto3.amazonaws.com/v1/documentation/api/latest/reference/core/session.html",rel:"noopener noreferrer",target:"_blank",children:"Boto3 Session"})," 的端点 URL。特定区域的 ",(0,i.jsx)(e.a,{href:"https://docs.aws.amazon.com/general/latest/gr/s3.html",rel:"noopener noreferrer",target:"_blank",children:"AWS S3 端点"}),"可在其文档中找到。默认为 ",(0,i.jsx)(e.code,{children:"https://s3.eu-central-1.amazonaws.com/"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Prefix"})}),"：S3 存储桶内用于存储备份的可选路径前缀。例如，",(0,i.jsx)(e.code,{children:"home-assistant"})," 会将备份存储在 ",(0,i.jsx)(e.code,{children:"s3://bucket-name/home-assistant/"})," 中。当将同一存储桶用于多种用途时，这对于整理备份非常有用。前导和尾随斜杠将被自动移除。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-home-assistant-中设置-aws-s3-集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中设置-aws-s3-集成",children:"#"}),"在 Home Assistant 中设置 AWS S3 集成"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在 Home Assistant 中，转到 ",(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"Add Integration"}),"（添加集成）并搜索 ",(0,i.jsx)(e.strong,{children:"AWS S3"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[`输入以下详细信息：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"来自 IAM 用户的 Access Key ID 和 Secret Access Key"}),`
`,(0,i.jsx)(e.li,{children:"您的存储桶名称"}),`
`,(0,i.jsxs)(e.li,{children:["区域端点（例如，",(0,i.jsx)(e.code,{children:"https://s3.eu-central-1.amazonaws.com/"}),"）"]}),`
`,(0,i.jsx)(e.li,{children:"可选的前缀（存储桶内用于整理备份的路径；您可以将其留空）"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"该集成将测试连接并确认对您的 S3 存储桶的访问权限。"}),`
`,(0,i.jsxs)(e.h2,{id:"使用前缀选项整理备份",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用前缀选项整理备份",children:"#"}),"使用前缀选项整理备份"]}),`
`,(0,i.jsx)(e.p,{children:"可选的前缀选项允许您在 S3 存储桶内的特定路径中整理备份。当您想要："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["将备份存储在专用路径中（例如，",(0,i.jsx)(e.code,{children:"home-assistant/backups/"}),"）"]}),`
`,(0,i.jsx)(e.li,{children:"将同一 S3 存储桶用于多种用途"}),`
`,(0,i.jsx)(e.li,{children:"使用单独的备份路径管理多个 Home Assistant 实例"}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"时，这会非常有用。"}),`
`,(0,i.jsxs)(e.h3,{id:"示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(e.h4,{id:"不带前缀",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不带前缀",children:"#"}),"不带前缀"]}),`
`,(0,i.jsx)(e.p,{children:"备份存储在存储桶的根目录下："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"s3://my-bucket/"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.metadata.json"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-02.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"└── backup-2025-02-02.metadata.json"})})]})})}),`
`,(0,i.jsxs)(e.h4,{id:"带前缀-home-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带前缀-home-assistant",children:"#"}),"带前缀 ",(0,i.jsx)(e.code,{children:"home-assistant"})]}),`
`,(0,i.jsx)(e.p,{children:"备份存储在路径前缀中："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"s3://my-bucket/home-assistant/"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.metadata.json"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-02.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"└── backup-2025-02-02.metadata.json"})})]})})}),`
`,(0,i.jsxs)(e.h4,{id:"带嵌套前缀-backupshome-assistant",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带嵌套前缀-backupshome-assistant",children:"#"}),"带嵌套前缀 ",(0,i.jsx)(e.code,{children:"backups/home-assistant"})]}),`
`,(0,i.jsx)(e.p,{children:"备份存储在嵌套前缀中："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,i.jsxs)(e.code,{children:[(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"s3://my-bucket/backups/home-assistant/"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-01.metadata.json"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"├── backup-2025-02-02.tar"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{children:"└── backup-2025-02-02.metadata.json"})})]})})}),`
`,(0,i.jsxs)(e.p,{children:["前缀会自动规范化，因此您可以带或不带前导/尾随斜杠输入它。例如，",(0,i.jsx)(e.code,{children:"home-assistant"}),"、",(0,i.jsx)(e.code,{children:"/home-assistant"})," 和 ",(0,i.jsx)(e.code,{children:"home-assistant/"})," 的工作方式完全相同。"]}),`
`,(0,i.jsxs)(e.h2,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:"该集成提供以下传感器，每 6 小时更新一次："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"备份总大小"}),"：为此 Home Assistant 安装在所配置的 S3 存储桶中存储的所有 Home Assistant 备份的总大小。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(e.p,{children:"AWS S3 集成有以下限制："}),`
`,(0,i.jsxs)(e.h3,{id:"不支持第三方-s3-api-兼容的提供商",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持第三方-s3-api-兼容的提供商",children:"#"}),"不支持第三方 S3 API 兼容的提供商"]}),`
`,(0,i.jsx)(e.p,{children:"此集成设计为仅与官方的 Amazon AWS S3 服务配合使用。尽管声称兼容 S3 API，但 Wasabi、DigitalOcean Spaces、Backblaze B2、Infomaniak、OVH Cloud 等第三方存储提供商经常被证明不兼容。即使它们最初看起来可以正常工作，也无法保证未来与此 AWS S3 集成保持持续兼容。"}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"设备"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集线器"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"服务"})}),`
`,(0,i.jsx)(e.li,{children:(0,i.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["要确认，请选择",(0,i.jsx)(e.strong,{children:"删除"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(e.strong,{children:"移除"}),"或",(0,i.jsx)(e.strong,{children:"保留"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(l,{...s})}):l(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Faws_s3.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"在-home-assistant-中设置-aws-s3-集成",text:"在 Home Assistant 中设置 AWS S3 集成",depth:2},{id:"使用前缀选项整理备份",text:"使用前缀选项整理备份",depth:2},{id:"示例",text:"示例",depth:3},{id:"不带前缀",text:"不带前缀",depth:4},{id:"带前缀-home-assistant",text:"带前缀 `home-assistant`",depth:4},{id:"带嵌套前缀-backupshome-assistant",text:"带嵌套前缀 `backups/home-assistant`",depth:4},{id:"传感器",text:"传感器",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"不支持第三方-s3-api-兼容的提供商",text:"不支持第三方 S3 API 兼容的提供商",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"AWS S3",headingTitle:"AWS S3",frontmatter:{title:"AWS S3",ha_release:2025.5,ha_domain:"aws_s3",ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@tomasbedrich"],ha_platforms:["diagnostics","sensor"],description:"关于如何设置 AWS S3 存储桶作为备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何设置 AWS S3 存储桶作为备份位置的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);