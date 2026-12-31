"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["sh"],{ug(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),t=i.r("A");function a(e){let s={a:"a",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"ekey-bionyx",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ekey-bionyx",children:"#"}),"ekey bionyx"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"ekey bionyx"})," 集成 允许 Home Assistant 接收来自你的 ",(0,n.jsx)(s.a,{href:"https://www.ekey.net",rel:"noopener noreferrer",target:"_blank",children:"ekey 指纹读取器"})," 的事件。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"ekey bionyx"})," 应用。"]}),`
`,(0,n.jsxs)(s.li,{children:["需要在应用中把 ekey 设备设置为 ",(0,n.jsx)(s.strong,{children:"plus 模式"}),"。"]}),`
`,(0,n.jsx)(s.li,{children:"需要在应用中启用 ekey bionyx 第三方 API。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/ekeybionyx/activate_third_party_api.png",alt:"启用 ekey bionyx 第三方 API"})}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 ekey bionyx hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ekeybionyx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=ekeybionyx",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"ekey bionyx"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsx)(s.p,{children:`
设置 集成 时，优先使用本地 IP 而不是域名，因为这样事件响应会更及时。`})}),`
`,(0,n.jsx)(s.p,{children:"添加 集成 后，打开 ekey 应用，并将事件分配给你想用作触发器的指纹。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"ekey bionyx"})," 集成 提供以下实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"事件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,n.jsx)(s.p,{children:"设置期间定义的功能在 Home Assistant 中表示为事件。你可以将这些事件用作自动化中的触发器。"}),`
`,(0,n.jsxs)(s.h2,{id:"限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#限制",children:"#"}),"限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"ekey 集成 每个 ekey 系统仅允许五个功能。"}),`
`,(0,n.jsx)(s.li,{children:"你不能将多个 Home Assistant 实例关联到同一个 ekey 系统。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"考虑到令牌的有效期有限，要干净地重置与 Home Assistant 的连接，你有两种选择："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"在 Home Assistant 中删除 集成，再次设置它（触发删除流程），然后在命名功能的步骤中止。"}),`
`,(0,n.jsx)(s.li,{children:"在 Home Assistant 中删除 集成，然后在 ekey 应用中禁用并重新启用第三方 API（这会重置所有功能和 webhooks，即使在 Home Assistant 之外也是如此）。"}),`
`]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fekeybionyx.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"事件",text:"事件",depth:3},{id:"限制",text:"限制",depth:2},{id:"移除集成",text:"移除集成",depth:2}],title:"ekey bionyx",headingTitle:"ekey bionyx",frontmatter:{title:"ekey bionyx",ha_release:2025.1,ha_domain:"ekeybionyx",ha_integration_type:"hub",ha_category:["Locks & access"],ha_iot_class:"Local Push",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@richardpolzer"],ha_platforms:["event"],description:"有关如何将 ekey bionyx 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 ekey bionyx 设备集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:h})}}]);