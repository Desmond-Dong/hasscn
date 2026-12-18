"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ex"],{EbV(e,s,r){r.N(s);var n=r.r("X1"),o=r.r("l");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...o.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"google-cloud",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-cloud",children:"#"}),"Google Cloud"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Google Cloud"})," 集成 集成允许您使用 ",(0,n.jsx)(s.a,{href:"https://cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud Platform"})," API，并将其集成到 Home Assistant 中。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Google Cloud service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_cloud",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Google Cloud"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"获取服务账号文件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取服务账号文件",children:"#"}),"获取服务账号文件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/cloud-resource-manager",rel:"noopener noreferrer",target:"_blank",children:"Cloud Resource Manager"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["点击顶部的 ",(0,n.jsx)(s.code,{children:"CREATE PROJECT"})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["输入合适的 ",(0,n.jsx)(s.code,{children:"Project name"}),"，然后点击 ",(0,n.jsx)(s.code,{children:"CREATE"})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://cloud.google.com/billing/docs/how-to/modify-project",rel:"noopener noreferrer",target:"_blank",children:"确保您的 Google Cloud Platform 项目已启用结算功能"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["通过以下链接之一或 ",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/library",rel:"noopener noreferrer",target:"_blank",children:"APIs library"})," 启用所需的 Cloud API，从下拉列表中选择您的 ",(0,n.jsx)(s.code,{children:"Project"}),"，然后点击 ",(0,n.jsx)(s.code,{children:"Continue"})," 按钮："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/flows/enableapi?apiid=texttospeech.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Text-to-speech"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/flows/enableapi?apiid=speech.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Speech-to-text"})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"设置身份验证："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["访问",(0,n.jsx)(s.a,{href:"https://console.cloud.google.com/apis/credentials/serviceaccountkey",rel:"noopener noreferrer",target:"_blank",children:"此链接"})]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"Service account"})," 列表上方的工具栏中，选择 ",(0,n.jsx)(s.code,{children:"Create service account"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.code,{children:"Service account name"})," 字段中，输入任意名称。"]}),`
`,(0,n.jsx)(s.p,{children:"如果您正在设置文本转语音（text-to-speech）："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["不要从角色（Role）列表中选择任何值。",(0,n.jsx)(s.strong,{children:"访问此服务无需任何角色"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["点击 ",(0,n.jsx)(s.code,{children:"Create"}),"。如果出现提示，警告此服务账号没有角色，您可以忽略它。"]}),`
`,(0,n.jsxs)(s.li,{children:["返回 ",(0,n.jsx)(s.code,{children:"Service account"})," 列表页面，点击您创建的服务账号以查看此服务账号的详细信息。"]}),`
`,(0,n.jsxs)(s.li,{children:["在此服务账号的详细信息视图中，选择 ",(0,n.jsx)(s.code,{children:"Keys"})," 标签页。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.code,{children:"Add Key"})," 下拉菜单中，选择 ",(0,n.jsx)(s.code,{children:"Create New Key"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.code,{children:"JSON"})," 密钥类型，然后点击 ",(0,n.jsx)(s.code,{children:"Create"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["一个 ",(0,n.jsx)(s.code,{children:"[serviceaccountname].json"})," 文件将下载到您的浏览器。"]}),`
`,(0,n.jsx)(s.li,{children:"在集成设置中提示时上传此文件。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"google-cloud-文本转语音",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-cloud-文本转语音",children:"#"}),"Google Cloud 文本转语音"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://cloud.google.com/text-to-speech/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud text-to-speech"})," 可将文本转换为",(0,n.jsx)(s.a,{href:"https://cloud.google.com/text-to-speech/docs/voices",rel:"noopener noreferrer",target:"_blank",children:"50 多种语言和变体的 380 多种声音"}),"的类人语音。它应用了语音合成领域的突破性研究和 Google 强大的神经网络，以提供高保真音频。借助这个易于使用的 API，您可以与用户创建逼真的交互，从而改变客户服务、设备交互和其他应用。"]}),`
`,(0,n.jsxs)(s.h3,{id:"定价",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定价",children:"#"}),"定价"]}),`
`,(0,n.jsxs)(s.p,{children:["Cloud text-to-speech API 按月计费，费用基于发送到该服务以合成音频的字符数。有关最新定价，请参见",(0,n.jsx)(s.a,{href:"https://cloud.google.com/text-to-speech/pricing",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"文本转语音配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#文本转语音配置",children:"#"}),"文本转语音配置"]}),`
`,(0,n.jsxs)(s.p,{children:["以下设置可以在集成选项以及 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/tts.speak/index.html",children:(0,n.jsx)(s.strong,{children:"Speak"})})," 动作的 ",(0,n.jsx)(s.strong,{children:"Options"})," 字段中进行配置。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"encoding"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "默认音频编码。有关支持的值，请参见 [Google Cloud text-to-speech API 参考](https://cloud.google.com/text-to-speech/docs/reference/rest/v1/AudioEncoding)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mp3"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"gain"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    默认音量增益，单位为分贝。支持的值范围为 `-96.0` 到 `16.0`。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    如果未设置，或设置为 0.0（dB），则以正常的原始信号幅度播放。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    值为 `-6.0`（dB）时，播放幅度约为正常原始信号幅度的一半。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    值为 `+6.0`（dB）时，播放幅度约为正常原始信号幅度的两倍。"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    我们强烈建议不要超过 `+10`（dB），因为超过该值后响度通常不会再有效提升。"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"gender"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "默认语音性别。有关支持的语音和性别，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" neutral"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"language"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "语音的默认语言，例如 `en-US`。有关支持的语言，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" en-US"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"pitch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "语音的默认音高。支持的值范围为 `-20.0` 到 `20.0`。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 0.0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"profiles"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "要应用的默认音频配置文件。有关支持的值，请参见 [Google Cloud 音频配置文件文档](https://cloud.google.com/text-to-speech/docs/audio-profiles)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" []"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"speed"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "语音的默认语速。支持的值范围为 `0.25` 到 `4.0`。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" float"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 1.0"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"text_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "默认文本类型。使用 `text` 或 `ssml`。更多信息请参见 [Google Cloud SSML 文档](https://cloud.google.com/text-to-speech/docs/ssml)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "text"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"voice"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "默认语音名称，例如 `en-US-Wavenet-F`。设置后将覆盖 `language` 和 `gender`。有关支持的语音，请参见 [Google Cloud text-to-speech 语音文档](https://cloud.google.com/text-to-speech/docs/voices)。"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,(0,n.jsxs)(s.h3,{id:"使用-chirp-3-hd-语音进行流式传输",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-chirp-3-hd-语音进行流式传输",children:"#"}),"使用 Chirp 3: HD 语音进行流式传输"]}),`
`,(0,n.jsxs)(s.p,{children:["当您使用 ",(0,n.jsx)(s.a,{href:"https://cloud.google.com/text-to-speech/docs/chirp3-hd",rel:"noopener noreferrer",target:"_blank",children:"Chirp 3: HD 语音"}),"时，Home Assistant 会以流式方式传输响应。它每次向 Google Cloud 发送一句话，并在整个响应就绪之前就开始播放音频。例如，使用语音助手时，您可以更早听到答案，尤其是当答案较长时。"]}),`
`,(0,n.jsxs)(s.p,{children:["要使用流式传输，请将 ",(0,n.jsx)(s.strong,{children:"Default voice name (overrides language and gender)"})," 设置为 Chirp 3: HD 语音，例如 ",(0,n.jsx)(s.code,{children:"en-US-Chirp3-HD-Charon"}),"。您可以更改语速，但流式传输仅适用于以下设置："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Default pitch of the voice"})," 和 ",(0,n.jsx)(s.strong,{children:"Default volume gain (in dB) of the voice"})," 为 ",(0,n.jsx)(s.code,{children:"0"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Default audio profiles"})," 为空。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Default text type"})," 为 ",(0,n.jsx)(s.code,{children:"text"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["这也适用于您在 ",(0,n.jsx)(s.strong,{children:"Speak"})," 动作中设置的选项。如果您使用其他语音或更改了这些设置之一，Home Assistant 会先生成完整音频，然后再播放。"]}),`
`,(0,n.jsxs)(s.h3,{id:"在自动化中使用-google-cloud-文本转语音",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在自动化中使用-google-cloud-文本转语音",children:"#"}),"在自动化中使用 Google Cloud 文本转语音"]}),`
`,(0,n.jsxs)(s.p,{children:["要在自动化或脚本中播放消息，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/tts.speak/index.html",children:(0,n.jsx)(s.strong,{children:"Speak"})})," 动作，并选择您的 Google Cloud 文本转语音实体作为目标。"]}),`
`,(0,n.jsx)(s.p,{children:"要从自动化或脚本中播报消息："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["打开现有的自动化或脚本，或选择 ",(0,n.jsx)(s.strong,{children:"Create automation"})," > ",(0,n.jsx)(s.strong,{children:"Create new automation"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果您正在设置新的自动化，请在 ",(0,n.jsx)(s.strong,{children:"When"})," 部分添加触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Then do"})," 部分，选择 ",(0,n.jsx)(s.strong,{children:"Add action"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择您要控制的对象。在 ",(0,n.jsx)(s.strong,{children:"By target"})," 下，选择您的 Google Cloud 文本转语音实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["在该目标显示的动作中，选择 ",(0,n.jsx)(s.strong,{children:"Speak"}),"。要使用 Google Cloud 特定的设置，请在 ",(0,n.jsx)(s.strong,{children:"Options"})," 中进行设置。有关支持的选项，请参见",(0,n.jsx)(s.a,{href:"#text-to-speech-configuration",children:"文本转语音配置"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择要在其上播放消息的 ",(0,n.jsx)(s.strong,{children:"Media player entity"}),"，设置 ",(0,n.jsx)(s.strong,{children:"Message"}),"，并根据需要设置其他选项。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果您仍在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中使用旧版 Google Cloud 文本转语音平台，请使用 ",(0,n.jsx)(s.a,{href:"/home-assistant/actions/tts.say/index.html",children:(0,n.jsx)(s.strong,{children:"Say a TTS message"})})," 动作。在 YAML 中，旧版 Google Cloud 动作为 ",(0,n.jsx)(s.code,{children:"tts.google_cloud_say"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"google-cloud-语音转文本",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-cloud-语音转文本",children:"#"}),"Google Cloud 语音转文本"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://cloud.google.com/speech-to-text",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud speech-to-text"})," 可将音频转换为文本转录，支持 ",(0,n.jsx)(s.a,{href:"https://cloud.google.com/speech-to-text/docs/speech-to-text-supported-languages",rel:"noopener noreferrer",target:"_blank",children:"125 种语言和变体"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"定价-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#定价-1",children:"#"}),"定价"]}),`
`,(0,n.jsxs)(s.p,{children:["Speech-to-text 按每月该服务成功处理的音频量计费，以一秒为增量计算。有关最新定价，请参见",(0,n.jsx)(s.a,{href:"https://cloud.google.com/speech-to-text/pricing",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"中的 Speech-to-text v1 API。"]}),`
`,(0,n.jsxs)(s.h3,{id:"语音转文本配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#语音转文本配置",children:"#"}),"语音转文本配置"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"stt_model"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"[此处](https://cloud.google.com/speech-to-text/docs/transcription-model)列出的转录模型之一。默认为 `latest_short`，因为这是推荐的模型。如果您收到：`400 Invalid recognition 'config': The requested model is currently not supported for language : <language code>`，请尝试将其更改为旧版的 `command_and_search`。\""})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})})]})}function i(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...o.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}i.__RSPRESS_PAGE_META={},i.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_cloud.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"获取服务账号文件",text:"获取服务账号文件",depth:2},{id:"google-cloud-文本转语音",text:"Google Cloud 文本转语音",depth:2},{id:"定价",text:"定价",depth:3},{id:"文本转语音配置",text:"文本转语音配置",depth:3},{id:"使用-chirp-3-hd-语音进行流式传输",text:"使用 Chirp 3: HD 语音进行流式传输",depth:3},{id:"在自动化中使用-google-cloud-文本转语音",text:"在自动化中使用 Google Cloud 文本转语音",depth:3},{id:"google-cloud-语音转文本",text:"Google Cloud 语音转文本",depth:2},{id:"定价-1",text:"定价",depth:3},{id:"语音转文本配置",text:"语音转文本配置",depth:3}],title:"Google Cloud",headingTitle:"Google Cloud",frontmatter:{title:"Google Cloud",ha_release:.95,ha_domain:"google_cloud",ha_integration_type:"service",ha_category:["Speech"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@lufton","@tronikos"],ha_platforms:["stt","tts"],description:"Google Cloud Platform 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Google Cloud Platform 集成。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:i})}}]);