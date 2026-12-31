"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["i3"],{vjv(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),l=r.r("A");function c(e){let s={a:"a",b:"b",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"home-connect",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-connect",children:"#"}),"Home Connect"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Home Connect"})," 集成 集成允许用户通过",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com",rel:"noopener noreferrer",target:"_blank",children:"官方云 API"})," 接入支持 Bosch 和 Siemens Home Connect 标准的家用电器。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"监控家电的多个传感器，并基于这些传感器触发自动化。"}),`
`,(0,n.jsx)(s.li,{children:"从仪表盘启动家电上的程序。"}),`
`,(0,n.jsx)(s.li,{children:"监控家电的程序状态。"}),`
`,(0,n.jsx)(s.li,{children:"控制家电的灯光。"}),`
`,(0,n.jsx)(s.li,{children:"调整家电设置。"}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
请注意，支持哪些功能取决于家电本身以及 API 权限。`})}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsxs)(s.p,{children:["你可以在 ",(0,n.jsx)(s.a,{href:"https://www.home-connect.com/global/smart-home-appliances",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 网站"}),"上找到有关支持设备的信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["访问 ",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com",rel:"noopener noreferrer",target:"_blank",children:"https://developer.home-connect.com"})," 并注册开发者账户。"]}),`
`,(0,n.jsx)(s.li,{children:"在注册过程中，在“Default Home Connect User Account for Testing”下输入你用于 Bosch/Siemens 原 Home Connect 应用的登录邮箱。"}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/applications",rel:"noopener noreferrer",target:"_blank",children:"Applications"})," 页面并选择 ",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/application/add",rel:"noopener noreferrer",target:"_blank",children:"Register Application"}),"："]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Application ID：Home Assistant（或任何对你有意义的名称）"}),`
`,(0,n.jsx)(s.li,{children:"OAuth Flow：Authorization Code Grant Flow"}),`
`,(0,n.jsxs)(s.li,{children:["Redirect URI：",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/redirect/oauth"})]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.code,{children:"https://my.home-assistant.io/"})," 并确保你的 Home Assistant URL 已在那里设置。例如：",(0,n.jsx)(s.code,{children:"http://homeassistant:8123/"})," 或 ",(0,n.jsx)(s.code,{children:"http://homeassistant.local:8123"})]}),`
`]}),`
`,(0,n.jsxs)(s.ol,{start:"4",children:[`
`,(0,n.jsxs)(s.li,{children:["成功后，你将被重定向到 ",(0,n.jsx)(s.strong,{children:"Applications"})," 页面。为你的应用选择 ",(0,n.jsx)(s.strong,{children:"Details"}),"。记下 client ID 和 secret——下一步会用到它们。然后退出 Home Connect 开发者门户。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 Home Assistant 中，找到 Home Connect 集成并启动它。系统会提示你创建",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据（Application Credential）"}),"。除了上一步的 Client ID 和 Secret 之外，你还需要提供一个名称（可以是任意名称）。然后，按照 UI 中的步骤完成设置。"]}),`
`]}),`
`,(0,n.jsxs)(l.P,{type:"important",title:"Important",children:[(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"要更新家电程序列表，你可以在家电开启时重新加载 Home Connect 集成。如果重新加载未触发重新初始化过程，请在家电开启时重启 Home Assistant。"}),`
`,(0,n.jsxs)(s.li,{children:["执行上述步骤后，请",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/user/logout",rel:"noopener noreferrer",target:"_blank",children:"退出登录"}),"你的 Home Connect 开发者账户。如果不这样做，下面的配置步骤将在 OAuth 认证期间失败，并显示消息 ",(0,n.jsx)(s.code,{children:"“error”: “unauthorized_client”"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["提供的 Home Connect 用户账户邮箱地址",(0,n.jsx)(s.strong,{children:"必须"}),"全部为小写；否则将导致认证失败。"]}),`
`,(0,n.jsx)(s.li,{children:`开发者门户中的所有更改需要 15 分钟才会生效。
:::`}),`
`]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"我已手动禁用 My Home Assistant"}),(0,n.jsxs)(s.p,{children:["如果你的安装中没有 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/my.html",children:"My Home Assistant"}),`，
你可以使用 `,(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>/auth/external/callback"})," 作为重定向 URI。"]}),(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"<HOME_ASSISTANT_URL>"})," 必须与配置/认证过程中使用的 URL 相同。"]}),(0,n.jsxs)(s.p,{children:["内部示例：",(0,n.jsx)(s.code,{children:"http://192.168.0.2:8123/auth/external/callback"}),"、",(0,n.jsx)(s.code,{children:"http://homeassistant.local:8123/auth/external/callback"}),'。"']})]}),(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),(0,n.jsx)(s.p,{children:"要将 Home Connect hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=home_connect",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=home_connect",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Home Connect"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]})]}),(0,n.jsxs)(s.p,{children:["集成配置将要求输入上面创建的 ",(0,n.jsx)(s.em,{children:"Client ID"})," 和 ",(0,n.jsx)(s.em,{children:"Client Secret"}),"。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials.html",children:"应用凭据（Application Credentials）"}),"。"]}),(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),(0,n.jsx)(s.p,{children:":::note"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"实体的可用性取决于家电类型，但家电可能不支持其类型下的所有实体。"}),`
`,(0,n.jsx)(s.li,{children:"在所选或活动程序中可用之前，集成不会提供程序选项实体。"}),`
`,(0,n.jsx)(s.li,{children:`有些家电在关闭时不报告数据，因此在加载后，相应的实体不会出现在 Home Connect 集成中，直到家电被开启。
:::`}),`
`]}),(0,n.jsxs)(s.h3,{id:"二进制传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"binary sensor 实体列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Connectivity"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：显示家电的连接状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有家电"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Remote control"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示远程控制是否已启用。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶台、油烟机、烤箱、保温抽屉、洗碗机、洗衣机、干衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Remote start"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示是否可以远程启动程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机、油烟机、烤箱、保温抽屉、洗碗机、洗衣机、干衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Local control"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示家电当前是否正被用户物理控制。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机、灶台、油烟机、烤箱、保温抽屉、洗衣机、干衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Bottle cooler door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示奶瓶冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Common chiller door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示公共冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Chiller door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Left chiller door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示左侧冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Right chiller door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示右侧冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Flex compartment door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示 flex 冷藏室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Freezer door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示冷冻室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻箱、冷藏冷冻箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Refrigerator door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示冰箱门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wine compartment door"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示酒柜室门是否打开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Battery charging state"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：描述家电是在充电还是放电。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Charging connection"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：指示家电是已连接还是已断开。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"按钮",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"button 实体列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Stop program"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：停止活动程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有带程序的家电"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pause program"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：暂停活动程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、清洁机器人、洗衣机、干衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Resume program"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：恢复已暂停的程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、清洁机器人、洗碗机、洗衣机、干衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Open door"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开家电的门。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、冷冻箱、冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Partial open door"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：部分打开家电的门。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"空调climate",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#空调climate",children:"#"}),"空调（Climate）"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"climate 实体列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Air conditioner"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制空调设备。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：空调"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"目标温度"}),`
`,(0,n.jsx)(s.li,{children:"活动程序：HVAC 模式 + 预设模式"}),`
`,(0,n.jsx)(s.li,{children:"风速模式：风扇速度"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]}),`
### 风扇`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"fan 实体列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Air conditioner"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制空调设备的风扇速度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：空调"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),"：风扇速度百分比、风扇速度模式"]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"灯光",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#灯光",children:"#"}),"灯光"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"light 实体列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Internal light"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制制冷设备的内部灯光。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻箱、冷藏冷冻箱、冰箱、酒柜"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),"：开/关、亮度"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"External light"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制制冷设备的外部灯光。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻箱、冷藏冷冻箱、冰箱、酒柜"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),"：开/关、亮度"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Functional light"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制油烟机的功能照明。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：油烟机"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),"：开/关、亮度"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Ambient light"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：控制家电的环境照明。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：油烟机、洗碗机"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"控制项"}),"：开/关、亮度、HSV、RGB"]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"数字number",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数字number",children:"#"}),"数字（Number）"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"number 实体列表"}),(0,n.jsxs)(s.h4,{id:"设置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Alarm clock"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置闹钟。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶台、烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Refrigerator setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置冰箱温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Freezer setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置冷冻室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻箱、冷藏冷冻箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Bottle cooler setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置奶瓶冷藏室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Chiller setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置冷藏室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Left Chiller setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置左侧冷藏室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Right Chiller setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置右侧冷藏室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻箱、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wine compartment setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置酒柜室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wine compartment 2 setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置第二个酒柜室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wine compartment 3 setpoint temperature"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置第三个酒柜室温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Color temperature percent"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：以百分比设置功能照明的色温（暖光：0 %，冷光：100 %）。要使用它，必须将色温选择实体设置为 ",(0,n.jsx)(s.code,{children:"custom"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：油烟机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"i-Dos 1 Base Level"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置 i-Dos 内容 1 的基础投放量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"i-Dos 2 Base Level"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：设置 i-Dos 内容 2 的基础投放量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(s.h4,{id:"程序选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#程序选项",children:"#"}),"程序选项"]}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Duration"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义程序的运行时间。之后，家电将停止。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Start in relative"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义程序应何时启动，以从现在起的秒数表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Finish in relative"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义程序应何时结束，以从现在起的秒数表示。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：干衣机、洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Fill quantity"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：描述咖啡机程序中使用的水量（毫升）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Setpoint temperature"}),`（烤箱）：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义目标腔体温度，烤箱将保持该温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Setpoint temperature"}),`（空调）：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义目标温度，空调将保持该温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：空调"]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"选择select",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选择select",children:"#"}),"选择（Select）"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"select 实体列表"}),(0,n.jsxs)(s.h4,{id:"程序",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#程序",children:"#"}),"程序"]}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Active program"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示家电的活动程序，选择一个选项将启动该程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有带程序的家电"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Selected program"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示家电的所选程序，选择一个选项将选中该程序。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有带程序的家电"]}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"Program options"}),(0,n.jsx)(s.p,{children:"两个实体都可以使用这些选项，但这些选项的可用性取决于家电。"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean all"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_program_cleaning_clean_all"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean map"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_program_cleaning_clean_map"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Go home"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_program_basic_go_home"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Ristretto"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_ristretto"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Espresso"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_espresso"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Espresso doppio"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_espresso_doppio"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Coffee"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_coffee"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Coffee pot"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_coffee_pot"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"XL coffee"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_x_l_coffee"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Caffe grande"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_caffe_grande"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Espresso macchiato"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_espresso_macchiato"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cappuccino"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_cappuccino"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Latte macchiato"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_latte_macchiato"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Caffe latte"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_caffe_latte"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Milk froth"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_milk_froth"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm milk"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_warm_milk"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Kleiner brauner"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_kleiner_brauner"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Grosser brauner"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_grosser_brauner"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Verlaengerter"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_verlaengerter"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Verlaengerter braun"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_verlaengerter_braun"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wiener melange"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_wiener_melange"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Flat white"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_flat_white"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cortado"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cortado"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cafe cortado"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cafe_cortado"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold brew"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cold_brew"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold brew macchiato"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cold_brew_macchiato"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cafe con leche"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cafe_con_leche"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cafe au lait"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_cafe_au_lait"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Doppio"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_doppio"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Kaapi"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_kaapi"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Koffie verkeerd"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_koffie_verkeerd"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Galao"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_galao"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Garoto"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_garoto"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Americano"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_americano"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Red eye"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_red_eye"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Slow brew"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_slow_brew"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Black eye"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_black_eye"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dead eye"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_coffee_world_dead_eye"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 1"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 2"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_2"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 3"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_3"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 4"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_4"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 5"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_5"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 6"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_6"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 7"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_7"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My coffee 8"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_my_coffee_my_coffee_8"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Hot water"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_beverage_hot_water"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Appliance off rinsing"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_appliance_off_rinsing"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Appliance on rinsing"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_appliance_on_rinsing"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto clean"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_auto_clean"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto descale"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_auto_descale"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Calc'N'Clean"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_calc_n_clean"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_clean"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean brewing unit manually"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_clean_brewing_unit_manually"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean brewing unit manually detailed"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_clean_brewing_unit_manually_detailed"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Clean outlet manually"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_clean_outlet_manually"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Descale"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_descale"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Frost protection"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_frost_protection"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Remove water filter"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_remove_water_filter"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Replace water filter"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_replace_water_filter"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Rinse milk system"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_program_cleaning_modes_rinse_milk_system"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pre_rinse"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_pre_rinse"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto 1"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_auto_1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto 2"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_auto_2"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto 3"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_auto_3"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Eco 50ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_eco_50"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Quick 45ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_quick_45"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Intensive 70ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_intensiv_70"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Normal 65ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_normal_65"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Glass 40ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_glas_40"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Glass care"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_glass_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Glass shine"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_glass_shine"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Night wash"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_night_wash"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Quick 65ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_quick_65"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Quick D"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_quick_d"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Normal 45ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_normal_45"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Intensive 45ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_intensiv_45"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto half load"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_auto_half_load"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Intensive power"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_intensiv_power"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Intensive fixed zone"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_intensive_fixed_zone"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Magic daily"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_magic_daily"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Super 60ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_super_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Kurz 60ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_kurz_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Intelligent"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_learning_dishwasher"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Express sparkle 65ºC"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_express_sparkle_65"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Machine care"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_machine_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Max efficient"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_max_efficient"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Steam fresh"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_steam_fresh"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Maximum cleaning"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_maximum_cleaning"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Mixed load"}),"：",(0,n.jsx)(s.code,{children:"dishcare_dishwasher_program_mixed_load"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Active clean"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_active_clean"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Auto"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_auto"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cool"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_cool"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dry"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_dry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Fan"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_fan"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Heat"}),"：",(0,n.jsx)(s.code,{children:"heating_ventilation_air_conditioning_air_conditioner_program_heat"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cotton"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cotton"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Synthetic"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_synthetic"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Mix"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_mix"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Blankets"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_blankets"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Business shirts"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_business_shirts"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Down feathers"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_down_feathers"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Hygiene"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_hygiene"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Jeans"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_jeans"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Outdoor"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_outdoor"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Synthetic refresh"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_synthetic_refresh"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Towels"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_towels"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Delicates"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_delicates"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Super 40ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_super_40"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Shirts 15ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_shirts_15"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Pillow"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_pillow"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Anti shrink"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_anti_shrink"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"My drying time"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_my_time_my_drying_time"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold (variable time)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_cold"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm (variable time)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_warm"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"In basket"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_in_basket"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold (20 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_cold_fix_time_cold_20"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold (30 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_cold_fix_time_cold_30"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold (60 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_cold_fix_time_cold_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm (30 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_warm_fix_time_warm_30"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm (40 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_warm_fix_time_warm_40"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Warm (60 min)"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_warm_fix_time_warm_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Dessous"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_dessous"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Air fluff"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_time_cold_air_fluff"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Bed linens"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_bedlinens"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Business shirts - Easy iron"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_business_shirts_easy_iron"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold refresh"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cold_refresh_cold_refresh_cold_refresh"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold refresh - 1 piece"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cold_refresh_1_piece"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold refresh - 5 pieces"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cold_refresh_5_piece"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cold refresh - Business"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cold_refresh_business"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Connected dry"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_connected_dry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cotton eco"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cotton_cotton_eco"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Cotton eco 40/60ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_cotton_eco_4060"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Depth care"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_maintenance_care_2_maintenance_care_2_depth_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Easy care"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_easy_care_easy_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Quick care"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_maintenance_care_1_maintenance_care_1_quick_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Sportswear"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_outdoor_sportswear"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wool basket"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_in_basket_wool_basket"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Wool finish"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_program_wool_finish"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Automatic"}),"：",(0,n.jsx)(s.code,{children:"cooking_common_program_hood_automatic"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Venting"}),"：",(0,n.jsx)(s.code,{children:"cooking_common_program_hood_venting"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Delayed shut off"}),"：",(0,n.jsx)(s.code,{children:"cooking_common_program_hood_delayed_shut_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Interval"}),"：",(0,n.jsx)(s.code,{children:"cooking_common_program_hood_interval"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Frying sensor mode"}),"：",(0,n.jsx)(s.code,{children:"cooking_hob_program_frying_sensor_mode"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Power level mode"}),"：",(0,n.jsx)(s.code,{children:"cooking_hob_program_power_level_mode"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Power move mode"}),"：",(0,n.jsx)(s.code,{children:"cooking_hob_program_power_move_mode"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"2D hot air"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_2_d_hot_air"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"3D hot air"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_3_d_hot_air"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Air fry"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_air_fry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Grill (large area)"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_grill_large_area"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Full surface grill"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_full_surface_grill"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Grill (small area)"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_grill_small_area"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"预热"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_pre_heating"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风节能"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_eco"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风轻柔"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_gentle"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风烧烤"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_grilling"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"上下加热"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_top_bottom_heating"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"上下加热节能"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_top_bottom_heating_eco"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"底部加热"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_bottom_heating"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"面包烘焙"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_bread_baking"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"披萨模式"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_pizza_setting"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"慢烤"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_slow_cook"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"加强热"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_intensive_heat"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保温"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_keep_warm"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"静置"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_let_rest"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"预热烤盘"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_preheat_ovenware"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷冻食品专用升温"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_frozen_heatup_special"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"干燥"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_desiccation"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"解冻"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_defrost"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"面团发酵"}),"（加热模式）：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_dough_proving"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"发酵"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_proof"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风 + 30 RH"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_30_steam"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风 + 60 RH"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_60_steam"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风 + 80 RH"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_80_steam"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热风 + 100 RH"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_hot_air_100_steam"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"安息日程序"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_sabbath_programme"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"90 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_90_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"180 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_180_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"360 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_360_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"450 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_450_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"600 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_600_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"900 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_900_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1000 瓦"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_1000_watt"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最大"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_microwave_max"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"蒸汽模式"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_steam_modes_steam"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"面团发酵"}),"（蒸汽模式）：",(0,n.jsx)(s.code,{children:"cooking_oven_program_steam_modes_dough_proving"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"再加热"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_steam_modes_reheat"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保温抽屉"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_heating_mode_warming_drawer"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"排水"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_cleaning_draining"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"烘干"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_cleaning_drying"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"生态分解（Ecolysis）"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_cleaning_ecolysis"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动蒸汽校准"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_cleaning_modes_auto_steam_calibration"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高温分解（Pyrolysis）"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_cleaning_pyrolysis"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"去骨猪颈肉"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_automatic_conv_steam_boneless_pork_neck_joint"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"禽肉解冻"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_automatic_microwave_gefluegelteile_auftauen"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"鸡肉块"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_automatic_microwave_haehnchenteile"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"炸薯条"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_automatic_microwave_pommes_frites"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"鹅胸"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_recommendation_conv_meat_probe_goose_breast"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"去骨猪颈肉（推荐）"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_recommendation_conv_steam_meat_probe_boneless_pork_neck_joint"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"火鸡胸"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_recommendation_conv_steam_meat_probe_turkey_breast"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"半熟面包卷或法棍"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_recommendation_conv_steam_part_cooked_bread_rolls_or_baguette"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"西兰花"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_recommendation_full_steam_broccoli"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"续煮"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_dish_subsequent_cooking"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"继续烹饪"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_subsequent_mode_continue_cooking"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保温（后续）"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_subsequent_mode_keep_warm"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"静置"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_subsequent_mode_leave_to_rest"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"微波（后续）"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_program_subsequent_mode_microwave"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动 30ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_auto_30"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动 40ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_auto_40"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自动 60ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_auto_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"雪纺"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_chiffon"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_cotton"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物彩色"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_cotton_colour"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物节能"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_cotton_cotton_eco"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物节能 40/60ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_cotton_eco_4060"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"窗帘"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_curtains"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"深色衣物"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_dark_wash"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"精细丝绸"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_delicates_silk"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"内衣"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_dessous"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"羽绒被"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_down_duvet_duvet"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"滚筒清洁"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_drum_clean"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"免烫"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_easy_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"卫生洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_hygiene_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"混合"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_mix"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"混合夜间洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_mix_night_wash"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"防雨（Monsoon）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_monsoon"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"我的时间（My time）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_my_time"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"户外"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_outdoor"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"毛绒玩具"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_plush_toy"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强力快速 <59 分钟"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_power_speed_59"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"漂洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_rinse"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"漂洗/脱水/排水"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_rinse_rinse_spin_drain"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"敏感洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_sensitive"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"衬衫/罩衫"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_shirts_blouses"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"脱水/排水"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_spin_drain"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"蒸汽护理"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_steaming_steaming"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"运动健身"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_sport_fitness"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"运动鞋"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_sport_shoes"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"毛巾"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_towels"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"超快 15 分钟"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_super_153045_super_15"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"超快 15/30 分钟"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_super_153045_super_1530"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"超快 30 分钟"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_super_153045_super_30"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"洗烘一体（60 分钟）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_wash_and_dry_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"洗烘一体（90 分钟）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_wash_and_dry_90"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"防水"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_water_proof"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"羊毛"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_program_wool"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_cotton"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"棉织物节能 40/60ºC"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_cotton_eco_4060"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"精细丝绸"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_delicates_silk"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"滚筒护理"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_drum_clean_and_dry_drum_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"混合"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_mix"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"免烫"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_easy_care"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"漂洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_rinse"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"敏感洗"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_sensitive"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"脱水"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_spin"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"洗烘一体（60 分钟）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_wash_and_dry_60"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"洗烘一体（90 分钟）"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_wash_and_dry_90"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"羊毛"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_dryer_program_wool"})]}),`
`]})]}),(0,n.jsxs)(s.h4,{id:"设置-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置-1",children:"#"}),"设置"]}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"当前地图"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示清洁机器人当前选定的地图。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"临时地图"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_temp_map"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 1"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 2"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_2"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 3"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_3"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"功能灯色温"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示功能灯的色温。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自定义"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_custom"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"暖"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_warm"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"暖至中性"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_warm_to_neutral"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"中性"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_neutral"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"中性至冷"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_neutral_to_cold"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_color_temperature_cold"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"氛围灯颜色"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示氛围灯的颜色。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机、洗碗机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"自定义"}),"：",(0,n.jsx)(s.code,{children:"b_s_h_common_enum_type_ambient_light_color_custom_color"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1"}),"：",(0,n.jsx)(s.code,{children:"b_s_h_common_enum_type_ambient_light_color_color_1"})]}),`
`,(0,n.jsx)(s.li,{children:"..."}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"99"}),"：",(0,n.jsx)(s.code,{children:"b_s_h_common_enum_type_ambient_light_color_color_99"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),(0,n.jsxs)(s.h4,{id:"程序选项-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#程序选项-1",children:"#"}),"程序选项"]}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"参考地图 ID"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义要使用的参考地图。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"临时地图"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_temp_map"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 1"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 2"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_2"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 3"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_option_reference_map_id_map_3"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"清洁模式"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义首选的清洁模式。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"静音"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_modes_silent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标准"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_modes_standard"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强力"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_modes_power"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"智能模式"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_mode_intelligent_mode"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"仅吸尘"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_mode_vacuum_only"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"仅拖地"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_mode_mop_only"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"吸尘并拖地"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_mode_vacuum_and_mop"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"吸尘后拖地"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_cleaning_mode_mop_after_vacuum"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"吸力"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义吸力大小。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"静音"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_suction_power_silent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"标准"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_suction_power_standard"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最大"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_cleaning_robot_enum_type_suction_power_max"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡豆用量"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示咖啡机程序中使用的咖啡豆用量。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"非常淡"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_very_mild"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"淡"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_mild"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"淡 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_mild_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正常"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_normal"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正常 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_normal_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"浓"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_strong"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"浓 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_strong_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"非常浓"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_very_strong"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"非常浓 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_very_strong_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"特浓"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_extra_strong"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"双份"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_double_shot"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"双份 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_double_shot_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"双份 ++"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_double_shot_plus_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"三份"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_triple_shot"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"三份 +"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_triple_shot_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡粉"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_amount_coffee_ground"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡温度"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示咖啡机程序中使用的咖啡温度。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"88ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_88_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"90ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_90_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"92ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_92_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"94ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_94_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"95ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_95_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"96ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_temperature_96_c"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡豆容器"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义首选的咖啡豆容器。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"左"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_container_selection_right"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"右"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_bean_container_selection_left"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"水流速率"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义水与咖啡的接触时间。时长越长，咖啡浓度越高。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正常"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_flow_rate_normal"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"浓郁"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_flow_rate_intense"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"特浓郁"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_flow_rate_intense_plus"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡牛奶比例"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义牛奶的用量。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"10%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_10_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"20%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_20_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"25%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_25_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"30%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_30_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"40%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_40_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"50%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_50_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"55%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_55_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"60%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_60_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"65%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_65_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"67%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_67_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"70%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_70_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"75%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_75_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"80%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_80_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"85%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_85_percent"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"90%"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_coffee_milk_ratio_90_percent"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热水温度"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义适合茶叶类型的水温。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"白茶"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_white_tea"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"绿茶"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_green_tea"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"红茶"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_black_tea"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"50ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_50_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"55ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_55_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"60ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_60_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"65ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_65_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"70ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_70_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"75ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_75_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"80ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_80_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"85ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_85_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"90ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_90_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"95ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_95_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"97ºC"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_97_c"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"122ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_122_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"131ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_131_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"140ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_140_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"149ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_149_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"158ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_158_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"167ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_167_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"176ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_176_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"185ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_185_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"194ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_194_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"203ºF"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_203_f"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最大"}),"：",(0,n.jsx)(s.code,{children:"consumer_products_coffee_maker_enum_type_hot_water_temperature_max"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"烘干目标"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：描述烘干机程序的烘干目标。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烘干机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"熨烫干"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_enum_type_drying_target_iron_dry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"轻柔干"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_enum_type_drying_target_gentle_dry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"收纳干"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_enum_type_drying_target_cupboard_dry"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"收纳干加强"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_enum_type_drying_target_cupboard_dry_plus"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"特别干"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_dryer_enum_type_drying_target_extra_dry"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"排风档位"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义所需的风扇设置。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇关闭"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇档位 1"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_stage_01"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇档位 2"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_stage_02"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇档位 3"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_stage_03"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇档位 4"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_stage_04"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"风扇档位 5"})," ",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_stage_fan_stage_05"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强排档位"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义强排（intensive）设置。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强排关闭"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_intensive_stage_intensive_stage_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强排档位 1"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_intensive_stage_intensive_stage1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"强排档位 2"}),"：",(0,n.jsx)(s.code,{children:"cooking_hood_enum_type_intensive_stage_intensive_stage2"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保温档位"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义保温抽屉的档位。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_enum_type_warming_level_low"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"中"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_enum_type_warming_level_medium"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高"}),"：",(0,n.jsx)(s.code,{children:"cooking_oven_enum_type_warming_level_high"})]}),`
`]}),`
`]})]}),`
`]}),`
`]}),`
`]})]}),`
- **温度**（Temperature）:
  - **描述**：定义洗涤程序的温度。
  - **可用性**：洗衣机、洗烘一体机
  - `,(0,n.jsxs)(s.details,{children:[`
    `,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **冷水**：`laundry_care_washer_enum_type_temperature_cold`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **20ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_20`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **30ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_30`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **40ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_40`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **50ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_50`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **60ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_60`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **70ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_70`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **80ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_80`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **90ºC 衣物**：`laundry_care_washer_enum_type_temperature_g_c_90`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **冷水**：`laundry_care_washer_enum_type_temperature_ul_cold`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **温水**：`laundry_care_washer_enum_type_temperature_ul_warm`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **热水**：`laundry_care_washer_enum_type_temperature_ul_hot`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"- **特热水**：`laundry_care_washer_enum_type_temperature_ul_extra_hot`"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"</details>"})})]})})}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"脱水转速"}),`（Spin speed）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义洗衣机程序的脱水转速。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机、洗烘一体机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"400 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_400"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"600 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_600"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"700 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_700"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"800 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_800"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"900 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_900"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1000 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_1000"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1200 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_1200"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1400 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_1400"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"1600 rpm"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_r_p_m_1600"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_ul_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"低速"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_ul_low"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"中速"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_ul_medium"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高速"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_washer_enum_type_spin_speed_ul_high"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Vario perfect"}),`:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：定义程序是节能（Eco Perfect）还是省时（Speed Perfect）。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_common_enum_type_vario_perfect_off"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Eco perfect"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_common_enum_type_vario_perfect_eco_perfect"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Speed perfect"}),"：",(0,n.jsx)(s.code,{children:"laundry_care_common_enum_type_vario_perfect_speed_perfect"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]})]}),(0,n.jsxs)(s.h3,{id:"传感器sensor",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器sensor",children:"#"}),"传感器（Sensor）"]}),(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"传感器列表"}),(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"结束时间"}),`（Finish time）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示程序将结束的时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机、抽油烟机、烤箱、洗碗机、烘干机、洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`]}),(0,n.jsx)(s.p,{children:`:::note
仅当程序正在运行时，此传感器才可用`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"程序运行时间"}),`（Program running time）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示当前程序已运行多长时间（以分钟为单位），由家电设备报告。程序暂停期间的时间不计入。家电设备大约每分钟报告一次运行时间。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机、烤箱"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
仅当程序正在运行或暂停时，此传感器才可用。`})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"程序进度"}),`（Program progress）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示程序的进度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机、抽油烟机、烤箱、保温抽屉、洗碗机、烘干机、洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsx)(s.p,{children:`
仅当程序正在运行时，此传感器才可用`})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"运行状态"}),`（Operation state）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示设备当前的运行状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有带程序的家电设备"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未激活"}),"：",(0,n.jsx)(s.code,{children:"inactive"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"就绪"}),"：",(0,n.jsx)(s.code,{children:"ready"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"延迟启动"}),"：",(0,n.jsx)(s.code,{children:"delayedstart"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"运行中"}),"：",(0,n.jsx)(s.code,{children:"run"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"暂停"}),"：",(0,n.jsx)(s.code,{children:"pause"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"需要操作"}),"：",(0,n.jsx)(s.code,{children:"actionrequired"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已完成"}),"：",(0,n.jsx)(s.code,{children:"finished"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"错误"}),"：",(0,n.jsx)(s.code,{children:"error"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"正在中止"}),"：",(0,n.jsx)(s.code,{children:"aborting"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"门状态"}),`（Door state）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示门当前的状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、洗碗机、烘干机、洗衣机、洗烘一体机、冷冻柜、冷藏冷冻柜、冰箱、酒柜"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已关闭"}),"：",(0,n.jsx)(s.code,{children:"closed"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已上锁"}),"：",(0,n.jsx)(s.code,{children:"locked"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"打开"}),"：",(0,n.jsx)(s.code,{children:"open"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡计数器"}),`（Coffee counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已制作的咖啡数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"粉状咖啡计数器"}),`（Powder coffee counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已制作的粉状咖啡数量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热水计数器"}),`（Hot water counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的热水量（毫升）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热水杯数"}),`（Hot water cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的热水杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"热牛奶计数器"}),`（Hot milk counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的热牛奶杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"奶泡计数器"}),`（Frothy milk counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的奶泡杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"牛奶计数器"}),`（Milk counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的牛奶杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"咖啡牛奶计数器"}),`（Coffee and milk counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的咖啡牛奶杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Ristretto Espresso 计数器"}),`（Ristretto Espresso counter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示已放出的 Ristretto Espresso 杯数。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电池电量"}),`（Battery level）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示电池的电量。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"摄像头状态"}),`（Camera state）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示摄像头的状态。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已禁用"}),"：",(0,n.jsx)(s.code,{children:"disabled"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"休眠中"}),"：",(0,n.jsx)(s.code,{children:"sleeping"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"就绪"}),"：",(0,n.jsx)(s.code,{children:"ready"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"本地串流"}),"：",(0,n.jsx)(s.code,{children:"streaminglocal"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"云端串流"}),"：",(0,n.jsx)(s.code,{children:"streamingcloud"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"本地和云端串流"}),"：",(0,n.jsx)(s.code,{children:"streaminglocalancloud"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"错误"}),"：",(0,n.jsx)(s.code,{children:"error"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"上次选择的地图"}),`（Last selected map）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示清洁机器人上次选择的地图。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsxs)(s.summary,{children:[(0,n.jsx)(s.b,{children:"选项："}),"（点击查看）"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"临时地图"}),"：",(0,n.jsx)(s.code,{children:"tempmap"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 1"}),"：",(0,n.jsx)(s.code,{children:"map1"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 2"}),"：",(0,n.jsx)(s.code,{children:"map2"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"地图 3"}),"：",(0,n.jsx)(s.code,{children:"map3"})]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"当前腔体温度"}),`（Current cavity temperature）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示当前的腔体温度。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
不建议使用`,(0,n.jsx)(s.strong,{children:"当前腔体温度"}),"传感器，因为该温度可能无法提供足够的精度。"]})}),`
`,(0,n.jsxs)(s.h4,{id:"事件传感器event-sensors",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件传感器event-sensors",children:"#"}),"事件传感器（Event sensors）"]}),`
`,(0,n.jsx)(l.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
该集成会添加家电类型支持的所有事件传感器，但由于并非每台家电都支持所有事件传感器，它们`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。"]})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"事件传感器选项"}),`
`,(0,n.jsx)(s.p,{children:"所有事件传感器都将具有以下可能的值："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"已确认"}),"：",(0,n.jsx)(s.code,{children:"confirmed"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"存在"}),"：",(0,n.jsx)(s.code,{children:"present"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"关闭"}),"：",(0,n.jsx)(s.code,{children:"off"})]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"程序已中止"}),`（Program aborted）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：每次程序成功取消时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烹饪料理机、清洁机器人、洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"程序已完成"}),`（Program finished）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：每次程序运行成功完成时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烹饪料理机、灶具、抽油烟机、烤箱、清洁机器人、洗碗机、洗衣机、洗烘一体机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"闹钟已到时"}),`（Alarm clock elapsed）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：闹钟到时后触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶具、烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"收藏短按"}),`（Favorite short press）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：用户短按",(0,n.jsx)(s.strong,{children:"收藏"}),"（Favorite）按钮时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶具、抽油烟机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"收藏长按"}),`（Favorite long press）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：用户长按",(0,n.jsx)(s.strong,{children:"收藏"}),"（Favorite）按钮时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶具、抽油烟机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"预热完成"}),`（Pre-heat finished）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当",(0,n.jsx)(s.strong,{children:"快速预热"}),"程序选项处于激活状态且预热阶段完成时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：灶具、烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"常规预热完成"}),`（Regular pre-heat finished）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当预热阶段完成时触发的事件（且",(0,n.jsx)(s.strong,{children:"快速预热"}),"选项未激活也不受支持）。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"烘干过程完成"}),`（Drying process finished）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：烘干过程完成时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烘干机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"机身保养和滤网清洁提醒"}),`（Machine care and filter cleaning reminder）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当家电需要运行机身清洁程序并清洁滤网和喷淋臂时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"机身保养和低维护滤网清洁提醒"}),`（Machine care and low maintenance filter cleaning reminder）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当建议运行机身清洁程序且清洁滤网和喷淋臂为可选操作时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"机身保养"}),`（Machine care）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当需要运行机身清洁程序时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"程序受阻 - 缺盐"}),`（Program blocked - salt lack）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当家电因盐供应不足而报告程序受阻时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"缺盐"}),`（Salt lack）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当盐已用尽时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"盐即将用尽"}),`（Salt nearly empty）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当盐即将用尽时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"缺漂洗剂"}),`（Rinse aid lack）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当漂洗剂已用尽时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"漂洗剂即将用尽"}),`（Rinse aid nearly empty）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当漂洗剂即将用尽时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"智能滤网清洁提醒"}),`（Smart filter cleaning reminder）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当滤网系统可能被堵塞、建议清洁滤网时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗碗机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"豆仓已空"}),`（Bean container empty）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当咖啡豆容器已空时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"水箱已空"}),`（Water tank empty）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当水箱已空时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"接水盘已满"}),`（Drip tray full）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当接水盘已满时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保持奶罐低温"}),`（Keep milk tank cool）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当用户应取出牛奶容器并放置于阴凉处以保持牛奶新鲜时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"20 杯后需除垢"}),`（Descaling in 20 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要除垢还剩 20 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"15 杯后需除垢"}),`（Descaling in 15 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要除垢还剩 15 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"10 杯后需除垢"}),`（Descaling in 10 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要除垢还剩 10 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"5 杯后需除垢"}),`（Descaling in 5 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要除垢还剩 5 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备需要除垢"}),`（Device should be descaled）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备需要除垢时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备除垢已逾期"}),`（Device descaling overdue）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备除垢已逾期时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备除垢受阻"}),`（Device descaling blockage）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备除垢被阻塞时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备需要清洁"}),`（Device should be cleaned）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备需要清洁时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备清洁已逾期"}),`（Device cleaning overdue）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备清洁已逾期时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"20 杯后需 Calc'N'Clean"}),`（Calc'N'Clean in 20 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要 Calc'N'Clean 还剩 20 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"15 杯后需 Calc'N'Clean"}),`（Calc'N'Clean in 15 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要 Calc'N'Clean 还剩 15 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"10 杯后需 Calc'N'Clean"}),`（Calc'N'Clean in 10 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要 Calc'N'Clean 还剩 10 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"5 杯后需 Calc'N'Clean"}),`（Calc'N'Clean in 5 cups）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当距离需要 Calc'N'Clean 还剩 5 杯时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备需要 Calc'N'Clean"}),`（Device should be Calc'N'Cleaned）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备需要 Calc'N'Clean 时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备 Calc'N'Clean 已逾期"}),`（Device Calc'N'Clean overdue）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备 Calc'N'Clean 已逾期时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"设备 Calc'N'Clean 受阻"}),`（Device Calc'N'Clean blockage）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当设备 Calc'N'Clean 被阻塞时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷冻柜门报警"}),`（Freezer door alarm）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当冷冻柜门长时间未关时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻柜、冷藏冷冻柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冰箱门报警"}),`（Refrigerator door alarm）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当冰箱门长时间未关时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷冻柜温度报警"}),`（Freezer temperature alarm）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当冷冻柜温度过高时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻柜、冷藏冷冻柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"清空集尘盒并清洁滤网"}),`（Empty dust box and clean filter）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当用户需要清空集尘盒并清洁滤网时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"清洁机器人被卡住"}),`（Cleaning robot is stuck）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当清洁机器人被卡住且无法继续清扫时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"未找到充电座"}),`（Docking station not found）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当清洁机器人无法找到充电座时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：清洁机器人"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"i-Dos 1 液量不足"}),`（Poor i-Dos 1 fill level）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当 i-Dos 内容物 1 不足时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"i-Dos 2 液量不足"}),`（Poor i-Dos 2 fill level）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当 i-Dos 内容物 2 不足时触发的事件。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：洗衣机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"油脂滤网即将达到最大饱和度"}),`（Grease filter max saturation nearly reached）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当油脂滤网即将需要清洁时触发的事件"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"油脂滤网已达到最大饱和度"}),`（Grease filter max saturation reached）:
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：当油脂滤网已饱和时触发的事件"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：抽油烟机"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"开关switch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关switch",children:"#"}),"开关（Switch）"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"开关实体列表"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"电源（Power）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：打开和关闭设备，或将设备设置为待机模式。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：所有电器"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(l.P,{type:"note",title:"Note",children:(0,n.jsxs)(s.p,{children:[`
某些设备只有 `,(0,n.jsx)(s.code,{children:"on"})," 状态，电器不支持关闭操作，更多信息请查看 ",(0,n.jsx)(s.a,{href:"https://api-docs.home-connect.com/settings/#power-state",rel:"noopener noreferrer",target:"_blank",children:"Home Connect API 文档中的电源状态可用性"}),"。"]})}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"童锁（Child lock）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：表示童锁的状态。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机、灶具、烤箱、保温抽屉、洗碗机、烘干机、洗衣机、洗烘一体机、冷冻柜、冷藏冷冻柜、冰箱、酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"杯保温器（Cup warmer）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用杯保温器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：咖啡机"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷冻柜速冷模式（Freezer super mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：将冷冻室冷却至最低温度，直到被禁用或超时。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻柜、冷藏冷冻柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冰箱速冷模式（Refrigerator super mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：将冷藏室冷却至最低温度，直到被禁用或超时。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"节能模式（Eco mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用环保节能模式。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻柜、冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"安息日模式（Sabbath mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用安息日模式，该模式会禁用多种功能（例如照明、声音提示），以确保信奉犹太教的人可以在安息日使用电器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：烤箱、冷冻柜、冷藏冷冻柜、冰箱、酒柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"度假模式（Vacation mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用度假模式，该模式通过将冷藏室温度切换为 +14ºC 来降低电器的能耗。冷冻室的温度则按照设置保持不变。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"保鲜模式（Fresh mode）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用保鲜模式，该模式会自动将冷藏室温度降低至 2ºC。冷冻室保持不变。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"分配器启用（Dispenser enabled）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用冰水分配器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冷冻柜门辅助（Freezer door assistant）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用冷冻室的自动开门功能"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷冻柜、冷藏冷冻柜"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"冰箱门辅助（Fridge door assistant）"}),`：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"描述"}),"：启用/禁用冷藏室/冷冻室的自动开门功能"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"可用性"}),"：冷藏冷冻柜、冰箱"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"动作列表",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,n.jsx)(s.p,{children:"通过这些自动化示例开始使用"}),`
`,(0,n.jsxs)(s.h3,{id:"当电器结束程序时发送通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当电器结束程序时发送通知",children:"#"}),"当电器结束程序时发送通知"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when program ends"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"sensor.appliance_operation_state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" finished"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.notify"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The appliance has finished the program."'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"在电价便宜时启动程序",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在电价便宜时启动程序",children:"#"}),"在电价便宜时启动程序"]}),`
`,(0,n.jsx)(s.p,{children:"由于夜间电价通常较低，此自动化会在夜间启动程序时激活静音模式。"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"YAML 配置示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Start program when electricity is cheap"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.electricity_price"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "0.10"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" sensor.diswasher_door"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" closed"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"if"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" time"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        after"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '22:00:00'"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        before"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" '06:00:00'"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    then"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" home_connect.set_program_and_options"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          device_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your_device_id"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          affects_to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "active_program"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          program"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dishcare_dishwasher_program_eco_50"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          dishcare_dishwasher_option_silence_on_demand"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    else"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" home_connect.set_program_and_options"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          device_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "your_device_id"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          affects_to"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "active_program"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          program"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "dishcare_dishwasher_program_eco_50"'})]})]})})}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:`此集成使用来自 Home Connect API 的服务器推送事件（server-sent events）来接收电器的实时更新。
当配置条目被加载时，或在流式传输出错后（例如断开连接后），集成将为所有电器请求所有数据（例如电器信息、可用命令、程序、设置和状态）。
如果账户中添加了新电器，集成将为新电器请求数据并自动公开相关实体。`}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Connect API 与 Home Connect 应用并不完全一致。应用中可用的某些程序、选项或设置可能无法通过 API 访问或使用。"}),`
`,(0,n.jsx)(s.li,{children:"此集成仅支持一个集成条目，因为 Home Connect API 不允许对账户进行唯一标识。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.h3,{id:"我无法配置-home-connect-集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#我无法配置-home-connect-集成",children:"#"}),"我无法配置 Home Connect 集成"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状我尝试配置-home-connect-集成但失败了并显示消息-error-while-obtaining-access-token",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状我尝试配置-home-connect-集成但失败了并显示消息-error-while-obtaining-access-token",children:"#"}),"症状：我尝试配置 Home Connect 集成，但失败了，并显示消息 ",(0,n.jsx)(s.code,{children:"Error while obtaining access token."})]}),`
`,(0,n.jsxs)(s.h5,{id:"描述",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"当应用程序凭据未正确配置时，可能会出现此问题。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方案",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,n.jsx)(s.p,{children:"要解决上述问题，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在右上角，选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"应用程序凭据"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/application_credentials/devices-and-services-menu.png",alt:"设备和服务溢出菜单"})}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/integrations/application_credentials/application-credentials.png",alt:"应用程序凭据列表"})}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["从您为 Home Connect 集成创建的应用程序凭据中选择三个点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(s.strong,{children:"删除"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})})," 下重新添加 Home Connect 集成"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"当前程序和已选程序实体缺少选项",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#当前程序和已选程序实体缺少选项",children:"#"}),"“当前程序”和“已选程序”实体缺少选项"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状虽然我有选项但应用中可用的某些程序不在当前程序和已选程序实体的选项列表中或者这些实体没有显示",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状虽然我有选项但应用中可用的某些程序不在当前程序和已选程序实体的选项列表中或者这些实体没有显示",children:"#"}),"症状：“虽然我有选项，但应用中可用的某些程序不在‘当前程序’和‘已选程序’实体的选项列表中，或者这些实体没有显示”"]}),`
`,(0,n.jsx)(s.p,{children:"在应用、物理设备或设备的诊断文件中可以选择的某些程序，在“当前程序”和“已选程序”实体中缺失。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,n.jsxs)(s.p,{children:["如果您在应用或物理设备中看到集成中缺失的程序，请首先检查它们是否存在于",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#download-diagnostics",children:"诊断文件"}),"中。如果它们在诊断文件中，说明 API 可以将它们发送给集成，但集成无法识别它们。"]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方案-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-1",children:"#"}),"解决方案"]}),`
`,(0,n.jsxs)(s.p,{children:["需要将程序键添加到集成中。为此，您可以在 ",(0,n.jsx)(s.a,{href:"https://github.com/MartinHjelmare/aiohomeconnect",rel:"noopener noreferrer",target:"_blank",children:"aiohomeconnect"})," 上针对缺失的程序键提交一个 issue。"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状集成未提供当前程序和已选程序实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状集成未提供当前程序和已选程序实体",children:"#"}),"症状：“集成未提供‘当前程序’和‘已选程序’实体”"]}),`
`,(0,n.jsx)(s.p,{children:"集成未提供“当前程序”和“已选程序”实体，并且下载的设备诊断文件中未列出任何程序。"}),`
`,(0,n.jsxs)(s.h5,{id:"描述-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"Home Connect API 未向集成发送任何程序。"}),`
`,(0,n.jsxs)(s.h5,{id:"解决方案-2",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-2",children:"#"}),"解决方案"]}),`
`,(0,n.jsx)(s.p,{children:"此问题没有解决方案。唯一能做的是通过以下渠道向 Home Connect 报告该问题："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.home-connect.com/us/en/support/contact-and-service",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 服务与联系"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/support/contact",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 开发者帮助与支持"})}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"设备的实体不可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备的实体不可用",children:"#"}),"设备的实体不可用"]}),`
`,(0,n.jsxs)(s.h4,{id:"症状与某电器相关的实体曾经可用但现在不再可用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状与某电器相关的实体曾经可用但现在不再可用",children:"#"}),"症状：“与某电器相关的实体曾经可用，但现在不再可用”"]}),`
`,(0,n.jsx)(s.p,{children:`重新加载 Home Connect 集成后，与某电器相关的实体曾经可用，但现在不再可用。
此外，在从设备条目下载诊断数据时，会获得以下数据：`}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"json",children:(0,n.jsxs)(s.code,{children:[(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'  "data"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "connected"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "status"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" {}"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:","})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:'    "programs"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-punctuation)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" null"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  }"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})})]})})}),`
`,(0,n.jsxs)(s.h5,{id:"描述-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,n.jsx)(s.p,{children:"实体不可用可能有多种原因："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"电器已关闭。当电器关闭时，它会断开连接，API 无法检索有关该电器的信息。"}),`
`,(0,n.jsx)(s.li,{children:"电器遇到网络问题。"}),`
`,(0,n.jsx)(s.li,{children:"Home Connect API 出现问题。"}),`
`]}),`
`,(0,n.jsxs)(s.h5,{id:"解决方案-3",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-3",children:"#"}),"解决方案"]}),`
`,(0,n.jsx)(s.p,{children:"要尝试解决上述问题，请按照以下步骤操作："}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"打开电器并重新加载 Home Connect 集成。"}),`
`,(0,n.jsx)(s.li,{children:"如果电器已打开但问题仍然存在，请检查电器的网络连接，并对电器执行软重置。"}),`
`,(0,n.jsxs)(s.li,{children:[`如果问题仍然存在，请在 Home Connect 应用中检查电器与 Home Connect API 的连接。
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"打开 Home Connect 应用。"}),`
`,(0,n.jsx)(s.li,{children:"前往遇到问题的电器。"}),`
`,(0,n.jsx)(s.li,{children:"在屏幕底部，打开设置菜单。"}),`
`,(0,n.jsxs)(s.li,{children:["前往",(0,n.jsx)(s.strong,{children:"网络"}),"部分。"]}),`
`,(0,n.jsxs)(s.li,{children:[`检查电器是否已连接到云端：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果电器与云端之间的连线是红色的，并带有红色警告图标 [mdi:alert-outline]，则电器未连接到 Home Connect API。"}),`
`,(0,n.jsx)(s.li,{children:"如果电器与云端之间的连线是绿色的，则电器已连接到云端。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`如果一切正常但问题仍然存在，请联系 Home Connect 支持。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://www.home-connect.com/us/en/support/contact-and-service",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 服务与联系"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/support/contact",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 开发者帮助与支持"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["删除集成后，前往 ",(0,n.jsx)(s.a,{href:"https://developer.home-connect.com/applications",rel:"noopener noreferrer",target:"_blank",children:"Home Connect 开发者门户中的您的应用程序"}),"，找到您用于 Home Assistant 的应用程序，点击详情，然后点击“Delete Application”。"]})]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(c,{...e})}):c(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fhome_connect.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"空调climate",text:"空调（Climate）",depth:3},{id:"灯光",text:"灯光",depth:3},{id:"数字number",text:"数字（Number）",depth:3},{id:"设置",text:"设置",depth:4},{id:"程序选项",text:"程序选项",depth:4},{id:"选择select",text:"选择（Select）",depth:3},{id:"程序",text:"程序",depth:4},{id:"设置-1",text:"设置",depth:4},{id:"程序选项-1",text:"程序选项",depth:4},{id:"传感器sensor",text:"传感器（Sensor）",depth:3},{id:"事件传感器event-sensors",text:"事件传感器（Event sensors）",depth:4},{id:"开关switch",text:"开关（Switch）",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"当电器结束程序时发送通知",text:"当电器结束程序时发送通知",depth:3},{id:"在电价便宜时启动程序",text:"在电价便宜时启动程序",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"我无法配置-home-connect-集成",text:"我无法配置 Home Connect 集成",depth:3},{id:"症状我尝试配置-home-connect-集成但失败了并显示消息-error-while-obtaining-access-token",text:"症状：我尝试配置 Home Connect 集成，但失败了，并显示消息 `Error while obtaining access token.`",depth:4},{id:"当前程序和已选程序实体缺少选项",text:"“当前程序”和“已选程序”实体缺少选项",depth:3},{id:"症状虽然我有选项但应用中可用的某些程序不在当前程序和已选程序实体的选项列表中或者这些实体没有显示",text:"症状：“虽然我有选项，但应用中可用的某些程序不在‘当前程序’和‘已选程序’实体的选项列表中，或者这些实体没有显示”",depth:4},{id:"症状集成未提供当前程序和已选程序实体",text:"症状：“集成未提供‘当前程序’和‘已选程序’实体”",depth:4},{id:"设备的实体不可用",text:"设备的实体不可用",depth:3},{id:"症状与某电器相关的实体曾经可用但现在不再可用",text:"症状：“与某电器相关的实体曾经可用，但现在不再可用”",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Home Connect",headingTitle:"Home Connect",frontmatter:{title:"Home Connect",ha_release:.11,ha_domain:"home_connect",ha_integration_type:"hub",ha_category:["Appliances & cleaning","Heat pumps & air conditioning"],ha_iot_class:"Cloud Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@DavidMStraub","@Diegorro98","@MartinHjelmare"],ha_platforms:["binary_sensor","button","climate","diagnostics","fan","light","number","select","sensor","switch"],description:"在 Home Assistant 中设置 Home Connect 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置 Home Connect 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);