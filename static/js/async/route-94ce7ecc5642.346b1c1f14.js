"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ud"],{xM(e,r,s){s.N(r);var i=s.r("X1"),n=s.r("l"),d=s.r("A");function o(e){let r={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(r.h1,{id:"doorbird",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#doorbird",children:"#"}),"DoorBird"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"DoorBird"})," 集成 允许您将 ",(0,i.jsx)(r.a,{href:"https://www.doorbird.com/",rel:"noopener noreferrer",target:"_blank",children:"DoorBird"})," 设备集成到 Home Assistant 中。"]}),`
`,(0,i.jsx)(r.p,{children:"Home Assistant 目前支持以下设备类型："}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#camera",children:"摄像头"})," - 查看实时视频。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#image",children:"图像"})," - 查看最后一次门铃响铃和最后一次运动的图像。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#button",children:"按钮"})," - 控制继电器和低光照/夜视（IR）阵列，并重置收藏夹。"]}),`
`,(0,i.jsxs)(r.li,{children:[(0,i.jsx)(r.a,{href:"#event",children:"事件"})," - 监控门铃响铃和运动事件。"]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"设置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,i.jsxs)(r.p,{children:["建议在您的 DoorBird App/网页门户上设置一个新的专用账户，供 Home Assistant 使用。本文档中的说明专门针对 DoorBird iOS/Android 应用。不过，大多数操作也可以通过基于 Web 的 ",(0,i.jsx)(r.a,{href:"https://webadmin.doorbird.com",rel:"noopener noreferrer",target:"_blank",children:"DoorBird - WebAdmin"})," 门户并使用您的 DoorBird 管理员账户登录来执行。"]}),`
`,(0,i.jsxs)(r.p,{children:["要设置用于 Home Assistant 的新账户，请打开 DoorBird App，并选择 ",(0,i.jsx)(r.strong,{children:"设置"}),"（齿轮图标）> ",(0,i.jsx)(r.strong,{children:"管理"})," > ",(0,i.jsx)(r.strong,{children:"登录"}),"（使用您的 DoorBird App 管理详细信息）。在 ",(0,i.jsx)(r.strong,{children:"用户"})," 部分下，选择 ",(0,i.jsx)(r.strong,{children:"添加"}),"。这个新用户账户需要启用特定权限（取决于您想要的功能）。权限可以在 ",(0,i.jsx)(r.strong,{children:"权限"})," 下找到。建议启用以下权限（或根据您的需求进行调整："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:'"Watch Always"（实时视图）'}),`
`,(0,i.jsx)(r.li,{children:'"History"（最后一次运动）'}),`
`,(0,i.jsx)(r.li,{children:'"Motion"（最后一次运动）'}),`
`,(0,i.jsx)(r.li,{children:'"API-Operator"（至少需要启用此项）'}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"配置",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,i.jsx)(r.p,{children:"要将 DoorBird device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,i.jsx)(r.p,{children:(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=doorbird",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,i.jsxs)(r.details,{children:[`
`,(0,i.jsx)(r.summary,{children:"手动配置步骤"}),`
`,(0,i.jsx)(r.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["转到 ",(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:[`在右下角，选择
`,(0,i.jsx)(r.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=doorbird",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(r.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsxs)(r.p,{children:["搜索 ",(0,i.jsx)(r.strong,{children:"DoorBird"})," 并选择它。"]}),`
`]}),`
`,(0,i.jsxs)(r.li,{children:[`
`,(0,i.jsx)(r.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(r.h2,{id:"事件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件",children:"#"}),"事件"]}),`
`,(0,i.jsx)(r.p,{children:"可以为每个已配置的 DoorBird 设备独立定义事件。这些事件将在设备上注册，并可通过 DoorBird 应用附加到计划中。"}),`
`,(0,i.jsxs)(r.p,{children:["对于新安装，将自动创建并配置 ",(0,i.jsx)(r.code,{children:"doorbell"})," 和 ",(0,i.jsx)(r.code,{children:"motion"}),` 事件。如果您不需要任何其他事件，可以跳过配置计划。
有关如何配置计划的详细信息，请参阅下面的`,(0,i.jsx)(r.a,{href:"#schedules",children:"计划"}),"部分。"]}),`
`,(0,i.jsxs)(r.p,{children:["事件名称将带有 ",(0,i.jsx)(r.code,{children:"doorbird_devicename"})," 前缀。例如，设备 'Driveway Gate' 的示例事件 ",(0,i.jsx)(r.code,{children:"doorbell"})," 在 Home Assistant 中将显示为 ",(0,i.jsx)(r.code,{children:"doorbird_devicename_doorbell"}),"。这是为了防止与其他事件发生冲突。"]}),`
`,(0,i.jsxs)(r.p,{children:["有关如何在自动化中使用事件名称的详细信息，请参阅下面的",(0,i.jsx)(r.a,{href:"#automation-example",children:"自动化示例"}),"部分。"]}),`
`,(0,i.jsx)(d.P,{type:"important",title:"Important",children:(0,i.jsxs)(r.p,{children:[`
除 `,(0,i.jsx)(r.code,{children:"doorbell"})," 和 ",(0,i.jsx)(r.code,{children:"motion"})," 之外的事件，在通过 DoorBird 应用定义计划之前，不会在 Home Assistant 中收到。"]})}),`
`,(0,i.jsxs)(r.h3,{id:"清除已注册的事件",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#清除已注册的事件",children:"#"}),"清除已注册的事件"]}),`
`,(0,i.jsxs)(r.p,{children:["可以通过按下 ",(0,i.jsx)(r.code,{children:"Reset favorites"})," 按钮来清除 DoorBird 设备上的事件。"]}),`
`,(0,i.jsx)(r.p,{children:"清除设备事件将需要再次执行上述配置步骤。它也可能影响您与 DoorBird 设备一起使用的其他第三方应用程序。它不会以任何方式破坏官方移动应用，因此移动推送通知仍将正常工作。"}),`
`,(0,i.jsxs)(r.h3,{id:"事件数据",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件数据",children:"#"}),"事件数据"]}),`
`,(0,i.jsxs)(r.p,{children:["每个事件都将包含触发该事件的 DoorBird 设备的实时图像和视频 URL。这些 URL 可以在事件数据中找到，并且在自动化动作中很有用。例如，您可以在通知中使用 ",(0,i.jsx)(r.code,{children:"html5_viewer_url"}),"，以直接链接到触发自动化的设备的实时视图。"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"event_data"})," 上可用的键如下："]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"timestamp"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"live_video_url"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"live_image_url"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"rtsp_live_video_url"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"html5_viewer_url"})}),`
`]}),`
`,(0,i.jsx)(d.P,{type:"note",title:"Note",children:(0,i.jsx)(r.p,{children:`
事件中的 URL 将基于用于连接 DoorBird 设备的配置。从网络外部连接的能力将取决于您的配置。`})}),`
`,(0,i.jsxs)(r.h2,{id:"计划",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计划",children:"#"}),"计划"]}),`
`,(0,i.jsxs)(r.p,{children:["一旦事件已在 DoorBird 设备上注册，就必须使用 Android 或 iOS 上的官方 DoorBird 应用或 ",(0,i.jsx)(r.a,{href:"https://webadmin.doorbird.com",rel:"noopener noreferrer",target:"_blank",children:"DoorBird - WebAdmin"})," 门户将它们附加到计划中。目前，门铃、运动、继电器和 RFID 事件（在支持的 DoorBird 设备上）都有可用的计划。本质上，您可以通过配置动作/事件（通过启用计划）来启用从 DoorBird 设备到 Home Assistant DoorBird API 的 HTTP(S) 调用。"]}),`
`,(0,i.jsx)(r.p,{children:"可以通过导航到 DoorBird 应用（Android 或 iOS）的以下区域来找到计划："}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.strong,{children:"设置"}),"（齿轮图标）> ",(0,i.jsx)(r.strong,{children:"管理"})," > ",(0,i.jsx)(r.strong,{children:"登录"}),"（使用您的 App 管理详细信息）>（在 ",(0,i.jsx)(r.strong,{children:"专家设置"})," 下）门铃计划。"]}),`
`,(0,i.jsxs)(r.ul,{children:[`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"Push notification"})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:'Trigger Relay ("Relay 1" or "Relay 2")'})}),`
`,(0,i.jsx)(r.li,{children:(0,i.jsx)(r.code,{children:"HTTP(S) Calls (button, motion/movement, RFID)"})}),`
`]}),`
`,(0,i.jsx)(r.p,{children:"单击左上角的下拉按钮，然后选择您特定的“操作计划”（如上所列）。根据您的选择，您可能需要单击中心标题以查看子类别菜单。"}),`
`,(0,i.jsx)(r.p,{children:"在所需事件上，您应该能够指定希望将事件发送到 Home Assistant 的时间块。如果您希望事件始终发送，可以使用右上角的方块来填充整个计划。事件将在蓝色时间块发送到 Home Assistant。"}),`
`,(0,i.jsx)(r.p,{children:"注意：请记住为您注册的每种事件类型完成上述计划分配步骤。如果您正在为已注册的 RFID 标签配置 HTTP 调用计划，则必须为每个 RFID 标签启用/配置计划。"}),`
`,(0,i.jsxs)(r.h2,{id:"自动化示例",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,i.jsx)(r.p,{children:"下面的示例自动化显示了当有人按下 DoorBird 呼叫按钮时如何打开灯："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(r.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(r.code,{children:[(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Doorbird Ring"'})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  triggers"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" state"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.doorbird_driveway_gate_somebody_pressed_the_button"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_on"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"      target"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(r.span,{className:"line",children:[(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(r.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.side_entry_porch"})]})]})})}),`
`,(0,i.jsx)(r.p,{children:"您还可以基于 DoorBird RFID 扫描器成功触发（按 RFID 标签配置）和运动事件创建自动化动作。"}),`
`,(0,i.jsxs)(r.h2,{id:"摄像头",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头",children:"#"}),"摄像头"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"doorbird"})," 摄像头平台为来自 DoorBird 设备的实时视频提供一个实体。"]}),`
`,(0,i.jsxs)(r.p,{children:["支持该功能的型号（例如 D11x 系列）还提供 1080p 的实时视频。这可作为单独的 ",(0,i.jsx)(r.strong,{children:"Live 1080p"})," 摄像头实体使用，该实体",(0,i.jsx)(r.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`,(0,i.jsxs)(r.p,{children:["最后一次门铃响铃和最后一次运动的静态图像可作为",(0,i.jsx)(r.a,{href:"#image",children:"图像"}),"实体使用。"]}),`
`,(0,i.jsxs)(r.h2,{id:"图像",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#图像",children:"#"}),"图像"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"doorbird"}),` 图像平台为最后一次门铃响铃图像提供一个实体，并为来自 DoorBird 设备的最后一次运动图像提供一个实体。
每当门铃响铃或运动事件触发时，每个图像都会刷新。`]}),`
`,(0,i.jsx)(d.P,{type:"important",title:"Important",children:(0,i.jsxs)(r.p,{children:[`
仅当您的 DoorBird 设备向 Home Assistant 发送门铃响铃和运动事件时，图像实体才会更新。请确保已设置这些`,(0,i.jsx)(r.a,{href:"#events",children:"事件"}),"，否则图像将不会刷新。"]})}),`
`,(0,i.jsxs)(r.h2,{id:"按钮",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"doorbird"})," 按钮平台为每个连接的继电器提供一个实体，为低光照/夜视（IR）阵列提供一个实体，并为重置 DoorBird 设备上的收藏夹提供一个实体。"]}),`
`,(0,i.jsxs)(r.h2,{id:"事件-1",children:[(0,i.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#事件-1",children:"#"}),"事件"]}),`
`,(0,i.jsxs)(r.p,{children:[(0,i.jsx)(r.code,{children:"doorbird"})," 事件平台为每个在",(0,i.jsx)(r.a,{href:"#schedules",children:"计划"}),"中配置了 HTTP(S) 调用的门铃或运动事件提供一个实体。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...n.R(),...e.components};return r?(0,i.jsx)(r,{...e,children:(0,i.jsx)(o,{...e})}):o(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fdoorbird.md"]={toc:[{id:"设置",text:"设置",depth:2},{id:"配置",text:"配置",depth:2},{id:"事件",text:"事件",depth:2},{id:"清除已注册的事件",text:"清除已注册的事件",depth:3},{id:"事件数据",text:"事件数据",depth:3},{id:"计划",text:"计划",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"摄像头",text:"摄像头",depth:2},{id:"图像",text:"图像",depth:2},{id:"按钮",text:"按钮",depth:2},{id:"事件-1",text:"事件",depth:2}],title:"DoorBird",headingTitle:"DoorBird",frontmatter:{title:"DoorBird",ha_release:.54,ha_domain:"doorbird",ha_integration_type:"device",ha_category:["Doorbells & intercoms"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@oblogic7","@bdraco","@flacjacket"],ha_platforms:["button","camera","event","image"],description:"有关如何将 DoorBird 视频门铃与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何将 DoorBird 视频门铃与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},s.d(r,{},{default:l})}}]);