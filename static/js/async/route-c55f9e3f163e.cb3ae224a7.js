"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["l3p"],{dSf(e,r,s){s.N(r);var n=s.r("X1"),i=s.r("l");function h(e){let r={a:"a",blockquote:"blockquote",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(r.h1,{id:"rehlko",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#rehlko",children:"#"}),"Rehlko"]}),`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Rehlko"}),"（前身为 Kohler Energy Management）集成允许您通过 Home Assistant 监控",(0,n.jsx)(r.a,{href:"https://www.kohlerhomeenergy.rehlko.com/kohler-energy-management-app",rel:"noopener noreferrer",target:"_blank",children:"已启用的 Kohler 发电机"}),"的状态。此集成取代了旧版 Oncue 集成。"]}),`
`,(0,n.jsxs)(r.h2,{id:"配置",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(r.p,{children:"要将 Rehlko hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(r.p,{children:(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rehlko",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(r.details,{children:[`
`,(0,n.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["转到 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[`在右下角，选择
`,(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=rehlko",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:["搜索 ",(0,n.jsx)(r.strong,{children:"Rehlko"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"必需的手动输入",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#必需的手动输入",children:"#"}),"必需的手动输入"]}),`
`,(0,n.jsx)(r.p,{children:"要配置 Rehlko（Kohler Energy Management）账户，请输入以下信息："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"email"})}),"：用于登录 Rehlko（Kohler Energy Management）应用程序的电子邮箱。"]}),`
`,(0,n.jsxs)(r.li,{children:[(0,n.jsx)(r.strong,{children:(0,n.jsx)(r.code,{children:"password"})}),"：用于登录 Rehlko（Kohler Energy Management）应用程序的密码。"]}),`
`]}),`
`,(0,n.jsx)(r.p,{children:"该集成使用您的发电机名称作为设备名称，并将其用于实体名称中。若要更改此名称，建议在配置集成之前先在 Kohler 应用程序中进行更改。"}),`
`,(0,n.jsxs)(r.h2,{id:"二进制传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,n.jsx)(r.p,{children:"此集成提供以下二进制传感器，帮助您跟踪发电机的关键状态："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Auto run（自动运行）"}),`
让您了解停电时发电机是否会自动启动。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Connectivity（连接状态）"}),`
显示您的发电机当前是否已连接到 Rehlko 云。`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Oil pressure（机油压力）"}),`
监控机油压力传感器。如果此传感器为`,(0,n.jsx)(r.em,{children:"开启"}),"状态，则表示机油压力存在问题。"]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"Load shed（负载削减）"}),`
监控受管负载的削减状态。如果此传感器为`,(0,n.jsx)(r.em,{children:"开启"}),"状态，则表示负载正在被削减。发电机最多可管理6个负载。",(0,n.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(r.p,{children:"此集成提供的传感器取决于您的发电机和转换开关上安装的具体仪表设备。传感器的可用性可能差异很大——即使是同一型号的设备之间也是如此。"}),`
`,(0,n.jsxs)(r.h3,{id:"状态传感器",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#状态传感器",children:"#"}),"状态传感器"]}),`
`,(0,n.jsx)(r.p,{children:"状态传感器提供发电机整体状态的信息。"}),`
`,(0,n.jsxs)(r.blockquote,{children:[`
`,(0,n.jsxs)(r.p,{children:[(0,n.jsx)(r.strong,{children:"注意："})," 此值列表并不完整。如果您观察到新的值，请通过提交 issue 进行报告。"]}),`
`]}),`
`,(0,n.jsxs)(r.h4,{id:"发电机状态",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发电机状态",children:"#"}),"发电机状态"]}),`
`,(0,n.jsx)(r.p,{children:"提供发电机的整体状态。"}),`





























`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"值"}),(0,n.jsx)(r.th,{children:"描述"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"ReadyToRun"})}),(0,n.jsx)(r.td,{children:"发电机已就绪，可在停电时运行。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Running"})}),(0,n.jsx)(r.td,{children:"发电机正在运行。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"RunningExercise"})}),(0,n.jsx)(r.td,{children:"发电机当前正在运行其锻炼程序。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Shutdown"})}),(0,n.jsxs)(r.td,{children:["发电机因故障已停机，停电时",(0,n.jsx)(r.strong,{children:"不会"}),"运行。"]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"SwitchStateOff"})}),(0,n.jsxs)(r.td,{children:["发电机已关闭，停电时",(0,n.jsx)(r.strong,{children:"不会"}),"运行。"]})]})]})]}),`
`,(0,n.jsxs)(r.h4,{id:"发动机状态",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发动机状态",children:"#"}),"发动机状态"]}),`
`,(0,n.jsx)(r.p,{children:"提供详细的发动机状态。"}),`









































`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"值"}),(0,n.jsx)(r.th,{children:"描述"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"CrankOn"})}),(0,n.jsx)(r.td,{children:"发电机当前正在启动并尝试启动。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Off"})}),(0,n.jsxs)(r.td,{children:["发电机已关闭，停电时",(0,n.jsx)(r.strong,{children:"不会"}),"运行。"]})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Running"})}),(0,n.jsx)(r.td,{children:"发电机正在运行。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Standby"})}),(0,n.jsx)(r.td,{children:"发电机已就绪，可在停电时运行。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Stopping"})}),(0,n.jsx)(r.td,{children:"发电机正在停止。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"PerformingFullSpeedDiagnostics"})}),(0,n.jsx)(r.td,{children:"发电机正在运行全速诊断。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"PerformingUnloadedFullSpeedExercise"})}),(0,n.jsx)(r.td,{children:"发电机正在运行无负载全速锻炼。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"PerformingVariableSpeedExercise"})}),(0,n.jsx)(r.td,{children:"发电机正在运行变速锻炼。"})]})]})]}),`
`,(0,n.jsxs)(r.h4,{id:"电源来源",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电源来源",children:"#"}),"电源来源"]}),`
`,(0,n.jsx)(r.p,{children:"提供家庭电源来源的指示。"}),`

















`,(0,n.jsxs)(r.table,{children:[(0,n.jsx)(r.thead,{children:(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.th,{children:"值"}),(0,n.jsx)(r.th,{children:"描述"})]})}),(0,n.jsxs)(r.tbody,{children:[(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Generator"})}),(0,n.jsx)(r.td,{children:"发电机正在为家庭供电。"})]}),(0,n.jsxs)(r.tr,{children:[(0,n.jsx)(r.td,{children:(0,n.jsx)(r.code,{children:"Utility"})}),(0,n.jsx)(r.td,{children:"公用电网正在为家庭供电。"})]})]})]}),`
`,(0,n.jsxs)(r.h2,{id:"已测试的发电机",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已测试的发电机",children:"#"}),"已测试的发电机"]}),`
`,(0,n.jsx)(r.p,{children:"以下是已测试的发电机型号："}),`
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://resources.kohler.com/power/kohler/residential/pdf/tp6908.pdf",rel:"noopener noreferrer",target:"_blank",children:"38RCLB"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.kohlerhomeenergy.rehlko.com/products/home+generators/26rca",rel:"noopener noreferrer",target:"_blank",children:"26RCA"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://resources.kohler.com/power/kohler/residential/pdf/tp6804.pdf",rel:"noopener noreferrer",target:"_blank",children:"20RESA"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.kohlerhomeenergy.rehlko.com/products/home+generators/20rca",rel:"noopener noreferrer",target:"_blank",children:"20RCA"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.kohler.com/content/dam/kohler-com-NA/Lifestyle/PDF/PDF-tp6803.pdf",rel:"noopener noreferrer",target:"_blank",children:"14RESA"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.a,{href:"https://www.kohlerhomeenergy.rehlko.com/products/home+generators/30rcla",rel:"noopener noreferrer",target:"_blank",children:"30RCL"})}),`
`]}),`
`,(0,n.jsxs)(r.h2,{id:"数据更新",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(r.p,{children:"该集成每10分钟轮询一次 Rehlko 云。"}),`
`,(0,n.jsxs)(r.h2,{id:"移除集成",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(r.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(r.ol,{children:[`
`,(0,n.jsxs)(r.li,{children:["前往 ",(0,n.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"设备"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集线器"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"服务"})}),`
`,(0,n.jsx)(r.li,{children:(0,n.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["要确认，请选择",(0,n.jsx)(r.strong,{children:"删除"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(r.strong,{children:"移除"}),"或",(0,n.jsx)(r.strong,{children:"保留"}),`。
`,(0,n.jsxs)(r.ul,{children:[`
`,(0,n.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...i.R(),...e.components};return r?(0,n.jsx)(r,{...e,children:(0,n.jsx)(h,{...e})}):h(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Frehlko.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"必需的手动输入",text:"必需的手动输入",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"状态传感器",text:"状态传感器",depth:3},{id:"发电机状态",text:"发电机状态",depth:4},{id:"发动机状态",text:"发动机状态",depth:4},{id:"电源来源",text:"电源来源",depth:4},{id:"已测试的发电机",text:"已测试的发电机",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Rehlko",headingTitle:"Rehlko",frontmatter:{title:"Rehlko",ha_release:2025.5,ha_domain:"rehlko",ha_integration_type:"hub",ha_category:["Backup power"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@bdraco","@peterager"],ha_platforms:["binary_sensor","sensor"],description:"支持 Rehlko 设备（前身为 Oncue 和 Kohler Energy） 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"支持 Rehlko 设备（前身为 Oncue 和 Kohler Energy） 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:d})}}]);