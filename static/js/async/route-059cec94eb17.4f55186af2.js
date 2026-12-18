"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["75t"],{AD(e,s,r){r.N(s);var i=r.r("X1"),n=r.r("l"),t=r.r("A");function d(e){let s={a:"a",br:"br",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...n.R(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(s.h1,{id:"siri-快捷指令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#siri-快捷指令",children:"#"}),"Siri 快捷指令"]}),`
`,(0,i.jsxs)(s.p,{children:[(0,i.jsx)(s.img,{src:"/companion-assets/iOS.svg",alt:"iOS",style:{height:"1em",verticalAlign:"middle"}}),(0,i.jsx)(s.br,{}),`
使用 iOS 13 或更高版本以及 Home Assistant 伴侣应用，您可以利用 Siri 快捷指令的强大功能，通过点击或语音命令执行 Home Assistant 任务。`]}),`
`,(0,i.jsxs)(s.h2,{id:"入门---示例快捷指令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#入门---示例快捷指令",children:"#"}),"入门 - 示例快捷指令"]}),`
`,(0,i.jsxs)(s.p,{children:["例如，如果您想创建一个快捷指令来打开灯（此示例中为 ",(0,i.jsx)(s.code,{children:"light.porch"}),"）："]}),`
`,(0,i.jsxs)(s.ol,{children:[`
`,(0,i.jsxs)(s.li,{children:["打开快捷指令应用（iOS 默认包含，如果删除了可以从 ",(0,i.jsx)(s.a,{href:"https://apps.apple.com/app/id915249334",rel:"noopener noreferrer",target:"_blank",children:"App Store"})," 重新安装）"]}),`
`,(0,i.jsx)(s.li,{children:"点击右上角的加号图标创建新快捷指令。"}),`
`,(0,i.jsx)(s.li,{children:'点击添加操作并添加一个"字典"项目。'}),`
`,(0,i.jsxs)(s.li,{children:['在字典项目中，点击"添加新项目"，点击"文本"，然后添加 ',(0,i.jsx)(s.code,{children:"entity_id"})," 作为键，",(0,i.jsx)(s.code,{children:"light.porch"})," 作为文本。"]}),`
`,(0,i.jsx)(s.li,{children:'点击大加号添加另一个操作，搜索"Home Assistant"并选择"调用服务"。'}),`
`,(0,i.jsx)(s.li,{children:'点击"调用服务并传递数据"中突出显示的"服务"。'}),`
`,(0,i.jsxs)(s.li,{children:["滚动可用服务列表并找到 ",(0,i.jsx)(s.code,{children:"light.turn_on"}),"。"]}),`
`,(0,i.jsx)(s.li,{children:'点击"调用服务并传递数据"行末尾的箭头，在"服务器"字段中选择您希望执行操作的 Home Assistant 服务器。'}),`
`,(0,i.jsx)(s.li,{children:'只要字典操作在 Home Assistant 操作之上，就不需要输入更多详细信息。如果您不想使用字典操作，可以选择"显示更多"并在"服务数据"字段中以 JSON 格式输入操作数据。'}),`
`,(0,i.jsx)(s.li,{children:'点击下一步，输入或录制一个名称/短语，用于"嘿 Siri"来触发快捷指令。'}),`
`]}),`
`,(0,i.jsx)(s.p,{children:"最终的快捷指令应该类似于这样："}),`
`,(0,i.jsx)(s.img,{className:"center_image",alt:"如上所述的已完成 Siri 快捷指令示例",src:"/companion-assets/siri-shortcut-example.jpg"}),`
`,(0,i.jsxs)(s.h2,{id:"快捷指令流程",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#快捷指令流程",children:"#"}),"快捷指令流程"]}),`
`,(0,i.jsx)(s.p,{children:"在前面的示例中，我们使用字典操作来定义我们的操作数据，这是一个操作向快捷指令流程中的后续操作提供数据的示例。这些数据可以来自其他应用或 Home Assistant 提供的其他操作，例如渲染文本以获取 Home Assistant 中实体的状态。默认情况下，如果没有提供其他流程或负载数据，空字段将尝试使用设备剪贴板上的数据。"}),`
`,(0,i.jsxs)(s.h2,{id:"操作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作",children:"#"}),"操作"]}),`
`,(0,i.jsxs)(s.h3,{id:"调用服务",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#调用服务",children:"#"}),"调用服务"]}),`
`,(0,i.jsxs)(s.p,{children:["您可以调用 Home Assistant 中设置的任何操作（参见",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/tools/dev-tools/",rel:"noopener noreferrer",target:"_blank",children:"开发者工具中的操作页面"}),"）。如",(0,i.jsx)(s.a,{href:"#%E5%85%A5%E9%97%A8---%E7%A4%BA%E4%BE%8B%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4",children:"上面的示例"}),"所示。"]}),`
`,(0,i.jsxs)(s.h3,{id:"触发事件",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#触发事件",children:"#"}),"触发事件"]}),`
`,(0,i.jsxs)(s.p,{children:["在 ",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/events/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 事件总线"}),"上触发事件"]}),`
`,(0,i.jsx)(t.P,{type:"tip",title:"Tip",children:(0,i.jsx)(s.p,{children:`
必须是有效的 JSON。`})}),`
`,(0,i.jsxs)(s.h3,{id:"获取摄像头图像",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取摄像头图像",children:"#"}),"获取摄像头图像"]}),`
`,(0,i.jsx)(s.p,{children:"从摄像头实体获取单帧静止图像，并将其放到剪贴板或在后续操作中使用。"}),`
`,(0,i.jsxs)(s.h3,{id:"执行操作",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#执行操作",children:"#"}),"执行操作"]}),`
`,(0,i.jsxs)(s.p,{children:["执行一个",(0,i.jsx)(s.a,{href:"/companion/core/actions.html",children:"操作"}),"。"]}),`
`,(0,i.jsxs)(s.h3,{id:"渲染模板",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#渲染模板",children:"#"}),"渲染模板"]}),`
`,(0,i.jsxs)(s.p,{children:["渲染一个",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/templating/",rel:"noopener noreferrer",target:"_blank",children:"模板"}),"，然后可以在后续操作中使用。"]}),`
`,(0,i.jsxs)(s.h3,{id:"发送位置",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送位置",children:"#"}),"发送位置"]}),`
`,(0,i.jsx)(s.p,{children:"向 Home Assistant 发送位置。将尝试使用剪贴板内容作为位置，否则将使用当前位置。"}),`
`,(0,i.jsxs)(s.h3,{id:"更新传感器",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更新传感器",children:"#"}),"更新传感器"]}),`
`,(0,i.jsx)(s.p,{children:"更新所有传感器。"}),`
`,(0,i.jsxs)(s.h2,{id:"启动快捷指令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#启动快捷指令",children:"#"}),"启动快捷指令"]}),`
`,(0,i.jsx)(s.p,{children:"快捷指令深度集成到操作系统中。创建后，您有多种方式可以启动它们。"}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Siri / 语音"}),' - 您可以使用 Siri 从 iPhone、iPad、HomePod 或 Apple Watch 启动任何已创建的快捷指令。如果您的快捷指令名为"Bedtime"，命令将是"嘿 Siri，Bedtime。"']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"小组件"}),' - 快捷指令在今日视图中有一个小组件，可以通过从主屏幕或锁屏向右滑动来访问。在小组件屏幕底部，按"编辑"，然后按绿色加号按钮将小组件添加到今日视图。']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"快捷指令应用"}),' - 在"我的快捷指令"标签页上，只需点击您想启动的快捷指令。如果需要，顶部有一个搜索栏可以快速筛选您的快捷指令列表。']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Apple Watch (watchOS 7)"})," - 使用 iOS 14 和 watchOS7，您可以从快捷指令 Apple Watch 应用或通过 Siri 表盘上的复杂功能启动快捷指令。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"Spotlight 搜索"})," - 在 iOS 设备主屏幕上，从主屏幕中心向下滑动以显示 Spotlight 搜索。在这里您可以输入快捷指令的名称并一键运行。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"添加到主屏幕"}),' - 编辑任何快捷指令时，按右上角的 (...) 按钮查看选项，然后按"添加到主屏幕"按钮。您可以根据需要自定义名称并提供自定义图标。']}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"推送通知"})," - 快捷指令可以",(0,i.jsx)(s.a,{href:"#%E9%80%9A%E8%BF%87-home-assistant-%E9%80%9A%E7%9F%A5%E6%89%A7%E8%A1%8C%E5%BF%AB%E6%8D%B7%E6%8C%87%E4%BB%A4",children:"通过推送通知"}),"启动。"]}),`
`,(0,i.jsxs)(s.li,{children:[(0,i.jsx)(s.strong,{children:"背面轻点 (iOS 14)"})," - 在 iOS 设置 > 辅助功能 > 触控 > 背面轻点下，您可以通过双击或三击 iPhone 背面来启动任何快捷指令。"]}),`
`]}),`
`,(0,i.jsxs)(s.h2,{id:"通过-home-assistant-通知执行快捷指令",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#通过-home-assistant-通知执行快捷指令",children:"#"}),"通过 Home Assistant 通知执行快捷指令"]}),`
`,(0,i.jsx)(s.p,{children:"您可以使用通知从 Home Assistant 触发快捷指令，如下所示："}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(s.code,{children:[(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"- "}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" notify.mobile_app_<your_device_id_here>"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    message"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "触发快捷指令！"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    data"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      shortcut"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        name"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "快捷指令名称"'})]}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"        # 您可以提供任意数量的键和值"})}),`
`,(0,i.jsx)(s.span,{className:"line",children:(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:"        # 所有值必须是字符串（例如不能是数字、数组、字典等）"})}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        key_for_shortcut"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "提供给快捷指令的值"'})]}),`
`,(0,i.jsxs)(s.span,{className:"line",children:[(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        another_key"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "另一个值"'})]})]})})}),`
`,(0,i.jsxs)(s.p,{children:["当您点击通知启动 Home Assistant 时，它会将您重定向到快捷指令应用以执行给定的快捷指令。您可以使用上面 ",(0,i.jsx)(s.code,{children:"shortcut"})," 中的以下键自定义此行为："]}),`















`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"键"}),(0,i.jsx)(s.th,{children:"值"}),(0,i.jsx)(s.th,{children:"说明"})]})}),(0,i.jsx)(s.tbody,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"ignore_result"})}),(0,i.jsxs)(s.td,{children:["任何字符串，例如 ",(0,i.jsx)(s.code,{children:'"ignore"'})]}),(0,i.jsx)(s.td,{children:"设置后，完成时不会重新打开 Home Assistant 应用。也会阻止以下事件触发。"})]})})]}),`
`,(0,i.jsx)(t.P,{type:"note",title:"Note",children:(0,i.jsx)(s.p,{children:`
如果快捷指令不需要任何输入，可能看起来快捷指令应用根本没有启动。检查执行的事件以查看结果。`})}),`
`,(0,i.jsxs)(s.p,{children:["完成快捷指令后，它会返回 Home Assistant 并触发一个事件。触发的事件是 ",(0,i.jsx)(s.code,{children:"ios.shortcut_run"}),"，带有快捷指令的结果，包含以下键："]}),`



































`,(0,i.jsxs)(s.table,{children:[(0,i.jsx)(s.thead,{children:(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.th,{children:"键"}),(0,i.jsx)(s.th,{children:"值"}),(0,i.jsx)(s.th,{children:"描述"})]})}),(0,i.jsxs)(s.tbody,{children:[(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"status"})}),(0,i.jsxs)(s.td,{children:[(0,i.jsx)(s.code,{children:"success"}),"、",(0,i.jsx)(s.code,{children:"failure"}),"、",(0,i.jsx)(s.code,{children:"cancelled"})]}),(0,i.jsx)(s.td,{children:"执行状态"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"result"})}),(0,i.jsx)(s.td,{children:"可变"}),(0,i.jsx)(s.td,{children:"快捷指令本身提供的结果"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"error"})}),(0,i.jsxs)(s.td,{children:["字典，键为 ",(0,i.jsx)(s.code,{children:"error-Code"})," 和 ",(0,i.jsx)(s.code,{children:"errorMessage"})]}),(0,i.jsx)(s.td,{children:"如果失败，来自快捷指令应用的错误描述"})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"input"})}),(0,i.jsx)(s.td,{children:"可变"}),(0,i.jsxs)(s.td,{children:["操作中的 ",(0,i.jsx)(s.code,{children:"shortcut"})," 值"]})]}),(0,i.jsxs)(s.tr,{children:[(0,i.jsx)(s.td,{children:(0,i.jsx)(s.code,{children:"name"})}),(0,i.jsx)(s.td,{children:"可变"}),(0,i.jsxs)(s.td,{children:["操作中的 ",(0,i.jsx)(s.code,{children:"shortcut.name"})," 值"]})]})]})]}),`
`,(0,i.jsxs)(s.h2,{id:"个人自动化",children:[(0,i.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#个人自动化",children:"#"}),"个人自动化"]}),`
`,(0,i.jsx)(s.p,{children:"使用快捷指令个人自动化，您可以兼得两者 - 通过使用 iOS 触发器执行 Home Assistant 操作。以下是一些有用的 iOS + Home Assistant 组合示例，供您参考："}),`
`,(0,i.jsxs)(s.ul,{children:[`
`,(0,i.jsx)(s.li,{children:'在 iPhone 上停止或暂停唤醒闹钟后，触发您的 Home Assistant"早晨例程"自动化。'}),`
`,(0,i.jsx)(s.li,{children:"在 Apple Watch 上开始锻炼时，使用 Home Assistant 播放您的锻炼播放列表。在 Apple Watch 上完成锻炼时，使用 Home Assistant 打开风扇降温。"}),`
`,(0,i.jsxs)(s.li,{children:["当您连接或断开 CarPlay，或连接到汽车蓝牙系统时，通过切换 Home Assistant 中的 ",(0,i.jsx)(s.code,{children:"input_boolean"})," 来在 Home Assistant 中获得完美的车辆在场检测。"]}),`
`,(0,i.jsx)(s.li,{children:'您可以通过创建带有"充电器"触发器 (iOS 17) 的快捷指令个人自动化以及"发送位置" Home Assistant 应用操作，确保任何使用 iOS 应用"电池状态"传感器的 Home Assistant 自动化立即运行。这方面的一个使用示例是在晚上插入手机后立即触发您的睡前例程自动化，而不是等待下一次传感器后台更新。'}),`
`,(0,i.jsxs)(s.li,{children:["在药瓶盖上贴一个 NFC 贴纸。每次服药时，用 iPhone 扫描 NFC 贴纸。Home Assistant 可以记录您服药的确切时间，增加一个",(0,i.jsx)(s.a,{href:"https://www.home-assistant.io/integrations/counter/",rel:"noopener noreferrer",target:"_blank",children:"计数器"}),"来帮助您了解何时补充处方，等等。"]}),`
`]}),`
`,(0,i.jsxs)(s.p,{children:['要在快捷指令应用中创建个人自动化，转到"自动化"标签页，按右上角的"+"按钮，然后点击"创建个人自动化"按钮。如果您在快捷指令应用中没有任何现有自动化，只需点击"创建个人自动化"按钮。iOS 17 上有 21 个触发器可用。有关创建个人自动化的更多信息，请参阅 Apple 的',(0,i.jsx)(s.a,{href:"https://support.apple.com/guide/shortcuts/apdfbdbd7123/",rel:"noopener noreferrer",target:"_blank",children:"快捷指令用户指南"}),"。"]}),`
`,(0,i.jsx)(s.p,{children:'在 iOS 17 中，所有个人自动化触发器类型都可以自动运行，无需任何交互，但"通勤前"触发器除外。'})]})}function h(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,i.jsx)(s,{...e,children:(0,i.jsx)(d,{...e})}):d(e)}h.__RSPRESS_PAGE_META={},h.__RSPRESS_PAGE_META["companion%2Fintegrations%2Fsiri-shortcuts.md"]={toc:[{id:"入门---示例快捷指令",text:"入门 - 示例快捷指令",depth:2},{id:"快捷指令流程",text:"快捷指令流程",depth:2},{id:"操作",text:"操作",depth:2},{id:"调用服务",text:"调用服务",depth:3},{id:"触发事件",text:"触发事件",depth:3},{id:"获取摄像头图像",text:"获取摄像头图像",depth:3},{id:"执行操作",text:"执行操作",depth:3},{id:"渲染模板",text:"渲染模板",depth:3},{id:"发送位置",text:"发送位置",depth:3},{id:"更新传感器",text:"更新传感器",depth:3},{id:"启动快捷指令",text:"启动快捷指令",depth:2},{id:"通过-home-assistant-通知执行快捷指令",text:"通过 Home Assistant 通知执行快捷指令",depth:2},{id:"个人自动化",text:"个人自动化",depth:2}],title:"Siri 快捷指令",headingTitle:"Siri 快捷指令",frontmatter:{title:"Siri 快捷指令",description:'<img src="/companion-assets/iOS.svg" alt="iOS" style="height: 1em; vertical-align: middle;" /<br / 使用 iOS 13 或更高版本以及 Home Assistant 伴侣应用。',id:"siri-shortcuts"},description:'<img src="/companion-assets/iOS.svg" alt="iOS" style="height: 1em; vertical-align: middle;" /<br / 使用 iOS 13 或更高版本以及 Home Assistant 伴侣应用。'},r.d(s,{},{default:h})}}]);