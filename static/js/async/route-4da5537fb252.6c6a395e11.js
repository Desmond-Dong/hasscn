"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["pj"],{BZ(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"monzo",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#monzo",children:"#"}),"Monzo"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://monzo.com/",rel:"noopener noreferrer",target:"_blank",children:"Monzo"})," 是一家数字银行。",(0,n.jsx)(s.strong,{children:"Monzo"})," 集成 集成可将您的 Monzo 账户连接到 Home Assistant。您可以监控账户和罐余额、追踪今天的支出、对新交易做出响应，以及在账户与其罐之间转移资金。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件与批准",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件与批准",children:"#"}),"前提条件与批准"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["使用您的 Monzo 账户登录 ",(0,n.jsx)(s.a,{href:"https://developers.monzo.com/",rel:"noopener noreferrer",target:"_blank",children:"Monzo 开发者门户"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.strong,{children:"Clients"})," > ",(0,n.jsx)(s.strong,{children:"New OAuth Client"}),"，为 Home Assistant 创建一个 OAuth 客户端。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"输入以下值。重定向 URL 请严格按照所示填写；不要替换为您 Home Assistant 实例的 URL："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Name"}),"：",(0,n.jsx)(s.code,{children:"Home Assistant"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Logo URL"}),"：将此字段留空"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Redirect URLs"}),"：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Description"}),"：例如，",(0,n.jsx)(s.code,{children:"Used by the Monzo Home Assistant integration"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Confidentiality"}),"：",(0,n.jsx)(s.strong,{children:"Confidential"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"提交后，您可以继续添加集成。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，添加 ",(0,n.jsx)(s.strong,{children:"Monzo"})," 集成。"]}),`
`,(0,n.jsx)(s.li,{children:"输入您在 Monzo 开发者门户中创建的 OAuth 客户端的客户端 ID 和客户端密钥。"}),`
`,(0,n.jsxs)(s.li,{children:["在您授权 Home Assistant 访问后，请在 Monzo 应用中批准该请求。Home Assistant 会等待这第二次批准并自动完成设置。如果您看到 ",(0,n.jsx)(s.strong,{children:"Approval timed out"})," 或 ",(0,n.jsx)(s.strong,{children:"Connection error"}),"，请按照屏幕上的说明重试。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Monzo service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=monzo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=monzo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Monzo"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"添加第二个账户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加第二个账户",children:"#"}),"添加第二个账户"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"重复上述步骤，创建另一个 OAuth 客户端。"}),`
`,(0,n.jsxs)(s.li,{children:[`在 Home Assistant 中，先添加新的凭据，然后再添加新的集成条目。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"设备与服务"})," 页面上，选择右上角的三点 [mdi:dots-vertical] 菜单，选择 ",(0,n.jsx)(s.strong,{children:"应用程序凭据"}),"，然后选择 ",(0,n.jsx)(s.strong,{children:"添加应用程序凭据"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["返回 ",(0,n.jsx)(s.strong,{children:"设备与服务"})," > ",(0,n.jsx)(s.strong,{children:"Monzo"}),"，选择 ",(0,n.jsx)(s.strong,{children:"添加条目"}),"，并对第二个账户进行身份验证。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsx)(s.p,{children:"该集成会为每个 Monzo 账户和罐创建一个设备。"}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"账户和罐设备提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Balance"}),"：账户或罐的当前余额。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"账户设备还提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Total balance"}),"：该账户及其所有罐的当前余额总和。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Spent today"}),"：自凌晨 4:00 左右（Monzo 的日界）以来从该账户支出的金额，显示为正值。收到的款项不会减少此金额。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"交易事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#交易事件",children:"#"}),"交易事件"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成会为每个 Monzo 账户创建一个 ",(0,n.jsx)(s.strong,{children:"Transaction"})," 事件 实体 实体（entity）。当 Monzo 报告新交易时，该实体会触发 ",(0,n.jsx)(s.code,{children:"transaction_created"})," 事件，并且该集成会刷新账户和罐余额。"]}),`
`,(0,n.jsxs)(s.p,{children:["Monzo 提供的完整交易数据可在事件实体的 ",(0,n.jsx)(s.code,{children:"data"})," 属性中获取，供自动化使用。默认情况下，Home Assistant 还会将此数据存储在记录器历史中。"]}),`
`,(0,n.jsxs)(s.p,{children:["交易事件需要 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下配置的可从网络访问的外部 URL。"]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"monzo-自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#monzo-自动化示例",children:"#"}),"Monzo 自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"这些蓝图提供了在 Monzo 账户与其某个罐之间转移资金的可复用自动化。"}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
这些蓝图会自动转移资金。请确保您已选择正确的账户、罐和实体，并先用小额资金测试自动化。`})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化将账户保持在目标余额",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化将账户保持在目标余额",children:"#"}),"自动化：将账户保持在目标余额"]}),`
`,(0,n.jsx)(s.p,{children:"此蓝图将选定的账户保持在目标余额。当账户余额发生变化时，它会将多余的金额存入选定的罐，或从中提取不足的金额。提取金额以该罐的可用余额为限。该自动化还会每 15 分钟检查一次余额，作为后备机制。"}),`
`,(0,n.jsx)(s.p,{children:"例如，您可以在活期账户中保留 1,000（以您账户的货币计），并将剩余金额转入或转出储蓄罐。"}),`
`,(0,n.jsxs)(s.h3,{id:"自动化按商户从罐中报销购买",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化按商户从罐中报销购买",children:"#"}),"自动化：按商户从罐中报销购买"]}),`
`,(0,n.jsxs)(s.p,{children:["此蓝图监视所选账户的 ",(0,n.jsx)(s.strong,{children:"Transaction"})," 事件实体。当它收到来自指定商户的借记交易时，它会从选定的罐中提取交易金额。例如，在支付 Netflix 后，它可以将相同的金额从订阅罐转回账户。"]}),`
`,(0,n.jsxs)(s.p,{children:["在导入蓝图之前，请在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open 设置 > 设备与服务 > 辅助元素 in your Home Assistant instance."})})," 下创建一个 ",(0,n.jsx)(s.strong,{children:"Input text"})," 辅助元素 辅助元素（helper）。将其最大长度设置为 255 个字符。蓝图使用它来记住最近的交易 ID，并防止重复的 webhook 导致资金被转移两次。"]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成每分钟通过 轮询 轮询从 Monzo 获取账户和罐数据。当 Monzo 通过 webhook 发送新交易时，该集成会触发该账户的 ",(0,n.jsx)(s.strong,{children:"Transaction"})," 事件实体，并请求立即刷新账户和罐余额。"]}),`
`,(0,n.jsx)(s.p,{children:"新账户和罐会在成功刷新后添加。Monzo 不再返回的账户和罐的设备会被移除。"}),`
`,(0,n.jsxs)(s.p,{children:["如果 Home Assistant 无法注册 webhook，账户和罐传感器仍会每分钟更新，但 ",(0,n.jsx)(s.strong,{children:"Transaction"})," 事件实体不会收到新事件。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["交易事件需要 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下配置的可从网络访问的外部 URL。"]}),`
`,(0,n.jsx)(s.li,{children:"罐转账仅在同一 Monzo 连接中的罐与其关联账户之间有效。"}),`
`,(0,n.jsx)(s.li,{children:"贷款（Loan）、Flex 和 Rewards 账户不支持罐转账。"}),`
`,(0,n.jsxs)(s.li,{children:["您无法从启用了 ",(0,n.jsx)(s.strong,{children:"Added security"})," 的罐中提取资金。请使用 Monzo 应用从该罐中提取资金。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"monzo-在身份验证期间显示网络错误",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#monzo-在身份验证期间显示网络错误",children:"#"}),"Monzo 在身份验证期间显示网络错误"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状输入电子邮件地址后出现network-error",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状输入电子邮件地址后出现network-error",children:"#"}),"症状：输入电子邮件地址后出现“Network error”"]}),`
`,(0,n.jsxs)(s.p,{children:["在设置或重新身份验证期间，Monzo 身份验证页面在您输入电子邮件地址后显示 ",(0,n.jsx)(s.strong,{children:"Network error"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:`当您在 Monzo 开发者门户中为 OAuth 客户端配置的重定向 URL 不正确时，可能会出现此错误。
如果 Home Assistant 正在使用之前某个 OAuth 客户端的已保存凭据，Monzo 也可能显示此错误。`}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.a,{href:"https://developers.monzo.com/",rel:"noopener noreferrer",target:"_blank",children:"Monzo 开发者门户"}),"中，打开 Home Assistant 使用的 OAuth 客户端，并将 ",(0,n.jsx)(s.strong,{children:"Redirect URLs"})," 设置为 ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),"。请严格按照所示使用此 URL。不要将其替换为本地 URL 或 Home Assistant Link URL。然后，在 Home Assistant 中重试身份验证。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果重定向 URL 正确，请",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#to-view-stored-application-credentials",children:"检查已保存的 Monzo 应用程序凭据"}),`，并将客户端 ID 与 Monzo 开发者门户中的 ID 进行比较。
如果 ID 不同，请移除现有的 Monzo 条目，`,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除已保存的应用程序凭据"}),"，按照",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#manual-setup",children:"这些手动设置说明"}),"添加正确的凭据，然后再次添加 Monzo 集成。"]}),`
`,(0,n.jsxs)(s.h3,{id:"批准超时",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#批准超时",children:"#"}),"批准超时"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状approval-timed-out",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状approval-timed-out",children:"#"}),"症状：“Approval timed out”"]}),`
`,(0,n.jsxs)(s.p,{children:["在您设置或重新验证集成时，Home Assistant 显示 ",(0,n.jsx)(s.strong,{children:"Approval timed out"}),"。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"在浏览器中授权 Home Assistant 后，Monzo 需要在 Monzo 应用中进行第二次批准。Home Assistant 最多等待五分钟以获得此批准。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["在 Monzo 应用中批准该请求，然后在 Home Assistant 中选择 ",(0,n.jsx)(s.strong,{children:"重试"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"未收到交易事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#未收到交易事件",children:"#"}),"未收到交易事件"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状余额更新但未收到交易事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状余额更新但未收到交易事件",children:"#"}),"症状：余额更新，但未收到交易事件"]}),`
`,(0,n.jsxs)(s.p,{children:["账户和罐余额继续更新，但 ",(0,n.jsx)(s.strong,{children:"Transaction"})," 事件实体未收到 ",(0,n.jsx)(s.code,{children:"transaction_created"})," 事件。"]}),`
`,(0,n.jsxs)(s.h4,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Monzo 必须能够从网络访问 Home Assistant 的 webhook。余额传感器使用轮询，因此在 webhook 不可用时仍可继续工作。"}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.p,{children:["使用 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/link/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})," 或在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})})," 下配置一个可公开访问的外部 URL。Home Assistant 会在临时故障后自动重试 webhook 注册。"]}),`
`,(0,n.jsxs)(s.h3,{id:"罐转账失败",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#罐转账失败",children:"#"}),"罐转账失败"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状某个动作报告转账失败或被拒绝",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状某个动作报告转账失败或被拒绝",children:"#"}),"症状：某个动作报告转账失败或被拒绝"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"存入罐"})," 或 ",(0,n.jsx)(s.strong,{children:"从罐中提取"})," 动作未能成功完成。"]}),`
`,(0,n.jsxs)(s.h4,{id:"解决方法-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-3",children:"#"}),"解决方法"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"确保账户和罐属于同一个 Monzo 连接，并且该罐属于所选账户。"}),`
`,(0,n.jsx)(s.li,{children:"不要选择贷款（Loan）、Flex 或 Rewards 账户。"}),`
`,(0,n.jsxs)(s.li,{children:["对于提取操作，请确保罐中有足够的资金，并且未启用 ",(0,n.jsx)(s.strong,{children:"Added security"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"如果 Home Assistant 无法确认转账是否完成，请在重试之前在 Monzo 应用中检查余额。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"如果问题仍然存在，请从 Monzo 集成条目下载诊断信息，并在报告问题时一并附上。"}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。Home Assistant 还会尝试移除其在 Monzo 中注册的 webhook。无需执行额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fmonzo.md"]={toc:[{id:"前提条件与批准",text:"前提条件与批准",depth:2},{id:"配置",text:"配置",depth:2},{id:"添加第二个账户",text:"添加第二个账户",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"交易事件",text:"交易事件",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"monzo-自动化示例",text:"Monzo 自动化示例",depth:2},{id:"自动化将账户保持在目标余额",text:"自动化：将账户保持在目标余额",depth:3},{id:"自动化按商户从罐中报销购买",text:"自动化：按商户从罐中报销购买",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"monzo-在身份验证期间显示网络错误",text:"Monzo 在身份验证期间显示网络错误",depth:3},{id:"症状输入电子邮件地址后出现network-error",text:"症状：输入电子邮件地址后出现“Network error”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"批准超时",text:"批准超时",depth:3},{id:"症状approval-timed-out",text:"症状：“Approval timed out”",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"未收到交易事件",text:"未收到交易事件",depth:3},{id:"症状余额更新但未收到交易事件",text:"症状：余额更新，但未收到交易事件",depth:4},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"罐转账失败",text:"罐转账失败",depth:3},{id:"症状某个动作报告转账失败或被拒绝",text:"症状：某个动作报告转账失败或被拒绝",depth:4},{id:"解决方法-3",text:"解决方法",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Monzo",headingTitle:"Monzo",frontmatter:{title:"Monzo",ha_release:2024.6,ha_domain:"monzo",ha_integration_type:"service",ha_category:["Finance"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@jakemartin-icl"],ha_platforms:["diagnostics","event","sensor"],description:"将 Monzo 银行账户连接到 Home Assistant，以监控账户和罐（pot）余额。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Monzo 银行账户连接到 Home Assistant，以监控账户和罐（pot）余额。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:h})}}]);