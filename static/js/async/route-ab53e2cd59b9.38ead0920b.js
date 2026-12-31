"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["4rl"],{FX(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l");function l(e){let s={a:"a",code:"code",em:"em",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",table:"table",tbody:"tbody",td:"td",th:"th",thead:"thead",tr:"tr",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#操作",children:"#"}),"操作"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.img,{src:"/companion-assets/apple.svg",alt:"Apple",style:{height:"1em",verticalAlign:"middle"}})," 专属"]}),`
`,(0,n.jsxs)(s.p,{children:["操作是一个通用系统，允许您轻松将 Home Assistant 自动化系统集成到 iOS、",(0,n.jsx)(s.a,{href:"/companion/apple-watch/index.html",children:"Apple Watch"})," 和 CarPlay 的多个区域。"]}),`
`,(0,n.jsxs)(s.h2,{id:"创建操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建操作",children:"#"}),"创建操作"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在应用内部或 Home Assistant 的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中创建操作。"]}),`
`,(0,n.jsxs)(s.h3,{id:"在应用中创建操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在应用中创建操作",children:"#"}),"在应用中创建操作"]}),`
`,(0,n.jsxs)(s.p,{children:["操作是在 iOS 版 Companion 应用的 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"配置"}),' 页面的 Companion App 部分中的"操作"部分创建的。每个操作都有必填字段，具体取决于您的设备：']}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Name"}),"：操作的名称，将在应用触发的 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/docs/configuration/events/",rel:"noopener noreferrer",target:"_blank",children:"Home Assistant 事件"})," 中返回。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Server"}),"：如果您连接了多个 Home Assistant 服务器，请选择操作应发送到的服务器。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Text"}),"：在手机和手表上显示的描述性文本。最好保持相对简短，因为每个操作按钮的空间有限。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Text Color"}),"*：上述文本的颜色。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Background Color"}),"*：为操作创建的按钮的背景颜色。",(0,n.jsxs)(s.strong,{children:["(需要启用 ",(0,n.jsx)(s.code,{children:"use_custom_colors"}),")"]})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Icon"}),"：在操作按钮的文本左侧显示的图标。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Icon Color"}),"：操作按钮上图标的颜色。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Show in CarPlay"}),"：布尔值，用于在 CarPlay 中显示或隐藏操作。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Show in Watch"}),"：布尔值，用于在 Apple Watch 中显示或隐藏操作。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.code,{children:"Use custom colors"}),"**：布尔值，用于在小部件和 Apple Watch 中启用自定义颜色。最初提供的是平铺卡片 UI，启用此选项后可以更改背景和文本颜色。（iOS App v2024.7.1 起可用）"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["* 需要 ",(0,n.jsx)(s.code,{children:"use_custom_colors"})," 为 ",(0,n.jsx)(s.strong,{children:"true"})]}),`
`,(0,n.jsx)(s.p,{children:"** iOS App v2024.7.1 起可用"}),`
`,(0,n.jsx)(s.p,{children:"对于三个颜色字段，通过点击每个字段中的颜色选择器圆圈来选择颜色。"}),`
`,(0,n.jsxs)(s.h3,{id:"在-home-assistant-中创建操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-home-assistant-中创建操作",children:"#"}),"在 Home Assistant 中创建操作"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以在 Home Assistant 的 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中定义操作。这需要至少 Home Assistant 0.115 和版本 2020.6。以下是示例条目。"]}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"ios"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"  actions"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"    - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"name"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" Fred"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      background_color"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "#000000"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # 需要 `use_custom_colors`"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      label"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        text"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "Hello, World"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        color"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "#ff0000"'}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-comment)"},children:" # 需要 `use_custom_colors`"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      icon"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        icon"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" earth"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        color"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "#ffffff"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_carplay"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" false"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      show_in_watch"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"      use_custom_colors"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["颜色应为十六进制格式，图标应来自 ",(0,n.jsx)(s.a,{href:"https://materialdesignicons.com/",rel:"noopener noreferrer",target:"_blank",children:"mdi"})," 图标集。"]}),`
`,(0,n.jsxs)(s.p,{children:["保存这些更改后，您需要重启 Home Assistant，然后在 Companion 应用中，进入 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"配置"}),' 的 Companion App 部分的"操作"部分。它应该会自动同步，但您也可以下拉刷新来同步。']}),`
`,(0,n.jsxs)(s.p,{children:["当多个服务器连接到应用时，无需在 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 中指定 ",(0,n.jsx)(s.code,{children:"server"})," 值，应用会在导入时自动检测操作的来源。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用操作",children:"#"}),"使用操作"]}),`
`,(0,n.jsxs)(s.p,{children:["填写完所有操作数据（文本、名称等）后，点击 ",(0,n.jsx)(s.strong,{children:"创建自动化"})," 按钮。"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.em,{children:"或者："})}),`
`,(0,n.jsxs)(s.p,{children:["当按下操作按钮时，Home Assistant 的事件总线上会触发 ",(0,n.jsx)(s.code,{children:"ios.action_fired"})," 事件。事件数据由与操作相关的属性组成的 JSON 格式字典组成。"]}),`





























`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"context"})}),(0,n.jsx)(s.td,{children:"与触发事件的用户和事件 ID 相关的子字典"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"data"})}),(0,n.jsx)(s.td,{children:"包含有关操作及其来源的关键信息的子字典"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"event_type"})}),(0,n.jsxs)(s.td,{children:["始终为 ",(0,n.jsx)(s.code,{children:"ios.action_fired"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"origin"})}),(0,n.jsxs)(s.td,{children:["始终为 ",(0,n.jsx)(s.code,{children:"REMOTE"})]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"time_fired"})}),(0,n.jsxs)(s.td,{children:["操作触发的时间，格式为 ",(0,n.jsx)(s.a,{href:"https://en.wikipedia.org/wiki/ISO_8601",rel:"noopener noreferrer",target:"_blank",children:"ISO 时间戳"}),"，例如拉普兰（东欧时间，UTC+2）圣诞节午夜的格式为 ",(0,n.jsx)(s.code,{children:"2019-12-25T00:00.000000+02:00"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"data"})," 中包含的属性有："]}),`

































`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"actionID"})}),(0,n.jsx)(s.td,{children:"操作的唯一标识符。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"actionName"})}),(0,n.jsxs)(s.td,{children:["在 iOS 中创建操作时在 ",(0,n.jsx)(s.code,{children:"Name"})," 字段中给出的操作名称，或在 Android 中使用 ",(0,n.jsx)(s.code,{children:"action"})," 字段时给出的名称。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sourceDeviceID"})}),(0,n.jsxs)(s.td,{children:["在您设备的 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config/",rel:"noopener noreferrer",target:"_blank",children:"配置"})," 的 Companion App 部分中设置的设备 ID。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sourceDeviceName"})}),(0,n.jsx)(s.td,{children:"触发操作的设备名称。这是在 iOS 的设置应用 > 通用 > 关于本机中设置的设备名称，或在 Android 中是在设置 > 关于手机中设置的。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"sourceDevicePermanentID"})}),(0,n.jsx)(s.td,{children:"触发操作的设备的唯一标识符"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"triggerSource"})}),(0,n.jsxs)(s.td,{children:["操作从 iOS 的哪个部分触发。可能是：",(0,n.jsx)(s.code,{children:"widget"}),"（今日屏幕）、",(0,n.jsx)(s.code,{children:"appShortcut"}),"（通过 3D Touch 访问的快捷操作）或 ",(0,n.jsx)(s.code,{children:"watch"}),"（从 Apple Watch 触发）。从 Apple 的 CarPlay 触发时，来源将是 ",(0,n.jsx)(s.code,{children:"carPlay"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.code,{children:"context"})," 中包含的属性有："]}),`





















`,(0,n.jsxs)(s.table,{children:[(0,n.jsx)(s.thead,{children:(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.th,{children:"属性"}),(0,n.jsx)(s.th,{children:"值"})]})}),(0,n.jsxs)(s.tbody,{children:[(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"id"})}),(0,n.jsx)(s.td,{children:"事件的一次性唯一 ID。"})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"parent_id"})}),(0,n.jsxs)(s.td,{children:["始终为 ",(0,n.jsx)(s.code,{children:"null"}),"。"]})]}),(0,n.jsxs)(s.tr,{children:[(0,n.jsx)(s.td,{children:(0,n.jsx)(s.code,{children:"user_id"})}),(0,n.jsxs)(s.td,{children:["用于授权 Companion 应用与 Home Assistant 连接的 ",(0,n.jsx)(s.a,{href:"https://www.home-assistant.io/docs/authentication/#user-accounts",rel:"noopener noreferrer",target:"_blank",children:"用户 ID"}),"。"]})]})]})]}),`
`,(0,n.jsxs)(s.p,{children:["操作可用于触发 Home Assistant 中的自动化。示例 ",(0,n.jsx)(s.code,{children:"configuration.yaml"})," 条目可能如下："]}),`
`,(0,n.jsx)(s.p,{children:"示例"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"alias"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "操作关闭灯光"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    initial_state"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-constant)"},children:" true"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    trigger"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"platform"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_type"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" ios.action_fired"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        event_data"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"          actionName"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "睡觉时间"'})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"    action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-foreground)"},children:"      - "}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" light.turn_off"})]}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"        entity_id"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:" group.all_lights"})]})]})})}),`
`,(0,n.jsxs)(s.p,{children:["请注意，位于 ",(0,n.jsx)(s.code,{children:"data"})," 和 ",(0,n.jsx)(s.code,{children:"context"})," 中的属性分别通过自动化中的 ",(0,n.jsx)(s.code,{children:"event_data"})," 和 ",(0,n.jsx)(s.code,{children:"event_context"})," 访问。"]}),`
`,(0,n.jsxs)(s.p,{children:["您可以使用 Home Assistant 开发者工具中的事件页面，通过订阅 ",(0,n.jsx)(s.code,{children:"ios.action_fired"})," 并从您的设备触发操作来显示特定事件包含的所有信息。"]}),`
`,(0,n.jsxs)(s.h2,{id:"apple-watch",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#apple-watch",children:"#"}),"Apple Watch"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"/companion/apple-watch/index.html",children:"Apple Watch 应用"})," 提供对您创建的操作的访问。在操作页面创建操作后，打开 Home Assistant 手表应用，操作列表应该会同步。在 Apple Watch 上触发的操作带有",(0,n.jsx)(s.a,{href:"/companion/apple-watch/actions.html",children:"略有不同的负载"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"主屏幕快捷操作",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#主屏幕快捷操作",children:"#"}),"主屏幕快捷操作"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://support.apple.com/guide/iphone/keep-apps-handy-iph414564dba/ios#iph1ffcbd691",rel:"noopener noreferrer",target:"_blank",children:"主屏幕快捷操作"})," 提供了访问您的操作的便捷快捷方式。要访问它，请在主屏幕上长按 Home Assistant Companion 应用图标。"]}),`
`,(0,n.jsxs)(s.h2,{id:"今日视图小部件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#今日视图小部件",children:"#"}),"今日视图小部件"]}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.strong,{children:"(iOS App v2024.8 起已停用，请改用 iOS 小部件)"})}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.a,{href:"https://support.apple.com/en-gb/HT207122",rel:"noopener noreferrer",target:"_blank",children:"今日视图小部件"})," 是另一个可以触发操作的途径。要将 Home Assistant 小部件添加到您的今日视图："]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"在主屏幕或锁屏界面上向右滑动。"}),`
`,(0,n.jsx)(s.li,{children:"滑动到最底部，点击编辑按钮。"}),`
`,(0,n.jsx)(s.li,{children:'在"更多小部件"列表中找到"Home Assistant - 操作"小部件，然后点击绿色 + 按钮添加它。'}),`
`,(0,n.jsx)(s.li,{children:"按您的喜好重新排列，然后点击完成。"}),`
`]})]})}function c(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(l,{...e})}):l(e)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["companion%2Fcore%2Factions.md"]={toc:[{id:"创建操作",text:"创建操作",depth:2},{id:"在应用中创建操作",text:"在应用中创建操作",depth:3},{id:"在-home-assistant-中创建操作",text:"在 Home Assistant 中创建操作",depth:3},{id:"使用操作",text:"使用操作",depth:2},{id:"apple-watch",text:"Apple Watch",depth:2},{id:"主屏幕快捷操作",text:"主屏幕快捷操作",depth:2},{id:"今日视图小部件",text:"今日视图小部件",depth:2}],title:"操作",headingTitle:"操作",frontmatter:{title:"操作",description:'<img src="/companion-assets/apple.svg" alt="Apple" style="height: 1em; vertical-align: middle;" / 专属。 本页属于 Home Assistant 配套应用文档。',id:"actions"},description:'<img src="/companion-assets/apple.svg" alt="Apple" style="height: 1em; vertical-align: middle;" / 专属。 本页属于 Home Assistant 配套应用文档。'},r.d(s,{},{default:c})}}]);