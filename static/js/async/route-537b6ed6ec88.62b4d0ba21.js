"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["n6"],{gEF(e,s,t){t.N(s);var r=t.r("X1"),n=t.r("l"),i=t.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"neato-botvac",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#neato-botvac",children:"#"}),"Neato Botvac"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Neato"})," 集成 集成允许您控制 ",(0,r.jsx)(s.a,{href:"https://neatorobotics.com/products",rel:"noopener noreferrer",target:"_blank",children:"Neato Botvac Connected 机器人"}),"。"]}),`
`,(0,r.jsxs)(i.P,{type:"important",title:"Important",children:[(0,r.jsxs)(s.p,{children:[`
Vorwerk 正在逐步淘汰 Neato 云服务。2025 年 10 月 6 日，他们`,(0,r.jsx)(s.a,{href:"https://support.neatorobotics.com/support/solutions/articles/204000073686",rel:"noopener noreferrer",target:"_blank",children:"宣布"}),"该云平台已无法以可靠且面向未来的方式继续维护。"]}),(0,r.jsx)(s.p,{children:"由于 Neato Developer Network 已不再可用，您无法再将此集成作为新安装进行设置。现有设置可能会继续工作，直到云服务完全关闭。"})]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 中支持以下平台类型："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"摄像头（Camera）"})," - 允许您查看最新的清扫地图。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器（Sensor）"})," - 允许您查看电池电量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开关（Switch）"})," - 允许您启用或禁用清扫计划。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.a,{href:"#button",children:(0,r.jsx)(s.strong,{children:"按钮（Button）"})})," - 允许您关闭应用中可见的提醒。"]}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.a,{href:"#vacuum",children:(0,r.jsx)(s.strong,{children:"吸尘器（Vacuum）"})})}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(s.p,{children:"以前，您需要访问 Neato Developer Network 创建新应用并获取凭据。由于 Neato Developer Network 已不再可用，因此无法再创建新凭据。以下步骤仅供已拥有现有凭据的用户参考。"}),`
`,(0,r.jsxs)(i.P,{type:"important",title:"Important",children:[(0,r.jsx)(s.p,{children:`
您需要输入名称、描述和重定向 URI：`}),(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"名称（Name）"}),'：可以是您喜欢的任何名称，例如 "Home Assistant"。']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述（Description）"}),'：可以是您喜欢的任何描述，例如 "Home Assistant integration for Neato"']}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"重定向 URI（Redirect URI）"}),"：",(0,r.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"服务条款 URL（Terms Of Service URL）"}),"：留空"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"隐私政策 URL（Privacy Policy URL）"}),"：留空"]}),`
`]}),(0,r.jsxs)(s.p,{children:["您必须选择全部三个作用域（",(0,r.jsx)(s.code,{children:"public_profile"}),"、",(0,r.jsx)(s.code,{children:"control_robots"})," 和 ",(0,r.jsx)(s.code,{children:"maps"}),"）。"]})]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),`
`,(0,r.jsxs)(s.p,{children:["如果您的安装中没有 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
您可以使用 `,(0,r.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/身份验证过程中使用的地址相同。"]}),`
`,(0,r.jsxs)(s.p,{children:["内部示例：",(0,r.jsx)(s.code,{children:"https://192.168.0.2:8123/auth/external/callback"}),"、",(0,r.jsx)(s.code,{children:"https://homeassistant.local:8123/auth/external/callback"}),'。"']}),`
`,(0,r.jsx)(s.p,{children:"您的实例必须可以通过 HTTPS 访问。但是，您的实例无需暴露到互联网上。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Neato Botvac hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=neato",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=neato",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Neato Botvac"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["集成配置将要求输入上面创建的 ",(0,r.jsx)(s.em,{children:"Client ID"})," 和 ",(0,r.jsx)(s.em,{children:"Client Secret"}),"。详情请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据（Application Credentials）"}),"。"]}),`
`,(0,r.jsx)(i.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
更新到固件 4.0（增加了清扫地图）后，还支持显示 Botvac D3 Connected 和 Botvac D5 Connected 机器人的地图。有关如何更新的更多信息，请参见`,(0,r.jsx)(s.a,{href:"https://support.neatorobotics.com/hc/en-us/articles/115004320694-Software-Update-4-0-for-Neato-Botvac-Connected-D3-D5-",rel:"noopener noreferrer",target:"_blank",children:"这里"}),"。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.p,{children:["每个 ",(0,r.jsx)(s.code,{children:"neato"})," 吸尘器都有一个_关闭提醒_按钮。这允许您关闭应用中可见的提醒（例如尘盒已满），并防止吸尘器开始清扫。"]}),`
`,(0,r.jsxs)(s.h2,{id:"吸尘器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#吸尘器",children:"#"}),"吸尘器"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"neato"})," 吸尘器平台允许您控制 ",(0,r.jsx)(s.a,{href:"https://neatorobotics.com/products",rel:"noopener noreferrer",target:"_blank",children:"Neato Botvac Connected"}),`。
状态中包含有关机器人上次清扫会话的属性。`]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"我的机器人不可用",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我的机器人不可用",children:"#"}),"我的机器人不可用"]}),`
`,(0,r.jsx)(s.p,{children:"尝试重启吸尘器并等待大约 5 分钟，看看它是否不再不可用。如果问题仍然存在，请检查 Neato 应用，确保您的机器人已连接并正常工作。如果没有，请按照应用中的步骤重置您的机器人，并为其设置与之前相同的名称，然后重启 Home Assistant。"}),`
`,(0,r.jsxs)(s.h3,{id:"home-assistant-未检测到我的机器人",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-未检测到我的机器人",children:"#"}),"Home Assistant 未检测到我的机器人"]}),`
`,(0,r.jsx)(s.p,{children:"请检查您的日志中是否有任何警告。如果有关于您的机器人离线的消息，请检查它是否已连接到互联网并可在应用中访问。如果有关于错误响应的消息，请尝试通过您的应用重置该机器人。"}),`
`,(0,r.jsxs)(s.h3,{id:"有关于错误响应的警告但一切工作正常",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#有关于错误响应的警告但一切工作正常",children:"#"}),"有关于错误响应的警告，但一切工作正常"]}),`
`,(0,r.jsxs)(s.p,{children:["您的配置中是否有失效的机器人？尝试",(0,r.jsx)(s.a,{href:"https://neatorobotics.com",rel:"noopener noreferrer",target:"_blank",children:"查看您的账户"}),"并删除任何失效的机器人。如果这些警告是关于正在使用的机器人，请报告问题以帮助我们解决此问题。"]}),`
`,(0,r.jsxs)(s.h3,{id:"服务器自身出现故障",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#服务器自身出现故障",children:"#"}),"服务器自身出现故障"]}),`
`,(0,r.jsx)(s.p,{children:'如果您在尝试设置 Neato 后看到此消息，请检查设置是否仍然成功。如果没有，请重试，并确保只启动一次该过程。如果页面已自行打开，请不要点击"打开外部页面"按钮。请耐心等待设置完成。'})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(a,{...e})}):a(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fneato.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"吸尘器",text:"吸尘器",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"我的机器人不可用",text:"我的机器人不可用",depth:3},{id:"home-assistant-未检测到我的机器人",text:"Home Assistant 未检测到我的机器人",depth:3},{id:"有关于错误响应的警告但一切工作正常",text:"有关于错误响应的警告，但一切工作正常",depth:3},{id:"服务器自身出现故障",text:"服务器自身出现故障",depth:3}],title:"Neato Botvac",headingTitle:"Neato Botvac",frontmatter:{title:"Neato Botvac",ha_release:.33,ha_domain:"neato",ha_integration_type:"hub",ha_category:["Cleaning"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_platforms:["button","camera","sensor","switch","vacuum"],description:"将您的 Neato 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将您的 Neato 集成到 Home Assistant 中的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},t.d(s,{},{default:h})}}]);