"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2k"],{ud(e,s,r){r.N(s);var n=r.r("X1"),i=r.r("l"),t=r.r("A");function a(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"nature-remo",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#nature-remo",children:"#"}),"Nature Remo"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"Nature Remo"})," 集成 通过 ",(0,n.jsx)(s.a,{href:"https://developer.nature.global/",rel:"noopener noreferrer",target:"_blank",children:"Nature Remo Cloud API"})," 将 ",(0,n.jsx)(s.a,{href:"https://nature.global/",rel:"noopener noreferrer",target:"_blank",children:"Nature"})," 生产的智能遥控器连接到 Home Assistant。Remo 系列是内置环境传感器的红外遥控集线器，常用于控制空调、电视和灯光。Remo E 系列是另一条产品线：它没有红外硬件，而是一个 ECHONET Lite 控制器，可读取并控制 ECHONET Lite 设备，最常见的是住宅智能电表。"]}),`
`,(0,n.jsx)(s.p,{children:"您可以使用此集成来追踪每个装有 Remo 的房间的温度和湿度而无需额外硬件，通过 Remo E 将从电网输入和输出到电网的电能数据接入能源仪表盘，并根据最后一次检测到移动的时间戳发现某个房间已长时间无人。"}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"该集成与 Nature 云端通信，因此在 Nature Home 应用中注册的每一台 Remo 都会被自动发现，包括同一账户下多个住宅中的设备。已验证支持的设备有："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Nature Remo 3"}),`
`,(0,n.jsx)(s.li,{children:"Nature Remo mini"}),`
`,(0,n.jsx)(s.li,{children:"Nature Remo（第一代）"}),`
`,(0,n.jsx)(s.li,{children:"Nature Remo Lapis"}),`
`,(0,n.jsx)(s.li,{children:"Nature Remo E lite（ECHONET Lite 控制器）"}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"其他型号，例如红外集线器 Nature Remo 2 和 Remo nano 以及 Nature Remo E 控制器，使用相同的云端 API，预计也能正常工作。请注意，Remo nano 没有内置传感器，因此不提供任何传感器实体。"}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["先在 ",(0,n.jsx)(s.strong,{children:"Nature Home"})," 应用中设置好您的 Remo 设备；该集成只能看到 Nature 云端所知的信息。"]}),`
`,(0,n.jsxs)(s.li,{children:["使用您的 Nature 账户登录 ",(0,n.jsx)(s.a,{href:"https://home.nature.global/",rel:"noopener noreferrer",target:"_blank",children:"home.nature.global"})," 并生成一个",(0,n.jsx)(s.strong,{children:"访问令牌（access token）"}),"。请将其妥善保存；该令牌只显示一次。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 Nature Remo hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nature_remo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"手动配置步骤"}),`
`,(0,n.jsx)(s.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["转到 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:[`在右下角，选择
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=nature_remo",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"Nature Remo"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:(0,n.jsx)(s.code,{children:"Access token"})}),"：在 ",(0,n.jsx)(s.a,{href:"https://home.nature.global/",rel:"noopener noreferrer",target:"_blank",children:"home.nature.global"})," 生成的个人访问令牌。一个令牌即可访问该账户下的所有住宅和设备。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"Remo 集线器提供其内置传感器（可用性因型号而异）："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"温度"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"湿度"})}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"照度"}),"：设备报告的原始亮度数值；Nature 未提供其物理单位的说明。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"最后移动时间"}),"：最近一次检测到移动的时间戳。"]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["Remo E 和 Remo E lite 提供其智能电表读数，可直接用于",(0,n.jsx)(s.a,{href:"/home-assistant/docs/energy/index.html",children:"能源仪表盘"}),"："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"功率"}),"：电表测量的瞬时功率。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"输入电能"}),"：从电网获取的累计电能。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"输出电能"}),"：回馈到电网的累计电能，例如来自太阳能电池板。仅当电表报告该数据时才会创建。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"自动化示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例",children:"#"}),"自动化示例"]}),`
`,(0,n.jsx)(t.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"自动化房间变热时发出警告",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化房间变热时发出警告",children:"#"}),"自动化：房间变热时发出警告"]}),`
`,(0,n.jsx)(s.p,{children:"当客厅温度持续 10 分钟高于 28 °C 时，此自动化会发送通知。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),`：数值状态
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"实体"}),"：Living Remo Temperature（",(0,n.jsx)(s.code,{children:"sensor.living_remo_temperature"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"高于"}),"：",(0,n.jsx)(s.code,{children:"28"})]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"持续时间"}),"：10 分钟"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),`：发送通知消息
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"目标"}),"：My Device（",(0,n.jsx)(s.code,{children:"notify.my_device"}),"）"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"消息"}),"：",(0,n.jsx)(s.code,{children:"Living room is at {{ states('sensor.living_remo_temperature') }} °C."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"房间过热警告的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Warn when the living room gets hot"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: numeric_state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.living_remo_temperature"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      above: 28"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'      for: "00:10:00"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.send_message"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: notify.my_device"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >-"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          Living room is at"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ states('sensor.living_remo_temperature') }} °C."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsxs)(s.p,{children:["该集成每 60 秒轮询一次 Nature 云端（每个周期两次 API 请求）。Nature API 允许",(0,n.jsx)(s.strong,{children:"每个账户"}),"每 5 分钟 30 次请求，该额度由使用同一账户的所有 API 客户端共享，因此每个账户只需配置一次该集成。如果账户仍然达到速率限制，该集成会暂停轮询，并在 API 报告的重置时间过后重试。"]}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.h3,{id:"轮询延迟",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#轮询延迟",children:"#"}),"轮询延迟"]}),`
`,(0,n.jsx)(s.p,{children:"Nature 云端没有推送通道，因此所有数据都通过轮询获取；状态变化可能需要长达一分钟才会显示。"}),`
`,(0,n.jsxs)(s.h3,{id:"移动检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移动检测",children:"#"}),"移动检测"]}),`
`,(0,n.jsx)(s.p,{children:"移动仅以最后一次检测的时间戳形式报告。使用此 API 无法实现实时的移动二进制传感器。"}),`
`,(0,n.jsxs)(s.h3,{id:"离线检测",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#离线检测",children:"#"}),"离线检测"]}),`
`,(0,n.jsx)(s.p,{children:"运行旧版固件的集线器不报告在线/离线标志；拔掉电源的集线器只能通过读数停止更新来察觉。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"访问 token 无效或已撤销导致条目失败"}),`
`,(0,n.jsxs)(s.p,{children:["Home Assistant 无法通过 Nature 云端的身份验证，因为访问令牌已被撤销，或属于一个已不存在的账户。请在 ",(0,n.jsx)(s.a,{href:"https://home.nature.global/",rel:"noopener noreferrer",target:"_blank",children:"home.nature.global"})," 生成新令牌，删除 Nature Remo 条目，然后使用新令牌重新设置该集成。"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"关于速率限制的日志消息"}),`
`,(0,n.jsx)(s.p,{children:"每 5 分钟 30 次请求的额度由使用您的 Nature 账户的所有内容共享。如果您看到速率限制错误，请检查是否有第二个 Home Assistant 实例、脚本或其他集成在轮询同一账户，并移除重复项。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"某设备未显示任何 sensor 实体"}),`
`,(0,n.jsx)(s.p,{children:"并非每个 Remo 型号都有所有传感器：Remo nano 一个传感器都没有，只有 Remo E 系列提供智能电表读数，而湿度需要带有湿度传感器的型号。设备从未报告过的读数不会创建实体。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
`,(0,n.jsxs)(s.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsxs)(s.li,{children:["前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,n.jsxs)(s.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"设备"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集线器"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"服务"})}),`
`,(0,n.jsx)(s.li,{children:(0,n.jsx)(s.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["要确认，请选择",(0,n.jsx)(s.strong,{children:"删除"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 要求你重启，请",(0,n.jsx)(s.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,n.jsxs)(s.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,n.jsx)(s.strong,{children:"移除"}),"或",(0,n.jsx)(s.strong,{children:"保留"}),`。
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,n.jsxs)(s.li,{children:["要稍后删除它们，请参阅",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["移除集成后，如果访问令牌不再使用，您可以在 ",(0,n.jsx)(s.a,{href:"https://home.nature.global/",rel:"noopener noreferrer",target:"_blank",children:"home.nature.global"})," 撤销它。"]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(a,{...e})}):a(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fnature_remo.md"]={toc:[{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"传感器",text:"传感器",depth:2},{id:"自动化示例",text:"自动化示例",depth:2},{id:"自动化房间变热时发出警告",text:"自动化：房间变热时发出警告",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"轮询延迟",text:"轮询延迟",depth:3},{id:"移动检测",text:"移动检测",depth:3},{id:"离线检测",text:"离线检测",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"Nature Remo",headingTitle:"Nature Remo",frontmatter:{title:"Nature Remo",ha_release:2026.11,ha_categories:["buttons_remotes","energy.meters_monitoring","sensors.temperature_humidity"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_domain:"nature_remo",ha_platforms:["sensor"],ha_codeowners:["@tnj"],ha_integration_type:"hub",ha_quality_scale:"bronze",ha_category:["Buttons & remotes","Meters & monitoring","Temperature & humidity"],description:"将 Nature Remo 智能遥控器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 Nature Remo 智能遥控器与 Home Assistant 集成的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},r.d(s,{},{default:l})}}]);