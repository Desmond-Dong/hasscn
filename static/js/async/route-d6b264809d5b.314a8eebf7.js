"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qkg"],{Tu(s,e,r){r.N(e);var n=r.r("X1"),t=r.r("l"),i=r.r("A");function a(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"srp-energy",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#srp-energy",children:"#"}),"SRP Energy"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"SRP Energy"})," 集成 集成为其客户显示来自 SRP 每小时用电量报告的信息。"]}),`
`,(0,n.jsxs)(e.p,{children:["您需要一个用户名、密码和账户 ID，可以在 ",(0,n.jsx)(e.a,{href:"https://www.srpnet.com",rel:"noopener noreferrer",target:"_blank",children:"SRP"})," 上创建。"]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 SRP Energy service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=srp_energy",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=srp_energy",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"SRP Energy"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"能源",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#能源",children:"#"}),"能源"]}),`
`,(0,n.jsxs)(e.p,{children:[`由于公用事业公司发布用量/费用数据存在延迟，该集成会将数据插入到统计对象中。
您可以在 `,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),' 中找到这些统计信息，并搜索 "srp"。']}),`
`,(0,n.jsx)(i.P,{type:"note",title:"Note",children:(0,n.jsx)(e.p,{children:`
由于这种延迟，您在能源仪表盘中看不到今天的数据，昨天的数据可能需要几个小时才能完整显示。`})}),`
`,(0,n.jsx)(e.p,{children:"在初始设置时，该集成会拉取上个月的每小时数据。"}),`
`,(0,n.jsxs)(e.p,{children:["在能源仪表盘的配置中（",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_energy/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_energy.svg",alt:"Open Settings > Dashboards > Energy in your Home Assistant instance."})}),"）："]}),`
`,(0,n.jsx)(e.p,{children:"对于电力："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Electricity grid"})," 下选择 ",(0,n.jsx)(e.strong,{children:"Add consumption"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["为 ",(0,n.jsx)(e.strong,{children:"consumed energy"})," 选择 ",(0,n.jsx)(e.strong,{children:"SRP {custom name} electric consumption"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择单选按钮 ",(0,n.jsx)(e.strong,{children:"Use an entity tracking the total costs"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["为 ",(0,n.jsx)(e.strong,{children:"entity with the total costs"})," 选择 ",(0,n.jsx)(e.strong,{children:"SRP {custom name} electric cost"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"已知限制",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"数据存在延迟，通常最长可达一天。"}),`
`,(0,n.jsx)(e.li,{children:"SRP 任意一天的每小时费用数据之和，与其网站上显示的每日费用相比，往往会有几美分的差异。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"故障排除",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在提交 issue 之前，请确保您可以访问公用事业公司网站上的用电量部分或仪表盘，并验证那里的数据是最新的。"}),`
`,(0,n.jsx)(e.li,{children:"在 Home Assistant 的能源仪表盘中，请确保使用的是统计信息而不是传感器。"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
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
`]}),`
`,(0,n.jsxs)(e.p,{children:[`如果您移除该集成，统计信息不会自动删除。
您可以在 `,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_statistics/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_statistics.svg",alt:"Open Settings > Tools > Statistics in your Home Assistant instance."})}),' 中找到并删除这些统计信息，搜索 "srp" 即可。']})]})}function l(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...t.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsrp_energy.md"]={toc:[{id:"配置",text:"配置",depth:2},{id:"能源",text:"能源",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SRP Energy",headingTitle:"SRP Energy",frontmatter:{title:"SRP Energy",ha_release:2020.12,ha_domain:"srp_energy",ha_integration_type:"service",ha_category:["Meters & monitoring"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@briglx","@ammmze"],ha_platforms:["sensor"],description:"如何在 Home Assistant 中集成 SRP Energy。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何在 Home Assistant 中集成 SRP Energy。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:l})}}]);