"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["giw"],{Mv1(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l");function t(e){let s={a:"a",code:"code",div:"div",h1:"h1",h2:"h2",h3:"h3","iconify-icon":"iconify-icon",img:"img",li:"li",ol:"ol",p:"p",path:"path",pre:"pre",span:"span",strong:"strong",svg:"svg",ul:"ul",...r.R(),...e.components},i=s["iconify-icon"];return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"设置存在检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置存在检测",children:"#"}),"设置存在检测"]}),`
`,(0,n.jsx)(s.p,{children:"存在检测让 Home Assistant 知道谁在家以及他们在哪里。这是你能提供给智能家居的最有用的信息之一，因为它能让你的自动化对人们的到来和离开做出反应："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"当你的孩子到达学校时收到通知"}),`
`,(0,n.jsx)(s.li,{children:"当你下班离开时打开空调"}),`
`]}),`
`,(0,n.jsxs)(s.p,{className:"img",children:[`
    `,(0,n.jsx)(s.img,{src:"/home-assistant/images/dashboards/map-card.png",alt:"Screenshot of the Map dashboard in Home Assistant showing four people, two of them at the home zone, one at a shop zone, and one on their own."}),`
    地图仪表盘，显示一个家庭地理位置区域、一个商店地理位置区域以及四个人的位置。
`]}),`
`,(0,n.jsxs)(s.h2,{id:"关于设置地理位置区域存在检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于设置地理位置区域存在检测",children:"#"}),"关于设置地理位置区域存在检测"]}),`
`,(0,n.jsxs)(s.p,{children:["设置地理位置区域存在检测有多种方法。一种方法是在手机上运行一个应用，向你的 Home Assistant 实例发送详细的位置信息。另一种检测存在的方法是检查哪些 设备 连接到了网络。如果你有一台",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/integrations/category/presence_location/network_presence/",rel:"noopener noreferrer",target:"_blank",children:"受支持的路由器"}),"，就可以这样做。通过利用路由器已经掌握的信息，你可以检测人们是否在家。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用手机添加地理位置区域存在检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用手机添加地理位置区域存在检测",children:"#"}),"使用手机添加地理位置区域存在检测"]}),`
`,(0,n.jsxs)(s.h3,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/installation/index.html",children:"已安装 Home Assistant"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/onboarding/index.html",children:"已完成入门引导步骤"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/remote/index.html",children:"已启用远程访问"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`最简单的方法是启用
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.a,{href:"https://nabucasa.com/config/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Link"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`手机：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Android（Android 6 或更高版本）或 iPhone（iOS 16.4 或更高版本）"}),`
`,(0,n.jsx)(s.li,{children:"带有互联网访问功能的手机套餐"}),`
`,(0,n.jsx)(s.li,{children:"能够访问运行 Home Assistant 的本地网络"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["在手机上",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/getting_started/",rel:"noopener noreferrer",target:"_blank",children:"安装了 Home Assistant Companion 应用"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在设置过程中，请确保授予",(0,n.jsx)(s.strong,{children:"位置访问权限"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["位置访问权限会为该设备创建一个 ",(0,n.jsx)(s.code,{children:"device_tracker"})," 实体（entity）。此实体可用于自动化和条件中。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"使用手机添加地理位置区域存在检测-1",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用手机添加地理位置区域存在检测-1",children:"#"}),"使用手机添加地理位置区域存在检测"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在手机上打开 Home Assistant Companion 应用并登录你的 Home Assistant 实例。"}),`
`,(0,n.jsxs)(s.li,{children:["当应用请求位置权限时，选择",(0,n.jsx)(s.strong,{children:"分享我的位置"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`然后，允许始终访问位置，这样即使应用未打开，Home Assistant 也能获取你的位置：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["在 iPhone 上，先选择",(0,n.jsx)(s.strong,{children:"使用应用期间允许"}),"，然后当手机再次询问时选择",(0,n.jsx)(s.strong,{children:"始终允许"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 Android 6 到 9 上，选择",(0,n.jsx)(s.strong,{children:"允许"}),"。这也会在应用未打开时允许位置访问。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 Android 10 上，选择",(0,n.jsx)(s.strong,{children:"始终允许"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["在 Android 11 及更高版本上，第一次提示不会提供",(0,n.jsx)(s.strong,{children:"始终允许"}),"选项。请允许在使用应用期间访问。然后，在手机设置中该应用的位置权限里，选择",(0,n.jsx)(s.strong,{children:"始终允许"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"，查找新添加的集成（integration）：",(0,n.jsx)(s.strong,{children:"Mobile App"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["选择 ",(0,n.jsx)(s.strong,{children:"Mobile App"})," 集成，然后选择你的手机。"]}),`
`,(0,n.jsx)(s.li,{children:"结果：设备页面打开。你会看到你的手机名称及其实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要在地图上查看手机的位置，请打开",(0,n.jsx)(s.strong,{children:"地图"}),`仪表盘。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"你现在会在地图上看到一个带有你的照片或姓名首字母的标记。"}),`
`,(0,n.jsxs)(s.li,{children:["它悬浮在手机的当前位置上方。在",(0,n.jsx)(s.strong,{children:"人员"}),"下，你被列为",(0,n.jsx)(s.strong,{children:"我"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["要查看详细信息，请选择该标记，然后选择",(0,n.jsx)(s.strong,{children:"更多信息"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["打开",(0,n.jsx)(s.strong,{children:"属性"}),"列表，查看手机的",(0,n.jsx)(s.strong,{children:"纬度"}),"、",(0,n.jsx)(s.strong,{children:"经度"}),"以及信息的",(0,n.jsx)(s.strong,{children:"来源"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["来源是该设备的 ",(0,n.jsx)(s.code,{children:"device_tracker"})," 实体，例如 ",(0,n.jsx)(s.code,{children:"device_tracker.pixel_7_pro"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要查看实体详情和历史记录，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/entities/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/entities.svg",alt:"Open Settings > Devices & services > Entities in your Home Assistant instance."})}),"，在搜索框中输入 ",(0,n.jsx)(s.code,{children:"devi"}),"，然后从列表中选择你的 ",(0,n.jsx)(s.code,{children:"device_tracker"})," 实体。"]}),`
`,(0,n.jsxs)(s.li,{children:["检查你的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/zone/index.html",children:"地理位置区域"}),`，为自动化做好准备。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"你的家庭地理位置区域在入门引导时已设置，但你可以编辑它。"}),`
`,(0,n.jsxs)(s.li,{children:[`如果你想基于其他地理位置区域进行自动化，可以添加其他区域。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["例如，如果你想在离开办公室时启动供暖，可以添加一个名为 ",(0,n.jsx)(s.strong,{children:"Office"})," 的地理位置区域。"]}),`
`,(0,n.jsx)(s.li,{children:"在这种情况下，离开办公室区域将是一个自动化 触发器。"}),`
`,(0,n.jsx)(s.li,{children:"你也可以将位置信息用作自动化 条件，例如，当你有一个在日落时开灯的自动化，但仅在你在家时才执行。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"为家中的其他人员添加存在检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为家中的其他人员添加存在检测",children:"#"}),"为家中的其他人员添加存在检测"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:[`对于每个需要存在检测的人员，添加一个设备追踪器（例如，他们的手机）。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["你也可以使用智能手表进行存在检测。为此，请在该设备上安装 ",(0,n.jsx)(s.a,{href:"https://companion.home-assistant.io/docs/getting_started/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion 应用"}),"。请确保允许位置追踪。"]}),`
`,(0,n.jsx)(s.li,{children:"要将其用于家庭以外的地理位置区域存在检测，智能手表需要移动数据套餐。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open Settings > People in your Home Assistant instance."})})," 并选择该人员。"]}),`
`,(0,n.jsxs)(s.li,{children:["向下滚动，在",(0,n.jsx)(s.strong,{children:"选择属于此人员的设备"}),"下，选择该设备。"]}),`
`]}),`
`,(0,n.jsx)(s.a,{href:"/home-assistant/getting-started/join-the-community/",className:"link-card next-step",children:`
    `}),(0,n.jsx)(s.div,{className:"material-card text",children:(0,n.jsxs)(s.a,{href:"/home-assistant/getting-started/join-the-community/",className:"link-card next-step",children:[`
        `,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(i,{inline:"",icon:""}),"  Join the Community"]}),`
        `,(0,n.jsx)(s.svg,{viewBox:"0 0 24 24",children:(0,n.jsx)(s.path,{d:"M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z"})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"txt",children:(0,n.jsx)(s.code,{children:(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{children:"</div>"})})})})}),`
`]})})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fgetting-started%2Fpresence-detection.md"]={toc:[{id:"关于设置地理位置区域存在检测",text:"关于设置地理位置区域存在检测",depth:2},{id:"使用手机添加地理位置区域存在检测",text:"使用手机添加地理位置区域存在检测",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"使用手机添加地理位置区域存在检测-1",text:"使用手机添加地理位置区域存在检测",depth:3},{id:"为家中的其他人员添加存在检测",text:"为家中的其他人员添加存在检测",depth:2}],title:"设置存在检测",headingTitle:"设置存在检测",frontmatter:{title:"设置存在检测",description:"在 Home Assistant 中设置存在检测，以便在人们到家或离开时触发自动化。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"在 Home Assistant 中设置存在检测，以便在人们到家或离开时触发自动化。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);