"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["0ak"],{gO(s,e,n){n.N(e);var r=n.r("X1"),i=n.r("l"),l=n.r("A");function o(s){let e={a:"a",code:"code",h1:"h1",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...i.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"概览",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#概览",children:"#"}),"概览"]}),`
`,(0,r.jsx)(e.img,{src:"/companion-assets/android.svg",alt:"Android",style:{height:"1em",verticalAlign:"middle"}}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 提供 Android Auto (AA) 和 Android Automotive OS (AAOS) 体验。这允许您在驾驶时安全地与各种实体交互。它还允许您导航到任何具有关联位置的 ",(0,r.jsx)(e.code,{children:"zone"}),"、",(0,r.jsx)(e.code,{children:"person"}),"、",(0,r.jsx)(e.code,{children:"sensor"})," 或 ",(0,r.jsx)(e.code,{children:"device_tracker"}),"*。"]}),`
`,(0,r.jsxs)(e.p,{children:["* 被认为在家 (",(0,r.jsx)(e.code,{children:"home"}),") 的设备追踪器实体不会显示在导航屏幕中。"]}),`
`,(0,r.jsxs)(e.h3,{id:"设置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置",children:"#"}),"设置"]}),`
`,(0,r.jsx)(e.p,{children:"要在车辆中使用应用，您需要登录手机（如果使用 AA）或车辆（如果使用 AAOS）。登录后，您就可以使用车辆主屏幕上的 Home Assistant 图标了。"}),`
`,(0,r.jsxs)(e.h3,{id:"支持的可操作域",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的可操作域",children:"#"}),"支持的可操作域"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"alarm_control_panel"})," 如果不需要代码，将允许 ",(0,r.jsx)(e.code,{children:"arm_away"})," 和 ",(0,r.jsx)(e.code,{children:"disarm"}),"，否则无操作"]}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"button"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"cover"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"fan"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"input_boolean"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"input_button"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"light"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"lock"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"scene"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"script"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.code,{children:"switch"})}),`
`]}),`
`,(0,r.jsx)(l.P,{type:"note",title:"Note",children:(0,r.jsx)(e.p,{children:`
显示的实体数量取决于车辆设定的限制。`})}),`
`,(0,r.jsxs)(e.h3,{id:"收藏",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#收藏",children:"#"}),"收藏"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您想快速访问特定实体，可以选择它们在应用中显示。停车时，转到",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"伴侣应用"})," > ",(0,r.jsx)(e.strong,{children:"Android Auto 收藏"}),"（或 ",(0,r.jsx)(e.strong,{children:"驾驶收藏"}),"）并选择您想查看的实体。"]}),`
`,(0,r.jsxs)(l.P,{type:"tip",title:"Tip",children:[(0,r.jsxs)(e.p,{children:[`
使用 Home Assistant 2025.12 或更高版本时，您还可以通过打开实体的`,(0,r.jsx)(e.strong,{children:"更多信息"}),"（点击实体或通过溢出菜单访问）将实体设置为收藏。在",(0,r.jsx)(e.strong,{children:"更多信息"}),"中，选择",(0,r.jsx)(e.strong,{children:"添加到"}),"并选择添加驾驶收藏。您必须在希望收藏出现的设备上执行此操作。"]}),(0,r.jsx)(e.img,{alt:"Home Assistant 更多信息对话框添加到菜单",src:"/companion-assets/android/add_to_android_auto_favorite.png",width:"450"}),`
:::`,(0,r.jsx)(e.p,{children:"添加收藏后，下次在车辆中启动 Home Assistant 应用时，将显示您收藏的实体。您可以在那里切换实体、导航到实体、查看所有实体以及更换服务器。"}),(0,r.jsxs)(e.p,{children:["除了添加上述支持的域之外，您还可以将 ",(0,r.jsx)(e.code,{children:"binary_sensor"})," 和 ",(0,r.jsx)(e.code,{children:"sensor"})," 实体添加到收藏中，以便在驾驶界面中查看它们的状态。"]}),(0,r.jsx)(e.p,{children:`:::info
如果您是从 AAOS 车辆上的 Google Play 商店安装的应用，则目前无法设置您收藏的实体。在此期间，您可以自由使用 AA 应用。`})]}),`
`,(0,r.jsxs)(e.h3,{id:"通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通知",children:"#"}),"通知"]}),`
`,(0,r.jsxs)(e.p,{children:["默认情况下，Home Assistant 通知不会显示在 AA 界面中。要在 AA 中显示 Home Assistant 通知，请在通知数据中添加 ",(0,r.jsx)(e.a,{href:"/companion/notifications/basic.html#android-auto-visibility",children:(0,r.jsx)(e.code,{children:"car_ui: true"})}),"。通知现在将显示在您的手机上以及 AA 中。从 AA 打开通知将打开 Home Assistant 的驾驶界面。"]}),`
`,(0,r.jsxs)(e.p,{children:["AA 中的通知与您的手机共享设置，并且不支持所有通知功能。例如，要让通知在 AA 中显示在当前屏幕之上，通知渠道也需要设置为在手机上弹出。为获得最佳体验，建议为应在 AA 中可见的通知使用特定的",(0,r.jsx)(e.a,{href:"/companion/notifications/basic.html#notification-channels",children:"渠道"}),"。示例："]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" 发送门未锁警报"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:"      ..."})}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_<your_device_id_here>"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"        data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          title"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "门未锁"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          message"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "大家都离开了家，但门仍然未锁"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"          data"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            car_ui"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            notification_icon"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "mdi:door-open"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            channel"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "门未锁"'})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"            importance"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" high"})]})]})})}),`
`,(0,r.jsxs)(e.h3,{id:"传感器",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(e.p,{children:["AA 和 AAOS 可用的传感器在主",(0,r.jsx)(e.a,{href:"/companion/core/sensors.html#android-sensors",children:"传感器"}),"页面上有描述。以下传感器列表是 AA 和 AAOS 特有的："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"/companion/core/sensors.html#android-auto",children:"Android Auto 连接"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.a,{href:"/companion/core/sensors.html#car-sensors",children:"汽车传感器"})}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"只有在车辆停放时才能启用或禁用传感器。如何更改启用的传感器取决于您安装应用的方式："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`从 Play Store 安装
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["在另一台设备上，转到",(0,r.jsxs)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:[(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"设备与服务"})]})," > ",(0,r.jsx)(e.strong,{children:"设备"}),"，然后选择您的车辆。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择您想更改的传感器，点击齿轮图标，然后打开或关闭",(0,r.jsx)(e.strong,{children:"启用"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在车辆中启动应用以更新传感器。"}),`
`,(0,r.jsx)(e.li,{children:"如果您启用了任何需要特殊权限的传感器，应用将发布通知以完成启用。点击通知打开应用，再次启用传感器并授予任何请求的权限。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`从汽车制造商商店安装
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["点击屏幕右上角的",(0,r.jsx)(e.strong,{children:"原生模式"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["转到",(0,r.jsx)(e.strong,{children:"设置"})," > ",(0,r.jsx)(e.strong,{children:"伴侣应用"})," > ",(0,r.jsx)(e.strong,{children:"管理传感器"}),"，然后启用或禁用您的传感器。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...i.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(o,{...s})}):o(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["companion%2Fandroid-auto%2Findex.md"]={toc:[{id:"设置",text:"设置",depth:3},{id:"支持的可操作域",text:"支持的可操作域",depth:3},{id:"收藏",text:"收藏",depth:3},{id:"通知",text:"通知",depth:3},{id:"传感器",text:"传感器",depth:3}],title:"概览",headingTitle:"概览",frontmatter:{title:"概览",description:'<img src="/companion-assets/android.svg" alt="Android" style="height: 1em; vertical-align: middle;" /。 本页属于 Home Assistant 配套应用文档。',id:"android-auto"},description:'<img src="/companion-assets/android.svg" alt="Android" style="height: 1em; vertical-align: middle;" /。 本页属于 Home Assistant 配套应用文档。'},n.d(e,{},{default:d})}}]);