"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["ewe"],{v7(e,s,r){r.N(s);var a=r.r("X1"),i=r.r("l"),n=r.r("A");function t(e){let s={a:"a",details:"details",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li","lite-youtube":"lite-youtube",ol:"ol",p:"p",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components},r=s["lite-youtube"];return(0,a.jsxs)(a.Fragment,{children:[(0,a.jsxs)(s.h1,{id:"官方认证的仪表板第一章拖放sections-视图与全新网格系统设计",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#官方认证的仪表板第一章拖放sections-视图与全新网格系统设计",children:"#"}),"官方认证的仪表板第一章：拖放、Sections 视图与全新网格系统设计！"]}),`
`,(0,a.jsx)(s.p,{children:"太棒了！终于来了！！群星汇聚，我们面向仪表盘的实验性拖拽功能终于与大家见面了！🥲"}),`
`,(0,a.jsx)(s.p,{children:"Home Assistant 致力于成为最好的智能家居平台，而智能家居能让住户自动化、控制、观察并预判家中的舒适度、安全性和各种便利。除了语音助手之外，仪表盘也是帮助用户实现这一目标的绝佳方式！"}),`
`,(0,a.jsxs)(s.p,{children:["因此，我们一直在努力让仪表盘的自定义和组织尽可能简单直观，并打造一个开箱即用就更加实用、友好且相关的默认仪表盘。去年四月，",(0,a.jsx)(s.a,{href:"https://github.com/matthiasdebaat",rel:"noopener noreferrer",target:"_blank",children:"Matthias"})," 和",(0,a.jsx)(s.a,{href:"https://github.com/madelena",rel:"noopener noreferrer",target:"_blank",children:"我"}),'联手共同攻克这个问题，我们将这一系列针对现有仪表盘的改进命名为"Grace 计划"，以已故的极具影响力且才华横溢的 ',(0,a.jsx)(s.a,{href:"https://www.nationalww2museum.org/war/articles/grace-hopper-woman-computer",rel:"noopener noreferrer",target:"_blank",children:"Grace Hopper 海军上将"}),"命名。"]}),`
`,(0,a.jsxs)(s.p,{children:["经过数月的用户研究和构思，以确保我们的设计能够",(0,a.jsx)(s.a,{href:"https://building.open-home.io/open-home-approval-factor/#home-approval-factor",rel:"noopener noreferrer",target:"_blank",children:'"获得家庭认可"'}),"——也就是对你、你的家人、你的客人、你的室友等人都简单直观易用——我们很高兴在 ",(0,a.jsx)(s.a,{href:"https://github.com/piitaya",rel:"noopener noreferrer",target:"_blank",children:"Paul"})," 以及出色的前端团队的帮助下，在即将发布的 2024.3 版本中分享我们成功的第一个成果。我们希望这些功能能帮助你更快、更轻松地把属于你和你的家的梦想仪表盘从想法变为现实。"]}),`
`,(0,a.jsxs)(s.p,{children:["如果你对这些功能及其背后的设计思路感到好奇，请继续阅读，并观看我们上周的",(0,a.jsx)(s.a,{href:"https://www.youtube.com/watch?v=XyBy0ckkiDU",rel:"noopener noreferrer",target:"_blank",children:"特别直播"}),"。你也可以试用我们更新的",(0,a.jsx)(s.a,{href:"https://demo.home-assistant.io/#/lovelace/home",rel:"noopener noreferrer",target:"_blank",children:"演示"}),"，并",(0,a.jsx)(s.a,{href:"http://home-assistant.io/join-research",rel:"noopener noreferrer",target:"_blank",children:"加入 Home Assistant 用户测试小组"}),"参与其中！最后，感谢你通过",(0,a.jsx)(s.a,{href:"https://www.nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"订阅 Home Assistant Link"}),"（前身为 Home Assistant Cloud）来支持我们的努力！"]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(r,{videoid:"XyBy0ckkiDU",videotitle:"A Home-Approved Dashboard - Chapter 1: What about Grace?"}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"祝您使用愉快！"}),`
`,(0,a.jsx)(s.p,{children:"~ Madelena 🥳"}),`
`,`
`,(0,a.jsxs)(s.h2,{id:"什么是-grace-计划",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#什么是-grace-计划",children:"#"}),"什么是 Grace 计划？"]}),`
`,(0,a.jsxs)(s.p,{children:["Grace 是我们为一系列构建在 ",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/blog/2019/01/23/lovelace-released/",rel:"noopener noreferrer",target:"_blank",children:"Lovelace"}),"（我们仪表盘的框架）之上的改进所使用的代号。我们的目标是保留 Lovelace 的优势，例如其灵活性和可扩展性，同时缓解其不足，例如陡峭的学习曲线、缺乏可扩展性以及布局响应性差的问题。"]}),`
`,(0,a.jsxs)(s.h2,{id:"三种布局的问题",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#三种布局的问题",children:"#"}),"三种布局的问题"]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/layout-types.png",alt:"The three basic view layouts: Panel, Sidebar, and Masonry"}),`
    三种基本视图布局：Panel、Sidebar 和 Masonry
`]}),`
`,(0,a.jsxs)(s.p,{children:["我们的仪表盘默认自带 3 种",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/dashboards/views/#type",rel:"noopener noreferrer",target:"_blank",children:"视图布局类型"}),"：Panel，即一张卡片覆盖整个视图；Sidebar，即卡片的双栏布局；以及 ",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/dashboards/masonry/",rel:"noopener noreferrer",target:"_blank",children:"Masonry"}),"，它是其中最强大的一种。"]}),`
`,(0,a.jsx)(s.p,{children:"虽然 Masonry 在创建紧凑、节省屏幕空间的仪表盘方面表现出色，但它排列卡片的逻辑对许多用户来说可能并不直观和可预测，这导致创建和自定义卡片布局时的用户体验令人沮丧。而且由于布局逻辑取决于每张卡片的高度，我们仪表盘中可用卡片的高度不一就成了双刃剑：哪怕高度只差 1 个像素，都可能让一张你以为会显示在最左列的卡片被挤到最右边。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/dashboards/masonry.png",alt:"Image showing how masonry arranges cards based on size."}),`
    Masonry 根据尺寸排列卡片。
`]}),`
`,(0,a.jsx)(s.p,{children:"更重要的是，与大多数其他智能家居应用不同，Home Assistant 以提供选择而自豪。就仪表盘视图布局而言，选择意味着仪表盘应该能够在对用户最方便的任何屏幕上显示——无论是手机、平板电脑、大显示器还是其他显示设备。虽然 Masonry 布局很擅长构建整齐的卡片墙，但正如其名字所暗示的，它是一堵不关心砖块如何砌放的卡片墙，因此用户记住的卡片位置肌肉记忆在每次仪表盘显示在另一个屏幕上时都会丢失。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/layout-masonry-problem.png",alt:"Masonry does not care about where exactly cards are placed when the screen size changes."}),`
    当屏幕尺寸变化时，Masonry 并不关心卡片的确切位置。
`]}),`
`,(0,a.jsx)(s.p,{children:'在过去几年里，我们尝试创建更直观的方案来重新排列由 Masonry 布局的卡片，但最终这些方案都无法很好地适配多种屏幕尺寸。与此同时，我们的用户想出了自己的解决办法，许多人避开我们的默认视图布局，以便创建更可预测、更易记忆的仪表盘。事实证明，"拖拽"不仅仅是一个工程问题，它也是一个设计问题。'}),`
`,(0,a.jsx)(s.p,{children:'为了解决布局的这些问题，我们意识到 Masonry 布局、对多种屏幕尺寸的兼容性以及轻松的"拖拽"卡片重排无法共存。在过去一年中，我们构思并确定了几种解决方案，即：'}),`
`,(0,a.jsxs)(s.ol,{children:[`
`,(0,a.jsx)(s.li,{children:(0,a.jsx)(s.a,{href:"#the-new-sections-view",children:"全新的 Sections 视图布局"})}),`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.a,{href:"#the-grid-system",children:"一套设计网格系统"}),"，以及"]}),`
`,(0,a.jsxs)(s.li,{children:[(0,a.jsx)(s.a,{href:"#drag-and-drop-rearrangement-of-cards-and-sections",children:'一种"Z-Grid"自动重排模式'}),"。"]}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"让我们深入了解每种解决方案，看看它们如何协同工作，让你的仪表盘更易于自定义和使用！"}),`
`,(0,a.jsxs)(s.h2,{id:"全新的-sections-视图",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#全新的-sections-视图",children:"#"}),"全新的 Sections 视图"]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-case-studies.png",alt:"Case studies of our users' dashboards"}),`
    用户仪表盘的案例研究
`]}),`
`,(0,a.jsxs)(s.p,{children:['在整个项目过程中，我们查看了数十个由你们创建并发布在我们讨论板上的不同仪表盘。我们注意到的一点是，我们的高级用户都会自然而然地倾向于创建"分区"，即由分组标题划分的不同卡片的组合，他们通常使用',(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/dashboards/grid/",rel:"noopener noreferrer",target:"_blank",children:"网格"}),"和 ",(0,a.jsx)(s.a,{href:"https://www.home-assistant.io/dashboards/markdown/",rel:"noopener noreferrer",target:"_blank",children:"markdown"})," 卡片手动实现。"]}),`
`,(0,a.jsx)(s.p,{children:'Home Assistant 仪表盘功能强大且信息丰富，用户常常放置数十张卡片，涵盖各种按钮、开关、图表、指示器等等。通过将卡片分组为"分区"，用户在寻找某张卡片时可以减少需要浏览的项目数量，因为他们可以先查找相关的分组标题，然后缩小范围在该分组中扫描信息。而且通过将分区中的卡片打包进网格卡片，分区内卡片的相对位置不会受到屏幕尺寸变化的影响，因此卡片的空间记忆得以保留，带来更快、更轻松的体验。'}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{width:"66%",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-section-example.png",alt:"Example of a dashboard section"}),`
    仪表盘分区示例
`]}),`
`,(0,a.jsx)(s.p,{children:"对于全新的 Sections 视图，我们将这些分区作为视图的基本单元，并简化其创建和编辑流程。用户无需再摆弄网格卡片和 markdown 卡片来手动组装分区，分区现在自带所有这些功能，甚至更多。"}),`
`,(0,a.jsxs)(s.h3,{id:"sections-入门",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#sections-入门",children:"#"}),"Sections 入门"]}),`
`,(0,a.jsx)(n.P,{type:"warning",title:"Warning",children:(0,a.jsx)(s.p,{children:`
全新的 Sections 视图是实验性的！请暂时不要在其上构建你的日常仪表盘！`})}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{width:"66%",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-create-new-view.png",alt:"The Create New View configuration screen"}),`
    创建新视图的配置界面
`]}),`
`,(0,a.jsxs)(s.p,{children:["要开始使用全新的 Sections 视图，请在你的仪表盘上创建一个新视图，并选择 ",(0,a.jsx)(s.strong,{children:"Sections（实验性）"})," 作为视图类型。我们目前还没有提供迁移现有仪表盘的选项。"]}),`
`,(0,a.jsx)(n.P,{type:"note",title:"Note",children:(0,a.jsxs)(s.p,{children:[`
如果你使用的是默认仪表盘，请阅读如何 `,(0,a.jsx)(s.a,{href:"/home-assistant/dashboards/#get-started-with-your-own-dashboard",children:"创建新仪表盘"}),"。"]})}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-blank-sections-view.png",alt:"A new dashboard view laid out in Sections"}),`
    以 Sections 布局的新仪表盘视图
`]}),`
`,(0,a.jsx)(s.p,{children:"你将看到一个干净的新仪表盘视图，其中已经为你创建了一个分区。"}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsxs)(s.p,{children:["要添加新分区，请选择 ",(0,a.jsx)(s.strong,{children:"创建分区"}),` 按钮。
`,(0,a.jsx)(s.img,{height:"56px",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-section-button.png",alt:"Add Section button"})]}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsxs)(s.p,{children:["要编辑分区的名称，请选择分区右上角的 ",(0,a.jsx)(s.img,{height:"28px",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/mdi-edit.png",alt:"Edit icon"})," ",(0,a.jsx)(s.strong,{children:"编辑"})," 按钮。（提示：你可以为分区添加任何描述性文字，包括表情符号！）当分区没有名称时，分区标题将被隐藏。"]}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsxs)(s.p,{children:["要删除分区，请选择分区右上角的 ",(0,a.jsx)(s.img,{height:"28px",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/mdi-trash.png",alt:"Delete icon"})," ",(0,a.jsx)(s.strong,{children:"删除"})," 按钮。系统会要求你确认删除。"]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(s.h3,{id:"填充内容",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#填充内容",children:"#"}),"填充内容"]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-example-dashboard.png",alt:"A fully populated dashboard in Sections view layout"}),`
    以 Sections 视图布局的完整仪表盘
`]}),`
`,(0,a.jsx)(s.p,{children:"有多种方式可以向分区添加卡片并填充你的仪表盘："}),`
`,(0,a.jsxs)(s.details,{children:[`
`,(0,a.jsx)(s.summary,{children:"使用添加卡片按钮"}),`
`,(0,a.jsxs)(s.ol,{children:[`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsxs)(s.p,{children:["添加卡片最简单的方式是选择分区内的 ",(0,a.jsx)(s.strong,{children:"添加卡片"})," [Button icon] 按钮。"]}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsx)(s.p,{children:'将出现"添加卡片"对话框，其中有两个选项：'}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.strong,{children:"按卡片类型"})}),`
  `,(0,a.jsxs)(s.p,{className:"img",children:[`
      `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-card-by-card.png",alt:"Add Card by Card type dialog"}),`按卡片类型添加卡片的对话框
  `]}),`
`,(0,a.jsx)(s.p,{children:'如果你很清楚想为某个实体使用什么卡片，可以在此界面浏览可用卡片列表。对于 Sections 视图，我们推荐 Tile 卡片，它现在被固定在"建议卡片"区域的顶部。'}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsx)(s.p,{children:(0,a.jsx)(s.strong,{children:"按实体"})}),`
  `,(0,a.jsxs)(s.p,{className:"img",children:[`
      `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-card-by-card.png",alt:"Add Card by Entity dialog"}),`按实体添加卡片的对话框
  `]}),`
`,(0,a.jsx)(s.p,{children:"如果你想一次性添加一批实体，请在此列表中选择一个或多个实体。"}),`
  `,(0,a.jsxs)(s.p,{className:"img",children:[`
      `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-card-suggestions.png",alt:"Card suggestions"}),`卡片建议
  `]}),`
  Home Assistant 将显示要添加的卡片的预览，它们将作为 Sections 视图的默认形式以 Tile 卡片显示。点击"添加到仪表盘"按钮即可完成操作。
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(s.details,{children:[`
`,(0,a.jsx)(s.summary,{children:"在设备页面使用添加到仪表板按钮"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{width:"66%",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-add-from-device-page.jpg",alt:"Add to Dashboard feature on the device page"}),`设备页面上的"添加到仪表盘"功能
`]}),`
`,(0,a.jsx)(s.p,{children:"另一种添加属于同一设备的一批传感器或控件的便捷方法是从设备页面添加它们。"}),`
`,(0,a.jsxs)(s.ol,{children:[`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsx)(s.p,{children:"通过设置导航到该设备的页面。"}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsxs)(s.p,{children:["点击屏幕上的 ",(0,a.jsx)(s.strong,{children:"添加到仪表盘"})," 按钮。"]}),`
`]}),`
`,(0,a.jsxs)(s.li,{children:[`
`,(0,a.jsx)(s.p,{children:"系统会提示你选择要将它们添加到哪个仪表盘视图。如果你选择使用 Sections 视图布局的视图，这些传感器或控件将作为 Tile 卡片添加到新分区中。"}),`
`]}),`
`]}),`
`]}),`
`,(0,a.jsxs)(s.h3,{id:"响应式设计",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应式设计",children:"#"}),"响应式设计"]}),`
`,(0,a.jsx)(s.p,{children:"全新 Sections 视图的一大优势是，现在构建适配多种屏幕尺寸的仪表盘要容易得多。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/sections-responsive-design.png",alt:"Sections view adapt nicely to different screen sizes."}),`
    Sections 视图能很好地适应不同的屏幕尺寸。
`]}),`
`,(0,a.jsx)(s.p,{children:"视图将根据可用的水平空间重新排列分区，而每个分区内卡片的列数保持不变，从而保留你对卡片位置的肌肉记忆。"}),`
`,(0,a.jsxs)(s.h2,{id:"网格系统",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#网格系统",children:"#"}),"网格系统"]}),`
`,(0,a.jsx)(s.p,{children:'我们目前的仪表盘视图以列的方式组织，卡片高度不一，并且默认使用 Masonry 布局。由于卡片的高度会有小幅变化，因此很难预测当把一张卡片移动到另一列时，或者当屏幕尺寸变化导致所有卡片移动时（例如在平板电脑和手机上查看仪表盘时），卡片会"落"在哪里。这给仪表盘的自定义体验带来了阻碍。'}),`
`,(0,a.jsx)(s.p,{children:"接下来介绍网格系统，它是平面设计原则的堡垒。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/grid-system-examples.png",alt:"Examples of grid systems in use"}),`
    网格系统的应用示例
`]}),`
`,(0,a.jsx)(s.p,{children:"排版网格系统在现代平面设计和印刷出版中有着悠久的历史，始于 20 世纪初欧洲构成主义和几何艺术运动兴起时期，它关注视觉图像背后隐藏的节奏。网格系统易于重复使用，因此非常适合生成无限多的页面，同时还能确保印刷品的审美比例和一致性。它们还为页面带来秩序，帮助用户理解页面上各元素之间的关系，以及一个元素是否从属于另一个元素。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/grid-system.gif",alt:"The Home Assistant dashboard grid system"}),`
    Home Assistant 仪表盘网格系统
`]}),`
`,(0,a.jsx)(s.p,{children:"当 UI 以结构化布局设计时，那种结构和秩序感会在用户的第一印象中传递出来。"}),`
`,(0,a.jsx)(s.p,{children:"通过引入一套具有规则行高和列宽倍数的卡片网格系统，我们可以帮助用户以可预测的方式更轻松地重新排列卡片，让 Home Assistant 更容易地将仪表盘适配到不同的屏幕尺寸，当然，还能让仪表盘看起来更整洁、更美观。"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{width:"66%",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/grid-system-available-cards.png",alt:"Cards currently optimized for the grid system: Sensor card, Tile card, and Button card"}),`
    目前已针对网格系统优化的卡片：Sensor 卡片、Tile 卡片和 Button 卡片
`]}),`
`,(0,a.jsx)(s.p,{children:"为了实现网格系统，我们目前正在标准化卡片的宽度和高度，首先从 Tile 卡片、Button 卡片和 Sensor 卡片开始。这些卡片将在网格中占据合适大小的空间，而其他卡片目前默认会占据分区的整个宽度。"}),`
`,(0,a.jsx)(s.p,{children:"对于卡片开发者，我们很快会提供更多关于如何让你的自定义卡片适配网格系统的信息。"}),`
`,(0,a.jsxs)(s.h2,{id:"卡片和分区的拖拽重排",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#卡片和分区的拖拽重排",children:"#"}),"卡片和分区的拖拽重排"]}),`
`,(0,a.jsx)(s.p,{children:"有了分区和网格系统，我们终于可以实现一种直观的卡片和分区排列方式——通过拖拽操作，卡片如何重排是可预测的，同时通过可视化信息层级而不打乱卡片之间的空间关系，创建一个易于导航和记忆的仪表盘。用户再也不用祈祷并猜测卡片在改变顺序后会落在哪里了！"}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/drag-and-drop-arrangement-methods-comparison.png",alt:"Comparison of four card arrangement methods"}),`
    四种卡片排列方式的对比
`]}),`
`,(0,a.jsx)(s.p,{children:'在整个设计过程中，我们研究了几种不同的卡片排列方式。最终，我们选择了"Z-Grid"作为默认方案，因为它简单、可预测且易于记忆，尽管它可能比其他方案占用更多空间。Z-Grid 的工作原理很简单：从左到右排列分区，当一行排满时开始新的一行。行高由该行中最高的分区决定，而列宽保持恒定以实现响应式设计。'}),`
`,(0,a.jsxs)(s.h3,{id:"如何拖拽",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#如何拖拽",children:"#"}),"如何拖拽"]}),`
`,(0,a.jsx)(s.p,{children:"当你的仪表盘处于编辑模式时："}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/drag-and-drop-sections.gif",alt:"Rearranging sections with drag-and-drop"}),`
    通过拖拽重新排列分区
`]}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsxs)(s.li,{children:["要重新排列分区，只需按住 ",(0,a.jsx)(s.img,{height:"28px",src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/mdi-edit.png",alt:"Edit icon"})," ",(0,a.jsx)(s.strong,{children:"移动"})," 手柄，然后将光标或手指移向你想要的位置。其他分区会为所选分区的落点让出位置。"]}),`
`]}),`
`,(0,a.jsxs)(s.p,{className:"img",children:[`
    `,(0,a.jsx)(s.img,{src:"/home-assistant/images/blog/2024-03-dashboard-chapter-1/drag-and-drop-cards.gif",alt:"Rearranging cards with drag-and-drop"}),`
    通过拖拽重新排列分区
`]}),`
`,(0,a.jsxs)(s.ul,{children:[`
`,(0,a.jsx)(s.li,{children:"要重新排列卡片，按住卡片上的任意位置，然后将光标或手指移向你想要的位置。"}),`
`]}),`
`,(0,a.jsx)(s.p,{children:"（说明这么简短，你是不是很爱？为简洁欢呼！🦄）"}),`
`,(0,a.jsxs)(s.h2,{id:"接下来是什么参与进来吧",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接下来是什么参与进来吧",children:"#"}),"接下来是什么？参与进来吧！"]}),`
`,(0,a.jsx)(s.p,{children:"带拖拽功能的全新 Sections 视图只是 Grace 计划（获得家庭认可的仪表盘）的第一步。我们很清楚在设计和开发过程中下一步要走向哪里，但在继续之前，我们想先听听你的意见，以便确定优先级并打造最能帮助你的产品。"}),`
`,(0,a.jsxs)(s.p,{children:["为了收集你和你的家庭成员的反馈，我们决定以不完整的形态尽早发布这个",(0,a.jsx)(s.em,{children:"实验"}),"，供你试用全新的 Sections 视图。如果你感到好奇，欢迎查看",(0,a.jsx)(s.a,{href:"https://demo.home-assistant.io/#/lovelace/home",rel:"noopener noreferrer",target:"_blank",children:"我们更新的演示"}),"来把玩一番，享受乐趣！"]}),`
`,(0,a.jsx)(s.p,{children:"我们希望确保新的默认仪表盘不仅适合你，也适合住在你家中的每一个人。我们也很想听听他们的想法。请毫不犹豫地在下方留下你的评论！"}),`
`,(0,a.jsxs)(s.h3,{id:"加入-home-assistant-用户测试小组",children:[(0,a.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#加入-home-assistant-用户测试小组",children:"#"}),"加入 Home Assistant 用户测试小组！"]}),`
`,(0,a.jsx)(s.p,{children:"我们会不定期发布用户测试，帮助我们做出更艰难的产品和设计决策。加入我们的用户测试小组，你将帮助引导我们产品的方向，还能抢先一睹正在开发中的潜在设计。"}),`
`,(0,a.jsxs)(s.p,{children:["请",(0,a.jsx)(s.a,{href:"http://home-assistant.io/join-research",rel:"noopener noreferrer",target:"_blank",children:"填写此表单"}),"加入 Home Assistant 用户测试小组！"]}),`
`,(0,a.jsxs)(s.p,{children:["非常感谢所有参加用户访谈的朋友们，感谢 ",(0,a.jsx)(s.a,{href:"https://www.youtube.com/c/EverythingSmartHome",rel:"noopener noreferrer",target:"_blank",children:"Everything Smart Home 的 Lewis"})," 为我们的案例研究分享了他的仪表盘宝库，当然，还要感谢出色的 ",(0,a.jsx)(s.a,{href:"https://nabucasa.com",rel:"noopener noreferrer",target:"_blank",children:"Nabu Casa"})," 团队。💖"]}),`
`,(0,a.jsx)(s.p,{children:"今天就到这里！感谢阅读。迫不及待想向你展示接下来的内容！"}),`
`,(0,a.jsx)(s.p,{children:"~ Madelena"})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,a.jsx)(s,{...e,children:(0,a.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2024-03-04-dashboard-chapter-1.md"]={toc:[{id:"什么是-grace-计划",text:"什么是 Grace 计划？",depth:2},{id:"三种布局的问题",text:"三种布局的问题",depth:2},{id:"全新的-sections-视图",text:"全新的 Sections 视图",depth:2},{id:"sections-入门",text:"Sections 入门",depth:3},{id:"填充内容",text:"填充内容",depth:3},{id:"响应式设计",text:"响应式设计",depth:3},{id:"网格系统",text:"网格系统",depth:2},{id:"卡片和分区的拖拽重排",text:"卡片和分区的拖拽重排",depth:2},{id:"如何拖拽",text:"如何拖拽",depth:3},{id:"接下来是什么参与进来吧",text:"接下来是什么？参与进来吧！",depth:2},{id:"加入-home-assistant-用户测试小组",text:"加入 Home Assistant 用户测试小组！",depth:3}],title:"官方认证的仪表板第一章：拖放、Sections 视图与全新网格系统设计！",headingTitle:"官方认证的仪表板第一章：拖放、Sections 视图与全新网格系统设计！",frontmatter:{title:"官方认证的仪表板第一章：拖放、Sections 视图与全新网格系统设计！",description:"哇！终于等到了！！万事俱备，我们的仪表板实验性拖放功能终于与大家见面了！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"哇！终于等到了！！万事俱备，我们的仪表板实验性拖放功能终于与大家见面了！ 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(s,{},{default:d})}}]);