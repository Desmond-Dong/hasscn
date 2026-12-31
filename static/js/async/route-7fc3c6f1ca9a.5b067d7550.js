"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["3co"],{JC0(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),l=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"simplisafe",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simplisafe",children:"#"}),"SimpliSafe"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"SimpliSafe"})," 集成 可将 ",(0,r.jsx)(e.a,{href:"https://simplisafe.com",rel:"noopener noreferrer",target:"_blank",children:"SimpliSafe 家庭安防"}),"（V2 和 V3）系统集成到 Home Assistant 中。支持多个 SimpliSafe 账户。"]}),`
`,(0,r.jsx)(e.p,{children:"目前 Home Assistant 中支持以下设备类型："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"警报控制面板"}),"：报告当前警报状态，可用于布防和撤防系统。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"一氧化碳探测器"}),"：报告一氧化碳传感器状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"摄像头"}),"：报告移动侦测。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"门铃"}),"：报告检测事件。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"入口传感器"}),"：报告当前入口传感器状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"防冻传感器"}),"：报告防冻传感器温度*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"玻璃破碎传感器"}),"：报告玻璃破碎传感器状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"锁"}),"：报告 ",(0,r.jsx)(e.code,{children:"Door Locks"}),"，可用于上锁和解锁。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"移动传感器"}),"：报告检测到的移动*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"警笛"}),"：报告警笛状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"烟雾探测器"}),"：报告烟雾传感器状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"烟雾+一氧化碳探测器"}),"：报告烟雾和一氧化碳传感器状态*。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"水浸传感器"}),"：报告水浸传感器状态*。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"* 传感器状态仅适用于 SimpliSafe V3 系统，并且每 30 秒更新一次，因此 Home Assistant 中显示的信息可能会有延迟。如果默认的 30 秒 轮询 间隔对于自动化来说太长，可以在 SimpliSafe 应用中启用秘密警报（secret alert），这样 Home Assistant 会自动将启用了秘密警报的二进制传感器设备的状态设置为已触发。不过，由于 SimpliSafe 实现秘密警报的方式，您只能在设备被触发时收到推送通知，而无法在警报解除时收到通知。"}),`
`,(0,r.jsxs)(e.h2,{id:"simplisafe-套餐",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simplisafe-套餐",children:"#"}),"SimpliSafe 套餐"]}),`
`,(0,r.jsxs)(e.p,{children:["SimpliSafe 提供多种",(0,r.jsx)(e.a,{href:"https://support.simplisafe.com/articles/alarm-events-monitoring/what-are-the-service-plan-options/6344794a013ba90af0bce6a4",rel:"noopener noreferrer",target:"_blank",children:"监控套餐"}),"。所有套餐（包括免费套餐）都应能与此集成配合使用。"]}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 SimpliSafe hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=simplisafe",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"手动配置步骤"}),`
`,(0,r.jsx)(e.p,{children:`如果上面的 My 按钮不起作用，您也可以手动执行
以下步骤：`}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"浏览到您的 Home Assistant 实例。"}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:[`在右下角，选择
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=simplisafe",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"SimpliSafe"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"获取授权码",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#获取授权码",children:"#"}),"获取授权码"]}),`
`,(0,r.jsx)(l.P,{type:"important",title:"Important",children:(0,r.jsx)(e.p,{children:`
您的 SimpliSafe 账户必须启用多因素认证（MFA），以下说明才能生效。如果未启用 MFA，您将永远无法收到正确的授权码！`})}),`
`,(0,r.jsxs)(e.p,{children:["SimpliSafe 通过其网页应用对用户进行身份验证。由于技术限制，添加该集成时需要手动执行一个步骤。有关详细指导，请参阅 ",(0,r.jsxs)(e.a,{href:"https://simplisafe-python.readthedocs.io/en/latest/usage.html#authentication",rel:"noopener noreferrer",target:"_blank",children:["the ",(0,r.jsx)(e.code,{children:"simplisafe-python"})," documentation on authentication"]})," 中的第 6 步。"]}),`
`,(0,r.jsxs)(e.h2,{id:"动作列表",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#动作列表",children:"#"}),"动作列表"]}),`
`,(0,r.jsxs)(e.p,{children:["此集成尚未提供任何有文档记录的动作。要查看其他集成的动作，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/actions/index.html",children:"动作参考"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"系统事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#系统事件",children:"#"}),"系统事件"]}),`
`,(0,r.jsx)(e.p,{children:"每个 SimpliSafe 系统都提供一个系统事件 实体，用于捕获来自您的安防系统的事件，并具有以下属性："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"event_type"}),`，始终为以下之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"自动测试"}),"（",(0,r.jsx)(e.code,{children:"automatic_test"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"设备测试"}),"（",(0,r.jsx)(e.code,{children:"device_test"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"秘密警报触发"}),"（",(0,r.jsx)(e.code,{children:"secret_alert_triggered"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"传感器配对并命名"}),"（",(0,r.jsx)(e.code,{children:"sensor_paired_and_named"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"用户发起的测试"}),"（",(0,r.jsx)(e.code,{children:"user_initiated_test"}),"）。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"changed_by"}),"：触发该事件的 PIN 码（如适用）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"info"}),"：以更详细方式描述事件的人类可读字符串。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"sensor_name"}),"：触发该事件的传感器（如适用）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"sensor_serial"}),"：触发该事件的传感器的序列号（如适用）。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"sensor_type"}),"：触发该事件的传感器的类型（如适用）。"]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化示例检测秘密警报事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例检测秘密警报事件",children:"#"}),"自动化示例：检测秘密警报事件"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 已经使用 SimpliSafe 秘密警报作为触发器来开启二进制传感器。但是，如果您想手动监听这些事件，或者调整此示例以监听其他类型的系统事件，可以执行以下操作："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsx)(e.li,{children:"在 SimpliSafe 应用中为该设备启用秘密警报。"}),`
`,(0,r.jsxs)(e.li,{children:[`记下该设备的序列号。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"您可以在设置警报的页面左上角看到它。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在您的系统事件实体上使用 ",(0,r.jsx)(e.strong,{children:"Event received"})," 触发器，并添加一个条件来匹配传感器序列号："]}),`
`]}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"triggers"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trigger"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.received"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    target"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      entity_id"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" event.YOUR_SYSTEM_EVENTS_ENTITY"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    options"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"      event_type"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"        - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:"secret_alert_triggered"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"conditions"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-foreground)"},children:"  - "}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"condition"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" template"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"    value_template"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string-expression)"},children:" \"{{ trigger.to_state.attributes.sensor_serial == 'abc123xyz' }}\""})]})]})})}),`
`,(0,r.jsxs)(e.h2,{id:"摄像头事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#摄像头事件",children:"#"}),"摄像头事件"]}),`
`,(0,r.jsxs)(e.p,{children:["每个受支持的 SimpliSafe 摄像头（报告 ",(0,r.jsx)(e.code,{children:"camera_motion_detected"}),"）和门铃（报告 ",(0,r.jsx)(e.code,{children:"doorbell_detected"}),"）也提供自己的事件 实体。"]}),`
`,(0,r.jsxs)(e.h3,{id:"自动化示例门铃通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化示例门铃通知",children:"#"}),"自动化示例：门铃通知"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  - alias: "Notify me when the doorbell rings"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - trigger: event.received"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: event.YOUR_DOORBELL"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      - action: notify.send_message"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        target:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          entity_id: notify.YOUR_PHONE"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'          message: "Someone is at the front door."'})})]})})}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"simplisafe_notification-事件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#simplisafe_notification-事件",children:"#"}),(0,r.jsx)(e.code,{children:"SIMPLISAFE_NOTIFICATION"})," 事件"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.code,{children:"SIMPLISAFE_NOTIFICATION"})," 事件代表会出现在 SimpliSafe 网页和移动应用消息部分中的系统通知。收到时，它们会附带包含以下键的事件数据："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"category"}),"：通知类别（例如 ",(0,r.jsx)(e.code,{children:"error"}),"）"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"code"}),"：该通知的 SimpliSafe 代码"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"message"}),"：通知的实际文本"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.code,{children:"timestamp"}),"：通知的 UTC 时间戳"]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["请注意，当 Home Assistant 重启时，对于 SimpliSafe 网页和移动应用中仍处于活动状态的任何通知，",(0,r.jsx)(e.code,{children:"SIMPLISAFE_NOTIFICATION"})," 事件将再次触发。为避免这种情况，可以 (a) 在网页/移动应用中清除它们，或者 (b) 使用警报控制面板提供的 ",(0,r.jsx)(e.code,{children:"clear_notifications"})," 按钮。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"SimpliSafe 集成遵循标准的集成移除流程——无需额外的步骤。"}),`
`,(0,r.jsxs)(e.h3,{id:"从-home-assistant-中移除集成实例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从-home-assistant-中移除集成实例",children:"#"}),"从 Home Assistant 中移除集成实例"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})})," 并选择集成卡片。"]}),`
`,(0,r.jsxs)(e.li,{children:["在要删除的条目旁边，选择三个点 [mdi:dots-vertical] 菜单。然后，选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[`根据集成的不同，条目会列在以下标题之一下方：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"设备"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集线器"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"服务"})}),`
`,(0,r.jsx)(e.li,{children:(0,r.jsx)(e.strong,{children:"集成条目"})}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要确认，请选择",(0,r.jsx)(e.strong,{children:"删除"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"Home Assistant 还会删除该条目的设备和实体。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 要求你重启，请",(0,r.jsx)(e.a,{href:"/home-assistant/common-tasks/general/restarting/index.html#restarting-home-assistant",children:"重启 Home Assistant"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果 Home Assistant 询问是否也删除应用凭据，请选择",(0,r.jsx)(e.strong,{children:"移除"}),"或",(0,r.jsx)(e.strong,{children:"保留"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"如果保留它们，当你再次添加该集成时，Home Assistant 会自动使用它们。"}),`
`,(0,r.jsxs)(e.li,{children:["要稍后删除它们，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/application_credentials/index.html#deleting-application-credentials",children:"删除应用凭据"}),"。"]}),`
`]}),`
`]}),`
`]})]})}function t(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}t.__RSPRESS_PAGE_META={},t.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fsimplisafe.md"]={toc:[{id:"simplisafe-套餐",text:"SimpliSafe 套餐",depth:2},{id:"配置",text:"配置",depth:2},{id:"获取授权码",text:"获取授权码",depth:2},{id:"动作列表",text:"动作列表",depth:2},{id:"系统事件",text:"系统事件",depth:2},{id:"自动化示例检测秘密警报事件",text:"自动化示例：检测秘密警报事件",depth:3},{id:"摄像头事件",text:"摄像头事件",depth:2},{id:"自动化示例门铃通知",text:"自动化示例：门铃通知",depth:3},{id:"simplisafe_notification-事件",text:"`SIMPLISAFE_NOTIFICATION` 事件",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"SimpliSafe",headingTitle:"SimpliSafe",frontmatter:{title:"SimpliSafe",ha_release:.81,ha_domain:"simplisafe",ha_integration_type:"hub",ha_category:["Alarm systems"],ha_iot_class:"Cloud Polling",ha_config_flow:!0,ha_codeowners:["@bachya"],ha_platforms:["alarm_control_panel","binary_sensor","button","diagnostics","event","lock","sensor"],description:"将 SimpliSafe 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 SimpliSafe 集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:t})}}]);