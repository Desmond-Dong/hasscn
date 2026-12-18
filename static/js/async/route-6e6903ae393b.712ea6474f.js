"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tgb"],{Yy(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function c(s){let e={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"发布通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发布通知",children:"#"}),"发布通知"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"ntfy: 发布通知"}),"动作会向 ",(0,r.jsx)(e.strong,{children:"ntfy"})," 主题发布一条通知消息。"]}),`
`,(0,r.jsxs)(e.p,{children:["通过 ",(0,r.jsx)(e.strong,{children:"ntfy: 发布通知"}),"动作，您可以充分利用 ",(0,r.jsx)(e.strong,{children:"ntfy"})," 服务的各项功能。您可以通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。"]}),`
`,(0,r.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,r.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,r.jsx)(e.p,{children:"要从自动化或脚本中发送通知："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开现有的自动化或脚本，或选择 ",(0,r.jsx)(e.strong,{children:"创建自动化"})," > ",(0,r.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在 ",(0,r.jsx)(e.strong,{children:"当"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,r.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在搜索框中搜索并选择 ",(0,r.jsx)(e.strong,{children:"ntfy: 发布通知"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.strong,{children:"目标"})," 下，选择您想要通知的主题（参见",(0,r.jsx)(e.a,{href:"#targets",children:"目标"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.em,{children:"可选"}),"：自定义消息优先级、添加表情符号，或添加 URL、附件和操作按钮等交互元素。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"ui-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ui-中的选项",children:"#"}),"UI 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Title"})}),"（可选）：通知消息的标题。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Message"})}),"（可选）：您的通知消息。如果未提供值，则默认为字符串 ",(0,r.jsx)(e.code,{children:"triggered"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Format as Markdown"})}),"（可选）：为消息正文启用 Markdown 格式。语法详情请参阅 ",(0,r.jsx)(e.a,{href:"https://www.markdownguide.org/basic-syntax/",rel:"noopener noreferrer",target:"_blank",children:"Markdown 指南"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Tags/Emojis"})}),"（可选）：为通知添加标签或表情符号。表情符号（使用 ",(0,r.jsx)(e.code,{children:"smile"})," 等短代码）将显示在通知标题或消息中。其他标签将显示在通知内容下方。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Message priority"})}),"（可选）：所有消息都有一个优先级，它根据配置的振动模式、通知声音以及在通知栏或弹出窗口中的可见性，决定您的手机通知您的紧急程度。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Click URL"})}),"（可选）：点击通知时打开的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Delay delivery"})}),"（可选）：设置消息发送的延迟。最小延迟为 10 秒，最大为 3 天。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Attachment URL"})}),"（可选）：通过 URL 附加图片或其他文件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Attach local file"})}),"（可选）：通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Attachment filename"})}),"（可选）：为附件指定自定义文件名，包括文件扩展名（例如 ",(0,r.jsx)(e.code,{children:"snapshot.jpg"}),"）。如果未提供，文件名默认为 ",(0,r.jsx)(e.em,{children:"attachment"}),"（例如 ",(0,r.jsx)(e.code,{children:"attachment.jpg"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Forward to email"})}),"（可选）：指定转发通知的地址，例如 ",(0,r.jsx)(e.code,{children:"mail@example.com"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Phone call"})}),"（可选）：用于拨打电话并使用文本转语音朗读消息的电话号码。需要 ntfy Pro 并事先验证电话号码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Icon URL"})}),"（可选）：包含一个将显示在通知文本旁边的图标。仅支持 JPEG 和 PNG 图片。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Action buttons"})}),"（可选）：最多可以在通知下方添加三个操作按钮（",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#open-a-website-or-app",children:"打开网站/应用"})}),"、",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#send-android-broadcast",children:"发送 Android 广播"})}),"、",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#send-http-request",children:"发送 HTTP 请求"})})," 或 ",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#copy-to-clipboard",children:"复制到剪贴板"})}),"）。当点击或轻点相应按钮时，操作将被执行。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Sequence ID"})}),"（可选）：输入消息或序列 ID 以更新现有通知，或指定一个序列 ID 以便稍后在更新、清除（标记为已读并关闭）或删除通知时引用。"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
所有参数都是可选的。如果 `,(0,r.jsx)(e.strong,{children:"message"})," 留空，通知将使用默认文本：",(0,r.jsx)(e.code,{children:"triggered"}),"。如果未指定 ",(0,r.jsx)(e.strong,{children:"priority"}),"，将使用默认优先级（3）。"]})}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
查看`,(0,r.jsx)(e.a,{href:"https://docs.ntfy.sh/emojis/",rel:"noopener noreferrer",target:"_blank",children:"表情符号参考"}),"以获取受支持的表情符号短代码完整列表。"]})}),`
`,(0,r.jsxs)(e.h4,{id:"操作按钮选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作按钮选项",children:"#"}),"操作按钮选项"]}),`
`,(0,r.jsxs)(e.h5,{id:"打开网站或应用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开网站或应用",children:"#"}),"打开网站或应用"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Action type"})}),"（必需）：选择 ",(0,r.jsx)(e.strong,{children:"打开网站/应用"}),"，以便在点击或轻点按钮时打开网站或应用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Label"})}),"（必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"URL"})}),"（必需）：轻点操作时打开的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Clear"})}),"（可选）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"发送-http-请求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送-http-请求",children:"#"}),"发送 HTTP 请求"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Action type"})}),"（必需）：选择 ",(0,r.jsx)(e.strong,{children:"发送 HTTP 请求"}),"，以便在点击或轻点按钮时发送 HTTP 请求。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Label"})}),"（必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"URL"})}),"（必需）：HTTP 请求将发送到的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"HTTP method"})}),"（可选）：请求使用的 HTTP 方法，默认为 ",(0,r.jsx)(e.code,{children:"POST"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"HTTP headers"})}),"（可选）：请求中传递的 HTTP 标头（键值对）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"HTTP body"})}),"（可选）：在 HTTP 正文中发送的有效载荷。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Clear"})}),"（可选）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"发送-android-广播",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送-android-广播",children:"#"}),"发送 Android 广播"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Action type"})}),"（必需）：选择 ",(0,r.jsx)(e.strong,{children:"发送 Android 广播"}),"，以便在点击或轻点按钮时发送 Android 广播 intent。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Label"})}),"（必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Intent"})}),"（可选）：Android intent 名称。默认为 ",(0,r.jsx)(e.code,{children:"io.heckel.ntfy.USER_ACTION"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Intent extras"})}),"（可选）：Android intent 附加数据（键值对）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Clear"})}),"（可选）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"复制到剪贴板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复制到剪贴板",children:"#"}),"复制到剪贴板"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Action type"})}),"（必需）：选择 ",(0,r.jsx)(e.strong,{children:"复制到剪贴板"}),"，以便在点击或轻点按钮时将给定值复制到剪贴板。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Label"})}),"（必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Value"})}),"（必需）：要复制到剪贴板的值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Clear"})}),"（可选）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 YAML 中，此动作称为 ",(0,r.jsx)(e.code,{children:"ntfy.publish"}),"。一个基本示例如下："]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["这会向主题 ",(0,r.jsx)(e.code,{children:"mytopic"})," 发送一条内容为 ",(0,r.jsx)(e.code,{children:"triggered"})," 的通知。"]}),`
`,(0,r.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"title"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：通知消息的标题。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"message"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：您的通知消息。如果未提供值，则默认为字符串 ",(0,r.jsx)(e.code,{children:"triggered"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"markdown"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：设置为 true 以启用消息正文的 Markdown 格式。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"tags"})}),"（",(0,r.jsx)(e.code,{children:"list"}),"，可选）：为通知添加标签或表情符号。表示标签或表情符号代码的字符串列表。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"priority"})}),"（",(0,r.jsx)(e.code,{children:"integer"}),"，可选）：通知的优先级（1 = 最低，2 = 低，3 = 默认，4 = 高，5 = 最高）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"click"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：点击通知时打开的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"delay"})}),"（",(0,r.jsx)(e.code,{children:"map"}),"，可选）：设置消息发送的延迟。最小延迟为 10 秒，最大延迟为 3 天。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"attach"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：通过 URL 附加图片或其他文件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"attach_file"})}),"（",(0,r.jsx)(e.code,{children:"map"}),"，可选）：通过从本地文件、摄像头、文本转语音或图片媒体来源上传来附加图片或其他文件。选择摄像头实体（entity）时，将捕获当前视图的快照并附加到通知中。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"filename"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：附件的自定义文件名，包括文件扩展名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"email"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：转发通知的电子邮件地址。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"call"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：用于拨打电话并使用文本转语音朗读消息的电话号码。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"icon"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：将显示在通知文本旁边的图标的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"actions"})}),"（",(0,r.jsx)(e.code,{children:"list"}),"，可选）：最多可以在通知下方添加三个操作按钮（",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#action-view",children:(0,r.jsx)(e.code,{children:"view"})})}),"、",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#action-broadcast",children:(0,r.jsx)(e.code,{children:"broadcast"})})}),"、",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#action-http",children:(0,r.jsx)(e.code,{children:"http"})})})," 或 ",(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.a,{href:"#action-copy",children:(0,r.jsx)(e.code,{children:"copy"})})}),"）。当点击或轻点相应按钮时，操作将被执行。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"sequence_id"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：用于更新现有通知的消息或序列 ID，或稍后在更新、清除或删除通知时引用的序列 ID。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"yaml-中的操作按钮选项",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的操作按钮选项",children:"#"}),"YAML 中的操作按钮选项"]}),`
`,(0,r.jsxs)(e.h5,{id:"动作-view",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-view",children:"#"}),"动作 ",(0,r.jsx)(e.code,{children:"view"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"type"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：输入 ",(0,r.jsx)(e.code,{children:"view"})," 以在点击或轻点按钮时打开网站或应用。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"label"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"url"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"clear"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"动作-http",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-http",children:"#"}),"动作 ",(0,r.jsx)(e.code,{children:"http"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"type"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：输入 ",(0,r.jsx)(e.code,{children:"http"})," 以在点击或轻点按钮时发送 HTTP 请求。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"label"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"url"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：HTTP 请求将发送到的 URL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"method"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：请求使用的 HTTP 方法，默认为 ",(0,r.jsx)(e.code,{children:"POST"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"headers"})}),"（",(0,r.jsx)(e.code,{children:"map"}),"，可选）：随 HTTP 请求一起发送的附加 HTTP 标头（键值对）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"body"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：HTTP 的正文。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"clear"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"动作-broadcast",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-broadcast",children:"#"}),"动作 ",(0,r.jsx)(e.code,{children:"broadcast"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"type"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：输入 ",(0,r.jsx)(e.code,{children:"broadcast"})," 以在点击或轻点按钮时发送 Android 广播 intent。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"label"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"intent"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，可选）：触发 ",(0,r.jsx)(e.code,{children:"broadcast"})," 动作时发送的 Android intent。默认为 ",(0,r.jsx)(e.code,{children:"io.heckel.ntfy.USER_ACTION"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"extras"})}),"（",(0,r.jsx)(e.code,{children:"map"}),"，可选）：以键值对形式包含在 intent 中的附加数据。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"clear"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.h5,{id:"动作-copy",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作-copy",children:"#"}),"动作 ",(0,r.jsx)(e.code,{children:"copy"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"type"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：输入 ",(0,r.jsx)(e.code,{children:"copy"})," 以在点击或轻点按钮时将给定值复制到剪贴板。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"label"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：通知中操作按钮的标签。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"value"})}),"（",(0,r.jsx)(e.code,{children:"string"}),"，必需）：要复制到剪贴板的值。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"clear"})}),"（",(0,r.jsx)(e.code,{children:"boolean"}),"，可选，默认 ",(0,r.jsx)(e.code,{children:"false"}),"）：轻点操作按钮后清除通知。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{id:"targets"}),`
`,(0,r.jsx)(e.a,{id:"targets-of-the-action"})]}),`
`,(0,r.jsxs)(e.h2,{id:"动作的目标",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作的目标",children:"#"}),"动作的目标"]}),`
`,(0,r.jsx)(e.p,{children:"此动作需要一个目标。目标是动作的作用对象。你可以将动作指向单个 实体、设备、区域、楼层或标签，Home Assistant 将对该目标背后的每个匹配的 notify 实体 运行动作。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"实体"}),"：一个特定的 notify 实体，例如 ",(0,r.jsx)(e.code,{children:"{{ target_example }}"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备"}),"：属于某设备的所有 notify 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"区域"}),"：某个房间或区域中的所有 notify 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"楼层"}),"：某个楼层上的所有 notify 实体。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：共享某个标签的所有 notify 实体。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"你也可以在一个动作中选择不同的目标类型。例如，你可以在同一个动作中添加一个特定实体和一个区域作为目标，从而同时对两者运行动作。"}),`
`,(0,r.jsxs)(e.p,{children:["要了解 Home Assistant 会为设备、区域、楼层或标签包含哪些实体，以及它如何处理多个实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html",children:"自动化目标"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["要排除其中某些实体，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/targets/index.html#excluding-targets",children:"排除目标"}),"。例如，你可以排除某个区域中的一个 notify 实体。"]}),`
`,(0,r.jsxs)(e.h2,{id:"亲自试一试",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,r.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,r.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,r.jsxs)(e.h2,{id:"更多示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,r.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送带有摄像头快照的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送带有摄像头快照的通知",children:"#"}),"动作：发送带有摄像头快照的通知"]}),`
`,(0,r.jsx)(e.p,{children:"您可以发送带有摄像头快照的通知，例如当有人按门铃时。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Someone is at the door"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"附加本地文件"}),"：在媒体选择器中选择 Demo 摄像头（",(0,r.jsx)(e.code,{children:"camera.demo_camera"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"附件文件名"}),"：",(0,r.jsx)(e.code,{children:"camera-snapshot.jpg"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签/表情符号"}),"：",(0,r.jsx)(e.code,{children:"bellhop_bell"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"带有摄像头快照的通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    title: Someone is at the door"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    attach_file:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      media_content_id: media-source://camera/camera.demo_camera"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      media_content_type: application/vnd.apple.mpegurl"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    filename: camera-snapshot.jpg"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    tags:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - bellhop_bell"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送死人开关通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送死人开关通知",children:"#"}),"动作：发送“死人开关”通知"]}),`
`,(0,r.jsx)(e.p,{children:"此动作发送一条仅在指定延迟后才会送达的通知，充当所谓的“死人开关”（dead man's switch）。"}),`
`,(0,r.jsx)(e.p,{children:"要重置计时器（例如，在每日成功签到后），您必须再次发送该通知。这会取消之前安排的通知，并开始新的 24 小时倒计时。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Dead Man's Switch Activated"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"I haven't checked in for 24 hours. Please check on me."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息优先级"}),"：最高"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"延迟发送"}),"：",(0,r.jsx)(e.code,{children:"24:00:00"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"序列 ID"}),"：",(0,r.jsx)(e.code,{children:"dead-mans-switch-check-in"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签/表情符号"}),"：",(0,r.jsx)(e.code,{children:"warning"}),"、",(0,r.jsx)(e.code,{children:"skull"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"死人开关的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Dead Man\'s Switch Activated"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "I haven\'t checked in for 24 hours. Please check on me."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    priority: 5"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    delay:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      hours: 24"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    sequence_id: "dead-mans-switch-check-in"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    tags:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - warning"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - skull"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送打开-url-的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送打开-url-的通知",children:"#"}),"动作：发送打开 URL 的通知"]}),`
`,(0,r.jsx)(e.p,{children:"此动作发送一条带有操作按钮的通知，轻点该按钮时会打开特定 URL。例如，您可以发送一条警报，其中包含指向相关仪表盘或摄像头画面的直接链接。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"The garage door has been open for 10 minutes."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"操作按钮"}),`：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作类型"}),"：打开网站/应用"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：",(0,r.jsx)(e.code,{children:"View Garage Camera"})]}),`
`,(0,r.jsxs)(e.li,{children:["启用 ",(0,r.jsx)(e.strong,{children:"清除通知"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"URL"}),"：",(0,r.jsx)(e.code,{children:"http://homeassistant.local/lovelace/garage"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"带有打开 URL 按钮的通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "The garage door has been open for 10 minutes."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - type: view"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        label: "View Garage Camera"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        url: "http://homeassistant.local/lovelace/garage"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        clear: true"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送触发-webhook-的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送触发-webhook-的通知",children:"#"}),"动作：发送触发 webhook 的通知"]}),`
`,(0,r.jsx)(e.p,{children:"此动作发送一条可以通过 HTTP 请求触发 webhook 或其他自动化的通知。例如，您可以创建一个“派对模式”按钮，轻点该按钮时，告诉 Home Assistant 运行一个脚本。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"The party is starting!"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"操作按钮"}),`：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作类型"}),"：发送 HTTP 请求"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：",(0,r.jsx)(e.code,{children:"Start Party Mode"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"URL"}),"：",(0,r.jsx)(e.code,{children:"http://homeassistant.local/api/webhook/party-mode-webhook"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"HTTP 方法"}),"：POST"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"带有触发 webhook 按钮的通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "The party is starting!"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - type: http"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        label: "Start Party Mode"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        url: "http://homeassistant.local/api/webhook/party-mode-webhook"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        method: "POST"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送复制文本到剪贴板的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送复制文本到剪贴板的通知",children:"#"}),"动作：发送复制文本到剪贴板的通知"]}),`
`,(0,r.jsx)(e.p,{children:"此动作发送一条允许您将值复制到剪贴板的通知。这对于共享临时信息（如访客 Wi-Fi 密码或访问码）非常有用。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标题"}),"：",(0,r.jsx)(e.code,{children:"Guest Wi-Fi Password"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Here is the guest Wi-Fi password for today."})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"操作按钮"}),`：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作类型"}),"：复制到剪贴板"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：",(0,r.jsx)(e.code,{children:"Copy Password"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"值"}),"：",(0,r.jsx)(e.code,{children:"GuestPass1234!"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"带有复制到剪贴板按钮的通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    title: "Guest Wi-Fi Password"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Here is the guest Wi-Fi password for today."'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - type: copy"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        label: "Copy Password"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        value: "GuestPass1234!"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"动作发送开始睡眠追踪的通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作发送开始睡眠追踪的通知",children:"#"}),"动作：发送开始睡眠追踪的通知"]}),`
`,(0,r.jsx)(e.p,{children:"此动作发送一条可以触发 Android 广播 intent 的通知，以在 Sleep as Android 中开始睡眠追踪。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作"}),`：ntfy: 发布通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"目标"}),"：ntfy 主题"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"消息"}),"：",(0,r.jsx)(e.code,{children:"Time for bed?"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"操作按钮"}),`：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"动作类型"}),"：发送 Android 广播"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"标签"}),"：",(0,r.jsx)(e.code,{children:"Start sleep tracking"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Intent"}),"：",(0,r.jsx)(e.code,{children:"com.urbandroid.sleep.START_SLEEP_TRACK"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"带有触发 Android 广播按钮的通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: ntfy.publish"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    entity_id: notify.mytopic"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    message: "Time for bed?"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - type: broadcast"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        label: "Start sleep tracking"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        intent: "com.urbandroid.sleep.START_SLEEP_TRACK"'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,r.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,r.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,r.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,r.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,r.jsxs)(e.h2,{id:"相关动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,r.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/notify.send_message/index.html",children:"发送通知消息"}),"：向一个或多个 notify 实体发送通知消息。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/ntfy.clear/index.html",children:"关闭通知"}),"：通过将消息标记为已读来关闭 ntfy 主题中的消息。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"/home-assistant/actions/ntfy.delete/index.html",children:"删除通知"}),"：从 ntfy 主题中删除一条通知。"]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(c,{...s})}):c(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fntfy.publish.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"ui-中的选项",text:"UI 中的选项",depth:3},{id:"操作按钮选项",text:"操作按钮选项",depth:4},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"yaml-中的操作按钮选项",text:"YAML 中的操作按钮选项",depth:4},{id:"动作的目标",text:"动作的目标",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"动作发送带有摄像头快照的通知",text:"动作：发送带有摄像头快照的通知",depth:3},{id:"动作发送死人开关通知",text:"动作：发送“死人开关”通知",depth:3},{id:"动作发送打开-url-的通知",text:"动作：发送打开 URL 的通知",depth:3},{id:"动作发送触发-webhook-的通知",text:"动作：发送触发 webhook 的通知",depth:3},{id:"动作发送复制文本到剪贴板的通知",text:"动作：发送复制文本到剪贴板的通知",depth:3},{id:"动作发送开始睡眠追踪的通知",text:"动作：发送开始睡眠追踪的通知",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"发布通知",headingTitle:"发布通知",frontmatter:{title:"发布通知",action:"ntfy.publish",domain:"ntfy",description:"向 ntfy 主题发布一条通知。可选地通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",since:2025.1,related_actions:["notify.send_message","ntfy.clear","ntfy.delete"],search:!1},description:"向 ntfy 主题发布一条通知。可选地通过优先级、链接、附件、标签、表情符号等自定义消息内容和外观。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:d})}}]);