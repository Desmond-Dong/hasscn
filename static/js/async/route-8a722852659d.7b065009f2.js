"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["dfq"],{yyf(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l");function l(s){let e={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components},n=e["lite-youtube"];return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"amazon-alexa-自定义技能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#amazon-alexa-自定义技能",children:"#"}),"Amazon Alexa 自定义技能"]}),`
`,(0,r.jsxs)(e.h2,{id:"我想构建与-echo-配合使用的自定义命令",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我想构建与-echo-配合使用的自定义命令",children:"#"}),"我想构建与 Echo 配合使用的自定义命令"]}),`
`,(0,r.jsx)(e.p,{children:"内置的 Alexa 集成允许您将 Home Assistant 集成到 Alexa/Amazon Echo 中。此集成允许您通过语音查询信息并在 Home Assistant 中执行操作。Home Assistant 不提供内置语句，但提供了一个框架供您定义自己的语句。"}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(n,{videoid:"1Ke3mtWd_cQ",videotitle:"Home Assistant integration for Amazon Echo",posterquality:"maxresdefault"})}),`
`,(0,r.jsxs)(e.h3,{id:"要求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["Amazon 开发者账户。您可以",(0,r.jsx)(e.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"在此"}),"注册。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果您想使用 Alexa 自定义技能 API，需要一个 ",(0,r.jsx)(e.a,{href:"https://aws.amazon.com/free/",rel:"noopener noreferrer",target:"_blank",children:"AWS 账户"}),"。您的 Alexa 自定义技能的一部分将托管在 ",(0,r.jsx)(e.a,{href:"https://aws.amazon.com/lambda/pricing/",rel:"noopener noreferrer",target:"_blank",children:"AWS Lambda"})," 上。不过，您无需担心费用，因为 AWS Lambda 每月免费提供多达 100 万次请求和 1GB 的出站数据传输。"]}),`
`,(0,r.jsxs)(e.li,{children:["Alexa 自定义技能 API 还要求您的 Home Assistant 实例能够通过互联网使用由 ",(0,r.jsx)(e.a,{href:"https://ccadb-public.secure.force.com/mozilla/IncludedCACertificateReport",rel:"noopener noreferrer",target:"_blank",children:"Amazon 认可的证书颁发机构"}),"签署的证书，通过端口 443 上的 HTTPS 访问。这是为了能够进行账户关联。请阅读",(0,r.jsx)(e.a,{href:"/home-assistant/blog/2015-12-13-setup-encryption-using-lets-encrypt/index.html",children:"我们的博客"}),"了解如何为 Home Assistant 设置加密。在运行 Home Assistant Operating System 时，使用 ",(0,r.jsx)(e.a,{href:"https://www.home-assistant.io/addons/duckdns/",rel:"noopener noreferrer",target:"_blank",children:"Duck DNS"})," 附加组件（add-on）是最简单的方法。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"创建您的-amazon-alexa-自定义技能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建您的-amazon-alexa-自定义技能",children:"#"}),"创建您的 Amazon Alexa 自定义技能"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录 ",(0,r.jsx)(e.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"Amazon 开发者控制台"})]}),`
`,(0,r.jsx)(e.li,{children:"点击控制台顶部的 Alexa 按钮"}),`
`,(0,r.jsxs)(e.li,{children:[`点击右上角蓝色的“Create Skill”按钮
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"要添加的模型：Custom"}),`
`,(0,r.jsx)(e.li,{children:"名称：HomeAssistantIntentsSkill（或您想为该技能起的任何名称）"}),`
`,(0,r.jsx)(e.li,{children:"托管方法：Provision your own"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["您可以使用这个",(0,r.jsx)(e.a,{href:"/images/integrations/alexa/alexa-512x512.png",children:"经过特殊尺寸调整的 Home Assistant 标志"}),"作为大图标，",(0,r.jsx)(e.a,{href:"/images/integrations/alexa/alexa-108x108.png",children:"这个"}),"作为小图标。"]}),`
`,(0,r.jsxs)(e.h3,{id:"创建您的-lambda-函数",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建您的-lambda-函数",children:"#"}),"创建您的 Lambda 函数"]}),`
`,(0,r.jsx)(e.p,{children:"Alexa 自定义技能将触发一个 AWS Lambda 函数来处理请求，我们将编写一小段代码作为 Lambda 函数托管，其作用基本上是将请求重定向到您的 Home Assistant 实例，然后 Home Assistant 中的 Alexa 集成将处理该请求并发回响应。您的 Lambda 函数会将响应传回给 Alexa。"}),`
`,(0,r.jsxs)(e.p,{children:["好了，开始吧。您首先需要登录您的 ",(0,r.jsx)(e.a,{href:"https://console.aws.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"AWS 控制台"}),"，如果您还没有 AWS 账户，可以",(0,r.jsx)(e.a,{href:"https://aws.amazon.com/free/",rel:"noopener noreferrer",target:"_blank",children:"在此"}),"创建一个享有 12 个月免费套餐的新用户。如果您的账户已经超过前 12 个月，您也无需担心费用，AWS 为所有用户每月免费提供多达 100 万次 Lambda 请求、1GB 出站数据和无限入站数据。详情请参阅 ",(0,r.jsx)(e.a,{href:"https://aws.amazon.com/lambda/pricing/",rel:"noopener noreferrer",target:"_blank",children:"Lambda 定价"}),"。"]}),`
`,(0,r.jsxs)(e.h4,{id:"为-lambda-创建-iam-角色",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为-lambda-创建-iam-角色",children:"#"}),"为 Lambda 创建 IAM 角色"]}),`
`,(0,r.jsxs)(e.p,{children:["登录 ",(0,r.jsx)(e.a,{href:"https://console.aws.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"AWS 控制台"}),"后，您需要做的第一件事是为 Lambda 执行创建一个 IAM 角色。AWS 有非常严格的访问控制，您必须显式定义并分配权限。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["点击顶部导航栏中的 ",(0,r.jsx)(e.code,{children:"Service"}),"，展开菜单以显示所有 AWS 服务，点击 ",(0,r.jsx)(e.code,{children:"Security, Identity, & Compliance"})," 部分下的 ",(0,r.jsx)(e.code,{children:"IAM"})," 以进入 IAM 控制台。或者您也可以使用这个",(0,r.jsx)(e.a,{href:"https://console.aws.amazon.com/iam/home",rel:"noopener noreferrer",target:"_blank",children:"链接"})]}),`
`,(0,r.jsxs)(e.li,{children:["点击左侧面板中的 ",(0,r.jsx)(e.code,{children:"Roles"}),"，然后点击 ",(0,r.jsx)(e.code,{children:"Create role"}),"，在向导的第一页选择 ",(0,r.jsx)(e.code,{children:"AWS Service"})," -> ",(0,r.jsx)(e.code,{children:"Lambda"}),"，然后点击 ",(0,r.jsx)(e.code,{children:"Next: Permissions"})]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.code,{children:"AWSLambdaBasicExecutionRole"})," 策略，然后点击 ",(0,r.jsx)(e.code,{children:"Next: Tags"}),"。（提示：您可以使用搜索框来筛选策略）"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
  `,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/alexa/create_iam_role_attach_permission.png",alt:"Screenshot: Attach permission policy to IAM role"}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["您可以跳过 ",(0,r.jsx)(e.code,{children:"Add tags"})," 页面，点击 ",(0,r.jsx)(e.code,{children:"Next: Review"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["为您的新角色起一个名称，例如 ",(0,r.jsx)(e.code,{children:"AWSLambdaBasicExecutionRole-Intents"}),"，然后点击 ",(0,r.jsx)(e.code,{children:"Create role"})," 按钮。现在您应该能在角色列表中找到您的新角色了。"]}),`
`]}),`
`,(0,r.jsxs)(e.h4,{id:"创建-lambda-函数并添加代码",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-lambda-函数并添加代码",children:"#"}),"创建 Lambda 函数并添加代码"]}),`
`,(0,r.jsx)(e.p,{children:"接下来您需要创建一个 Lambda 函数。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["点击顶部导航栏中的 ",(0,r.jsx)(e.code,{children:"Service"}),"，展开菜单以显示所有 AWS 服务，点击 ",(0,r.jsx)(e.code,{children:"Compute"})," 部分下的 ",(0,r.jsx)(e.code,{children:"Lambda"})," 以进入 Lambda 控制台。或者您也可以使用这个",(0,r.jsx)(e.a,{href:"https://console.aws.amazon.com/lambda/home",rel:"noopener noreferrer",target:"_blank",children:"链接"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"重要"}),` 您当前的区域将显示在右上角。请根据您的 Amazon 账户所在国家/地区确保选择了正确的区域：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["英语（US）或英语（CA）技能使用 ",(0,r.jsx)(e.strong,{children:"US East (N.Virginia)"})," 区域"]}),`
`,(0,r.jsxs)(e.li,{children:["英语（UK）、英语（IN）、德语（DE）、西班牙语（ES）或法语（FR）技能使用 ",(0,r.jsx)(e.strong,{children:"EU (Ireland)"})," 区域"]}),`
`,(0,r.jsxs)(e.li,{children:["日语和英语（AU）技能使用 ",(0,r.jsx)(e.strong,{children:"US West (Oregon)"})," 区域。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["点击左侧导航栏中的 ",(0,r.jsx)(e.code,{children:"Functions"}),"，显示您的 Lambda 函数列表。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Create function"}),"，选择 ",(0,r.jsx)(e.code,{children:"Author from scratch"}),"，然后输入一个 ",(0,r.jsx)(e.code,{children:"Function name"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.code,{children:"Python 3.x"})," 作为 ",(0,r.jsx)(e.code,{children:"Runtime"}),"（选择可用的最新 Python 3 版本）。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.em,{children:"Use an existing role"})," 作为 ",(0,r.jsx)(e.code,{children:"Execution role"}),"，然后从 ",(0,r.jsx)(e.code,{children:"Existing role"})," 列表中选择您刚创建的角色。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Create function"}),"，然后您就可以配置 Lambda 函数的详细信息了。"]}),`
`,(0,r.jsxs)(e.li,{children:["在 ",(0,r.jsx)(e.code,{children:"Configuration"})," 选项卡下，展开 ",(0,r.jsx)(e.code,{children:"Designer"}),"，然后点击面板左侧的 ",(0,r.jsx)(e.code,{children:"+ Add trigger"}),"，并从下拉列表中选择 ",(0,r.jsx)(e.code,{children:"Alexa Skills Kit"}),"，为您的 Lambda 函数添加一个 Alexa Skills Kit 触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["稍微向下滚动，您需要输入上一步创建的技能的 ",(0,r.jsx)(e.code,{children:"Skill ID"}),"。（您可能需要切换回 Alexa 开发者控制台来复制 ",(0,r.jsx)(e.code,{children:"Skill ID"}),"）。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击图表中间的 Lambda 函数图标并向下滚动，您会看到一个 ",(0,r.jsx)(e.code,{children:"Function code"})," 窗口。"]}),`
`,(0,r.jsxs)(e.li,{children:["清除示例代码，并从这个 ",(0,r.jsx)(e.a,{href:"https://gist.github.com/lpomfrey/97381cf4316553b03622c665ae3a47da",rel:"noopener noreferrer",target:"_blank",children:"GitHub Gist"})," 复制 Python 脚本。"]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Function code"})," 窗口的 ",(0,r.jsx)(e.code,{children:"Deploy"})," 按钮。"]}),`
`,(0,r.jsxs)(e.li,{children:["再次向下滚动并选择 ",(0,r.jsx)(e.code,{children:"Configuration"})," 选项卡，在左侧您现在会找到 ",(0,r.jsx)(e.code,{children:"Environment variables"}),"，点击 ",(0,r.jsx)(e.code,{children:"Edit"}),` 按钮，并根据需要添加以下环境变量：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["BASE_URL ",(0,r.jsx)(e.em,{children:"（必填）"}),"：您的 Home Assistant 实例的互联网可访问 URL，如有需要请包含端口。",(0,r.jsxs)(e.em,{children:["不要包含末尾的 ",(0,r.jsx)(e.code,{children:"/"})]}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["NOT_VERIFY_SSL ",(0,r.jsx)(e.em,{children:"（可选）"}),"：如果您没有有效的 SSL 证书或使用自签名证书，可设置为 ",(0,r.jsx)(e.em,{children:"True"})," 以忽略 SSL 问题。"]}),`
`,(0,r.jsxs)(e.li,{children:["DEBUG ",(0,r.jsx)(e.em,{children:"（可选）"}),"：设置为 ",(0,r.jsx)(e.em,{children:"True"})," 以记录调试消息。"]}),`
`,(0,r.jsxs)(e.li,{children:["LONG_LIVED_ACCESS_TOKEN ",(0,r.jsx)(e.em,{children:"（可选，不推荐）"}),"：您将在后面的步骤中将 Alexa 自定义技能与您的 Home Assistant 用户账户关联，因此这里不需要使用长期访问令牌。但是，您从登录流程获得的访问令牌只有 30 分钟的有效期。使用测试数据中的访问令牌来测试 Lambda 函数会很困难。所以为了方便，您可以从测试数据中移除访问令牌，",(0,r.jsx)(e.a,{href:"https://contributors.home-assistant.io/core/internals/auth-api/#long-lived-access-tokens",rel:"noopener noreferrer",target:"_blank",children:"生成一个长期访问令牌"}),"放在这里，这样函数将回退为从环境变量中读取令牌。（提示：您没有为环境变量启用安全存储，因此保存在这里的令牌并不那么安全。您应该只将其用于调试和测试目的。调试完成后，您应该移除并删除该长期访问令牌。）"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Save"})," 按钮保存您的环境变量。"]}),`
`,(0,r.jsxs)(e.li,{children:[`接下来，复制页面顶部显示的 ARN，它是这个 Lambda 函数的标识。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"返回您的 Alexa 技能，进入左侧的 Custom->Endpoint 菜单选项。"}),`
`,(0,r.jsx)(e.li,{children:"将 ARN 值粘贴到“Default Region”中。注意：在完成上述为 AWS Lambda 函数添加 Alexa Skills Kit 触发器（在上一步中完成）的步骤之前，您将无法执行此操作。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"账户关联",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#账户关联",children:"#"}),"账户关联"]}),`
`,(0,r.jsx)(e.p,{children:"Alexa 可以将您的 Amazon 账户与您的 Home Assistant 账户关联。这样 Home Assistant 就能确保只有经过身份验证的 Alexa 请求才会被执行。要关联账户，您必须确保您的 Home Assistant 实例可以从互联网访问。"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录 ",(0,r.jsx)(e.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"Amazon 开发者控制台"})]}),`
`,(0,r.jsxs)(e.li,{children:["进入 ",(0,r.jsx)(e.code,{children:"Alexa Skills"})," 页面。"]}),`
`,(0,r.jsxs)(e.li,{children:["找到您刚创建的技能，点击 ",(0,r.jsx)(e.code,{children:"Actions"})," 列中的 ",(0,r.jsx)(e.code,{children:"Edit"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在构建页面左侧的导航栏中点击 ",(0,r.jsx)(e.code,{children:"ACCOUNT LINKING"})]}),`
`,(0,r.jsxs)(e.li,{children:["输入所有必需的信息。假设您的 Home Assistant 可以通过 ",(0,r.jsx)(e.code,{children:"https://[YOUR HOME ASSISTANT URL:PORT]"}),` 访问
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Authorization URI"}),"：",(0,r.jsx)(e.code,{children:"https://[YOUR HOME ASSISTANT URL]/auth/authorize"})]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Access Token URI"}),"：",(0,r.jsx)(e.code,{children:"https://[YOUR HOME ASSISTANT URL]/auth/token"})]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"注意：您必须使用有效/受信任的 SSL 证书和端口 443，账户关联才能正常工作"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Client ID"}),"："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果您在美国，使用 ",(0,r.jsx)(e.code,{children:"https://pitangui.amazon.com/"})]}),`
`,(0,r.jsxs)(e.li,{children:["如果您在欧洲，使用 ",(0,r.jsx)(e.code,{children:"https://layla.amazon.com/"})]}),`
`,(0,r.jsxs)(e.li,{children:["如果您在日本或澳大利亚，使用 ",(0,r.jsx)(e.code,{children:"https://alexa.amazon.co.jp/"})]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"这里的末尾斜杠很重要。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Client Secret"}),"：输入任何您喜欢的内容，Home Assistant 不检查此字段"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Client Authentication Scheme"}),"：确保您选择了 ",(0,r.jsx)(e.em,{children:"Credentials in request body"}),"。Home Assistant 不支持 ",(0,r.jsx)(e.em,{children:"HTTP Basic"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"Scope"}),"：输入 ",(0,r.jsx)(e.code,{children:"intent"}),"。Home Assistant 目前不使用它，将来当我们允许更细粒度的访问控制时可能会使用。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["您可以将 ",(0,r.jsx)(e.code,{children:"Domain List"})," 和 ",(0,r.jsx)(e.code,{children:"Default Access Token Expiration Time"})," 留空。"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
  `,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/alexa/account_linking.png",alt:"Screenshot: Account Linking"}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["点击右上角的 ",(0,r.jsx)(e.code,{children:"Save"})," 按钮。"]}),`
`,(0,r.jsxs)(e.li,{children:["接下来，您将使用 Alexa 移动应用或 ",(0,r.jsx)(e.a,{href:"http://alexa.amazon.com/",rel:"noopener noreferrer",target:"_blank",children:"Alexa 网页版应用"}),`来关联您的账户。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开 Alexa 应用，导航到 ",(0,r.jsx)(e.code,{children:"Skills"})," -> ",(0,r.jsx)(e.code,{children:"Your Skills"})," -> ",(0,r.jsx)(e.code,{children:"Dev Skills"})]}),`
`,(0,r.jsx)(e.li,{children:"点击您刚创建的自定义技能。"}),`
`,(0,r.jsxs)(e.li,{children:["点击 ",(0,r.jsx)(e.code,{children:"Enable"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"将打开一个新窗口，引导您进入 Home Assistant 的登录页面。"}),`
`,(0,r.jsx)(e.li,{children:"成功登录后，您将被重定向回 Alexa 应用。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"配置您的-amazon-alexa-技能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置您的-amazon-alexa-技能",children:"#"}),"配置您的 Amazon Alexa 技能"]}),`
`,(0,r.jsxs)(e.p,{children:["Alexa 基于意图（intent）工作。每个意图都有一个名称和变量槽位。例如，一个带有包含 ",(0,r.jsx)(e.code,{children:"User"})," 的槽位的 ",(0,r.jsx)(e.code,{children:"LocateIntent"}),"。示例意图模式："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "intents"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "intent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "LocateIntent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "slots"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ["})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "User"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'          "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "AMAZON.US_FIRST_NAME"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        }]"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "intent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "WhereAreWeIntent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "slots"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" []"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"要将这些意图绑定到用户所说的语句，您需要定义话语（utterance）。示例话语可以如下所示："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"LocateIntent Where is {User}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"LocateIntent Where's {User}"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"LocateIntent Where {User} is"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"LocateIntent Where did {User} go"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"WhereAreWeIntent where we are"})})]})})}),`
`,(0,r.jsx)(e.p,{children:"这意味着我们现在可以问 Alexa 诸如以下的问题："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Alexa，问 Home Assistant Paul 在哪里"}),`
`,(0,r.jsx)(e.li,{children:"Alexa，问 Home Assistant 我们在哪里"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"配置-home-assistant",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置-home-assistant",children:"#"}),"配置 Home Assistant"]}),`
`,(0,r.jsxs)(e.p,{children:["激活后，Alexa 集成将使用 Home Assistant 的原生意图支持来处理传入的意图。如果您想基于意图执行操作，请使用 ",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/intent_script.html",children:(0,r.jsx)(e.code,{children:"intent_script"})})," 集成。"]}),`
`,(0,r.jsxs)(e.p,{children:["要启用 Alexa，请将以下条目添加到您的 ",(0,r.jsx)(e.code,{children:"configuration.yaml"}),` 文件中。
更改 `,(0,r.jsx)(e.code,{children:"configuration.yaml"})," 文件后，",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。  该集成现在显示在集成页面的 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下方。其实体列在集成卡片本身以及 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Entities in your Home Assistant instance."})})," 标签页上。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alexa"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]})})})}),`
`,(0,r.jsxs)(e.h3,{id:"使用场景",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsx)(e.p,{children:"Alexa 集成最有用的应用之一是直接调用场景（scene）。通过在 Home Assistant 端进行一些简单的设置，并让 Alexa 知道您想运行哪些场景，就可以轻松实现。"}),`
`,(0,r.jsx)(e.p,{children:"首先，我们将配置 Alexa。在 Amazon Interaction 模块中，将以下内容添加到意图模式中："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "intent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "ActivateSceneIntent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "slots"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" :"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Scene"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" :"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Scenes"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["然后创建一个名为 ",(0,r.jsx)(e.code,{children:"Scenes"})," 的自定义槽位类型，列出您想要控制的每个场景："]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/alexa/scene_slot.png"}),`
用于场景支持的自定义槽位类型。
`]}),`
`,(0,r.jsx)(e.p,{children:"名称必须与场景名称完全匹配（不含下划线——反正 Amazon 会丢弃它们，我们稍后会通过模板将它们映射回去）。"}),`
`,(0,r.jsx)(e.p,{children:"在新的 Alexa Skills Kit 中，您还可以为槽位类型的值创建同义词，这些同义词可以在话语中代替基础值使用。在发送到 Alexa API 端点的意图请求中，同义词将被替换为其关联的槽位值，但前提是没有多个同义词匹配。否则，将使用所说的那个同义词的值。"}),`
`,(0,r.jsxs)(e.p,{children:["如果您想在同义词值旁边使用 ",(0,r.jsx)(e.code,{children:"Optional ID"})," 字段或代替它使用，只需在模板变量末尾附加“_Id”，例如 ",(0,r.jsx)(e.code,{children:"Scene_Id"}),"。"]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/alexa/scene_slot_synonyms.png"}),`
带同义词的自定义槽位值。
`]}),`
`,(0,r.jsx)(e.p,{children:"添加一个示例话语："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"ActivateSceneIntent activate {Scene}"})})})})}),`
`,(0,r.jsxs)(e.p,{children:["然后将该意图添加到 Home Assistant 配置文件的 ",(0,r.jsx)(e.code,{children:"intent_script"})," 部分中："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"intent_script"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  ActivateSceneIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" scene.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' scene.{{ Scene | replace(" ", "_") }}'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" {{ "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"Scene_Id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" }}"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" plain"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" OK"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["这里我们使用[模板]来获取我们告诉 Alexa 的名称，例如 ",(0,r.jsx)(e.code,{children:"downstairs on"}),"，并将空格替换为下划线，使其变成 Home Assistant 所期望的 ",(0,r.jsx)(e.code,{children:"downstairs_on"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["现在说 ",(0,r.jsx)(e.code,{children:"Alexa ask Home Assistant to activate <某个场景>"}),"，Alexa 就会为您激活该场景。"]}),`
`,(0,r.jsxs)(e.h3,{id:"添加脚本",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加脚本",children:"#"}),"添加脚本"]}),`
`,(0,r.jsx)(e.p,{children:"我们可以轻松地将上述想法扩展到脚本（script）上。和之前一样，为脚本添加一个意图："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "intent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "RunScriptIntent"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "slots"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    {"})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "name"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" :"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Script"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:'      "type"'}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-punctuation)"},children:" :"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Scripts"'})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    }"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ]"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["创建一个名为 ",(0,r.jsx)(e.code,{children:"Scripts"})," 的自定义槽位类型，列出您想要运行的每个脚本："]}),`
`,(0,r.jsxs)(e.p,{className:"img",children:[`
`,(0,r.jsx)(e.img,{src:"/home-assistant/images/integrations/alexa/script_slot.png"}),`
用于脚本支持的自定义槽位类型。
`]}),`
`,(0,r.jsx)(e.p,{children:"添加一个示例话语："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsx)(e.code,{children:(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"RunScriptIntent run {Script}"})})})})}),`
`,(0,r.jsx)(e.p,{children:"然后将该意图添加到 Home Assistant 配置文件的 intent_script 部分中："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"intent_script"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  RunScriptIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" script.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' script.{{ Script | replace(" ", "_") }}'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" plain"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" OK"})]})]})})}),`
`,(0,r.jsxs)(e.p,{children:["现在说 ",(0,r.jsx)(e.code,{children:"Alexa ask Home Assistant to run <某个脚本>"}),"，Alexa 就会为您运行该脚本。"]}),`
`,(0,r.jsxs)(e.h3,{id:"支持启动请求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持启动请求",children:"#"}),"支持启动请求"]}),`
`,(0,r.jsx)(e.p,{children:"有时您可能想响应由诸如“Alexa, Red Alert!”之类的命令发起的启动请求。"}),`
`,(0,r.jsx)(e.p,{children:"首先，您需要获取技能 ID："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录 ",(0,r.jsx)(e.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"Amazon 开发者控制台"})]}),`
`,(0,r.jsx)(e.li,{children:"点击控制台顶部的 Alexa 按钮"}),`
`,(0,r.jsxs)(e.li,{children:[`点击 Alexa Skills Kit Get Started 按钮
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"找到您想要支持启动请求的技能"}),`
`,(0,r.jsx)(e.li,{children:"点击“View Skill ID”链接并复制该 ID"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"配置与意图相同，区别在于您将使用您的技能 ID 而不是意图名称。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"intent_script"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  amzn1.ask.skill.08888888-7777-6666-5555-444444444444"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" script.turn_on"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" script.red_alert"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" plain"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" OK"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"支持会话结束请求",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持会话结束请求",children:"#"}),"支持会话结束请求"]}),`
`,(0,r.jsx)(e.p,{children:"有时您可能想对由于缺少语音响应而发起的会话结束请求做出处理。"}),`
`,(0,r.jsx)(e.p,{children:"首先，您需要获取技能 ID："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["登录 ",(0,r.jsx)(e.a,{href:"https://developer.amazon.com",rel:"noopener noreferrer",target:"_blank",children:"Amazon 开发者控制台"})]}),`
`,(0,r.jsx)(e.li,{children:"点击控制台顶部的 Alexa 按钮"}),`
`,(0,r.jsxs)(e.li,{children:[`点击 Alexa Skills Kit Get Started 按钮
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"找到您想要支持启动请求的技能"}),`
`,(0,r.jsx)(e.li,{children:"点击“View Skill ID”链接并复制该 ID"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"配置与意图相同，区别在于您将使用您的技能 ID 而不是意图名称。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"intent_script"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  amzn1.ask.skill.08888888-7777-6666-5555-444444444444"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" It is late already. Do I turn off lights ?"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    reprompt"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Do I turn off lights ?"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  AMAZON.YesIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Done. Good night!"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_off"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.room1"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.room2"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  AMAZON.NoIntent"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    speech"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Alright"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  amzn1.ask.skill.08888888-7777-6666-5555-444444444444.SessionEndedRequest"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" switch.turn_off"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.room1"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.room2"})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"赋予-alexa-一些个性",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#赋予-alexa-一些个性",children:"#"}),"赋予 Alexa 一些个性"]}),`
`,(0,r.jsxs)(e.p,{children:["在上面的示例中，我们让 Alexa 在成功完成任务时说 ",(0,r.jsx)(e.code,{children:"OK"}),"。这很有效，但有点乏味！我们可以再次使用[模板]来增添一些趣味。"]}),`
`,(0,r.jsxs)(e.p,{children:["首先创建一个名为 ",(0,r.jsx)(e.code,{children:"alexa_confirm.yaml"})," 的文件，其中包含类似以下的内容（来吧，发挥创意！）："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,r.jsxs)(e.code,{children:[(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:">"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  {{ ["})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "OK",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Sure",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "If you insist",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Done",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "No worries",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "I can do that",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Leave it to me",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Consider it done",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "As you wish",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "By your command",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Affirmative",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "Yes oh revered one",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "I will",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "As you decree, so shall it be",'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:'    "No Problem"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{children:"  ] | random }}"})})]})})}),`
`,(0,r.jsxs)(e.p,{children:["然后，在您原本会为响应放置简单文本（如 ",(0,r.jsx)(e.code,{children:"OK"}),"）的地方，将其替换为对该文件的引用，这样："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" OK"})]})})})}),`
`,(0,r.jsx)(e.p,{children:"就变成了："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsx)(e.code,{children:(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"text"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" !include"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" alexa_confirm.yaml"})]})})})}),`
`,(0,r.jsx)(e.p,{children:"现在 Alexa 每次都会以随机短语回应。您可以将这个 include 用于任意多个不同的意图，这样您只需创建一次列表即可。"}),`
`,(0,r.jsxs)(e.h2,{id:"解决必须说出技能名称的问题",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决必须说出技能名称的问题",children:"#"}),"解决必须说出技能名称的问题"]}),`
`,(0,r.jsxs)(e.p,{children:["有时，您想在不使用技能名称的情况下运行脚本或场景意图。例如，说“Alexa ",(0,r.jsx)(e.code,{children:"<某个脚本>"}),"”而不是“Alexa ask Home Assistant to run ",(0,r.jsx)(e.code,{children:"<某个脚本>"}),"”，因为前者更简短。"]}),`
`,(0,r.jsx)(e.p,{children:"您可以通过使用 Alexa 例程来实现这一点。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`在 Alexa 应用中配置一个例程，使其响应您想使用的命令：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"例如，“Alexa，打开烘干机”。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`确保此例程包含一个自定义动作，其中包含您在技能中配置的完整短语：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"例如，“Alexa，问 Home Assistant 运行烘干机脚本”。"}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Falexa.intent.md"]={toc:[{id:"我想构建与-echo-配合使用的自定义命令",text:"我想构建与 Echo 配合使用的自定义命令",depth:2},{id:"要求",text:"要求",depth:3},{id:"创建您的-amazon-alexa-自定义技能",text:"创建您的 Amazon Alexa 自定义技能",depth:3},{id:"创建您的-lambda-函数",text:"创建您的 Lambda 函数",depth:3},{id:"为-lambda-创建-iam-角色",text:"为 Lambda 创建 IAM 角色",depth:4},{id:"创建-lambda-函数并添加代码",text:"创建 Lambda 函数并添加代码",depth:4},{id:"账户关联",text:"账户关联",depth:3},{id:"配置您的-amazon-alexa-技能",text:"配置您的 Amazon Alexa 技能",depth:3},{id:"配置-home-assistant",text:"配置 Home Assistant",depth:2},{id:"使用场景",text:"使用场景",depth:3},{id:"添加脚本",text:"添加脚本",depth:3},{id:"支持启动请求",text:"支持启动请求",depth:3},{id:"支持会话结束请求",text:"支持会话结束请求",depth:3},{id:"赋予-alexa-一些个性",text:"赋予 Alexa 一些个性",depth:2},{id:"解决必须说出技能名称的问题",text:"解决必须说出技能名称的问题",depth:2}],title:"Amazon Alexa 自定义技能",headingTitle:"Amazon Alexa 自定义技能",frontmatter:{title:"Amazon Alexa 自定义技能",ha_release:.1,ha_domain:"alexa",related:[{docs:"/docs/configuration/"},{title:"配置文件"}],ha_integration_type:"system",ha_iot_class:"Cloud Push",ha_codeowners:["@home-assistant/cloud","@ochlocracy","@jbouwh"],ha_platforms:["diagnostics"],description:"关于如何构建您的 Alexa/Amazon Echo 自定义命令以连接 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"关于如何构建您的 Alexa/Amazon Echo 自定义命令以连接 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);