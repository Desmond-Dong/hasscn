"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["8cm"],{Mfv(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function t(e){let s={a:"a",abbr:"abbr",code:"code",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"unifi-protect",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect",children:"#"}),"UniFi Protect"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"UniFi Protect"})," 集成 集成支持从运行在 UniFi OS 主机上的 ",(0,r.jsx)(s.a,{href:"https://ui.com/camera-security",rel:"noopener noreferrer",target:"_blank",children:"UniFi Protect 应用程序"}),"（由 ",(0,r.jsx)(s.a,{href:"https://www.ui.com/",rel:"noopener noreferrer",target:"_blank",children:"Ubiquiti Networks, inc."})," 提供）获取摄像头画面和传感器数据。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.h3,{id:"硬件支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#硬件支持",children:"#"}),"硬件支持"]}),`
`,(0,r.jsx)(s.p,{children:"本集成支持所有能够运行 UniFi Protect 的 UniFi OS 主机。"}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsx)(s.p,{children:`
仅支持运行在 UniFi OS 主机上的 UniFi Protect。`}),(0,r.jsx)(s.p,{children:"Ubiquiti 不提供 UniFi Protect 的自托管版本。在容器中或第三方硬件上运行 UniFi Protect 应用程序的非官方移植不在本集成的范围内，也不受支持。"}),(0,r.jsx)(s.p,{children:"这些设置可能会报告 Home Assistant 无法使用的信息。例如，UniFi Protect 会报告其绑定的地址，因此在容器中运行的实例会在其摄像头流 URL 中给出容器内部地址，Home Assistant 无法访问该地址。"}),(0,r.jsx)(s.p,{children:"我们不建议以这种方式运行 UniFi Protect。除非 Ubiquiti 开始提供 UniFi Protect 的自托管版本，否则请不要为这些设置提交 issue。"})]}),`
`,(0,r.jsxs)(s.h3,{id:"软件支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#软件支持",children:"#"}),"软件支持"]}),`
`,(0,r.jsxs)(s.p,{children:["Home Assistant 要求 UniFi Protect 为 ",(0,r.jsx)(s.code,{children:"7.2.105"})," 或更高版本。如果您运行的是较早版本，请在设置集成之前先更新 UniFi Protect。"]}),`
`,(0,r.jsxs)(s.h3,{id:"公共-api-功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#公共-api-功能",children:"#"}),"公共 API 功能"]}),`
`,(0,r.jsxs)(s.p,{children:["某些实体依赖于在特定版本中添加到 UniFi Protect 公共 API 的功能。如果您的 UniFi Protect 版本早于引入某项功能的版本，则对应的实体将不可用。您可以在 ",(0,r.jsx)(s.a,{href:"https://developer.ui.com/protect/",rel:"noopener noreferrer",target:"_blank",children:"UniFi Protect 开发者门户"}),"上查询各功能是在哪个版本中引入的。"]}),`
`,(0,r.jsxs)(s.h3,{id:"不支持-ea-版本",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持-ea-版本",children:"#"}),"不支持 EA 版本"]}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.strong,{children:"Home Assistant 不支持 Early Access（抢先体验）和 Release Candidate（候选发布）版本。"})]}),(0,r.jsx)(s.p,{children:"使用 UniFi Protect 或 UniFi OS 的 Early Access 或 Release Candidate 版本很可能会导致您的 UniFi Protect 集成意外损坏。如果您选择加入 Early Access 或 Release Candidate 发布渠道，而 Home Assistant 中出现了任何问题，您需要等到该版本进入官方 Stable（稳定版）发布渠道后才能正常使用。"}),(0,r.jsx)(s.p,{children:`提交 Early Access（EA）的 issue 是可以的——实际上我们鼓励这样做，作为可能出现问题的早期预警。但是，请务必理解：
这并不意味着从 EA 渠道报告的所有问题都会立即修复。请在提交新 issue 之前，仔细检查是否已有关于您问题的开放或已关闭的 issue 或 pull request。
另外，请确保您的报告可复现并提供所有必要的上下文：务必包含 Protect 版本，如果您的问题涉及特定摄像头，请同时注明型号。在可能的情况下，还请提供错误日志中的相关摘录。`})]}),`
`,(0,r.jsxs)(s.h3,{id:"连接模式",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接模式",children:"#"}),"连接模式"]}),`
`,(0,r.jsx)(s.p,{children:"本集成始终使用 API 密钥，该密钥连接到公共 UniFi Protect Integration API。您可以添加一个本地用户，这将启用私有 API，以提供公共 API 尚未提供的功能。"}),`
`,(0,r.jsx)(s.p,{children:"在设置集成时，您可以选择以下两个选项之一："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"仅 API 密钥"}),"：仅使用公共 Integration API。下表和",(0,r.jsx)(s.a,{href:"#device-support",children:"设备类型表"}),"显示了此模式下可用的功能。动作（",(0,r.jsx)(s.a,{href:"/home-assistant/actions/unifiprotect.trigger_alarm_webhook/index.html",children:"触发警报 webhook"})," 除外）、媒体源和代理视图需要本地用户。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"API 密钥和本地用户"}),"：启用私有 API，并让您可以访问本页描述的所有实体。这是目前推荐大多数人使用的选项。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您可以随时在两种模式之间切换。请参阅",(0,r.jsx)(s.a,{href:"#reconfiguration",children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"下表显示了每种模式下可用的实体域："}),`











































































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"域"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"仅 API 密钥"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"有本地用户"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"警报控制面板"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"二进制传感器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 数值）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"按钮"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"—"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"摄像头"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅视频流和快照）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"事件"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 检测）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"灯"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"媒体播放器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅播放，无音量）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"数字"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 设置）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"选择"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 设置）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"传感器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 数值）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"警笛"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"开关"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅公共 API 设置）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"文本"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"—"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),`
`,(0,r.jsx)(s.p,{children:"仅使用 API 密钥时，开关仅限于公共 API 可以更改的设置：摄像头状态灯、高 FPS 模式、遮罩和智能检测开关、泛光灯状态灯、智能传感器检测开关以及继电器输出。"}),`
`,(0,r.jsx)(s.p,{children:"数字也受到同样的限制：摄像头麦克风音量、泛光灯运动灵敏度和自动关闭时长、智能传感器运动灵敏度，以及每个配对门铃的智能门铃响铃音量。"}),`
`,(0,r.jsx)(s.p,{children:"选择也受到同样的限制：摄像头 HDR 模式、泛光灯灯光模式以及警报配置文件。"}),`
`,(0,r.jsx)(s.p,{children:"传感器也受到同样的限制：智能传感器的电池、信号强度、信号质量、光照、湿度和温度读数及其触发时间戳、泛光灯的最后运动，以及钥匙扣传感器。"}),`
`,(0,r.jsx)(s.p,{children:"仅使用 API 密钥时，二进制传感器仅限于公共 API 报告的状态：摄像头运动、声音检测以及包裹以外的智能检测（包裹是事件实体）；泛光灯的“是否黑暗”和运动；智能传感器的门磁、运动、漏水、防拆和低电量；钥匙扣低电量；以及继电器输入。设置的只读镜像不会被创建，因为开关或灯实体已经公开了该设置。"}),`
`,(0,r.jsx)(s.p,{children:"事件也受到同样的限制：摄像头运动、智能检测、声音检测和包裹事件，烟雾探测器的警报和维护事件，钥匙扣按钮，以及警报中心事件。门铃响铃、NFC、指纹和车辆事件需要本地用户。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
公共 Integration API 正在积极扩展，因此随着时间推移，仅使用 API 密钥即可使用的功能会越来越多。`})}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{id:"api-key-only"})}),`
`,(0,r.jsxs)(s.h3,{id:"创建-api-密钥",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建-api-密钥",children:"#"}),"创建 API 密钥"]}),`
`,(0,r.jsx)(s.p,{children:"每次设置都需要一个 API 密钥。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"使用管理员账户登录 UniFi OS 设备上的_本地门户_。"}),`
`,(0,r.jsxs)(s.li,{children:["打开 ",(0,r.jsx)(s.strong,{children:"UniFi Protect"})," 并前往 ",(0,r.jsx)(s.strong,{children:"Integrations"}),"，或直接访问 ",(0,r.jsx)(s.code,{children:"https://[IP address]/protect/integrations/"}),"（例如 ",(0,r.jsx)(s.code,{children:"https://192.168.1.1/protect/integrations/"}),"）。"]}),`
`,(0,r.jsx)(s.li,{children:"为 API 密钥输入一个新名称，例如“Home Assistant”。"}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Create API Key"})," 并复制生成的密钥。"]}),`
`,(0,r.jsxs)(s.li,{children:["在添加集成时，选择 ",(0,r.jsx)(s.strong,{children:"仅 API 密钥"})," 并输入密钥。要启用私有 API，请同时",(0,r.jsx)(s.a,{href:"#add-a-local-user",children:"创建本地用户"}),"并改为选择 ",(0,r.jsx)(s.strong,{children:"API 密钥和本地用户"}),"。"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsx)(s.p,{children:`
目前，创建 API 密钥需要您以管理员身份登录。`})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.a,{id:"full-access"}),`
`,(0,r.jsx)(s.a,{id:"local-user"})]}),`
`,(0,r.jsxs)(s.h3,{id:"添加本地用户",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加本地用户",children:"#"}),"添加本地用户"]}),`
`,(0,r.jsxs)(s.p,{children:["本地用户可启用私有 API。您需要在 UniFi OS 主机中创建一个本地用户用于登录。Ubiquiti SSO 云用户将",(0,r.jsx)(s.strong,{children:"无法"}),`使用。
建议您使用管理员或具有完全读/写权限的用户，以充分发挥集成的功能，
但这并非必需。所创建的实体会根据您使用的用户权限自动调整。`]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`登录 UniFi OS 设备上的_本地门户_，然后点击_用户_。
`,(0,r.jsx)(s.strong,{children:"注意"}),"：此操作",(0,r.jsx)(s.strong,{children:"必须"}),"通过 IP 地址（例如 ",(0,r.jsx)(s.code,{children:"192.168.1.1"}),"）直接访问 UniFi OS 来完成，而不能通过 ",(0,r.jsx)(s.code,{children:"unifi.ui.com"})," 或 UniFi Protect 应用程序。"]}),`
`,(0,r.jsxs)(s.li,{children:["从左侧菜单前往 ",(0,r.jsx)(s.strong,{children:"Admins & Users"}),"，选择 ",(0,r.jsx)(s.strong,{children:"Admins"})," 选项卡，或访问 ",(0,r.jsx)(s.code,{children:"https://[IP address]/admins/"}),"（例如 ",(0,r.jsx)(s.code,{children:"https://192.168.1.1/admins/"}),"）。"]}),`
`,(0,r.jsxs)(s.li,{children:["点击右上角的 ",(0,r.jsx)(s.strong,{children:"+"})," 并选择 ",(0,r.jsx)(s.strong,{children:"Add Admin"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["选择 ",(0,r.jsx)(s.strong,{children:"Restrict to local access only"}),"，并输入新的_用户名_和_密码_。"]}),`
`,(0,r.jsxs)(s.li,{children:["为 ",(0,r.jsx)(s.em,{children:"Protect"})," 角色选择 ",(0,r.jsx)(s.strong,{children:"Full Management"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["点击右下角的 ",(0,r.jsx)(s.strong,{children:"Add"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/unifiprotect/user.png",alt:"UniFi OS 用户创建"})}),`
`,(0,r.jsxs)(s.p,{children:["在添加集成时，选择 ",(0,r.jsx)(s.strong,{children:"API 密钥和本地用户"}),"，并输入用户名、密码和 ",(0,r.jsx)(s.a,{href:"#create-an-api-key",children:"API 密钥"}),"。"]}),`
`,(0,r.jsxs)(s.h3,{id:"摄像头视频流",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头视频流",children:"#"}),"摄像头视频流"]}),`
`,(0,r.jsxs)(s.p,{children:["实时摄像头画面使用 UniFi Protect 公共 API 提供的 ",(0,r.jsx)(s.abbr,{title:"real-time streaming protocol secure",children:"RTSPS"})," 视频流。Home Assistant 会读取每个摄像头上的活动视频流，并使用质量最高的一个作为默认实时画面。"]}),`
`,(0,r.jsx)(s.p,{children:"如果摄像头尚无可用的视频流，Home Assistant 会创建一个修复项，让您可以一步启用视频流。在视频流可用之前，实时画面会退回到反复刷新摄像头快照的方式，这可能会给您的 UniFi Protect 主机带来额外负载。"}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 UniFi Protect hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifiprotect",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=unifiprotect",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"UniFi Protect"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"重新配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,r.jsxs)(s.p,{children:["您可以随时在 ",(0,r.jsx)(s.strong,{children:"仅 API 密钥"})," 和 ",(0,r.jsx)(s.strong,{children:"API 密钥和本地用户"})," 之间切换，而无需删除并重新添加集成："]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.strong,{children:"UniFi Protect"}),"集成上，选择三个点 [mdi:dots-vertical] 菜单并选择 ",(0,r.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,r.jsx)(s.li,{children:"选择您想切换到的连接模式，并按照屏幕上的步骤操作。"}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
如果您切换到 `,(0,r.jsx)(s.strong,{children:"仅 API 密钥"}),"，需要本地用户的实体将变为不可用。本地用户的凭据会被保留，如果您切换回 ",(0,r.jsx)(s.strong,{children:"API 密钥和本地用户"}),"，这些实体会重新变为可用。请参阅",(0,r.jsx)(s.a,{href:"#connection-modes",children:"连接模式"}),"以查看每种模式下支持哪些实体域。"]})}),`
`,(0,r.jsxs)(s.h2,{id:"设备支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备支持",children:"#"}),"设备支持"]}),`
`,(0,r.jsx)(s.p,{children:"本集成支持下文所述的设备类型。其他 UniFi Protect 设备（如 AI Port 和独立扬声器）不受支持。每种受支持的设备都会为各个不同的实体平台添加多种实体。"}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(s.p,{children:[`
`,(0,r.jsx)(s.strong,{children:"权限"}),`：以下关于您的 Home Assistant 实例可用功能的章节假设您的本地用户对每台设备具有完全的
写权限。如果本地用户对某些设备的访问权限受限，您将获得较少的实体，
并且在很多情况下，会得到只读传感器而不是可编辑的开关/选择/数字实体。
有些控制是例外：它们使用 API 密钥，因此无论本地用户的权限如何都可用。`]}),(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"泛光灯：灯光、状态灯、运动灵敏度、自动关闭时长和灯光模式"}),`
`,(0,r.jsx)(s.li,{children:"摄像头：状态灯、高 FPS、遮罩、智能检测、HDR 模式和麦克风音量控制，以及门铃文本选择和文本实体"}),`
`,(0,r.jsx)(s.li,{children:"智能传感器：检测开关和运动灵敏度"}),`
`,(0,r.jsx)(s.li,{children:`智能门铃：每个配对门铃的响铃音量
:::`}),`
`]}),(0,r.jsxs)(s.p,{children:["下表显示了每种设备类型在各连接模式下提供的功能。详情请参阅",(0,r.jsx)(s.a,{href:"#connection-modes",children:"连接模式"}),"。"]}),`



























































`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"设备类型"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"仅 API 密钥"}),(0,r.jsx)(s.th,{style:{textAlign:"center"},children:"有本地用户"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"摄像头"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（视频流、快照、开关、数字、选择、二进制传感器、事件、媒体播放器）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"泛光灯"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（灯、开关、数字、选择、传感器、二进制传感器）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"智能传感器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（开关、数字、传感器、二进制传感器、事件）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"查看器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"—"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"智能门铃"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（每个摄像头的响铃音量）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"继电器"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"警笛"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"钥匙扣"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"警报中心"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:"NVR"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅（仅警报管理器）"}),(0,r.jsx)(s.td,{style:{textAlign:"center"},children:"✅"})]})]})]}),(0,r.jsxs)(s.h3,{id:"unifi-protect-摄像头",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-摄像头",children:"#"}),"UniFi Protect 摄像头"]}),(0,r.jsxs)(s.p,{children:[`:::note
`,(0,r.jsx)(s.strong,{children:"智能检测"}),"：智能检测取决于摄像头。Home Assistant 会为您的摄像头在 UniFi Protect 中报告为受支持的检测类型创建检测实体。"]})]}),`
`,(0,r.jsx)(s.p,{children:"每台 UniFi Protect 摄像头都会在 Home Assistant 中创建一个设备，包含以下内容："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"摄像头"}),` - 每个活动的 RTSPS 画质对应一个摄像头实体（最多四个：高、中、低和包裹）。默认仅启用最高画质的视频流。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果您的摄像头是 G4 Doorbell Pro，则会为包裹摄像头添加一个额外的摄像头实体。包裹摄像头的帧率非常低，因此其实时画面可能会不流畅，但其工作方式与其他视频流相同。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"媒体播放器"})," - 如果您的摄像头带有扬声器，您将获得一个媒体播放器实体，允许您向摄像头的扬声器播放音频。任何 FFmpeg 可播放的音频文件 URI 都可以播放到您的扬声器，包括通过 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/tts/index.html#action-say",children:"TTS Say 动作"}),"。使用 ",(0,r.jsx)(s.strong,{children:"仅 API 密钥"})," 时，您可以播放音频，但无法更改扬声器音量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"隐私模式"})," - 如果您的摄像头支持隐私遮罩，将有一个配置开关用于切换“隐私模式”，该模式会禁用录制、麦克风，并在整个摄像头上覆盖黑色隐私区域。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器"}),` - 传感器包括“是否黑暗”、“检测到运动”以及检测到的物体传感器（如果摄像头支持智能检测）。无线摄像头还会获得一个 Wi-Fi 信号强度传感器。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["摄像头支持的每种智能检测对应一个检测到的物体传感器，另有一个组合传感器用于检测_任意_物体是否被检测到。包裹检测是例外：它作为事件实体公开（参见",(0,r.jsx)(s.strong,{children:"事件"}),"），而不是二进制传感器。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件"})," - 摄像头会公开瞬时运动和受支持的智能检测的事件实体。智能检测事件实体包含原始的 Protect ",(0,r.jsx)(s.code,{children:"event_source"}),"，用于区分区域、越线和徘徊检测。包裹检测作为事件实体（",(0,r.jsx)(s.code,{children:"event.*_package"}),"）提供，而不是二进制传感器，因为 UniFi Protect 将其报告为单个已结束的检测，持续型二进制传感器无法表示。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备配置"}),` - 摄像头会根据其可用功能获得各种配置控件。目前提供的配置控件包括：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"用于宽动态范围、麦克风音量、系统提示音音量、门铃响铃音量、变焦级别、门铃时长和红外自定义照度触发的配置数字"}),`
`,(0,r.jsx)(s.li,{children:"用于遮罩信息、智能检测类型、状态灯、高 FPS 模式、系统提示音、彩色夜视和运动检测的配置开关"}),`
`,(0,r.jsx)(s.li,{children:"用于录制模式、红外模式、门铃类型和 HDR 模式（自动、始终开启、始终关闭）的配置选择"}),`
`,(0,r.jsx)(s.li,{children:"用于门铃 LCD 屏幕的配置文本和选择，可设置自定义消息或使用预定义消息"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"})," - 每个摄像头设备都会添加一个",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"的按钮。该按钮可让您重启摄像头设备。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"ptz-摄像头",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ptz-摄像头",children:"#"}),"PTZ 摄像头"]}),`
`,(0,r.jsxs)(s.p,{children:["如果您的摄像头支持 ",(0,r.jsx)(s.abbr,{title:"pan, tilt, and zoom",children:"PTZ"}),"（平移、倾斜和变焦），则可以使用以下额外的实体和功能："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"PTZ 巡逻"})," - 一个选择实体，可让您启动或停止在 UniFi Protect 中配置的巡逻。状态反映当前活动的巡逻。选择 ",(0,r.jsx)(s.strong,{children:"Stopped"})," 可停止当前巡逻。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"PTZ 预设位"})," - 使用 ",(0,r.jsx)(s.a,{href:"#action-ptz-go-to-preset",children:"PTZ 转到预设位动作"}),"（",(0,r.jsx)(s.code,{children:"unifiprotect.ptz_goto_preset"}),"）将您的 PTZ 摄像头移动到已保存的预设位置，包括初始位置。必须先在 UniFi Protect 应用程序中配置预设位。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"人员追踪"})," - 一个用于开启或关闭自动人员追踪的开关。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-泛光灯",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-泛光灯",children:"#"}),"UniFi Protect 泛光灯"]}),`
`,(0,r.jsx)(s.p,{children:"每个 UniFi Protect 泛光灯都会在 Home Assistant 中创建一个设备，包含以下内容："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"灯"})," - 每个泛光灯设备都会添加一个灯实体。该灯实体可让您控制灯的开关，以及调节泛光灯的亮度。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器"})," - 为泛光灯设备提供的数据提供传感器。传感器包括“Is Dark”（是否黑暗）和“Motion Detected”（检测到移动）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备配置"})," - 泛光灯将获得以下配置控件：PIR 移动灵敏度、检测到移动后的自动关闭时长、状态灯开关，以及用于设置灯何时点亮的灯光模式选择器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"})," - 每个泛光灯设备都会添加一个默认禁用的按钮。该按钮可让您重启泛光灯设备。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-智能传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-智能传感器",children:"#"}),"UniFi Protect 智能传感器"]}),`
`,(0,r.jsx)(s.p,{children:"UniFi Protect 智能传感器与普通传感器有些不同。它是一种多传感器，可以充当门磁传感器（门/窗）、移动探测器、光照度探测器、湿度传感器、温度传感器、警报声传感器和/或漏水探测器。每个传感器功能都可以动态启用或禁用。已禁用的传感器将被标记为“不可用”。"}),`
`,(0,r.jsx)(s.p,{children:"UniFi Protect 会报告每个传感器的能力，并且仅为设备实际支持的功能创建实体。这样可以正确支持较新的传感器型号：例如，门磁传感器（USL Entry）会获得门磁和防拆实体，环境传感器（USL Environmental）会获得温度、湿度、光照度和漏水实体，玻璃破碎传感器（USL GlassBreak）会获得移动和防拆实体。"}),`
`,(0,r.jsx)(s.p,{children:"UP Air Quality 会作为一个设备列出，但 UniFi Protect 不会报告它的任何传感器能力，因此它只有电池和常规设备实体。"}),`
`,(0,r.jsxs)(s.p,{children:["USL GlassBreak 可以通过声学方式检测移动和玻璃破碎，但目前仅支持其移动检测功能。公开 API 中包含玻璃破碎的设置，但没有可读取的能力或状态，因此无法据此构建实体。要对玻璃破碎做出响应，请在 UniFi Protect 报警管理器中进行配置。采用传感器会将报警管理器切换到 ",(0,r.jsx)(s.em,{children:"Global"})," 模式。有关每种模式下会获得哪些报警实体，请参阅 ",(0,r.jsx)(s.a,{href:"#nvr",children:"NVR"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"传感器"}),` - 智能传感器设备的每个主要功能都会提供一个传感器。有些传感器取决于您在 UniFi Protect 应用中设置的安装类型：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"门磁"})," - 如果安装类型设置为“Door”（门）、“Window”（窗）或“Garage”（车库），则会提供门磁传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"移动检测"})," - 如果安装类型未设置为“Leak”（漏水）且移动检测已启用，则会提供移动检测传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"光照度"})," - 如果安装类型未设置为“Leak”（漏水）且光照传感器已启用，则会提供光照度传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"湿度"})," - 如果安装类型未设置为“Leak”（漏水）且湿度传感器已启用，则会提供湿度传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"温度"})," - 如果安装类型未设置为“Leak”（漏水）且温度传感器已启用，则会提供温度传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"警报声"})," - 如果安装类型未设置为“Leak”（漏水）且警报声传感器已启用，则会提供警报传感器。警报声传感器可以具有“none”、“smoke”和“co”等值。随着 UniFi Protect 增加对更多警报类型的检测支持，可能会自动添加更多值。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"漏水"})," - 如果安装类型设置为“Leak”（漏水），或者传感器支持漏水检测且漏水检测已启用，则会提供水浸传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"防拆"})," - 用于检测篡改的二进制传感器。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件"})," - 烟雾探测器（如 USL Smoke）会获得一个",(0,r.jsx)(s.strong,{children:"警报"}),"和一个",(0,r.jsx)(s.strong,{children:"维护"}),"事件实体。请参阅 ",(0,r.jsx)(s.a,{href:"#smoke-detector-alarm-event",children:"烟雾探测器警报事件"})," 和 ",(0,r.jsx)(s.a,{href:"#smoke-detector-maintenance-event",children:"烟雾探测器维护事件"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备配置"})," - 智能传感器将获得状态灯的配置控件，以及用于启用/禁用所有主要传感器的控件。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"})," - 一个用于清除防拆状态的按钮，以及一个默认禁用的用于重启设备的按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"防拆传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#防拆传感器",children:"#"}),"防拆传感器"]}),`
`,(0,r.jsx)(s.p,{children:"防拆传感器一旦被触发，将保持活动状态，直到手动清除。可以使用一个按钮实体来清除防拆状态。"}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-查看器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-查看器",children:"#"}),"UniFi Protect 查看器"]}),`
`,(0,r.jsx)(s.p,{children:"每个 UniFi Protect 查看器都会在 Home Assistant 中创建一个设备，包含以下内容："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Liveview 选择器"})," - 每个查看器设备都会添加一个选择控件，允许您选择查看器上显示的实时视图。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"})," - 每个查看器设备都会添加一个默认禁用的按钮。该按钮可让您重启查看器设备。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-智能门铃扬声器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-智能门铃扬声器",children:"#"}),"UniFi Protect 智能门铃扬声器"]}),`
`,(0,r.jsx)(s.p,{children:"每个 UniFi Protect 智能门铃扬声器都会在 Home Assistant 中创建一个设备，包含以下内容："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"})," - 每个智能门铃扬声器设备都有一个用于手动触发铃声的按钮。此外，还会添加一个默认禁用的按钮，用于重启智能门铃扬声器设备。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"设备配置"})," - 智能门铃扬声器将获得一个用于调节铃声响度的音量滑块，以及一个显示上次铃声响起时间的传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"门铃音量"})," - 每个与门铃扬声器配对的门铃都有一个门铃音量滑块。它在",(0,r.jsx)(s.strong,{children:"仅 API 密钥"}),"连接模式下也可使用。门铃扬声器自身的音量滑块和按钮需要本地用户。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-继电器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-继电器",children:"#"}),"UniFi Protect 继电器"]}),`
`,(0,r.jsxs)(s.p,{children:["每个 UniFi Protect 继电器都会作为单独的设备添加到 Home Assistant 中，并链接到 ",(0,r.jsx)(s.abbr,{title:"Network Video Recorder",children:"NVR"}),"。请参阅",(0,r.jsx)(s.a,{href:"#public-api-features",children:"公开 API 功能"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"开关"}),"：每个继电器输出通道都会添加一个开关实体，用于打开或关闭输出。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"二进制传感器"}),"：每个继电器输入通道都会添加一个通用二进制传感器实体。其名称使用在 UniFi Protect 中配置的输入名称，其状态反映 UniFi Protect 报告的逻辑输入状态。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-警笛",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-警笛",children:"#"}),"UniFi Protect 警笛"]}),`
`,(0,r.jsxs)(s.p,{children:["每个 UniFi Protect 警笛都会作为单独的设备添加到 Home Assistant 中，并链接到 ",(0,r.jsx)(s.abbr,{title:"Network Video Recorder",children:"NVR"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"警笛"}),"：用于触发和停止警笛的警笛实体。您还可以在触发前设置音量级别和持续时间。默认持续时间为 5 秒。不支持无限期运行警笛。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-钥匙扣",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-钥匙扣",children:"#"}),"UniFi Protect 钥匙扣"]}),`
`,(0,r.jsxs)(s.p,{children:["每个 UniFi Protect 钥匙扣（USL-FOB）都会作为单独的设备添加到 Home Assistant 中，并链接到 NVR。请参阅",(0,r.jsx)(s.a,{href:"#public-api-features",children:"公开 API 功能"}),"。"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"按钮"}),"：一个事件实体，当按下钥匙扣上的按钮时触发。按下的按钮会作为事件类型报告。请参阅",(0,r.jsx)(s.a,{href:"#key-fob-button-event",children:"钥匙扣按钮事件"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电池"}),"：显示剩余电池百分比的诊断传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"电池电量低"}),"：当钥匙扣报告电池电量低时打开的诊断二进制传感器。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"信号强度"}),"：显示钥匙扣信号强度（dBm）的诊断传感器。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"信号质量"}),"：显示钥匙扣信号质量（百分比）的诊断传感器。默认禁用。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"状态"}),"：报告钥匙扣在线状态（",(0,r.jsx)(s.em,{children:"Online"}),"、",(0,r.jsx)(s.em,{children:"Recently seen"}),"、",(0,r.jsx)(s.em,{children:"No recent heartbeat"})," 或 ",(0,r.jsx)(s.em,{children:"Device lost"}),"）的诊断传感器。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"unifi-protect-报警集线器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#unifi-protect-报警集线器",children:"#"}),"UniFi Protect 报警集线器"]}),`
`,(0,r.jsxs)(s.p,{children:["每个 UniFi Protect 报警集线器都会作为单独的设备添加到 Home Assistant 中，并链接到 NVR。请参阅",(0,r.jsx)(s.a,{href:"#public-api-features",children:"公开 API 功能"}),"。"]}),`
`,(0,r.jsx)(s.p,{children:"UniFi Protect 将报警集线器上发生的事情报告为事件。因此，报警集线器拥有的是报告某事发生的事件实体，而不是具有状态的实体。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"输入"}),"：每个已启用的输入都有一个事件实体。其名称使用在 UniFi Protect 中配置的输入名称，或 ",(0,r.jsx)(s.em,{children:"Input"})," 加上其端子编号。紧急输入没有自己的实体，其事件会到达报警集线器实体上。请参阅",(0,r.jsx)(s.a,{href:"#alarm-hub-input-event",children:"报警集线器输入事件"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"报警集线器"}),"：以报警集线器命名的事件实体，用于集线器本身的事件，例如盖子被打开、备用电池电量低或继电器被切换。请参阅",(0,r.jsx)(s.a,{href:"#alarm-hub-event",children:"报警集线器事件"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在 UniFi Protect 中启用、禁用或重命名的输入会在重新加载集成时被获取。在此之前，新启用的输入的事件会到达报警集线器实体上。"}),`
`,(0,r.jsxs)(s.h3,{id:"nvr",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nvr",children:"#"}),"NVR"]}),`
`,(0,r.jsxs)(s.p,{children:["您的主 UniFi Protect ",(0,r.jsx)(s.abbr,{title:"Network Video Recorder",children:"NVR"})," 设备还会获得多个实体，可用于跟踪和控制您的 UniFi Protect 系统："]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"报警管理器"}),"：一个报警控制面板实体，用于布防和撤防 NVR 报警管理器。它使用当前选定的报警配置文件进行布防，并始终报告通用的 ",(0,r.jsx)(s.em,{children:"armed away"}),"（离家布防）状态。当前活动配置文件的名称由",(0,r.jsx)(s.strong,{children:"报警配置文件"}),"实体显示。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"报警配置文件"}),"：一个选择实体，可让您在 UniFi Protect 中配置的报警配置文件之间切换。其状态反映当前活动的报警配置文件。只有在报警撤防状态下才能更改配置文件。要在布防状态下切换配置文件，请先撤防，选择新配置文件，然后重新布防。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"布防配置文件"}),"：全局报警管理器的每个布防配置文件都有一个报警控制面板实体，以配置文件命名。您可以单独布防和撤防每个配置文件。该实体在退出延迟期间显示 ",(0,r.jsx)(s.em,{children:"arming"}),"（布防中），在进入延迟期间显示 ",(0,r.jsx)(s.em,{children:"pending"}),"（待定），在报警被触发时显示 ",(0,r.jsx)(s.em,{children:"triggered"}),"（已触发）。在 UniFi OS 中添加的布防配置文件会自动添加到 Home Assistant 中。当 Home Assistant 没有来自 UniFi Protect 的最新布防配置文件列表时，这些实体将不可用。已删除的配置文件会在列表更新后移除。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"磁盘健康"}),"：安装在您的 ",(0,r.jsx)(s.abbr,{title:"Network Video Recorder",children:"NVR"})," 中的每个磁盘都会有一个磁盘健康传感器。这些是简单的正常/故障传感器，且不保证其顺序与 UniFi OS 中的顺序一致。磁盘型号作为状态属性提供，以帮助将传感器映射到磁盘。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"存储传感器"}),"：用于存储利用率、录制容量以及磁盘上视频分布情况的传感器。"]}),`
`]}),`
`,(0,r.jsxs)(l.P,{type:"important",title:"Important",children:[(0,r.jsx)(s.p,{children:`
您获得的报警实体取决于 UniFi Protect 报警管理器的模式：`}),(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.em,{children:"Local"})," 模式下，您会获得",(0,r.jsx)(s.strong,{children:"报警管理器"}),"和",(0,r.jsx)(s.strong,{children:"报警配置文件"}),"实体。"]}),`
`,(0,r.jsxs)(s.li,{children:["在 ",(0,r.jsx)(s.em,{children:"Global"})," 模式下，每个布防配置文件都会有一个报警控制面板实体。这需要 UniFi Protect 7.4 或更高版本。在较早版本上，",(0,r.jsx)(s.em,{children:"Global"})," 模式下无法从 Home Assistant 控制报警。"]}),`
`]}),(0,r.jsxs)(s.p,{children:["当您采用传感器、继电器、钥匙扣或报警集线器时，UniFi Protect 会自动将报警管理器切换到 ",(0,r.jsx)(s.em,{children:"Global"}),` 模式。
模式更改时，Home Assistant 会替换报警实体。
请更新使用它们的自动化和仪表盘。`]})]}),`
`,(0,r.jsxs)(s.h2,{id:"媒体源",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体源",children:"#"}),"媒体源"]}),`
`,(0,r.jsx)(s.p,{children:"为您的 UniFi Protect 摄像头提供了媒体源，以便您可以获取视频片段和事件缩略图。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
媒体源需要本地用户。使用`,(0,r.jsx)(s.strong,{children:"仅 API 密钥"}),"设置的条目不提供媒体源。请参阅",(0,r.jsx)(s.a,{href:"#connection-modes",children:"连接模式"}),"。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"媒体浏览器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体浏览器",children:"#"}),"媒体浏览器"]}),`
`,(0,r.jsx)(s.p,{children:"媒体源分为 5 个文件夹/层级："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"NVR 控制台选择器 - 仅在您拥有多个 Protect NVR 控制台时出现。允许您选择要查看其事件的 NVR 控制台。"}),`
`,(0,r.jsx)(s.li,{children:"摄像头选择器 - 让您选择所有摄像头或特定摄像头来查看其事件。"}),`
`,(0,r.jsx)(s.li,{children:"事件选择器 - 让您选择所有事件或特定事件类型来查看。"}),`
`,(0,r.jsxs)(s.li,{children:[`时间选择器 - 按给定时间范围筛选事件：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"最近 24 小时"}),`
`,(0,r.jsx)(s.li,{children:"最近 7 天"}),`
`,(0,r.jsx)(s.li,{children:"最近 30 天"}),`
`,(0,r.jsx)(s.li,{children:"按自开始录制以来的月份 - 选择一个月份后，您可以查看整月或特定日期"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"事件选择器 - 让您选择要播放的特定事件"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"由于媒体浏览器没有任何分页或筛选功能，所有事件都必须加载到内存中。因此，一次加载的事件数量默认截断为 10,000 个。如果事件数量被截断，将显示为“10000 (TRUNCATED)”。您可以使用配置条目选项来提高或降低可加载事件数量的限制。"}),`
`,(0,r.jsxs)(s.h3,{id:"媒体标识符",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体标识符",children:"#"}),"媒体标识符"]}),`
`,(0,r.jsx)(s.p,{children:"以下是解析媒体所接受的标识符。由于事件不一定映射到任何 Home Assistant 实体，所有 ID 均指 UniFi Protect 的 ID，而非 Home Assistant 的 ID。"}),`

















`,(0,r.jsxs)(s.table,{children:[(0,r.jsx)(s.thead,{children:(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.th,{children:"标识符格式"}),(0,r.jsx)(s.th,{children:"描述"})]})}),(0,r.jsxs)(s.tbody,{children:[(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{nvr_id}:event:{event_id}"})}),(0,r.jsx)(s.td,{children:"特定事件的 MP4 视频片段。"})]}),(0,r.jsxs)(s.tr,{children:[(0,r.jsx)(s.td,{children:(0,r.jsx)(s.code,{children:"{nvr_id}:eventthumb:{event_id}"})}),(0,r.jsx)(s.td,{children:"特定事件的 JPEG 缩略图。"})]})]})]}),`
`,(0,r.jsxs)(s.h2,{id:"动作列表",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(s.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(s.h2,{id:"视图",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视图",children:"#"}),"视图"]}),`
`,(0,r.jsx)(s.p,{children:"该集成提供了四个代理视图，用于代理来自 Home Assistant 实例的媒体内容，使您可以在 Home Assistant 的上下文中访问缩略图和视频片段，而无需暴露您的 UniFi Protect NVR 控制台。与媒体标识符一样，所有 ID 都是 UniFi Protect 的 ID，因为根据您对集成的配置方式，它们可能不会映射到特定的 Home Assistant 实体。"}),`
`,(0,r.jsxs)(s.p,{children:["这些 URL 需要身份验证。它们可用于发送到 ",(0,r.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/notifications/notification-attachments",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion 应用"}),"的通知中，该应用会使用自己的登录信息加载它们；也可用于对 Home Assistant URL 进行签名的集成，例如使用 ",(0,r.jsx)(s.code,{children:"media_player.play_media"})," 播放它们的",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/media_player/index.html",children:"媒体播放器"}),"。未经身份验证下载文件的服务无法加载它们。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
这些代理视图需要本地用户。使用`,(0,r.jsx)(s.strong,{children:"仅 API 密钥"}),"设置的条目无法使用。请参阅",(0,r.jsx)(s.a,{href:"#connection-modes",children:"连接模式"}),"。"]})}),`
`,(0,r.jsx)(s.p,{children:"四个代理 API 端点的 URL："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.code,{children:"/api/unifiprotect/thumbnail/{nvr_id}/{event_id}"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"代理来自 UniFi Protect 的 JPEG 事件缩略图。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.code,{children:"/api/unifiprotect/video/{nvr_id}/{event_id}"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"代理来自 UniFi Protect 的特定事件的 MP4 视频片段。要获取视频，事件必须已结束。如果事件仍在进行中，请使用下面定义的摄像头端点。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.code,{children:"/api/unifiprotect/snapshot/{nvr_id}/{camera_id}/{timestamp}"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["代理来自 UniFi Protect 的特定摄像头在指定时间戳的 JPEG 图像。timestamp 必须采用 ",(0,r.jsx)(s.a,{href:"https://www.iso.org/iso-8601-date-and-time-format.html",rel:"noopener noreferrer",target:"_blank",children:"ISO 8601 格式"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.code,{children:"/api/unifiprotect/video/{nvr_id}/{camera_id}/{start}/{end}"})}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["代理来自 UniFi Protect 的特定摄像头的 MP4 视频片段。start 和 end 必须采用 ",(0,r.jsx)(s.a,{href:"https://www.iso.org/iso-8601-date-and-time-format.html",rel:"noopener noreferrer",target:"_blank",children:"ISO 8601 格式"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"nvr_id"})," 可以是您的 NVR 的 UniFi Protect ID，也可以是您的 UniFi Protect 集成的配置条目 ID。",(0,r.jsx)(s.code,{children:"camera_id"})," 可以是您的摄像头的 UniFi Protect ID，也可以是由 UniFi Protect 集成提供的、可反向映射到 UniFi Protect 摄像头的任意实体的实体 ID（例如，检测到物体传感器的实体 ID）。"]}),`
`,(0,r.jsxs)(s.p,{children:["查找 ",(0,r.jsx)(s.code,{children:"nvr_id"}),"、",(0,r.jsx)(s.code,{children:"camera_id"}),"、",(0,r.jsx)(s.code,{children:"start"})," 和 ",(0,r.jsx)(s.code,{children:"end"})," 时间最简单的方法是在媒体浏览器中查看 UniFi Protect 的某个视频。如果您在新浏览器标签页中打开该视频，您将在 URL 中看到所有这些值。",(0,r.jsx)(s.code,{children:"start"})," 时间接近传感器开始检测移动时事件的 last_changed 时间戳。",(0,r.jsx)(s.code,{children:"end"})," 时间接近传感器停止检测移动时事件的 last_changed 时间戳。同样，要查看图像的 ",(0,r.jsx)(s.code,{children:"event_id"}),"，请前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})})," 并找到传感器开始检测移动时的事件。"]}),`
`,(0,r.jsxs)(s.h3,{id:"带缩略图的通知自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带缩略图的通知自动化示例",children:"#"}),"带缩略图的通知自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"此示例在检测到移动时发送带有摄像头缩略图的通知。短暂的延迟可确保在发送通知之前缩略图已经可用。"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detection with image"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sends a notification with camera snapshot when motion is detected."'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" binary_sensor.g4_instant_motion"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your camera entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" off"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" on"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      seconds"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        image"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% raw %}/api/unifiprotect/thumbnail/{{ config_entry_id(trigger.entity_id) }}/{{ trigger.to_state.attributes.event_id }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"带视频的通知自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#带视频的通知自动化示例",children:"#"}),"带视频的通知自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Security: Camera Motion Notification"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Sends a notification with video upon motion detection."'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"binary_sensor.g5_bullet_motion"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your camera entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "on"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "off"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Motion detected at Camera XXX"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        image"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% raw %}/api/unifiprotect/thumbnail/{{ config_entry_id(trigger.entity_id) }}/{{ trigger.from_state.attributes.event_id }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        video"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {% raw %}/api/unifiprotect/video/{{ config_entry_id(trigger.entity_id) }}/{{ trigger.from_state.attributes.event_id }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"max_exceeded"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" silent"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["在发送通知之前，等待移动传感器从 ",(0,r.jsx)(s.code,{children:"on"})," 变为 ",(0,r.jsx)(s.code,{children:"off"})," 是至关重要的。等待可以确保事件已经结束且视频可以访问；否则，您可能会收到错误而不是视频链接。"]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
iOS 伴侣应用（Companion App）不支持通过本地 URL 附加视频。图片可以使用相对路径，但对于视频附件，您需要使用外部可访问的 URL 或其他传送方式。`})}),`
`,(0,r.jsxs)(s.h2,{id:"事件实体支持",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件实体支持",children:"#"}),"事件实体支持"]}),`
`,(0,r.jsx)(s.p,{children:"UniFi Protect 集成支持由已连接设备触发的各种事件类型。以下是每种受支持事件类型的描述："}),`
`,(0,r.jsxs)(s.h3,{id:"门铃响铃事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#门铃响铃事件",children:"#"}),"门铃响铃事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：门铃"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"ring"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识门铃事件的唯一 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当有人按门铃时会触发此事件。要在响铃时启动自动化，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:"Event received"})," 触发器并指定 ",(0,r.jsx)(s.code,{children:"ring"})," 事件类型。它只对实际响铃做出反应，而不是实体在重启后重新变为可用。",(0,r.jsx)(s.code,{children:"event_id"})," 属性可用于获取相关媒体，例如事件的缩略图。例如，您可以使用 ",(0,r.jsx)(s.code,{children:"event.g4_doorbell_pro_poe_doorbell"})," 在响铃发生时获取缩略图。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"g4-门铃响铃触发自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#g4-门铃响铃触发自动化示例",children:"#"}),"G4 门铃响铃触发自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" G4 Doorbell Ring Triggered Automation"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Automation that triggers when the G4 Doorbell Pro rings"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.received"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.g4_doorbell_pro_poe_doorbell"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your doorbell entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"ring"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Someone is at the door!"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Doorbell Notification"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["Event received 触发器只对实际的 ",(0,r.jsx)(s.code,{children:"ring"})," 事件做出反应。在启动或断电重启的状态恢复期间，实体可能会暂时经过 ",(0,r.jsx)(s.code,{children:"unavailable"})," 状态（例如在 UniFi Protect 重启期间），此时它不会触发。"]}),`
`,(0,r.jsxs)(s.h3,{id:"nfc-卡扫描事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nfc-卡扫描事件",children:"#"}),"NFC 卡扫描事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：NFC"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"scanned"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识 NFC 卡扫描事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"nfc_id"}),"：被扫描 NFC 卡的 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当在兼容设备（例如智能门铃）上扫描 NFC 卡时会触发此事件。它包含诸如被扫描卡的 ",(0,r.jsx)(s.code,{children:"nfc_id"})," 之类的信息。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"g4-门铃-nfc-扫描自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#g4-门铃-nfc-扫描自动化示例",children:"#"}),"G4 门铃 NFC 扫描自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" G4 Doorbell NFC Scanned Automation"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Automation that triggers when a specific NFC card is scanned on the G4"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  Doorbell Pro"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state_changed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.g4_doorbell_pro_poe_nfc"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Replace with your doorbell entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% raw %}{{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.attributes.get('restored', false) and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.state == 'unavailable' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.event_type == 'scanned' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.nfc_id in ['ABCDEF1234', 'OTHER_ALLOWED_ID']"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% raw %}The NFC card with ID {{ trigger.event.data.new_state.attributes.nfc_id }} has been scanned at the doorbell.{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" NFC Scan Notification"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:["您可以通过 ",(0,r.jsx)(s.a,{href:"#action-get-user-keyring-info",children:"Action unifiprotect.get_user_keyring_info"})," 获取 ",(0,r.jsx)(s.code,{children:"nfc_id"}),"。"]}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsx)(s.p,{children:`
在处理 NFC 扫描时，请务必验证扫描到的 ID。未知的 NFC 卡也会触发扫描事件。此外，此事件是使用第三方卡开发的，因为开发者在当时无法获得官方的 UniFi 卡。对于第三方卡，扫描依赖于卡的序列号。虽然这种方法并不罕见，但必须注意，卡的序列号通常不被视为安全标识符，并且可以相对容易地被复制。当设备在 Home Assistant 中变为不可用然后又重新变为可用时，可能会发生重复的事件处理。这种状态变化不是集成的问题，但应当加以考虑，尤其是在设备用于解锁门等动作时。`})}),`
`,(0,r.jsxs)(s.h3,{id:"指纹识别事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#指纹识别事件",children:"#"}),"指纹识别事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：指纹"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"identified"})," 或 ",(0,r.jsx)(s.code,{children:"not_identified"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识指纹事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"ulp_id"}),"：用于标识人员的 ID。如果没有找到匹配的指纹，",(0,r.jsx)(s.code,{children:"ulp_id"})," 将为空，且 ",(0,r.jsx)(s.code,{children:"event_type"})," 将为 ",(0,r.jsx)(s.code,{children:"not_identified"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当兼容设备扫描指纹时会触发此事件。如果指纹被识别，它会提供一个 ",(0,r.jsx)(s.code,{children:"ulp_id"}),"，代表内部用户 ID。如果指纹未被识别，",(0,r.jsx)(s.code,{children:"event_type"})," 将被设置为 ",(0,r.jsx)(s.code,{children:"not_identified"}),"，并且不会提供 ",(0,r.jsx)(s.code,{children:"ulp_id"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:["您可以通过 ",(0,r.jsx)(s.a,{href:"#action-get-user-keyring-info",children:"Action unifiprotect.get_user_keyring_info"})," 获取 ",(0,r.jsx)(s.code,{children:"ulp_id"}),"。"]}),`
`,(0,r.jsxs)(s.h4,{id:"g4-门铃指纹识别自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#g4-门铃指纹识别自动化示例",children:"#"}),"G4 门铃指纹识别自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" G4 Doorbell Fingerprint Identified Automation"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Automation that triggers when a fingerprint is successfully identified on the G4 Doorbell Pro"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state_changed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.g4_doorbell_pro_poe_fingerprint"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your doorbell entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% raw %}{{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.attributes.get('restored', false) and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.state == 'unavailable' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.event_type == 'identified' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         (trigger.event.data.new_state.attributes.ulp_id|default('')) != '' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.ulp_id in ['ALLOWED_ID1', 'ALLOWED_ID2']"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      {% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"raw %"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Fingerprint identified with ID: {{ trigger.event.data.new_state.attributes.ulp_id }}"'}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"{% "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"endraw %"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"}"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Fingerprint Scan Notification"'})]})]})})}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsx)(s.p,{children:`
与 NFC 类似，指纹被识别和未被识别时都会触发事件。然而，与 NFC 不同的是，在实现时，如果指纹未知，事件中不会包含指纹 ID。当设备在 Home Assistant 中变为不可用然后又重新变为可用时，可能会发生重复的事件处理。这种状态变化不是集成的问题，但应当加以考虑，尤其是在设备用于解锁门等动作时。`})}),`
`,(0,r.jsxs)(s.h3,{id:"车辆检测事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆检测事件",children:"#"}),"车辆检测事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：车辆"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"detected"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识车辆检测事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"thumbnail_count"}),"：为此事件接收到的缩略图数量。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"confidence"}),"：检测置信度分数（0-100，可选）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"clock_best_wall"}),"：最佳检测帧的时间戳，采用 ISO 8601 格式（可选）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"license_plate"}),"：检测到的车牌（可选，需要车牌识别功能）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"attributes"}),`：来自 UniFi Protect 的额外检测元数据（可选），包括：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"trackerId"}),"：被检测车辆的内部跟踪 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"vehicleType"}),"：检测到的车辆类型（例如轿车、卡车或公交车）及其置信度分数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"color"}),"：检测到的车辆颜色及其置信度分数。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"zone"}),"：检测到车辆的区域（zone）ID 列表。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当具备智能检测功能的摄像头检测到车辆时会触发此事件。与其他立即触发的事件类型不同，车辆检测使用 3 秒的延迟，以便让最佳的缩略图和车牌识别（LPR）数据到达。该延迟确保 Home Assistant 在触发事件之前接收到具有最高置信度 LPR 数据的缩略图。"]}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"车辆检测的工作原理",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆检测的工作原理",children:"#"}),"车辆检测的工作原理"]}),`
`,(0,r.jsx)(s.p,{children:"车辆检测事件使用延迟触发机制来优化数据质量："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"当检测到车辆时，摄像头开始通过 WebSocket 发送缩略图数据。"}),`
`,(0,r.jsx)(s.li,{children:"启动一个 3 秒的计时器，等待更多缩略图。"}),`
`,(0,r.jsx)(s.li,{children:"如果同一事件有新的缩略图到达，计时器将重置为 3 秒。"}),`
`,(0,r.jsxs)(s.li,{children:[`计时器到期后，事件将根据以下标准以最佳可用缩略图触发：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"车牌检测（最高优先级）"}),`
`,(0,r.jsx)(s.li,{children:"置信度分数（越高越好）"}),`
`,(0,r.jsx)(s.li,{children:"时间戳（最新）"}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"如果在计时器待处理期间开始了新的车辆事件，旧事件将立即触发，然后为新事件启动新的计时器。"}),`
`,(0,r.jsx)(s.li,{children:"在极少数情况下，如果 UniFi Protect 在事件已经触发之后发送了更新的数据，将会触发一个包含新信息的额外事件。"}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"要求",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#要求",children:"#"}),"要求"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["具备智能检测支持的摄像头（",(0,r.jsx)(s.code,{children:"feature_flags.has_smart_detect = true"}),"）"]}),`
`,(0,r.jsx)(s.li,{children:"必须在摄像头上启用车辆检测"}),`
`,(0,r.jsx)(s.li,{children:"车牌识别为可选功能"}),`
`]}),`
`,(0,r.jsxs)(s.h4,{id:"车辆检测自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆检测自动化示例",children:"#"}),"车辆检测自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Vehicle Detected at Driveway"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Automation that triggers when any vehicle is detected"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state_changed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.driveway_camera_vehicle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your camera entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% raw %}{{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.old_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.attributes.get('restored', false) and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.old_state.state != 'unavailable' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.event_type == 'detected'"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% raw %}Vehicle detected{% if trigger.event.data.new_state.attributes.confidence is defined %} with {{ trigger.event.data.new_state.attributes.confidence }}% confidence{% endif %}."})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% if trigger.event.data.new_state.attributes.license_plate is defined %}"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        License plate: {{ trigger.event.data.new_state.attributes.license_plate }}"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% endif %}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Vehicle Detection"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]})]})})}),`
`,(0,r.jsxs)(s.h4,{id:"特定车牌自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#特定车牌自动化示例",children:"#"}),"特定车牌自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Garage Door Open for Known Vehicle"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Opens garage door when a specific license plate is detected"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state_changed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    event_data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.driveway_camera_vehicle"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your camera entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      {% raw %}{{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.old_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         not trigger.event.data.old_state.attributes.get('restored', false) and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.old_state.state != 'unavailable' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.event_type == 'detected' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"         trigger.event.data.new_state.attributes.license_plate in ['ABC123', 'XYZ789']"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"       }}{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.open_cover"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" cover.garage_door"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >-"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {% raw %}Garage door opened for vehicle {{ trigger.event.data.new_state.attributes.license_plate }}.{% endraw %}"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Garage Door Notification"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]})]})})}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsxs)(s.p,{children:[`
即使未检测到车牌，车辆检测事件也会触发。只有当车牌识别成功识别出车牌时，才会出现 `,(0,r.jsx)(s.code,{children:"license_plate"})," 属性。3 秒的延迟确保如果 LPR 数据可用，它将被包含在事件中。"]})}),`
`,(0,r.jsx)(l.P,{type:"warning",title:"Warning",children:(0,r.jsx)(s.p,{children:`
车牌识别可能由多种来源触发，包括显示车牌的图像或印刷材料。在基于车牌检测创建自动化时，请务必谨慎，尤其是对于打开车库门或解锁大门等安全敏感操作。请考虑实施额外的验证方法或基于时间的限制，以防止意外触发。使用风险自负。`})}),`
`,(0,r.jsxs)(s.h3,{id:"移动检测事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移动检测事件",children:"#"}),"移动检测事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：移动检测"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"motion"})]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识移动事件的唯一 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：每当摄像头开始检测到移动时都会触发此事件。它是对摄像头",(0,r.jsx)(s.strong,{children:"移动"}),"传感器的补充，为您提供一个可用于触发自动化的即时事件，并提供一个可用于获取相关媒体的 ",(0,r.jsx)(s.code,{children:"event_id"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"智能检测事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能检测事件",children:"#"}),"智能检测事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：智能检测"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：检测到的对象类型，例如 ",(0,r.jsx)(s.code,{children:"person"}),"、",(0,r.jsx)(s.code,{children:"vehicle"}),"、",(0,r.jsx)(s.code,{children:"animal"}),"、",(0,r.jsx)(s.code,{children:"package"}),"、",(0,r.jsx)(s.code,{children:"license_plate"}),"、",(0,r.jsx)(s.code,{children:"face"}),"、",(0,r.jsx)(s.code,{children:"car"})," 或 ",(0,r.jsx)(s.code,{children:"pet"}),"。随着 UniFi Protect 增加对新类型的支持，新类型会自动呈现。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_source"}),"：原始的 Protect 事件类型：",(0,r.jsx)(s.code,{children:"smartDetectZone"}),"、",(0,r.jsx)(s.code,{children:"smartDetectLine"})," 或 ",(0,r.jsx)(s.code,{children:"smartDetectLoiterZone"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识检测事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"smart_detect_types"}),"：事件期间检测到的全部对象类型集合。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：智能检测摄像头检测到的每种对象类型和事件来源都会触发此事件，包括没有自己传感器的类型。每个对象和来源的组合在事件的生命周期（开始、更新和结束）内只触发一次，因此即使 UniFi Protect 只在事件进行到一半时才报告某个类型，它也能可靠地呈现。"]}),`
`]}),`
`,(0,r.jsxs)(l.P,{type:"note",title:"Note",children:[(0,r.jsxs)(s.p,{children:[`
这是一项行为变更。当 Protect 发出重叠的来源时，未过滤 `,(0,r.jsx)(s.code,{children:"event_source"})," 的现有自动化可能会针对同一个 ",(0,r.jsx)(s.code,{children:"event_id"})," 和对象类型运行多次。只应对越线检测做出反应的自动化必须过滤 ",(0,r.jsx)(s.code,{children:"smartDetectLine"}),"。"]}),(0,r.jsxs)(s.p,{children:["Package 事件实体暴露相同的 ",(0,r.jsx)(s.code,{children:"event_source"})," 属性，同样可能针对每个不同的来源各触发一次。"]}),(0,r.jsx)(s.p,{children:"越线事件数据不会标识越过的是哪条已配置的线以及越线方向。因此，Home Assistant 可以区分越线检测与区域（zone）检测和徘徊检测，但无法提供线的名称、线 ID 或方向。"}),(0,r.jsxs)(s.p,{children:["智能检测事件报告的是检测到了_哪种_类型，而不是其背后更丰富的识别元数据。UniFi Protect 公共 API 目前不在此事件上公开诸如识别出的车牌文本、车辆颜色和类型或检测置信度等详细信息。对于识别出的车牌和车辆属性，请使用专门的 ",(0,r.jsx)(s.a,{href:"#vehicle-detection-event",children:"车辆检测事件"}),"，它仍然从私有 API 获取这些数据。"]})]}),`
`,(0,r.jsxs)(s.h4,{id:"智能检测自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#智能检测自动化示例",children:"#"}),"智能检测自动化示例"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Person detected notification"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  description: "Automation that triggers when a person is detected"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: event"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_type: state_changed"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      event_data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: event.driveway_camera_smart_detection # Replace with your camera entity"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: template"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      value_template: >"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        {{"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          trigger.event.data.old_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          not trigger.event.data.old_state.attributes.get('restored', false) and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          trigger.event.data.old_state.state != 'unavailable' and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          trigger.event.data.new_state is not none and"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          trigger.event.data.new_state.attributes.event_type == 'person'"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        }}"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile_app_your_device # Replace with your notification target"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "A person was detected."'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Smart detection"'})})]})})}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"声音检测事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#声音检测事件",children:"#"}),"声音检测事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：声音检测"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：检测到的声音类型，例如 ",(0,r.jsx)(s.code,{children:"smoke"}),"、",(0,r.jsx)(s.code,{children:"co"}),"、",(0,r.jsx)(s.code,{children:"siren"}),"、",(0,r.jsx)(s.code,{children:"baby_cry"}),"、",(0,r.jsx)(s.code,{children:"speaking"}),"、",(0,r.jsx)(s.code,{children:"bark"}),"、",(0,r.jsx)(s.code,{children:"car_alarm"}),"、",(0,r.jsx)(s.code,{children:"car_horn"})," 或 ",(0,r.jsx)(s.code,{children:"glass_break"}),"。随着 UniFi Protect 增加对新类型的支持，新类型会自动呈现。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识检测事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"smart_detect_types"}),"：事件期间检测到的全部声音类型集合。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：具备音频检测功能的摄像头检测到的每种声音都会触发此事件。与智能检测一样，每种类型在事件的生命周期内只触发一次，因此即使 UniFi Protect 只在事件进行到一半时才报告音频警报，它也能可靠地呈现。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"钥匙扣按钮事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#钥匙扣按钮事件",children:"#"}),"钥匙扣按钮事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：按钮"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：被按下的按钮，为 ",(0,r.jsx)(s.code,{children:"arm"}),"、",(0,r.jsx)(s.code,{children:"disarm"}),"、",(0,r.jsx)(s.code,{children:"night"}),"、",(0,r.jsx)(s.code,{children:"panic"}),"、",(0,r.jsx)(s.code,{children:"function"}),"、",(0,r.jsx)(s.code,{children:"left"}),"、",(0,r.jsx)(s.code,{children:"right"}),"、",(0,r.jsx)(s.code,{children:"input1"}),"、",(0,r.jsx)(s.code,{children:"input2"})," 或 ",(0,r.jsx)(s.code,{children:"alarm_hub_button"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识按钮按下事件的唯一 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当按下 UniFi Protect 钥匙扣（USL-FOB）上的按钮时会触发此事件。每个钥匙扣都有一个",(0,r.jsx)(s.strong,{children:"按钮"}),"实体，被按下的按钮会作为事件类型报告。"]}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
钥匙扣不会报告它实际拥有哪些按钮，因此每个钥匙扣都会暴露上面完整的按钮类型列表。只有您的钥匙扣实际拥有的按钮才能触发。`})}),`
`,(0,r.jsxs)(s.h4,{id:"钥匙扣紧急按钮自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#钥匙扣紧急按钮自动化示例",children:"#"}),"钥匙扣紧急按钮自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Key Fob Panic Button Automation"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Automation that triggers when the panic button on a key fob is pressed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"event.front_door_fob_button"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your key fob entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    not_from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"unavailable"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.front_door_fob_button"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your key fob entity"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    attribute"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event_type"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "panic"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # Replace with your notification target"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Panic button pressed on the key fob!"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Key Fob Alert"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" single"})]})]})})}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"not_from"})," 选项可防止自动化在启动或断电重启的状态恢复期间运行，此时实体会暂时脱离 ",(0,r.jsx)(s.code,{children:"unavailable"})," 状态。"]}),`
`,(0,r.jsxs)(s.h3,{id:"报警主机输入事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机输入事件",children:"#"}),"报警主机输入事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：在 UniFi Protect 中配置的输入名称，或 ",(0,r.jsx)(s.em,{children:"Input"})," 加上其端子的编号。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"motion"}),"、",(0,r.jsx)(s.code,{children:"entry_opened"}),"、",(0,r.jsx)(s.code,{children:"entry_closed"}),"、",(0,r.jsx)(s.code,{children:"smoke"}),"、",(0,r.jsx)(s.code,{children:"glass_break"}),"、",(0,r.jsx)(s.code,{children:"button_press"})," 或 ",(0,r.jsx)(s.code,{children:"tamper"})," 之一。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：用于标识事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"status"}),"：UniFi Protect 随事件报告的状态，例如 ",(0,r.jsx)(s.code,{children:"alarm"}),"、表示入口输入关闭的 ",(0,r.jsx)(s.code,{children:"normal"}),"，或表示线路被篡改的 ",(0,r.jsx)(s.code,{children:"short"})," 和 ",(0,r.jsx)(s.code,{children:"cut"}),"。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当 UniFi Protect 报警主机（Alarm Hub）的某个输入报告某些内容时会触发此事件。事件类型遵循在 UniFi Protect 中设置的输入类型。没有设置类型的输入会报告 ",(0,r.jsx)(s.code,{children:"motion"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"每个事件都是一次性通知，而不是状态。入口输入会同时报告打开和关闭。对于其他输入类型，事件在输入触发时触发。当它恢复正常时不会有事件。"}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(s.p,{children:`
输入的类型可以在 UniFi Protect 中更改，因此每个输入都会暴露上面完整的事件类型列表。在 UniFi Protect 中启用、禁用或重命名输入后，请重新加载集成。`})}),`
`,(0,r.jsxs)(s.p,{children:["要在自动化中对报警主机事件做出反应，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/triggers/event.received/index.html",children:(0,r.jsx)(s.strong,{children:"Event received"})})," 触发器并选择您想要的事件类型。"]}),`
`,(0,r.jsxs)(s.h4,{id:"报警主机入口自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机入口自动化示例",children:"#"}),"报警主机入口自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alarm Hub front door opened"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Send a notification when the front door contact opens"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.received"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Replace with your Alarm Hub input entity"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.alarm_hub_front_door"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" entry_opened"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Replace with your notification target"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_your_device"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      message"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "The front door was opened."'})]})]})})}),`
`,(0,r.jsxs)(s.h4,{id:"报警主机移动灯光自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机移动灯光自动化示例",children:"#"}),"报警主机移动灯光自动化示例"]}),`
`,(0,r.jsxs)(s.p,{children:["移动输入会报告移动，但不会报告移动何时结束。使用 ",(0,r.jsx)(s.code,{children:"mode: restart"}),"，每个移动事件都会重新开始延迟计时，因此灯光会在最后一个移动事件 2 分钟后关闭。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Alarm Hub hallway light"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Turn on the hallway light when the motion detector triggers"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.received"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"      # Replace with your Alarm Hub input entity"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.alarm_hub_hallway"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" motion"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.hallway"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"delay"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      minutes"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 2"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_off"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.hallway"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"mode"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" restart"})]})]})})}),`
`,(0,r.jsxs)(s.h4,{id:"报警主机门状态示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机门状态示例",children:"#"}),"报警主机门状态示例"]}),`
`,(0,r.jsxs)(s.p,{children:["要查看门是打开还是关闭，您可以从入口事件创建一个二进制传感器。将此添加到您的 ",(0,r.jsx)(s.code,{children:"configuration.yaml"})," 文件中。该二进制传感器在 Home Assistant 重启后会保持其状态，并随下一个入口事件更新。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.received"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"          # Replace with your Alarm Hub input entity"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.alarm_hub_front_door"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        options"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          event_type"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"entry_opened"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"            - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"entry_closed"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    binary_sensor"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Front door"'})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        device_class"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" door"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ trigger.to_state.attributes.event_type == 'entry_opened' }}"})})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"报警主机事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#报警主机事件",children:"#"}),"报警主机事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：报警主机的名称。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：以下之一：",(0,r.jsx)(s.code,{children:"device_tamper"}),"（外壳被打开）、",(0,r.jsx)(s.code,{children:"battery_low"}),"、",(0,r.jsx)(s.code,{children:"battery_connected"}),"（备用电池被接入或断开）或 ",(0,r.jsx)(s.code,{children:"relay_switched"}),"。没有自己实体的输入（例如紧急输入）的事件使用上面列出的输入事件类型。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：标识该事件的唯一 ID。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"status"}),"：UniFi Protect 随事件报告的状态（如果有）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"input"}),"：事件所属输入的端子编号（如果有）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当报警主机自身报告某些内容，或没有自己实体的输入触发时，会触发此事件。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"外壳重新合上时不会有事件。UniFi Protect 会保留防拆警报，直到在 UniFi Protect 中清除为止。"}),`
`,(0,r.jsxs)(s.h3,{id:"烟雾报警器报警事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#烟雾报警器报警事件",children:"#"}),"烟雾报警器报警事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：Alarm"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：",(0,r.jsx)(s.code,{children:"smoke"})," 或 ",(0,r.jsx)(s.code,{children:"co"}),"（一氧化碳）。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：标识该报警的唯一 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当 UniFi Protect 烟雾报警器报告烟雾或一氧化碳报警时，会触发此事件。它在报警开始时触发。报警停止时不会有单独的事件。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"UP Sense 也会获得这些实体，因为 UniFi Protect 为它报告了烟雾支持。"}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(s.p,{children:`
无论 Home Assistant 是否在运行，探测器都会发出自己的警报声。请将此事件用于额外的动作，例如开灯或发送通知。Home Assistant 仅在连接到 UniFi Protect 时才会接收报警。在断连期间开始的报警可能会延迟报告、在报警结束时报告，或者完全不报告。如果 Home Assistant 在报警响起期间重启，该事件可能会在报警结束时再次触发。`})}),`
`,(0,r.jsxs)(s.h4,{id:"烟雾报警自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#烟雾报警自动化示例",children:"#"}),"烟雾报警自动化示例"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Smoke Alarm Lights"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"description"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Turn on all lights when a smoke detector reports an alarm"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Replace with your smoke detector entity"})}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.kitchen_smoke_detector_alarm"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    not_from"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"unavailable"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    not_to"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"unavailable"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:"unknown"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"actions"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" all"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      brightness_pct"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]})]})})}),`
`,(0,r.jsxs)(s.h3,{id:"烟雾报警器维护事件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#烟雾报警器维护事件",children:"#"}),"烟雾报警器维护事件"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件名称"}),"：Maintenance"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"事件属性"}),`：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_type"}),"：以下之一：",(0,r.jsx)(s.code,{children:"self_test"}),"（运行了自检）、",(0,r.jsx)(s.code,{children:"battery_low"}),"、",(0,r.jsx)(s.code,{children:"needs_cleaning"}),"、",(0,r.jsx)(s.code,{children:"smoke_fault"}),"、",(0,r.jsx)(s.code,{children:"co_fault"})," 或 ",(0,r.jsx)(s.code,{children:"end_of_life"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"event_id"}),"：标识该事件的唯一 ID。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当 UniFi Protect 烟雾报警器报告自检、电池电量低、需要清洁、烟雾或一氧化碳传感器故障，或已达到使用寿命时，会触发此事件。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"每个都是一次性通知，而不是状态。请在 UniFi Protect 应用中查看探测器的当前状态。"}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.h3,{id:"视频流延迟",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#视频流延迟",children:"#"}),"视频流延迟"]}),`
`,(0,r.jsxs)(s.p,{children:["流集成的默认设置会带来 5-15 秒以上的延迟。你可以通过在",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/stream/index.html#ll-hls",children:"流集成中启用 LL-HLS"}),' 将此延迟降低到 1-3 秒。你还需要在 Home Assistant 前面放置一个 HTTP/2 反向代理，以便实现连接池。如果不添加反向代理，在同时查看过多摄像头流时，你可能会开始看到 "Waiting for WebSocket..." 消息。一种方法是使用官方的 NGINX Proxy 加载项：']}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/supervisor_addon/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/supervisor_addon.svg",alt:"Open Add-on in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.h3,{id:"无法向扬声器播放音频",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法向扬声器播放音频",children:"#"}),"无法向扬声器播放音频"]}),`
`,(0,r.jsxs)(s.p,{children:["向扬声器播放音频需要 Home Assistant 能够通过 ",(0,r.jsx)(s.code,{children:"udp/7004"})," 直接访问你的摄像头。你可以",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#enabling-debug-logging",children:"启用调试日志"}),"，它将输出将要运行的完整 FFmpeg 命令以及 FFmpeg 的输出，帮助你排查音频无法播放到设备的原因。"]}),`
`,(0,r.jsxs)(s.h3,{id:"liveview-选项对查看器缺失或过时",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#liveview-选项对查看器缺失或过时",children:"#"}),"Liveview 选项对查看器缺失或过时"]}),`
`,(0,r.jsx)(s.p,{children:"主控制选择器目前无法拥有动态选项，因为这些选项会被导出到语音助手。在 UniFi Protect 中添加/移除/更改 Liveview 后，你必须重启 Home Assistant 才能为你的查看器获取新选项。"}),`
`,(0,r.jsxs)(s.h3,{id:"nvrerrors-显示-404---reason-not-found-或-502---reason-bad-gateway",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nvrerrors-显示-404---reason-not-found-或-502---reason-bad-gateway",children:"#"}),'NvrErrors 显示 "404 - Reason: Not Found" 或 "502 - Reason: Bad Gateway"']}),`
`,(0,r.jsxs)(s.p,{children:["如果你在身份验证或获取数据时遇到 ",(0,r.jsx)(s.code,{children:"NvrError... 404 - Reason: Not Found"})," 错误，很可能你的 UniFi Protect 应用程序已崩溃。UniFi Protect 以受管方式运行在 UniFi OS 上（类似于 Home Assistant OS + Home Assistant Core）。对于本不应产生 404 的 URL 得到 404，意味着 UniFi Protect 可能没有在运行。你可能需要检查磁盘健康状况，或对 UniFi Protect 进行调试，以查看它崩溃的原因。"]}),`
`,(0,r.jsxs)(s.p,{children:["类似地，",(0,r.jsx)(s.code,{children:"502 Bad Gateway"})," 也意味着你的 UniFi Protect 应用程序可能没有在运行。"]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"log",children:(0,r.jsx)(s.code,{children:(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"uiprotect.NvrError"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:": Fetching Camera List failed: "}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:"404"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:" - Reason: Not Found"})]})})})})]})}function o(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}o.__RSPRESS_PAGE_META={},o.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Funifiprotect.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"硬件支持",text:"硬件支持",depth:3},{id:"软件支持",text:"软件支持",depth:3},{id:"公共-api-功能",text:"公共 API 功能",depth:3},{id:"不支持-ea-版本",text:"不支持 EA 版本",depth:3},{id:"连接模式",text:"连接模式",depth:3},{id:"创建-api-密钥",text:"创建 API 密钥",depth:3},{id:"添加本地用户",text:"添加本地用户",depth:3},{id:"摄像头视频流",text:"摄像头视频流",depth:3},{id:"配置",text:"配置",depth:2},{id:"重新配置",text:"重新配置",depth:2},{id:"设备支持",text:"设备支持",depth:2},{id:"unifi-protect-摄像头",text:"UniFi Protect 摄像头",depth:3},{id:"ptz-摄像头",text:"PTZ 摄像头",depth:4},{id:"unifi-protect-泛光灯",text:"UniFi Protect 泛光灯",depth:3},{id:"unifi-protect-智能传感器",text:"UniFi Protect 智能传感器",depth:3},{id:"防拆传感器",text:"防拆传感器",depth:4},{id:"unifi-protect-查看器",text:"UniFi Protect 查看器",depth:3},{id:"unifi-protect-智能门铃扬声器",text:"UniFi Protect 智能门铃扬声器",depth:3},{id:"unifi-protect-继电器",text:"UniFi Protect 继电器",depth:3},{id:"unifi-protect-警笛",text:"UniFi Protect 警笛",depth:3},{id:"unifi-protect-钥匙扣",text:"UniFi Protect 钥匙扣",depth:3},{id:"unifi-protect-报警集线器",text:"UniFi Protect 报警集线器",depth:3},{id:"nvr",text:"NVR",depth:3},{id:"媒体源",text:"媒体源",depth:2},{id:"媒体浏览器",text:"媒体浏览器",depth:3},{id:"媒体标识符",text:"媒体标识符",depth:3},{id:"动作列表",text:"动作列表",depth:2},{id:"视图",text:"视图",depth:2},{id:"带缩略图的通知自动化示例",text:"带缩略图的通知自动化示例",depth:3},{id:"带视频的通知自动化示例",text:"带视频的通知自动化示例",depth:3},{id:"事件实体支持",text:"事件实体支持",depth:2},{id:"门铃响铃事件",text:"门铃响铃事件",depth:3},{id:"g4-门铃响铃触发自动化示例",text:"G4 门铃响铃触发自动化示例",depth:4},{id:"nfc-卡扫描事件",text:"NFC 卡扫描事件",depth:3},{id:"g4-门铃-nfc-扫描自动化示例",text:"G4 门铃 NFC 扫描自动化示例",depth:4},{id:"指纹识别事件",text:"指纹识别事件",depth:3},{id:"g4-门铃指纹识别自动化示例",text:"G4 门铃指纹识别自动化示例",depth:4},{id:"车辆检测事件",text:"车辆检测事件",depth:3},{id:"车辆检测的工作原理",text:"车辆检测的工作原理",depth:4},{id:"要求",text:"要求",depth:4},{id:"车辆检测自动化示例",text:"车辆检测自动化示例",depth:4},{id:"特定车牌自动化示例",text:"特定车牌自动化示例",depth:4},{id:"移动检测事件",text:"移动检测事件",depth:3},{id:"智能检测事件",text:"智能检测事件",depth:3},{id:"智能检测自动化示例",text:"智能检测自动化示例",depth:4},{id:"声音检测事件",text:"声音检测事件",depth:3},{id:"钥匙扣按钮事件",text:"钥匙扣按钮事件",depth:3},{id:"钥匙扣紧急按钮自动化示例",text:"钥匙扣紧急按钮自动化示例",depth:4},{id:"报警主机输入事件",text:"报警主机输入事件",depth:3},{id:"报警主机入口自动化示例",text:"报警主机入口自动化示例",depth:4},{id:"报警主机移动灯光自动化示例",text:"报警主机移动灯光自动化示例",depth:4},{id:"报警主机门状态示例",text:"报警主机门状态示例",depth:4},{id:"报警主机事件",text:"报警主机事件",depth:3},{id:"烟雾报警器报警事件",text:"烟雾报警器报警事件",depth:3},{id:"烟雾报警自动化示例",text:"烟雾报警自动化示例",depth:4},{id:"烟雾报警器维护事件",text:"烟雾报警器维护事件",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"视频流延迟",text:"视频流延迟",depth:3},{id:"无法向扬声器播放音频",text:"无法向扬声器播放音频",depth:3},{id:"liveview-选项对查看器缺失或过时",text:"Liveview 选项对查看器缺失或过时",depth:3},{id:"nvrerrors-显示-404---reason-not-found-或-502---reason-bad-gateway",text:'NvrErrors 显示 "404 - Reason: Not Found" 或 "502 - Reason: Bad Gateway"',depth:3}],title:"UniFi Protect",headingTitle:"UniFi Protect",frontmatter:{title:"UniFi Protect",ha_release:2022.2,ha_domain:"unifiprotect",ha_integration_type:"hub",ha_category:["Cameras","Doorbells & intercoms"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@RaHehl"],ha_platforms:["alarm_control_panel","binary_sensor","button","camera","diagnostics","event","light","media_player","number","select","sensor","siren","switch","text"],description:"配置 Ubiquiti UniFi Protect 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"配置 Ubiquiti UniFi Protect 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:o})}}]);