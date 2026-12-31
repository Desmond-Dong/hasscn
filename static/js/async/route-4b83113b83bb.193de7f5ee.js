"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["h4s"],{Qn1(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),a=r.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"lojack",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#lojack",children:"#"}),"LoJack"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LoJack"})," 集成 将 Home Assistant 连接到配备了 ",(0,i.jsx)(s.a,{href:"https://www.spireon.com/lojack/",rel:"noopener noreferrer",target:"_blank",children:"LoJack by Spireon"})," GPS 追踪硬件的车辆。在您使用 Spireon/LoJack 账户凭据完成身份验证后，该集成会自动发现您账户下注册的每辆车辆，并为每辆车创建一个设备，同时创建一个设备追踪器实体（entity），在地图上显示车辆的当前或最后已知 GPS 位置。"]}),`
`,(0,i.jsx)(s.p,{children:"LoJack/Spireon 是一项主要在美国提供的车辆追踪和寻回服务。该硬件通常在购车时由经销商安装。您需要一个有效的 Spireon/LoJack 账户，且账户中至少注册了一辆车辆，才能使用此集成。"}),`
`,(0,i.jsxs)(s.h2,{id:"支持的设备",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,i.jsx)(s.p,{children:"该集成支持 Spireon/LoJack 账户中注册的任何车辆，包括："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"配有出厂安装 LoJack 硬件的车辆"}),`
`,(0,i.jsx)(s.li,{children:"配有经销商安装 LoJack 设备的车辆"}),`
`,(0,i.jsx)(s.li,{children:"通过 Spireon 车队管理平台追踪的车辆（个人账户）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"您账户下注册的每辆车辆在 Home Assistant 中都表示为一个独立的设备，以其年份、品牌和型号命名（例如，“2021 Toyota Camry”）。制造商显示为 Spireon LoJack，车辆的 VIN 用作序列号。"}),`
`,(0,i.jsxs)(s.h2,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsx)(s.p,{children:"在设置该集成之前，请确保您具备以下条件："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["一个有效的 ",(0,i.jsx)(s.strong,{children:"Spireon/LoJack 账户"}),"及有效凭据（用户名和密码）"]}),`
`,(0,i.jsx)(s.li,{children:"账户中至少注册并激活了一辆车辆"}),`
`,(0,i.jsx)(s.li,{children:"可用的互联网连接（该集成需要与 Spireon 云端 API 通信）"}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"Home Assistant 端无需额外的硬件。LoJack GPS 硬件安装在车辆中。"}),`
`,(0,i.jsxs)(s.h2,{id:"配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(s.p,{children:"要将 LoJack hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(s.p,{children:(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lojack",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=lojack",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsxs)(s.p,{children:["搜索 ",(0,i.jsx)(s.strong,{children:"LoJack"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[`
`,(0,i.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Username"})}),"：您的 Spireon/LoJack 账户的用户名（通常是电子邮件地址）。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:(0,i.jsx)(s.code,{children:"Password"})}),"：您的 Spireon/LoJack 账户的密码。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"重新身份验证",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新身份验证",children:"#"}),"重新身份验证"]}),`
`,(0,i.jsx)(s.p,{children:"如果您的凭据过期或您更改了密码，Home Assistant 会提示您重新进行身份验证："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，找到 ",(0,i.jsx)(s.strong,{children:"LoJack"})," 集成。它会显示一条 ",(0,i.jsx)(s.strong,{children:"重新进行身份验证"})," 的消息。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"重新配置"})," 按钮或重新进行身份验证的提示。"]}),`
`,(0,i.jsxs)(s.li,{children:["输入您的新 ",(0,i.jsx)(s.strong,{children:"密码"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"该集成会针对同一账户验证密码。在重新进行身份验证期间，用户名无法更改。成功后，集成会自动重新加载。"}),`
`,(0,i.jsxs)(s.h3,{id:"重新配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置",children:"#"}),"重新配置"]}),`
`,(0,i.jsx)(s.p,{children:"如果您需要同时更新用户名和密码（例如，您更改了 Spireon 账户的电子邮件地址）："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，找到 ",(0,i.jsx)(s.strong,{children:"LoJack"})," 集成。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择三点菜单 [mdi:dots-vertical]，然后选择 ",(0,i.jsx)(s.strong,{children:"重新配置"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["更新您的 ",(0,i.jsx)(s.strong,{children:"用户名"})," 和/或 ",(0,i.jsx)(s.strong,{children:"密码"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"提交"}),"。"]}),`
`]}),`
`,(0,i.jsx)(a.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
如果您将用户名更改为其他账户，重新配置将中止并显示“账户不匹配”错误。每个 LoJack 账户必须是一个单独的配置条目。`})}),`
`,(0,i.jsxs)(s.h2,{id:"支持的功能",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,i.jsxs)(s.h3,{id:"实体",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LoJack"})," 集成为每辆车辆提供以下实体。"]}),`
`,(0,i.jsxs)(s.h4,{id:"设备追踪器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,i.jsxs)(s.p,{children:["每辆车辆都会获得一个以该车辆命名的设备追踪器实体。它使用 GPS 作为其来源类型，并根据车辆的 GPS 坐标报告 ",(0,i.jsx)(s.code,{children:"home"}),"、",(0,i.jsx)(s.code,{children:"not_home"})," 或地理位置区域（zone）名称。"]}),`
`,(0,i.jsxs)(s.h4,{id:"传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,i.jsxs)(s.p,{children:["每辆车辆还会获得以下传感器。例如，",(0,i.jsx)(s.code,{children:"sensor.2021_toyota_camry_odometer"}),"。"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"里程表"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：由追踪器报告的车辆里程表读数。该传感器以英里为单位，并按您的单位系统显示。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"速度"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：车辆的当前速度。该传感器以英里/小时为单位，并按您的单位系统显示。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"电池电压"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：车辆的电池电压。LoJack 设备报告的是电池电压，而非电量百分比。该传感器显示在设备页面的 ",(0,i.jsx)(s.strong,{children:"诊断"})," 下方。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"最后报告位置的时间"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"描述"}),"：车辆上次报告其位置的时间。该传感器显示在设备页面的 ",(0,i.jsx)(s.strong,{children:"诊断"})," 下方。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"所有传感器会在每次轮询时与设备追踪器一起更新，并在无法访问 Spireon API 时变为不可用。"}),`
`,(0,i.jsxs)(s.h2,{id:"数据更新",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.strong,{children:"LoJack"})," 集成默认每 5 分钟从 Spireon 云端 API 轮询 一次数据。每次轮询都会获取 Spireon 服务器上缓存的最新车辆数据（位置和遥测数据）。它_不会_命令车辆硬件获取新的 GPS 定位。服务器端缓存会在车辆的 LoJack 硬件定期报告时更新（报告间隔由 LoJack 硬件和固件决定，不可配置）。"]}),`
`,(0,i.jsxs)(s.p,{children:["调用 ",(0,i.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作会重新获取已存储在 Spireon 服务器上的最新车辆数据，同时刷新设备追踪器和传感器。这种方式快速且开销小，但只会返回服务器上已有的数据。如果车辆最近没有报告，您将获得过时的数据。当您希望以比每 5 分钟更高的频率检查车辆，或者需要快速、低开销的更新时，可以使用此方法。"]}),`
`,(0,i.jsxs)(s.h2,{id:"示例",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,i.jsxs)(s.h3,{id:"到达和离开通知",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#到达和离开通知",children:"#"}),"到达和离开通知"]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Notify when vehicle arrives home"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    triggers"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" device_tracker.lojack_camry"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        to"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "home"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    actions"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.send_message"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        target"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          entity_id"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.my_device"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Your vehicle has arrived home."'})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"已知限制",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"所有数据都通过 Spireon 云端 API 传输。如果 Spireon 服务器宕机，集成将无法获取位置数据。"}),`
`,(0,i.jsx)(s.li,{children:"该集成使用云端轮询。没有 webhook 或推送机制，因此位置更新取决于轮询间隔。"}),`
`,(0,i.jsx)(s.li,{children:"LoJack 硬件的报告间隔由 LoJack 固件决定，用户或集成均无法配置。"}),`
`,(0,i.jsx)(s.li,{children:"LoJack by Spireon 主要在美国提供。国际可用性可能有所不同。"}),`
`,(0,i.jsx)(s.li,{children:"该集成不支持创建或管理 LoJack 地理围栏。请改用 Home Assistant 的 地理位置区域 来实现地理围栏功能。"}),`
`,(0,i.jsx)(s.li,{children:"该集成不支持远程命令（不支持远程启动、锁定/解锁或类似的车辆命令）。"}),`
`,(0,i.jsx)(s.li,{children:"每个 LoJack/Spireon 账户都需要其自己的配置条目。您无法将多个账户的车辆合并到一个条目中。"}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"故障排除",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsxs)(s.h3,{id:"无法连接到-lojack-服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#无法连接到-lojack-服务器",children:"#"}),"无法连接到 LoJack 服务器"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状无法连接到-lojack-服务器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接到-lojack-服务器",children:"#"}),"症状：“无法连接到 LoJack 服务器”"]}),`
`,(0,i.jsx)(s.p,{children:"在尝试设置或使用该集成时，您看到“无法连接到 LoJack 服务器”的错误。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"这意味着集成无法访问 Spireon 云端 API。问题可能出在您的互联网连接上，或者是 Spireon 服务器临时故障。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认您的互联网连接正常工作。"}),`
`,(0,i.jsx)(s.li,{children:"通过尝试登录 Spireon 网站或移动应用，检查 Spireon/LoJack API 是否在线。"}),`
`,(0,i.jsx)(s.li,{children:"如果 Spireon API 正在经历临时故障，请稍后重试。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"凭据无效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#凭据无效",children:"#"}),"凭据无效"]}),`
`,(0,i.jsxs)(s.h4,{id:"症状用户名或密码无效",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状用户名或密码无效",children:"#"}),"症状：“用户名或密码无效”"]}),`
`,(0,i.jsx)(s.p,{children:"在尝试设置该集成时，您看到“用户名或密码无效”的错误。"}),`
`,(0,i.jsxs)(s.h4,{id:"描述-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,i.jsx)(s.p,{children:"您输入的凭据与任何有效的 Spireon/LoJack 账户都不匹配。"}),`
`,(0,i.jsxs)(s.h4,{id:"解决方法-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方法-1",children:"#"}),"解决方法"]}),`
`,(0,i.jsx)(s.p,{children:"要解决此问题，请尝试以下步骤："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认您的凭据在官方 Spireon/LoJack 网站或移动应用上有效。"}),`
`,(0,i.jsx)(s.li,{children:"确保您使用的用户名格式正确（通常是电子邮件地址）。"}),`
`,(0,i.jsxs)(s.li,{children:["如果您最近更改了密码，请使用",(0,i.jsx)(s.a,{href:"#reauthentication",children:"重新身份验证流程"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"位置数据过时",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#位置数据过时",children:"#"}),"位置数据过时"]}),`
`,(0,i.jsx)(s.p,{children:"如果位置数据看起来已过时："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"请记住，默认轮询间隔为 5 分钟，因此数据可能最多有 5 分钟的延迟。"}),`
`,(0,i.jsx)(s.li,{children:"如果车辆的硬件最近没有报告，Spireon 服务器可能缓存了旧数据。车辆硬件按其自身的时间表报告，该时间表不可配置。"}),`
`,(0,i.jsxs)(s.li,{children:["使用 ",(0,i.jsx)(s.code,{children:"homeassistant.update_entity"})," 动作从服务器重新获取最新的缓存位置。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"车辆未显示",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#车辆未显示",children:"#"}),"车辆未显示"]}),`
`,(0,i.jsx)(s.p,{children:"如果您账户中的某辆车辆没有出现在 Home Assistant 中："}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsx)(s.li,{children:"确认该车辆已在您的 Spireon/LoJack 账户中注册并激活。"}),`
`,(0,i.jsx)(s.li,{children:"检查当您登录 Spireon 网站时该车辆是否显示。"}),`
`,(0,i.jsx)(s.li,{children:"尝试移除并重新添加该集成。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"启用调试日志",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启用调试日志",children:"#"}),"启用调试日志"]}),`
`,(0,i.jsxs)(s.p,{children:["有关如何启用和使用调试日志的更多信息，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志和诊断"}),"文档。"]}),`
`,(0,i.jsxs)(s.p,{children:["要为 LoJack 集成启用调试日志，请将以下内容添加到您的 ",(0,i.jsx)(s.code,{children:"configuration.yaml"})," 中："]}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"logger"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" info"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  logs"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    homeassistant.components.lojack"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    lojack_api"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" debug"})]})]})})}),`
`,(0,i.jsxs)(s.h2,{id:"移除集成",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,i.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]}),`
`,(0,i.jsx)(s.p,{children:"移除该集成会使 Home Assistant 与 Spireon/LoJack 服务断开连接。您的 Spireon/LoJack 账户和车辆注册不受影响。"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Flojack.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新身份验证",text:"重新身份验证",depth:3},{id:"重新配置",text:"重新配置",depth:3},{id:"支持的功能",text:"支持的功能",depth:2},{id:"实体",text:"实体",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:4},{id:"传感器",text:"传感器",depth:4},{id:"数据更新",text:"数据更新",depth:2},{id:"示例",text:"示例",depth:2},{id:"到达和离开通知",text:"到达和离开通知",depth:3},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"无法连接到-lojack-服务器",text:"无法连接到 LoJack 服务器",depth:3},{id:"症状无法连接到-lojack-服务器",text:"症状：“无法连接到 LoJack 服务器”",depth:4},{id:"描述",text:"描述",depth:4},{id:"解决方法",text:"解决方法",depth:4},{id:"凭据无效",text:"凭据无效",depth:3},{id:"症状用户名或密码无效",text:"症状：“用户名或密码无效”",depth:4},{id:"描述-1",text:"描述",depth:4},{id:"解决方法-1",text:"解决方法",depth:4},{id:"位置数据过时",text:"位置数据过时",depth:3},{id:"车辆未显示",text:"车辆未显示",depth:3},{id:"启用调试日志",text:"启用调试日志",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"LoJack",headingTitle:"LoJack",frontmatter:{title:"LoJack",ha_release:2026.4,ha_domain:"lojack",ha_integration_type:"hub",ha_category:["Cars & EVs","Trackers"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@devinslick"],ha_platforms:["device_tracker","sensor"],description:"有关如何将您的 LoJack by Spireon 车辆追踪账户与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将您的 LoJack by Spireon 车辆追踪账户与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:d})}}]);