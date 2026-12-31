"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4wp"],{qw(e,s,i){i.N(s);var n=i.r("X1"),t=i.r("l");function a(e){let s={a:"a",code:"code",div:"div",em:"em",h1:"h1",h2:"h2","iconify-icon":"iconify-icon",img:"img",li:"li",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...t.R(),...e.components},i=s["iconify-icon"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"概念与术语",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概念与术语",children:"#"}),"概念与术语"]}),`
`,(0,n.jsx)(s.p,{children:"Home Assistant 围绕一小组构建模块构建：集成、设备、实体、区域、自动化、脚本、场景和人员。"}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/concept-map.svg",alt:"构建模块之间的关系。集成提供设备或服务以及实体。设备或服务被放置在一个区域中，并包含一个或多个实体。实体可以覆盖其设备或服务的区域。自动化、脚本和场景使用实体、设备和区域。仪表盘显示实体，通常按区域分组。"})}),`
`,(0,n.jsxs)(s.h2,{id:"集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成",children:"#"}),"集成"]}),`
`,(0,n.jsxs)(s.p,{children:["集成是允许 Home Assistant 连接到其他软件和平台的软件组件。例如，飞利浦（Philips）的一款名为 Hue 的产品会使用 Philips Hue 集成，并允许 Home Assistant 与硬件控制器 Hue Bridge 通信。任何连接到 Hue Bridge 的、与 Home Assistant 兼容的 设备 都会在 Home Assistant 中显示为",(0,n.jsx)(s.a,{href:"#devices-and-services",children:"设备"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/integrations.png",alt:"集成页面截图，包含 Bluetooth、ESPHome 和 Met.no 等集成的卡片。每张卡片显示该集成拥有多少设备、服务或实体。"})}),`
`,(0,n.jsx)(s.p,{children:"一些集成卡片会显示图标："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"地球图标 [mdi:web] 表示此集成需要互联网。"}),`
`,(0,n.jsxs)(s.li,{children:["文件图标 [mdi:file-code-outline] 表示此集成不是通过 UI 设置的。您要么在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中设置了它，要么它是由另一个集成设置的依赖项。如果要配置它，您需要在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 文件中进行配置。"]}),`
`,(0,n.jsxs)(s.li,{children:["自定义图标 [mdi:package-variant] 表示这不是官方的 Home Assistant 集成，而是自定义制作的。它可以从其他来源安装，例如从",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/marketplace/index.html",children:"市场"}),"（以前称为 HACS）安装。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["有关兼容 集成 的完整列表，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/index.html",children:"集成"}),"文档。"]}),`
`,(0,n.jsxs)(s.p,{children:["添加 集成 后，硬件和/或数据会在 Home Assistant 中表示为",(0,n.jsx)(s.a,{href:"#devices-and-services",children:"设备和实体"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"发现",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发现",children:"#"}),"发现"]}),`
`,(0,n.jsxs)(s.p,{children:[`发现是 Home Assistant 自行查找兼容设备和服务的方式。
它会在您的网络上、插入系统的 USB 适配器上以及通过蓝牙查找它们。
您可以在 `,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下的 ",(0,n.jsx)(s.strong,{children:"已发现"}),` 部分看到结果。
`,(0,n.jsx)(s.strong,{children:"已发现"})," 部分中显示的项目在您选择 ",(0,n.jsx)(s.strong,{children:"添加"}),` 并按照屏幕上的步骤操作之前不会被添加。
要了解如何添加集成，请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/integrations/index.html#adding-an-integration",children:"添加集成"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"设备和服务",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备和服务",children:"#"}),"设备和服务"]}),`
`,(0,n.jsxs)(s.p,{children:["设备（device）是对一个或多个 实体 的逻辑分组。一个 设备 可以代表一个物理 设备，它可以拥有一个或多个传感器。这些传感器以与该 设备 关联的实体形式出现。例如，一个运动传感器表示为一个 设备。它可以提供运动检测、温度和光照强度作为 实体。实体具有状态，例如检测到运动时为 ",(0,n.jsx)(s.em,{children:"detected"}),"（已检测），没有运动时为 ",(0,n.jsx)(s.em,{children:"clear"}),"（无运动）。"]}),`
`,(0,n.jsxs)(s.p,{children:[`其中一些分组被称为服务而不是设备。
服务包含不属于硬件的某个对象的实体，例如在线提供商或程序。
例如，Met.no 天气服务提供包含您家天气预报的实体。
在 `,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 下，每个集成显示它拥有多少设备和服务。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/home-assistant-device_01.png",alt:"浴室中 Zigbee 运动传感器的设备页面。它显示设备信息、运动、照度和占用传感器实体、一个配置实体、电池电量等诊断实体以及最近活动。"})}),`
`,(0,n.jsx)(s.p,{children:"设备和实体在整个 Home Assistant 中都有使用。举几个例子："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding_dashboard/index.html",children:"仪表盘"}),"可以显示某个 实体 的状态。例如，灯是开还是关。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"#automations",children:"自动化"}),"可以由某个 实体 的状态变化触发。例如，运动传感器实体检测到运动并触发灯打开。"]}),`
`,(0,n.jsxs)(s.li,{children:["灯的预定义颜色和亮度设置可以保存为",(0,n.jsx)(s.a,{href:"#scenes",children:"场景"}),"。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{className:"img",style:{padding:"16px"},children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/home-assistant-device_02.png",alt:"Outdoor area on a dashboard with tiles for a door light, a flood light, a motion sensor, an illuminance sensor, and a temperature graph."})}),`
`,(0,n.jsxs)(s.h2,{id:"实体",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体",children:"#"}),"实体"]}),`
`,(0,n.jsx)(s.p,{children:"实体是 Home Assistant 中保存数据的基本构建模块。一个 实体 表示 Home Assistant 中的一个 传感器、actor 或功能。实体用于监控物理属性或控制其他 实体。一个 实体 通常是 设备 或 服务 的一部分。"}),`
`,(0,n.jsxs)(s.p,{children:[`每个实体都有一个 状态：它的当前值。
例如，灯是 `,(0,n.jsx)(s.code,{children:"on"})," 或 ",(0,n.jsx)(s.code,{children:"off"}),"，温度传感器显示 ",(0,n.jsx)(s.code,{children:"21.5"}),`。
每个实体还有一个实体 ID，例如 `,(0,n.jsx)(s.code,{children:"light.living_room_lamp"}),`。
Home Assistant 使用实体 ID 来引用实体，例如在自动化中。
要了解更多信息，请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/entities_domains/index.html",children:"实体与域"}),"和",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/state_object/index.html",children:"状态对象"}),"。"]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/entities.png",style:{border:"0",boxShadow:"none"},alt:"Entities table"}),"实体表。每一行代表一个实体。"]}),`
`,(0,n.jsxs)(s.h2,{id:"区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#区域",children:"#"}),"区域"]}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 中的区域是对 设备 和 实体 的逻辑分组，旨在匹配物理世界中的区域（或房间）：您的家。例如，",(0,n.jsx)(s.code,{children:"living room"}),` 区域将您客厅中的设备和实体分组。区域允许您针对整组设备执行动作。例如，关闭客厅中的所有灯。
区域可以分配给 楼层。
区域也可用于自动生成的卡片，例如`,(0,n.jsx)(s.a,{href:"/home-assistant/dashboards/area/index.html",children:"区域卡片"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"地理位置区域",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地理位置区域",children:"#"}),"地理位置区域"]}),`
`,(0,n.jsxs)(s.p,{children:[`地理位置区域是地图上围绕某个地点（例如您的家、办公室或学校）的圆形范围。
Home Assistant 使用地理位置区域进行`,(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/presence-detection/index.html",children:"存在检测"}),`，以了解人员所在的位置。
例如，当有人离开家时可以启动自动化。`]}),`
`,(0,n.jsxs)(s.p,{children:["地理位置区域与",(0,n.jsx)(s.a,{href:"#areas",children:"区域"}),`不同。
区域是您家的一部分，例如厨房或花园，并对其中的设备进行分组。
地理位置区域是地图上的一个位置。`]}),`
`,(0,n.jsxs)(s.p,{children:["在初始设置期间，Home Assistant 会在您家的位置创建",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zone/index.html#about-the-home-zone",children:"家庭地理位置区域"}),`。
您可以在 `,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/zones/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/zones.svg",alt:"Open Settings > Areas, labels & zones in your Home Assistant instance."})}),` 下添加自己的地理位置区域。
要了解如何添加和编辑地理位置区域，请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zone/index.html",children:"地理位置区域"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化",children:"#"}),"自动化"]}),`
`,(0,n.jsx)(s.p,{children:"自动化（automation）会在您家中发生某些变化时自动运行一组步骤。例如，在日落时打开客厅的灯。在可视化自动化编辑器中，一个自动化包含三个部分："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"当"}),`：触发器
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"触发器对变化做出反应并启动自动化，例如，日落时或运动传感器检测到运动时。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"并且如果"}),`：条件，这是可选的
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"条件是自动化继续执行所必须满足的测试，例如，有人在家。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"然后执行"}),`：动作
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"动作是自动化所做的事情，例如，打开灯、发送通知或激活场景。"}),`
`,(0,n.jsx)(s.li,{children:"您还可以在动作之间添加条件。只有当条件为真时，其后的动作才会运行。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["要了解 自动化 的基础知识，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/automation/basics/index.html",children:"自动化基础"}),"页面，或自己尝试",(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/automation/index.html",children:"创建自动化"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"脚本",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#脚本",children:"#"}),"脚本"]}),`
`,(0,n.jsxs)(s.p,{children:["脚本（script）是保存的步骤列表，在您启动它时运行，例如，通过仪表盘上的按钮、通过 Assist，或从某个 自动化 启动。一个步骤可以是一个 动作，例如打开灯，也可以是一个构建模块，例如等待几秒钟。与自动化不同，脚本没有触发器，因此它不会自行启动。当您想从多个地方启动相同的步骤，或者每次向脚本传递不同的值（例如消息或亮度级别）时，脚本非常有用。要了解如何创建和使用脚本，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/script_01.png",alt:"脚本编辑器截图，包含一个 Go to sleep 脚本。其步骤会关闭灯光、锁门、关闭百叶窗、设置恒温器、等待 30 秒并关闭床头灯。"})}),`
`,(0,n.jsxs)(s.h2,{id:"场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#场景",children:"#"}),"场景"]}),`
`,(0,n.jsxs)(s.p,{children:["场景允许您为 设备 创建预定义设置。类似于手机上的驾驶模式或汽车中的驾驶员配置文件，它可以改变环境以适合您。例如，您的 ",(0,n.jsx)(s.em,{children:"电影之夜"})," 场景 可以调暗落地灯、打开电视并关闭百叶窗。这可以保存为 场景，并且无需每次都设置各个 设备 即可使用。"]}),`
`,(0,n.jsxs)(s.p,{children:["要了解如何使用 场景，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/scene/index.html",children:"场景"}),"文档。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.img,{src:"/home-assistant/images/getting-started/scene_02.png",alt:"场景编辑器截图，包含一个电影之夜场景。它包含客厅中的电视插座、落地灯和百叶窗。"})}),`
`,(0,n.jsxs)(s.h2,{id:"应用",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用",children:"#"}),"应用"]}),`
`,(0,n.jsxs)(s.p,{children:["应用（App）是与 Home Assistant 在同一系统上运行的应用程序，例如文件编辑器。应用仅在 Home Assistant Operating System 上可用。详情请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/docs/apps-and-integrations/index.html#apps",children:"应用与集成"}),"。"]}),`
`,(0,n.jsxs)(s.p,{children:["最常用的应用之一是提供 Home Assistant 中",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/index.html#to-set-up-file-access-and-prepare-an-editor",children:"文件访问和编辑文件"}),"功能的应用。"]}),`
`,(0,n.jsxs)(s.h2,{id:"人员与用户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#人员与用户",children:"#"}),"人员与用户"]}),`
`,(0,n.jsx)(s.p,{children:"在 Home Assistant 中，人员和用户是两种不同的东西："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["人员代表您家庭中的某个人。Home Assistant 可以跟踪他们的存在，通常通过他们手机上的 Companion app。Home Assistant 将人员的 状态 显示为他们所在的 zone，例如 ",(0,n.jsx)(s.strong,{children:"Home"}),"，或者当他们不在任何地理位置区域中时显示为 ",(0,n.jsx)(s.strong,{children:"Away"}),"。人员可以显示在地图上，并用于 自动化。"]}),`
`,(0,n.jsx)(s.li,{children:"用户是登录账户。它是某人用来登录 Home Assistant 的账户。"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:`您家庭中的某个人可以同时拥有两者，也可以只拥有其中一个。
例如，孩子可以是人员而没有用户。此时 Home Assistant 会跟踪孩子的手机，但孩子无法登录。
壁挂式平板电脑可以拥有用户而没有人员。`}),`
`,(0,n.jsx)(s.p,{children:"每个用户具有以下访问级别之一："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"管理员可以更改设置、添加 集成 并管理其他用户。所有者是在初始设置期间创建的管理员账户。它无法被删除。"}),`
`,(0,n.jsxs)(s.li,{children:["其他用户可以使用仪表盘，但无法打开 ",(0,n.jsx)(s.strong,{children:"设置"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["您在 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})}),` 下管理人员和用户。
要了解如何添加和管理他们，请参阅`,(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html",children:"人员与用户配置"}),"。"]}),`
`,(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding_dashboard/",className:"link-card next-step",children:`
    `}),(0,n.jsx)(s.div,{className:"material-card text",children:(0,n.jsxs)(s.a,{href:"/home-assistant/getting-started/onboarding_dashboard/",className:"link-card next-step",children:[`
        `,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(i,{inline:"",icon:""}),"  Edit the dashboard"]}),`
        `,(0,n.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,n.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"</div>"})})})})}),`
`]})})]})}function r(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...t.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}r.__RSPRESS_PAGE_META={},r.__RSPRESS_PAGE_META["home-assistant%2Fgetting-started%2Fconcepts-terminology.md"]={toc:[{id:"集成",text:"集成",depth:2},{id:"发现",text:"发现",depth:2},{id:"设备和服务",text:"设备和服务",depth:2},{id:"实体",text:"实体",depth:2},{id:"区域",text:"区域",depth:2},{id:"地理位置区域",text:"地理位置区域",depth:2},{id:"自动化",text:"自动化",depth:2},{id:"脚本",text:"脚本",depth:2},{id:"场景",text:"场景",depth:2},{id:"应用",text:"应用",depth:2},{id:"人员与用户",text:"人员与用户",depth:2}],title:"概念与术语",headingTitle:"概念与术语",frontmatter:{title:"概念与术语",description:"Home Assistant 背后的核心概念：集成、设备、实体、区域、自动化和人员。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"Home Assistant 背后的核心概念：集成、设备、实体、区域、自动化和人员。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:r})}}]);