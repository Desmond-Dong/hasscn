"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["t9a"],{rtJ(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function h(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"withings",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#withings",children:"#"}),"Withings"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Withings"})," 集成 集成会使用 ",(0,n.jsx)(s.a,{href:"https://www.withings.com",rel:"noopener noreferrer",target:"_blank",children:"Withings"})," 生产的各种健康产品的数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`Withings 账户
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["2026 年 10 月 11 日之后创建的账户需要 ",(0,n.jsx)(s.a,{href:"https://www.withings.com/en-us/pages/withings-plus",rel:"noopener noreferrer",target:"_blank",children:"Withings+"})," 订阅。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(s.li,{children:"已安装 Withings 应用"}),`
`,(0,n.jsx)(s.li,{children:"已在应用中设置 Withings 设备"}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#creating-a-withings-developer-account",children:"Withings 开发者账户"}),"，用于获取连接所需的 ",(0,n.jsx)(s.em,{children:"ClientID"})," 和 ",(0,n.jsx)(s.em,{children:"Secret"}),"，以便能够从 Withings 云 API 获取数据"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"创建-withings-开发者账户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-withings-开发者账户",children:"#"}),"创建 Withings 开发者账户"]}),`
`,(0,n.jsx)(s.p,{children:"你必须拥有一个开发者账户才能分发数据。"}),`
`,(0,n.jsx)(t.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
你只需要一个开发者账户。每次配置 Withings 时都使用相同的账户和凭据。`})}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"https://account.withings.com/partner/add_oauth2",rel:"noopener noreferrer",target:"_blank",children:"创建一个免费的开发者账户"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["确保选择 ",(0,n.jsx)(s.strong,{children:"Withings public cloud"}),"（而不是 Withings US medical cloud 或类似选项）。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create an application"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Application creation"})," 下，选择 ",(0,n.jsx)(s.strong,{children:"Public API integration"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["阅读并接受条款，然后选择 ",(0,n.jsx)(s.strong,{children:"Next"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Information"}),` 下：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Target environment"}),"：",(0,n.jsx)(s.em,{children:"Development"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Application name"}),"：[任意名称]"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Application description"}),"：[任意描述]"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Registered URLs"}),"：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在 My Home Assistant 启用时保留此 URL，即使你是通过本地 IP 地址访问 Home Assistant。"}),`
`,(0,n.jsx)(s.li,{children:"不要测试此 URL。在此阶段它无法工作。一旦你在 Home Assistant 中安装该集成，它就会被设置好。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Change logo"}),"：可选"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保存"}),`你的更改。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["保存后，",(0,n.jsx)(s.em,{children:"ClientID"})," 和 ",(0,n.jsx)(s.em,{children:"Secret"})," 字段将被填充。"]}),`
`,(0,n.jsx)(s.li,{children:"复制并妥善保存它们。下一步你将需要这些信息。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,n.jsxs)(s.p,{children:["如果你的安装中没有 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
你可以使用 `,(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`,(0,n.jsxs)(s.p,{children:["在开始设置或重新认证之前，请在浏览器中使用 ",(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 打开 Home Assistant。该地址必须与在 Withings 注册的地址一致，包括 ",(0,n.jsx)(s.code,{children:"https://"}),"、主机名以及任何端口号。"]}),`
`,(0,n.jsxs)(s.p,{children:["例如，如果你注册了 ",(0,n.jsx)(s.code,{children:"https://home.example.com/auth/external/callback"}),"，则应从 ",(0,n.jsx)(s.code,{children:"https://home.example.com"})," 开始设置。"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 使用你的浏览器地址来生成此回调。通过本地 IP 地址打开 Home Assistant 会生成基于 IP 的回调。在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})})," 下更改 ",(0,n.jsx)(s.strong,{children:"Internet"})," 或 ",(0,n.jsx)(s.strong,{children:"Local network"})," URL 不会改变此登录回调。用于数据更新的 ",(0,n.jsx)(s.a,{href:"#how-the-webhook-url-is-determined",children:"webhook URL"})," 是独立的。"]}),`
`,(0,n.jsx)(s.p,{children:"每次保存 Withings 开发者账户时，Withings 都会（通过 HTTP HEAD）验证这些要求。当这些检查失败时，Withings 界面并不总是清楚地说明原因。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`Home Assistant（用于创建/更新 Withings 开发者账户）：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"可公开访问。"}),`
`,(0,n.jsx)(s.li,{children:"运行在完全限定域名上。"}),`
`,(0,n.jsx)(s.li,{children:"通过由全球认可的证书颁发机构签名的 HTTPS 运行。Let's Encrypt 即可满足要求。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Withings hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=withings",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=withings",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Withings"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:`集成 集成会自动检测你是否可以使用 webhook。这使得集成集成仅在有新数据时才更新。
睡眠二进制传感器只有在集成集成能够与 Withings 建立 webhook 时才能工作。`}),`
`,(0,n.jsxs)(s.h3,{id:"webhook-要求",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-要求",children:"#"}),"Webhook 要求"]}),`
`,(0,n.jsx)(s.p,{children:"要使 webhook 正常工作，你的 Home Assistant 实例必须能够被 Withings 云服务访问。必须满足以下要求："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可公开访问"}),"：你的 Home Assistant 实例必须可以从互联网访问。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"443 端口上的 HTTPS"}),"：Withings 特别要求 HTTPS 使用 443 端口。在非标准端口（例如 8443）上使用 HTTPS 将无法工作。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"有效的 SSL 证书"}),"：证书必须由全球认可的证书颁发机构签发，例如 Let's Encrypt。自签名证书将无法工作。"]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"important",title:"Important",children:(0,n.jsx)(s.p,{children:`
如果无法建立 webhook，某些传感器将不可用。特别是，睡眠二进制传感器没有轮询回退机制，需要正常工作的 webhook 才能运行。`})}),`
`,(0,n.jsxs)(s.h4,{id:"webhook-url-是如何确定的",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#webhook-url-是如何确定的",children:"#"}),"webhook URL 是如何确定的"]}),`
`,(0,n.jsxs)(s.p,{children:["你无需在集成中的任何地方输入 webhook URL。Home Assistant 会根据在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})})," 下配置的 URL 自动构建它，后面跟随一个内部 webhook 路径。"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 优先使用 ",(0,n.jsx)(s.strong,{children:"Internet"})," URL，并回退到 ",(0,n.jsx)(s.strong,{children:"Local Network"})," URL。要成功注册 Withings webhook，Home Assistant 选择的 URL 必须是 443 端口上具有有效证书的公共 HTTPS URL。"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你使用来自 ",(0,n.jsx)(s.a,{href:"https://www.nabucasa.com/",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 的 Home Assistant Link，则会注册一个 cloudhook。Cloudhook 会自动满足上述所有要求，无需任何网络配置。"]}),`
`,(0,n.jsxs)(s.h4,{id:"更改-webhook-url",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改-webhook-url",children:"#"}),"更改 webhook URL"]}),`
`,(0,n.jsxs)(s.p,{children:["如果你在日志中看到类似 ",(0,n.jsx)(s.code,{children:"Webhook not registered - HTTPS is required"})," 或 ",(0,n.jsx)(s.code,{children:"Webhook not registered - port 443 is required"})," 的警告，说明 Home Assistant 选择的 URL 不是有效的公共 HTTPS URL。这通常发生在 ",(0,n.jsx)(s.strong,{children:"Internet"})," URL 为空且 ",(0,n.jsx)(s.strong,{children:"Local Network"})," URL 指向本地 HTTP 地址时。"]}),`
`,(0,n.jsx)(s.p,{children:"要解决此问题："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open Settings > System > Network in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 ",(0,n.jsx)(s.strong,{children:"Internet"})," 下，输入 Withings 应用于访问你实例的公共 HTTPS URL，例如 ",(0,n.jsx)(s.code,{children:"https://home.example.com"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Save"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["你可以将 ",(0,n.jsx)(s.strong,{children:"Local Network"})," URL 保持为你的内部 HTTP 地址。Home Assistant 使用 ",(0,n.jsx)(s.strong,{children:"Internet"})," URL 处理 webhook，而偏好本地通信的集成则继续使用 ",(0,n.jsx)(s.strong,{children:"Local Network"})," URL。"]}),`
`,(0,n.jsxs)(s.h2,{id:"可用数据",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用数据",children:"#"}),"可用数据"]}),`
`,(0,n.jsx)(s.p,{children:"集成 集成提供了多个实体（entity），其中一些只有在有数据可用时才会动态启用。"}),`
`,(0,n.jsx)(s.p,{children:"例如，像体重这样的测量传感器只有在过去 14 天内注册了数据时才能工作。因此，如果你开始使用新设备（例如测量体温），或者你在应用中手动更新了一个数值，传感器就会自动出现。"}),`
`,(0,n.jsx)(s.p,{children:"只有当集成集成能够在最近一天内找到你的睡眠数据时，才会创建睡眠传感器。"}),`
`,(0,n.jsx)(s.p,{children:"锻炼日历以及锻炼和活动传感器显示最新可用数据点是否不超过 14 天。"}),`
`,(0,n.jsxs)(s.h3,{id:"基础代谢率",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#基础代谢率",children:"#"}),"基础代谢率"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"基础代谢率"}),"（Basal metabolic rate）传感器以千卡/天（kcal/day）为单位显示你在静息状态下估计的每日能量需求。它",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，并且仅在 Withings 返回此测量值时才会创建。"]}),`
`,(0,n.jsxs)(s.p,{children:["Withings 列出基础代谢率需要其 Advanced Biomarkers API 计划。有关支持的设备和 API 可用性，请参阅 ",(0,n.jsx)(s.a,{href:"https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/",rel:"noopener noreferrer",target:"_blank",children:"Withings 可用的健康数据"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"代谢年龄",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#代谢年龄",children:"#"}),"代谢年龄"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"代谢年龄"}),"（Metabolic age）传感器以年为单位显示 Withings 为你估计的代谢年龄。它",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"，并且仅在 Withings 返回此测量值时才会创建。要了解哪些设备可以测量它，请参阅 ",(0,n.jsx)(s.a,{href:"https://developer.withings.com/developer-guide/v3/data-api/all-available-health-data/",rel:"noopener noreferrer",target:"_blank",children:"Withings 可用的健康数据"}),"。"]}),`
`,(0,n.jsxs)(s.h3,{id:"默认禁用的睡眠传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认禁用的睡眠传感器",children:"#"}),"默认禁用的睡眠传感器"]}),`
`,(0,n.jsxs)(s.p,{children:["以下睡眠传感器显示你昨晚睡眠的数据。它们",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。与所有睡眠传感器一样，只有在最近一天内有睡眠数据时才会创建它们。"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"总睡眠时间"}),"（Total sleep time）：你睡了多久，以小时为单位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"在床时间"}),"（Time in bed）：你在床上的时间，以小时为单位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"入睡后清醒时间"}),"（Awake after sleep onset）：你首次入睡后保持清醒的时间，以小时为单位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"睡眠效率"}),"（Sleep efficiency）：你在床上时间中实际睡眠的比例，以百分比表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"REM 睡眠阶段"}),"（REM sleep phases）：你经历的 REM 睡眠阶段数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"离床次数"}),"（Out of bed count）：你离开床的次数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"睡眠开始时的心率变异性"}),"（Heart rate variability at sleep start）和",(0,n.jsx)(s.strong,{children:"睡眠结束时的心率变异性"}),"（Heart rate variability at sleep end）：夜间开始和结束时你的平均心率变异性，以毫秒为单位。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"呼吸暂停低通气指数"}),"（Apnea-hypopnea index）：你睡眠时呼吸停止或变得非常浅的每小时次数，以次/小时为单位。Withings 仅在某些地区和某些设备上提供此数值。如果 Withings 没有当晚的数值，传感器将显示 ",(0,n.jsx)(s.strong,{children:"Unknown"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fwithings.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"创建-withings-开发者账户",text:"创建 Withings 开发者账户",depth:3},{id:"配置",text:"配置",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"webhook-要求",text:"Webhook 要求",depth:3},{id:"webhook-url-是如何确定的",text:"webhook URL 是如何确定的",depth:4},{id:"更改-webhook-url",text:"更改 webhook URL",depth:4},{id:"可用数据",text:"可用数据",depth:2},{id:"基础代谢率",text:"基础代谢率",depth:3},{id:"代谢年龄",text:"代谢年龄",depth:3},{id:"默认禁用的睡眠传感器",text:"默认禁用的睡眠传感器",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Withings",headingTitle:"Withings",frontmatter:{title:"Withings",ha_release:.99,ha_domain:"withings",ha_integration_type:"hub",ha_category:["Health & wellbeing"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_platforms:["binary_sensor","calendar","diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Withings 健康产品的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Withings 健康产品的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);