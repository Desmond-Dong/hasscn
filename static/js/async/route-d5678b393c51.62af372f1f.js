"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m6x"],{fNm(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function h(s){let e={a:"a",abbr:"abbr",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"google-health",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-health",children:"#"}),"Google Health"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Google Health"})," 集成 集成允许您将来自 Google Health 的健康和健身数据（包括 Fitbit、Pixel Watch 以及连接到您 Google 账户的其他设备）公开给 Home Assistant。"]}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(l.P,{type:"important",title:"Important",children:(0,i.jsxs)(e.p,{children:[`
如果您的 Google 账户已加入`,(0,i.jsx)(e.a,{href:"https://support.google.com/accounts/answer/7539956",rel:"noopener noreferrer",target:"_blank",children:"高级保护计划"}),"，则无法使用下述设置流程。高级保护会阻止未经验证的应用访问敏感账户数据，包括您的 Google Health 数据。发布您的 OAuth 应用并不能使其通过验证。"]})}),`
`,(0,i.jsxs)(e.p,{children:["您需要配置开发者凭据，以允许 Home Assistant 访问您的 Google 账户。这些凭据与 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_photos.html",children:"Google Photos"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/nest.html",children:"Nest"}),"、",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_tasks.html",children:"Google Tasks"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/google_mail.html",children:"Google Mail"})," 所使用的凭据相同。"]}),`
`,(0,i.jsxs)(e.h3,{id:"场景-1您已有凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-1您已有凭据",children:"#"}),"场景 1：您已有凭据"]}),`
`,(0,i.jsx)(e.p,{children:"在这种情况下，您只需启用 API："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 Google Cloud 控制台的 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/health.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Health API"})," 。"]}),`
`,(0,i.jsxs)(e.li,{children:["确认已选择正确的项目，然后选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["按照",(0,i.jsx)(e.a,{href:"#configuration",children:"配置"}),"部分中所述的步骤继续操作。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"场景-2您尚未设置凭据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景-2您尚未设置凭据",children:"#"}),"场景 2：您尚未设置凭据"]}),`
`,(0,i.jsx)(e.p,{children:"在这种情况下，您需要先生成客户端密钥："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"生成客户端 ID 和客户端密钥"}),`
`,(0,i.jsx)(e.p,{children:"本节介绍如何在 Google Cloud 控制台中生成客户端 ID 和客户端密钥。"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/",rel:"noopener noreferrer",target:"_blank",children:"Google Cloud 控制台"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"创建或选择项目"}),"，然后选择",(0,i.jsx)(e.strong,{children:"新建项目"}),"，输入项目名称，再选择",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`,(0,i.jsx)(e.li,{children:"项目打开后，请确保它已在顶部的控制台工具栏中被选中。如果没有，请选中它。"}),`
`,(0,i.jsxs)(e.li,{children:["转到 ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/apis/library/health.googleapis.com",rel:"noopener noreferrer",target:"_blank",children:"Google Health API"})," ，然后选择",(0,i.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["转到 Google Auth Platform 控制台中的",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/auth/branding",rel:"noopener noreferrer",target:"_blank",children:"品牌页面"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果尚未配置 Google Auth Platform，请选择",(0,i.jsx)(e.strong,{children:"开始使用"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"应用信息"}),"下，输入应用名称（例如 ",(0,i.jsx)(e.em,{children:"Home Assistant"}),"），并在",(0,i.jsx)(e.strong,{children:"用户支持电子邮件"}),"处选择您的电子邮件地址。然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"受众群体"}),"下，选择",(0,i.jsx)(e.strong,{children:"外部"}),"，然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"联系信息"}),"下，输入您的电子邮件地址，然后选择",(0,i.jsx)(e.strong,{children:"下一步"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["查阅 Google API Services User Data Policy。如果您同意，请勾选复选框，然后选择",(0,i.jsx)(e.strong,{children:"继续"}),"和",(0,i.jsx)(e.strong,{children:"创建"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"品牌"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"应用网域"}),"下，为",(0,i.jsx)(e.strong,{children:"应用主页"}),"、",(0,i.jsx)(e.strong,{children:"应用隐私权政策链接"}),"和",(0,i.jsx)(e.strong,{children:"应用服务条款链接"}),"输入 ",(0,i.jsx)(e.code,{children:"https://home-assistant.io"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"已获授权的网域"}),"下，添加 ",(0,i.jsx)(e.code,{children:"home-assistant.io"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"受众群体"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"发布状态"}),"下，选择",(0,i.jsx)(e.strong,{children:"发布应用"}),`。
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsx)(e.p,{children:"否则，您的凭据将每 7 天过期一次。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["如果您将应用保持在",(0,i.jsx)(e.strong,{children:"测试"}),"状态，请在",(0,i.jsx)(e.strong,{children:"测试用户"}),"下选择",(0,i.jsx)(e.strong,{children:"添加用户"}),"，添加您的 Google 账号电子邮件地址，然后选择",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧边栏中，选择",(0,i.jsx)(e.strong,{children:"客户端"}),`：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["选择",(0,i.jsx)(e.strong,{children:"创建客户端"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["对于",(0,i.jsx)(e.strong,{children:"应用类型"}),"，请选择",(0,i.jsx)(e.strong,{children:"Web 应用"}),"，并为客户端指定一个名称（例如 ",(0,i.jsx)(e.code,{children:"Home Assistant Client"}),"）。"]}),`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.strong,{children:"已获授权的重定向 URI"}),"下，添加 ",(0,i.jsx)(e.code,{children:"https://my.home-assistant.io/redirect/oauth"}),",，然后选择",(0,i.jsx)(e.strong,{children:"创建"}),`。
`,(0,i.jsxs)(e.blockquote,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"注意"}),"：这不是占位符。这是必须使用的 URI。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在随后弹出的对话框中，记下",(0,i.jsx)(e.strong,{children:"客户端 ID"})," 和",(0,i.jsx)(e.strong,{children:"客户端密钥"}),"。关闭对话框后，您将_无法_再次获取它们。"]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["记下这些字符串后，选择",(0,i.jsx)(e.strong,{children:"确定"}),"以关闭。"]}),`
`,(0,i.jsx)(e.li,{children:"恭喜！您现在成为了客户端密钥的守护者。请将它珍藏于您的宝箱之中。在大多数情况下，您的新凭据会在几分钟内生效。不过，Google 表示，在某些情况下，激活可能需要长达五个小时。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 Google Health service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_health",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=google_health",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"Google Health"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["接下来，集成设置会指导您输入",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"（OAuth 客户端 ID 和客户端密钥），并授权 Home Assistant 访问您的 Google Health 数据。"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"OAuth 和授权步骤"}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsx)(e.li,{children:"继续执行选择您要授权的 Google 账户的步骤。"}),`
`,(0,i.jsxs)(e.li,{children:[`系统会要求您授予访问 Google Health 账户中特定数据的权限。集成会根据您授予的权限动态调整：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"个人资料"}),"（必需）：允许 Home Assistant 验证您的账户身份。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"活动和健身"}),"（可选）：授予此权限范围会创建步数、距离、海拔、活动消耗卡路里、总消耗卡路里、爬楼层数、按强度划分的活动分钟数、活动区间分钟数以及久坐时间的传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"健康指标和测量"}),"（可选）：授予此权限范围会创建体重、身高、身体质量指数、体脂率、静息心率、心率变异性、血氧饱和度、呼吸频率以及 ",(0,i.jsx)(e.abbr,{title:"maximal oxygen consumption",children:"VO2 max"}),"（最大摄氧量）的传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"睡眠数据"}),"（可选）：授予此权限范围会创建睡眠开始和结束时间、各睡眠阶段时长（",(0,i.jsx)(e.abbr,{title:"rapid eye movement",children:"REM"}),"（快速眼动）、深睡和浅睡）、入睡时长、清醒时长、在床时长、入睡所需时间以及醒来后在床时长的传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"营养和水分"}),"（可选）：授予此权限范围会创建水分摄入、摄入卡路里、宏量营养素（总脂肪、总碳水化合物和蛋白质）、膳食纤维、糖、钠以及来自脂肪的卡路里的传感器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"配对设备"}),"（可选）：授予此权限范围会为您配对的可穿戴设备或其他设备创建电池电量和上次同步时间的诊断传感器。"]}),`
`]}),`
`]}),`
`,(0,i.jsx)(e.li,{children:"您可能会看到一条消息，提示该应用尚未通过验证。确认此消息以继续。"}),`
`,(0,i.jsxs)(e.li,{children:["现在您可以看到您授权 Home Assistant 访问的内容详情，底部有相关选项。选择",(0,i.jsx)(e.strong,{children:"继续"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["页面此时会显示",(0,i.jsx)(e.strong,{children:"将账户链接到 Home Assistant？"}),"，并注明",(0,i.jsx)(e.strong,{children:"您的实例 URL"}),"。如果不正确，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),"。如果一切正常，请选择",(0,i.jsx)(e.strong,{children:"链接账户"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["您可以关闭窗口并返回 Home Assistant，此时您应该会看到",(0,i.jsx)(e.strong,{children:"成功！"}),"消息。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"支持的功能",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"Google Health"})," 集成提供以下实体："]}),`
`,(0,i.jsxs)(e.h3,{id:"传感器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"活动传感器"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"适用于授予了“活动和健身”权限范围的账户。"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"活动消耗卡路里"}),"：每日活动消耗的能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"活动区间分钟数"}),"：所有心率区间的每日活动区间分钟数总和。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"心肺活动区间分钟数"}),"（",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）：在心肺心率区间获得的每日活动区间分钟数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"距离"}),"：每日距离。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"海拔"}),"：每日净海拔变化。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"燃脂活动区间分钟数"}),"（默认禁用）：在燃脂心率区间获得的每日活动区间分钟数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"爬楼层数"}),"：每日爬升的楼层数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"轻度活动"}),"：每日轻度活动的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"中等强度活动"}),"：每日中等强度活动的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"峰值活动区间分钟数"}),"（默认禁用）：在峰值心率区间获得的每日活动区间分钟数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"久坐时间"}),"（默认禁用）：每日久坐的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"步数"}),"：每日步数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"总消耗卡路里"}),"：每日消耗的总卡路里。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"高强度活动"}),"：每日高强度活动的时长。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"身体传感器"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"适用于授予了“健康指标和测量”权限范围的账户。"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"体脂率"}),"：体脂百分比。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"身体质量指数"}),"（",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）：根据体重和身高计算的身体质量指数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"心率变异性"}),"：每日平均心率变异性。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"身高"}),"（默认禁用）：身体身高。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"血氧饱和度"}),"：每日平均血氧饱和度百分比。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"呼吸频率"}),"：每日每分钟呼吸次数。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"静息心率"}),"：每日静息心率。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"VO2 max"}),"（默认禁用）：每日 ",(0,i.jsx)(e.abbr,{title:"maximal oxygen consumption",children:"VO2 max"}),"（最大摄氧量）。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"体重"}),"：身体体重。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"睡眠传感器"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"适用于授予了“睡眠数据”权限范围的账户。"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"深睡时长"}),"：睡眠期间处于深睡状态的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"浅睡时长"}),"：睡眠期间处于浅睡状态的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"REM 睡眠时长"}),"：睡眠期间处于 ",(0,i.jsx)(e.abbr,{title:"rapid eye movement",children:"REM"}),"（快速眼动）睡眠的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"睡眠结束时间"}),"：睡眠周期结束的时间戳。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"睡眠开始时间"}),"：睡眠周期开始的时间戳。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"入睡时长"}),"：睡眠期间处于睡眠状态的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"清醒时长"}),"：睡眠期间处于清醒状态的时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"在床时长"}),"：睡眠期间在床上的总时长。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"入睡所需时间"}),"：入睡所花费的时间。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"醒来后在床时长"}),"：醒来后在床上停留的时长。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"营养传感器"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"适用于授予了“营养和水分”权限范围的账户。"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"摄入卡路里"}),"：每日摄入的能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"来自脂肪的卡路里"}),"（",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）：每日从脂肪摄入的能量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"膳食纤维"}),"（默认禁用）：每日摄入的膳食纤维。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"水分摄入"}),"：每日摄入的液体量。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"蛋白质"}),"：每日摄入的蛋白质。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"钠"}),"（默认禁用）：每日摄入的钠。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"糖"}),"（默认禁用）：每日摄入的糖。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"总碳水化合物"}),"：每日摄入的总碳水化合物。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"总脂肪"}),"：每日摄入的总脂肪。"]}),`
`]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.strong,{children:"配对设备传感器"})}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.em,{children:"适用于授予了“配对设备”权限范围的账户。"})}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"电池电量"})," ",(0,i.jsx)(e.em,{children:"（诊断）"}),"：配对的健身追踪器或智能手表的电池百分比。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"上次同步时间"})," ",(0,i.jsx)(e.em,{children:"（诊断）"}),"：配对的健身追踪器或智能手表上次向 Google Health 同步数据的时间戳。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"google-health-自动化示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#google-health-自动化示例",children:"#"}),"Google Health 自动化示例"]}),`
`,(0,i.jsx)(e.p,{children:"此集成的真正强大之处在于根据您的健康指标自动化您的家庭环境或通知。以下是一些帮助您入门的思路。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化步数目标提醒",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化步数目标提醒",children:"#"}),"自动化：步数目标提醒"]}),`
`,(0,i.jsx)(e.p,{children:"如果您未达到每日步数目标，则在晚上发送通知。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：时间：20:00（晚上 8:00）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：数值状态：步数传感器低于您的目标（例如 10,000 步）"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：向您的手机发送通知"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"步数目标提醒的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Reminder to meet daily step goal"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "20:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.google_health_steps"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      below: 10000"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile_app_your_phone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          You have only completed"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.google_health_steps') }} steps today."})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Time for a short walk!"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化静息心率警报",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化静息心率警报",children:"#"}),"自动化：静息心率警报"]}),`
`,(0,i.jsx)(e.p,{children:"如果您的每日静息心率超过某个阈值（例如 80 bpm），则向您发送通知，这可能表明疲劳或压力。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),"：状态改变：静息心率传感器状态发生变化"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"条件"}),"：数值状态：静息心率高于 80 bpm"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),"：发送通知"]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"静息心率警报的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Alert on high resting heart rate"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.google_health_resting_heart_rate"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: numeric_state"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.google_health_resting_heart_rate"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 80"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile_app_your_phone"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Your resting heart rate is higher than usual at"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.google_health_resting_heart_rate') }}"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          bpm. Make sure to rest!"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"数据更新",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(e.p,{children:"集成会根据数据类型以不同的间隔更新传感器："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"活动传感器（活动消耗卡路里、活动区间分钟数、心肺活动区间分钟数、距离、海拔、燃脂活动区间分钟数、爬楼层数、轻度活动、中等强度活动、峰值活动区间分钟数、久坐时间、步数、总消耗卡路里、高强度活动）每 15 分钟更新一次。"}),`
`,(0,i.jsx)(e.li,{children:"营养传感器（摄入卡路里、来自脂肪的卡路里、膳食纤维、水分摄入、蛋白质、钠、糖、总碳水化合物、总脂肪）每 15 分钟更新一次。"}),`
`,(0,i.jsx)(e.li,{children:"睡眠传感器（深睡时长、浅睡时长、REM 睡眠时长、睡眠结束时间、睡眠开始时间、入睡时长、清醒时长、在床时长、入睡所需时间、醒来后在床时长）每小时更新一次。"}),`
`,(0,i.jsx)(e.li,{children:"身体传感器（体脂率、身体质量指数、心率变异性、身高、血氧饱和度、呼吸频率、静息心率、VO2 max、体重）每小时更新一次。"}),`
`,(0,i.jsx)(e.li,{children:"配对设备传感器（电池电量、上次同步时间）每小时更新一次。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"已知限制",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"轮询频率"}),"：数据会定期从 Google Health API 获取（活动和营养数据每 15 分钟一次；睡眠数据、身体测量和配对设备每小时一次）。不支持实时事件流。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备同步延迟"}),"：Home Assistant 中显示的数据取决于您的健身追踪器、智能手表或移动应用何时将其数据同步到 Google Health 云端服务器。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"依赖权限范围的实体"}),"：实体是根据初始 OAuth 授权期间授予的权限范围动态创建的。如果未选择某个特定权限范围，则不会创建该类别的实体。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"每日汇总"}),"：活动和睡眠传感器反映的是当前日历日的累计每日总量或汇总指标。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"配置损坏或不正确"}),`
`,(0,i.jsxs)(e.h3,{id:"症状集成未按预期工作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成未按预期工作",children:"#"}),"症状：集成未按预期工作"]}),`
`,(0,i.jsx)(e.p,{children:"Google Health 集成在设置时使用了错误的配置，例如错误的客户端 ID 或客户端密钥，因此无法按预期工作。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"Home Assistant 会将您在初始设置期间输入的凭据存储为应用凭据。重新设置集成时会复用这些已存储的凭据，因此错误的配置会一直存在，直到您将其删除。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["在",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html",children:"应用凭据"}),"用户界面中删除这些凭据。"]}),`
`,(0,i.jsx)(e.li,{children:"重新设置集成。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"授权后连接失败"}),`
`,(0,i.jsxs)(e.h3,{id:"症状home-assistant-返回错误",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状home-assistant-返回错误",children:"#"}),"症状：Home Assistant 返回错误"]}),`
`,(0,i.jsx)(e.p,{children:"授权似乎已成功，但 Home Assistant 返回连接错误。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(e.p,{children:"在您授权访问后，Home Assistant 会使用您的 Google 账户个人资料来验证您的身份，并检查该账户是否已关联到 Google Health。如果其中任一步骤失败，则无法完成设置。"}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-1",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["确认您已授予所需的",(0,i.jsx)(e.strong,{children:"个人资料"}),"权限。Home Assistant 需要个人资料权限范围来验证您的账户身份并设置集成。"]}),`
`,(0,i.jsxs)(e.li,{children:["确认您选择了正确的 Google 账户，并且该账户已在 Google Health 中设置。如果该账户未关联到 Google Health，Home Assistant 日志中会显示消息 ",(0,i.jsx)(e.code,{children:"The account is not linked to Google Health"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"需要频繁重新认证"}),`
`,(0,i.jsxs)(e.h3,{id:"症状集成每隔几天就要求重新认证",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成每隔几天就要求重新认证",children:"#"}),"症状：集成每隔几天就要求重新认证"]}),`
`,(0,i.jsx)(e.p,{children:"您可能会被要求比预期更频繁地重新认证，例如每 7 天一次。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["这意味着 OAuth 同意屏幕配置有误，或者您的身份验证令牌因其他原因被 Google 撤销。您还可能在日志中看到错误消息 ",(0,i.jsx)(e.code,{children:"invalid_grant: Token has been expired or revoked"}),"。"]}),`
`,(0,i.jsxs)(e.h4,{id:"解决方法-2",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-2",children:"#"}),"解决方法"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["最可能的原因是 ",(0,i.jsx)(e.strong,{children:"OAuth 同意屏幕"}),"默认设置为",(0,i.jsx)(e.strong,{children:"测试"}),"，这会使令牌在 7 天后过期。"]}),`
`,(0,i.jsxs)(e.li,{children:["访问 Google Cloud OAuth ",(0,i.jsx)(e.a,{href:"https://console.cloud.google.com/auth/audience",rel:"noopener noreferrer",target:"_blank",children:"受众"}),"页面，将",(0,i.jsx)(e.strong,{children:"发布状态"}),"设置为",(0,i.jsx)(e.strong,{children:"正式发布"}),"，然后在 Home Assistant 中再次重新授权该集成以获取新令牌。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 OAuth ",(0,i.jsx)(e.strong,{children:"品牌信息"}),"页面上将",(0,i.jsx)(e.strong,{children:"应用徽标"}),"留空，因为上传徽标会触发 Google 的验证流程。"]}),`
`,(0,i.jsxs)(e.li,{children:["有关令牌可能过期的其他原因，请参阅 ",(0,i.jsx)(e.a,{href:"https://developers.google.com/identity/protocols/oauth2#expiration",rel:"noopener noreferrer",target:"_blank",children:"Google Identity: Refresh token expiration"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"步数低于 Google Health 应用中的步数"}),`
`,(0,i.jsxs)(e.h3,{id:"症状步数总数不匹配",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状步数总数不匹配",children:"#"}),"症状：步数总数不匹配"]}),`
`,(0,i.jsx)(e.p,{children:"即使您的设备已同步且集成已更新，Home Assistant 中的步数仍低于 Google Health 应用中的总数。"}),`
`,(0,i.jsxs)(e.h4,{id:"描述-3",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,i.jsxs)(e.p,{children:["Home Assistant 显示的是 Google Health API 返回的每日步数总数。Google ",(0,i.jsx)(e.a,{href:"https://support.google.com/googlehealth/thread/450893169/?hl=en&msgid=451074221",rel:"noopener noreferrer",target:"_blank",children:"已确认 2026 年 7 月有关 API 与应用之间存在差异的报告"}),"。在 ",(0,i.jsx)(e.a,{href:"https://support.google.com/googlehealth/thread/476210586/?hl=en&msgid=476625119",rel:"noopener noreferrer",target:"_blank",children:"2026 年 11 月的更新"}),"中，Google 确认正在努力解决这些不一致问题。"]}),`
`,(0,i.jsx)(e.p,{children:"截至 2026 年 11 月 10 日，此问题尚无已确认的修复方案或 Home Assistant 变通方法。更频繁地刷新 Home Assistant 也无法恢复 Google API 响应中遗漏的步数。请关注所链接的 Google 讨论以获取更新。"}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"移除集成",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(h,{...s})}):h(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fgoogle_health.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"场景-1您已有凭据",text:"场景 1：您已有凭据",depth:3},{id:"场景-2您尚未设置凭据",text:"场景 2：您尚未设置凭据",depth:3},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"google-health-自动化示例",text:"Google Health 自动化示例",depth:2},{id:"自动化步数目标提醒",text:"自动化：步数目标提醒",depth:3},{id:"自动化静息心率警报",text:"自动化：静息心率警报",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状集成未按预期工作",text:"症状：集成未按预期工作",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"症状home-assistant-返回错误",text:"症状：Home Assistant 返回错误",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"症状集成每隔几天就要求重新认证",text:"症状：集成每隔几天就要求重新认证",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方法-2",text:"解决方法",depth:4},{id:"症状步数总数不匹配",text:"症状：步数总数不匹配",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Google Health",headingTitle:"Google Health",frontmatter:{title:"Google Health",ha_release:2026.8,ha_domain:"google_health",api:"Google Health API",api_link:"https://console.cloud.google.com/apis/library/health.googleapis.com",related:[{url:"https://developers.google.com/health"},{title:"Google Health API"},{url:"https://console.cloud.google.com/apis/library/health.googleapis.com"},{title:"Google Cloud 控制台"}],ha_integration_type:"service",ha_category:["Health & wellbeing"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@allenporter"],ha_platforms:["diagnostics","sensor"],description:"有关如何在 Home Assistant 中集成 Google Health 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Google Health 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:t})}}]);