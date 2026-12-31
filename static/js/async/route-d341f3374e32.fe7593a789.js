"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tva"],{Nf5(s,e,i){i.N(e);var n=i.r("X1"),r=i.r("l");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...r.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"查看和下载日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看和下载日志",children:"#"}),"查看和下载日志"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 会将其执行的操作记录在日志中。当某些功能未按预期工作时，日志通常会显示原因。例如，日志可以显示某个集成无法连接到设备，或者你的配置中某一行无效。"}),`
`,(0,n.jsxs)(e.p,{children:["要进一步了解某个集成的问题，你还可以为该集成开启调试日志。具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["在 Home Assistant Operating System 上，你还可以查看 Supervisor、主机和你的应用程序的日志，以及之前启动时的日志。具体步骤请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/logs/index.html",children:"Home Assistant OS 上的日志"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"查看日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看日志",children:"#"}),"查看日志"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"日志"}),"页面显示 Home Assistant 的错误和警告。重复出现的消息只显示一次，并显示其出现的次数。每次 Home Assistant 重启时，列表都会重新开始。原始日志显示所有消息，包括较早的消息。"]}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"查看日志的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看日志的步骤",children:"#"}),"查看日志的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：页面显示 ",(0,n.jsx)(e.strong,{children:"Home Assistant Core"})," 的错误和警告。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`要查看某条消息的详细信息，请选中它。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"详细信息会显示，例如，该消息来自哪个集成、首次出现的时间以及出现的频率。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要查看完整日志，请选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"显示原始日志"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要返回错误和警告视图，请选择",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] > ",(0,n.jsx)(e.strong,{children:"显示精简日志"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要查找某条消息，请在",(0,n.jsx)(e.strong,{children:"搜索日志"}),"字段中输入消息中的一个词。"]}),`
`,(0,n.jsxs)(e.li,{children:["要仅查看某些集成的消息，请选择",(0,n.jsx)(e.strong,{children:"筛选器"}),`，然后从列表中选择相应的集成。该筛选器同时适用于精简日志（错误和警告）和原始日志。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"列表中的每个集成都会显示其在精简日志中各等级消息的数量。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要仅查看某些等级的消息，请选择",(0,n.jsx)(e.strong,{children:"筛选器"}),"。然后，在",(0,n.jsx)(e.strong,{children:"等级"}),"下选择",(0,n.jsx)(e.strong,{children:"严重"}),"、",(0,n.jsx)(e.strong,{children:"错误"}),"或",(0,n.jsx)(e.strong,{children:"警告"}),`。你可以选择多个等级。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"每个等级都会显示其消息数量。"}),`
`,(0,n.jsxs)(e.li,{children:["等级筛选器仅适用于精简日志。在原始日志中，",(0,n.jsx)(e.strong,{children:"等级"}),"部分是隐藏的。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["当你再次打开",(0,n.jsx)(e.strong,{children:"日志"}),"页面时，它会显示你上次的搜索和筛选器。这些设置会一直保留，直到你关闭浏览器标签页。它还会记住你使用的是原始日志还是精简日志。这仅适用于 ",(0,n.jsx)(e.strong,{children:"Home Assistant Core"})," 的日志。"]}),`
`,(0,n.jsx)(e.p,{children:"你的搜索、筛选器和视图也会保存在页面 URL 中。要稍后返回相同的视图，请在浏览器中将该页面添加为书签。"}),`
`,(0,n.jsxs)(e.h2,{id:"下载日志",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载日志",children:"#"}),"下载日志"]}),`
`,(0,n.jsx)(e.p,{children:"你可以下载日志以保留副本，或在其他程序（如文本编辑器）中查看它。"}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-1",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"下载日志的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载日志的步骤",children:"#"}),"下载日志的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open 设置 > 系统 > 日志 in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`选择要下载的日志。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 Home Assistant Operating System 上，你还可以选择系统的其他部分或之前的启动记录。具体步骤请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/logs/index.html",children:"Home Assistant OS 上的日志"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"下载日志"}),` [mdi:download]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在 ",(0,n.jsx)(e.strong,{children:"Home Assistant Core"})," 的错误和警告视图中，整个日志会立即下载。"]}),`
`,(0,n.jsxs)(e.li,{children:["在原始日志中，会打开一个对话框。在",(0,n.jsx)(e.strong,{children:"行数"}),"下选择要下载的行数，然后选择",(0,n.jsx)(e.strong,{children:"下载"}),"。将下载最新的行。"]}),`
`,(0,n.jsxs)(e.li,{children:["结果：你的浏览器会将日志保存为文件，例如 ",(0,n.jsx)(e.code,{children:"home-assistant_<date and time>.log"}),"，Supervisor 日志则为 ",(0,n.jsx)(e.code,{children:"supervisor_<date and time>.log"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"日志中的敏感信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日志中的敏感信息",children:"#"}),"日志中的敏感信息"]}),`
`,(0,n.jsx)(e.p,{children:"日志可能包含敏感信息。这包括可以直接或间接识别你身份的个人数据，例如用户名、设备名称、Wi-Fi 网络名称、IP 地址或你的位置。"}),`
`,(0,n.jsx)(e.p,{children:"这些信息中的大部分来自你自己的配置，例如，你设置的服务器地址、你为设备起的名称，或者集成所连接服务的网址。Home Assistant 无法判断某个值对你来说是否敏感，而且隐藏它也会使日志失去排查问题的作用。凭据则不同：密码、API 密钥和令牌始终是敏感的。开发者指南要求集成避免将它们写入日志，审核人员也会对此进行检查。但这只是指南，并非保证。特别是，调试日志通常会记录集成与设备或服务交换的原始数据，而这些数据可能包含凭据、位置或其他敏感细节。自定义集成不会经过 Home Assistant 项目的审核，可能会记录任何内容。"}),`
`,(0,n.jsx)(e.p,{children:"以下列表展示了日志可能包含的内容示例。日志还可能包含其他敏感信息。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`网络上设备的 IP 地址和 MAC 地址。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["IP 地址标识网络上的设备，例如 ",(0,n.jsx)(e.code,{children:"192.168.1.23"}),"。MAC 地址是你特定设备的唯一 ID，例如 ",(0,n.jsx)(e.code,{children:"a4:c1:38:12:34:56"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"例如，当登录失败时，Home Assistant 会记录尝试登录的设备的 IP 地址。"}),`
`,(0,n.jsx)(e.li,{children:"当无法连接到蓝牙设备时，错误消息会以其 MAC 地址开头。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["主机名，即网络上设备的名称，例如 ",(0,n.jsx)(e.code,{children:"kitchen-speaker.local"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"例如，当登录失败时，Home Assistant 还会记录尝试登录的设备的主机名。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`用户名。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，当应用程序向 Home Assistant 验证登录时，",(0,n.jsx)(e.strong,{children:"Supervisor"})," 日志会显示用户名。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`你的 Wi-Fi 网络名称。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，当系统连接到 Wi-Fi 时，",(0,n.jsx)(e.strong,{children:"主机"}),"日志会显示它。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["实体（entity）ID，例如 ",(0,n.jsx)(e.code,{children:"light.living_room"}),"，以及你的网络存储的名称。"]}),`
`,(0,n.jsxs)(e.li,{children:["位置，例如坐标 ",(0,n.jsx)(e.code,{children:"52.37, 4.90"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["你在设置集成时输入的网址，例如 ",(0,n.jsx)(e.code,{children:"https://api.example.com/data?key=abc123"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["例如，当 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/rest/index.html",children:"RESTful"})," 集成无法访问某个地址时，它会记录该地址。如果地址中包含密钥，例如示例中的 ",(0,n.jsx)(e.code,{children:"abc123"}),"，该密钥也会出现在日志中。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["使用调试日志时，集成可以记录它们与设备和服务交换的原始数据，因此请预期会出现上述所有内容以及更多。例如，",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/dhcp/index.html",children:"DHCP 发现"}),"会记录网络上设备的 IP 地址、主机名和 MAC 地址。",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/mobile_app/index.html",children:"Companion app"})," 会记录你的手机发送的数据，包括其位置。"]}),`
`,(0,n.jsx)(e.p,{children:"集成会使用其他软件，例如用于设备或服务的库。这些软件也可能写入日志，例如在错误消息中。"}),`
`,(0,n.jsxs)(e.h2,{id:"从日志中移除敏感信息",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从日志中移除敏感信息",children:"#"}),"从日志中移除敏感信息"]}),`
`,(0,n.jsxs)(e.p,{children:["当你针对某个问题寻求帮助时，可能会有人向你索要日志，例如在错误报告中。任何与你共享日志的人都可以阅读它。在共享日志之前，请检查并移除你认为敏感的任何内容。要了解日志可能包含的内容，请参阅",(0,n.jsx)(e.a,{href:"#sensitive-information-in-logs",children:"日志中的敏感信息"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["如果问题出在某个集成上，请考虑改为共享其诊断信息。诊断信息是专为共享而设计的，集成会在其中隐藏已知的敏感值。具体步骤请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#downloading-diagnostics",children:"下载诊断信息"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"前提条件-2",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"管理员权限。"}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"从日志中移除敏感信息的步骤",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从日志中移除敏感信息的步骤",children:"#"}),"从日志中移除敏感信息的步骤"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在问题发生后尽快下载日志。具体步骤请参阅",(0,n.jsx)(e.a,{href:"#downloading-the-logs",children:"下载日志"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"下载内容包含最新的行。请选择足够的行数以包含问题所在。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"在文本编辑器中打开下载的文件。"}),`
`,(0,n.jsx)(e.li,{children:"移除与问题无关的行。"}),`
`,(0,n.jsxs)(e.li,{children:["在剩余的行中搜索敏感信息，例如",(0,n.jsx)(e.a,{href:"#sensitive-information-in-logs",children:"日志中的敏感信息"}),`中的示例，以及任何可以访问账户或设备的内容，例如密码、密钥或令牌。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`要找到部分示例，可以搜索以下词语。这些词语无法找到所有敏感信息，因此请务必自行阅读剩余的行。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"Login attempt"}),"：查找登录失败的设备的 IP 地址和主机名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"login for"}),"：查找 ",(0,n.jsx)(e.strong,{children:"Supervisor"})," 日志中的用户名。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"wireless network"}),"：查找",(0,n.jsx)(e.strong,{children:"主机"}),"日志中的 Wi-Fi 网络名称。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"http"}),"：查找网址，包括其中的任何密钥。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"mac="}),"：查找 DHCP 发现调试消息中的 MAC 地址。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"lat"}),"、",(0,n.jsx)(e.code,{children:"gps"})," 和 ",(0,n.jsx)(e.code,{children:"coordinate"}),"：查找位置。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.code,{children:"key"}),"、",(0,n.jsx)(e.code,{children:"token"})," 和 ",(0,n.jsx)(e.code,{children:"password"}),"：查找可以授予访问权限的值。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"同时搜索你已知的值，例如你的 Wi-Fi 网络名称、你的用户名或你的设备名称。"}),`
`,(0,n.jsxs)(e.li,{children:["要查找你的 IP 地址，请搜索 Home Assistant IP 地址的前半部分。要找到它，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/network/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/network.svg",alt:"Open 设置 > 系统 > 网络 in your Home Assistant instance."})}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["将每个敏感值替换为占位符，例如 ",(0,n.jsx)(e.code,{children:"REDACTED"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["每当相同的值出现时，使用相同的占位符，例如，为一台设备使用 ",(0,n.jsx)(e.code,{children:"DEVICE_1"}),"。这样日志仍然可以显示哪些消息是相关联的。"]}),`
`,(0,n.jsxs)(e.li,{children:["为每个不同的值使用不同的占位符，例如 ",(0,n.jsx)(e.code,{children:"DEVICE_1"})," 和 ",(0,n.jsx)(e.code,{children:"DEVICE_2"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"保留每行的其余部分，例如时间、集成名称和错误消息。这些内容有助于他人找到问题的原因。"}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"保存文件，并共享编辑后的副本。"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"如果你共享了任何可以授予访问权限的内容，请确保它不再有效。更改密码，或删除密钥或令牌，然后创建一个新的。"}),`
`,(0,n.jsxs)(e.h2,{id:"日志的存储位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#日志的存储位置",children:"#"}),"日志的存储位置"]}),`
`,(0,n.jsx)(e.p,{children:"Home Assistant 存储日志的位置取决于你的安装类型。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`Home Assistant Operating System：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"所有日志都存储在操作系统的系统日志（journal）中。它们会在多次启动之间保留，直到日志空间已满。"}),`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 不会在你的配置文件夹中写入 ",(0,n.jsx)(e.code,{children:"home-assistant.log"})," 文件，除非你",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/logs/index.html#writing-the-home-assistant-log-to-a-file",children:"开启该功能"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["有关详细信息，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/common-tasks/os/logs/index.html#where-the-logs-are-stored",children:"Home Assistant OS 上的日志"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`Home Assistant Container：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["日志存储在你的",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html",children:"配置文件夹"}),"中的 ",(0,n.jsx)(e.code,{children:"home-assistant.log"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["当 Home Assistant 启动时，上一次运行的日志会被移动到 ",(0,n.jsx)(e.code,{children:"home-assistant.log.1"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["容器运行时也会保留日志。例如，使用 Docker 时，如果你的容器按照安装步骤命名为 ",(0,n.jsx)(e.code,{children:"homeassistant"}),"，可以使用 ",(0,n.jsx)(e.code,{children:"docker logs homeassistant"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["如果设置了 ",(0,n.jsx)(e.code,{children:"HA_DISABLE_LOG_FILE"})," 环境变量，Home Assistant 不会写入 ",(0,n.jsx)(e.code,{children:"home-assistant.log"}),"。此时你将无法在",(0,n.jsx)(e.strong,{children:"日志"}),"页面上显示原始日志或下载日志。有关详细信息，请参阅 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logger/index.html",children:"Logger 集成"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["在这两种安装类型上，如果 Home Assistant 崩溃，崩溃的详细信息会写入你配置文件夹中的 ",(0,n.jsx)(e.code,{children:"home-assistant.log.fault"}),"。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fcommon-tasks%2Fgeneral%2Flogs.md"]={toc:[{id:"查看日志",text:"查看日志",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"查看日志的步骤",text:"查看日志的步骤",depth:3},{id:"下载日志",text:"下载日志",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"下载日志的步骤",text:"下载日志的步骤",depth:3},{id:"日志中的敏感信息",text:"日志中的敏感信息",depth:2},{id:"从日志中移除敏感信息",text:"从日志中移除敏感信息",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"从日志中移除敏感信息的步骤",text:"从日志中移除敏感信息的步骤",depth:3},{id:"日志的存储位置",text:"日志的存储位置",depth:2}],title:"查看和下载日志",headingTitle:"查看和下载日志",frontmatter:{title:"查看和下载日志",description:"如何查看和下载 Home Assistant 的日志、从中移除敏感信息，以及查找各类安装方式下日志的存储位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/configuration/troubleshooting/#debug-logs-and-diagnostics"},{title:"调试日志和诊断"},{docs:"/integrations/logger/"},{title:"Logger 集成"},{docs:"/common-tasks/os/logs/"},{title:"Home Assistant OS 上的日志"}],search:!1},description:"如何查看和下载 Home Assistant 的日志、从中移除敏感信息，以及查找各类安装方式下日志的存储位置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);