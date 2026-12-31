"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["qqf"],{yyh(s,e,r){r.N(e);var n=r.r("X1"),i=r.r("l");function a(s){let e={a:"a",code:"code",em:"em",h1:"h1",h3:"h3",h4:"h4",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",...i.R(),...s.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(e.h1,{id:"ibeacons让存在检测更好地工作第-i-部分",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#ibeacons让存在检测更好地工作第-i-部分",children:"#"}),"iBeacons：让存在检测更好地工作（第 I 部分）"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.em,{children:["本文作者是 Home Assistant 贡献者 ",(0,n.jsx)(e.a,{href:"https://github.com/pavoni",rel:"noopener noreferrer",target:"_blank",children:"Greg Dowling"}),"。"]})}),`
`,(0,n.jsx)(e.p,{children:"2013 年，Apple 推出了 iBeacons：一类蓝牙低功耗（LE）设备，会向附近的设备（包括大多数智能手机）广播其标识符。乍看之下，很难想象它们为何会有用。在这篇分为两部分的博客中，我将尝试解释它们为什么有用，以及如何将它们与 Home Assistant 配合使用。"}),`
`,(0,n.jsxs)(e.p,{children:["我开始使用 iBeacons 的原因是为了改进存在检测（我认为大多数人也是如此），所以这就是我在 ",(0,n.jsx)(e.em,{children:"part 1"})," 中要讨论的内容。在 ",(0,n.jsx)(e.em,{children:"part 2"})," 中，我将讨论如何使用 iBeacons 跟踪那些无法跟踪自己的设备。"]}),`
`,(0,n.jsxs)(e.h3,{id:"使用信标改进-owntracks-位置数据",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用信标改进-owntracks-位置数据",children:"#"}),"使用信标改进 OwnTracks 位置数据"]}),`
`,(0,n.jsxs)(e.p,{children:["当你在标准的 ",(0,n.jsx)(e.em,{children:"major move"})," 模式下使用 OwnTracks 时（这种模式对手机电池友好），它有时无法在你希望的时候更新。就我而言，我发现它经常会在回家路上发送位置更新，但当我到家时却不更新。结果是 Home Assistant 会认为我离家 500 米远，并且要过很久才会注意到我已经到家。这也意味着，本应在我到家时开灯的自动化无法很好地工作！有几次我的手机位置在凌晨 2 点更新，并为我打开了灯。幸运的是，我的妻子非常有耐心！"]}),`
`,(0,n.jsx)(e.p,{children:"幸运的是，OwnTracks 支持 iBeacons，所以我可以使用它们让存在检测更可靠。当 OwnTracks 看到一个它能识别的信标时，它会发送更新。这意味着，如果你在前门放置一个信标，OwnTracks 会在你到家后几秒钟内看到它，并发送更新，说明它看到了这个 iBeacon。"}),`
`,`
`,(0,n.jsxs)(e.h3,{id:"开始使用",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#开始使用",children:"#"}),"开始使用"]}),`
`,(0,n.jsxs)(e.p,{children:["要做到这一点，你首先需要在 Home Assistant 中设置 ",(0,n.jsx)(e.a,{href:"/integrations/mqtt/#picking-a-broker",children:"MQTT"})," 和 ",(0,n.jsx)(e.a,{href:"/integrations/owntracks",children:"OwnTracks"}),"，并确保 HA 能够跟踪你的手机。"]}),`
`,(0,n.jsx)(e.p,{children:"然后你必须 (A) 告诉 Home Assistant 信标位于何处，以及 (B) 告诉 OwnTracks 识别该信标。"}),`
`,(0,n.jsxs)(e.h4,{id:"a-告诉-home-assistant-你的信标位于何处",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#a-告诉-home-assistant-你的信标位于何处",children:"#"}),"A. 告诉 Home Assistant 你的信标位于何处"]}),`
`,(0,n.jsx)(e.p,{children:"你通过创建一个包含信标经度和纬度的地理位置区域（zone），来告诉 Home Assistant 固定位置。你还应该为该地理位置区域命名，这个名称在你设置 OwnTracks 时也会用到。例如，这个地理位置区域指定了我车道的位置。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.strong,{children:["示例 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 条目"]})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"zone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Drive'"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      latitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" XXX"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      longitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YYY"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      radius"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 100"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"半径不会被信标代码使用，但会被 GPS 位置感知代码使用。我稍后会再谈到这一点。现在只需使用 50 或 100。"}),`
`,(0,n.jsx)(e.p,{children:"创建地理位置区域后，你需要重启 HA。下一步是："}),`
`,(0,n.jsxs)(e.h4,{id:"b-告诉-owntracks-跟踪你的信标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#b-告诉-owntracks-跟踪你的信标",children:"#"}),"B. 告诉 OwnTracks 跟踪你的信标"]}),`
`,(0,n.jsxs)(e.ol,{children:[`
`,(0,n.jsx)(e.li,{children:"打开你手机上的 OwnTracks 应用"}),`
`,(0,n.jsxs)(e.li,{children:["点击屏幕底部的 ",(0,n.jsx)(e.code,{children:"Regions"})," 菜单"]}),`
`,(0,n.jsxs)(e.li,{children:["点击屏幕右上角的 ",(0,n.jsx)(e.code,{children:"+"})," 符号"]}),`
`,(0,n.jsxs)(e.li,{children:["为信标命名，例如 ",(0,n.jsx)(e.code,{children:"-drive"}),"（名称以 ",(0,n.jsx)(e.code,{children:"-"})," 开头，原因见下文）"]}),`
`,(0,n.jsxs)(e.li,{children:["将 Share 切换为 ",(0,n.jsx)(e.code,{children:"On"})]}),`
`,(0,n.jsxs)(e.li,{children:["跳过 ",(0,n.jsx)(e.code,{children:"Circular Region"})," 部分"]}),`
`,(0,n.jsxs)(e.li,{children:["输入你的信标的 ",(0,n.jsx)(e.code,{children:"UUID"}),"——这可能写在你的信标上——或者你可以从 iBeacon 设备随附的管理应用中复制它。它是一个很长的数字——所以如果可以复制，会更容易！"]}),`
`,(0,n.jsxs)(e.li,{children:["输入你的 iBeacon 的 ",(0,n.jsx)(e.code,{children:"Minor"})," 和 ",(0,n.jsx)(e.code,{children:"Major"})," 编号——或将它们保留为 0，这会匹配所有具有该 ",(0,n.jsx)(e.code,{children:"UUID"})," 的信标"]}),`
`]}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{width:"200",border:"2",src:"/home-assistant/images/blog/2016-04-ibeacons/owntracks_beacon_setup.png"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"添加 iBeacon 后，你应该能在 OwnTracks 的区域屏幕上看到它。如果你的手机能看到来自该信标的数据包，OwnTracks 会将相关区域变为红色。"}),`
`,(0,n.jsxs)(e.p,{className:"img",children:[`
  `,(0,n.jsx)(e.img,{width:"200",src:"/home-assistant/images/blog/2016-04-ibeacons/owntracks_red_beacon.png"}),`
`]}),`
`,(0,n.jsx)(e.p,{children:"当 OwnTracks 看到该信标（并将区域变为红色）时，它还会向 HA 发送一个 MQTT 数据包，说明你已进入该区域。"}),`
`,(0,n.jsxs)(e.p,{children:["上述配置的结果将是：当你的手机看到该信标时，将 device.phone 的位置设置为 ",(0,n.jsx)(e.code,{children:"Drive"}),"（并将 GPS 位置设置为 XXX,YYY）。"]}),`
`,(0,n.jsx)(e.p,{children:"因此，通过上述步骤，你应该能够提高跟踪手机的可靠性，并及时向 HA 发送更新。我为我的家做了这个设置，现在当我步行到家之前，灯就会亮起。如果我开车到达，它们会在到达后几秒钟内亮起，在我走到前门之前。"}),`
`,(0,n.jsxs)(e.p,{children:["我还很高兴地说，我不再会在凌晨 2 点收到一个 ",(0,n.jsx)(e.em,{children:"arrive home"})," 事件并因此开灯。我希望我已经让你相信 iBeacons 值得一试！"]}),`
`,(0,n.jsxs)(e.h3,{id:"混合使用信标和-gps-位置",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#混合使用信标和-gps-位置",children:"#"}),"混合使用信标和 GPS 位置"]}),`
`,(0,n.jsx)(e.p,{children:"你可能会使用信标让你进入现有 GPS 地理位置区域的过程更可靠。默认情况下，信标或 GPS 位置都可以让你进入一个地理位置区域，而且 HA 有一些逻辑应该能让二者很好地协同工作（当你处于 iBeacon 地理位置区域时，它会忽略 GPS 更新）。"}),`
`,(0,n.jsx)(e.p,{children:"不过，你也可以在 GPS 效果不佳的场景中使用信标。"}),`
`,(0,n.jsx)(e.p,{children:"这可能是因为地理位置区域彼此太近——甚至相互重叠！例如，我的妻子在隔壁工作，而我无法通过 GPS 检测她是在家还是在办公室，因为精度不够高。不过，我可以使用两个信标来做到这一点。"}),`
`,(0,n.jsxs)(e.p,{children:["要让这种类型的存​​在检测工作，你需要在 Home Assistant 中通过将地理位置区域设为 ",(0,n.jsx)(e.code,{children:"passive"})," 来关闭该区域的 GPS。这一点很重要，因为否则 HA 会在数据不足的情况下尝试在两个相距很近的地理位置区域之间做出判断。这效果并不好。"]}),`
`,(0,n.jsx)(e.p,{children:"被动地理位置区域只能通过 iBeacon 进入，因此 GPS 位置更新将始终选择另一个地理位置区域。"}),`
`,(0,n.jsx)(e.p,{children:"我将我的 Home 地理位置区域设置为标准区域，将我的办公室地理位置区域设置为被动区域，因此可以通过 GPS 或信标以正常方式进入 home 地理位置区域。"}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.strong,{children:["示例 ",(0,n.jsx)(e.code,{children:"configuration.yaml"})," 条目"]})}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(e.code,{children:[(0,n.jsx)(e.span,{className:"line"}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"zone"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 'Office'"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      latitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" XXX"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      longitude"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" YYY"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      radius"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 3"})]}),`
`,(0,n.jsxs)(e.span,{className:"line",children:[(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      passive"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsx)(e.p,{children:"你可以使用这种技术来尝试检测某人在哪个房间。这可能让你注意到某人是在客厅还是卧室——即使一个在另一个上方（尽管信标数据包确实会穿过墙壁和地板）。"}),`
`,(0,n.jsx)(e.p,{children:"要让这一点发挥作用，你很可能需要试验信标信号强度，以尽量让信标接收范围与你想要跟踪的位置相匹配。如果你成功做到了，请告诉我（这在我家的开放式住宅中说不通）。"}),`
`,(0,n.jsxs)(e.h3,{id:"结论",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#结论",children:"#"}),"结论"]}),`
`,(0,n.jsx)(e.p,{children:"存在跟踪听起来很简单——而且它是家庭自动化的重要组成部分。尝试之后就会发现，要把存在检测做对有多么困难。我发现 iBeacons 提高了了解我所在位置的可靠性和及时性，我希望我也鼓励了你尝试它们。"}),`
`,(0,n.jsxs)(e.h3,{id:"提示",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#提示",children:"#"}),"提示"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以 ",(0,n.jsx)(e.a,{href:"http://owntracks.org/booklet/features/beacons/",rel:"noopener noreferrer",target:"_blank",children:"在这里"})," 了解更多关于配置 OwnTracks 应用和信标的信息。"]}),`
`,(0,n.jsxs)(e.p,{children:["关于配置 Home Assistant 使用信标的信息在 ",(0,n.jsx)(e.a,{href:"/home-assistant/integrations/owntracks.html",children:"这里"}),"。"]}),`
`,(0,n.jsxs)(e.h4,{id:"连接与断开连接",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#连接与断开连接",children:"#"}),"连接与断开连接"]}),`
`,(0,n.jsxs)(e.p,{children:["OwnTracks 会将以 ",(0,n.jsx)(e.code,{children:"-"})," 开头的区域名称视为一种提示：在单个数据包丢失后，它不应断开连接。这会提高与信标保持连接的能力。"]}),`
`,(0,n.jsxs)(e.p,{children:["然而，即使使用此功能，我也注意到你仍然可能会丢失连接（尽管这似乎因信标制造商和类型而异——我会在 ",(0,n.jsx)(e.em,{children:"part 2"})," 中进一步讨论这一点）。这意味着最好考虑到你可能会在 HA 中看到错误的进入/离开事件。你可以通过更改信标发送数据包的频率以及提高信号强度来改善这一点（两者都会更快耗尽信标电池）。你通常可以在 iBeacon 制造商提供的应用中更改这些参数。你也可以找到一些高功率信标（这些对我来说效果很好）。"]}),`
`,(0,n.jsxs)(e.p,{children:["在自动化中，你可以使用 ",(0,n.jsx)(e.code,{children:"for:"})," 来避免在短暂断开连接期间触发，或使用带延迟的脚本。请继续关注 ",(0,n.jsx)(e.em,{children:"part 2"}),"，那里会有这方面的示例。"]}),`
`,(0,n.jsxs)(e.h4,{id:"为同一地理位置区域使用多个信标",children:[(0,n.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为同一地理位置区域使用多个信标",children:"#"}),"为同一地理位置区域使用多个信标"]}),`
`,(0,n.jsxs)(e.p,{children:["iBeacons 有一个 ",(0,n.jsx)(e.code,{children:"UUID"}),"（对于同一制造商的信标，通常设置为相同的值），以及一个 ",(0,n.jsx)(e.code,{children:"minor"})," 和一个 ",(0,n.jsx)(e.code,{children:"major"})," 编号。如果你将两个信标设置为完全相同的详细信息，那么 OwnTracks 会认为多个信标位于同一位置。"]}),`
`,(0,n.jsxs)(e.p,{children:["这意味着你可以在家中放置不止一个信标——连接到其中任何一个都会被 OwnTracks 和 HA 视为 ",(0,n.jsx)(e.code,{children:"home"}),"。这会减少断开连接的情况。"]}),`
`,(0,n.jsxs)(e.p,{children:["你可以通过使用相同的 ",(0,n.jsx)(e.code,{children:"UUID"})," 但不同的 ",(0,n.jsx)(e.code,{children:"major"})," / ",(0,n.jsx)(e.code,{children:"minor"})," 编号，并告诉 OwnTracks 不必关心某个特定区域的 ",(0,n.jsx)(e.code,{children:"minor"})," / ",(0,n.jsx)(e.code,{children:"major"})," 编号（将它们设为 0），来实现同样的效果。"]}),`
`,(0,n.jsx)(e.p,{children:(0,n.jsxs)(e.em,{children:["也请务必查看 ",(0,n.jsx)(e.a,{href:"/home-assistant/blog/2016-05-26-ibeacons-how-to-track-things-that-cant-track-themselves-part-ii/index.html",children:"第 II 部分"}),"，我在其中介绍了如何使用 iBeacons 跟踪任何物体。"]})})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,n.jsx)(e,{...s,children:(0,n.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fblog%2F2016-04-30-ibeacons-part-1-making-presence-detection-work-better.md"]={toc:[{id:"使用信标改进-owntracks-位置数据",text:"使用信标改进 OwnTracks 位置数据",depth:3},{id:"开始使用",text:"开始使用",depth:3},{id:"a-告诉-home-assistant-你的信标位于何处",text:"A. 告诉 Home Assistant 你的信标位于何处",depth:4},{id:"b-告诉-owntracks-跟踪你的信标",text:"B. 告诉 OwnTracks 跟踪你的信标",depth:4},{id:"混合使用信标和-gps-位置",text:"混合使用信标和 GPS 位置",depth:3},{id:"结论",text:"结论",depth:3},{id:"提示",text:"提示",depth:3},{id:"连接与断开连接",text:"连接与断开连接",depth:4},{id:"为同一地理位置区域使用多个信标",text:"为同一地理位置区域使用多个信标",depth:4}],title:"iBeacons：让存在检测更好地工作（第 I 部分）",headingTitle:"iBeacons：让存在检测更好地工作（第 I 部分）",frontmatter:{title:"iBeacons：让存在检测更好地工作（第 I 部分）",description:"一份分步指南，介绍如何通过集成 iBeacons 大幅改进你的存在检测。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。",search:!1},description:"一份分步指南，介绍如何通过集成 iBeacons 大幅改进你的存在检测。 本页属于 Home Assistant 中文博客与更新记录，适合了解版本演进、功能变更与社区动态。"},r.d(e,{},{default:c})}}]);