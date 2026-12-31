"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["f1d"],{Yw(e,r,n){n.N(r);var s=n.r("X1"),t=n.r("l");function i(e){let r={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...t.R(),...e.components};return(0,s.jsxs)(s.Fragment,{children:[(0,s.jsxs)(r.h1,{id:"触觉反馈",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触觉反馈",children:"#"}),"触觉反馈"]}),`
`,(0,s.jsx)(r.p,{children:"Home Assistant 伴侣应用具有触觉反馈功能，在与 UI 交互时提供物理反馈。您会感受到触觉反馈的区域包括开关（灯光、开关、输入布尔值）和输入选择。某些场景（如无效操作错误）也会产生触觉反馈。"}),`
`,(0,s.jsxs)(r.p,{children:[(0,s.jsx)(r.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),(0,s.jsx)(r.br,{})]}),`
`,(0,s.jsx)(r.p,{children:"支持触觉反馈的 iPhone 机型包括 iPhone 7 和 7 Plus、iPhone 8 和 8 Plus、iPhone X、XR、XS、XS Max、iPhone 11 和 11 Pro。"}),`
`,(0,s.jsx)(r.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}}),`
`,(0,s.jsx)(r.p,{children:"具有触觉反馈支持和/或振动马达的 Android 设备可以预期会感受到某种类型的反馈。"}),`
`,(0,s.jsxs)(r.h2,{id:"禁用触觉反馈",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#禁用触觉反馈",children:"#"}),"禁用触觉反馈"]}),`
`,(0,s.jsxs)(r.p,{children:['Home Assistant 伴侣应用遵循操作系统级别的禁用触觉反馈设置。在 iOS 设置中，导航到"声音与触感"，然后在屏幕底部关闭"系统触感"。有关更多信息，请参阅 ',(0,s.jsx)(r.a,{href:"https://support.apple.com/guide/iphone/change-the-sounds-and-vibrations-iph07c867f28/ios",rel:"noopener noreferrer",target:"_blank",children:"Apple 支持文档"}),"。在 Android 上，您可以从 Home Assistant 用户配置文件页面禁用振动来禁用此功能。"]}),`
`,(0,s.jsxs)(r.h2,{id:"开发者将触觉反馈集成到自定义卡片中",children:[(0,s.jsx)(r.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开发者将触觉反馈集成到自定义卡片中",children:"#"}),"开发者：将触觉反馈集成到自定义卡片中"]}),`
`,(0,s.jsx)(r.p,{children:"待办：将触觉反馈支持集成到自定义卡片的说明将放在这里。当您的自定义卡片被交互时，您可以触发一个事件，iOS 应用将监听该事件并将其重新解释为触觉反馈。"}),`
`,(0,s.jsxs)(r.p,{children:["Home Assistant 伴侣应用支持 ",(0,s.jsx)(r.a,{href:"https://developer.apple.com/design/human-interface-guidelines/ios/user-interaction/feedback/",rel:"noopener noreferrer",target:"_blank",children:"Apple 人机界面指南"}),"定义的所有七个触觉强度级别。Android 将尝试尽力使用现有的",(0,s.jsx)(r.a,{href:"https://developer.android.com/reference/android/view/HapticFeedbackConstants#constants_1",rel:"noopener noreferrer",target:"_blank",children:"触觉反馈常量"}),"和/或",(0,s.jsx)(r.a,{href:"https://developer.android.com/reference/android/os/VibrationEffect.html#constants_1",rel:"noopener noreferrer",target:"_blank",children:"振动效果"}),"来匹配这些级别。"]}),`





































`,(0,s.jsxs)(r.table,{children:[(0,s.jsx)(r.thead,{children:(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.th,{children:"触觉反馈"}),(0,s.jsx)(r.th,{children:"描述"})]})}),(0,s.jsxs)(r.tbody,{children:[(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"success"})}),(0,s.jsx)(r.td,{children:"表示任务或操作已完成。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"warning"})}),(0,s.jsx)(r.td,{children:"表示任务或操作产生了某种警告。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"failure"})}),(0,s.jsx)(r.td,{children:"表示任务或操作已失败。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"light"})}),(0,s.jsx)(r.td,{children:"提供补充视觉体验的物理隐喻。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"medium"})}),(0,s.jsx)(r.td,{children:"提供补充视觉体验的物理隐喻。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"heavy"})}),(0,s.jsx)(r.td,{children:"提供补充视觉体验的物理隐喻。"})]}),(0,s.jsxs)(r.tr,{children:[(0,s.jsx)(r.td,{children:(0,s.jsx)(r.code,{children:"selection"})}),(0,s.jsx)(r.td,{children:"表示选择正在主动更改。"})]})]})]}),`
`,(0,s.jsx)(r.p,{children:(0,s.jsx)(r.strong,{children:"使用触觉反馈的自定义卡片："})}),`
`,(0,s.jsxs)(r.ul,{children:[`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/custom-cards/button-card",rel:"noopener noreferrer",target:"_blank",children:"Button Card"})," 作者 RomRider"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/custom-cards/radial-menu",rel:"noopener noreferrer",target:"_blank",children:"RadialMenu"})," 作者 Ian Richardson"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/sbryfcz/harmony-card",rel:"noopener noreferrer",target:"_blank",children:"Harmony Card"})," 作者 Sam Bryfczynski"]}),`
`,(0,s.jsxs)(r.li,{children:[(0,s.jsx)(r.a,{href:"https://github.com/nervetattoo/simple-thermostat",rel:"noopener noreferrer",target:"_blank",children:"Simple Thermostat Card"})," 作者 Raymond Julin"]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:r}={...t.R(),...e.components};return r?(0,s.jsx)(r,{...e,children:(0,s.jsx)(i,{...e})}):i(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["companion%2Fintegrations%2Fhaptics.md"]={toc:[{id:"禁用触觉反馈",text:"禁用触觉反馈",depth:2},{id:"开发者将触觉反馈集成到自定义卡片中",text:"开发者：将触觉反馈集成到自定义卡片中",depth:2}],title:"触觉反馈",headingTitle:"触觉反馈",frontmatter:{title:"触觉反馈",description:"Home Assistant 伴侣应用具有触觉反馈功能，在与 UI 交互时提供物理反馈。您会感受到触觉反馈的区域包括开关（灯光、开关、输入布尔值）和输入选择。某些场景（如无效操作错误）也会产生触觉反馈。 本页属于 Home Assistant 配套应用文档。",id:"haptics"},description:"Home Assistant 伴侣应用具有触觉反馈功能，在与 UI 交互时提供物理反馈。您会感受到触觉反馈的区域包括开关（灯光、开关、输入布尔值）和输入选择。某些场景（如无效操作错误）也会产生触觉反馈。 本页属于 Home Assistant 配套应用文档。"},n.d(r,{},{default:d})}}]);