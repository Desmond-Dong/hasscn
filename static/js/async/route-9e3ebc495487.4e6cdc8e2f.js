"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["kn6"],{TH(e,s,d){d.N(s);var i=d.r("X1"),n=d.r("l");function r(e){let s={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",img:"img",p:"p",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"应用事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#应用事件",children:"#"}),"应用事件"]}),`
`,(0,i.jsxs)(s.h2,{id:"概述",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概述",children:"#"}),"概述"]}),`
`,(0,i.jsxs)(s.p,{children:["为了帮助运行自动化，例如清除应用图标角标，或您可能希望根据应用使用情况触发的其他任务，Home Assistant 伴侣应用会在某些情况下向 Home Assistant ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/events/",rel:"noopener noreferrer",target:"_blank",children:"事件总线"}),"触发不同的事件。"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),(0,i.jsx)(s.br,{})]}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"事件"}),(0,i.jsx)(s.th,{children:"原因"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ios.finished_launching"})}),(0,i.jsxs)(s.td,{children:["应用在尚未在后台运行时打开。这也会触发 ",(0,i.jsx)(s.code,{children:"ios.became_active"}),"。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ios.entered_background"})}),(0,i.jsx)(s.td,{children:"应用关闭但继续在后台运行（通过按主页按钮或在没有主页按钮的机型上向上滑动）。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ios.became_active"})}),(0,i.jsx)(s.td,{children:"应用打开，无论它是否已在后台。"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ios.zone_entered"})}),(0,i.jsxs)(s.td,{children:["进入区域。如果此区域小于 100m，这将包含一个 ",(0,i.jsx)(s.code,{children:"multi_region_zone_id"})," 键。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ios.zone_exited"})}),(0,i.jsxs)(s.td,{children:["离开区域。如果此区域小于 100m，这将包含一个 ",(0,i.jsx)(s.code,{children:"multi_region_zone_id"})," 键。"]})]})]})]}),`
`,(0,i.jsx)(s.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}}),`





























`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"事件"}),(0,i.jsx)(s.th,{children:"原因"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"android.intent_received"})}),(0,i.jsxs)(s.td,{children:["当应用收到来自",(0,i.jsx)(s.a,{href:"/companion/core/sensors.html#last-update-trigger-sensor",children:"上次更新传感器"}),"的注册意图的广播意图时。事件数据将包含意图操作字符串和任何意图附加信息（如果有）。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"android.navigation_started"})}),(0,i.jsxs)(s.td,{children:["当从 Android Auto/Automotive 中选择 ",(0,i.jsx)(s.code,{children:"导航"})," 类别下的实体时。事件数据将包含选定的实体 ID。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"android.zone_entered"})}),(0,i.jsxs)(s.td,{children:["进入区域。事件数据将包含所有位置数据，包括触发区域。仅限 ",(0,i.jsxs)(s.a,{href:"/companion/core/android-flavors.html",children:[(0,i.jsx)(s.code,{children:"full"})," 版本"]}),"用户可用。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"android.zone_exited"})}),(0,i.jsxs)(s.td,{children:["离开区域。事件数据将包含所有位置数据，包括触发区域。仅限 ",(0,i.jsxs)(s.a,{href:"/companion/core/android-flavors.html",children:[(0,i.jsx)(s.code,{children:"full"})," 版本"]}),"用户可用。"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"mobile_app.migration_failed"})}),(0,i.jsx)(s.td,{children:"应用数据库已损坏，并在迁移期间重置以允许应用打开。传感器需要重新启用，小部件需要重新创建。设备上也会发布通知告知用户该问题。"})]})]})]}),`
`,(0,i.jsx)(s.p,{children:"您可以使用 Home Assistant 开发者工具中的事件页面来显示特定事件的所有信息，方法是订阅您感兴趣的事件，并在您的设备上执行相应的操作。"})]})}function t(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(r,{...e})}):r(e)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["companion%2Fintegrations%2Fapp-events.md"]={toc:[{id:"概述",text:"概述",depth:2}],title:"应用事件",headingTitle:"应用事件",frontmatter:{title:"应用事件",description:"为了帮助运行自动化，例如清除应用图标角标，或您可能希望根据应用使用情况触发的其他任务，Home Assistant 伴侣应用会在某些情况下向 Home Assistant 事件总线(https://www.home-assistant.io/docs/configuration/events/)触发不同的事件。",id:"app-events"},description:"为了帮助运行自动化，例如清除应用图标角标，或您可能希望根据应用使用情况触发的其他任务，Home Assistant 伴侣应用会在某些情况下向 Home Assistant 事件总线(https://www.home-assistant.io/docs/configuration/events/)触发不同的事件。"},d.d(s,{},{default:t})}}]);