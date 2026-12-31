"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["cq"],{py(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function h(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",h5:"h5",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"kiosker",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#kiosker",children:"#"}),"Kiosker"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.a,{href:"https://kiosker.io",rel:"noopener noreferrer",target:"_blank",children:"Kiosker"})," 是一款功能强大且易于使用的 iPad 和 iPhone 网页信息亭（kiosk）应用。本集成使你可以通过 Kiosker API 控制你的 Kiosker 应用。"]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"本集成要求你已购买 Kiosker Pro 或拥有有效的 Kiosker 订阅。你可以免费试用 Kiosker（包括本集成）7 天。"}),`
`,(0,r.jsxs)(e.p,{children:["你需要在 Kiosker 设置中启用 API 服务器。你还需要生成一个访问令牌（access token），并找到设备的 IP 地址。有关如何配置 Kiosker 应用的更多信息，请参阅 ",(0,r.jsx)(e.a,{href:"https://docs.kiosker.io/#/api",rel:"noopener noreferrer",target:"_blank",children:"Kiosker 文档"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"支持的设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,r.jsx)(e.p,{children:"你需要运行 26.4.1 或更高版本，本集成才能完全正常工作。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 Kiosker device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kiosker",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=kiosker",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"Kiosker"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Host"})}),"：设备的 IP 地址或主机名。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"API Token"})}),"：从 Kiosker 应用生成的 API 令牌。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Use SSL"})}),"：使用 HTTPS 连接到 Kiosker 应用。Kiosker API 必须已配置为 SSL。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Verify certificate"})}),"：验证 SSL 证书。仅对有效证书启用。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#功能",children:"#"}),"功能"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
由于 Apple 对设备控制的严格限制，无法通过本集成控制任何物理功能，例如屏幕或设备休眠。`})}),`
`,(0,r.jsx)(e.p,{children:"本集成将所有 Kiosker API 功能开放给 Home Assistant。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Kiosker"})," 集成提供以下实体（entity）。"]}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"电池电量"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示设备当前的电池电量百分比。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最后交互"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示设备最后一次被交互的时间。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"最后运动"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示最后一次检测到运动的时间。当已安排带运动检测的屏幕保护程序或启用了摄像头传感器时可用。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"环境光"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示当前的环境光照水平。当已安排带运动检测的屏幕保护程序或启用了摄像头传感器时可用。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏文本"}),"（",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),`）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示当前在黑屏上显示的文本。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏图标"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示当前在黑屏上显示的 SF Symbol 图标名称。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏背景颜色"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"以十六进制颜色字符串（例如 #000000）显示黑屏的背景颜色。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏前景颜色"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"以十六进制颜色字符串（例如 #FFFFFF）显示黑屏的文本/图标颜色。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏到期时间"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示黑屏到期前的剩余时间（秒）。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏按钮背景颜色"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"以十六进制颜色字符串（例如 #FFFFFF）显示关闭按钮的背景颜色。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏按钮前景颜色"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"以十六进制颜色字符串（例如 #000000）显示关闭按钮的文本颜色。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏按钮文本"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示关闭按钮上的标签。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏声音"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示黑屏显示时所播放声音的 SystemSoundID。如果没有可见的黑屏，则默认为未知。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"二进制传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#二进制传感器",children:"#"}),"二进制传感器"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"充电状态"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示设备是否已连接充电器。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"屏幕保护程序状态"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示屏幕保护程序当前是否处于活动状态。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏状态"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示屏幕当前是否处于黑屏状态。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"黑屏可关闭"}),`（默认禁用）
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"显示当前的黑屏是否可由用户关闭。当没有黑屏处于活动状态时显示为未知。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"开关",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开关",children:"#"}),"开关"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"禁用屏幕保护程序"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"禁用当前处于活动状态的屏幕保护程序。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"按钮",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Ping"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"向设备发送 ping 以验证其是否可达。当设备响应时会创建一条日志簿（logbook）条目。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"刷新页面"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"重新加载设备上显示的当前页面。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"回到主页"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"将设备导航到其配置的主页 URL。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"前进"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在浏览器历史记录中向前导航。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"后退"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在浏览器历史记录中向后导航。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"打印页面"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"触发打印当前页面。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"清除缓存"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"清除设备上的浏览器缓存。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"清除 Cookie"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"清除设备上的所有 Cookie。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"关闭屏幕保护程序"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"关闭当前处于活动状态的屏幕保护程序。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"清除黑屏"}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"清除当前处于活动状态的黑屏。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(e.p,{children:"本集成每 15 秒从设备获取一次数据。"}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"无法设置设备",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法设置设备",children:"#"}),"无法设置设备"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状",children:"#"}),"症状"]}),`
`,(0,r.jsx)(e.p,{children:"尝试设置集成时，表单显示错误消息。"}),`
`,(0,r.jsxs)(e.h5,{id:"描述",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"这意味着 Home Assistant 无法连接到 Kiosker 应用。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 Kiosker 正在前台运行。"}),`
`,(0,r.jsx)(e.li,{children:"确保已在设置中启用 API。"}),`
`,(0,r.jsx)(e.li,{children:"确保你已生成 API 令牌。"}),`
`,(0,r.jsx)(e.li,{children:"确保主机名或 IP 地址正确。"}),`
`,(0,r.jsx)(e.li,{children:"如果你启用了 IP 过滤，请确保你的主机 IP 在白名单中。"}),`
`,(0,r.jsx)(e.li,{children:"如果你启用了 TLS，请确保你已在 Kiosker 应用中安装了有效证书，通常是自签名证书。"}),`
`,(0,r.jsxs)(e.li,{children:["如果你启用了 ",(0,r.jsx)(e.code,{children:"Verify certificate"}),"，请确保证书有效，并且根证书在主机上被标记为受信任。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"设备变为不可用",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备变为不可用",children:"#"}),"设备变为不可用"]}),`
`,(0,r.jsxs)(e.h4,{id:"症状-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状-1",children:"#"}),"症状"]}),`
`,(0,r.jsx)(e.p,{children:"设备和实体显示为灰色。"}),`
`,(0,r.jsxs)(e.h5,{id:"描述-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(e.p,{children:"这意味着 Home Assistant 无法连接到 Kiosker 应用。"}),`
`,(0,r.jsxs)(e.h5,{id:"解决方法-1",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"确保 Kiosker 正在前台运行。"}),`
`,(0,r.jsx)(e.li,{children:"确保已在设置中启用 API。"}),`
`,(0,r.jsx)(e.li,{children:"确保你已生成 API 令牌且未更改过它。"}),`
`,(0,r.jsx)(e.li,{children:"确保主机名或 IP 地址正确且未发生更改。"}),`
`,(0,r.jsx)(e.li,{children:"如果你启用了 IP 过滤，请确保你的主机 IP 在白名单中。"}),`
`,(0,r.jsx)(e.li,{children:"如果你启用了 TLS，请确保你已在 Kiosker 应用中安装了有效证书，通常是自签名证书。"}),`
`,(0,r.jsxs)(e.li,{children:["如果你启用了 ",(0,r.jsx)(e.code,{children:"Verify certificate"}),"，请确保证书有效，并且根证书在主机上被标记为受信任。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"home-assistant-要求你重新进行身份验证",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-要求你重新进行身份验证",children:"#"}),"Home Assistant 要求你重新进行身份验证"]}),`
`,(0,r.jsxs)(e.p,{children:["如果 Kiosker 应用中的 API 令牌被重新生成或更改，Home Assistant 会检测到身份验证失败并启动重新身份验证流程。在集成的通知上选择 ",(0,r.jsx)(e.strong,{children:"重新配置"}),"，并输入新令牌。集成将重新连接，而不会丢失你现有的实体或自动化（automation）。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程，无需额外步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(h,{...s})}):h(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fkiosker.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"配置",text:"配置",depth:2},{id:"功能",text:"功能",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"二进制传感器",text:"二进制传感器",depth:3},{id:"开关",text:"开关",depth:3},{id:"按钮",text:"按钮",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"数据更新",text:"数据更新",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法设置设备",text:"无法设置设备",depth:3},{id:"症状",text:"症状",depth:4},{id:"设备变为不可用",text:"设备变为不可用",depth:3},{id:"症状-1",text:"症状",depth:4},{id:"home-assistant-要求你重新进行身份验证",text:"Home Assistant 要求你重新进行身份验证",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Kiosker",headingTitle:"Kiosker",frontmatter:{title:"Kiosker",ha_release:2026.5,ha_domain:"kiosker",ha_integration_type:"device",ha_category:["Phones & companion apps"],ha_iot_class:"Local Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@Claeysson"],ha_platforms:["binary_sensor","button","sensor","switch"],description:"将 Kiosker 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Kiosker 与 Home Assistant 集成的说明 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);