"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["m4"],{EjE(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l");function h(e){let s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"人员和用户配置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#人员和用户配置",children:"#"}),"人员和用户配置"]}),`
`,(0,i.jsx)(s.p,{children:"每位使用 Home Assistant 的人员都可以拥有自己的显示名称和登录凭据。本页面介绍如何更改您自己的个人资料，以及管理员和所有者如何管理其他人员的显示名称、用户名和账户。"}),`
`,(0,i.jsxs)(s.h2,{id:"关于人员与用户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于人员与用户",children:"#"}),"关于人员与用户"]}),`
`,(0,i.jsx)(s.p,{children:"在 Home Assistant 中，人员（person）和用户（user）是两个不同的概念："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"人员"})," 用于在场检测。人员可以被追踪、显示在地图上，并用于在有人到家或离开时做出反应的自动化中。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"用户"})," 是一个登录账户。它是某人用来登录 Home Assistant、查看自己仪表盘的凭据，并且在拥有相应权限时可以管理系统。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["只有当同一个人需要两者时，二者才会关联。您可以通过为某位人员开启 ",(0,i.jsx)(s.strong,{children:"允许登录"})," 来将用户关联到该人员。然后您可以创建一个新的用户账户，或者",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/person/index.html#linking-an-existing-user-account-to-a-person",children:"关联一个尚未与人员关联的现有用户账户"}),"。这意味着您可以单独使用其中之一："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"没有用户的人员"})," 无法登录，但仍可被追踪在场状态、显示在地图上，并用于自动化中。这对于家庭成员（例如孩子）很有用：您可以追踪他们的手机，但他们不需要自己的登录账户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"没有人员的用户"}),` 可以登录，但不会被追踪在场状态，也不会出现在地图上或基于在场的自动化中。这适用于不属于被追踪人员的登录账户，例如：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"通过 API 进行身份验证的服务或集成账户，例如用于脚本或其他应用。"}),`
`,(0,i.jsx)(s.li,{children:"用于壁挂式平板电脑或信息亭的仅本地账户。"}),`
`,(0,i.jsx)(s.li,{children:"不需要在场追踪的管理员或访客登录。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["要创建未与人员关联的用户，请从 ",(0,i.jsx)(s.strong,{children:"用户"})," 标签页而不是 ",(0,i.jsx)(s.strong,{children:"人员"})," 中添加。您以后仍然可以",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/person/index.html#linking-an-existing-user-account-to-a-person",children:"将其关联到某位人员"}),"。"]}),`
`,(0,i.jsxs)(s.p,{children:["开启了 ",(0,i.jsx)(s.strong,{children:"仅限本地访问"})," 的用户只能从您的本地网络登录和连接。这适用于每个此类用户，无论该用户是否与人员关联。从您的网络外部，该用户无法登录或使用 Home Assistant，无论是通过 Home Assistant Link 还是直接的远程访问。这包括手机上的 Home Assistant 应用。"]}),`
`,(0,i.jsxs)(s.h2,{id:"关于用户账户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于用户账户",children:"#"}),"关于用户账户"]}),`
`,(0,i.jsxs)(s.p,{children:["首次启动 Home Assistant 时，会创建 ",(0,i.jsx)(s.em,{children:"所有者"})," 用户账户。所有者拥有最高级别的访问权限，可以管理系统的每个部分，包括创建和管理其他用户账户。"]}),`
`,(0,i.jsx)(s.p,{children:"只有所有者可以："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"更改用户名。"}),`
`,(0,i.jsx)(s.li,{children:"更改其他用户的密码。"}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["所有者账户无法删除，并且始终是管理员。如果您丢失了所有者的密码，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/authentication/index.html#lost-owner-password",children:"丢失所有者密码"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:"用户账户有两种访问级别："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"管理员"})," 可以配置集成、设备和系统设置，并管理其他用户。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.em,{children:"非管理员用户"})," 拥有受限的访问权限。他们可以使用 Home Assistant 并查看自己的仪表盘，但无法访问配置和系统设置。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["您可以在创建或编辑用户账户时，通过 ",(0,i.jsx)(s.strong,{children:"管理员"})," 开关来设置该用户是否为管理员。"]}),`
`,(0,i.jsxs)(s.h3,{id:"用户名格式",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户名格式",children:"#"}),"用户名格式"]}),`
`,(0,i.jsx)(s.p,{children:"用户名必须为小写，且不能以空格开头或结尾。我们建议完全不要使用空格。当某人登录时，Home Assistant 会忽略大小写字母以及用户名前后的空格。"}),`
`,(0,i.jsxs)(s.p,{children:["一些较旧的用户名仍包含大写字母，或以空格开头或结尾。除非两个用户名仅在大写和小写字母上不同，或在用户名前后的空格上不同，否则它们仍可正常使用。在这种情况下，这些用户中只有一个可以登录。例如，",(0,i.jsx)(s.code,{children:"Bob"})," 和 ",(0,i.jsx)(s.code,{children:"bob"})," 匹配同一个登录。"]}),`
`,(0,i.jsxs)(s.h2,{id:"关于您的账户个人资料",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#关于您的账户个人资料",children:"#"}),"关于您的账户个人资料"]}),`
`,(0,i.jsxs)(s.p,{children:["登录后，您可以在 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open 用户资料 in your Home Assistant instance."})})," 页面上管理您的个人设置。要打开它，请选择侧边栏最底部您的名字。"]}),`
`,(0,i.jsxs)(s.p,{children:["个人资料页面显示您的账户详情、一个 ",(0,i.jsx)(s.strong,{children:"主题"})," 卡片，以及一个可以打开的分区列表："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"外观"}),"：设置您的默认仪表盘并整理您的侧边栏。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"本地化"}),"：设置您的语言、时区，以及日期、时间和数字的显示方式。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"此浏览器"}),"（在伴侣应用中称为 ",(0,i.jsx)(s.strong,{children:"此移动应用"}),"）：调整您当前使用设备的设置。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"安全"}),"：管理您的登录方式，例如密码、多重身份验证和访问令牌。更多信息请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/docs/authentication/index.html",children:"身份验证"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:["在个人资料页面上，您还可以",(0,i.jsx)(s.a,{href:"#changing-your-name-and-picture",children:"更改您的名字和头像"}),"，以及退出登录 Home Assistant。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更改您的名字和头像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您的名字和头像",children:"#"}),"更改您的名字和头像"]}),`
`,(0,i.jsx)(s.p,{children:"您可以更改自己的名字和头像。您的名字同时用于您的用户及其关联的人员，因此在所有地方都是相同的，例如在侧边栏、您的个人资料和仪表盘上。您的头像存储在该人员上。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[`要更改您的头像，您的用户必须与在 UI 中创建的人员关联。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果没有，请让管理员将您的用户关联到某位人员。具体步骤请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/person/index.html#linking-an-existing-user-account-to-a-person",children:"将现有用户账户关联到人员"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更改您的名字和头像-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您的名字和头像-1",children:"#"}),"更改您的名字和头像"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open 用户资料 in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"编辑资料"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`要更改您的头像，请将图像文件拖入头像字段或选择它，然后进行裁剪。支持的格式为 JPEG、PNG 和 GIF。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["要移除您的头像，请选择 ",(0,i.jsx)(s.strong,{children:"清除头像"}),"。"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"名字"})," 下，输入您的名字。"]}),`
`,(0,i.jsxs)(s.li,{children:["选择 ",(0,i.jsx)(s.strong,{children:"保存"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"结果：您的新名字和头像将显示在侧边栏和您的个人资料上。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更改主题和整理侧边栏",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改主题和整理侧边栏",children:"#"}),"更改主题和整理侧边栏"]}),`
`,(0,i.jsx)(s.p,{children:"用户偏好与您的账户绑定，并会在您登录的所有设备上跟随您。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile.svg",alt:"Open 用户资料 in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(s.strong,{children:"主题"})," 下选择您要使用的主题。"]}),`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile_preferences/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile_preferences.svg",alt:"Open 用户资料 > 外观 in your Home Assistant instance."})}),"，在 ",(0,i.jsx)(s.strong,{children:"默认仪表盘"})," 下选择启动 Home Assistant 时打开的仪表盘。"]}),`
`,(0,i.jsxs)(s.li,{children:["要更改侧边栏中显示的项目及其顺序，请选择 ",(0,i.jsx)(s.strong,{children:"更改侧边栏中的项目顺序并隐藏项目"})," 旁边的 ",(0,i.jsx)(s.strong,{children:"编辑"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更改您的本地化设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您的本地化设置",children:"#"}),"更改您的本地化设置"]}),`
`,(0,i.jsx)(s.p,{children:"本地化设置控制日期、时间和数字的显示方式。它们与您的账户绑定。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile_localization/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile_localization.svg",alt:"Open 用户资料 > 本地化 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"语言"})," 下，选择界面的语言。"]}),`
`,(0,i.jsxs)(s.li,{children:[`调整以下任意设置：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"时区"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"数字格式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"时间格式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"日期格式"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.strong,{children:"每周第一天"})}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更改您的浏览器设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改您的浏览器设置",children:"#"}),"更改您的浏览器设置"]}),`
`,(0,i.jsxs)(s.p,{children:["这些设置仅适用于您当前使用的设备，并且在您退出登录或清除本地数据时可能会重置。在伴侣应用中，此分区称为 ",(0,i.jsx)(s.strong,{children:"此移动应用"}),"。"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/profile_browser/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/profile_browser.svg",alt:"Open 用户资料 > 此浏览器 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:[`调整任何可用的选项，例如：
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"始终隐藏侧边栏。"}),`
`,(0,i.jsx)(s.li,{children:"阻止自动注销。"}),`
`,(0,i.jsx)(s.li,{children:"启用键盘快捷键。"}),`
`,(0,i.jsx)(s.li,{children:"振动和推送通知，具体取决于您的设备。"}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"添加人员",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#添加人员",children:"#"}),"添加人员"]}),`
`,(0,i.jsxs)(s.p,{children:["要添加新人员并可选择为其创建用户账户，请参阅",(0,i.jsx)(s.a,{href:"/home-assistant/integrations/person/index.html#adding-a-person-to-home-assistant",children:"向 Home Assistant 添加人员"}),"。"]}),`
`,(0,i.jsxs)(s.h2,{id:"更改其他人员的显示名称",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改其他人员的显示名称",children:"#"}),"更改其他人员的显示名称"]}),`
`,(0,i.jsxs)(s.p,{children:["显示名称是在 Home Assistant 中显示的名称。它可以与用户名不同，用户名是用于登录的名称。管理员可以更改任何人员的显示名称。要更改您自己的名字，请参阅",(0,i.jsx)(s.a,{href:"#changing-your-name-and-picture",children:"更改您的名字和头像"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-1",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您需要管理员权限。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更改其他人员的显示名称-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改其他人员的显示名称-1",children:"#"}),"更改其他人员的显示名称"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您要更改其显示名称的人员。"}),`
`,(0,i.jsxs)(s.li,{children:["更改 ",(0,i.jsx)(s.strong,{children:"名字"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更改用户名",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改用户名",children:"#"}),"更改用户名"]}),`
`,(0,i.jsx)(s.p,{children:"用户名是用于登录的名称。它可以与显示名称不同。只有所有者可以更改任何用户（包括其自己）的用户名。其他用户无法更改自己的用户名。"}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-2",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-2",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您需要所有者权限。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"更改用户名-1",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改用户名-1",children:"#"}),"更改用户名"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您要更改其用户名的人员。"}),`
`,(0,i.jsxs)(s.li,{children:["在用户名旁边，选择 [mdi:pencil] ",(0,i.jsx)(s.strong,{children:"编辑"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"更改用户名"})," 对话框中，输入 ",(0,i.jsx)(s.strong,{children:"新用户名"})," 并选择 ",(0,i.jsx)(s.strong,{children:"更改"}),`。
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["用户名必须为小写，且不能以空格开头或结尾。详情请参阅",(0,i.jsx)(s.a,{href:"#username-format",children:"用户名格式"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"更改身份验证设置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改身份验证设置",children:"#"}),"更改身份验证设置"]}),`
`,(0,i.jsx)(s.p,{children:"要了解如何编辑密码或多重身份验证等身份验证设置，请参阅以下主题："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/docs/authentication/index.html",children:"身份验证"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/docs/authentication/multi-factor-auth/index.html",children:"多重身份验证"})}),`
`,(0,i.jsx)(s.li,{children:(0,i.jsx)(s.a,{href:"/home-assistant/docs/locked_out/index.html",children:"帮助，我被锁在外面了"})}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"删除用户或人员",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除用户或人员",children:"#"}),"删除用户或人员"]}),`
`,(0,i.jsxs)(s.p,{children:["管理员可以删除其他人员及其用户账户。由于人员和用户是",(0,i.jsx)(s.a,{href:"#about-persons-and-users",children:"两个不同的概念"}),"，您可以只删除其中一个："]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"如果您删除人员，其关联的用户账户也会被删除。"}),`
`,(0,i.jsx)(s.li,{children:"如果您只删除用户，人员会保留。该人员无法再登录，但仍可用于在场检测、显示在地图上，并用于自动化中。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"前提条件-3",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件-3",children:"#"}),"前提条件"]}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:"您需要管理员权限。"}),`
`,(0,i.jsx)(s.li,{children:"您无法删除所有者账户或您当前登录所用的账户。"}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"删除人员及其用户账户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#删除人员及其用户账户",children:"#"}),"删除人员及其用户账户"]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})})," 并选择您要删除的人员。"]}),`
`,(0,i.jsxs)(s.li,{children:["在对话框底部，选择 ",(0,i.jsx)(s.strong,{children:"删除"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择 ",(0,i.jsx)(s.strong,{children:"确定"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(s.h3,{id:"只删除用户账户并保留人员",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#只删除用户账户并保留人员",children:"#"}),"只删除用户账户并保留人员"]}),`
`,(0,i.jsx)(s.p,{children:"当您想撤销某人对 Home Assistant 的访问权限，但仍希望追踪其在场状态时，可以只删除用户。例如，当家庭成员不应再能登录，但您仍希望其在场状态驱动自动化并显示在地图上时。"}),`
`,(0,i.jsxs)(s.p,{children:[`:::important
`,(0,i.jsx)(s.strong,{children:"丢失用户账户的风险"})]}),`
`,(0,i.jsxs)(s.p,{children:["关闭 ",(0,i.jsx)(s.strong,{children:"允许登录"})," 将永久删除该用户账户及其登录凭据。您以后无法再将同一账户关联到该人员。"]}),`
`,(0,i.jsx)(s.p,{children:"为避免这种情况："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:["如果该人员只是暂时不应登录，请改为停用该用户账户。在 ",(0,i.jsx)(s.strong,{children:"用户"})," 标签页上，选择该用户，关闭 ",(0,i.jsx)(s.strong,{children:"活跃"}),"，然后选择 ",(0,i.jsx)(s.strong,{children:"保存"}),`。
:::`]}),`
`]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})})," 并选择您要删除其登录的人员。"]}),`
`,(0,i.jsxs)(s.li,{children:["关闭 ",(0,i.jsx)(s.strong,{children:"允许登录"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["在 ",(0,i.jsx)(s.strong,{children:"删除用户账户"})," 对话框中，选择 ",(0,i.jsx)(s.strong,{children:"删除"}),"。"]}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"该用户账户及其登录凭据将被删除，但人员会保留。"}),`
`,(0,i.jsxs)(s.h3,{id:"通过用户标签页删除用户",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过用户标签页删除用户",children:"#"}),"通过用户标签页删除用户"]}),`
`,(0,i.jsx)(s.p,{children:"您也可以不通过人员直接删除用户账户。这对于仅用户的账户很有用。"}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["前往 ",(0,i.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/people/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(s.img,{src:"https://my.home-assistant.io/badges/people.svg",alt:"Open 设置 > 人员 in your Home Assistant instance."})})," 并选择 ",(0,i.jsx)(s.strong,{children:"用户"})," 标签页。"]}),`
`,(0,i.jsx)(s.li,{children:"选择您要删除的用户。"}),`
`,(0,i.jsxs)(s.li,{children:["在对话框底部，选择 ",(0,i.jsx)(s.strong,{children:"删除用户"}),"。"]}),`
`,(0,i.jsxs)(s.li,{children:["要确认，请选择 ",(0,i.jsx)(s.strong,{children:"确定"}),"。"]}),`
`]})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(h,{...e})}):h(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fconfiguration%2Fuser-configuration.md"]={toc:[{id:"关于人员与用户",text:"关于人员与用户",depth:2},{id:"关于用户账户",text:"关于用户账户",depth:2},{id:"用户名格式",text:"用户名格式",depth:3},{id:"关于您的账户个人资料",text:"关于您的账户个人资料",depth:2},{id:"更改您的名字和头像",text:"更改您的名字和头像",depth:2},{id:"前提条件",text:"前提条件",depth:3},{id:"更改您的名字和头像-1",text:"更改您的名字和头像",depth:3},{id:"更改主题和整理侧边栏",text:"更改主题和整理侧边栏",depth:2},{id:"更改您的本地化设置",text:"更改您的本地化设置",depth:2},{id:"更改您的浏览器设置",text:"更改您的浏览器设置",depth:2},{id:"添加人员",text:"添加人员",depth:2},{id:"更改其他人员的显示名称",text:"更改其他人员的显示名称",depth:2},{id:"前提条件-1",text:"前提条件",depth:3},{id:"更改其他人员的显示名称-1",text:"更改其他人员的显示名称",depth:3},{id:"更改用户名",text:"更改用户名",depth:2},{id:"前提条件-2",text:"前提条件",depth:3},{id:"更改用户名-1",text:"更改用户名",depth:3},{id:"更改身份验证设置",text:"更改身份验证设置",depth:2},{id:"删除用户或人员",text:"删除用户或人员",depth:2},{id:"前提条件-3",text:"前提条件",depth:3},{id:"删除人员及其用户账户",text:"删除人员及其用户账户",depth:3},{id:"只删除用户账户并保留人员",text:"只删除用户账户并保留人员",depth:3},{id:"通过用户标签页删除用户",text:"通过用户标签页删除用户",depth:3}],title:"人员和用户配置",headingTitle:"人员和用户配置",frontmatter:{title:"人员和用户配置",description:"管理您自己的个人资料以及使用 Home Assistant 的人员，例如显示名称、用户名和身份验证设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",related:[{docs:"/docs/authentication/"},{title:"身份验证"},{docs:"/docs/authentication/multi-factor-auth/"},{title:"多重身份验证"},{docs:"/integrations/person/"},{title:"人员（Person）"},{docs:"/docs/locked_out/"},{title:"帮助，我被锁在外面了"},{docs:"/docs/configuration/basic/"},{title:"家庭信息"}],search:!1},description:"管理您自己的个人资料以及使用 Home Assistant 的人员，例如显示名称、用户名和身份验证设置。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:t})}}]);