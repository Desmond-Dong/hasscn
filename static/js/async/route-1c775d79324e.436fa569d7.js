"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["9g"],{k6(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"评估",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#评估",children:"#"}),"评估"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"评估"}),"（Evaluate）动作使用 AI 来回答关于您所提供信息的问题。例如，您可以判断包裹是否已送达、对包裹放置的位置进行分类，或评估其需要关注的紧急程度。每个问题都会返回一个概率、一个选项或一个分数，供您在自动化或脚本的后续步骤中使用。"]}),`
`,(0,r.jsxs)(s.p,{children:["任务中的所有问题都使用相同的输入：",(0,r.jsx)(s.strong,{children:"状态"}),"（State）中的文本或结构化数据、",(0,r.jsx)(s.strong,{children:"附件"}),"（Attachments）中的文件，或两者兼有。所选的 AI 任务实体必须支持评估。"]}),`
`,(0,r.jsxs)(s.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(s.p,{children:"要从自动化或脚本中评估信息："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(s.strong,{children:"Create automation"})," > ",(0,r.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(s.strong,{children:"When"})," 部分添加一个触发器。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,r.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["搜索并选择 ",(0,r.jsx)(s.strong,{children:"Evaluate"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入 ",(0,r.jsx)(s.strong,{children:"Task name"})," 并选择一个支持评估的 ",(0,r.jsx)(s.strong,{children:"Entity ID"}),"。如果您已设置了首选评估实体，可以将实体留空。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"State"}),"、",(0,r.jsx)(s.strong,{children:"Attachments"})," 或两者中提供要评估的信息。"]}),`
`,(0,r.jsxs)(s.li,{children:["输入要询问的 ",(0,r.jsx)(s.strong,{children:"Questions"}),"。",(0,r.jsx)(s.strong,{children:"State"})," 和 ",(0,r.jsx)(s.strong,{children:"Questions"})," 使用 YAML 编辑器。关于问题格式，请参阅",(0,r.jsx)(s.a,{href:"#question-types",children:"问题类型"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"Response variable"})," 中，输入一个名称来存储答案，例如 ",(0,r.jsx)(s.code,{children:"evaluation"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"用户界面中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Task name"})}),"（必需）：用于标识任务的名称，例如“检查包裹”。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Entity ID"})}),"（可选）：用于运行评估的 AI 任务实体。留空时将使用首选评估实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"State"})}),"（可选）：要评估的信息，以 YAML 形式输入。可以是文本或结构化数据。未提供附件时为必填。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Questions"})}),"（必需）：针对所提供信息要询问的命名问题，以 YAML 形式输入。每个问题都有一个类型和指令。选择和评分问题还需要标准。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Attachments"})}),"（可选）：要评估的文件，例如摄像头快照。支持的文件类型取决于所选实体。未提供状态时为必填。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(s.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["在 YAML 中，此动作写作 ",(0,r.jsx)(s.code,{children:"ai_task.evaluate"}),"。以下是一个用于自动化或脚本编辑器的单个动作。它使用首选评估实体，并将答案存储在 ",(0,r.jsx)(s.code,{children:"evaluation"})," 中："]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ai_task.evaluate"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    task_name: "Check delivery"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'    state: "Your package was left at the front door."'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    questions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      delivered:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        type: noul"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        instructions: "Has the package arrived?"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      location:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        type: choice"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        instructions: "Where was the package left?"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        criteria:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          door: "At the front door"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          other: "Somewhere else"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      attention:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        type: score"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        instructions: "How urgently does this delivery need attention?"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        criteria:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          - "No action needed"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          - "Action needed soon"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'          - "Immediate action needed"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: evaluation"})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["此动作不支持目标（target）。要显式选择实体，请在 ",(0,r.jsx)(s.code,{children:"data"})," 下添加 ",(0,r.jsx)(s.code,{children:"entity_id"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"task_name"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，必需）：用于标识任务的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"entity_id"})}),"（",(0,r.jsx)(s.code,{children:"string"}),"，可选）：用于运行评估的 AI 任务实体。如果省略，将使用首选评估实体。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"state"})}),"（",(0,r.jsx)(s.code,{children:"any"}),"，可选）：要评估的信息。接受文本或与 JSON 兼容的数据，例如映射、列表、 数字或布尔值。未提供附件时为必填。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"questions"})}),"（",(0,r.jsx)(s.code,{children:"map"}),"，必需）：一个非空的映射，将问题 ID 映射到问题定义。每个定义包含 ",(0,r.jsx)(s.code,{children:"type"})," 和 ",(0,r.jsx)(s.code,{children:"instructions"}),"，选择和评分问题还包含 ",(0,r.jsx)(s.code,{children:"criteria"}),"。 参见",(0,r.jsx)(s.a,{href:"#question-types",children:"问题类型"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"attachments"})}),"（",(0,r.jsx)(s.code,{children:"list"}),"，可选）：要评估的文件列表。每个附件是",(0,r.jsx)(s.a,{href:"/home-assistant/docs/blueprint/selectors/index.html#media-selector",children:"媒体选择器"}),"的 输出。未提供状态时为必填。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"问题类型",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#问题类型",children:"#"}),"问题类型"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"questions"})," 中的每个条目都有一个您自选的 ID（例如 ",(0,r.jsx)(s.code,{children:"delivered"}),"），以及一个包含 ",(0,r.jsx)(s.code,{children:"type"})," 和非空 ",(0,r.jsx)(s.code,{children:"instructions"})," 的定义。您可以使用该 ID 在响应中查找答案。您可以在同一任务中混合使用不同的问题类型。"]}),`
`,(0,r.jsxs)(s.h3,{id:"是概率问题noul",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#是概率问题noul",children:"#"}),"是概率问题（",(0,r.jsx)(s.code,{children:"noul"}),"）"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"type: noul"})," 来提出是非问题。答案的 ",(0,r.jsx)(s.code,{children:"noul"})," 字段是估计为“是”的概率，取值范围为 ",(0,r.jsx)(s.code,{children:"0"})," 到 ",(0,r.jsx)(s.code,{children:"1"}),"。例如，",(0,r.jsx)(s.code,{children:"0.97"})," 表示估计有 97% 的概率为“是”。它是一个数字，而不是布尔值。此问题类型不接受 ",(0,r.jsx)(s.code,{children:"criteria"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"选择问题choice",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择问题choice",children:"#"}),"选择问题（",(0,r.jsx)(s.code,{children:"choice"}),"）"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"type: choice"})," 在命名的备选项之间进行选择。将 ",(0,r.jsx)(s.code,{children:"criteria"})," 设置为一个映射，包含至少两个选项名称及其描述。答案的 ",(0,r.jsx)(s.code,{children:"choice"})," 字段包含所选的选项名称，",(0,r.jsx)(s.code,{children:"probabilities"})," 将每个选项名称映射到其概率。"]}),`
`,(0,r.jsxs)(s.h3,{id:"评分问题score",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#评分问题score",children:"#"}),"评分问题（",(0,r.jsx)(s.code,{children:"score"}),"）"]}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"type: score"})," 来评估有序的等级。将 ",(0,r.jsx)(s.code,{children:"criteria"})," 设置为一个包含至少两个描述的列表，按从最低等级到最高等级排序。第一个等级的索引为 ",(0,r.jsx)(s.code,{children:"0"}),"，下一个为 ",(0,r.jsx)(s.code,{children:"1"}),"，依此类推。"]}),`
`,(0,r.jsxs)(s.p,{children:["答案的 ",(0,r.jsx)(s.code,{children:"score"})," 是期望的等级索引，可以是小数。有三个等级时，其范围为 ",(0,r.jsx)(s.code,{children:"0"})," 到 ",(0,r.jsx)(s.code,{children:"2"}),"。",(0,r.jsx)(s.code,{children:"probabilities"})," 列表的顺序与 ",(0,r.jsx)(s.code,{children:"criteria"})," 相同。"]}),`
`,(0,r.jsxs)(s.h2,{id:"响应数据",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,r.jsxs)(s.p,{children:["响应包含一个以您的问题 ID 为键的 ",(0,r.jsx)(s.code,{children:"answers"})," 映射。每个答案都包含其 ",(0,r.jsx)(s.code,{children:"type"})," 以及上述字段。概率的取值范围为 ",(0,r.jsx)(s.code,{children:"0"})," 到 ",(0,r.jsx)(s.code,{children:"1"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"对于上面的包裹投递动作，响应可能如下所示："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"answers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  delivered"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" noul"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    noul"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.97"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  location"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" choice"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    choice"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "door"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    probabilities"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      door"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.9"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      other"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.1"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  attention"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" score"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    score"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.15"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    probabilities"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0.9"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0.05"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"0.05"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["使用 ",(0,r.jsx)(s.code,{children:"response_variable: evaluation"})," 时，可以在后续模板中以 ",(0,r.jsx)(s.code,{children:"evaluation.answers.delivered.noul"}),"、",(0,r.jsx)(s.code,{children:"evaluation.answers.location.choice"})," 和 ",(0,r.jsx)(s.code,{children:"evaluation.answers.attention.score"})," 读取这些值。例如，将 ",(0,r.jsx)(s.code,{children:"evaluation.answers.delivered.noul"})," 与 ",(0,r.jsx)(s.code,{children:"0.9"})," 比较可以检查包裹送达的估计概率是否达到 90%。"]}),`
`,(0,r.jsxs)(s.h2,{id:"须知",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#须知",children:"#"}),"须知"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"请提供状态、附件或两者。没有输入时该动作无法运行。"}),`
`,(0,r.jsx)(s.li,{children:"首选评估实体与首选数据生成实体是分开的。支持生成数据的实体不一定支持评估。"}),`
`,(0,r.jsx)(s.li,{children:"附件必须是本地媒体或受支持的媒体源，例如摄像头快照。所选实体必须支持附件及其文件类型。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"自己动手试试",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自己动手试试",children:"#"}),"自己动手试试"]}),`
`,(0,r.jsxs)(s.p,{children:["打开 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索 ",(0,r.jsx)(s.strong,{children:"Evaluate"}),"，并填写各字段。以 YAML 形式输入 ",(0,r.jsx)(s.strong,{children:"State"})," 和 ",(0,r.jsx)(s.strong,{children:"Questions"}),"，然后选择 ",(0,r.jsx)(s.strong,{children:"Perform action"})," 来查看响应。"]}),`
`,(0,r.jsxs)(s.h2,{id:"仍然卡住了",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(s.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(s.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(s.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(s.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(s.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(s.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(s.h2,{id:"相关动作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(s.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"/home-assistant/actions/ai_task.generate_data/index.html",children:"生成数据"}),"：使用 AI 运行一项生成数据的任务，例如文本或结构化输出。"]}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fai_task.evaluate.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"问题类型",text:"问题类型",depth:2},{id:"是概率问题noul",text:"是概率问题（`noul`）",depth:3},{id:"选择问题choice",text:"选择问题（`choice`）",depth:3},{id:"评分问题score",text:"评分问题（`score`）",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"须知",text:"须知",depth:2},{id:"自己动手试试",text:"自己动手试试",depth:2},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"评估",headingTitle:"评估",frontmatter:{title:"评估",action:"ai_task.evaluate",domain:"ai_task",description:"使用 AI 评估关于所提供文本、结构化数据或附件的问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related_actions:["ai_task.generate_data"],search:!1},description:"使用 AI 评估关于所提供文本、结构化数据或附件的问题。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:c})}}]);