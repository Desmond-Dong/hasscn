"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["bbk"],{UVX(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"管理仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理仪表盘",children:"#"}),"管理仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"您可以在 Home Assistant 中定义多个仪表盘。每个仪表盘都可以添加到侧边栏。这样就可以为家中的每个部分创建单独的控制仪表盘。"}),`
`,(0,n.jsxs)(e.p,{children:["在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 下，您可以看到自己的仪表盘以及预定义的内置仪表盘。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/dashboard-manage-01.png",alt:"Screenshot of the dashboard list"}),`
仪表盘列表的截图。
`]}),`
`,(0,n.jsxs)(e.h2,{id:"home-assistant-内置仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#home-assistant-内置仪表盘",children:"#"}),"Home Assistant 内置仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:[`Home Assistant 开箱即提供内置仪表盘。
您无法删除内置仪表盘，并且只能对内置仪表盘进行有限程度的编辑。
在仪表盘列表中，这些仪表盘的`,(0,n.jsx)(e.strong,{children:"类型"}),"列显示为",(0,n.jsx)(e.strong,{children:"内置"}),"。"]}),`
`,(0,n.jsxs)(e.h3,{id:"默认显示在侧边栏中的仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认显示在侧边栏中的仪表盘",children:"#"}),"默认显示在侧边栏中的仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"以下仪表盘默认显示在侧边栏中："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#overview-dashboard",children:"概览仪表盘"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#activity-dashboard",children:"活动仪表盘"})}),`
`,(0,n.jsx)(e.li,{children:"能源仪表盘"}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#history-dashboard",children:"历史仪表盘"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#map-dashboard",children:"地图仪表盘"})}),`
`,(0,n.jsx)(e.li,{children:(0,n.jsx)(e.a,{href:"#to-do-lists-dashboard",children:"待办事项列表仪表盘"})}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘仅在它被设置为您的默认仪表盘时才会显示在侧边栏中。
如果您将另一个仪表盘设置为默认，则该仪表盘会改为显示在侧边栏中。`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"地图"}),`仪表盘是一个例外。
Home Assistant 开箱即提供`,(0,n.jsx)(e.strong,{children:"地图"}),"仪表盘，但您可以像自己的仪表盘一样重命名或删除它，因此",(0,n.jsx)(e.strong,{children:"类型"}),"列显示为",(0,n.jsx)(e.strong,{children:"用户创建"}),`。
要更改卡片，请`,(0,n.jsx)(e.a,{href:"#taking-control-of-a-generated-dashboard",children:"接管"}),(0,n.jsx)(e.strong,{children:"地图"}),"仪表盘。"]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
`,(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/dashboards-out-of-the-box.png",alt:"Screenshot of the dashboard list on a new installation"}),`
全新安装时仪表盘列表的截图。
`]}),`
`,(0,n.jsxs)(e.h3,{id:"默认仅显示在仪表盘列表中的仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#默认仅显示在仪表盘列表中的仪表盘",children:"#"}),"默认仅显示在仪表盘列表中的仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["有些内置仪表盘默认不显示在侧边栏中，但会列在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 下："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"灯光"}),"仪表盘显示您的 lights，按 楼层 和 区域 分组。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"安防"}),`仪表盘显示与安防相关的 设备，按楼层和区域分组。
有关更多信息，请参阅`,(0,n.jsx)(e.a,{href:"#security-dashboard",children:"安防仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"气候"}),"仪表盘显示您的气候设备，按楼层和区域分组。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"维护"}),`仪表盘显示您的电池 实体，按楼层和区域分组。
低电量会被高亮显示，因此您可以一眼看出哪些电池需要关注。`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["并非所有预定义仪表盘都列在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 下。例如，",(0,n.jsx)(e.strong,{children:"活动"}),"和",(0,n.jsx)(e.strong,{children:"历史"}),"仪表盘由它们各自的集成（integration）提供支持。"]}),`
`,(0,n.jsxs)(e.h3,{id:"概览仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概览仪表盘",children:"#"}),"概览仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘是您在初始设置后看到的第一个页面。
Home Assistant 会根据您的设备和您的 区域 生成它，并使其保持最新。
当您添加设备或创建区域时，它会自动显示在`,(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘上，无需您做任何操作。
从`,(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘，您可以打开每个区域的仪表盘，以及灯光、气候或媒体播放器等主题的仪表盘。"]}),`
`,(0,n.jsx)(e.p,{children:`在顶部，您会看到您的收藏夹和您的区域。
灯光和气候等主题的摘要会告诉您家中的情况。`}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/overview-dashboard.png",alt:"概览仪表盘，包含欢迎消息、收藏夹部分、按楼层分组的区域磁贴，以及灯光、气候、安防、媒体播放器、维护和能源的摘要"})}),`
`,(0,n.jsxs)(e.h4,{id:"个性化概览仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#个性化概览仪表盘",children:"#"}),"个性化概览仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以决定",(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘顶部显示什么内容以及显示哪些摘要。
仪表盘的其余部分会跟随您的设备和区域。`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在侧边栏中，选择",(0,n.jsx)(e.strong,{children:"概览"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在右上角，选择",(0,n.jsx)(e.strong,{children:"编辑概览"}),` [mdi:pencil]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"在手机或窄窗口中，请先选择菜单 [mdi:dots-vertical]。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["结果：会打开",(0,n.jsx)(e.strong,{children:"编辑概览页面"}),"对话框。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/overview-edit-dialog.png",alt:"编辑概览页面对话框，包含个性化与摘要部分"})}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要隐藏问候语，请关闭",(0,n.jsx)(e.strong,{children:"欢迎消息"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要将实体固定到仪表盘顶部，请在",(0,n.jsx)(e.strong,{children:"收藏实体"}),"下选择",(0,n.jsx)(e.strong,{children:"添加收藏"}),`并选择该实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"对每个要固定的实体重复此步骤。"}),`
`,(0,n.jsxs)(e.li,{children:["要移除或重新排序收藏夹，请参阅",(0,n.jsxs)(e.a,{href:"#adding-removing-and-reordering-favorites-on-the-overview-dashboard",children:["在",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘上添加、移除和重新排序收藏夹"]}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要仅显示您自己挑选的实体，请关闭",(0,n.jsx)(e.strong,{children:"建议实体"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"建议仅使用您的收藏夹留出的空间。如果您的收藏夹填满了该部分，则不会显示建议，并且您无法更改此设置。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"摘要"}),`下，关闭您不需要的摘要。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["只有当有内容可显示时，摘要才会出现在仪表盘上。例如，",(0,n.jsx)(e.strong,{children:"灯光"}),"至少需要一个灯。"]}),`
`,(0,n.jsx)(e.li,{children:"要更改它们的顺序，请通过手柄 [mdi:drag-horizontal-variant] 拖动摘要。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要添加指向 Home Assistant 其他页面的链接，请选择",(0,n.jsx)(e.strong,{children:"添加快捷方式"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["输入",(0,n.jsx)(e.strong,{children:"导航路径"}),"和",(0,n.jsx)(e.strong,{children:"标签"}),"，并选择",(0,n.jsx)(e.strong,{children:"图标"}),"和",(0,n.jsx)(e.strong,{children:"颜色"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：该快捷方式会作为磁贴添加到摘要中。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘会显示您的更改。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘按区域组织您的设备。
要充分利用它，请`,(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#creating-an-area",children:"创建您的区域"}),"并",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-an-area-to-multiple-items",children:"将您的设备分配到这些区域"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"在概览仪表盘上移动卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在概览仪表盘上移动卡片",children:"#"}),"在概览仪表盘上移动卡片"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会为您安排",(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘上的卡片，因此您无法逐张移动卡片。
您可以通过以下方式更改卡片的顺序：`]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要在仪表盘顶部显示某个实体，请",(0,n.jsx)(e.a,{href:"#adding-removing-and-reordering-favorites-on-the-overview-dashboard",children:"将其添加到您的收藏夹"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要更改楼层和区域的顺序，请按照",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#reordering-areas-on-built-in-dashboards",children:"在内置仪表盘上重新排序区域"}),"中的步骤操作。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[`要自行安排每张卡片，请使用您自己创建的仪表盘。
有关步骤，请参阅`,(0,n.jsx)(e.a,{href:"#creating-a-new-dashboard",children:"创建新仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"从概览仪表盘删除卡片",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从概览仪表盘删除卡片",children:"#"}),"从概览仪表盘删除卡片"]}),`
`,(0,n.jsxs)(e.p,{children:["Home Assistant 会为您创建",(0,n.jsx)(e.strong,{children:"概览"}),`仪表盘上的卡片，因此您无法逐张删除卡片。
要移除卡片，请隐藏其实体。
隐藏的实体仍会继续工作，但 Home Assistant 为您创建的仪表盘将不再显示它。`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘上，打开显示该卡片的区域或摘要。"]}),`
`,(0,n.jsxs)(e.li,{children:[`选择卡片上的名称。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：会打开该实体的 更多信息对话框。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在对话框右上角，选择",(0,n.jsx)(e.strong,{children:"设置"})," [mdi:cog-outline]。"]}),`
`,(0,n.jsxs)(e.li,{children:["关闭",(0,n.jsx)(e.strong,{children:"可见"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"更新"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：该卡片不再显示在",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘上。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["要再次显示该卡片，请按照",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#hiding-an-entity",children:"隐藏实体"}),"中的步骤操作，并打开",(0,n.jsx)(e.strong,{children:"可见"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"在概览仪表盘上添加移除和重新排序收藏夹",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在概览仪表盘上添加移除和重新排序收藏夹",children:"#"}),"在概览仪表盘上添加、移除和重新排序收藏夹"]}),`
`,(0,n.jsxs)(e.p,{children:["收藏夹显示在",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘顶部，因此您可以快速访问它们。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘上，选择",(0,n.jsx)(e.strong,{children:"编辑概览"}),` [mdi:pencil]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"在手机或窄窗口中，请先选择菜单 [mdi:dots-vertical]。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要添加收藏，请在",(0,n.jsx)(e.strong,{children:"收藏实体"}),"下选择",(0,n.jsx)(e.strong,{children:"添加收藏"}),`，然后选择该实体。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"要添加更多收藏，请重复此步骤。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["要移除收藏，请选择其旁边的",(0,n.jsx)(e.strong,{children:"删除"})," [mdi:delete]。"]}),`
`,(0,n.jsx)(e.li,{children:"要更改收藏夹的顺序，请通过手柄 [mdi:drag-horizontal-variant] 拖动收藏。"}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：",(0,n.jsx)(e.strong,{children:"收藏夹"}),"部分会按新顺序显示您的收藏夹。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"故障排除实体未显示",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除实体未显示",children:"#"}),"故障排除：实体未显示"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["并非所有设备或实体类型都会自动添加到",(0,n.jsx)(e.strong,{children:"概览"}),"仪表盘。"]}),`
`,(0,n.jsxs)(e.li,{children:["确保该实体已",(0,n.jsx)(e.a,{href:"/home-assistant/docs/organizing/areas/index.html#assigning-an-area-to-multiple-items",children:"分配到区域"}),"，然后再次检查仪表盘。"]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"历史仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#历史仪表盘",children:"#"}),"历史仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["预定义的",(0,n.jsx)(e.strong,{children:"历史"}),"仪表盘由",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/history/index.html",children:"历史集成"}),"提供支持。要了解所使用的数据源以及如何导出数据，请参阅历史集成的文档。"]}),`
`,(0,n.jsxs)(e.h3,{id:"活动仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#活动仪表盘",children:"#"}),"活动仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["预定义的",(0,n.jsx)(e.strong,{children:"活动"}),"仪表盘由",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/logbook/index.html",children:"活动集成"}),"提供支持。要控制显示或过滤哪些事件，请参阅活动集成的文档。"]}),`
`,(0,n.jsxs)(e.h3,{id:"地图仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地图仪表盘",children:"#"}),"地图仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["预定义的",(0,n.jsx)(e.strong,{children:"地图"}),"仪表盘由",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/map/index.html",children:"地图卡片"}),"填充。在地图上，您可以看到您的",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/map/index.html#people-devices-and-zones-in-a-panel-view",children:"人员、设备和地理位置区域"}),"及其最近的活动。"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以像编辑其他任何仪表盘一样编辑此仪表盘。例如，如果您愿意，可以编辑",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/views/index.html",children:"视图"}),"以使用",(0,n.jsx)(e.strong,{children:"侧边栏"}),"代替默认的",(0,n.jsx)(e.strong,{children:"面板"}),"视图类型。",(0,n.jsx)(e.strong,{children:"人员"}),"、",(0,n.jsx)(e.strong,{children:"设备"}),"和",(0,n.jsx)(e.strong,{children:"地理位置区域"}),"选项卡仅在",(0,n.jsx)(e.strong,{children:"面板"}),"视图类型中可用，因此切换后它们将不再显示。要更改地图的外观（例如其",(0,n.jsx)(e.strong,{children:"地图样式"}),"），请编辑地图卡片并展开",(0,n.jsx)(e.strong,{children:"外观"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["底图来自",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/map_tiles/index.html",children:"地图瓦片"}),`集成，无需设置。
如果您想要另一张地图，例如包含其他实体或设置，您可以从`,(0,n.jsx)(e.strong,{children:"地图"}),"模板",(0,n.jsx)(e.a,{href:"#creating-a-new-dashboard",children:"创建新仪表盘"}),`。
要选择它显示哪些实体，请`,(0,n.jsx)(e.a,{href:"#taking-control-of-a-generated-dashboard",children:"接管"}),`新仪表盘，然后编辑其地图卡片。
有关设置，请参阅`,(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/map/index.html#card-settings",children:"地图卡片"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"地图与在场检测",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#地图与在场检测",children:"#"}),"地图与在场检测"]}),`
`,(0,n.jsxs)(e.p,{children:["如果您在地图上看到",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/person/index.html",children:"人员"}),"，则表示您已连接了支持",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/index.html#presence-detection",children:"在场检测"}),"的设备。例如，如果您的手机上安装了 ",(0,n.jsx)(e.a,{href:"https://companion.home-assistant.io/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant Companion App"})," 并允许位置跟踪，就会出现这种情况。"]}),`
`,(0,n.jsxs)(e.h3,{id:"待办事项列表仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#待办事项列表仪表盘",children:"#"}),"待办事项列表仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["预定义的",(0,n.jsx)(e.strong,{children:"待办事项列表"}),"仪表盘由",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/todo/index.html",children:"待办事项集成"}),"提供支持。要了解如何使用待办事项和购物清单，请参阅待办事项列表集成的文档。"]}),`
`,(0,n.jsxs)(e.h3,{id:"安防仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#安防仪表盘",children:"#"}),"安防仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["预定义的",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘显示与安防相关的实体信息，即："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"用于警报控制面板、锁、摄像头、门、卷帘、运动传感器和其他二进制传感器的卡片。您可以按楼层和区域对这些卡片进行分组。"}),`
`,(0,n.jsxs)(e.li,{children:["一个",(0,n.jsx)(e.strong,{children:"活动"}),"部分，以时间倒序显示过去 24 小时内您的安防相关实体的变化。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["您可以将以下部分添加到",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘："]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"收藏夹"}),"部分可让您固定最常查看的实体，使它们始终显示在顶部附近。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"活动警报"}),"部分仅在您选择的一个或多个实体需要注意时才会出现，例如门未关或烟雾探测器正在触发。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"向安防仪表盘添加收藏夹",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向安防仪表盘添加收藏夹",children:"#"}),"向安防仪表盘添加收藏夹"]}),`
`,(0,n.jsxs)(e.p,{children:["要将安防相关实体的收藏添加到",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"，并从列表中选择",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘。"]}),`
`,(0,n.jsx)(e.li,{children:"在右上角，选择 [mdi:pencil] 图标。"}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"收藏实体"}),"下，选择",(0,n.jsx)(e.strong,{children:"添加收藏"}),"，然后从列表中选择要固定到页面顶部的实体。您可以选择多个收藏。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h4,{id:"向安防仪表盘添加活动警报",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#向安防仪表盘添加活动警报",children:"#"}),"向安防仪表盘添加活动警报"]}),`
`,(0,n.jsxs)(e.p,{children:["要在",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘上显示安防相关实体的警报："]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"，并从列表中选择",(0,n.jsx)(e.strong,{children:"安防"}),"仪表盘。"]}),`
`,(0,n.jsx)(e.li,{children:"在屏幕右上角，选择 [mdi:pencil] 按钮。"}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"活动警报实体"}),"下，选择",(0,n.jsx)(e.strong,{children:"添加实体"}),"，然后从列表中选择要监控的实体。您可以选择多个实体。"]}),`
`,(0,n.jsxs)(e.li,{children:[`对于每个添加的实体，选择一种显示类型：
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"警报"}),"用于需要立即关注的问题，例如烟雾探测器报警。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"警告"}),"用于不太紧急的问题，例如窗户未关。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"网页仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网页仪表盘",children:"#"}),"网页仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:[`另一个可用（但非默认）的仪表盘是网页仪表盘。网页仪表盘允许您向仪表盘添加并嵌入网页。
这可以是来自互联网的网页，也可以是来自本地机器或设备（如路由器或 NAS）的本地网页。网页仪表盘使用`,(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/iframe/index.html",children:"网页卡片"}),"。"]}),`
`,(0,n.jsx)(e.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-04/dashboard-webpage.png",alt:"Screenshots showing addition of a new webpage dashboard to Home Assistant, embedding the Home Assistant website."}),`
`,(0,n.jsxs)(e.p,{children:["此仪表盘取代了旧的 iFrame 面板(",(0,n.jsx)(e.code,{children:"iframe_panel"}),")。如果您在 YAML 配置中已有配置好的面板，Home Assistant 将在升级时自动将它们迁移到新的网页仪表盘。"]}),`
`,(0,n.jsx)(e.img,{className:"no-shadow",src:"/home-assistant/images/blog/2024-04/embedded-home-assistant-website.png",alt:"Screenshot showing the Home Assistant website embedded into the Home Assistant frontend using a webpage dashboard."}),`
`,(0,n.jsx)(e.p,{children:"请注意，由于某些网站实施的安全限制，并非每个网页都可以嵌入。这些限制由您的浏览器强制执行，并阻止将它们嵌入到 Home Assistant 仪表盘中。"}),`
`,(0,n.jsxs)(e.h2,{id:"设置默认仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置默认仪表盘",children:"#"}),"设置默认仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:`默认仪表盘是您打开 Home Assistant 时显示的仪表盘。
它列在侧边栏顶部。
您可以为所有用户设置默认仪表盘，并且每个用户都可以选择个人的默认仪表盘。
个人默认仪表盘的优先级高于所有用户的默认仪表盘。`}),`
`,(0,n.jsxs)(e.h3,{id:"为所有用户设置默认仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为所有用户设置默认仪表盘",children:"#"}),"为所有用户设置默认仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"前提条件："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"您需要管理员权限。"}),`
`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要设置为默认的仪表盘右侧，选择",(0,n.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"设为默认"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["对于已经是默认的仪表盘，",(0,n.jsx)(e.strong,{children:"设为默认"}),"不可用。"]}),`
`,(0,n.jsxs)(e.li,{children:[(0,n.jsx)(e.strong,{children:"仅限管理员"}),"的仪表盘不能作为默认仪表盘。如果仍要将其设为默认，请先关闭该仪表盘的",(0,n.jsx)(e.strong,{children:"仅限管理员"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"设为默认仪表盘？"}),"对话框中，选择",(0,n.jsx)(e.strong,{children:"确定"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：Home Assistant 会向所有未选择个人默认仪表盘的用户显示该仪表盘。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h3,{id:"更改您自己的默认仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您自己的默认仪表盘",children:"#"}),"更改您自己的默认仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:`更改您自己的默认仪表盘不需要管理员权限。
您的选择会应用于您登录的每台设备上的您的账户。`}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/profile_preferences/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/profile_preferences.svg",alt:"Open User profile > Appearance in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在",(0,n.jsx)(e.strong,{children:"仪表盘"}),"旁边，选择您的默认仪表盘。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/dashboard-change-your-default.png",alt:"更改您自己的默认仪表盘"})}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要再次使用所有用户的默认仪表盘，请选择",(0,n.jsx)(e.strong,{children:"自动（使用系统设置）"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要在壁挂平板上使用不同的默认仪表盘，请使用单独的用户在壁挂平板上登录。"}),`
`,(0,n.jsxs)(e.h2,{id:"创建新仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建新仪表盘",children:"#"}),"创建新仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:[`内置仪表盘是为您生成的，因此您无法在它们上面放置自己的卡片。
当您想自行决定什么内容放在哪里时，请创建您自己的仪表盘。
内置仪表盘保持原样，但您仍然可以调整其中一些。
例如，您可以`,(0,n.jsx)(e.a,{href:"#personalizing-the-overview-dashboard",children:"个性化概览仪表盘"}),"并",(0,n.jsx)(e.a,{href:"#adding-favorites-to-the-security-dashboard",children:"向安防仪表盘添加收藏夹"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"添加仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:[`选择如何开始。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要从空仪表盘开始，请选择",(0,n.jsx)(e.strong,{children:"从零开始的新仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要从模板开始，请在",(0,n.jsx)(e.strong,{children:"仪表盘"}),"下选择它。例如",(0,n.jsx)(e.strong,{children:"概览（旧版）"}),"和",(0,n.jsx)(e.strong,{children:"地图"}),"。从模板创建的仪表盘是为您生成的。要更改其卡片，请",(0,n.jsx)(e.a,{href:"#taking-control-of-a-generated-dashboard",children:"接管"}),"它。"]}),`
`,(0,n.jsxs)(e.li,{children:["要显示网页，请参阅",(0,n.jsx)(e.a,{href:"#webpage-dashboard",children:"网页仪表盘"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在",(0,n.jsx)(e.strong,{children:"添加新仪表盘"}),"对话框中，输入",(0,n.jsx)(e.strong,{children:"标题"}),"并选择",(0,n.jsx)(e.strong,{children:"图标"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["Home Assistant 会根据标题填写 ",(0,n.jsx)(e.strong,{children:"URL"}),"。如果您之后更改标题，URL 保持不变。"]}),`
`,(0,n.jsxs)(e.li,{children:["要仅向管理员显示该仪表盘，请打开",(0,n.jsx)(e.strong,{children:"仅限管理员"}),"。有关更多信息，请参阅",(0,n.jsx)(e.a,{href:"#making-a-dashboard-admin-only",children:"将仪表盘设为仅限管理员"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["要从侧边栏打开该仪表盘，请保持",(0,n.jsx)(e.strong,{children:"添加到侧边栏"}),"开启。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该仪表盘会添加到仪表盘列表中。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"编辑新仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#编辑新仪表盘",children:"#"}),"编辑新仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"编辑仪表盘的方式取决于您如何创建它："}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果您从模板（例如",(0,n.jsx)(e.strong,{children:"概览（旧版）"}),"或",(0,n.jsx)(e.strong,{children:"地图"}),"）创建它，则它是为您生成的。要更改它，请先",(0,n.jsx)(e.a,{href:"#taking-control-of-a-generated-dashboard",children:"接管"}),"它。然后您可以编辑模板创建的卡片。"]}),`
`,(0,n.jsx)(e.li,{children:"如果您从零开始创建它，则它已准备好编辑。请按照以下步骤操作。"}),`
`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要打开您的新仪表盘，请前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 并在列表中选择它。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["如果您保持",(0,n.jsx)(e.strong,{children:"添加到侧边栏"}),"开启，您也可以在侧边栏中选择其名称。"]}),`
`,(0,n.jsxs)(e.li,{children:["结果：该仪表盘有一个视图。该视图使用",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/sections/index.html",children:"分区视图"}),"布局，并有一个名为",(0,n.jsx)(e.strong,{children:"新分区"}),"的分区。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在右上角，选择",(0,n.jsx)(e.strong,{children:"编辑仪表盘"})," [mdi:pencil]。"]}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在窄屏（如手机）上，此选项可能位于",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 下。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["在该分区中，选择",(0,n.jsx)(e.strong,{children:"添加卡片"})," [mdi:plus]。"]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"选择如何添加卡片。"}),`
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["要从您的设备开始，请在",(0,n.jsx)(e.strong,{children:"按实体"}),"选项卡上选择一个或多个实体。然后选择一张建议的卡片。卡片会立即添加。"]}),`
`,(0,n.jsxs)(e.li,{children:["要先选择卡片类型，请在",(0,n.jsx)(e.strong,{children:"按卡片"}),"选项卡上选择卡片。根据需要调整卡片，然后选择",(0,n.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"结果：卡片会显示在该分区中。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsx)(e.p,{children:"要重新排列卡片，请将它们拖动到新位置。"}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["要撤销或重做更改，请选择仪表盘顶部的",(0,n.jsx)(e.strong,{children:"撤销"}),"或",(0,n.jsx)(e.strong,{children:"重做"}),"。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsx)(e.img,{src:"/home-assistant/images/dashboards/dashboard-undo-redo.png",alt:"仪表盘顶部的撤销和重做按钮"})}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:[`
`,(0,n.jsxs)(e.p,{children:["完成后，在右上角选择",(0,n.jsx)(e.strong,{children:"完成"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:["从这里，您可以",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/badges/index.html#adding-a-badge-to-your-dashboard",children:"添加徽章"}),"、",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/cards/index.html#adding-cards-to-your-dashboard",children:"添加更多卡片"}),"或",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/views/index.html#adding-a-view-to-a-dashboard",children:"添加视图"}),"。"]}),`
`,(0,n.jsxs)(e.h2,{id:"接管生成的仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接管生成的仪表盘",children:"#"}),"接管生成的仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["您从模板（例如",(0,n.jsx)(e.strong,{children:"概览（旧版）"}),`）创建的仪表盘是为您生成的。
当您添加新设备时，Home Assistant 会使其保持最新。
要逐张更改其卡片，请接管它。
之后，该仪表盘不再自行更新，并且您无法撤销此步骤。
要再次获得生成的仪表盘，请从模板`,(0,n.jsx)(e.a,{href:"#creating-a-new-dashboard",children:"创建新仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.p,{children:["您无法接管",(0,n.jsx)(e.a,{href:"#overview-dashboard",children:"概览仪表盘"}),`。
您无需接管从零开始创建的仪表盘。`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["打开该仪表盘，并在右上角选择",(0,n.jsx)(e.strong,{children:"编辑仪表盘"}),` [mdi:pencil]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：会打开",(0,n.jsx)(e.strong,{children:"编辑仪表盘"}),"对话框。对于",(0,n.jsx)(e.strong,{children:"概览（旧版）"}),"，您可以在此处选择",(0,n.jsx)(e.strong,{children:"要显示的区域"}),"，而无需接管。"]}),`
`,(0,n.jsxs)(e.li,{children:["对于某些模板（例如",(0,n.jsx)(e.strong,{children:"地图"}),"），会直接打开",(0,n.jsx)(e.strong,{children:"接管您的仪表盘"}),"对话框。在这种情况下，请继续执行第 3 步。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在对话框中，选择三点 [mdi:dots-vertical] 菜单，然后选择",(0,n.jsx)(e.strong,{children:"接管"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["阅读对话框中的文本。要继续，请选择",(0,n.jsx)(e.strong,{children:"接管"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：您现在可以更改该仪表盘的卡片。有关步骤，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/cards/index.html",children:"仪表盘卡片"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"为仪表盘设置背景",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为仪表盘设置背景",children:"#"}),"为仪表盘设置背景"]}),`
`,(0,n.jsxs)(e.p,{children:["您可以为整个仪表盘设置背景图像。背景显示在仪表盘所有视图的后面，除非某个视图有",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/views/index.html#background",children:"自己的背景"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["打开仪表盘。在屏幕右上角，选择",(0,n.jsx)(e.strong,{children:"编辑仪表盘"}),` [mdi:pencil]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["在窄屏（如手机）上，此选项可能位于",(0,n.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical] 下。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["在仪表盘标题旁边，选择",(0,n.jsx)(e.strong,{children:"编辑标题"}),` [mdi:pencil]。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：会打开一个包含仪表盘设置的对话框。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["打开",(0,n.jsx)(e.strong,{children:"背景"}),"选项卡。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"背景图像"}),`，并根据需要调整其他背景设置，例如不透明度和大小。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["这些设置与视图的设置相同。有关每个设置的说明，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/views/index.html#view-specific-background-settings",children:"视图特定的背景设置"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{children:[(0,n.jsx)(e.strong,{children:"背景"}),"选项卡不适用于 ",(0,n.jsx)(e.a,{href:"#adding-yaml-dashboards",children:"YAML 仪表盘"}),"以及仍自动生成的仪表盘。要为生成的仪表盘设置背景，请先",(0,n.jsx)(e.a,{href:"#taking-control-of-a-generated-dashboard",children:"接管"}),"它。"]}),`
`,(0,n.jsxs)(e.h2,{id:"复制仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#复制仪表盘",children:"#"}),"复制仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["要从已有的仪表盘开始创建一个新仪表盘，可以复制它。副本拥有原仪表盘的所有视图和卡片。您可以复制在 UI 中创建的仪表盘以及",(0,n.jsx)(e.a,{href:"#map-dashboard",children:"地图仪表盘"}),"。您无法复制内置仪表盘或 ",(0,n.jsx)(e.a,{href:"#adding-yaml-dashboards",children:"YAML 仪表盘"}),"。"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要复制的仪表盘右侧，选择",(0,n.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"复制"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["结果：打开",(0,n.jsx)(e.strong,{children:"添加新仪表盘"}),"对话框。标题为原仪表盘的标题，后跟 ",(0,n.jsx)(e.strong,{children:"(copy)"}),"。"]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.li,{children:"根据需要更改标题和图标。"}),`
`,(0,n.jsxs)(e.li,{children:["选择仪表盘是否",(0,n.jsx)(e.strong,{children:"仅限管理员"}),"，以及是否要",(0,n.jsx)(e.strong,{children:"添加到侧边栏"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"这些设置不会从原仪表盘复制。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"创建"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：副本已添加到仪表盘列表中。"}),`
`,(0,n.jsx)(e.li,{children:"在副本中，大多数指向原仪表盘的链接现在会打开副本。例如，打开原仪表盘某个视图的卡片现在会在副本中打开该视图。您在卡片文本中输入的链接（例如 Markdown 卡片中的链接）仍会打开原仪表盘。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"删除仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除仪表盘",children:"#"}),"删除仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:[`如果您创建了不再需要的仪表盘，可以删除该仪表盘。
您也可以删除`,(0,n.jsx)(e.a,{href:"#map-dashboard",children:"地图仪表盘"}),`。
删除仪表盘后，该仪表盘不再显示在侧边栏中。`]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要删除的仪表盘右侧，选择",(0,n.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"删除"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在确认对话框中，选择",(0,n.jsx)(e.strong,{children:"删除"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：该仪表盘被永久删除。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"要一次删除多个仪表盘："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择 [mdi:format-list-checks] ",(0,n.jsx)(e.strong,{children:"进入选择模式"}),"按钮。"]}),`
`,(0,n.jsx)(e.li,{children:"选择要删除的仪表盘。"}),`
`,(0,n.jsxs)(e.li,{children:["在列表顶部的栏中，选择",(0,n.jsx)(e.strong,{children:"删除"}),`，然后确认。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsx)(e.li,{children:"结果：所选仪表盘被永久删除。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"您只能删除在 UI 中创建的仪表盘。内置仪表盘和在 YAML 中配置的仪表盘会被跳过。在这种情况下，对话框会告诉您所选仪表盘中有多少个可以删除。"}),`
`,(0,n.jsxs)(e.h2,{id:"从侧边栏添加或移除仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从侧边栏添加或移除仪表盘",children:"#"}),"从侧边栏添加或移除仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["除内置的",(0,n.jsx)(e.strong,{children:"概览"}),"外，列在 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})})," 中的任何仪表盘都可以随时添加到 Home Assistant UI 左侧的垂直栏中或从中移除。这与",(0,n.jsx)(e.a,{href:"/home-assistant/dashboards/customizing-the-sidebar/index.html#reordering-and-hiding-sidebar-items",children:"重新排序或隐藏已在侧边栏中的项目"}),"不同。"]}),`
`,(0,n.jsx)(e.p,{children:"要从侧边栏添加或移除仪表盘："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在要添加或移除的所列仪表盘右侧，选择",(0,n.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"编辑"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在仪表盘编辑对话框中，在",(0,n.jsx)(e.strong,{children:"添加到侧边栏"}),"旁边，打开或关闭该设置。"]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"将仪表盘设为仅限管理员",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#将仪表盘设为仅限管理员",children:"#"}),"将仪表盘设为仅限管理员"]}),`
`,(0,n.jsxs)(e.p,{children:["仅限管理员的仪表盘仅向",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/user-configuration/index.html#about-user-accounts",children:"管理员"}),"显示。其他用户不会在其侧边栏中看到它，也无法打开它。例如，可将其用于包含系统信息（如更新和备份）的仪表盘，或用于您仍在构建的仪表盘。仅限管理员会隐藏仪表盘，但不会隐藏其上的实体。其他用户仍可在其他地方看到并控制它们。要更改此设置，您需要是管理员。"]}),`
`,(0,n.jsx)(e.p,{children:"要将仪表盘设为仅限管理员："}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsxs)(e.li,{children:["前往 ",(0,n.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/lovelace_dashboards/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(e.img,{src:"https://my.home-assistant.io/badges/lovelace_dashboards.svg",alt:"Open Settings > Dashboards in your Home Assistant instance."})}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["在仪表盘右侧，选择",(0,n.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,n.jsx)(e.strong,{children:"编辑"}),"。"]}),`
`,(0,n.jsxs)(e.li,{children:["打开",(0,n.jsx)(e.strong,{children:"仅限管理员"}),`。
`,(0,n.jsxs)(e.ul,{children:[`
`,(0,n.jsxs)(e.li,{children:["您无法为默认仪表盘打开此设置。要将其设为仅限管理员，请先",(0,n.jsx)(e.a,{href:"#setting-a-default-dashboard",children:"将另一个仪表盘设为默认"}),"。"]}),`
`,(0,n.jsx)(e.li,{children:"要再次向所有用户显示该仪表盘，请关闭此设置。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(e.li,{children:["选择",(0,n.jsx)(e.strong,{children:"更新"}),"。"]}),`
`]}),`
`,(0,n.jsxs)(e.h2,{id:"添加-yaml-仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加-yaml-仪表盘",children:"#"}),"添加 YAML 仪表盘"]}),`
`,(0,n.jsx)(e.p,{children:"您可以使用 YAML 来定义仪表盘。每个 YAML 仪表盘都从其自己的 YAML 文件加载。"}),`
`,(0,n.jsxs)(e.p,{children:["如果这是您第一次编辑 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件，请参阅",(0,n.jsx)(e.a,{href:"/home-assistant/docs/configuration/index.html#editing-configuration.yaml",children:"编辑 configuration.yaml"})," 以了解如何安装文件编辑器并找到该文件。"]}),`
`,(0,n.jsxs)(e.p,{children:["要添加 YAML 仪表盘，请在您的 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 文件中，在顶层 ",(0,n.jsx)(e.code,{children:"lovelace:"})," 键下创建一个 ",(0,n.jsx)(e.code,{children:"dashboards:"})," 部分。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"lovelace"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Use resource_mode to load resources from YAML"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  resource_mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Include external resources (requires resource_mode: yaml)"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  resources"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /local/my-custom-card.js"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" module"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" /local/my-webfont.css"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" css"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Add YAML dashboards"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  dashboards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    my-home"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" # Needs to contain a hyphen (-)"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      filename"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" my-home.yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" My home"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:home-outline"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_sidebar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    dashboard-hidden"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      filename"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" hidden.yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Hidden"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_sidebar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    dashboard-admin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Admin"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:tools"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_sidebar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      require_admin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      filename"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" admin.yaml"})]})]})})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"resource_mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "控制资源的加载方式。设置为 `yaml` 以从 YAML 配置中的 `resources` 键加载资源。设置为 `storage` 以通过 UI 管理资源。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" storage"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"resources"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "应加载的资源列表。需要 `resource_mode: yaml` 才能生效。更改 YAML 配置后，选择三点 {% icon "mdi:dots-vertical" %} 菜单（右上角）并选择**重新加载资源**，以在不重启 Home Assistant 的情况下应用更改。您也可以使用[重新加载仪表盘资源](/home-assistant/actions/lovelace.reload_resources/)操作。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" list"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    url"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要加载的资源的 URL。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "资源类型，应为 `module`（JavaScript 模块）或 `css`（StyleSheet）。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"dashboards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "额外的 YAML 仪表盘。该键用于 URL，且应包含连字符(`-`)，但 `lovelace` 除外，后者出于向后兼容性而被允许。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" map"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  keys"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "仪表盘的模式，应始终为 `yaml`。`storage` 模式下的仪表盘可以在配置面板中创建。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    filename"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "您的 `config` 目录中存放此面板配置的文件。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "仪表盘的标题，将用于侧边栏。"'})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 要在侧边栏中显示的图标。您可以使用 [Material Design Icons](https://pictogrammers.com/library/mdi/) 中的任何图标。在图标名称前加上 `mdi:`，即 `mdi:home`。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" string"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    show_in_sidebar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 此仪表盘是否应显示在侧边栏中。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    require_admin"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      required"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      description"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 此仪表盘是否应仅限管理员用户访问。"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" boolean"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      default"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"即使您的主仪表盘是在 UI 中配置的，您也可以添加 YAML 仪表盘："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"lovelace"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"  # Add YAML dashboards"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  dashboards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    yaml-dashboard"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:" # Needs to contain a hyphen (-)"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      mode"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YAML"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:script"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_sidebar"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      filename"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" yaml-dashboard.yaml"})]})]})})}),`
`,(0,n.jsxs)(e.h3,{id:"刷新-yaml-仪表盘",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#刷新-yaml-仪表盘",children:"#"}),"刷新 YAML 仪表盘"]}),`
`,(0,n.jsxs)(e.p,{children:["更改了使用 ",(0,n.jsx)(e.code,{children:"mode: yaml"})," 的仪表盘的 YAML 文件，或它通过 ",(0,n.jsx)(e.code,{children:"!include"})," 加载的文件后，打开该仪表盘，选择三个点 [mdi:dots-vertical] 菜单（右上角），然后选择",(0,n.jsx)(e.strong,{children:"刷新"}),"以重新加载其配置。在浏览器中重新加载页面并不总能获取这些更改。"]}),`
`,(0,n.jsxs)(e.p,{children:["这不同于",(0,n.jsx)(e.strong,{children:"重新加载资源"}),"，后者会重新加载在 ",(0,n.jsx)(e.code,{children:"resources:"})," 下配置的 Lovelace 资源（JavaScript 和 CSS）。"]}),`
`,(0,n.jsx)(e.p,{children:"作为一个极简的仪表盘配置示例，以下是使其正常工作所需的最基本配置："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"views"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # View tab title."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Example"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    cards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # The markdown card will render markdown text."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" markdown"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Dashboard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        content"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Welcome to your **dashboard**."})})]})})}),`
`,(0,n.jsx)(e.p,{children:"下面是一个更自定义的示例："}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"views"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # View tab title."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Example"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Unique path for direct access /lovelace/${path}"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    path"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" example"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Each view can have a different theme applied. Theme should be defined in the frontend."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    theme"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" dark-mode"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # The cards to show on this view."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    cards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # The filter card will filter entities for their state"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" entity-filter"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.paulus"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"device_tracker.anne_there"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        state_filter"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"'home'"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        card"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" glance"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" People that are home"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # The picture entity card will represent an entity with a picture"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" picture-entity"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        image"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" https://www.home-assistant.io/images/default-social.png"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.bed_light"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Specify a tab icon if you want the view tab to be an icon."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"icon"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" mdi:home-assistant"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"    # Title of the view. Will be used as the tooltip for tab icon"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Second view"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    cards"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # Entities card will take a list of entities and show their state."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" entities"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # Title of the entities card"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Example"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # The entities here will be shown in the same order as specified."})}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # Each entry is an entity ID or a map with extra options."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entities"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"light.kitchen"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"switch.ac"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"          - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"entity"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.living_room"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"            # Override the name to use"})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" LR Lights"})]}),`
`,(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-comment)"},children:"        # The markdown card will render markdown text."})}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"type"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" markdown"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        title"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Dashboard"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        content"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" >"})]}),`
`,(0,n.jsx)(e.span,{className:"line",children:(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          Welcome to your **dashboard**."})})]})})})]})}function a(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(l,{...s})}):l(s)}a.__RSPRESS_PAGE_META={},a.__RSPRESS_PAGE_META["home-assistant%2Fdashboards%2Fdashboards.md"]={toc:[{id:"home-assistant-内置仪表盘",text:"Home Assistant 内置仪表盘",depth:2},{id:"默认显示在侧边栏中的仪表盘",text:"默认显示在侧边栏中的仪表盘",depth:3},{id:"默认仅显示在仪表盘列表中的仪表盘",text:"默认仅显示在仪表盘列表中的仪表盘",depth:3},{id:"概览仪表盘",text:"概览仪表盘",depth:3},{id:"个性化概览仪表盘",text:"个性化概览仪表盘",depth:4},{id:"在概览仪表盘上移动卡片",text:"在概览仪表盘上移动卡片",depth:4},{id:"从概览仪表盘删除卡片",text:"从概览仪表盘删除卡片",depth:4},{id:"在概览仪表盘上添加移除和重新排序收藏夹",text:"在概览仪表盘上添加、移除和重新排序收藏夹",depth:4},{id:"故障排除实体未显示",text:"故障排除：实体未显示",depth:4},{id:"历史仪表盘",text:"历史仪表盘",depth:3},{id:"活动仪表盘",text:"活动仪表盘",depth:3},{id:"地图仪表盘",text:"地图仪表盘",depth:3},{id:"地图与在场检测",text:"地图与在场检测",depth:4},{id:"待办事项列表仪表盘",text:"待办事项列表仪表盘",depth:3},{id:"安防仪表盘",text:"安防仪表盘",depth:3},{id:"向安防仪表盘添加收藏夹",text:"向安防仪表盘添加收藏夹",depth:4},{id:"向安防仪表盘添加活动警报",text:"向安防仪表盘添加活动警报",depth:4},{id:"网页仪表盘",text:"网页仪表盘",depth:2},{id:"设置默认仪表盘",text:"设置默认仪表盘",depth:2},{id:"为所有用户设置默认仪表盘",text:"为所有用户设置默认仪表盘",depth:3},{id:"更改您自己的默认仪表盘",text:"更改您自己的默认仪表盘",depth:3},{id:"创建新仪表盘",text:"创建新仪表盘",depth:2},{id:"编辑新仪表盘",text:"编辑新仪表盘",depth:2},{id:"接管生成的仪表盘",text:"接管生成的仪表盘",depth:2},{id:"为仪表盘设置背景",text:"为仪表盘设置背景",depth:2},{id:"复制仪表盘",text:"复制仪表盘",depth:2},{id:"删除仪表盘",text:"删除仪表盘",depth:2},{id:"从侧边栏添加或移除仪表盘",text:"从侧边栏添加或移除仪表盘",depth:2},{id:"将仪表盘设为仅限管理员",text:"将仪表盘设为仅限管理员",depth:2},{id:"添加-yaml-仪表盘",text:"添加 YAML 仪表盘",depth:2},{id:"刷新-yaml-仪表盘",text:"刷新 YAML 仪表盘",depth:3}],title:"管理仪表盘",headingTitle:"管理仪表盘",frontmatter:{title:"管理仪表盘",description:"在 Home Assistant 中管理仪表盘，包括内置仪表盘、创建和编辑仪表盘，以及将它们添加到侧边栏。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/integrations/logbook/"},{title:"活动集成"},{docs:"/integrations/history/"},{title:"历史集成"},{docs:"/integrations/todo/"},{title:"待办事项列表集成"},{docs:"/dashboards/views/"},{title:"视图"},{docs:"/dashboards/iframe/"},{title:"网页卡片"},{docs:"/docs/organizing/"},{title:"对您的资产进行分组"},{docs:"/docs/organizing/areas/"},{title:"按区域分组"}],search:!1},description:"在 Home Assistant 中管理仪表盘，包括内置仪表盘、创建和编辑仪表盘，以及将它们添加到侧边栏。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(e,{},{default:a})}}]);