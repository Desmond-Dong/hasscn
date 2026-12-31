"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bjz"],{cGx(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function o(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"rejseplanen",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rejseplanen",children:"#"}),"Rejseplanen"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Rejseplanen"})," 集成 使用来自 ",(0,n.jsx)(e.a,{href:"https://www.rejseplanen.dk/",rel:"noopener noreferrer",target:"_blank",children:"Rejseplanen"})," 的时刻表数据，为您提供丹麦公共交通的出行详情。"]}),`
`,(0,n.jsx)(e.p,{children:"设置时，该集成会使用您的 API 密钥连接到 Rejseplanen 云端 API。然后，您可以为每个要监控的站点添加一个设备，每个站点设备都会提供下一班次出发信息的传感器实体。"}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
为符合 Home Assistant 标准，传感器上先前可用的额外属性已被移除。`})}),`
`,(0,n.jsxs)(e.h2,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(e.p,{children:"要使用此集成，您需要一个 Rejseplanen API 密钥："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["访问 ",(0,n.jsx)(e.a,{href:"https://labs.rejseplanen.dk/hc/da/requests/new",rel:"noopener noreferrer",target:"_blank",children:"Rejseplanen API 申请表单"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["申请时选择 ",(0,n.jsx)(e.strong,{children:"Private user"}),"（私人用户）。"]}),`
`,(0,n.jsx)(e.li,{children:"填写表单并提交您的申请。"}),`
`,(0,n.jsx)(e.li,{children:"您将通过电子邮件收到 API 密钥。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"私人 API 密钥每月允许最多 50,000 次 API 调用，足以通过定期轮询监控多个站点。"}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Rejseplanen service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rejseplanen",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["转到 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:[`在右下角，选择
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rejseplanen",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Rejseplanen"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"在设置过程中，系统会要求您提供以下信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"API key"})}),"：由 Rejseplanen.dk 提供的 API 密钥。它用于验证所有 API 请求，并决定您的访问级别和速率限制。"]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
Rejseplanen 仅支持单个集成条目。要使用其他 API 密钥，请移除该集成并重新设置。`})}),`
`,(0,n.jsxs)(e.h2,{id:"从-yaml-配置迁移",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-yaml-配置迁移",children:"#"}),"从 YAML 配置迁移"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您之前通过 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 配置了 Rejseplanen，则无法自动导入。Rejseplanen 现在需要 API 密钥，而 YAML 配置中并未提供。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["通过 UI 设置集成以提供您的 API 密钥，然后为每个要监控的位置",(0,n.jsx)(e.a,{href:"#adding-a-stop",children:"添加站点"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["从 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中移除 ",(0,n.jsx)(e.code,{children:"sensor:"})," 下的 ",(0,n.jsx)(e.code,{children:"rejseplanen"})," 条目。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#reloading-the-configuration-to-apply-changes",children:"重启 Home Assistant"})," 以应用更改。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/repairs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/repairs.svg",alt:"Open Settings > System > Repairs in your Home Assistant instance."})})," 下的修复问题会提醒您移除 YAML 配置。"]}),`
`,(0,n.jsxs)(e.h2,{id:"添加站点",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加站点",children:"#"}),"添加站点"]}),`
`,(0,n.jsx)(e.p,{children:"每个要监控的站点都作为单独的设备添加。使用 API 密钥设置集成后，为每个要跟踪的位置添加一个站点："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Rejseplanen"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Add stop"}),"（添加站点）。"]}),`
`,(0,n.jsx)(e.li,{children:"输入站点的详细信息。只有站点 ID 是必填项。各选项将在这些步骤之后说明。"}),`
`,(0,n.jsxs)(e.li,{children:["选择 ",(0,n.jsx)(e.strong,{children:"Submit"}),`（提交）。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：集成会立即开始监控该站点，并为下一班次出发创建传感器实体。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"添加站点时，系统会要求您提供以下信息："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Stop ID"})}),"：要监控的站点或车站的唯一标识符。有关如何获取此值，请参阅",(0,n.jsx)(e.a,{href:"#finding-a-stop-id",children:"查找站点 ID"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Name"})}),"：此站点的可选名称。该名称用于设备和实体名称中。默认为 ",(0,n.jsx)(e.strong,{children:"Unknown stop"}),"（未知站点），因此请为每个站点指定自己的名称，以便轻松区分您的设备和实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Direction"})}),"：一个可选的筛选器，仅显示开往特定目的地的班次。留空则显示所有班次。您可以添加多个方向，且每个值必须与 Rejseplanen API 返回的内容完全一致（区分大小写）。请参阅",(0,n.jsx)(e.a,{href:"#finding-direction-values",children:"查找方向值"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:(0,n.jsx)(e.code,{children:"Departure type"})}),"：一个可选的筛选器，仅显示特定类型的班次，例如 S-tog（市郊列车）、公交车或地铁。您可以选择多种类型。留空则显示该站点可用的所有班次类型。所有选项请参阅",(0,n.jsx)(e.a,{href:"#departure-types",children:"班次类型"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"查找站点-id",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找站点-id",children:"#"}),"查找站点 ID"]}),`
`,(0,n.jsx)(e.p,{children:"站点 ID 是每个公共交通站点或车站的唯一标识符。您可以通过文本搜索或坐标来查找。"}),`
`,(0,n.jsxs)(e.h3,{id:"按名称或位置搜索",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按名称或位置搜索",children:"#"}),"按名称或位置搜索"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开网页浏览器并访问以下 URL："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"https://www.rejseplanen.dk/api/location.name?input=<search_term>&accessId=<YOUR_API_KEY>"})})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"<search_term>"}),' 替换为您的站点名称（例如 "Roskilde St." 或 "Copenhagen Airport"）。']}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"<YOUR_API_KEY>"})," 替换为您的 Rejseplanen API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 XML 响应中查找您的站点，并找到 ",(0,n.jsx)(e.code,{children:"extId"})," 属性。这就是您的站点 ID。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"搜索-roskilde-st-的示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搜索-roskilde-st-的示例",children:"#"}),'搜索 "Roskilde St." 的示例']}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"https://www.rejseplanen.dk/api/location.name?input=Roskilde%20St.&accessId=YOUR_API_KEY"})})})})}),`
`,(0,n.jsxs)(e.p,{children:["响应中包含与您的搜索匹配的站点。在此示例中，站点 ID 为 ",(0,n.jsx)(e.code,{children:"8600617"}),"。您可以在 ",(0,n.jsx)(e.code,{children:"StopLocation"})," 元素的 ",(0,n.jsx)(e.code,{children:"extId"})," 属性中看到它。"]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"XML 响应示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"xml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"LocationList"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  xmlns"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://hacon.de/hafas/proxy/hafas-proxy"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  serverVersion"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2.49.1"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  dialectVersion"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2.45-Rejseplanen"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  requestId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"r2gm7s2iiist82wg"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessages"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"requestTime"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      2025-06-16 11:53:58"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backendInfo"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ttp=16601#16676 plancode0=72z27 planid=1749820065"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      planid0=1749820065 planid_adr=1746438686 plancode_adr=52iz0"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      planid_poi=1746518115 plancode_poi=538ad"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      srvv=5.45.Rejseplanen.17.3.12 (customer/hcudk/release/2025.2.0.3)"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      [2025-04-21] tlibv=TRFVER: rel/dk/11.00.8 2025-02-10 16:37:34"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      +0100 Rejsekort v11.0.8 jno=1"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessages"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"A=1@O=Roskilde St.@X=12088550@Y=55639093@U=86@L=8600617@..."'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    extId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"8600617"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    isMainMast"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"true"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Roskilde St."'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"12.08855"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"55.639093"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    weight"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"22212"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    products"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"239"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    minimumChangeDuration"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"PT5M"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    ..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  ..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"</"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"LocationList"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"按坐标搜索",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按坐标搜索",children:"#"}),"按坐标搜索"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.a,{href:"https://www.openstreetmap.org",rel:"noopener noreferrer",target:"_blank",children:"OpenStreetMap"})," 上找到您的位置。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["URL 中会显示坐标（例如：",(0,n.jsx)(e.code,{children:"#map=18/56.15756/10.20674"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"访问以下 URL："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"https://www.rejseplanen.dk/api/location.nearbystops?originCoordLong=<longitude>&originCoordLat=<latitude>&maxNo=10&accessId=<YOUR_API_KEY>"})})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"将坐标和 API 密钥替换为您的值。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["响应会显示距离您位置最近的 10 个站点。找到您想要的站点，并使用其 ",(0,n.jsx)(e.code,{children:"extId"})," 作为站点 ID。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"搜索-roskilde-附近站点的示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#搜索-roskilde-附近站点的示例",children:"#"}),"搜索 Roskilde 附近站点的示例"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"https://www.rejseplanen.dk/api/location.nearbystops?originCoordLong=12.088367&originCoordLat=55.637912&maxNo=10&accessId=YOUR_API_KEY"})})})})}),`
`,(0,n.jsx)(e.p,{children:"结果："}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"XML 响应示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"xml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"<"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"LocationList"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  xmlns"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"http://hacon.de/hafas/proxy/hafas-proxy"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  serverVersion"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2.49.1"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  dialectVersion"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2.45-Rejseplanen"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"  requestId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"m54u7sm8gq4pww8x"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessages"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"requestTime"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      2025-06-16 12:28:27"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" key"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"backendInfo"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      ttp=16601#16676 plancode0=72z27 planid=1749820065"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      planid0=1749820065 planid_adr=1746438686 plancode_adr=52iz0"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      planid_poi=1746518115 plancode_poi=538ad srvv=5.45.Rejseplanen"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      (customer/hcudk/release/2025.2.0.3) [2025-04-21]"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      tlibv=TRFVER: rel/dk/11.00.8 2025-02-10 16:37:34 +0100"})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      Rejsekort v11.0.8 jno=1"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessage"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"TechnicalMessages"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"A=1@O=Roskilde St. (togbus)@X=12088388@Y=55637826@U=86@L=8651617@"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    extId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"8651617"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Roskilde St. (togbus)"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"12.088388"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"55.637826"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    weight"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1563"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    dist"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"10"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    products"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"8"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    minimumChangeDuration"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"PT5M"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    ..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"A=1@O=Roskilde St. (togbus)@X=12088334@Y=55637799@U=86@L=8650617@"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    extId"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"8650617"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Roskilde St. (togbus)"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"12.088334"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    lat"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"55.637799"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    weight"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1563"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    dist"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"13"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    products"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"8"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:"    minimumChangeDuration"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"PT5M"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    ..."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"StopLocation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"</"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"LocationList"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["在列表中找到您想要的站点，并使用 ",(0,n.jsx)(e.code,{children:"extId"})," 属性作为您的站点 ID。在此示例中，您可以看到两个站点：",(0,n.jsx)(e.code,{children:"8651617"})," 和 ",(0,n.jsx)(e.code,{children:"8650617"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"查找方向值",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查找方向值",children:"#"}),"查找方向值"]}),`
`,(0,n.jsxs)(e.p,{children:["要按方向筛选，您需要该站点可用的确切方向值。这些值来自 API 响应中的 ",(0,n.jsx)(e.code,{children:"direction"})," 属性。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"打开网页浏览器并访问以下 URL："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"text",children:(0,n.jsx)(e.code,{children:(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{children:"https://www.rejseplanen.dk/api/departureBoard?id=<YOUR_STOP_ID>&accessId=<YOUR_API_KEY>"})})})})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"<YOUR_STOP_ID>"})," 替换为您的站点 ID（请参阅",(0,n.jsx)(e.a,{href:"#finding-a-stop-id",children:"查找站点 ID"}),"）。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["将 ",(0,n.jsx)(e.code,{children:"<YOUR_API_KEY>"})," 替换为您的 Rejseplanen API 密钥。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在 XML 响应中，找到每个 ",(0,n.jsx)(e.code,{children:"Departure"})," 元素上的 ",(0,n.jsx)(e.code,{children:"direction"})," 属性。这些就是您的站点可用的方向值。"]}),`
`,(0,n.jsx)(e.details,{children:`
`})]}),`
`]}),`
`,(0,n.jsx)(e.summary,{children:"XML 响应示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"xml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"DepartureBoard"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Departure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"1A"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"BUS"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" direction"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Nørrebro St."'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ... />"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Departure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"2C"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"BUS"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" direction"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"Airport"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ... />"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"     <"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"Departure"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"S"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"S"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-function)"},children:" direction"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"="}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"København H"'}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:" ... />"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"   </"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"DepartureBoard"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:">"})]})]})})}),`

`,(0,n.jsxs)(e.ol,{start:"5",children:[`
`,(0,n.jsxs)(e.li,{children:["在方向筛选器中使用 ",(0,n.jsx)(e.code,{children:"direction"}),' 属性中的确切文本。例如，要仅显示开往 "Nørrebro St." 的班次，请输入 ',(0,n.jsx)(e.code,{children:"Nørrebro St."}),`（区分大小写）。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["设置完成后，下一班次的方向将通过 ",(0,n.jsx)(e.strong,{children:"Towards"}),"（开往）传感器公开。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"班次类型",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#班次类型",children:"#"}),"班次类型"]}),`
`,(0,n.jsx)(e.p,{children:"您可以按以下班次类型筛选站点："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"城市公交车"}),"（",(0,n.jsx)(e.code,{children:"bus"}),"）：常规城市公交服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"快速公交车"}),"（",(0,n.jsx)(e.code,{children:"express_bus"}),"）：长途或高速公交服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"渡轮"}),"（",(0,n.jsx)(e.code,{children:"ferry"}),"）：渡轮服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"灵活交通"}),"（",(0,n.jsx)(e.code,{children:"flexible_bus"}),"）：按需或灵活公交服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"航班"}),"（",(0,n.jsx)(e.code,{children:"flight"}),"）：航班（如有提供）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"InterCity 列车"}),"（",(0,n.jsx)(e.code,{children:"ic"}),"）：IC 和 IB 长途列车"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"InterCity Lyn 列车"}),"（",(0,n.jsx)(e.code,{children:"icl"}),"）：快速列车（ICL、ICL-X、ICL+）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"轻轨"}),"（",(0,n.jsx)(e.code,{children:"letbane"}),"）：轻轨或有轨电车服务（Letbanen）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"地铁"}),"（",(0,n.jsx)(e.code,{children:"metro"}),"）：地铁服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"夜间及特殊公交车"}),"（",(0,n.jsx)(e.code,{children:"night_bus"}),"）：夜间公交和其他特殊公交服务"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"区域列车"}),"（",(0,n.jsx)(e.code,{children:"re"}),"）：区域列车（Re、RA、RX）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"S-tog 列车"}),"（",(0,n.jsx)(e.code,{children:"s_tog"}),"）：S-tog 列车（哥本哈根市郊铁路）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"长途列车"}),"（",(0,n.jsx)(e.code,{children:"tog"}),"）：EC、IR、ICE、SJ 及其他长途列车"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"支持的功能",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(e.h3,{id:"传感器",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(e.p,{children:"添加站点后，集成会基于下一班次出发创建以下传感器实体："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Line"}),"（线路）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_line"}),"）：下一班次出发的线路编号或名称"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Departing in"}),"（出发时间）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_departing_in"}),"）：下一班次出发的时间戳"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Delayed by"}),"（延误）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_delayed_by"}),"）：班次延误的分钟数，准点则为 0"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Towards"}),"（开往）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_towards"}),"）：下一班次出发的目的地或方向"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Departing from track"}),"（出发站台）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_departing_from_track"}),"）：轨道或站台编号（如有）"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"Number of departures"}),"（班次数量）（",(0,n.jsx)(e.code,{children:"sensor.<stop_name>_number_of_departures"}),"）：符合您筛选条件的即将出发的班次数量"]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"这些传感器不会添加额外的状态属性。"}),`
`,(0,n.jsxs)(e.h2,{id:"rejseplanen-自动化示例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rejseplanen-自动化示例",children:"#"}),"Rejseplanen 自动化示例"]}),`
`,(0,n.jsxs)(e.p,{children:["该集成默认每 5 分钟轮询一次班次数据。您可以使用自动化在特定时间更频繁地更新传感器。在此之前，请关闭自动更新，以免默认轮询与您的自动化同时运行（请参阅",(0,n.jsx)(e.a,{href:"#data-updates",children:"数据更新"}),"）。"]}),`
`,(0,n.jsx)(e.p,{children:"该集成通过单个请求获取所有站点的班次数据，因此刷新一个传感器会刷新所有站点。因此，以下示例仅更新单个传感器。"}),`
`,(0,n.jsxs)(e.h3,{id:"自动化高峰时段更频繁的更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化高峰时段更频繁的更新",children:"#"}),"自动化：高峰时段更频繁的更新"]}),`
`,(0,n.jsx)(e.p,{children:"此示例在早高峰时段（7:00–9:00）每 2 分钟更新一次传感器，并在典型通勤时间前的最后 5 分钟内每分钟更新一次。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),`：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"时间模式，每 2 分钟"}),`
`,(0,n.jsx)(e.li,{children:"时间，在 08:55、08:56、08:57、08:58 和 08:59"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"条件"}),"：时间，介于 07:00 和 09:00 之间"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：Home Assistant Core Integration：更新实体"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"YAML 示例：高峰时段更频繁的更新"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Peak hour frequent departure updates"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time_pattern"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        minutes"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "/2"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        at"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"08:55:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"08:56:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"08:57:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"08:58:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:'"08:59:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    conditions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        after"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "07:00:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        before"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "09:00:00"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.my_station_departing_in"})]})]})})}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"自动化通过按钮按需更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化通过按钮按需更新",children:"#"}),"自动化：通过按钮按需更新"]}),`
`,(0,n.jsxs)(e.p,{children:["此示例在您按下仪表盘按钮时刷新班次数据。该按钮是一个输入按钮 辅助元素，您可以在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})})," 下单独创建。此示例使用实体 ID 为 ",(0,n.jsx)(e.code,{children:"input_button.refresh_departures"})," 的辅助元素。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"触发器"}),"：仪表盘按钮被按下"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"动作"}),"：Home Assistant Core Integration：更新实体"]}),`
`]}),`
`,(0,n.jsxs)(e.details,{children:[`
`,(0,n.jsx)(e.summary,{children:"YAML 示例：通过按钮按需更新"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Refresh departures on button press"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" input_button.refresh_departures"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" homeassistant.update_entity"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.my_station_departing_in"})]})]})})}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsx)(e.p,{children:`
请注意 API 速率限制（私人密钥每月 50,000 次调用）。频繁更新可能会很快耗尽您的配额。请监控您的使用情况并调整更新间隔。
无论配置了多少个站点，每次数据更新都使用一次 API 调用。`})}),`
`,(0,n.jsxs)(e.h2,{id:"数据更新",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(e.p,{children:"该集成默认每 5 分钟从 Rejseplanen API 轮询一次班次数据。"}),`
`,(0,n.jsx)(e.p,{children:"如果您想自行管理轮询，例如在一天中的不同时段以不同频率更新传感器，请先关闭自动更新。否则，默认的 5 分钟轮询会与您自己的更新同时继续进行，并消耗更多每月 API 配额："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择 ",(0,n.jsx)(e.strong,{children:"Rejseplanen"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在集成条目旁边，选择三个点 [mdi:dots-vertical] 菜单，然后选择 ",(0,n.jsx)(e.strong,{children:"System options"}),"（系统选项）。"]}),`
`,(0,n.jsxs)(e.li,{children:["关闭 ",(0,n.jsx)(e.strong,{children:"Enable polling for changes"}),"（启用更改轮询）。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["有关按自己的计划更新实体的更多信息，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/index.html#defining-a-custom-polling-interval",children:"定义自定义轮询间隔"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["传感器实体仅显示下一班次出发。无法获取包含所有详细信息的即将出发班次的完整列表。要查看有多少即将出发的班次符合您的筛选条件，请查看 ",(0,n.jsx)(e.strong,{children:"Number of departures"}),"（班次数量）传感器。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"设备"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集线器"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"服务"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要确认，请选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(e.strong,{children:"移除"}),"或",(0,n.jsx)(e.strong,{children:"保留"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(o,{...s})}):o(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frejseplanen.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"从-yaml-配置迁移",text:"从 YAML 配置迁移",depth:2},{id:"添加站点",text:"添加站点",depth:2},{id:"查找站点-id",text:"查找站点 ID",depth:2},{id:"按名称或位置搜索",text:"按名称或位置搜索",depth:3},{id:"搜索-roskilde-st-的示例",text:'搜索 "Roskilde St." 的示例',depth:4},{id:"按坐标搜索",text:"按坐标搜索",depth:3},{id:"搜索-roskilde-附近站点的示例",text:"搜索 Roskilde 附近站点的示例",depth:4},{id:"查找方向值",text:"查找方向值",depth:2},{id:"班次类型",text:"班次类型",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"rejseplanen-自动化示例",text:"Rejseplanen 自动化示例",depth:2},{id:"自动化高峰时段更频繁的更新",text:"自动化：高峰时段更频繁的更新",depth:3},{id:"自动化通过按钮按需更新",text:"自动化：通过按钮按需更新",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Rejseplanen",headingTitle:"Rejseplanen",frontmatter:{title:"Rejseplanen",ha_release:.88,ha_domain:"rejseplanen",related:[{url:"https://labs.rejseplanen.dk/hc/en-us/articles/21553113674909-Adgang-til-data-fra-Labs"},{title:"Rejseplanen Labs"}],ha_integration_type:"service",ha_category:["Public transport"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Jawar19"],ha_platforms:["sensor"],description:"在 Home Assistant 中集成丹麦 Rejseplanen 时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中集成丹麦 Rejseplanen 时刻表数据的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);