"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["tk8"],{To(e,s,r){r.N(s);var d=r.r("X1"),i=r.r("l"),t=r.r("A");function n(e){let s={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",img:"img",li:"li",ol:"ol",p:"p",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",...i.R(),...e.components};return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsxs)(s.h1,{id:"url-处理器",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#url-处理器",children:"#"}),"URL 处理器"]}),`
`,(0,d.jsx)(s.p,{children:"Home Assistant 支持通过 URL 从其他应用打开。"}),`
`,(0,d.jsxs)(s.h2,{id:"平台兼容性",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#平台兼容性",children:"#"}),"平台兼容性"]}),`
`,(0,d.jsx)(s.p,{children:"不同类型深度链接的平台支持会有所不同，请查阅下表了解您的平台可用的深度链接类型。"}),`
`,(0,d.jsxs)(s.table,{className:"core-table",children:[`
  `,(0,d.jsxs)(s.thead,{children:[`
    `,(0,d.jsxs)(s.tr,{children:[`
      `,(0,d.jsx)(s.th,{children:(0,d.jsx)(s.strong,{children:"深度链接类型"})}),`
      `,(0,d.jsxs)(s.th,{children:[(0,d.jsx)(s.img,{alt:"Android",src:"/companion-assets/android.svg"})," Android"]}),`
      `,(0,d.jsxs)(s.th,{children:[(0,d.jsx)(s.img,{alt:"iOS",src:"/companion-assets/iOS.svg"})," & ",(0,d.jsx)(s.img,{alt:"macOS",src:"/companion-assets/macOS.svg"})]}),`
      `]}),`
  `]}),`
    `,(0,d.jsxs)(s.tbody,{children:[`
      `,(0,d.jsxs)(s.tr,{children:[`
        `,(0,d.jsx)(s.td,{children:"导航"}),`
        `,(0,d.jsx)(s.td,{children:"✅"}),`
        `,(0,d.jsx)(s.td,{children:"✅"}),`
      `]}),`
      `,(0,d.jsxs)(s.tr,{children:[`
        `,(0,d.jsx)(s.td,{children:"调用服务"}),`
        `,(0,d.jsx)(s.td,{}),`
        `,(0,d.jsx)(s.td,{children:"✅"}),`
      `]}),`
        `,(0,d.jsxs)(s.tr,{children:[`
        `,(0,d.jsx)(s.td,{children:"触发事件"}),`
        `,(0,d.jsx)(s.td,{}),`
        `,(0,d.jsx)(s.td,{children:"✅"}),`
      `]}),`
        `,(0,d.jsxs)(s.tr,{children:[`
        `,(0,d.jsx)(s.td,{children:"发送位置"}),`
        `,(0,d.jsx)(s.td,{}),`
        `,(0,d.jsx)(s.td,{children:"✅"}),`
      `]}),`
    `]})]}),`
`,(0,d.jsxs)(s.h2,{id:"导航",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#导航",children:"#"}),"导航"]}),`
`,(0,d.jsx)(s.p,{children:"这允许您通过深度链接更新前端页面位置。要构建深度链接，请按照以下步骤操作："}),`
`,(0,d.jsxs)(s.ol,{children:[`
`,(0,d.jsxs)(s.li,{children:["在 Web 应用中导航到您想要深度链接的链接，例如 ",(0,d.jsx)(s.code,{children:"http://homeassistant.local:8123/dashboard-mobile/my-subview"})]}),`
`,(0,d.jsxs)(s.li,{children:["复制 URL 的路径部分，在这个例子中是 ",(0,d.jsx)(s.code,{children:"/dashboard-mobile/my-subview"})]}),`
`,(0,d.jsxs)(s.li,{children:["通过以 ",(0,d.jsx)(s.code,{children:"homeassistant://navigate"})," 开头并添加路径来构建您的 URL，例如 ",(0,d.jsx)(s.code,{children:"homeassistant://navigate/dashboard-mobile/my-subview"})]}),`
`]}),`
`,(0,d.jsx)(t.P,{type:"info",title:"Info",children:(0,d.jsxs)(s.p,{children:[`
默认情况下，如果您有多个服务器，应用会询问您要导航到哪个服务器。
要定义您要导航到哪个服务器，请使用查询参数 `,(0,d.jsx)(s.code,{children:"?server="}),"，如下例所示：",(0,d.jsx)(s.br,{}),(0,d.jsx)(s.br,{}),`
当您的服务器名称是 `,(0,d.jsx)(s.code,{children:"My Home"})," 时使用 ",(0,d.jsx)(s.code,{children:"homeassistant://navigate/webcams?server=My%20home"}),"，或者如果您想导航到第一个可用服务器，请使用 ",(0,d.jsx)(s.code,{children:"?server=default"}),"。"]})}),`
`,(0,d.jsxs)(s.h2,{id:"调用服务",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调用服务",children:"#"}),"调用服务"]}),`
`,(0,d.jsxs)(s.p,{children:["示例：",(0,d.jsx)(s.code,{children:"homeassistant://call_service/device_tracker.see?entity_id=device_tracker.entity"})]}),`
`,(0,d.jsx)(s.p,{children:"查询参数作为字典传递到调用中。"}),`
`,(0,d.jsx)(t.P,{type:"info",title:"Info",children:(0,d.jsxs)(s.p,{children:[`
如果多个服务器连接到一个应用，`,(0,d.jsx)(s.code,{children:"call_service"})," 链接将使用列表中的第一个服务器处理。"]})}),`
`,(0,d.jsxs)(s.h2,{id:"触发事件",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发事件",children:"#"}),"触发事件"]}),`
`,(0,d.jsxs)(s.p,{children:["您可以创建一个",(0,d.jsx)(s.a,{href:"https://www.home-assistant.io/docs/automation/trigger/#event-trigger",rel:"noopener noreferrer",target:"_blank",children:"事件触发器"}),"并触发该事件。"]}),`
`,(0,d.jsxs)(s.p,{children:["示例：",(0,d.jsx)(s.code,{children:"homeassistant://fire_event/custom_event?entity_id=MY_CUSTOM_EVENT"})]}),`
`,(0,d.jsx)(s.p,{children:"查询参数作为字典传递到调用中。"}),`
`,(0,d.jsx)(t.P,{type:"info",title:"Info",children:(0,d.jsxs)(s.p,{children:[`
如果多个服务器连接到一个应用，`,(0,d.jsx)(s.code,{children:"fire_event"})," 链接将使用列表中的第一个服务器处理。"]})}),`
`,(0,d.jsxs)(s.h2,{id:"发送位置",children:[(0,d.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送位置",children:"#"}),"发送位置"]}),`
`,(0,d.jsxs)(s.p,{children:["示例：",(0,d.jsx)(s.code,{children:"homeassistant://send_location/"})]})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,d.jsx)(s,{...e,children:(0,d.jsx)(n,{...e})}):n(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["companion%2Fintegrations%2Furl-handler.md"]={toc:[{id:"平台兼容性",text:"平台兼容性",depth:2},{id:"导航",text:"导航",depth:2},{id:"调用服务",text:"调用服务",depth:2},{id:"触发事件",text:"触发事件",depth:2},{id:"发送位置",text:"发送位置",depth:2}],title:"URL 处理器",headingTitle:"URL 处理器",frontmatter:{title:"URL 处理器",description:"Home Assistant 支持通过 URL 从其他应用打开。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。",id:"url-handler"},description:"Home Assistant 支持通过 URL 从其他应用打开。 本页属于 Home Assistant 配套应用文档，适合查阅 iOS、Android、通知、传感器与移动端能力。"},r.d(s,{},{default:h})}}]);