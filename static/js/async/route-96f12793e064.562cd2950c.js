"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qk7"],{FiE(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l");function t(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"nasweb",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nasweb",children:"#"}),"NASweb"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"NASweb"})," 集成 将该设备的智能家居功能引入 ",(0,i.jsx)(e.strong,{children:"Home Assistant"}),"，将其转换为用户可以监控、控制并纳入 脚本 和 自动化 的 实体。"]}),`
`,(0,i.jsxs)(e.p,{children:["NASweb 结合了控制面板的功能和楼宇自动化管理能力。该设备监控来自传感器和可编程开关的信息流，并存储设置、定义和已配置的动作。",(0,i.jsx)(e.a,{href:"https://www.chomtech.pl/produkt/naswebio-multisystemowy-sterownik-automatyki-budynkowej/",rel:"noopener noreferrer",target:"_blank",children:"更多信息。"})]}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/nasweb/nasweb_scheme.png",alt:"NASweb 智能家居功能图"})}),`
`,(0,i.jsxs)(e.h2,{id:"前提条件",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(e.p,{children:"在将 NASweb 集成添加到 Home Assistant 之前，您需要创建一个有权访问 NASweb API 的用户。"}),`
`,(0,i.jsx)(e.p,{children:"要创建一个有权访问 NASweb API 的 NASweb 用户，请按照以下步骤操作："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["要登录设备的 ",(0,i.jsx)(e.strong,{children:"NASweb"}),` 页面，请在本地网络中输入设备 IP：
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"https://<Device IP address>/nasweb"}),"（例如：",(0,i.jsx)(e.code,{children:"https://192.168.117.230/nasweb"}),"）"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在右上角，选择您的用户，然后在弹出窗口中选择 ",(0,i.jsx)(e.strong,{children:"Administrators"}),`。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/nasweb/dashboard.png",alt:"设备仪表盘"})]}),`
`,(0,i.jsxs)(e.li,{children:["找到您希望从 Home Assistant 访问 NASweb API 的用户。选择 ",(0,i.jsx)(e.strong,{children:"Edit"}),`。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.code,{children:"admin"}),` 用户不能用于此目的。请选择其他用户。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/nasweb/users.png",alt:"设备管理员"})]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:["在左侧的 ",(0,i.jsx)(e.strong,{children:"Modules"})," 列中，找到 ",(0,i.jsx)(e.strong,{children:"API"})," 模块。"]}),`
`,(0,i.jsxs)(e.li,{children:["点击 ",(0,i.jsx)(e.strong,{children:"API"})," 模块，将其移动到右侧列（",(0,i.jsx)(e.code,{children:"1"}),`），该列列出了为此用户启用的模块。
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:["要保存更改，请选择 ",(0,i.jsx)(e.strong,{children:"Apply"}),"（",(0,i.jsx)(e.code,{children:"2"}),`）。
`,(0,i.jsx)(e.img,{src:"/home-assistant/images/integrations/nasweb/modules.png",alt:"管理员用户详情"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"配置",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(e.p,{children:"要将 NASweb hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(e.p,{children:(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nasweb",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nasweb",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"NASweb"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Host"})}),"：NASweb 设备地址"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"User"})}),"：已启用 API 模块的用户登录名"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Password"})}),"：已启用 API 模块的用户密码"]}),`
`]})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(t,{...s})}):t(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnasweb.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2}],title:"NASweb",headingTitle:"NASweb",frontmatter:{title:"NASweb",ha_release:2024.12,ha_domain:"nasweb",ha_integration_type:"hub",ha_category:["Building automation"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@nasWebio"],ha_platforms:["alarm_control_panel","climate","sensor","switch"],description:"集成 NASweb 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"集成 NASweb 设备 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:a})}}]);