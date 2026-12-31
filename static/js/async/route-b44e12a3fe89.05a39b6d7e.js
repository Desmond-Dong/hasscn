"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["b2r"],{WOy(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function t(s){let e={a:"a",br:"br",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"发送消息",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送消息",children:"#"}),"发送消息"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"SMTP: 发送消息"})," 动作会发送一封电子邮件通知。你可以使用纯文本或 HTML 内容，在 HTML 正文中内嵌图片，并附加图片或其他文件。"]}),`
`,(0,i.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要从自动化或脚本中发送通知："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新的自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果你正在设置新的自动化，请在 ",(0,i.jsx)(e.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,i.jsx)(e.strong,{children:"SMTP: 发送消息"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"目标"})," 下，选择要向其发送消息的通知设备（参见",(0,i.jsx)(e.a,{href:"#targets",children:"目标"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"消息"})," 中，输入通知的消息内容。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.em,{children:"可选"}),"：在 ",(0,i.jsx)(e.strong,{children:"标题"})," 中输入消息主题，在 ",(0,i.jsx)(e.strong,{children:"HTML 消息"})," 中添加 HTML 内容，或在 ",(0,i.jsx)(e.strong,{children:"附件"})," 中附加文件。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Title"})}),"（可选）：电子邮件通知的主题。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Message"})}),"（必需）：电子邮件通知的纯文本消息正文。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"HTML message"})}),"（可选）：电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Attachments"})}),"（可选）：从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Priority"})}),"（可选）：电子邮件通知的优先级。可能的值为 ",(0,i.jsx)(e.strong,{children:"lowest"}),"、",(0,i.jsx)(e.strong,{children:"low"}),"、",(0,i.jsx)(e.strong,{children:"normal"}),"、",(0,i.jsx)(e.strong,{children:"high"})," 和 ",(0,i.jsx)(e.strong,{children:"highest"}),"。对此设置的支持因电子邮件客户端而异。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"附件选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#附件选项",children:"#"}),"附件选项"]}),`
`,(0,i.jsxs)(e.p,{children:["附件在 ",(0,i.jsx)(e.strong,{children:"附件"})," 字段中配置。每一项支持："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Media source"})}),"（必需）：选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Filename"})}),"（可选）：指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Content-ID"})}),"（可选）：用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。"]}),`
`]}),`
`,(0,i.jsx)(e.br,{}),`
`,(0,i.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,i.jsxs)(e.p,{children:[`
要将附件嵌入 HTML 正文，请为其分配一个 `,(0,i.jsx)(e.strong,{children:"Content-ID"}),"，并使用 ",(0,i.jsx)(e.code,{children:"cid:"})," URL 方案进行引用。例如，要嵌入一张图片："]}),(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"html",children:(0,i.jsx)(e.code,{children:(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"img"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" src"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"="}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"cid:bird_feeder_snapshot"'}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})})})}),(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.code,{children:"cid:"})," 后面的值必须与附件的 ",(0,i.jsx)(e.strong,{children:"Content-ID"})," 匹配。"]})]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此动作称为 ",(0,i.jsx)(e.code,{children:"smtp.send_message"}),"。一个基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: smtp.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.recipient"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Reminder"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Have you considered frogs?"'})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"title"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：电子邮件通知的主题。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"message"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：电子邮件通知的纯文本消息正文。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"html"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：电子邮件通知的 HTML 正文。使用 HTML 可以创建带有格式、图片、链接、表格和自定义样式的富文本邮件内容。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"attachments"})}),"（",(0,i.jsx)(e.code,{children:"list"}),"，可选）：从摄像头、图片、TTS 或本地媒体源附加图片或其他文件。选择摄像头实体时，将捕获当前视图的快照并附加到电子邮件中。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"priority"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：电子邮件通知的优先级。可能的值为 ",(0,i.jsx)(e.code,{children:"lowest"}),"、",(0,i.jsx)(e.code,{children:"low"}),"、",(0,i.jsx)(e.code,{children:"normal"}),"、",(0,i.jsx)(e.code,{children:"high"})," 和 ",(0,i.jsx)(e.code,{children:"highest"}),"。对此设置的支持因电子邮件客户端而异。"]}),`
`]}),`
`,(0,i.jsxs)(e.h4,{id:"yaml-中的附件选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的附件选项",children:"#"}),"YAML 中的附件选项"]}),`
`,(0,i.jsxs)(e.p,{children:["附件在 ",(0,i.jsx)(e.code,{children:"attachments"})," 字段中配置。每一项支持："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"media_source"})}),"（",(0,i.jsx)(e.code,{children:"map"}),"，必需）：选择要附加到电子邮件中的摄像头、图片、TTS 或本地媒体源。如果选择了摄像头源，则在发送电子邮件时会捕获其当前视图的快照。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"filename"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：指定附件的文件名。对于摄像头、图片和 TTS 媒体源，此项为必填；对于本地媒体源，此项为可选。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"content_id"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，可选）：用于将此图片直接嵌入 HTML 邮件正文中的唯一标识符。"]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{id:"targets"}),`
`,(0,i.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,i.jsxs)(e.h2,{id:"动作的目标",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,i.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 notify 实体 运行动作。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"实体"}),"：一个特定的 notify 实体，例如 ",(0,i.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 notify 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 notify 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 notify 实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 notify 实体。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,i.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 notify 实体。"]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自试一试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化发送带有内嵌摄像头快照的喂鸟器活动通知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化发送带有内嵌摄像头快照的喂鸟器活动通知",children:"#"}),"自动化：发送带有内嵌摄像头快照的喂鸟器活动通知"]}),`
`,(0,i.jsx)(e.p,{children:"当喂鸟器检测到移动时，发送一封电子邮件通知，其中最新的摄像头快照内嵌在 HTML 消息中。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：检测到移动（",(0,i.jsx)(e.code,{children:"motion.detected"}),"）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：SMTP: 发送消息（",(0,i.jsx)(e.code,{children:"smtp.send_message"}),`）
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"目标"}),"：接收者（",(0,i.jsx)(e.code,{children:"notify.recipient"}),"）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Email bird feeder motion snapshot"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: motion.detected"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: binary_sensor.bird_feeder"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: smtp.send_message"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.recipient"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "🐦️ Bird feeder activity detected"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Motion was detected at the bird feeder."'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        html: |"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            <html>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              <body>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                <h2>🐦️ Bird feeder activity detected</h2>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                <p>Motion was detected at the bird feeder. See the captured snapshot below.</p>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'                <img src="cid:bird_feeder_snapshot" alt="Bird feeder snapshot">'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              </body>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            </html>"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        attachments:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            - media_source:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                media_content_id: media-source://camera/camera.bird_feeder"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"                media_content_type: image/jpeg"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              filename: bird_feeder_snapshot.jpg"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"              content_id: bird_feeder_snapshot"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/notify.send_message/index.html",children:"发送通知消息"}),"：向一个或多个 notify 实体发送通知消息。"]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fsmtp.send_message.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"附件选项",text:"附件选项",depth:4},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"yaml-中的附件选项",text:"YAML 中的附件选项",depth:4},{id:"动作的目标",text:"动作的目标",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化发送带有内嵌摄像头快照的喂鸟器活动通知",text:"自动化：发送带有内嵌摄像头快照的喂鸟器活动通知",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"发送消息",headingTitle:"发送消息",frontmatter:{title:"发送消息",action:"smtp.send_message",domain:"smtp",description:"发送电子邮件通知。可选择使用 HTML 格式，并包含内嵌图片或附加图片及其他文件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:2026.8,related_actions:["notify.send_message"],search:!1},description:"发送电子邮件通知。可选择使用 HTML 格式，并包含内嵌图片或附加图片及其他文件。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);