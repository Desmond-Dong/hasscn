"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2e9"],{e0(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://azure.microsoft.com/en-us/services/data-explorer/",rel:"noopener noreferrer",target:"_blank",children:"Azure Data Explorer"})," 是一个高性能的时序数据库、查询引擎和仪表盘工具。Home Assistant 的 ",(0,n.jsx)(s.strong,{children:"Azure Data Explorer"})," 集成 允许您接入 Home Assistant 事件总线，并将事件转发到 Azure Data Explorer 以进行分析和仪表盘展示。之后，数据可以在构建仪表盘、PowerBi 和 Grafana 等工具中查看。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsx)(s.p,{children:"在将 Azure Data Explorer 添加到 Home Assistant 之前，您需要设置一个 Azure 账户、创建服务主体（Service Principal）、创建集群并添加数据库。"}),`
`,(0,n.jsxs)(s.h3,{id:"创建免费的-azure-账户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建免费的-azure-账户",children:"#"}),"创建免费的 Azure 账户"]}),`
`,(0,n.jsxs)(s.p,{children:["创建一个",(0,n.jsx)(s.a,{href:"https://azure.microsoft.com/",rel:"noopener noreferrer",target:"_blank",children:"免费的 Azure 账户"}),"。系统会要求您提供信用卡信息，但此处创建的所有资源都是免费的。"]}),`
`,(0,n.jsxs)(s.h3,{id:"创建服务主体service-principal应用注册",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建服务主体service-principal应用注册",children:"#"}),"创建服务主体（Service Principal，应用注册）"]}),`
`,(0,n.jsxs)(s.p,{children:["为了让 Home Assistant 与 Azure Data Explorer 进行身份验证，它需要一个",(0,n.jsx)(s.em,{children:"服务主体"}),"。"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["要创建服务主体，请按照",(0,n.jsx)(s.a,{href:"https://docs.microsoft.com/en-us/azure/data-explorer/provision-azure-ad-app",rel:"noopener noreferrer",target:"_blank",children:"创建 Microsoft Entra 应用注册"}),"指南中的步骤 1-7 操作。"]}),`
`,(0,n.jsxs)(s.li,{children:[`复制以下值以备后用：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"应用程序（客户端）ID：来自应用注册概览页面"}),`
`,(0,n.jsx)(s.li,{children:"目录（租户）ID：来自应用注册概览页面"}),`
`,(0,n.jsx)(s.li,{children:"机密值：来自步骤 1.7 中创建机密时"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"创建免费的-azure-data-explorer-集群和数据库",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建免费的-azure-data-explorer-集群和数据库",children:"#"}),"创建免费的 Azure Data Explorer 集群和数据库"]}),`
`,(0,n.jsxs)(s.p,{children:["创建 Azure Data Explorer 集群有两种方式：",(0,n.jsx)(s.strong,{children:"即用即付（PAYG）"}),"或",(0,n.jsx)(s.strong,{children:"免费"}),`。
要创建付费集群，请按照 `,(0,n.jsx)(s.a,{href:"https://docs.microsoft.com/en-us/azure/data-explorer/create-cluster-database-portal",rel:"noopener noreferrer",target:"_blank",children:"Microsoft 快速入门指南"}),`中的说明操作。
不过，Microsoft 已推出了免费方案，本指南将介绍如何设置免费的 Azure Data Explorer 集群和数据库：`]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"即用即付"}),"和",(0,n.jsx)(s.strong,{children:"免费"}),"版本之间存在一些差异："]}),`




















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"功能"}),(0,n.jsx)(s.th,{children:"即用即付集群"}),(0,n.jsx)(s.th,{children:"免费集群"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"数据摄取"}),(0,n.jsx)(s.td,{children:"流式和队列"}),(0,n.jsx)(s.td,{children:"仅队列（目前）"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:"集群大小"}),(0,n.jsx)(s.td,{children:"完全可扩展"}),(0,n.jsx)(s.td,{children:"4 vCPU、8 GB 内存、约 100 GB 数据"})]})]})]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://aka.ms/kustofree",rel:"noopener noreferrer",target:"_blank",children:"aka.ms/kustofree"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"My Cluster"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Create Cluster"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"为集群和数据库命名。"}),`
`,(0,n.jsxs)(s.li,{children:["复制",(0,n.jsx)(s.strong,{children:"数据库名称"}),"以备后用。"]}),`
`,(0,n.jsxs)(s.li,{children:["勾选",(0,n.jsx)(s.strong,{children:"条款和条件"}),"（阅读之后）并选择 ",(0,n.jsx)(s.strong,{children:"Create Cluster"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"一分钟内，您就会拥有一个就绪的 Azure Data Explorer 集群。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["数据库创建完成后，从页面顶部复制",(0,n.jsx)(s.strong,{children:"数据摄取 URI"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"创建-azure-数据表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-azure-数据表",children:"#"}),"创建 Azure 数据表"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://aka.ms/kustofree",rel:"noopener noreferrer",target:"_blank",children:"aka.ms/kustofree"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.strong,{children:"Query"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"逐条编写并执行以下语句，将 <> 之间的占位内容替换为之前复制的值（包括括号）。"}),`
`]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"kusto",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Give the Service Principal write access to the database"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".add "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"database"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'<databasename>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] ingestors ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'aadapp=<ApplicationID>;<DirectoryID>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Give the Service Principal read access to the database (used for connectivity checks)"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".add "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"database"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'<databasename>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] viewers ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'aadapp=<ApplicationID>;<DirectoryID>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Create a table for the data to be ingested into (replace the name and copy inserted *name* for later use)"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".create "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"table"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'<name_to_be_replaced>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] (entity_id: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", state: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", attributes: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"dynamic"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", last_changed: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"datetime"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", last_updated: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"datetime"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", context: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"dynamic"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"// Creat a mapping from the incoming JSON to the table and columns just created (replace the name with the table name from the previous step)"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".create "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"table"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'<name_to_be_replaced>'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] ingestion json mapping "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'ha_json_mapping'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'[{"column":"entity_id","path":"$.entity_id"},{"column":"state","path":"$.state"},{"column":"attributes","path":"$.attributes"},{"column":"last_changed","path":"$.last_canged"},{"column":"last_updated","path":"$.last_updated"},{"column":"context","path":"$.context"}]\''})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"以下是一个使用免费集群的示例，供参考："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"kusto",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".add "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"database"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'HomeAssistant'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] ingestors ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'aadapp=b5253d02-c8f4-1234-a0f0-818491ba2a1f;72f123bf-86f1-41af-91ab-2d7cd011db93'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".add "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"database"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'HomeAssistant'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] viewers ("}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'aadapp=b5253d02-c8f4-1234-a0f0-818491ba2a1f;72f123bf-86f1-41af-91ab-2d7cd011db93'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:");"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".create "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"table"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'raw'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] (entity_id: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", state: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"string"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", attributes: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"dynamic"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", last_changed: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"datetime"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", last_updated: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"datetime"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:", context: "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"dynamic"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:")"})]}),`
`,(0,n.jsx)(s.span,{className:"line"}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:".create "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-function)"},children:"table"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" ["}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'raw'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"] ingestion json mapping "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'ha_json_mapping'"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' \'[{"column":"entity_id","path":"$.entity_id"},{"column":"state","path":"$.state"},{"column":"attributes","path":"$.attributes"},{"column":"last_changed","path":"$.last_canged"},{"column":"last_updated","path":"$.last_updated"},{"column":"context","path":"$.context"}]\''})]})]})})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Azure Data Explorer service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_data_explorer",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=azure_data_explorer",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Azure Data Explorer"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["如果使用免费集群，请在表单中勾选 ",(0,n.jsx)(s.strong,{children:"Use Queueing client"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:"流程完成后，Home Assistant 就会将数据发送到 Azure Data Explorer。"}),`
`,(0,n.jsx)(s.p,{children:"默认情况下，Home Assistant 在发送前会缓冲 5 秒，而 Azure Data Explorer 中的批处理策略会进一步按默认设置进行批量处理。"}),`
`,(0,n.jsxs)(s.h2,{id:"筛选器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#筛选器",children:"#"}),"筛选器"]}),`
`,(0,n.jsx)(s.p,{children:"（可选）您可以在 configuration.yaml 文件中添加以下几行，以筛选摄取到 Azure Data Explorer 的数据："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example configuration.yaml entry"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"azure_data_explorer"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"homeassistant"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"media_player"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"filter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 为 Data Explorer 筛选域和实体。([配置筛选器](#configure-filter))"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有域中的所有实体"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的域列表（例如 `light`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要排除的域列表（例如 `light`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 包含所有匹配所列模式的实体（例如 `sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 排除所有匹配所列模式的实体（例如 `sensor.weather_*`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如 `light.attic`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要包含的实体列表（例如 `light.attic`）。"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]})]})})}),`
`,(0,n.jsx)(l.P,{type:"warning",title:"Warning",children:(0,n.jsx)(s.p,{children:`
如果不筛选域或实体，每个事件都会被发送到 Azure Data Explorer。`})}),`
`,(0,n.jsxs)(s.h3,{id:"配置筛选器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置筛选器",children:"#"}),"配置筛选器"]}),`
`,(0,n.jsxs)(s.p,{children:["默认情况下，不会排除任何实体。要限制哪些实体暴露给 ",(0,n.jsx)(s.code,{children:"Azure Data Explorer"}),"，您可以使用 ",(0,n.jsx)(s.code,{children:"filter"})," 参数。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"# Example filter to include specified domains and exclude specified entities"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"azure_data_explorer"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  filter"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_domains"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"alarm_control_panel"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    include_entity_globs"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.*_occupancy"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    exclude_entities"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen_light"})]})]})})}),`
`,(0,n.jsx)(s.p,{children:"筛选器的应用规则如下："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"无包含也无排除 - 通过所有实体。"}),`
`,(0,n.jsx)(s.li,{children:"有包含，无排除 - 仅包含指定的实体。"}),`
`,(0,n.jsx)(s.li,{children:"有排除，无包含 - 仅排除指定的实体。"}),`
`,(0,n.jsxs)(s.li,{children:[`同时有包含和排除：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`指定了要包含的域和/或 glob 模式：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果域被包含，且实体未被排除或不匹配排除的 glob 模式，则通过。"}),`
`,(0,n.jsx)(s.li,{children:"如果实体匹配包含的 glob 模式，且不匹配任何排除条件（域、glob 模式或所列实体），则通过。"}),`
`,(0,n.jsx)(s.li,{children:"如果域未被包含，glob 模式不匹配，且实体未被包含，则不通过。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`指定了要排除的域和/或 glob 模式，且包含中未列出域或 glob 模式
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果域被排除且实体未被包含，则不通过。"}),`
`,(0,n.jsx)(s.li,{children:"如果实体匹配排除的 glob 模式且实体未被包含，则不通过。"}),`
`,(0,n.jsx)(s.li,{children:"如果实体不匹配任何排除条件（域、glob 模式或所列实体），则通过。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`包含和排除均未指定域或 glob 模式
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果实体被包含，则通过（如上面的第 2 条）。"}),`
`,(0,n.jsx)(s.li,{children:"如果实体同时匹配包含和排除模式，则忽略该实体的排除设置。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"使用-azure-data-explorer",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用-azure-data-explorer",children:"#"}),"使用 Azure Data Explorer"]}),`
`,(0,n.jsx)(s.p,{children:`设置完成后，数据就会被发送到 Azure Data Explorer，您可以开始探索您的数据了。
以下是一些帮助您学习如何使用 Azure Data Explorer 的资源：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["MS Learn：",(0,n.jsx)(s.a,{href:"https://aka.ms/learn.kql",rel:"noopener noreferrer",target:"_blank",children:"https://aka.ms/learn.kql"}),"、",(0,n.jsx)(s.a,{href:"https://aka.ms/learn.adx",rel:"noopener noreferrer",target:"_blank",children:"https://aka.ms/learn.adx"})]}),`
`,(0,n.jsxs)(s.li,{children:["YouTube：",(0,n.jsx)(s.a,{href:"https://www.youtube.com/channel/UCPgPN-0DLaImaaDR_TtKR8A",rel:"noopener noreferrer",target:"_blank",children:"Microsoft Azure Data Explorer 官方 YouTube 频道"})]}),`
`,(0,n.jsxs)(s.li,{children:["博客：",(0,n.jsx)(s.a,{href:"https://techcommunity.microsoft.com/t5/azure-data-explorer-blog/bg-p/AzureDataExplorer",rel:"noopener noreferrer",target:"_blank",children:"Microsoft Data Explorer 官方博客"})]}),`
`]})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fazure_data_explorer.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"创建免费的-azure-账户",text:"创建免费的 Azure 账户",depth:3},{id:"创建服务主体service-principal应用注册",text:"创建服务主体（Service Principal，应用注册）",depth:3},{id:"创建免费的-azure-data-explorer-集群和数据库",text:"创建免费的 Azure Data Explorer 集群和数据库",depth:3},{id:"创建-azure-数据表",text:"创建 Azure 数据表",depth:3},{id:"配置",text:"配置",depth:2},{id:"筛选器",text:"筛选器",depth:2},{id:"配置筛选器",text:"配置筛选器",depth:3},{id:"使用-azure-data-explorer",text:"使用 Azure Data Explorer",depth:2}],title:"Azure Data Explorer",headingTitle:"",frontmatter:{title:"Azure Data Explorer",ha_release:2024.6,ha_domain:"azure_data_explorer",related:[{docs:"/docs/configuration/"}],ha_integration_type:"service",ha_category:["Cloud & developer tools"],ha_iot_class:"Cloud Push",ha_config_flow:!0,ha_codeowners:["@kaareseras"],description:"Azure Data Explorer 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Azure Data Explorer 集成的设置 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:o})}}]);