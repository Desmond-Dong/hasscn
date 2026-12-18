"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kcm"],{Hqu(e,r,s){s.N(r);var i=s.r("X1"),t=s.r("l");function n(e){let r={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"trafikverket-ferry",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#trafikverket-ferry",children:"#"}),"Trafikverket Ferry"]}),`
`,(0,i.jsxs)(r.p,{children:["从 ",(0,i.jsx)(r.a,{href:"https://www.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"Trafikverket"})," 获取轮渡出发信息。"]}),`
`,(0,i.jsxs)(r.h2,{id:"前提条件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(r.p,{children:["要获取 API 密钥，请",(0,i.jsx)(r.a,{href:"https://data.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"在 Trafikverket 开放数据门户注册"}),"。"]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 Trafikverket Ferry service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_ferry",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=trafikverket_ferry",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"Trafikverket Ferry"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"使用场景",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"获取下一次出发及其相关信息。"}),`
`,(0,i.jsx)(r.li,{children:"目的港为可选项，留空时将显示所选出发港可用的下一个目的地。"}),`
`,(0,i.jsx)(r.li,{children:"选择特定时间后，将仅显示该时间之后的出发班次。"}),`
`,(0,i.jsx)(r.li,{children:"通过取消勾选预填的星期几，您可以进行选择，例如仅在需要时选择周一至周五。"}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"传感器",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"根据所选条件得出的出发日期和时间。"}),`
`,(0,i.jsxs)(r.li,{children:["用于跟踪下一次出发之后两个班次的出发传感器（",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）"]}),`
`,(0,i.jsx)(r.li,{children:"出发港。"}),`
`,(0,i.jsx)(r.li,{children:"目的港。"}),`
`,(0,i.jsx)(r.li,{children:"修改时间（此传感器默认停用）。"}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"Trafikverket 提供的与特定出发班次相关的其他信息将作为属性显示在所有传感器上。"}),`
`,(0,i.jsxs)(r.h2,{id:"轮渡港口名称",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮渡港口名称",children:"#"}),"轮渡港口名称"]}),`
`,(0,i.jsxs)(r.p,{children:["点击",(0,i.jsx)(r.a,{href:"https://www.trafikverket.se/trafikinformation/vag/?TrafficType=personalTraffic&map=1/373767.82/6890962.41/&Layers=Ferries%2b",rel:"noopener noreferrer",target:"_blank",children:"此处"}),'查看港口名称示例，使用城市名称作为港口，例如 "Ekerö"、"Svanesund"。']}),`
`,(0,i.jsxs)(r.h2,{id:"移除集成",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(r.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,i.jsxs)(r.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(r.ol,{children:[`
`,(0,i.jsxs)(r.li,{children:["前往 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(r.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"设备"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集线器"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"服务"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["要确认，请选择",(0,i.jsx)(r.strong,{children:"删除"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(r.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(r.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(r.strong,{children:"移除"}),"或",(0,i.jsx)(r.strong,{children:"保留"}),`。
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(r.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(r.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.p,{children:["如果您不再将此 API 密钥用于其他用途，也可以从 ",(0,i.jsx)(r.a,{href:"https://data.trafikverket.se/",rel:"noopener noreferrer",target:"_blank",children:"Trafikverket 开放数据门户"}),"中将其删除。"]})]})}function a(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(n,{...e})}):n(e)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftrafikverket_ferry.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"轮渡港口名称",text:"轮渡港口名称",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Trafikverket Ferry",headingTitle:"Trafikverket Ferry",frontmatter:{title:"Trafikverket Ferry",ha_release:2022.5,ha_domain:"trafikverket_ferry",ha_integration_type:"service",ha_category:["Public transport"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@gjohansson-ST"],ha_platforms:["sensor"],description:"有关如何在 Home Assistant 中集成 Trafikverket Ferry 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在 Home Assistant 中集成 Trafikverket Ferry 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:a})}}]);