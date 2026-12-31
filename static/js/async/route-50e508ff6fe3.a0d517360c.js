"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["g1w"],{AW(s,e,r){r.N(e);var t=r.r("X1"),i=r.r("l");function n(s){let e={a:"a",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...s.components};return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(e.h1,{id:"voice-over-ip",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#voice-over-ip",children:"#"}),"Voice over IP"]}),`
`,(0,t.jsxs)(e.p,{children:[(0,t.jsx)(e.strong,{children:"VoIP"})," 集成 集成（integration）让用户可以通过模拟电话和 VoIP 适配器与 ",(0,t.jsx)(e.a,{href:"/home-assistant/voice_control/index.html",children:"Assist"})," 对话。目前，该系统支持 ",(0,t.jsx)(e.a,{href:"https://www.amazon.com/dp/B06XW1BQHC",rel:"noopener noreferrer",target:"_blank",children:"Grandstream HT801"}),"。详细说明请参阅",(0,t.jsx)(e.a,{href:"/home-assistant/voice_control/worlds-most-private-voice-assistant.html",children:"该教程"}),"。"]}),`
`,(0,t.jsxs)(e.p,{children:["作为替代方案，可以使用 ",(0,t.jsx)(e.a,{href:"https://www.amazon.com/Grandstream-GS-HT802-Analog-Telephone-Adapter/dp/B01JH7MYKA/",rel:"noopener noreferrer",target:"_blank",children:"Grandstream HT802"}),"，它与前面提到的 HT801 基本相同，但有两个电话端口，Home Assistant 目前仅支持使用其中一个端口。"]}),`
`,(0,t.jsx)(e.p,{children:"此外，据反馈 Grandstream HT812 也可以正常工作。Home Assistant 仅支持使用两个电话端口中的一个。"}),`
`,(0,t.jsxs)(e.p,{children:["如果您在运行其他 VoIP 软件的机器上运行 Home Assistant，可以在配置中设置 ",(0,t.jsx)(e.strong,{children:"VoIP"})," 集成 集成监听的端口。对于呼出电话，如有需要，您可以指定一个 ",(0,t.jsx)(e.strong,{children:"SIP user"})," 值，该值将通过 ",(0,t.jsx)(e.strong,{children:"From"})," 头部发送到电话。"]}),`
`,(0,t.jsxs)(e.p,{className:"img",children:[`
  `,(0,t.jsx)(e.img,{src:"/home-assistant/images/integrations/voip/voip_adapter.png"}),`
  将电话连接到 Home Assistant 需要一个适配器。
`]}),`
`,(0,t.jsxs)(e.h2,{id:"配置",children:[(0,t.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,t.jsx)(e.p,{children:"要将 Voice over IP hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,t.jsx)(e.p,{children:(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=voip",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,t.jsxs)(e.details,{children:[`
`,(0,t.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,t.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,t.jsxs)(e.ul,{children:[`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["转到 ",(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:[`在右下角，选择
`,(0,t.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=voip",rel:"noopener noreferrer",target:"_blank",children:(0,t.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsxs)(e.p,{children:["搜索 ",(0,t.jsx)(e.strong,{children:"Voice over IP"})," 并选择它。"]}),`
`]}),`
`,(0,t.jsxs)(e.li,{children:[`
`,(0,t.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,t.jsx)(e,{...s,children:(0,t.jsx)(n,{...s})}):n(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fvoip.md"]={toc:[{id:"配置",text:"配置",depth:2}],title:"Voice over IP",headingTitle:"Voice over IP",frontmatter:{title:"Voice over IP",ha_release:2023.5,ha_domain:"voip",ha_integration_type:"hub",ha_category:["Voice assistants"],ha_iot_class:"Local Push",ha_quality_scale:"internal",ha_config_flow:!0,ha_codeowners:["@home-assistant/core","@jaminh"],ha_platforms:["assist_satellite","select","switch"],description:"IP 语音 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"IP 语音 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);