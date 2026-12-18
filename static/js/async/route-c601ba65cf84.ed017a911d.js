"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["o2"],{sH(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),l=r.r("A");function c(e){let s={a:"a",br:"br",code:"code",em:"em",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(s.p,{children:"Amazon Alexa 提供智能家居 API，可用于实现更丰富的家庭自动化控制，且无需用户说出技能名称，例如："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:"“Alexa，关灯。”"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:"“Alexa，将恒温器设为制冷。”"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:"“Alexa，车库门开着吗？”"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["配置起来需要花费相当多的精力。你的 Home Assistant 实例必须可从互联网访问，并且你需要创建 Amazon Developer 账户和 Amazon Web Services (AWS) 账户。更简单的解决方案是使用 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/cloud/index.html",children:"Home Assistant Link"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"/integrations/emulated_hue/",children:"Emulated Hue 集成"})," 提供了一种更简单的替代方案，可使用诸如 ",(0,i.jsx)(s.em,{children:"“Alexa，打开厨房灯”"})," 这样的语音指令。不过，它有一些限制，因为所有内容看起来都像一个灯泡。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
使用 `,(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"}),`，你可以通过几次简单点击将 Home Assistant 实例连接到 Amazon Alexa。使用 Home Assistant Link，你不必处理动态 DNS、SSL 证书或打开路由器端口。只需通过用户界面登录，即可建立与云的安全连接。Home Assistant Link 在 30 天免费试用后需要付费订阅。
`,(0,i.jsx)(s.br,{}),`
`,(0,i.jsx)(s.br,{}),`
对于 Home Assistant Link 用户，可在`,(0,i.jsx)(s.a,{href:"https://www.nabucasa.com/config/amazon_alexa/",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"找到文档。"]})}),`
`,(0,i.jsx)(s.p,{children:"将 Amazon Alexa 智能家居技能与 Home Assistant 集成的步骤："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#requirements",children:"需求"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#create-an-amazon-alexa-smart-home-skill",children:"创建 Amazon Alexa 智能家居技能"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#create-an-aws-lambda-function",children:"创建 AWS Lambda 函数"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#create-an-iam-role-for-lambda",children:"为 Lambda 创建 IAM 角色"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#add-code-to-the-lambda-function",children:"向 Lambda 函数添加代码"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#test-the-lambda-function",children:"测试 Lambda 函数"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#configure-the-smart-home-service-endpoint",children:"配置智能家居服务端点"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#account-linking",children:"账户关联"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#alexa-smart-home-integration-configuration",children:"Alexa 智能家居集成配置"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#supported-platforms",children:"支持的平台"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#alarm-control-panel",children:"警报控制面板"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#arming",children:"布防"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#disarming",children:"撤防"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#alert-automation-group",children:"警报、自动化、组"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#binary-sensor",children:"二进制传感器"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#routines",children:"例程"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#button-input-button",children:"按钮、输入按钮"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#routines-1",children:"例程"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#doorbell-announcement-with-binary_sensor",children:"使用 binary_sensor 的门铃播报"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#presence-detection-with-binary-sensor",children:"使用二进制传感器进行存在检测"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#camera",children:"摄像头"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#webrtc-live-view",children:"WebRTC 实时查看"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#climate",children:"气候"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#set-thermostat-temperature",children:"设置恒温器温度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#thermostat-mode",children:"恒温器模式"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#cover",children:"遮盖"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#opencloseraiselower",children:"打开/关闭/升起/降下"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#set-cover-position",children:"设置遮盖位置"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#set-cover-tilt",children:"设置遮盖倾斜"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#stop-the-covers-operation",children:"停止遮盖操作"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#garage-doors",children:"车库门"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#event-entities",children:"事件实体"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#doorbell-events",children:"门铃事件"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#fan",children:"风扇"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#fan-speed",children:"风扇速度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#fan-preset-mode",children:"风扇预设模式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#fan-direction",children:"风扇方向"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#fan-oscillation",children:"风扇摆动"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#humidifier",children:"加湿器"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#humidifier-target-humidity",children:"加湿器目标湿度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#humidifier-mode",children:"加湿器模式"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#image-processing",children:"图像处理"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#presence-detection-notification",children:"存在检测通知"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#input-number-and-number",children:"输入数字和数字"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#light",children:"灯"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#brightness",children:"亮度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#color-temperature",children:"色温"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#color",children:"颜色"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#lock",children:"锁"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#unlocking",children:"解锁"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#media-player",children:"媒体播放器"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#change-channel",children:"切换频道"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#speaker-volume",children:"扬声器音量"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#equalizer-mode",children:"均衡器模式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#inputs",children:"输入源"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#playback-state",children:"播放状态"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#remote",children:"遥控"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#scene",children:"场景"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#script",children:"脚本"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#sensor",children:"传感器"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#switch-input-boolean",children:"开关、输入布尔值"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#routines-2",children:"例程"})}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#timer",children:"计时器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#vacuum",children:"吸尘器"})}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#valve",children:"阀门"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#openclose",children:"打开/关闭"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#set-valve-position",children:"设置阀门位置"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#stop-the-valve",children:"停止阀门"})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.a,{href:"#water-heater",children:"热水器"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#set-target-temperature",children:"设置目标温度"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#operation-mode",children:"运行模式"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"#debugging",children:"调试"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"需求",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#需求",children:"#"}),"需求"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Alexa 智能家居 API 要求你的 Home Assistant 实例可通过互联网使用 SSL/TLS 证书在端口 443 上通过 HTTPS 访问。自签名证书将无法使用，但公共受信任证书或由 ",(0,i.jsx)(s.a,{href:"https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport",rel:"noopener noreferrer",target:"_blank",children:"Amazon 认可的证书颁发机构"})," 签名的证书应该可以使用。阅读 ",(0,i.jsx)(s.a,{href:"/home-assistant/blog/2015-12-13-setup-encryption-using-lets-encrypt/index.html",children:"我们的博客"})," 了解更多关于如何为 Home Assistant 设置加密的信息。运行 Home Assistant 时，使用 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/addons/duckdns/",rel:"noopener noreferrer",target:"_blank",children:"Duck DNS"})," 加载项是最简单的方法。"]}),`
`,(0,i.jsxs)(s.li,{children:["Amazon Developer 账户。在",(0,i.jsx)(s.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"注册。"]}),`
`,(0,i.jsxs)(s.li,{children:["需要 ",(0,i.jsx)(s.a,{href:"https://aws.amazon.com/free/",rel:"noopener noreferrer",target:"_blank",children:"Amazon Web Services (AWS)"})," 账户来托管 Alexa 智能家居技能的 Lambda 函数。",(0,i.jsx)(s.a,{href:"https://aws.amazon.com/lambda/pricing/",rel:"noopener noreferrer",target:"_blank",children:"AWS Lambda"})," 每月最多 100 万次请求和 1GB 出站数据传输可免费使用。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"创建-amazon-alexa-智能家居技能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-amazon-alexa-智能家居技能",children:"#"}),"创建 Amazon Alexa 智能家居技能"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/alexa/console/ask",rel:"noopener noreferrer",target:"_blank",children:"Alexa 开发者控制台"}),"，你可以在登录页面创建免费账户。请注意，此账户",(0,i.jsx)(s.em,{children:"必须"}),"使用你在 Alexa 设备和应用上使用的同一 Amazon 账户创建。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果你还不在 ",(0,i.jsx)(s.code,{children:"Alexa Skills"})," 页面，请转到该页面，然后单击 ",(0,i.jsx)(s.code,{children:"Create Skill"})," 按钮开始此过程。"]}),`
`,(0,i.jsxs)(s.li,{children:["按你的喜好输入 ",(0,i.jsx)(s.code,{children:"Skill name"}),"，然后选择技能的 ",(0,i.jsx)(s.code,{children:"Default language"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.code,{children:"Smart Home"})," 和 ",(0,i.jsx)(s.code,{children:"Provision your own"}),"，然后单击右上角的 ",(0,i.jsx)(s.code,{children:"Create skill"})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/alexa/create_a_new_skill.png",alt:"Screenshot: Create Smart Home skill"}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在下一个屏幕中，确保在 ",(0,i.jsx)(s.code,{children:"Payload version"})," 中选择了 ",(0,i.jsx)(s.em,{children:"v3"}),"，并记下你的 ",(0,i.jsx)(s.code,{children:"Skill ID"})]}),`
`,(0,i.jsx)(s.li,{children:"现在，你已经创建了一个智能家居技能骨架。在下一步中，我们将进行一些“真正的”开发工作。请保持 Alexa 开发者控制台打开，我们稍后需要更改技能配置。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"创建-aws-lambda-函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-aws-lambda-函数",children:"#"}),"创建 AWS Lambda 函数"]}),`
`,(0,i.jsx)(s.p,{children:"我们将编写一小段代码，作为 AWS Lambda 函数托管，用于将来自 Alexa 智能家居技能的请求重定向到你的 Home Assistant 实例，然后 Home Assistant 中的 Alexa 集成将处理该请求并发送回响应。随后，Lambda 函数会将响应送回 Alexa 智能家居技能。"}),`
`,(0,i.jsxs)(s.p,{children:["好的，我们开始吧。你首先需要登录 ",(0,i.jsx)(s.a,{href:"https://console.aws.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"AWS 控制台"}),"，如果你还没有 AWS 账户，可以在",(0,i.jsx)(s.a,{href:"https://aws.amazon.com/free/",rel:"noopener noreferrer",target:"_blank",children:"此处"}),"创建一个新用户，并享受 12 个月免费套餐权益。如果你的账户已经超过前 12 个月，也无需担心费用，因为 AWS 每月为所有用户免费提供最多 100 万次 Lambda 请求、1GB 出站数据以及所有入站数据。有关更多详细信息，请参阅 ",(0,i.jsx)(s.a,{href:"https://aws.amazon.com/lambda/pricing/",rel:"noopener noreferrer",target:"_blank",children:"Lambda 定价"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"为-lambda-创建-iam-角色",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-lambda-创建-iam-角色",children:"#"}),"为 Lambda 创建 IAM 角色"]}),`
`,(0,i.jsxs)(s.p,{children:["登录 ",(0,i.jsx)(s.a,{href:"https://console.aws.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"AWS 控制台"})," 后，你需要做的第一件事是创建一个用于 Lambda 执行的 IAM 角色。AWS 有非常严格的访问控制，因此你必须专门定义并分配所需的权限。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["单击顶部导航栏中的 ",(0,i.jsx)(s.code,{children:"Services"}),"，展开菜单以显示所有 AWS 服务，然后在 ",(0,i.jsx)(s.code,{children:"Security, Identity, & Compliance"})," 部分下单击 ",(0,i.jsx)(s.code,{children:"IAM"})," 以导航到 IAM 控制台。或者你可以使用此",(0,i.jsx)(s.a,{href:"https://console.aws.amazon.com/iam/home",rel:"noopener noreferrer",target:"_blank",children:"链接"})]}),`
`,(0,i.jsxs)(s.li,{children:["在左侧面板中单击 ",(0,i.jsx)(s.code,{children:"Roles"}),"，然后单击 ",(0,i.jsx)(s.code,{children:"Create role"}),"，在向导的第一页中选择 ",(0,i.jsx)(s.code,{children:"AWS Service"})," -> ",(0,i.jsx)(s.code,{children:"Lambda"}),"，然后单击 ",(0,i.jsx)(s.code,{children:"Next: Permissions"})]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.code,{children:"AWSLambdaBasicExecutionRole"})," 策略，然后单击 ",(0,i.jsx)(s.code,{children:"Next: Tags"}),"。（提示：你可以使用搜索框筛选策略）"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/alexa/create_iam_role_attach_permission.png",alt:"Screenshot: Attach permission policy to IAM role"}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["为你的新角色指定一个名称，例如 ",(0,i.jsx)(s.code,{children:"AWSLambdaBasicExecutionRole-SmartHome"}),"，然后单击页面底部的 ",(0,i.jsx)(s.code,{children:"Create role"})," 按钮。现在你应该能在角色列表中找到你的新角色。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"向-lambda-函数添加代码",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向-lambda-函数添加代码",children:"#"}),"向 Lambda 函数添加代码"]}),`
`,(0,i.jsx)(s.p,{children:"接下来，你需要创建一个 Lambda 函数。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["单击顶部导航栏中的 ",(0,i.jsx)(s.code,{children:"Services"}),"，展开菜单以显示所有 AWS 服务，然后在 ",(0,i.jsx)(s.code,{children:"Compute"})," 部分下单击 ",(0,i.jsx)(s.code,{children:"Lambda"})," 以导航到 Lambda 控制台。或者你可以使用此",(0,i.jsx)(s.a,{href:"https://console.aws.amazon.com/lambda/home",rel:"noopener noreferrer",target:"_blank",children:"链接"}),`
`,(0,i.jsx)(s.strong,{children:"重要 - Alexa 技能仅在特定的 AWS 区域受支持。"})," 你当前的服务器位置将显示在右上角（例如，Ohio）。请根据你的 Amazon 账户的区域设置（而不是你的实际物理位置），从下面的列表中选择一个可用服务器（",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/en-US/docs/alexa/smarthome/develop-smart-home-skills-in-multiple-languages.html#deploy",rel:"noopener noreferrer",target:"_blank",children:"参考"}),"）。",(0,i.jsx)(s.strong,{children:"在其他区域创建的 Alexa Lambda 函数将无法正常工作，并可能阻止账户关联！例如，如果你的区域设置为英语（美国）且你住在加利福尼亚，则必须使用 US East (N.Virginia)，而不是 US West (Oregon)。虽然设置过程会在区域不正确的情况下完成，但技能将无法运行，并且不会有明确的错误消息说明原因。"})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"US East (N.Virginia)"})," 区域，用于英语（美国）、英语（加拿大）或葡萄牙语（巴西）技能"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"EU (Ireland)"})," 区域，用于英语（英国）、英语（印度）、德语（德国）、西班牙语（西班牙）或法语（法国）技能"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"US West (Oregon)"})," 区域，用于日语和英语（澳大利亚）技能。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["在左侧导航栏中单击 ",(0,i.jsx)(s.code,{children:"Functions"}),"，以显示你的 Lambda 函数列表。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["单击 ",(0,i.jsx)(s.code,{children:"Create function"}),"，选择 ",(0,i.jsx)(s.code,{children:"Author from scratch"}),"，然后输入 ",(0,i.jsx)(s.code,{children:"Function name"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["选择 ",(0,i.jsx)(s.code,{children:"Python 3.x"})," 作为 ",(0,i.jsx)(s.code,{children:"Runtime"}),"（选择可用的最新 Python 3 版本）。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["可选：选择 ",(0,i.jsx)(s.code,{children:"arm64"})," 作为 ",(0,i.jsx)(s.code,{children:"Architecture"}),"（性能略好）。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["展开 ",(0,i.jsx)(s.code,{children:"Change default execution role"})," 下拉菜单，并确保选择 ",(0,i.jsx)(s.em,{children:"Use an existing role"})," 作为 ",(0,i.jsx)(s.code,{children:"Execution role"}),"，然后从 ",(0,i.jsx)(s.code,{children:"Existing role"})," 列表中选择你刚刚创建的角色。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["单击 ",(0,i.jsx)(s.code,{children:"Create function"}),"，然后你可以配置 Lambda 函数的详细信息。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["展开 ",(0,i.jsx)(s.code,{children:"Function overview"}),"（如果尚未展开），然后单击面板左侧的 ",(0,i.jsx)(s.code,{children:"+ Add trigger"}),"，接着从下拉列表中单击 ",(0,i.jsx)(s.code,{children:"Alexa Smart Home"}),"，为你的 Lambda 函数添加 Alexa 智能家居触发器。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["然后系统会提示你输入上一步创建的技能中的 ",(0,i.jsx)(s.code,{children:"Skill ID"}),"。（提示：你可能需要切换回 Alexa 开发者控制台来复制 ",(0,i.jsx)(s.code,{children:"Skill ID"}),"。）然后单击 ",(0,i.jsx)(s.code,{children:"Add"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["向下滚动到 ",(0,i.jsx)(s.code,{children:"Code source"}),"，然后，如果尚未打开 ",(0,i.jsx)(s.code,{children:"lambda_function.py"}),"，请打开它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["清除示例代码，并复制以下位置的 Python 脚本：",(0,i.jsx)(s.a,{href:"https://gist.github.com/matt2005/744b5ef548cc13d88d0569eea65f5e5b",rel:"noopener noreferrer",target:"_blank",children:"https://gist.github.com/matt2005/744b5ef548cc13d88d0569eea65f5e5b"}),"（已修改代码以支持 Alexa 的主动模式，详情见下文）"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["单击 ",(0,i.jsx)(s.code,{children:"Deploy"})," 按钮以发布更新后的代码。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["导航到 ",(0,i.jsx)(s.code,{children:"Configuration"})," 选项卡，然后选择 ",(0,i.jsx)(s.code,{children:"Environment variables"}),"。你需要添加 1 个环境变量，如有需要，还可添加 3 个可选变量。方法是选择 ",(0,i.jsx)(s.code,{children:"Edit"}),"，然后添加以下内容："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"（必需）"})," Key = BASE_URL，Value = 你的 Home Assistant 实例的可通过互联网访问的 URL。",(0,i.jsxs)(s.em,{children:["不要包含末尾的 ",(0,i.jsx)(s.code,{children:"/"})]}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"（可选）"})," Key = NOT_VERIFY_SSL，Value = ",(0,i.jsx)(s.em,{children:"True"}),"。你可以将其设置为 ",(0,i.jsx)(s.em,{children:"True"})," 以忽略 SSL 问题，例如，如果你没有有效的 SSL 证书或你正在使用自签名证书。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"（可选）"})," Key = DEBUG，Value = ",(0,i.jsx)(s.em,{children:"True"}),"。设置此变量以记录调试消息并允许使用 LONG_LIVED_ACCESS_TOKEN"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"（可选，不推荐）"})," Key = LONG_LIVED_ACCESS_TOKEN，Value = 你的 Home Assistant 长期访问令牌。为避免使用长期访问令牌，你将在后续步骤中将 Alexa 智能家居技能与你的 Home Assistant 用户账户关联，这意味着你不需要在此处添加它。但是，你从登录流程获得的访问令牌仅有效 30 分钟。你将很难在测试数据中使用该访问令牌测试 Lambda 函数。因此，为了方便起见，你可以从测试数据中移除访问令牌，",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens",rel:"noopener noreferrer",target:"_blank",children:"生成长期访问令牌"})," 并放在此处，然后该函数将回退为从环境变量读取令牌。（提示：你未为环境变量启用安全存储，因此保存在此处的令牌并不那么安全。你只应将其用于调试和测试目的。完成调试后，应移除并删除长期访问令牌。）"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/alexa/lambda_function_env_var.png",alt:"Screenshot: Environment variables in Lambda function"}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["现在单击右下角的 ",(0,i.jsx)(s.code,{children:"Save"})," 按钮。"]}),`
`,(0,i.jsx)(s.li,{children:"接下来，你需要复制页面顶部显示的 ARN，它是此 Lambda 函数的标识。稍后继续配置 Alexa 智能家居技能时，你将需要此 ARN。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"测试-lambda-函数",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试-lambda-函数",children:"#"}),"测试 Lambda 函数"]}),`
`,(0,i.jsxs)(s.p,{children:["现在，你已经创建了 Lambda 函数，但在测试它之前，你必须设置 Home Assistant 配置的必要部分。将以下最小配置放入你的 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 文件中。它会将所有受支持的设备和自动化暴露给 Alexa。强烈建议查看",(0,i.jsx)(s.a,{href:"#alexa-smart-home-integration-configuration",children:"配置部分"}),"并设置对暴露哪些设备和实体的控制。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 重启后，返回 ",(0,i.jsx)(s.code,{children:"AWS Lambda Console"}),"，你将进行一些测试。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["导航到 ",(0,i.jsx)(s.code,{children:"Test"})," 选项卡，然后选择 ",(0,i.jsx)(s.code,{children:"Create new event"})]}),`
`,(0,i.jsxs)(s.li,{children:["为你的事件命名，例如 ",(0,i.jsx)(s.code,{children:"Discovery"})]}),`
`,(0,i.jsxs)(s.li,{children:["将以下数据输入名为 ",(0,i.jsx)(s.code,{children:"Event JSON"})," 的代码框中："]}),`
`]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "directive"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "header"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "namespace"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alexa.Discovery"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Discover"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "payloadVersion"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "3"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "messageId"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "1bd5d003-31b9-476f-ad03-71d471922820"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "payload"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "scope"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'        "type"'}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "BearerToken"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      }"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["单击右上角的 ",(0,i.jsx)(s.code,{children:"Create"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["此测试事件是一个 ",(0,i.jsx)(s.code,{children:"Discovery"})," 指令，你的 Home Assistant 实例将响应一个 Alexa 可与之交互的设备列表。由于此测试数据在 ",(0,i.jsx)(s.code,{children:"payload.scope"})," 中缺少 ",(0,i.jsx)(s.code,{children:"token"}),"，并且你的 Lambda 函数将从环境变量中读取 ",(0,i.jsx)(s.code,{children:"LONG_LIVED_ACCESS_TOKEN"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["单击 ",(0,i.jsx)(s.code,{children:"Test"})," 按钮。如果你未设置 ",(0,i.jsx)(s.code,{children:"LONG_LIVED_ACCESS_TOKEN"}),"，或者未启用 ",(0,i.jsx)(s.code,{children:"DEBUG"}),"，你将获得 ",(0,i.jsx)(s.code,{children:"INVALID_AUTHORIZATION_CREDENTIAL"})," 响应作为执行结果。"]}),`
`,(0,i.jsxs)(s.p,{children:["你可以登录你的 Home Assistant，并",(0,i.jsx)(s.a,{href:"https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens",rel:"noopener noreferrer",target:"_blank",children:"生成长期访问令牌"}),"。在将长期访问令牌输入环境变量 ",(0,i.jsx)(s.code,{children:"LONG_LIVED_ACCESS_TOKEN"})," 并将 ",(0,i.jsx)(s.code,{children:"DEBUG"})," 环境变量设置为 ",(0,i.jsx)(s.code,{children:"True"})," 后，别忘了在再次 ",(0,i.jsx)(s.code,{children:"Test"})," 之前单击 ",(0,i.jsx)(s.code,{children:"Save"})," 按钮。"]}),`
`,(0,i.jsx)(s.p,{children:"这一次，你将在响应中获得设备列表。🎉"}),`
`,(0,i.jsxs)(s.h2,{id:"配置智能家居服务端点",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置智能家居服务端点",children:"#"}),"配置智能家居服务端点"]}),`
`,(0,i.jsxs)(s.p,{children:["现在删除长期访问令牌（如果需要），复制 Lambda 函数的 ARN，然后返回 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/alexa/console/ask",rel:"noopener noreferrer",target:"_blank",children:"Alexa Developer Console"}),"。你将完成智能家居（Smart Home）技能的配置。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["返回 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/alexa/console/ask",rel:"noopener noreferrer",target:"_blank",children:"Alexa Developer Console"}),"，如果不在 ",(0,i.jsx)(s.code,{children:"Alexa Skills"})," 页面，请前往该页面。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到你刚创建的技能，点击 ",(0,i.jsx)(s.code,{children:"Actions"})," 列中的 ",(0,i.jsx)(s.code,{children:"Edit"})," 链接。"]}),`
`,(0,i.jsxs)(s.li,{children:["在构建页面左侧导航栏中点击 ",(0,i.jsx)(s.code,{children:"SMART HOME"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.code,{children:"2. Smart Home service endpoint"})," 下的 ",(0,i.jsx)(s.code,{children:"Default endpoint"})," 中填入你从 Lambda 函数配置中复制的 ",(0,i.jsx)(s.code,{children:"ARN"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"账户关联",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#账户关联",children:"#"}),"账户关联"]}),`
`,(0,i.jsx)(s.p,{children:"Alexa 需要将你的 Amazon 账户与你的 Home Assistant 账户关联。这样 Home Assistant 才能确保只有经过身份验证的 Alexa 请求才能访问你家中的设备。要关联账户，你必须确保你的 Home Assistant 可以从互联网访问。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["返回 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/alexa/console/ask",rel:"noopener noreferrer",target:"_blank",children:"Alexa Developer Console"}),"，如果不在 ",(0,i.jsx)(s.code,{children:"Alexa Skills"})," 页面，请前往该页面。"]}),`
`,(0,i.jsxs)(s.li,{children:["找到你刚创建的技能，点击 ",(0,i.jsx)(s.code,{children:"Actions"})," 列中的 ",(0,i.jsx)(s.code,{children:"Edit"})," 链接。"]}),`
`,(0,i.jsxs)(s.li,{children:["在构建页面左侧导航栏中点击 ",(0,i.jsx)(s.code,{children:"ACCOUNT LINKING"})]}),`
`,(0,i.jsx)(s.li,{children:'不要打开"Allow users to link their account to your skill from within your application or website"开关。这会要求一个重定向 URI（Redirect URI），而这无法工作。'}),`
`,(0,i.jsxs)(s.li,{children:["输入所有要求的信息。假设你的 Home Assistant 可以通过 ",(0,i.jsx)(s.code,{children:"https://[YOUR HOME ASSISTANT URL][:PORT]"})," 访问，其中 ",(0,i.jsx)(s.code,{children:"PORT"})," 是 TCP 端口。如果端口是 ",(0,i.jsx)(s.code,{children:"443"}),`，则可以省略。对于 Alexa 账户关联，默认使用标准端口 443。如有需要，请使用防火墙进行转发：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Authorization URI"}),"：",(0,i.jsx)(s.code,{children:"https://[YOUR HOME ASSISTANT URL][:PORT]/auth/authorize"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Access Token URI"}),"：",(0,i.jsx)(s.code,{children:"https://[YOUR HOME ASSISTANT URL][:PORT]/auth/token"})]}),`
`,(0,i.jsx)(s.p,{children:"虽然可以使用其他端口，但最好使用端口 443，在这种情况下请确保你的防火墙/代理通过端口 443 进行转发。"}),`
`,(0,i.jsxs)(s.p,{children:["有关账户关联的要求，请阅读 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/en-US/docs/alexa/account-linking/requirements-account-linking.html",rel:"noopener noreferrer",target:"_blank",children:"Alexa 开发者文档"}),"中的更多内容。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
不过，尽管 Alexa 文档中有免责声明，`,(0,i.jsx)(s.a,{href:"https://letsencrypt.org/",rel:"noopener noreferrer",target:"_blank",children:"Let's Encrypt"})," 证书仍然是被接受的。"]})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
你必须使用有效/受信任的 SSL 证书，账户关联才能正常工作。
自签名证书无法使用，但你可以使用免费的 Let's Encrypt 证书。`})}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Client ID"}),"："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果你位于美国或巴西，使用 ",(0,i.jsx)(s.code,{children:"https://pitangui.amazon.com/"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果你位于欧洲，使用 ",(0,i.jsx)(s.code,{children:"https://layla.amazon.com/"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["如果你位于日本和澳大利亚，使用 ",(0,i.jsx)(s.code,{children:"https://alexa.amazon.co.jp/"}),"（尚未验证）"]}),`
`,(0,i.jsx)(s.p,{children:"这里的末尾斜杠很重要。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Client Secret"}),"：随意输入任何内容，Home Assistant 不会检查此字段"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Your Authentication Scheme"}),"：确保你选择了 ",(0,i.jsx)(s.em,{children:"Credentials in request body"}),"。Home Assistant 不支持 ",(0,i.jsx)(s.em,{children:"HTTP Basic"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"Scope"}),"：点击 ",(0,i.jsx)(s.code,{children:"+ Add scope"})," 并输入 ",(0,i.jsx)(s.code,{children:"smart_home"}),"，Home Assistant 目前尚未使用它，将来当我们允许更细粒度的访问控制时可能会使用。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["你可以将 ",(0,i.jsx)(s.code,{children:"Domain List"})," 和 ",(0,i.jsx)(s.code,{children:"Default Access Token Expiration Time"})," 留空。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
  `,(0,i.jsx)(s.img,{src:"/home-assistant/images/integrations/alexa/account_linking.png",alt:"Screenshot: Account Linking"}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["点击右上角的 ",(0,i.jsx)(s.code,{children:"Save"})," 按钮。"]}),`
`,(0,i.jsxs)(s.li,{children:[`接下来，你将使用 Alexa 手机应用来关联你的账户。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["在 Alexa 应用中，前往 ",(0,i.jsx)(s.code,{children:"More"})," -> ",(0,i.jsx)(s.code,{children:"Skills & Games"})," -> ",(0,i.jsx)(s.code,{children:"Your Skills"})," -> ",(0,i.jsx)(s.code,{children:"Dev"})]}),`
`,(0,i.jsx)(s.li,{children:"点击你刚创建的智能家居技能。"}),`
`,(0,i.jsxs)(s.li,{children:["点击 ",(0,i.jsx)(s.code,{children:"Enable to use"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"将打开一个新窗口，引导你进入 Home Assistant 的登录页面。"}),`
`,(0,i.jsx)(s.li,{children:"成功登录后，你将被重定向回 Alexa 应用。"}),`
`,(0,i.jsx)(s.li,{children:"Alexa 现在应该会自动开始发现你的设备！这会通过实体设备上的蓝色圆环显示"}),`
`,(0,i.jsxs)(s.li,{children:["如果没有，请让 Alexa ",(0,i.jsx)(s.code,{children:"Discover Devices"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["现在，你可以通过 Echo 或 Alexa 应用向 Alexa 发出指令：",(0,i.jsx)(s.em,{children:'"Alexa, turn on bedroom light"'})," 🎉"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"alexa-smart-home-集成配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexa-smart-home-集成配置",children:"#"}),"Alexa Smart Home 集成配置"]}),`
`,(0,i.jsx)(s.p,{children:"配置示例："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    locale"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" en-US"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    endpoint"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://api.amazonalexa.com/v3/events"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    client_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_SKILL_CLIENT_ID"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    client_secret"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YOUR_SKILL_CLIENT_SECRET"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_left"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_motion"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      exclude_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.outside"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      light.kitchen"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Custom Name for Alexa"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The light in the kitchen"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      switch.stairs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        display_categories"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LIGHT"})]})]})})}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alexa 配置"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alexa Smart Home 配置"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        locale"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 你的 Alexa 设备所使用的区域设置。支持的区域设置有 `de-DE`、`en-AU`、`en-CA`、`en-GB`、`en-IN`、`en-US`、`es-ES`、`es-MX`、`es-US`、`fr-CA`、`fr-FR`、`hi-IN`、`it-IT`、`ja-JP`、`nl-NL` 和 `pt-BR`。更多信息请参见 [Alexa Locale](#alexa-locale)。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" en-US"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        endpoint"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"            要启用主动事件（proactive events），你需要向 Alexa 事件网关发送消息，请将其发送到与你的智能家居技能地理可用区域相匹配的事件端点。以下是端点列表及其覆盖的区域。更多信息请参见 [Proactive Events](#proactive-events)。"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             - 北美：`https://api.amazonalexa.com/v3/events`"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             - 欧洲：`https://api.eu.amazonalexa.com/v3/events`"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"             - 远东：`https://api.fe.amazonalexa.com/v3/events`"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        client_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 更多信息请参见 [Proactive Events](#proactive-events)。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        client_secret"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 更多信息请参见 [Proactive Events](#proactive-events)。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 为 Alexa 过滤域和实体。（[配置过滤器](#configure-filter)）"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的域列表（例如 `light`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            exclude_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的域列表（例如 `light`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有匹配所列模式的实体（例如 `binary_sensor.*_motion`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            exclude_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 排除所有匹配所列模式的实体（例如 `binary_sensor.*_motion`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            include_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如 `light.attic`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"            exclude_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的实体列表（例如 `light.attic`）。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 特定实体的配置。所有下级键为对应的实体 ID 或域，例如 `alarm_control_panel.woowoo`。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"            '`<ENTITY_ID>`'"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 特定实体的附加选项。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"              keys"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在 Amazon Alexa 应用中显示的实体名称。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 在 Amazon Alexa 应用中显示的实体描述。"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                display_categories"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"                    每个实体在 Alexa 应用中显示的类别和图标。每个类别之间用逗号分隔。第一个类别为主要类别。例如 `MUSIC_SYSTEM,STREAMING_DEVICE,SPEAKER`。可用类别列表请参见 [Alexa Display Categories](#alexa-display-categories)。"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  required"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"                  type"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]})]})})}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"alexa-区域设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexa-区域设置",children:"#"}),"Alexa 区域设置"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"locale"})," 应与你的 Amazon Echo 设备所使用的位置和语言相匹配。"]}),`
`,(0,i.jsx)(s.p,{children:"支持的区域设置有："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"de-DE"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"en-AU"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"en-CA"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"en-GB"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"en-IN"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"en-US"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"es-ES"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"es-MX"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"es-US"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"fr-CA"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"fr-FR"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"hi-IN"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"it-IT"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"ja-JP"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"nl-NL"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.code,{children:"pt-BR"})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["请参见",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/docs/alexa/device-apis/list-of-interfaces.html",rel:"noopener noreferrer",target:"_blank",children:"能力接口和支持的区域设置列表"}),"。"]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"主动事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主动事件",children:"#"}),"主动事件"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"endpoint"}),"、",(0,i.jsx)(s.code,{children:"client_id"})," 和 ",(0,i.jsx)(s.code,{children:"client_secret"}),' 是可选的，只有当你想启用 Alexa 的主动模式（即启用"Send Alexa Events"）时才需要。如果你想启用主动模式，请注意以下几点：']}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["根据技能所在区域的不同，端点 URL 也不同。请在 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/docs/smarthome/send-events.html#endpoints",rel:"noopener noreferrer",target:"_blank",children:"https://developer.amazon.com/docs/smarthome/send-events.html#endpoints"})," 查看可用的端点。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.code,{children:"client_id"})," 和 ",(0,i.jsx)(s.code,{children:"client_secret"}),' 不是通过"Login with Amazon"（在 ',(0,i.jsx)(s.a,{href:"https://developer.amazon.com/alexa/console/ask",rel:"noopener noreferrer",target:"_blank",children:"Alexa Developer Console"}),' 中：Build > Account Linking）设置的技能所使用的那些，而是来自"Alexa Skill Messaging"（在 Alexa Developer Console 中：Build > Permissions > Alexa Skill Messaging）。要获取它们，你需要启用"Send Alexa Events"权限。']}),`
`,(0,i.jsx)(s.li,{children:'如果之前未启用"Send Alexa Events"权限，你需要使用 Alexa 应用取消关联并重新关联该技能，否则 Home Assistant 将显示以下错误："Token invalid and no refresh token available."。此外，每次在 Alexa 中禁用/启用该技能后，你都需要重启 Home Assistant。'}),`
`]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"配置过滤器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置过滤器",children:"#"}),"配置过滤器"]}),`
`,(0,i.jsxs)(s.p,{children:["默认情况下，不会排除任何实体。要限制哪些实体暴露给 Alexa，你可以使用 ",(0,i.jsx)(s.code,{children:"filter"})," 参数。请记住，只有",(0,i.jsx)(s.a,{href:"#supported-platforms",children:"受支持的平台"}),"才能被添加。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    filter"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_domains"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      include_entity_globs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      exclude_entities"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:"过滤器按以下方式应用："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:[`无过滤器
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"包含所有实体"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`仅包含
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`仅排除
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`domain 和/或 glob 包含（可能也有排除）
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体列在 entities exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain include：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`domain 和/或 glob 排除（无 domain 和/或 glob 包含）
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体列在 exclude 中：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 glob exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则，实体匹配 domain exclude：排除"}),`
`,(0,i.jsx)(s.li,{children:"否则：包含"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`无 domain 和/或 glob 包含或排除
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"实体列在 entities include 中：包含"}),`
`,(0,i.jsx)(s.li,{children:"否则：排除"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"实体 glob 中可以使用以下字符："}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"*"}),` - 星号代表零个、一个或多个字符
`,(0,i.jsx)(s.code,{children:"?"})," - 问号代表零个或一个字符"]}),`
`,(0,i.jsxs)(s.p,{children:["如果你在设置集成时遇到问题，请参见",(0,i.jsx)(s.a,{href:"#troubleshooting",children:"故障排除"}),"。"]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"alexa-显示类别",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alexa-显示类别",children:"#"}),"Alexa 显示类别"]}),`
`,(0,i.jsx)(s.p,{children:"配置显示类别可以覆盖每个实体在 Alexa 应用中显示的类别和图标。这使查找和监控设备更加容易。"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"light.kitchen_light"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  display_categories"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LIGHT,SWITCH"})]})]})})}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
摄像头、车库门和警报控制面板等设备需要特定的显示类别才能提供 Amazon Alexa 的所有可用功能。覆盖默认显示类别将限制 Amazon Alexa 提供的功能。`})}),`
`,(0,i.jsxs)(s.p,{children:["完整列表请参见 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/docs/alexa/device-apis/alexa-discovery.html#display-categories",rel:"noopener noreferrer",target:"_blank",children:"Alexa Display Categories"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"受支持的平台",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#受支持的平台",children:"#"}),"受支持的平台"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 通过智能家居技能（Smart Home Skill）支持以下与 Alexa 配合使用的集成。对于 Home Assistant Link 用户，文档可以在",(0,i.jsx)(s.a,{href:"https://www.nabucasa.com/config/amazon_alexa/",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"找到。"]}),`
`,(0,i.jsx)(s.p,{children:"以下段落介绍了当前受支持平台的功能。"}),`
`,(0,i.jsxs)(s.h3,{id:"警报控制面板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#警报控制面板",children:"#"}),"警报控制面板"]}),`
`,(0,i.jsx)(s.p,{children:"布防和撤防警报控制面板实体。向 Alexa 询问警报控制面板实体的状态。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, arm my home in away mode."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, arm my home."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, disarm my home."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, is my home armed?"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"布防",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#布防",children:"#"}),"布防"]}),`
`,(0,i.jsxs)(s.p,{children:["在布防之前，警报控制面板的状态必须处于 ",(0,i.jsx)(s.code,{children:"disarmed"})," 状态。Alexa 不支持在不先撤防的情况下从已布防状态切换，例如从 ",(0,i.jsx)(s.code,{children:"armed_home"})," 切换到 ",(0,i.jsx)(s.code,{children:"armed_night"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["警报控制面板状态 ",(0,i.jsx)(s.code,{children:"armed_custom_bypass"})," 不受 Alexa 支持，会被视为 ",(0,i.jsx)(s.code,{children:"armed_home"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
Alexa 不支持使用语音 PIN 布防。因此，如果警报控制面板布防需要 `,(0,i.jsx)(s.code,{children:"code"}),"，或者 ",(0,i.jsx)(s.code,{children:"code_arm_required"})," 属性为 ",(0,i.jsx)(s.code,{children:"true"}),`，则该实体在发现过程中不会被暴露。
即使平台不支持或不要求，警报控制面板也可能默认将 `,(0,i.jsx)(s.code,{children:"code_arm_required"})," 属性设为 ",(0,i.jsx)(s.code,{children:"true"}),"。要在发现过程中暴露警报控制面板，请在 YAML 中将 ",(0,i.jsx)(s.code,{children:"code_arm_required"})," 设置为 ",(0,i.jsx)(s.code,{children:"false"}),"。具体步骤请参见",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/homeassistant/index.html#manual-customization",children:"手动自定义"}),"。"]})}),`
`,(0,i.jsxs)(s.h4,{id:"撤防",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#撤防",children:"#"}),"撤防"]}),`
`,(0,i.jsx)(s.p,{children:"用户必须在 Alexa 应用中选择启用语音撤防功能。Alexa 在撤防时会要求一个 4 位语音个人识别码（PIN）。在 Alexa 应用中配置一个 4 位 PIN，或使用为警报控制面板配置的现有 4 位 PIN 码。"}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_security_system_pin.png",target:"_blank",children:[`
  `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_security_system_pin.png",alt:"Screenshot: Alexa App Security System PIN"})]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要使用为警报控制面板配置的现有代码，",(0,i.jsx)(s.code,{children:"code"})," 必须是 4 位数字，且 ",(0,i.jsx)(s.code,{children:"code_format"})," 属性必须为 ",(0,i.jsx)(s.code,{children:"number"}),"。发现之后，Alexa 应用将提供使用现有 ",(0,i.jsx)(s.code,{children:"code"})," 的选项，或创建一个额外的 4 位 PIN 供 Alexa 使用。"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 绝不会将现有代码传送给 Alexa。在撤防期间，Alexa 会要求输入 PIN。对 Alexa 说出的 PIN 会被转发给 Home Assistant，并传递给 ",(0,i.jsx)(s.code,{children:"alarm_control_panel.alarm_disarm"})," 动作。如果 ",(0,i.jsx)(s.code,{children:"alarm_control_panel.alarm_disarm"})," 动作因任何原因失败，则假定 PIN 不正确，并向 Alexa 报告 PIN 无效。"]}),`
`,(0,i.jsxs)(s.h3,{id:"alertautomationgroup",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#alertautomationgroup",children:"#"}),"Alert、Automation、Group"]}),`
`,(0,i.jsx)(s.p,{children:"像开关一样打开和关闭 Alert、Automation 和 Group 实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on the front door alert."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn off energy saving automations."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, Downstairs to on."'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["支持 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/binary_sensor/index.html#device-class",children:(0,i.jsx)(s.code,{children:"device_class"})})," 属性为 ",(0,i.jsx)(s.code,{children:"door"}),"、",(0,i.jsx)(s.code,{children:"garage_door"}),"、",(0,i.jsx)(s.code,{children:"opening"}),"、",(0,i.jsx)(s.code,{children:"window"}),"、",(0,i.jsx)(s.code,{children:"motion"}),"、",(0,i.jsx)(s.code,{children:"presence"})," 的二进制传感器。"]}),`

































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"device_class"})}),(0,i.jsx)(s.th,{style:{textAlign:"center"},children:"Alexa 传感器类型"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"door"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Contact"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"garage_door"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Contact"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"opening"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Contact"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"window"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Contact"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"motion"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Motion"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{style:{textAlign:"center"},children:(0,i.jsx)(s.code,{children:"presence"})}),(0,i.jsx)(s.td,{style:{textAlign:"center"},children:"Motion"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"向 Alexa 询问接触传感器的状态。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, is the bedroom window open?"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"例程",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#例程",children:"#"}),"例程"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"以接触传感器或运动传感器形式暴露的二进制传感器可以触发 Alexa 例程（Routines）。"}),`
`,(0,i.jsxs)(s.p,{children:["使用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-attributes-of-an-entity",children:"实体自定义工具"}),"覆盖 ",(0,i.jsx)(s.code,{children:"device_class"})," 属性，以将 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 暴露给 Alexa。"]}),`
`,(0,i.jsxs)(s.h3,{id:"buttoninput-button",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#buttoninput-button",children:"#"}),"Button、Input Button"]}),`
`,(0,i.jsx)(s.p,{children:'可以通过按钮名称或_"打开"_语音指令激活按钮和输入按钮。它们将在 Alexa 应用中显示为场景。'}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, Ring Phone."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on Ring Phone."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"例程-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#例程-1",children:"#"}),"例程"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"当按钮和输入按钮被按下时，可以触发 Alexa 例程。"}),`
`,(0,i.jsx)(s.p,{children:'为了实现此功能，按钮将显示为具有"存在检测"（presence detection）功能。这正是实现此功能的原因，因为 Alexa 不支持按钮类型的设备。要在按下按钮时触发例程，请在"当……时"菜单中选择该按钮，然后选择"Person"功能。'}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_button_trigger.png",target:"_blank",children:[`
  `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_button_trigger.png",alt:"Screenshot: Alexa App Button Routine Trigger"})]}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"使用-binary_sensor-进行门铃播报",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-binary_sensor-进行门铃播报",children:"#"}),"使用 binary_sensor 进行门铃播报"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["请注意，Home Assistant 可以通过带有 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"doorbell"})," 的 ",(0,i.jsx)(s.code,{children:"event"})," 实体原生支持门铃。"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.a,{href:"#entity_config",children:(0,i.jsx)(s.code,{children:"entity_config"})})," 中为 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 配置 ",(0,i.jsx)(s.code,{children:"display_category"})," 为 ",(0,i.jsx)(s.code,{children:"DOORBELL"}),"，即可在 Alexa 应用中使用门铃通知设置。请注意，Home Assistant 可以通过 ",(0,i.jsx)(s.code,{children:"event"})," 实体原生支持此功能。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      binary_sensor.alexa_doorbell"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front Door"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Doorbell Binary Sensor"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        display_categories"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" DOORBELL"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["当 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 的状态从 ",(0,i.jsx)(s.code,{children:"off"})," 变为 ",(0,i.jsx)(s.code,{children:"on"}),' 时，Alexa 将在所有 Echo 设备上播报_"[实体名称]有人"_。']}),`
`,(0,i.jsxs)(s.p,{children:["另请参阅",(0,i.jsx)(s.a,{href:"#event-entities",children:"事件实体"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"使用二进制传感器进行存在检测",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用二进制传感器进行存在检测",children:"#"}),"使用二进制传感器进行存在检测"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["配置一个 ",(0,i.jsx)(s.code,{children:"device_class"})," 属性为 ",(0,i.jsx)(s.code,{children:"motion"})," 或 ",(0,i.jsx)(s.code,{children:"presence"})," 的 ",(0,i.jsx)(s.code,{children:"binary_sensor"}),"，并在 ",(0,i.jsx)(s.a,{href:"#entity_config",children:(0,i.jsx)(s.code,{children:"entity_config"})})," 中将 ",(0,i.jsx)(s.code,{children:"display_category"})," 配置为 ",(0,i.jsx)(s.code,{children:"CAMERA"}),"，即可在 Alexa 应用中使用检测到人员的通知设置。"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  smart_home"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_config"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      binary_sensor.driveway_presence"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Driveway"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        description"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Driveway Presence Sensor"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        display_categories"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" CAMERA"})]})]})})}),`
`,(0,i.jsx)(s.p,{children:'Alexa 将在所有 Echo 设备上播报_"[实体名称]检测到人员"_。'}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
每台 Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。`})}),`
 `,(0,i.jsxs)(s.p,{className:"img",children:[`
   `,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_person_detection.png",target:"_blank",children:[`
   `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_person_detection.png",alt:"Screenshot: Alexa App Person Detection Notification"})]}),`
 `]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.a,{href:"#image-processing",children:"图像处理"}),"实体也支持此通知。"]}),`
`,(0,i.jsxs)(s.h3,{id:"摄像头",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsx)(s.p,{children:"在 Amazon Echo 设备上查看摄像头视频流。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, show the front door camera."'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["将摄像头视频流传输到 Amazon Echo 设备需要 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/stream/index.html",children:(0,i.jsx)(s.code,{children:"stream"})})," 集成。"]}),`
`,(0,i.jsxs)(s.p,{children:["Amazon Echo 设备将从 Home Assistant 请求摄像头视频流。Home Assistant 的 URL 必须可从 Amazon Echo 设备所连接的网络访问，并且必须支持端口 443 上的 HTTPS，并使用由 ",(0,i.jsx)(s.a,{href:"https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport",rel:"noopener noreferrer",target:"_blank",children:"Amazon 认可的证书颁发机构"}),"签名的证书。这些要求可以通过 Home Assistant Link 或 LetsEncrypt/DuckDNS 来满足。"]}),`
`,(0,i.jsx)(s.p,{children:"为与 Echo 设备配合使用的摄像头启用预加载视频流选项，以减少响应时间，并防止在 6 秒限制之前超时。"}),`
`,(0,i.jsxs)(s.h4,{id:"webrtc-实时画面",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webrtc-实时画面",children:"#"}),"WebRTC 实时画面"]}),`
`,(0,i.jsxs)(s.p,{children:["Echo Show 设备还可以使用 WebRTC 显示摄像头的实时画面。这适用于直接支持 WebRTC 或通过 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/go2rtc/index.html",children:"go2rtc"})," 集成支持 WebRTC 的摄像头。如果你的设置同时满足上述视频流的要求，该视频流也将继续工作。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["Echo Show 仅支持 IPv4 地址。如果你的摄像头视频流仅在 IPv6 地址或本地网络名称（以 ",(0,i.jsx)(s.code,{children:".local"})," 结尾）上可用，实时画面将无法工作。"]}),`
`,(0,i.jsxs)(s.li,{children:["视频不会直接通过你的本地网络传输。相反，Echo Show 会通过你的公共互联网地址或中继服务器（TURN 服务器）进行连接。如果你使用 Home Assistant Link，则会为你设置中继服务器。如果不使用 Home Assistant Link，在默认设置下，你的公共互联网地址可能也能正常工作。如果实时画面无法启动，请通过 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/web_rtc/index.html",children:"WebRTC"})," 集成添加你自己的 TURN 服务器。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果实时画面无法工作，请为 ",(0,i.jsx)(s.code,{children:"homeassistant.components.alexa"})," 启用",(0,i.jsx)(s.a,{href:"#debugging",children:"调试日志"}),"。日志会显示每个实时画面会话、发送到 Echo Show 的网络地址，以及 Home Assistant 响应所需的时间。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
Alexa 仅在发现你的设备时检查摄像头是否支持 WebRTC。如果 WebRTC 是后来才可用的，例如因为 go2rtc 在 Alexa 发现你的设备之后才启动，则该摄像头的实时画面将不会显示。要解决此问题，只需说_"Alexa, discover devices"_，让 Alexa 获取此更改。`})}),`
`,(0,i.jsxs)(s.h3,{id:"空调climate",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),`
`,(0,i.jsxs)(s.p,{children:["支持单设定点、双设定点和三设定点恒温器。恒温器的温度值还将作为单独的",(0,i.jsx)(s.a,{href:"#sensor",children:"温度传感器"}),"公开。"]}),`
`,(0,i.jsxs)(s.h4,{id:"设置恒温器温度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置恒温器温度",children:"#"}),"设置恒温器温度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set thermostat to 20."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the AC to 75."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make it warmer in here."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make it cooler in here."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"恒温器模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#恒温器模式",children:"#"}),"恒温器模式"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.em,{children:'"Alexa, set living room thermostat to automatic."'})}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"DRY"})," 在 Alexa 应用中显示为 ",(0,i.jsx)(s.code,{children:"DEHUMIDIFY"})]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"ECO"})," 在 Home Assistant 中作为 ",(0,i.jsx)(s.code,{children:"preset"})," 处理，不会显示在 Alexa 应用中。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"FAN_ONLY"})," 不受 Alexa 语音模型支持，在 Alexa 应用中显示为 ",(0,i.jsx)(s.code,{children:"OFF"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要更改恒温器模式，必须使用确切的语音指令："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set [entity name] to [mode utterance]."'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:['如果空调实体支持开/关，请将_"打开"',(0,i.jsx)(s.em,{children:"和"}),'"关闭"_语音指令与实体名称或模式语音指令配合使用。']}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on the [mode utterance]."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn off the [entity name]."'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Alexa 支持以下用于空调恒温器模式的语音指令值："}),`

































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"HA 空调模式"}),(0,i.jsx)(s.th,{children:"Alexa 模式语音指令"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"AUTO"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"auto"'}),", ",(0,i.jsx)(s.em,{children:'"automatic"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"COOL"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"cool"'}),", ",(0,i.jsx)(s.em,{children:'"cooling"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"HEAT"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"heat"'}),", ",(0,i.jsx)(s.em,{children:'"heating"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ECO"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"eco"'}),", ",(0,i.jsx)(s.em,{children:'"economical"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"DRY"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"dry"'}),", ",(0,i.jsx)(s.em,{children:'"dehumidify"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"OFF"})}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.em,{children:'"off"'})})]})]})]}),`
`,(0,i.jsxs)(s.h3,{id:"卷帘cover",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卷帘cover",children:"#"}),"卷帘（Cover）"]}),`
`,(0,i.jsxs)(s.p,{children:["卷帘应配置相应的 ",(0,i.jsx)(s.code,{children:"device_class"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"blind"}),"、",(0,i.jsx)(s.code,{children:"shade"}),"、",(0,i.jsx)(s.code,{children:"curtin"})," 的卷帘在 Alexa 应用中显示为室内百叶窗（Interior Blind），而 ",(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"window"}),"、",(0,i.jsx)(s.code,{children:"awning"})," 或 ",(0,i.jsx)(s.code,{children:"shutter"})," 的卷帘将显示为室外百叶窗（Exterior Blind）。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"garage"})," 的卷帘显示为",(0,i.jsx)(s.a,{href:"#garage-doors",children:"车库门"}),"，并支持语音 PIN 开门功能。"]}),`
`,(0,i.jsxs)(s.p,{children:["使用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-attributes-of-an-entity",children:"实体自定义工具"}),"覆盖 ",(0,i.jsx)(s.code,{children:"device_class"})," 属性，以正确地将 ",(0,i.jsx)(s.code,{children:"cover"})," 公开给 Alexa。"]}),`
`,(0,i.jsxs)(s.h4,{id:"打开关闭升起降下",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开关闭升起降下",children:"#"}),"打开/关闭/升起/降下"]}),`
`,(0,i.jsxs)(s.p,{children:['Home Assistant 为卷帘配置了提供_"升起"',(0,i.jsx)(s.em,{children:"、"}),'"降下"',(0,i.jsx)(s.em,{children:"、"}),'"打开"',(0,i.jsx)(s.em,{children:"、"}),'"关闭"',(0,i.jsx)(s.em,{children:"语音指令的语义。除了这些语义外，"}),'"打开"',(0,i.jsx)(s.em,{children:"/"}),'"关闭"_语音指令也可以使用。']}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, open the garage door."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, close the curtain."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, lower the shades."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, raise the roof!"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:['语义是根据卷帘支持的功能分配的。如果卷帘支持倾斜功能，则_"打开"',(0,i.jsx)(s.em,{children:"和"}),'"关闭"',(0,i.jsx)(s.em,{children:"语义将分配给倾斜功能，而"}),'"升起"',(0,i.jsx)(s.em,{children:"和"}),'"降下"_语义将分配给位置功能。']}),`
`,(0,i.jsxs)(s.p,{children:['如果卷帘不支持倾斜，则所有语义_"升起"',(0,i.jsx)(s.em,{children:"、"}),'"降下"',(0,i.jsx)(s.em,{children:"、"}),'"打开"',(0,i.jsx)(s.em,{children:"、"}),'"关闭"_都将分配给位置功能。']}),`
`,(0,i.jsxs)(s.h4,{id:"设置卷帘位置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置卷帘位置",children:"#"}),"设置卷帘位置"]}),`
`,(0,i.jsx)(s.p,{children:"支持设定位置的卷帘可以使用百分比进行控制。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the [entity name] position to thirty percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, increase [entity name] position by ten percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, decrease [entity name] position by twenty percent."'})}),`
`]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"区域"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"en-US"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"position"'}),", ",(0,i.jsx)(s.em,{children:'"opening"'})]})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["目前，Alexa 仅支持 ",(0,i.jsx)(s.code,{children:"en-US"})," 区域设置的友好名称同义词。"]}),`
`,(0,i.jsxs)(s.h4,{id:"设置卷帘倾斜",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置卷帘倾斜",children:"#"}),"设置卷帘倾斜"]}),`
`,(0,i.jsx)(s.p,{children:"支持倾斜位置的卷帘可以使用百分比进行控制。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the [entity name] tilt to thirty percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, increase [entity name] tilt by ten percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, decrease [entity name] tilt by twenty percent."'})}),`
`]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"区域"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"en-US"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"tilt"'}),", ",(0,i.jsx)(s.em,{children:'"angle"'}),", ",(0,i.jsx)(s.em,{children:'"direction"'})]})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["目前，Alexa 仅支持 ",(0,i.jsx)(s.code,{children:"en-US"})," 区域设置的友好名称同义词。"]}),`
`,(0,i.jsxs)(s.h4,{id:"停止卷帘操作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#停止卷帘操作",children:"#"}),"停止卷帘操作"]}),`
`,(0,i.jsx)(s.p,{children:"要停止卷帘操作，请说："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, stop [entity name]."'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果你的卷帘支持 ",(0,i.jsx)(s.code,{children:"STOP"}),` 功能，这将停止卷帘操作。
如果你的卷帘支持 `,(0,i.jsx)(s.code,{children:"STOP_TILT"}),` 功能，这将停止卷帘倾斜操作。
如果两个功能都已启用，卷帘和卷帘倾斜都将被停止。`]}),`
`,(0,i.jsxs)(s.h4,{id:"车库门",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车库门",children:"#"}),"车库门"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"device_class"})," 为 ",(0,i.jsx)(s.code,{children:"garage"})," 的卷帘支持 Alexa 应用中的语音 PIN 开门功能。在 Alexa 应用中配置一个 4 位 PIN 码以打开车库门。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_garage_door_pin.png",target:"_blank",children:[`
  `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_garage_door_pin.png",alt:"Screenshot: Alexa App Garage Door Open by voice"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"事件实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体",children:"#"}),"事件实体"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"门铃事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门铃事件",children:"#"}),"门铃事件"]}),`
`,(0,i.jsxs)(s.p,{children:["如果 ",(0,i.jsx)(s.code,{children:"event"})," 实体的 ",(0,i.jsx)(s.code,{children:"device_class"})," 设置为 ",(0,i.jsx)(s.code,{children:"doorbell"}),"，Home Assistant ",(0,i.jsx)(s.code,{children:"event"}),` 实体可以触发 Alexa 中的门铃播报。
当 `,(0,i.jsx)(s.code,{children:"event"}),' 实体收到更新时，Alexa 将在所有 Echo 设备上播报_"[实体名称]有人"_。']}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
每台 Amazon Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。`})}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_doorbell_announcement.png",target:"_blank",children:[`
  `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_doorbell_announcement.png",alt:"Screenshot: Alexa App Doorbell Notification"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"风扇",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇",children:"#"}),"风扇"]}),`
`,(0,i.jsx)(s.p,{children:"控制风扇速度、方向和摆动。"}),`
`,(0,i.jsxs)(s.h4,{id:"风扇速度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇速度",children:"#"}),"风扇速度"]}),`
`,(0,i.jsxs)(s.p,{children:["风扇设备必须支持基于百分比的转速，并带有 ",(0,i.jsx)(s.code,{children:"percentage"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan speed to three."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan speed to fifty percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan power level to fifty percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn up the speed on the tower fan."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the air speed on the tower fan to maximum."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"风扇预设模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇预设模式",children:"#"}),"风扇预设模式"]}),`
`,(0,i.jsxs)(s.p,{children:["风扇设备必须支持 ",(0,i.jsx)(s.code,{children:"preset_mode"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan preset to eco."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan preset to smart."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan preset to auto."'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["目前，Alexa 仅支持 ",(0,i.jsx)(s.code,{children:"en-US"})," 区域设置的预设模式。"]}),`
`,(0,i.jsxs)(s.h4,{id:"风扇方向",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇方向",children:"#"}),"风扇方向"]}),`
`,(0,i.jsxs)(s.p,{children:["风扇设备必须支持 ",(0,i.jsx)(s.code,{children:"direction"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan direction to forward."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the fan direction to reverse."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"风扇摆动",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#风扇摆动",children:"#"}),"风扇摆动"]}),`
`,(0,i.jsxs)(s.p,{children:["风扇设备必须支持 ",(0,i.jsx)(s.code,{children:"oscillating"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, is oscillate on for the tower fan?"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on swivel for the tower fan."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on oscillation mode for the table fan."'})}),`
`]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"区域"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"en-US"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"oscillate"'}),", ",(0,i.jsx)(s.em,{children:'"swivel"'}),", ",(0,i.jsx)(s.em,{children:'"oscillation"'}),", ",(0,i.jsx)(s.em,{children:'"spin"'}),", ",(0,i.jsx)(s.em,{children:'"back and forth"'})]})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["目前，Alexa 仅支持 ",(0,i.jsx)(s.code,{children:"en-US"})," 区域设置的友好名称同义词。"]}),`
`,(0,i.jsxs)(s.h3,{id:"加湿器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器",children:"#"}),"加湿器"]}),`
`,(0,i.jsx)(s.p,{children:"控制电源、目标湿度和模式。"}),`
`,(0,i.jsxs)(s.h4,{id:"加湿器目标湿度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器目标湿度",children:"#"}),"加湿器目标湿度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the [entity name] humidity to fifty percent."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"加湿器模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加湿器模式",children:"#"}),"加湿器模式"]}),`
`,(0,i.jsxs)(s.p,{children:["加湿器设备必须支持 ",(0,i.jsx)(s.code,{children:"mode"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the [entity name] mode to eco."'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"图像处理",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像处理",children:"#"}),"图像处理"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"存在检测通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#存在检测通知",children:"#"}),"存在检测通知"]}),`
`,(0,i.jsxs)(s.p,{children:["所有 ",(0,i.jsx)(s.code,{children:"image_processing"})," 实体都支持 Alexa 应用中的检测到人员通知设置。任何状态变化都会触发通知。"]}),`
`,(0,i.jsx)(s.p,{children:'Alexa 将在所有 Echo 设备上播报_"[实体名称]检测到人员"_。'}),`
 `,(0,i.jsxs)(s.p,{className:"img",children:[`
   `,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_person_detection.png",target:"_blank",children:[`
   `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_person_detection.png",alt:"Screenshot: Alexa App Person Detection Notification"})]}),`
 `]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsxs)(s.p,{children:[`
显示类别将默认为 `,(0,i.jsx)(s.code,{children:"CAMERA"}),"，以启用 Alexa 应用中的检测到人员通知设置。每台 Echo 设备都需要启用通信和播报设置，并关闭勿扰模式功能。"]})}),`
`,(0,i.jsxs)(s.h3,{id:"输入数字和数字",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#输入数字和数字",children:"#"}),"输入数字和数字"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 Alexa 控制 ",(0,i.jsx)(s.code,{children:"input_number"})," 或 ",(0,i.jsx)(s.code,{children:"number"})," 实体。为 Alexa 配置该实体的 ",(0,i.jsx)(s.code,{children:"min"}),"、",(0,i.jsx)(s.code,{children:"max"}),"、",(0,i.jsx)(s.code,{children:"step"})," 和 ",(0,i.jsx)(s.code,{children:"unit_of_measurement"})," 属性。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set [entity name] to forty five [unit of measurement]."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, increase the [entity name] by two."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the [entity name] to maximum."'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["下表列出了 ",(0,i.jsx)(s.code,{children:"min: -90, max: 90, step: 45, unit_of_measurement: degrees"})," 的输入数字或数字可用的友好名称同义词。"]}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"风扇范围"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"-90"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"negative ninety"'}),", ",(0,i.jsx)(s.em,{children:'"minimum"'}),", ",(0,i.jsx)(s.em,{children:'"min"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"-45"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.em,{children:'"negative forty five"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"0"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.em,{children:'"zero"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"45"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.em,{children:'"forty five"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"90"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"ninety"'}),", ",(0,i.jsx)(s.em,{children:'"maximum"'}),", ",(0,i.jsx)(s.em,{children:'"max"'})]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"unit_of_measurement"})," 将用于从 ",(0,i.jsx)(s.a,{href:"https://developer.amazon.com/en-US/docs/alexa/device-apis/resources-and-assets.html#global-alexa-catalog",rel:"noopener noreferrer",target:"_blank",children:"Global Alexa 目录"}),"中选择受支持的单位标签。如果没有匹配项，将为其分配一个预设控制器。"]}),`
`,(0,i.jsx)(s.p,{children:"支持以下单位：°C、°F、K、m、km、mi、yd、in、kg、g、oz、lb、L、ft³、m³、gal 和 %"}),`
`,(0,i.jsxs)(s.h3,{id:"灯",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯",children:"#"}),"灯"]}),`
`,(0,i.jsxs)(s.p,{children:['使用_"打开"',(0,i.jsx)(s.em,{children:"和"}),'"关闭"_语音指令控制灯光，调节亮度、颜色和色温。']}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn on the bathroom light."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, turn off the patio light."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"亮度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亮度",children:"#"}),"亮度"]}),`
`,(0,i.jsx)(s.p,{children:"支持亮度的灯可以使用 0 到 100 的百分比进行调节。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the bedroom light to fifty percent."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, living room lights to one hundred percent."'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:'_"调暗"_语音指令会将灯的亮度降低 25 个百分点。'}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, dim the bathroom light."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"色温",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#色温",children:"#"}),"色温"]}),`
`,(0,i.jsx)(s.p,{children:"使用以下友好名称调节支持色温的灯："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the dining room softer."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make the living room warmer."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the dining room cooler."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make the living room light whiter."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make the living room warm white."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the kitchen to daylight."'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"下表列出了支持色温的灯可用的友好名称同义词。"}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"色温（开尔文）"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2200"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"warm"'}),", ",(0,i.jsx)(s.em,{children:'"warm white"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"2700"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"incandescent"'}),", ",(0,i.jsx)(s.em,{children:'"soft white"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"4000"}),(0,i.jsx)(s.td,{children:(0,i.jsx)(s.em,{children:'"white"'})})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"5500"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"daylight"'}),", ",(0,i.jsx)(s.em,{children:'"daylight white"'})]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:"7000"}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"cool"'}),", ",(0,i.jsx)(s.em,{children:'"cool white"'})]})]})]})]}),`
`,(0,i.jsxs)(s.p,{children:['使用_"更暖"',(0,i.jsx)(s.em,{children:"、"}),'"更柔和"',(0,i.jsx)(s.em,{children:"、"}),'"更冷"',(0,i.jsx)(s.em,{children:"、"}),'"更白"_语音指令以 50 ',(0,i.jsx)(s.code,{children:"mired"}),"（约 300-500 开尔文的变化）调节色温。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the dining room softer."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make the living room warmer."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the dining room cooler."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, make the living room light whiter."'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"颜色",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#颜色",children:"#"}),"颜色"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 CSS ",(0,i.jsx)(s.a,{href:"https://drafts.csswg.org/css-color-3/#html4",rel:"noopener noreferrer",target:"_blank",children:"基本颜色关键字"}),"或",(0,i.jsx)(s.a,{href:"https://drafts.csswg.org/css-color-3/#svg-color",rel:"noopener noreferrer",target:"_blank",children:"扩展颜色关键字"}),"作为友好的颜色名称来设置灯光颜色。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the front porch light to blue."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, set the bedroom light to red."'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa, change the kitchen to the color crimson."'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"锁",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#锁",children:"#"}),"锁"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，锁上前门。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，解锁地牢。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"解锁",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解锁",children:"#"}),"解锁"]}),`
`,(0,i.jsx)(s.p,{children:"要解锁，Alexa 会要求一个 4 位数的语音个人识别码（PIN）。请在 Alexa 应用中配置一个 4 位数的 PIN 才能解锁锁具。"}),`
`,(0,i.jsxs)(s.h3,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsxs)(s.h4,{id:"切换频道",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#切换频道",children:"#"}),"切换频道"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把客厅电视的频道换到 200。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把电视的频道换到 PBS。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，客厅电视下一个频道。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，电视频道向上。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，电视频道向下。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"扬声器音量",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#扬声器音量",children:"#"}),"扬声器音量"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把扬声器的音量设为 50。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把音响的音量调低 20。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，调低客厅电视的音量。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，静音扬声器。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，取消扬声器静音。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，调低音响的音量。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把扬声器的音量调高 20。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"均衡器模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#均衡器模式",children:"#"}),"均衡器模式"]}),`
`,(0,i.jsxs)(s.p,{children:["支持从预设的 ",(0,i.jsx)(s.code,{children:"sound_mode_list"})," 中更改媒体播放器的 ",(0,i.jsx)(s.code,{children:"sound_mode"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把电视的模式设为电影。"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Alexa 仅支持以下模式：",(0,i.jsx)(s.code,{children:"movie"}),"、",(0,i.jsx)(s.code,{children:"music"}),"、",(0,i.jsx)(s.code,{children:"night"}),"、",(0,i.jsx)(s.code,{children:"sport"}),"、",(0,i.jsx)(s.code,{children:"tv"}),"。"]}),`
`,(0,i.jsxs)(s.h4,{id:"输入源",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#输入源",children:"#"}),"输入源"]}),`
`,(0,i.jsxs)(s.p,{children:["支持从预设的 ",(0,i.jsx)(s.code,{children:"source_list"})," 中更改媒体播放器的 ",(0,i.jsx)(s.code,{children:"source"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把客厅电视的输入源切换到 DVD。"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 会尝试将 ",(0,i.jsx)(s.code,{children:"media_player"})," 的 ",(0,i.jsx)(s.code,{children:"source_list"})," 转换为 Alexa 有效的 ",(0,i.jsx)(s.code,{children:"source"})," 名称。Alexa 仅支持以下输入源名称："]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.code,{children:"AUX 1"}),", ",(0,i.jsx)(s.code,{children:"AUX 2"}),", ",(0,i.jsx)(s.code,{children:"AUX 3"}),", ",(0,i.jsx)(s.code,{children:"AUX 4"}),", ",(0,i.jsx)(s.code,{children:"AUX 5"}),", ",(0,i.jsx)(s.code,{children:"AUX 6"}),", ",(0,i.jsx)(s.code,{children:"AUX 7"}),", ",(0,i.jsx)(s.code,{children:"BLURAY"}),", ",(0,i.jsx)(s.code,{children:"CABLE"}),", ",(0,i.jsx)(s.code,{children:"CD"}),", ",(0,i.jsx)(s.code,{children:"COAX 1"}),", ",(0,i.jsx)(s.code,{children:"COAX 2"}),", ",(0,i.jsx)(s.code,{children:"COMPOSITE 1"}),", ",(0,i.jsx)(s.code,{children:"DVD"}),", ",(0,i.jsx)(s.code,{children:"GAME"}),", ",(0,i.jsx)(s.code,{children:"HD RADIO"}),", ",(0,i.jsx)(s.code,{children:"HDMI 1"}),", ",(0,i.jsx)(s.code,{children:"HDMI 2"}),", ",(0,i.jsx)(s.code,{children:"HDMI 3"}),", ",(0,i.jsx)(s.code,{children:"HDMI 4"}),", ",(0,i.jsx)(s.code,{children:"HDMI 5"}),", ",(0,i.jsx)(s.code,{children:"HDMI 6"}),", ",(0,i.jsx)(s.code,{children:"HDMI 7"}),", ",(0,i.jsx)(s.code,{children:"HDMI 8"}),", ",(0,i.jsx)(s.code,{children:"HDMI 9"}),", ",(0,i.jsx)(s.code,{children:"HDMI 10"}),", ",(0,i.jsx)(s.code,{children:"HDMI ARC"}),", ",(0,i.jsx)(s.code,{children:"INPUT 1"}),", ",(0,i.jsx)(s.code,{children:"INPUT 2"}),", ",(0,i.jsx)(s.code,{children:"INPUT 3"}),", ",(0,i.jsx)(s.code,{children:"INPUT 4"}),", ",(0,i.jsx)(s.code,{children:"INPUT 5"}),", ",(0,i.jsx)(s.code,{children:"INPUT 6"}),", ",(0,i.jsx)(s.code,{children:"INPUT 7"}),", ",(0,i.jsx)(s.code,{children:"INPUT 8"}),", ",(0,i.jsx)(s.code,{children:"INPUT 9"}),", ",(0,i.jsx)(s.code,{children:"INPUT 10"}),", ",(0,i.jsx)(s.code,{children:"IPOD"}),", ",(0,i.jsx)(s.code,{children:"LINE 1"}),", ",(0,i.jsx)(s.code,{children:"LINE 2"}),", ",(0,i.jsx)(s.code,{children:"LINE 3"}),", ",(0,i.jsx)(s.code,{children:"LINE 4"}),", ",(0,i.jsx)(s.code,{children:"LINE 5"}),", ",(0,i.jsx)(s.code,{children:"LINE 6"}),", ",(0,i.jsx)(s.code,{children:"LINE 7"}),", ",(0,i.jsx)(s.code,{children:"MEDIA PLAYER"}),", ",(0,i.jsx)(s.code,{children:"OPTICAL 1"}),", ",(0,i.jsx)(s.code,{children:"OPTICAL 2"}),", ",(0,i.jsx)(s.code,{children:"PHONO"}),", ",(0,i.jsx)(s.code,{children:"PLAYSTATION"}),", ",(0,i.jsx)(s.code,{children:"PLAYSTATION 3"}),", ",(0,i.jsx)(s.code,{children:"PLAYSTATION 4"}),", ",(0,i.jsx)(s.code,{children:"SATELLITE"}),", ",(0,i.jsx)(s.code,{children:"SMARTCAST"}),", ",(0,i.jsx)(s.code,{children:"TUNER"}),", ",(0,i.jsx)(s.code,{children:"TV"}),", ",(0,i.jsx)(s.code,{children:"USB DAC"}),", ",(0,i.jsx)(s.code,{children:"VIDEO 1"}),", ",(0,i.jsx)(s.code,{children:"VIDEO 2"}),", ",(0,i.jsx)(s.code,{children:"VIDEO 3"}),", ",(0,i.jsx)(s.code,{children:"XBOX"})]}),`
`,(0,i.jsxs)(s.h4,{id:"播放状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#播放状态",children:"#"}),"播放状态"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件（Proactive Events）"}),"。"]}),`
`,(0,i.jsx)(l.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
目前不支持快进（跳过）或快退（返回）的意图。`})}),`
`,(0,i.jsxs)(s.h3,{id:"遥控器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#遥控器",children:"#"}),"遥控器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持从给定的 ",(0,i.jsx)(s.code,{children:"activity_list"})," 中更改遥控器的 ",(0,i.jsx)(s.code,{children:"activity"})]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把电视切换到 PlayStation。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把电视的输入源切换到 PlayStation。"'})}),`
`]}),`
`,(0,i.jsxs)(l.P,{type:"note",title:"Note",children:[(0,i.jsx)(s.p,{children:`
Alexa 不允许以下词语用作活动名称：`}),(0,i.jsx)(s.code,{children:"alarm"}),", ",(0,i.jsx)(s.code,{children:"alarms"}),", ",(0,i.jsx)(s.code,{children:"all alarms"}),", ",(0,i.jsx)(s.code,{children:"away mode"}),", ",(0,i.jsx)(s.code,{children:"bass"}),", ",(0,i.jsx)(s.code,{children:"camera"}),", ",(0,i.jsx)(s.code,{children:"date"}),", ",(0,i.jsx)(s.code,{children:"date today"}),", ",(0,i.jsx)(s.code,{children:"day"}),", ",(0,i.jsx)(s.code,{children:"do not disturb"}),", ",(0,i.jsx)(s.code,{children:"drop in"}),", ",(0,i.jsx)(s.code,{children:"music"}),", ",(0,i.jsx)(s.code,{children:"night light"}),", ",(0,i.jsx)(s.code,{children:"notification"}),", ",(0,i.jsx)(s.code,{children:"playing"}),", ",(0,i.jsx)(s.code,{children:"sleep sounds"}),", ",(0,i.jsx)(s.code,{children:"time"}),", ",(0,i.jsx)(s.code,{children:"timer"}),", ",(0,i.jsx)(s.code,{children:"today in music"}),", ",(0,i.jsx)(s.code,{children:"treble"}),", ",(0,i.jsx)(s.code,{children:"volume"}),", ",(0,i.jsx)(s.code,{children:"way f. m."})]}),`
`,(0,i.jsxs)(s.h3,{id:"场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,i.jsxs)(s.p,{children:["通过场景名称或 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 语句激活场景。Home Assistant 不支持针对场景的停用或 ",(0,i.jsx)(s.em,{children:'"turn off"'}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，Party Time。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开 Party Time。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"脚本",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本",children:"#"}),"脚本"]}),`
`,(0,i.jsxs)(s.p,{children:["通过脚本名称或 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 语句运行脚本。使用 ",(0,i.jsx)(s.em,{children:'"turn off"'})," 语句停止正在运行的脚本。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，Party Time。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开 Party Time。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，关闭 Party Time。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件（Proactive Events）"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"仅支持配置温度传感器。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，厨房的温度是多少？"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，楼上的温度是多少？"'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"开关输入布尔input-boolean",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关输入布尔input-boolean",children:"#"}),"开关、输入布尔（Input Boolean）"]}),`
`,(0,i.jsxs)(s.p,{children:["支持 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 和 ",(0,i.jsx)(s.em,{children:'"turn off"'})," 语句。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开吸尘器。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，关闭灯光。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"例程-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#例程-2",children:"#"}),"例程"]}),`
`,(0,i.jsxs)(s.p,{children:["需要启用",(0,i.jsx)(s.a,{href:"#proactive-events",children:"主动事件（Proactive Events）"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"当开关和输入布尔（Input Boolean）改变状态时，可以触发 Alexa 例程。"}),`
`,(0,i.jsxs)(s.p,{children:['要启用此功能，开关和输入布尔（Input Boolean）会作为门窗传感器出现在 Alexa 例程的"when"菜单中。这是因为 Alexa 不支持从开关类型的设备触发例程，只支持从门窗传感器和运动传感器触发。在此菜单中选择一个开关时，',(0,i.jsx)(s.code,{children:"Open"})," 对应 ",(0,i.jsx)(s.code,{children:"on"}),"，",(0,i.jsx)(s.code,{children:"Close"})," 对应 ",(0,i.jsx)(s.code,{children:"off"}),"。"]}),`
`,(0,i.jsxs)(s.p,{className:"img",children:[`
`,(0,i.jsxs)(s.a,{href:"/home-assistant/images/integrations/alexa/alexa_app_switch_trigger.png",target:"_blank",children:[`
  `,(0,i.jsx)(s.img,{height:"460",src:"/home-assistant/images/integrations/alexa/alexa_app_switch_trigger.png",alt:"Screenshot: Alexa App Switch Routine Trigger"})]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"计时器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计时器",children:"#"}),"计时器"]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 语句启动计时器。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开洗衣机。"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["使用 ",(0,i.jsx)(s.em,{children:'"turn off"'})," 语句取消计时器。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，关闭洗衣机。"'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"暂停和重启 Home Assistant 中的计时器实体。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，暂停微波炉。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，暂停低温慢煮机。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，重启微波炉。"'})}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsx)(s.p,{children:`
为避免与 Alexa 内置的计时器功能产生冲突，计时器实体的友好名称中不应包含"timer"一词。`})}),`
`,(0,i.jsxs)(s.h3,{id:"吸尘器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 和 ",(0,i.jsx)(s.em,{children:'"turn off"'})," 语句。支持暂停和恢复。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开吸尘器。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，暂停吸尘器。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，重启吸尘器。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"阀门",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#阀门",children:"#"}),"阀门"]}),`
`,(0,i.jsx)(s.p,{children:"Alexa 原生不支持阀门。因此在 Alexa 中，它们被表示为未知类型的设备。"}),`
`,(0,i.jsxs)(s.h4,{id:"打开关闭",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#打开关闭",children:"#"}),"打开/关闭"]}),`
`,(0,i.jsxs)(s.p,{children:["Home Assistant 为阀门配置了提供 ",(0,i.jsx)(s.em,{children:'"open"'})," 和 ",(0,i.jsx)(s.em,{children:'"close"'})," 语句的语义。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开水阀。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，关闭燃气阀。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"设置阀门位置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置阀门位置",children:"#"}),"设置阀门位置"]}),`
`,(0,i.jsx)(s.p,{children:"支持设置位置的阀门可以通过百分比进行控制。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把 [实体名称] 的位置设为百分之三十。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把 [实体名称] 的位置增加百分之十。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把 [实体名称] 的位置减少百分之二十。"'})}),`
`]}),`













`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"区域设置"}),(0,i.jsx)(s.th,{children:"友好名称同义词"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"en-US"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.em,{children:'"position"'}),", ",(0,i.jsx)(s.em,{children:'"opening"'})]})]})})]}),`
`,(0,i.jsxs)(s.p,{children:["目前，Alexa 仅支持 ",(0,i.jsx)(s.code,{children:"en-US"})," 区域设置的友好名称同义词。"]}),`
`,(0,i.jsxs)(s.h4,{id:"停止阀门",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#停止阀门",children:"#"}),"停止阀门"]}),`
`,(0,i.jsxs)(s.p,{children:["支持 ",(0,i.jsx)(s.code,{children:"stop"})," 关闭或打开的阀门会有一个额外的开关控件，允许你停止阀门的关闭或打开操作。"]}),`
`,(0,i.jsxs)(s.h3,{id:"热水器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#热水器",children:"#"}),"热水器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持单、双和三设定点的恒温器。恒温器的温度值也会作为单独的",(0,i.jsx)(s.a,{href:"#sensor",children:"温度传感器"}),"公开。"]}),`
`,(0,i.jsxs)(s.h4,{id:"设置目标温度",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置目标温度",children:"#"}),"设置目标温度"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把锅炉的目标温度设为 50。"'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"你可以询问 Alexa 当前温度和当前目标温度。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，锅炉的目标温度是多少？"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，锅炉的当前温度是多少？"'})}),`
`]}),`
`,(0,i.jsxs)(s.h4,{id:"运行模式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#运行模式",children:"#"}),"运行模式"]}),`
`,(0,i.jsx)(s.p,{children:"运行模式可以在 UI 中设置。所有 Home Assistant 运行模式都可以设置（仅限英语）。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把主锅炉设为 eco。"'})}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"要更改热水器的模式，必须使用确切的语句："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，把 [实体名称] 设为 [模式语句]。"'})}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["如果热水器实体支持开/关，请将 ",(0,i.jsx)(s.em,{children:'"turn on"'})," 和 ",(0,i.jsx)(s.em,{children:'"turn off"'})," 语句与实体名称或模式语句一起使用。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，打开 [模式语句]。"'})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.em,{children:'"Alexa，关闭 [实体名称]。"'})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"例程触发器中无法使用二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#例程触发器中无法使用二进制传感器",children:"#"}),"例程触发器中无法使用二进制传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["支持 ",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/binary_sensor/index.html#device-class",children:(0,i.jsx)(s.code,{children:"device_class"})})," 属性为 ",(0,i.jsx)(s.code,{children:"door"}),"、",(0,i.jsx)(s.code,{children:"garage_door"}),"、",(0,i.jsx)(s.code,{children:"opening"}),"、",(0,i.jsx)(s.code,{children:"window"}),"、",(0,i.jsx)(s.code,{children:"motion"}),"、",(0,i.jsx)(s.code,{children:"presence"})," 的二进制传感器。"]}),`
`,(0,i.jsxs)(s.p,{children:["使用",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#changing-the-attributes-of-an-entity",children:"实体自定义工具"}),"覆盖 ",(0,i.jsx)(s.code,{children:"device_class"})," 属性，以便将 ",(0,i.jsx)(s.code,{children:"binary_sensor"})," 公开给 Alexa。"]}),`
`,`
`,(0,i.jsxs)(s.h3,{id:"令牌无效且没有可用的刷新令牌",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#令牌无效且没有可用的刷新令牌",children:"#"}),"令牌无效且没有可用的刷新令牌"]}),`
`,(0,i.jsx)(s.p,{children:"使用 Alexa 应用禁用并重新启用该技能；然后重启 Home Assistant。"}),`
`,(0,i.jsxs)(s.h2,{id:"调试",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调试",children:"#"}),"调试"]}),`
`,(0,i.jsxs)(s.p,{children:["当日志级别设置为 ",(0,i.jsx)(s.code,{children:"debug"})," 时，Alexa 集成将记录有关状态更新和其他消息的额外信息。将下面相关的行添加到 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 中："]}),`
`,(0,i.jsx)(s.p,{children:"如果通过 Alexa 智能家居技能（Alexa Smart Home Skill）和 Lambda 函数（例如 haaska）使用 Alexa："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["如果使用 Home Assistant Link，你还需要调试 ",(0,i.jsx)(s.code,{children:"hass_nubucasa.iot"}),"："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.alexa"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    hass_nabucasa.iot"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(c,{...e})}):c(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Falexa.smart_home.md"]={toc:[{id:"需求",text:"需求",depth:2},{id:"创建-amazon-alexa-智能家居技能",text:"创建 Amazon Alexa 智能家居技能",depth:2},{id:"创建-aws-lambda-函数",text:"创建 AWS Lambda 函数",depth:2},{id:"为-lambda-创建-iam-角色",text:"为 Lambda 创建 IAM 角色",depth:3},{id:"向-lambda-函数添加代码",text:"向 Lambda 函数添加代码",depth:3},{id:"测试-lambda-函数",text:"测试 Lambda 函数",depth:3},{id:"配置智能家居服务端点",text:"配置智能家居服务端点",depth:2},{id:"账户关联",text:"账户关联",depth:2},{id:"alexa-smart-home-集成配置",text:"Alexa Smart Home 集成配置",depth:2},{id:"alexa-区域设置",text:"Alexa 区域设置",depth:3},{id:"主动事件",text:"主动事件",depth:3},{id:"配置过滤器",text:"配置过滤器",depth:3},{id:"alexa-显示类别",text:"Alexa 显示类别",depth:3},{id:"受支持的平台",text:"受支持的平台",depth:2},{id:"警报控制面板",text:"警报控制面板",depth:3},{id:"布防",text:"布防",depth:4},{id:"撤防",text:"撤防",depth:4},{id:"alertautomationgroup",text:"Alert、Automation、Group",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"例程",text:"例程",depth:4},{id:"buttoninput-button",text:"Button、Input Button",depth:3},{id:"例程-1",text:"例程",depth:4},{id:"使用-binary_sensor-进行门铃播报",text:"使用 binary_sensor 进行门铃播报",depth:4},{id:"使用二进制传感器进行存在检测",text:"使用二进制传感器进行存在检测",depth:4},{id:"摄像头",text:"摄像头",depth:3},{id:"webrtc-实时画面",text:"WebRTC 实时画面",depth:4},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"设置恒温器温度",text:"设置恒温器温度",depth:4},{id:"恒温器模式",text:"恒温器模式",depth:4},{id:"卷帘cover",text:"卷帘（Cover）",depth:3},{id:"打开关闭升起降下",text:"打开/关闭/升起/降下",depth:4},{id:"设置卷帘位置",text:"设置卷帘位置",depth:4},{id:"设置卷帘倾斜",text:"设置卷帘倾斜",depth:4},{id:"停止卷帘操作",text:"停止卷帘操作",depth:4},{id:"车库门",text:"车库门",depth:4},{id:"事件实体",text:"事件实体",depth:3},{id:"门铃事件",text:"门铃事件",depth:4},{id:"风扇",text:"风扇",depth:3},{id:"风扇速度",text:"风扇速度",depth:4},{id:"风扇预设模式",text:"风扇预设模式",depth:4},{id:"风扇方向",text:"风扇方向",depth:4},{id:"风扇摆动",text:"风扇摆动",depth:4},{id:"加湿器",text:"加湿器",depth:3},{id:"加湿器目标湿度",text:"加湿器目标湿度",depth:4},{id:"加湿器模式",text:"加湿器模式",depth:4},{id:"图像处理",text:"图像处理",depth:3},{id:"存在检测通知",text:"存在检测通知",depth:4},{id:"输入数字和数字",text:"输入数字和数字",depth:3},{id:"灯",text:"灯",depth:3},{id:"亮度",text:"亮度",depth:4},{id:"色温",text:"色温",depth:4},{id:"颜色",text:"颜色",depth:4},{id:"锁",text:"锁",depth:3},{id:"解锁",text:"解锁",depth:4},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"切换频道",text:"切换频道",depth:4},{id:"扬声器音量",text:"扬声器音量",depth:4},{id:"均衡器模式",text:"均衡器模式",depth:4},{id:"输入源",text:"输入源",depth:4},{id:"播放状态",text:"播放状态",depth:4},{id:"遥控器",text:"遥控器",depth:3},{id:"场景",text:"场景",depth:3},{id:"脚本",text:"脚本",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"开关输入布尔input-boolean",text:"开关、输入布尔（Input Boolean）",depth:3},{id:"例程-2",text:"例程",depth:4},{id:"计时器",text:"计时器",depth:3},{id:"吸尘器",text:"吸尘器",depth:3},{id:"阀门",text:"阀门",depth:3},{id:"打开关闭",text:"打开/关闭",depth:4},{id:"设置阀门位置",text:"设置阀门位置",depth:4},{id:"停止阀门",text:"停止阀门",depth:4},{id:"热水器",text:"热水器",depth:3},{id:"设置目标温度",text:"设置目标温度",depth:4},{id:"运行模式",text:"运行模式",depth:4},{id:"故障排除",text:"故障排除",depth:2},{id:"例程触发器中无法使用二进制传感器",text:"例程触发器中无法使用二进制传感器",depth:3},{id:"令牌无效且没有可用的刷新令牌",text:"令牌无效且没有可用的刷新令牌",depth:3},{id:"调试",text:"调试",depth:2}],title:"Amazon Alexa 智能家居技能",headingTitle:"",frontmatter:{title:"Amazon Alexa 智能家居技能",ha_release:.54,ha_codeowners:["@home-assistant/cloud","@ochlocracy","@jbouwh"],ha_domain:"alexa",ha_integration_type:"system",ha_iot_class:"Cloud Push",ha_platforms:["diagnostics"],description:"有关如何构建智能家居技能以将 Amazon Alexa 与 Home Assistant 连接的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何构建智能家居技能以将 Amazon Alexa 与 Home Assistant 连接的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);