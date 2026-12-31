"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["vr"],{gU(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function d(e){let s={a:"a",br:"br",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"标准附件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#标准附件",children:"#"}),"标准附件"]}),`
`,(0,r.jsxs)(s.p,{children:["通知可以包含图像、视频或音频文件附件，与通知一起显示。请参阅",(0,r.jsx)(s.a,{href:"#supported-media-types",children:"支持的媒体表格"}),"了解各平台的支持情况。"]}),`
`,(0,r.jsxs)(s.h2,{id:"下载",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载",children:"#"}),"下载"]}),`
`,(0,r.jsx)(s.p,{children:"附件是在收到通知时下载到设备的图像、视频或音频文件，并与通知一起显示。当通知未展开时显示缩略图。当通知展开时显示完整大小的附件。"}),`
`,(0,r.jsxs)(s.p,{children:["有几个位置可以保存文件，您可以使用 ",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/integrations/camera#action-snapshot",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.code,{children:"camera.snapshot"})})," 操作保存快照。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
附件必须可从互联网访问，但不一定需要无需认证。请参阅下面的来源。`})}),`
`,(0,r.jsxs)(s.h3,{id:"media_source推荐",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#media_source推荐",children:"#"}),(0,r.jsx)(s.code,{children:"media_source"}),"（推荐）"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsxs)(s.a,{href:"https://www.home-assistant.io/integrations/media_source",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(s.code,{children:"media_source"})," 集成"]}),"的优势在于访问需要认证头（Home Assistant 会将其提供给伴侣应用）。这意味着内容不会公开可用。"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以在此集成中使用相对 URL 格式 ",(0,r.jsx)(s.code,{children:"/media/local/direct.jpg"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"info",title:"Info",children:(0,r.jsxs)(s.p,{children:[`
磁盘上存储在 `,(0,r.jsx)(s.code,{children:"/media/file.jpg"})," 的文件在通知中表示为 ",(0,r.jsx)(s.code,{children:"/media/local/file.jpg"}),"。注意路径中添加了 ",(0,r.jsx)(s.code,{children:"local"})," 部分。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"www-文件夹",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#www-文件夹",children:"#"}),(0,r.jsx)(s.code,{children:"www"})," 文件夹"]}),`
`,(0,r.jsxs)(s.p,{children:["您需要将图像存储在 Home Assistant ",(0,r.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/",rel:"noopener noreferrer",target:"_blank",children:"配置目录"}),"中的 ",(0,r.jsx)(s.code,{children:"www"})," 文件夹中。这将使图像暴露给互联网，以便您可以在通知中使用它并在任何地方接收它们。"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以在此集成中使用 URL 格式 ",(0,r.jsx)(s.code,{children:"/local/file.jpg"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"info",title:"Info",children:(0,r.jsxs)(s.p,{children:[`
磁盘上存储在 `,(0,r.jsx)(s.code,{children:"/www/file.jpg"})," 的文件在通知中表示为 ",(0,r.jsx)(s.code,{children:"/local/file.jpg"}),"。注意路径中的 ",(0,r.jsx)(s.code,{children:"local"})," 部分发生了变化。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"自动快照",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动快照",children:"#"}),"自动快照"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android 用户还可以使用 ",(0,r.jsx)(s.code,{children:"/api/camera_proxy/camera.name"}),"，其中 ",(0,r.jsx)(s.code,{children:"camera.name"})," 替换为您希望使用的摄像头实体 ID。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/apple.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," iOS 用户可以使用",(0,r.jsx)(s.a,{href:"/companion/notifications/dynamic-content.html#camera-stream",children:"动态附件中的摄像头流"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
在 3D Touch 设备上展开通知，只需用力触摸任何通知。在非 3D Touch 设备上，滑动并点击"查看"按钮。`})}),`
`,(0,r.jsxs)(s.h2,{id:"图像实体",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像实体",children:"#"}),"图像实体"]}),`
`,(0,r.jsxs)(s.p,{children:["来自图像实体的图像可以使用 ",(0,r.jsx)(s.code,{children:"/api/image_proxy/image.name"}),"，其中 ",(0,r.jsx)(s.code,{children:"image.name"})," 替换为您希望使用的图像实体实体 ID。"]}),`
`,(0,r.jsxs)(s.h2,{id:"支持的媒体类型",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的媒体类型",children:"#"}),"支持的媒体类型"]}),`
`,(0,r.jsx)(s.p,{children:"请确保您的附件符合以下标准，否则将不会显示。"}),`





























`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"附件类型"}),(0,r.jsx)(s.th,{children:"最大文件大小"}),(0,r.jsx)(s.th,{children:"允许的格式"}),(0,r.jsx)(s.th,{children:"支持的平台"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"图像"}),(0,r.jsx)(s.td,{children:"10 MB"}),(0,r.jsx)(s.td,{children:"JPEG, GIF, PNG"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android & ",(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"视频"}),(0,r.jsx)(s.td,{children:"50 MB"}),(0,r.jsx)(s.td,{children:"MPEG, MPEG2, MPEG4, AVI"}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android & ",(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"音频"}),(0,r.jsx)(s.td,{children:"5 MB"}),(0,r.jsx)(s.td,{children:"AIFF, WAV, MP3, MPEG4 Audio"}),(0,r.jsx)(s.td,{children:(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," 版本 2021.5 或更高版本将在打开内容时尝试重新下载超过大小限制的较大文件。"]}),`
`,(0,r.jsxs)(s.h2,{id:"参数",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#参数",children:"#"}),"参数"]}),`
`,(0,r.jsx)(s.p,{children:"您可以使用以下键添加附件。请参阅上面的支持媒体类型。提供的所有 URL 必须可通过互联网访问。"}),`





















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"键"}),(0,r.jsx)(s.th,{children:"示例值"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"video"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/media/local/video.mp4"}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.code,{children:"https://example.com/video.mp4"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"image"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/media/local/photo.jpg"}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.code,{children:"https://example.com/image.jpg"})]})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"audio"})}),(0,r.jsxs)(s.td,{children:[(0,r.jsx)(s.code,{children:"/media/local/audio.mp3"}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.br,{}),(0,r.jsx)(s.code,{children:"https://example.com/audio.mp3"})]})]})]})]}),`
`,(0,r.jsxs)(s.p,{children:["当存在多个值时，将按上表的顺序使用。例如，您可以指定 ",(0,r.jsx)(s.code,{children:"audio"})," 和 ",(0,r.jsx)(s.code,{children:"image"}),"，iOS 将选择音频，而 Android 将选择图像。"]}),`
`,(0,r.jsxs)(s.p,{children:[":::info ",(0,r.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}}),"   备注:"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["如果您设置了 ",(0,r.jsx)(s.a,{href:"/companion/notifications/basic.html#notification-icon",children:(0,r.jsx)(s.code,{children:"icon_url"})})," 和 ",(0,r.jsx)(s.code,{children:"image"})," 属性，则设备上只会显示图像。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果您设置了 ",(0,r.jsx)(s.code,{children:"image"})," 和 ",(0,r.jsx)(s.code,{children:"video"})," 属性，则设备上只会显示视频。"]}),`
`,(0,r.jsx)(s.li,{children:"视频将显示为从视频文件捕获的一系列帧。对于时长 < 10 秒的视频效果不佳。"}),`
`,(0,r.jsx)(s.li,{children:`GIF 仅在 Android 14+ 的通知栏中才会动画显示。
:::`}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"示例操作",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例操作",children:"#"}),"示例操作"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 通知移动应用附件"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_<your_device_id_here>"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "家里发生了一些事情！"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 绝对 URL 示例"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            image"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "https://www.home-assistant.io/images/default-social.png"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 相对 URL 示例"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            image"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/media/local/image.png"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 视频同样适用"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            video"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/media/local/video.mp4"'})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"            # 音频同样适用"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            audio"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/media/local/audio.mp3"'})]})]})})}),`
`,(0,r.jsxs)(s.h2,{id:"视觉效果示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视觉效果示例",children:"#"}),"视觉效果示例"]}),`
`,(0,r.jsx)(s.p,{children:"带有图像附件的未展开推送通知："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/companion-assets/ios/attachment.png",alt:"带有附件的未展开推送通知。"})}),`
`,(0,r.jsx)(s.p,{children:"同一通知展开后显示完整大小的图像附件："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/companion-assets/ios/expanded_attachment.png",alt:"同一通知展开后显示完整大小的附件"})}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),"专属",(0,r.jsx)(s.br,{})]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"#supported-media-types",children:"请参阅支持的媒体表格"})}),`
`,(0,r.jsx)(s.p,{children:"您可以使用以下格式自定义通知上的附件："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_<your_device_id_here>"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"   message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "家里发生了一些事情！"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"   data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"     attachment"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"       # 隐藏缩略图，仅在长按/3D触摸通知时显示"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"       hide-thumbnail"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"url"})," (",(0,r.jsx)(s.em,{children:"可选"}),"): 用作附件的内容 URL。此 URL ",(0,r.jsx)(s.em,{children:"必须"}),"可从互联网访问，或者接收设备必须与托管内容在同一网络上。这将覆盖任何 ",(0,r.jsx)(s.code,{children:"image"}),"、",(0,r.jsx)(s.code,{children:"video"})," 或 ",(0,r.jsx)(s.code,{children:"audio"})," 值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"content-type"})," (",(0,r.jsx)(s.em,{children:"可选"}),"): 默认情况下，如果提供了 ",(0,r.jsx)(s.code,{children:"url"}),"，将检查 URL 的扩展名以确定文件类型，或者从 ",(0,r.jsx)(s.code,{children:"image"}),"、",(0,r.jsx)(s.code,{children:"video"})," 和 ",(0,r.jsx)(s.code,{children:"audio"})," 键的使用中推断。如果没有扩展名/无法确定，您可以手动提供文件扩展名。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"hide-thumbnail"})," (",(0,r.jsx)(s.em,{children:"可选"}),"): 如果设置为 ",(0,r.jsx)(s.code,{children:"true"}),"，缩略图将不会显示在通知上。内容只能通过展开查看。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"lazy"})," (",(0,r.jsx)(s.em,{children:"可选"}),"): 需要 ",(0,r.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}})," v2021.5 或更高版本。如果设置为 ",(0,r.jsx)(s.code,{children:"true"}),"，附件不会立即下载，只有在查看通知时才会加载。使用此选项可避免下载明显过大的附件，但如果它们只是偶尔过大，则不应提供此键，因为应用可以同时尝试两种方式。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android 专属"]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"#supported-media-types",children:"请参阅支持的媒体表格"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.code,{children:"GIF"})," 文件类型仅在 Android 14+ 的通知栏中才会动画显示"]}),`
`]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(d,{...e})}):d(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["companion%2Fnotifications%2Fattachments.md"]={toc:[{id:"下载",text:"下载",depth:2},{id:"media_source推荐",text:"`media_source`（推荐）",depth:3},{id:"www-文件夹",text:"`www` 文件夹",depth:3},{id:"自动快照",text:"自动快照",depth:2},{id:"图像实体",text:"图像实体",depth:2},{id:"支持的媒体类型",text:"支持的媒体类型",depth:2},{id:"参数",text:"参数",depth:2},{id:"示例操作",text:"示例操作",depth:2},{id:"视觉效果示例",text:"视觉效果示例",depth:2},{id:"配置",text:"配置",depth:2}],title:"标准附件",headingTitle:"标准附件",frontmatter:{title:"标准附件",description:"通知可以包含图像、视频或音频文件附件，与通知一起显示。请参阅支持的媒体表格(supported-media-types)了解各平台的支持情况。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。",id:"notification-attachments"},description:"通知可以包含图像、视频或音频文件附件，与通知一起显示。请参阅支持的媒体表格(supported-media-types)了解各平台的支持情况。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。"},i.d(s,{},{default:a})}}]);