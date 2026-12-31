"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["p"],{PGR(e,s,i){i.N(s);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",h4:"h4",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"tile-ble",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tile-ble",children:"#"}),"Tile BLE"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Tile BLE"})," 集成 集成（integration）让您可以通过蓝牙直接在 Home Assistant 中使用 ",(0,r.jsx)(s.a,{href:"https://www.tile.com",rel:"noopener noreferrer",target:"_blank",children:"Tile"})," 蓝牙追踪器。设置完成后，它会追踪 Tile 是否在范围内，并允许您让它响铃，这一切都在本地完成，无需依赖 Tile 云端。"]}),`
`,(0,r.jsx)(s.p,{children:"使用场景：在您的钥匙上或包里放一个 Tile，当您没带它们出门时，让 Home Assistant 提醒您。如果在家里找不到它们，可以从 Home Assistant 让 Tile 响铃。"}),`
`,(0,r.jsxs)(s.p,{children:["此集成与基于云端的 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/tile/index.html",children:"Tile"})," 集成是相互独立的。您可以任选其一使用，也可以两者同时使用。"]}),`
`,(0,r.jsxs)(s.h2,{id:"前提条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["使用蓝牙适配器或能够建立主动连接的 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html#remote-adapters-bluetooth-proxies",children:"蓝牙代理"})," 设置 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 集成。"]}),`
`,(0,r.jsx)(s.li,{children:"在 Tile 应用中，如果您还没有添加，请将您的 Tile 添加到您的 Tile 账户中。"}),`
`,(0,r.jsx)(s.li,{children:"确保 Tile 靠近您的蓝牙适配器或代理。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 Tile BLE device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tile_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["转到 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:[`在右下角，选择
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=tile_ble",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"Tile BLE"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 不会自动发现 Tile，因为您的邻居和访客的 Tile 也经常在范围内。因此，您需要在设置过程中登录您的 Tile 账户，并选择您自己的一个 Tile。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Email"})}),"：您的 Tile 账户的电子邮箱地址。Home Assistant 使用您的账户来获取您的 Tile 的名称及其密钥。您的凭据不会被存储。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Password"})}),"：您的 Tile 账户的密码。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Device"})}),"：您想要设置的 Tile。您的 Tile 会按名称列出。按蓝牙地址列出的 Tile 尚未能与您的账户匹配。如果您选择了一个，Home Assistant 会连接到它以确定它是哪个 Tile。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在添加 Tile 之前，Home Assistant 会连接到它一次，以检查您账户中的密钥是否有效。只有您设置的 Tile 的密钥会被存储。"}),`
`,(0,r.jsx)(s.p,{children:"要添加更多 Tile，请为每个 Tile 重复这些步骤。"}),`
`,(0,r.jsxs)(s.h2,{id:"支持的功能",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Tile BLE"})," 集成为每个 Tile 提供以下实体（entity）。"]}),`
`,(0,r.jsxs)(s.h3,{id:"按钮",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#按钮",children:"#"}),"按钮"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"响铃"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：让 Tile 以高音量播放其寻物铃声，以便您通过声音找到它。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：Home Assistant 会连接到 Tile 使其响铃。这需要一个能够建立主动连接且在 Tile 范围内的蓝牙适配器或代理。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"设备追踪器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设备追踪器",children:"#"}),"设备追踪器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"Tile"}),`（实体使用您的 Tile 的名称）
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：当 Home Assistant 接收到 Tile 的蓝牙广播时显示 ",(0,r.jsx)(s.strong,{children:"Home"}),"，一旦停止接收则显示 ",(0,r.jsx)(s.strong,{children:"Away"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"传感器",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"信号强度"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"描述"}),"：Home Assistant 当前用于该 Tile 的蓝牙适配器或代理所接收到的 Tile 蓝牙信号强度（单位为 dBm）。数值越接近 0 表示信号越强。这有助于您了解 Tile 的接收效果，例如在决定蓝牙代理的放置位置时。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"备注"}),"：诊断实体，",(0,r.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"tile-ble-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#tile-ble-自动化示例",children:"#"}),"Tile BLE 自动化示例"]}),`
`,(0,r.jsx)(l.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化出门没带钥匙时收到提醒",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化出门没带钥匙时收到提醒",children:"#"}),"自动化：出门没带钥匙时收到提醒"]}),`
`,(0,r.jsx)(s.p,{children:"当您离开家但钥匙仍在范围内时，向您的手机发送通知。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态改变
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：Alex"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"从"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"条件"}),`：状态
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：Keys (",(0,r.jsx)(s.code,{children:"device_tracker.keys"}),")"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"状态"}),"：Home"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：My Device (",(0,r.jsx)(s.code,{children:"notify.my_device"}),")"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"出门没带钥匙时收到提醒的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Remind me when I leave without my keys"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: person.alex"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      from: home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  conditions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - condition: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: device_tracker.keys"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      state: home"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Your keys are still at home."})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"Tile BLE"})," 集成监听 Tile 发出的蓝牙广播。它不会为此连接到 Tile，因此不会消耗 Tile 的电池电量。",(0,r.jsx)(s.strong,{children:"信号强度"})," 传感器会在新广播的信号强度发生变化时更新。Home Assistant 仅在设置过程中以及您让 Tile 响铃时才会连接到 Tile。"]}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["Home Assistant 只能看到位于您某个蓝牙适配器或代理蓝牙范围内的 Tile。",(0,r.jsx)(s.strong,{children:"Away"})," 表示 Tile 超出范围，而不是它位于某个特定地点。要在您外出时查看 Tile 的位置，请使用 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/tile/index.html",children:"Tile"})," 集成。"]}),`
`,(0,r.jsxs)(s.li,{children:["设置和让 Tile 响铃需要主动蓝牙连接，并非每个蓝牙适配器或代理都能建立。有关哪些适配器可以建立主动连接，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 集成。"]}),`
`,(0,r.jsx)(s.li,{children:"您只能设置位于您自己 Tile 账户中的 Tile。"}),`
`,(0,r.jsx)(s.li,{children:"每个 Tile 都作为独立的集成条目进行设置。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"我的 Tile 在设置过程中未列出"}),`
`,(0,r.jsxs)(s.h3,{id:"症状网络上未找到设备",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状网络上未找到设备",children:"#"}),"症状：“网络上未找到设备”"]}),`
`,(0,r.jsx)(s.p,{children:"当您尝试设置该集成时，设置停止并显示消息“网络上未找到设备”。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 尚未从任何尚未设置的 Tile 接收到蓝牙广播。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案",children:"#"}),"解决方案"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确保蓝牙集成已设置并正常工作。"}),`
`,(0,r.jsx)(s.li,{children:"将 Tile 移近您的蓝牙适配器或代理，然后重试。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"Tile 账户中没有 Tile"}),`
`,(0,r.jsxs)(s.h3,{id:"症状此-tile-账户中未找到-tile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状此-tile-账户中未找到-tile",children:"#"}),"症状：“此 Tile 账户中未找到 Tile”"]}),`
`,(0,r.jsx)(s.p,{children:"登录后，设置停止并显示消息“此 Tile 账户中未找到 Tile”。"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-1",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"您的 Tile 账户中没有 Home Assistant 可以获取密钥的 Tile。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案-1",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-1",children:"#"}),"解决方案"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"确保您登录的是拥有该 Tile 的账户。"}),`
`,(0,r.jsx)(s.li,{children:"在 Tile 应用中，检查该 Tile 是否已列在您的账户中。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"该 Tile 不在我的账户中"}),`
`,(0,r.jsxs)(s.h3,{id:"症状此-tile-不在您的-tile-账户中",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状此-tile-不在您的-tile-账户中",children:"#"}),"症状：“此 Tile 不在您的 Tile 账户中”"]}),`
`,(0,r.jsx)(s.p,{children:"选择一个 Tile 后，表单显示消息“此 Tile 不在您的 Tile 账户中。请选择另一个 Tile。”"}),`
`,(0,r.jsxs)(s.h4,{id:"描述-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-2",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"您选择的 Tile 属于其他人，例如邻居或访客。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案-2",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-2",children:"#"}),"解决方案"]}),`
`,(0,r.jsx)(s.p,{children:"从列表中选择另一个 Tile。按名称列出的 Tile 已经与您的账户匹配。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"该 Tile 不在可连接的适配器范围内"}),`
`,(0,r.jsxs)(s.h3,{id:"症状该-tile-不在可连接设备的蓝牙适配器或代理的范围内",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状该-tile-不在可连接设备的蓝牙适配器或代理的范围内",children:"#"}),"症状：“该 Tile 不在可连接设备的蓝牙适配器或代理的范围内”"]}),`
`,(0,r.jsxs)(s.p,{children:["当您选择 ",(0,r.jsx)(s.strong,{children:"响铃"})," 时，Home Assistant 显示消息“该 Tile 不在可连接设备的蓝牙适配器或代理的范围内”。"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-3",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 接收到了 Tile 的广播，但仅通过无法建立主动连接的蓝牙适配器或代理。让 Tile 响铃需要主动连接。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案-3",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-3",children:"#"}),"解决方案"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["确保您的至少一个蓝牙适配器或代理能够建立主动连接。有关哪些适配器可以建立主动连接，请参阅 ",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 集成。"]}),`
`,(0,r.jsx)(s.li,{children:"将 Tile 移近该适配器或代理，然后重试。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"无法连接到 Tile"}),`
`,(0,r.jsxs)(s.h3,{id:"症状无法连接到-tile",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状无法连接到-tile",children:"#"}),"症状：“无法连接到 Tile”"]}),`
`,(0,r.jsxs)(s.p,{children:["当您选择 ",(0,r.jsx)(s.strong,{children:"响铃"})," 时，Home Assistant 显示消息“无法连接到 Tile。请确保它靠近可连接设备的蓝牙适配器或代理。”"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-4",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 尝试连接到 Tile，但连接失败或 Tile 停止响应。当 Tile 处于蓝牙范围的边缘时可能会发生这种情况。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案-4",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-4",children:"#"}),"解决方案"]}),`
`,(0,r.jsx)(s.p,{children:"将 Tile 移近您的蓝牙适配器或代理，然后重试。"}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"Tile 没有响铃"}),`
`,(0,r.jsxs)(s.h3,{id:"症状tile-没有响铃",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#症状tile-没有响铃",children:"#"}),"症状：“Tile 没有响铃。”"]}),`
`,(0,r.jsxs)(s.p,{children:["当您选择 ",(0,r.jsx)(s.strong,{children:"响铃"})," 时，Home Assistant 显示消息“Tile 没有响铃。”"]}),`
`,(0,r.jsxs)(s.h4,{id:"描述-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#描述-5",children:"#"}),"描述"]}),`
`,(0,r.jsx)(s.p,{children:"Home Assistant 已连接到 Tile，但 Tile 拒绝响铃，或者未接受 Home Assistant 为其存储的密钥。"}),`
`,(0,r.jsxs)(s.h4,{id:"解决方案-5",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#解决方案-5",children:"#"}),"解决方案"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"重试。"}),`
`,(0,r.jsx)(s.li,{children:"如果持续失败，请从 Tile BLE 集成中移除该 Tile 并重新添加。然后 Home Assistant 会再次从您的 Tile 账户获取该 Tile 的密钥。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
`,(0,r.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"设备"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集线器"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"服务"})}),`
`,(0,r.jsx)(s.li,{children:(0,r.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["要确认，请选择",(0,r.jsx)(s.strong,{children:"删除"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(s.strong,{children:"移除"}),"或",(0,r.jsx)(s.strong,{children:"保留"}),`。
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...n.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(t,{...e})}):t(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Ftile_ble.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"按钮",text:"按钮",depth:3},{id:"设备追踪器",text:"设备追踪器",depth:3},{id:"传感器",text:"传感器",depth:3},{id:"tile-ble-自动化示例",text:"Tile BLE 自动化示例",depth:2},{id:"自动化出门没带钥匙时收到提醒",text:"自动化：出门没带钥匙时收到提醒",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"症状网络上未找到设备",text:"症状：“网络上未找到设备”",depth:3},{id:"描述",text:"描述",depth:4},{id:"解决方案",text:"解决方案",depth:4},{id:"症状此-tile-账户中未找到-tile",text:"症状：“此 Tile 账户中未找到 Tile”",depth:3},{id:"描述-1",text:"描述",depth:4},{id:"解决方案-1",text:"解决方案",depth:4},{id:"症状此-tile-不在您的-tile-账户中",text:"症状：“此 Tile 不在您的 Tile 账户中”",depth:3},{id:"描述-2",text:"描述",depth:4},{id:"解决方案-2",text:"解决方案",depth:4},{id:"症状该-tile-不在可连接设备的蓝牙适配器或代理的范围内",text:"症状：“该 Tile 不在可连接设备的蓝牙适配器或代理的范围内”",depth:3},{id:"描述-3",text:"描述",depth:4},{id:"解决方案-3",text:"解决方案",depth:4},{id:"症状无法连接到-tile",text:"症状：“无法连接到 Tile”",depth:3},{id:"描述-4",text:"描述",depth:4},{id:"解决方案-4",text:"解决方案",depth:4},{id:"症状tile-没有响铃",text:"症状：“Tile 没有响铃。”",depth:3},{id:"描述-5",text:"描述",depth:4},{id:"解决方案-5",text:"解决方案",depth:4},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Tile BLE",headingTitle:"Tile BLE",frontmatter:{title:"Tile BLE",ha_release:2026.12,ha_categories:["presence_location.trackers"],ha_iot_class:"Local Push",ha_config_flow:!0,ha_codeowners:["@joostlek"],ha_domain:"tile_ble",ha_integration_type:"device",ha_platforms:["button","device_tracker","diagnostics","sensor"],ha_quality_scale:"bronze",related:[{docs:"/integrations/tile/"},{title:"Tile"},{docs:"/integrations/bluetooth/"},{title:"Bluetooth"}],ha_category:["Trackers"],description:"有关如何在本地通过 Home Assistant 追踪 Tile 蓝牙追踪器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"有关如何在本地通过 Home Assistant 追踪 Tile 蓝牙追踪器的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:d})}}]);