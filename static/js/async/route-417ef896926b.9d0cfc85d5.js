"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["1lw"],{Rfr(e,s,i){i.N(s);var n=i.r("X1"),r=i.r("l"),a=i.r("A");function t(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...e.components};return(0,n.jsxs)(n.Fragment,{children:[(0,n.jsxs)(s.h1,{id:"okok-scale",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#okok-scale",children:"#"}),"OKOK Scale"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OKOK Scale"})," 集成 允许您将 ",(0,n.jsx)(s.a,{href:"https://okokapp.com/",rel:"noopener noreferrer",target:"_blank",children:"OKOK·International App"})," 支持的体重秤连接到 Home Assistant。这样您就可以在 Home Assistant 中长期关注自己的体重，在仪表盘上绘制图表，并在自动化中使用每次新的测量数据。"]}),`
`,(0,n.jsxs)(s.h2,{id:"使用场景",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"通过仪表盘上的历史图表或统计图表长期跟踪您的体重，无需依赖 OKOK 云端应用。"}),`
`,(0,n.jsx)(s.li,{children:"下秤后收到包含您体重的通知。"}),`
`,(0,n.jsx)(s.li,{children:"使用模板传感器计算衍生值，例如您的身体质量指数（BMI）。"}),`
`,(0,n.jsx)(s.li,{children:"当您称重时触发晨间例程，例如打开浴室灯或启动咖啡机。"}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的设备",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的设备",children:"#"}),"支持的设备"]}),`
`,(0,n.jsx)(s.p,{children:"以下设备已知受该集成支持："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsx)(s.li,{children:"Tristar WG-2440"}),`
`]}),`
`,(0,n.jsxs)(s.p,{children:["其他与 OKOK·International 应用兼容的体重秤也很可能可以使用，只要它们以支持的数据格式之一广播测量数据。请参阅",(0,n.jsx)(s.a,{href:"#known-limitations",children:"已知限制"}),"。"]}),`
`,(0,n.jsxs)(s.h2,{id:"前提条件",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,n.jsxs)(s.p,{children:["此集成需要可正常工作的 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 设置，可以是本地蓝牙适配器或 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/esphome/index.html",children:"ESPHome 蓝牙代理"}),"。该体重秤由电池供电，仅在唤醒时广播，因此在添加之前请先进行一次测量以确保它处于唤醒状态。"]}),`
`,(0,n.jsxs)(s.h2,{id:"配置",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,n.jsx)(s.p,{children:"要将 OKOK Scale device 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,n.jsx)(s.p,{children:(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=okok_scale",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=okok_scale",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsxs)(s.p,{children:["搜索 ",(0,n.jsx)(s.strong,{children:"OKOK Scale"})," 并选择它。"]}),`
`]}),`
`,(0,n.jsxs)(s.li,{children:[`
`,(0,n.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"支持的功能",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,n.jsxs)(s.p,{children:[(0,n.jsx)(s.strong,{children:"OKOK Scale"})," 集成 提供以下 实体。"]}),`
`,(0,n.jsxs)(s.h3,{id:"传感器",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#传感器",children:"#"}),"传感器"]}),`
`,(0,n.jsx)(s.p,{children:"体重秤提供以下传感器："}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Weight（体重）"}),"：测得的体重。单位遵循体重秤设置的单位：千克或磅。以英石和磅为单位的测量值会转换为磅，以斤为单位的测量值会转换为千克。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Impedance（阻抗）"}),"：测得的身体阻抗，单位为欧姆（Ω）（如果体重秤支持）。需要赤脚站在秤上才能测量此项。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Battery（电池）"}),"：体重秤电池电量百分比。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Signal strength（信号强度）"}),"：蓝牙信号强度（诊断类，",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认禁用"}),"）。"]}),`
`]}),`
`,(0,n.jsx)(a.P,{type:"important",title:"Important",children:(0,n.jsxs)(s.p,{children:[`
电池传感器的更新，以及在不广播阻抗的体重秤上的阻抗传感器更新，需要活动的蓝牙连接和相对较近的距离。如果您使用`,(0,n.jsx)(s.a,{href:"/home-assistant/connectivity/bluetooth/#remote-adapters-bluetooth-proxies",target:"_blank",children:"蓝牙代理"}),"，请确保它支持活动连接。"]})}),`
`,(0,n.jsxs)(s.h2,{id:"示例",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#示例",children:"#"}),"示例"]}),`
`,(0,n.jsx)(a.P,{type:"tip",title:"Tip",children:(0,n.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,n.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,n.jsx)(s.kbd,{children:"Cmd"}),"+",(0,n.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,n.jsxs)(s.h3,{id:"发送包含体重的通知",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送包含体重的通知",children:"#"}),"发送包含体重的通知"]}),`
`,(0,n.jsxs)(s.p,{children:["当报告的体重发生变化时，此自动化会向您的手机发送通知。如果某次测量值与上一次相同，则不会发送新通知。将 ",(0,n.jsx)(s.code,{children:"sensor.okok_scale_2345_weight"})," 替换为您体重秤的体重传感器实体 ID，将 ",(0,n.jsx)(s.code,{children:"notify.mobile_app_your_phone"})," 替换为您的通知动作。"]}),`
`,(0,n.jsxs)(s.p,{children:["要在 UI 中创建此自动化，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Create automation"}),"，然后添加："]}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"触发器"}),"：",(0,n.jsx)(s.strong,{children:"Entity"})," > ",(0,n.jsx)(s.strong,{children:"State"}),"，以体重传感器作为实体。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"动作"}),"：",(0,n.jsx)(s.strong,{children:"Notifications"})," > ",(0,n.jsx)(s.strong,{children:"Send a notification via mobile_app_your_phone"}),"，消息中包含体重。"]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"体重通知的 YAML 示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify weight measurement"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.okok_scale_2345_weight"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      not_from:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - unknown"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - unavailable"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      not_to:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - unknown"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        - unavailable"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: notify.mobile_app_your_phone"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "New measurement"'})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        message: >"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          You weigh {{ trigger.to_state.state }}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"          {{ trigger.to_state.attributes.unit_of_measurement }}."})})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h3,{id:"计算您的身体质量指数",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#计算您的身体质量指数",children:"#"}),"计算您的身体质量指数"]}),`
`,(0,n.jsxs)(s.p,{children:["此模板传感器根据体重传感器计算您的身体质量指数（BMI）。将 ",(0,n.jsx)(s.code,{children:"sensor.okok_scale_2345_weight"})," 替换为您体重秤的体重传感器实体 ID，将 ",(0,n.jsx)(s.code,{children:"1.80"})," 替换为您以米为单位的身高。此示例要求体重传感器在 Home Assistant 中的单位设置为千克。"]}),`
`,(0,n.jsxs)(s.p,{children:["要在 UI 中创建此传感器，请前往 ",(0,n.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/helpers/",rel:"noopener noreferrer",target:"_blank",children:(0,n.jsx)(s.img,{src:"https://my.home-assistant.io/badges/helpers.svg",alt:"Open Settings > Devices & services > Helpers in your Home Assistant instance."})}),"，选择 ",(0,n.jsx)(s.strong,{children:"Create helper"})," > ",(0,n.jsx)(s.strong,{children:"Template"})," > ",(0,n.jsx)(s.strong,{children:"Template a sensor"}),"，并在下方 ",(0,n.jsx)(s.strong,{children:"State template"})," 中输入模板。"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"身体质量指数的模板示例"}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,n.jsx)(n.Fragment,{children:(0,n.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,n.jsxs)(s.code,{children:[(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"template"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set weight = states('sensor.okok_scale_2345_weight') | float(0) %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {% set height = 1.80 %}"})}),`
`,(0,n.jsx)(s.span,{className:"line",children:(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  {{ (weight / (height ** 2)) | round(1) }}"})}),`
`,(0,n.jsxs)(s.span,{className:"line",children:[(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"output"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,n.jsx)(s.span,{style:{color:"var(--shiki-token-string-expression)"},children:' "23.1"'})]})]})})}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"数据更新",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,n.jsx)(s.p,{children:"体重秤在唤醒时通过蓝牙广播其测量数据。该集成会监听这些广播（本地推送，Local Push）。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Weight（体重）"}),"从广播中读取。测量期间传感器更新的频率取决于您体重秤的数据格式。有些体重秤在体重稳定后将测量标记为最终值，集成仅使用该最终值更新传感器。其他体重秤不将测量标记为最终值，因此传感器可以在读数稳定期间更新多次，最终显示最终体重。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Impedance（阻抗）"}),"包含在某些体重秤的广播中。其他体重秤仅通过活动的蓝牙连接提供。当集成检测到体重秤通过连接提供阻抗时，它会在每次测量后连接到体重秤以读取该数据。"]}),`
`,(0,n.jsxs)(s.li,{children:[(0,n.jsx)(s.strong,{children:"Battery（电池）"}),"通过活动的蓝牙连接读取：在 Home Assistant 启动后首次发现体重秤时、在通过连接提供阻抗的体重秤每次测量后，以及在其他情况下每天最多读取一次。"]}),`
`]}),`
`,(0,n.jsx)(s.p,{children:"在两次测量之间，体重秤会进入休眠并停止广播。此时传感器会保留其最后一个值而不是变为不可用，并被标记为假定状态。"}),`
`,(0,n.jsxs)(s.h2,{id:"已知限制",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,n.jsxs)(s.h3,{id:"测量可用性",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测量可用性",children:"#"}),"测量可用性"]}),`
`,(0,n.jsx)(s.p,{children:"体重秤仅在使用时进行短时间广播，因此只有在您使用体重秤时数值才会更新。根据您体重秤的数据格式，体重传感器在读数稳定期间可能会显示中间值。"}),`
`,(0,n.jsxs)(s.h3,{id:"多用户",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#多用户",children:"#"}),"多用户"]}),`
`,(0,n.jsx)(s.p,{children:"测量数据不会与个人关联。如果多人使用同一台体重秤，所有测量数据都会显示在同一个体重传感器上。您可以使用自动化或模板传感器将测量数据分配给个人，例如基于体重范围。"}),`
`,(0,n.jsxs)(s.h3,{id:"身体成分",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#身体成分",children:"#"}),"身体成分"]}),`
`,(0,n.jsx)(s.p,{children:"该集成仅提供原始阻抗。身体脂肪百分比等身体成分数值不会被计算，因为它们取决于身高、年龄和性别等个人数据。"}),`
`,(0,n.jsxs)(s.h3,{id:"蓝牙连接",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#蓝牙连接",children:"#"}),"蓝牙连接"]}),`
`,(0,n.jsx)(s.p,{children:"电池更新，以及在不广播阻抗的体重秤上的阻抗更新，需要范围内支持活动连接的蓝牙适配器或代理。使用仅支持被动模式的适配器时，体重以及广播中包含的阻抗仍然可以更新。"}),`
`,(0,n.jsxs)(s.h3,{id:"电池报告",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#电池报告",children:"#"}),"电池报告"]}),`
`,(0,n.jsx)(s.p,{children:"有些体重秤总是报告 0% 的电池电量。"}),`
`,(0,n.jsxs)(s.h3,{id:"不支持的格式",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#不支持的格式",children:"#"}),"不支持的格式"]}),`
`,(0,n.jsx)(s.p,{children:"使用数据格式 10 或 26 广播的体重秤尚不受支持。"}),`
`,(0,n.jsxs)(s.h2,{id:"故障排除",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"未发现体重秤"}),`
`,(0,n.jsxs)(s.ol,{children:[`
`,(0,n.jsx)(s.li,{children:"通过进行一次测量，确保体重秤处于唤醒和广播状态。"}),`
`,(0,n.jsx)(s.li,{children:"确保您的体重秤在蓝牙适配器或代理的范围内。"}),`
`,(0,n.jsxs)(s.li,{children:["确保 ",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/bluetooth/index.html",children:"Bluetooth"})," 集成已设置并正常工作。"]}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"体重不更新"}),`
`,(0,n.jsx)(s.p,{children:"体重仅在使用体重秤时更新。站上体重秤并等待显示屏上的读数稳定。根据您体重秤的数据格式，传感器会以最终体重更新一次，或在读数稳定期间更新多次。如果传感器完全没有更新，请将体重秤移近您的蓝牙适配器或代理。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"电池或阻抗不更新"}),`
`,(0,n.jsx)(s.p,{children:"电池电量，以及在不广播阻抗的体重秤上的阻抗，需要与体重秤建立活动的蓝牙连接。"}),`
`,(0,n.jsxs)(s.ul,{children:[`
`,(0,n.jsxs)(s.li,{children:["确保支持活动连接的蓝牙适配器或代理在体重秤的范围内。如果您在日志中看到 ",(0,n.jsx)(s.strong,{children:"No connectable Bluetooth adapter is in range"})," 错误，则表示您的所有适配器都无法连接到体重秤。"]}),`
`,(0,n.jsx)(s.li,{children:"确保 OKOK·International 应用没有同时连接到体重秤。大多数体重秤一次只接受一个连接。"}),`
`,(0,n.jsx)(s.li,{children:"对于阻抗测量，请赤脚站在秤上并等待测量完成。"}),`
`]}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"传感器显示假定状态"}),`
`,(0,n.jsx)(s.p,{children:"这是正常现象。体重秤在测量之间会休眠，因此传感器会保留最后一次测量的值，并被标记为假定状态，直到下一次测量。"}),`
`]}),`
`,(0,n.jsxs)(s.details,{children:[`
`,(0,n.jsx)(s.summary,{children:"报告问题"}),`
`,(0,n.jsxs)(s.p,{children:["如果您的体重秤不受支持或报告错误的数值，请启用",(0,n.jsx)(s.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#debug-logs-and-diagnostics",children:"调试日志"}),"，进行一次测量，并在您的问题中包含调试日志和该集成的",(0,n.jsx)(s.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"诊断信息"}),"。诊断信息包含体重秤的最后一次蓝牙广播，这有助于为新的数据格式添加支持。"]}),`
`]}),`
`,(0,n.jsxs)(s.h2,{id:"移除集成",children:[(0,n.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,n.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。无需额外步骤。"}),`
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
`]})]})}function l(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...r.R(),...e.components};return s?(0,n.jsx)(s,{...e,children:(0,n.jsx)(t,{...e})}):t(e)}l.__RSPRESS_PAGE_META={},l.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fokok_scale.md"]={toc:[{id:"使用场景",text:"使用场景",depth:2},{id:"支持的设备",text:"支持的设备",depth:2},{id:"前提条件",text:"前提条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"传感器",text:"传感器",depth:3},{id:"示例",text:"示例",depth:2},{id:"发送包含体重的通知",text:"发送包含体重的通知",depth:3},{id:"计算您的身体质量指数",text:"计算您的身体质量指数",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"测量可用性",text:"测量可用性",depth:3},{id:"多用户",text:"多用户",depth:3},{id:"身体成分",text:"身体成分",depth:3},{id:"蓝牙连接",text:"蓝牙连接",depth:3},{id:"电池报告",text:"电池报告",depth:3},{id:"不支持的格式",text:"不支持的格式",depth:3},{id:"故障排除",text:"故障排除",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"OKOK Scale",headingTitle:"OKOK Scale",frontmatter:{title:"OKOK Scale",ha_release:2026.11,ha_domain:"okok_scale",ha_integration_type:"device",ha_category:["Health & wellbeing"],ha_iot_class:"Local Push",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@rrooggiieerr"],ha_platforms:["diagnostics","sensor"],description:"将 OKOK Scale 集成配置到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 OKOK Scale 集成配置到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(s,{},{default:l})}}]);