"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qk"],{uUX(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function l(s){let e={a:"a",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"twinkly",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#twinkly",children:"#"}),"Twinkly"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"Twinkly"})," 集成 允许您从 Home Assistant 控制 ",(0,n.jsx)(e.a,{href:"https://twinkly.com/",rel:"noopener noreferrer",target:"_blank",children:"Twinkly"})," LED 灯串。"]}),`
`,(0,n.jsx)(e.p,{children:"此集成可用于："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"打开和关闭您的 Twinkly 灯串"}),`
`,(0,n.jsx)(e.li,{children:"调节亮度"}),`
`,(0,n.jsx)(e.li,{children:"控制静态颜色和效果"}),`
`,(0,n.jsx)(e.li,{children:"在工作模式之间切换（请参阅下面的说明）"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"目前不支持音乐模式。"}),`
`,(0,n.jsxs)(e.h2,{id:"效果",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#效果",children:"#"}),"效果"]}),`
`,(0,n.jsx)(e.p,{children:"对于软件版本 > 2.7.1 的设备，您还可以控制 Twinkly 灯串上的效果。"}),`
`,(0,n.jsx)(e.p,{children:"Twinkly 设备最初没有在本地存储任何效果。必须先从 Twinkly 应用程序中添加效果，它们才会在 Home Assistant 中显示。"}),`
`,(0,n.jsx)(e.p,{children:"请确保您的 Twinkly 设备上安装了最新固件，并通过在 Twinkly 应用中_应用_（apply）效果来添加效果。"}),`
`,(0,n.jsxs)(e.h2,{id:"工作模式",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#工作模式",children:"#"}),"工作模式"]}),`
`,(0,n.jsx)(e.p,{children:"可以使用选择实体（select entity）来切换模式。"}),`
`,(0,n.jsx)(e.p,{children:"对于大多数使用场景，“Color”、“Movie”和“Playlist”模式最为常用。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Color 模式"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"显示静态颜色"}),`
`,(0,n.jsx)(e.li,{children:"通过灯实体（light entity）控制"}),`
`,(0,n.jsx)(e.li,{children:"颜色可以通过 RGB/RGBW 设置"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Movie 模式"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"播放之前通过 Twinkly 应用上传的效果"}),`
`,(0,n.jsx)(e.li,{children:"必须先使用应用创建效果并将其传输到设备"}),`
`,(0,n.jsx)(e.li,{children:"效果选择通过灯实体完成"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Playlist 模式"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"顺序播放多个效果"}),`
`,(0,n.jsx)(e.li,{children:"播放列表必须先通过 Twinkly 应用上传"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Off 模式"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"关闭灯光"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"Demo 模式"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"显示预定义的演示效果"}),`
`,(0,n.jsx)(e.li,{children:"主要用于展示目的"}),`
`,(0,n.jsx)(e.li,{children:"实际用途有限"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.strong,{children:"不支持的模式："})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"Effect 模式：设备内置的预定义效果。或者，您可以使用 Movie 模式"}),`
`,(0,n.jsx)(e.li,{children:"RT（实时）：对单个 LED 的实时控制"}),`
`,(0,n.jsx)(e.li,{children:"Music：音乐控制的灯光秀"}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"配置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(e.p,{children:"要将 Twinkly device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=twinkly",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=twinkly",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["搜索 ",(0,n.jsx)(e.strong,{children:"Twinkly"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.em,{children:"如果使用 IP 地址进行配置，您应该在路由器 / DHCP 上为您的 Twinkly 设备分配一个静态 IP。"})}),`
`,(0,n.jsxs)(e.h2,{id:"移除集成",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(e.p,{children:"Twinkly 遵循 Home Assistant 中的标准移除步骤。"}),`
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
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftwinkly.md"]={toc:[{id:"效果",text:"效果",depth:2},{id:"工作模式",text:"工作模式",depth:2},{id:"配置",text:"配置",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Twinkly",headingTitle:"Twinkly",frontmatter:{title:"Twinkly",ha_release:2020.12,ha_domain:"twinkly",ha_integration_type:"device",ha_category:["LED strips & controllers"],ha_iot_class:"Local Polling",ha_config_flow:!0,ha_codeowners:["@dr1rrb","@Robbie1221","@Olen"],ha_platforms:["diagnostics","light","select"],description:"将 Twinkly LED 灯串集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Twinkly LED 灯串集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);