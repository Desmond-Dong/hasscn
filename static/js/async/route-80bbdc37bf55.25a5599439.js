"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["42m"],{ol(i,e,s){s.N(e);var d=s.r("X1"),r=s.r("l"),n=s.r("A");function l(i){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",...r.R(),...i.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(e.h1,{id:"android-小部件",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#android-小部件",children:"#"}),"Android 小部件"]}),`
`,(0,d.jsxs)(e.p,{children:[(0,d.jsx)(e.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}})," Android 应用允许用户在主屏幕上创建小部件，以便用户可以执行各种操作，如执行操作、显示实体状态甚至渲染模板。您可以像任何应用一样，根据设备启动器正常添加小部件。当启用数据节省模式时，小部件将不起作用，您还需要确保应用的后台数据已启用。如果您发现小部件不再工作，请尝试重新创建它。也可以通过导航到",(0,d.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," > 伴侣应用 > 管理小部件来编辑小部件，如果您使用的是 Android 12，还可以通过长按小部件并点击编辑图标来编辑它。"]}),`
`,(0,d.jsx)(e.p,{children:"只要设备支持，也可以从管理小部件设置页面添加小部件。"}),`
`,(0,d.jsx)(n.P,{type:"tip",title:"Tip",children:(0,d.jsxs)(e.p,{children:[`
使用 Home Assistant 2025.12 或更高版本时，您还可以通过打开实体的`,(0,d.jsx)(e.strong,{children:"更多信息"}),"（点击实体或通过溢出菜单访问）直接从实体创建小部件。在",(0,d.jsx)(e.strong,{children:"更多信息"}),"中，选择",(0,d.jsx)(e.strong,{children:"添加到"}),"并选择添加小部件。请注意，此功能仅支持",(0,d.jsx)(e.a,{href:"#%E5%8F%AF%E7%94%A8%E5%B0%8F%E9%83%A8%E4%BB%B6",children:"兼容的实体类型"}),`，您必须在希望小部件出现的设备上执行此操作。
`,(0,d.jsx)(e.img,{alt:"Home Assistant 更多信息对话框添加到",src:"/companion-assets/add_to_widget.png",width:"450"})]})}),`
`,(0,d.jsxs)(n.P,{type:"note",title:"Note",children:[(0,d.jsx)(e.p,{children:`
默认情况下，小部件在屏幕开启时每 30 分钟更新一次。在最近的 Android 版本中，除非您向应用授予额外权限，否则小部件无法更频繁地更新。`}),(0,d.jsx)(e.p,{children:"为确保您的小部件保持最新，请按照以下步骤操作："}),(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsxs)(e.li,{children:["打开 ",(0,d.jsx)(e.strong,{children:"Android 设置"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["导航到 ",(0,d.jsx)(e.strong,{children:"通知"})," > ",(0,d.jsx)(e.strong,{children:"（隐私部分）通知读取、回复和控制"}),"。"]}),`
`,(0,d.jsxs)(e.li,{children:["找到 ",(0,d.jsx)(e.strong,{children:"Home Assistant"})," 应用。"]}),`
`,(0,d.jsxs)(e.li,{children:["启用 ",(0,d.jsx)(e.strong,{children:"允许通知访问"}),"。您可以只勾选第一项（",(0,d.jsx)(e.code,{children:"实时"}),"）。"]}),`
`]}),(0,d.jsx)(e.p,{children:"这允许应用实时更新小部件。请记住，频繁更新可能会影响电池寿命，尤其是当小部件中使用的实体经常更改时。"})]}),`
`,(0,d.jsxs)(e.h2,{id:"可用小部件",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#可用小部件",children:"#"}),"可用小部件"]}),`
`,(0,d.jsxs)(e.h3,{id:"操作按钮",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作按钮",children:"#"}),"操作按钮"]}),`
`,(0,d.jsx)(e.p,{children:"此小部件在被点击时执行一个操作。如果调用成功，用户将看到绿色勾号，如果失败则显示红色。红色表示小部件设置不当、Home Assistant 服务器不可用或 Home Assistant 日志中指出的其他错误。"}),`
`,(0,d.jsx)(e.p,{children:'您可以设置"需要认证"复选框。如果设置了，则在执行操作之前需要设备凭据（即 PIN、图案、生物识别...）。'}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsx)(e.li,{children:"长按主屏幕上的任何空白区域"}),`
`,(0,d.jsx)(e.li,{children:"在小部件列表中向下滚动到 Home Assistant"}),`
`,(0,d.jsx)(e.li,{children:"将操作按钮小部件拖到主屏幕上的空白区域"}),`
`,(0,d.jsx)(e.li,{children:"选择您希望执行的操作"}),`
`,(0,d.jsx)(e.li,{children:"填写所选操作的必需操作数据"}),`
`,(0,d.jsx)(e.li,{children:"为小部件提供名称和图标"}),`
`,(0,d.jsx)(e.li,{children:"保存小部件"}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"实体状态",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#实体状态",children:"#"}),"实体状态"]}),`
`,(0,d.jsx)(e.p,{children:"此小部件将在实体状态更改或手动刷新时更新。此小部件允许用户选择他们希望获取状态和属性的任何实体，以及设置文本大小并在状态和属性之间添加自定义分隔符。"}),`
`,(0,d.jsxs)(e.ol,{children:[`
`,(0,d.jsx)(e.li,{children:"长按主屏幕上的任何空白区域"}),`
`,(0,d.jsx)(e.li,{children:"在小部件列表中向下滚动到 Home Assistant"}),`
`,(0,d.jsx)(e.li,{children:"将实体状态小部件拖到主屏幕上的空白区域"}),`
`,(0,d.jsx)(e.li,{children:"输入您希望查看状态的实体 ID"}),`
`,(0,d.jsx)(e.li,{children:"如果需要，选择属性复选框并选择您希望添加到状态的属性"}),`
`,(0,d.jsx)(e.li,{children:"如果需要，调整小部件文本大小"}),`
`,(0,d.jsx)(e.li,{children:"如果需要，添加一个自定义分隔符放在状态和属性之间"}),`
`,(0,d.jsx)(e.li,{children:"如果支持，选择小部件的点击操作：切换实体或手动刷新状态（如果不支持，点击将刷新）"}),`
`,(0,d.jsx)(e.li,{children:"为小部件提供名称"}),`
`,(0,d.jsx)(e.li,{children:"保存小部件"}),`
`]}),`
`,(0,d.jsxs)(e.h3,{id:"媒体播放器",children:[(0,d.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#媒体播放器",children:"#"}),"媒体播放器"]})]})}function t(){let i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...i.components};return e?(0,d.jsx)(e,{...i,children:(0,d.jsx)(l,{...i})}):l(i)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["companion%2Fintegrations%2Fandroid-widgets.md"]={toc:[{id:"可用小部件",text:"可用小部件",depth:2},{id:"操作按钮",text:"操作按钮",depth:3},{id:"实体状态",text:"实体状态",depth:3},{id:"媒体播放器",text:"媒体播放器",depth:3}],title:"Android 小部件",headingTitle:"Android 小部件",frontmatter:{title:"Android 小部件",description:'<img src="/companion-assets/android.svg" alt="Android" style="height: 1em; vertical-align: middle;" / Android 应用允许用户在主屏幕上创建小部件，以便用户可以执行各种操作。',id:"android-widgets"},description:'<img src="/companion-assets/android.svg" alt="Android" style="height: 1em; vertical-align: middle;" / Android 应用允许用户在主屏幕上创建小部件，以便用户可以执行各种操作。'},s.d(e,{},{default:t})}}]);