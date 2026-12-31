"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["rc"],{MBM(e,s,n){n.N(s);var i=n.r("X1"),t=n.r("l"),r=n.r("A");function a(e){let s={a:"a",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...t.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"playstation-network",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#playstation-network",children:"#"}),"PlayStation Network"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"PlayStation Network"})," 集成 集成可让您将当前正在玩的游戏信息无缝集成到 Home Assistant 中。"]}),`
`,(0,i.jsxs)(s.h2,{id:"关于-playstation-network",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于-playstation-network",children:"#"}),"关于 PlayStation Network"]}),`
`,(0,i.jsxs)(s.p,{children:["PlayStation Network（PSN）是由 ",(0,i.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/Sony_Interactive_Entertainment",rel:"noopener noreferrer",target:"_blank",children:"Sony Interactive Entertainment"})," 提供的数字媒体娱乐服务。它允许用户享受各种与游戏相关的服务，例如购买游戏、下载内容以及与其他玩家联机。"]}),`
`,(0,i.jsxs)(s.h2,{id:"如何使用此集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何使用此集成",children:"#"}),"如何使用此集成"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"PlayStation Network"})," 集成 集成可让您将当前正在玩的游戏信息集成到 Home Assistant 中。您可以在 Home Assistant 仪表盘上显示游戏标题和封面图。"]}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要设置 PlayStation Network 集成，您必须首先拥有一个有效的 PlayStation Network 账户。您可以在 ",(0,i.jsx)(s.a,{href:"https://playstation.com/",rel:"noopener noreferrer",target:"_blank",children:"PlayStation® 官方网站"})," 注册账户。"]}),`
`,(0,i.jsxs)(s.li,{children:["在设置过程中，Home Assistant 会要求您提供 NPSSO 令牌。要获取该令牌，请在浏览器中登录 ",(0,i.jsx)(s.a,{href:"https://playstation.com/",rel:"noopener noreferrer",target:"_blank",children:"playstation.com"}),"，然后在同一浏览器中打开 ",(0,i.jsx)(s.a,{href:"https://ca.account.sony.com/api/v1/ssocookie",rel:"noopener noreferrer",target:"_blank",children:"Sony NPSSO endpoint"}),"。该页面会返回一个包含 ",(0,i.jsx)(s.code,{children:"npsso"})," 值的 JSON 响应。将该值复制到 Home Assistant 配置流程中。请像对待密码一样对待 NPSSO 令牌：不要分享或公开它。"]}),`
`,(0,i.jsx)(s.li,{children:"NPSSO 令牌的有效期为两个月。一旦过期，集成将自动提示您重新进行身份验证。"}),`
`]}),`
`,(0,i.jsxs)(r.P,{type:"note",title:"Note",children:[(0,i.jsx)(s.p,{children:`
获取 NPSSO 令牌后，请不要退出 PlayStation 网站。退出登录会使令牌失效，需要在 Home Assistant 下次重启时或最多 7 天后重新进行身份验证。`}),(0,i.jsx)(s.p,{children:"建议（尤其是当您在 Home Assistant 中配置了多个 PlayStation 账户时）使用无痕或隐私浏览器窗口获取令牌，并在之后关闭该窗口。"})]}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 PlayStation Network hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=playstation_network",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(s.details,{children:[`
`,(0,i.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["转到 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:[`在右下角，选择
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=playstation_network",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"PlayStation Network"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"登录-playstation-network",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#登录-playstation-network",children:"#"}),"登录 PlayStation Network"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:'"NPSSO Token"'})}),"（",(0,i.jsx)(s.code,{children:"string"}),"，必需）：在浏览器中成功登录 PlayStationNetwork 后，提供您的 NPSSO 令牌。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"媒体播放器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"PlayStation 主机"}),"：对于您连接到 PlayStation Network 的每台",(0,i.jsx)(s.a,{href:"#supported-devices",children:"受支持的 PlayStation 主机"}),"，都会创建一个媒体播放器。当前正在玩的游戏的封面图和标题将会被填充。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Online ID"}),"：显示您的 PlayStation Network ID 和当前头像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Trophy level"}),"：显示您当前的 PlayStation 奖杯等级。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Next Level"}),"：以百分比显示您距离下一个 PlayStation 奖杯等级的进度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Platinum trophies"}),"：显示您获得的白金奖杯总数。白金奖杯是在游戏中解锁所有其他奖杯后获得的。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Gold trophies"}),"：显示您获得的金奖杯总数，金奖杯是因游戏中的重大成就而获得的。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Silver trophies"}),"：显示您收集的银奖杯数量，通常对应中等程度的成就。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Bronze trophies"}),"：显示您获得的铜奖杯数量，通常对应基础或游戏早期的成就。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Last online"}),"：显示您最后一次在线的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Online status"}),"：指示您当前在 PlayStation Network 上的可用状态。状态选项包括 ",(0,i.jsx)(s.em,{children:"Online"}),"（在线）、",(0,i.jsx)(s.em,{children:"Offline"}),"（离线）、",(0,i.jsx)(s.em,{children:"Away"}),"（离开）和 ",(0,i.jsx)(s.em,{children:"Online on PS App"}),"（在 PS App 上在线）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Now playing"}),"：显示您当前正在玩的游戏的标题。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"二进制传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Subscribed to PlayStation Plus"}),"：指示您是否拥有有效的 PlayStation Plus 会员资格。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"图像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Avatar"}),"：显示您当前的头像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Share profile"}),"：生成一个包含您个人资料分享链接的二维码。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Now playing"}),"：如果您正在玩游戏，则显示当前游戏标题的图像。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"通知器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知器",children:"#"}),"通知器"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"PlayStation Network"}),` 集成会为您的好友列表中的每位好友以及您所在的每个群组创建一个 notify 实体（entity）。
您可以使用 `,(0,i.jsx)(s.code,{children:"notify.send_message"})," 动作 动作向好友或群组发送消息。"]}),`
`,(0,i.jsxs)(s.p,{children:["有关使用通知的更多信息，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"自动化入门"}),"页面。"]}),`
`,(0,i.jsxs)(s.h2,{id:"跟踪好友的在线状态",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#跟踪好友的在线状态",children:"#"}),"跟踪好友的在线状态"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"PlayStation Network 集成"}),"允许跟踪您好友的在线状态。要添加好友，请前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integration/?domain=playstation_network",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integration.svg",alt:"Open Settings > Devices & services > PlayStation Network in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"[mdi:plus] Add friend"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"添加好友后，将创建一个包含以下实体（entity）的新设备："}),`
`,(0,i.jsxs)(s.h3,{id:"传感器-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器-1",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Online ID"}),"：显示好友的 PlayStation Network ID 及其当前头像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Online status"}),"：指示好友当前在 PlayStation Network 上的可用状态。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Last online"}),"：显示好友最后一次在线的时间。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Now playing"}),"：显示好友当前正在玩的游戏的标题。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Trophy level"}),"：好友当前的 PlayStation 奖杯等级。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Next Level"}),"：好友距离下一个 PlayStation 奖杯等级的进度。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Platinum, gold, silver, and bronze trophies"}),"：好友获得的白金、金、银、铜奖杯总数。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"图像-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像-1",children:"#"}),"图像"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Avatar"}),"：显示好友当前的头像。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Now playing"}),"：如果好友正在玩游戏，则显示当前游戏标题的图像。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsx)(s.p,{children:"此集成每 30 秒从 PlayStation Network 获取一次数据，以确保及时更新。"}),`
`,(0,i.jsx)(s.p,{children:"好友状态更新每 180 秒进行一次。如果配置的好友超过 20 个，更新间隔将逐渐增加，以避免超出 API 速率限制。"}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsx)(s.p,{children:"PlayStation Network 的速率限制为每 15 分钟 300 次请求。"}),`
`,(0,i.jsx)(s.p,{children:"此集成在每次数据更新（每 30 秒）时发出 3 次请求。目前这远低于速率限制，但随着集成的发展，仍留有添加更多请求的空间。"}),`
`,(0,i.jsx)(s.p,{children:"请牢记这些限制，以避免超出 PlayStation Network 的请求配额。"}),`
`,(0,i.jsx)(s.p,{children:"每台设备的 Active 状态仅通过 API 报告最后使用的设备。例如，如果您在 PS4 上开始玩游戏，然后在不关机的情况下在 PS5 上启动游戏，API 将仅报告您的 PS5 状态。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备已知受此集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"PlayStation 5"}),`
`,(0,i.jsx)(s.li,{children:"PlayStation 4"}),`
`,(0,i.jsx)(s.li,{children:"PlayStation 3"}),`
`,(0,i.jsx)(s.li,{children:"PlayStation Vita"}),`
`,(0,i.jsx)(s.li,{children:"PlayStation PC"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"不支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的设备",children:"#"}),"不支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"以下设备不受此集成支持："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"PlayStation Portable"}),`
`,(0,i.jsx)(s.li,{children:"其他 PlayStation 系统变体（PlayStation TV）或不支持 PlayStation Network 的旧系统"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"使用场景",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,i.jsx)(s.p,{children:"您可以在仪表盘上以封面图的形式显示您当前正在玩的游戏。"}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成可以通过以下步骤移除："}),`
`,(0,i.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,i.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"设备"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集线器"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"服务"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择",(0,i.jsx)(s.strong,{children:"删除"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,i.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,i.jsx)(s.strong,{children:"移除"}),"或",(0,i.jsx)(s.strong,{children:"保留"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,i.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fplaystation_network.md"]={toc:[{id:"关于-playstation-network",text:"关于 PlayStation Network",depth:2},{id:"如何使用此集成",text:"如何使用此集成",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"登录-playstation-network",text:"登录 PlayStation Network",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"媒体播放器",text:"媒体播放器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"图像",text:"图像",depth:3},{id:"通知器",text:"通知器",depth:3},{id:"跟踪好友的在线状态",text:"跟踪好友的在线状态",depth:2},{id:"传感器-1",text:"传感器",depth:3},{id:"图像-1",text:"图像",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"不支持的设备",text:"不支持的设备",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"PlayStation Network",headingTitle:"PlayStation Network",frontmatter:{title:"PlayStation Network",ha_release:2025.7,ha_domain:"playstation_network",related:[{url:"https://playstation.com/"},{title:"Playstation"}],ha_integration_type:"hub",ha_category:["Gaming"],ha_iot_class:"Cloud Polling",ha_quality_scale:"bronze",ha_config_flow:!0,ha_codeowners:["@jackjpowell","@tr4nt0r"],ha_platforms:["binary_sensor","diagnostics","image","media_player","notify","sensor"],description:"在 Home Assistant 中启用 PlayStation Network 支持的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中启用 PlayStation Network 支持的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:l})}}]);