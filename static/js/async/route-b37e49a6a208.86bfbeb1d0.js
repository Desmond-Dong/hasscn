"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["zoj"],{dIW(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"scorpiontrack",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scorpiontrack",children:"#"}),"ScorpionTrack"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"ScorpionTrack"})," 集成让 Home Assistant 能够跟踪通过 ScorpionTrack 公共共享位置链接分享的车辆的位置、速度和点火状态。"]}),`
`,(0,r.jsx)(e.p,{children:"此集成有意专注于共享链接的工作流程。它不使用您的 ScorpionTrack 私人账户凭据。相反，它读取 ScorpionTrack 暴露的共享车辆数据流，并根据这些数据创建位置、速度和点火状态的实体（entity）。车辆位置会显示在 Home Assistant 地图上。"}),`
`,(0,r.jsx)(e.p,{children:"您可以使用此集成来："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在地图上查找车辆最后报告的位置，并查看 ",(0,r.jsx)(e.strong,{children:"Last reported"}),"（最后报告）传感器以了解该位置的时效性。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#zone-trigger",children:"地理区域自动化"}),"中使用车辆跟踪器，在车辆到达或离开某个位置时发送通知。"]}),`
`,(0,r.jsx)(e.li,{children:"使用下面的示例，在车辆点火开启时在 Home Assistant 中接收通知。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"前提条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#前提条件",children:"#"}),"前提条件"]}),`
`,(0,r.jsx)(e.p,{children:"在设置此集成之前，您需要："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"一个有效的 ScorpionTrack 共享位置链接"}),`
`,(0,r.jsx)(e.li,{children:"该共享中至少包含一辆车辆"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"创建共享链接",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#创建共享链接",children:"#"}),"创建共享链接"]}),`
`,(0,r.jsx)(e.p,{children:"在 ScorpionTrack 客户门户中创建共享："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开位于 ",(0,r.jsx)(e.a,{href:"https://app.scorpiontrack.com/customer/locationshare",rel:"noopener noreferrer",target:"_blank",children:"app.scorpiontrack.com/customer/locationshare"})," 的 ScorpionTrack 位置共享页面。"]}),`
`,(0,r.jsx)(e.li,{children:"创建一个新的共享位置条目。"}),`
`,(0,r.jsx)(e.li,{children:"添加您希望 Home Assistant 跟踪的每一辆车辆。"}),`
`,(0,r.jsx)(e.li,{children:"为共享选择一个合适的过期时间。"}),`
`,(0,r.jsx)(e.li,{children:"复制生成的共享 URL。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"您可以粘贴完整的共享位置 URL，也可以只粘贴该 URL 中的令牌（token）。"}),`
`,(0,r.jsxs)(e.h2,{id:"配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(e.p,{children:"要将 ScorpionTrack hub 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(e.p,{children:(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=scorpiontrack",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=scorpiontrack",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["搜索 ",(0,r.jsx)(e.strong,{children:"ScorpionTrack"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:(0,r.jsx)(e.code,{children:"Share URL or token"})}),"：粘贴完整的 ScorpionTrack 共享位置 URL，或仅粘贴该 URL 中的令牌。"]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"重新配置共享",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重新配置共享",children:"#"}),"重新配置共享"]}),`
`,(0,r.jsx)(e.p,{children:"要检查或更新现有共享的链接："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["转到 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"ScorpionTrack"}),"，然后选择该共享的三点 [mdi:dots-vertical] 菜单。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择 ",(0,r.jsx)(e.strong,{children:"Reconfigure"}),"（重新配置），并输入共享 URL 或令牌。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 会在保存之前检查链接，并重新加载现有的集成条目。该链接必须指向同一个共享。要使用不同的共享，请将其添加为新的集成条目。"}),`
`,(0,r.jsx)(e.p,{children:"重新配置不会在 ScorpionTrack 中续期或恢复共享。"}),`
`,(0,r.jsxs)(e.h2,{id:"支持的功能",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#支持的功能",children:"#"}),"支持的功能"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"ScorpionTrack"})," 集成为共享中包含的每辆车辆创建一个设备。每个设备提供："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"一个 设备跟踪器实体，使用通过 ScorpionTrack 共享报告的最新 GPS 位置，在 Home Assistant 地图和地理区域逻辑中表示该车辆。"}),`
`,(0,r.jsxs)(e.li,{children:["一个 ",(0,r.jsx)(e.strong,{children:"Speed"}),"（速度）传感器实体，显示通过共享报告的最新车辆速度。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个 ",(0,r.jsx)(e.strong,{children:"Last reported"}),"（最后报告）诊断传感器实体，显示车辆最后一次通过共享报告其位置的时间。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个 ",(0,r.jsx)(e.strong,{children:"Ignition"}),"（点火）二进制传感器实体，显示通过共享报告的最新点火状态。"]}),`
`,(0,r.jsxs)(e.li,{children:["一个 ",(0,r.jsx)(e.strong,{children:"Heading"}),"（航向）传感器实体，以度为单位显示最新共享位置的方位角。它",(0,r.jsx)(e.a,{href:"/home-assistant/docs/configuration/customizing-entities/index.html#disabling-or-enabling-an-entity",children:"默认处于禁用状态"}),"。"]}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"跟踪器名称在可用时使用车辆注册号，否则回退使用 ScorpionTrack 共享中的车辆名称。"}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"Speed"}),"（速度）传感器最初使用为 ScorpionTrack 共享选择的单位。您可以在实体设置中选择不同的显示单位。"]}),`
`,(0,r.jsxs)(e.h2,{id:"scorpiontrack-自动化示例",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#scorpiontrack-自动化示例",children:"#"}),"ScorpionTrack 自动化示例"]}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(e.kbd,{children:"Cmd"}),"+",(0,r.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(e.h3,{id:"自动化点火开启时通知",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化点火开启时通知",children:"#"}),"自动化：点火开启时通知"]}),`
`,(0,r.jsxs)(e.p,{children:["当您车辆的 ",(0,r.jsx)(e.strong,{children:"Ignition"}),"（点火）传感器从 ",(0,r.jsx)(e.strong,{children:"Off"}),"（关闭）变为 ",(0,r.jsx)(e.strong,{children:"On"}),"（开启）时，此自动化会在 Home Assistant 中创建一个",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/persistent_notification/index.html",children:"持久通知"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/editor/index.html",children:"自动化编辑器"}),"中，使用以下设置："]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Trigger"}),`（触发器）：状态改变
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Entity"}),"（实体）：您车辆的 ",(0,r.jsx)(e.strong,{children:"Ignition"})," 传感器"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"From"}),"（从）：Off"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"To"}),"（到）：On"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Action"}),`（动作）：创建持久通知
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Title"}),"（标题）：",(0,r.jsx)(e.code,{children:"Vehicle ignition"})]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Message"}),"（消息）：",(0,r.jsx)(e.code,{children:"Your vehicle's ignition is on."})]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.p,{children:["同时设置 ",(0,r.jsx)(e.strong,{children:"From"})," 和 ",(0,r.jsx)(e.strong,{children:"To"})," 可以防止当传感器从 ",(0,r.jsx)(e.strong,{children:"Unknown"}),"（未知）或 ",(0,r.jsx)(e.strong,{children:"Unavailable"}),"（不可用）变为 ",(0,r.jsx)(e.strong,{children:"On"})," 时发送通知。通知依赖于",(0,r.jsx)(e.a,{href:"#data-updates",children:"轮询间隔和共享数据流的更新"}),"，因此并非即时发送。在两次更新之间发生的变化可能会被错过。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"点火通知的 YAML 示例"}),`
`,(0,r.jsxs)(e.p,{children:["将 ",(0,r.jsx)(e.code,{children:"binary_sensor.vehicle_ignition"})," 替换为您车辆的 ",(0,r.jsx)(e.strong,{children:"Ignition"})," 实体 ID。"]}),`
`,(0,r.jsxs)(e.details,{children:[`
`,(0,r.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Notify when the vehicle ignition turns on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: binary_sensor.vehicle_ignition"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      from: "off"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      to: "on"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: persistent_notification.create"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        title: "Vehicle ignition"'})}),`
`,(0,r.jsx)(e.span,{className:"line",children:(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        message: "Your vehicle\'s ignition is on."'})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"数据更新",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsxs)(e.p,{children:[(0,r.jsx)(e.strong,{children:"ScorpionTrack"})," 集成每 2 分钟轮询一次 ScorpionTrack，以获取每辆共享车辆的最新位置、速度和点火状态。"]}),`
`,(0,r.jsxs)(e.h2,{id:"已知限制",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"此集成仅支持 ScorpionTrack 共享位置链接。"}),`
`,(0,r.jsx)(e.li,{children:"如果共享过期或被撤销，实体将变为不可用，直到再次配置有效的共享。"}),`
`,(0,r.jsx)(e.li,{children:"更新速度受轮询间隔以及 ScorpionTrack 自身更新共享数据流频率的限制。"}),`
`]}),`
`,(0,r.jsxs)(e.h2,{id:"故障排除",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsxs)(e.h3,{id:"集成提示共享无效",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#集成提示共享无效",children:"#"}),"集成提示共享无效"]}),`
`,(0,r.jsx)(e.p,{children:"请确保共享位置链接在 ScorpionTrack 中仍然有效，并且令牌已正确复制。如果您粘贴的是完整 URL，请确认它是实际的共享 URL，而不是客户门户页面的地址。"}),`
`,(0,r.jsxs)(e.h3,{id:"设置后没有出现车辆",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#设置后没有出现车辆",children:"#"}),"设置后没有出现车辆"]}),`
`,(0,r.jsx)(e.p,{children:"请确认 ScorpionTrack 共享中仍然包含车辆，并且共享尚未过期。如果您向现有共享中添加了车辆，Home Assistant 会在下一次成功更新时创建它们的实体。您无需重新加载集成。"}),`
`,(0,r.jsxs)(e.h3,{id:"下载诊断信息",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载诊断信息",children:"#"}),"下载诊断信息"]}),`
`,(0,r.jsxs)(e.p,{children:["如果您要报告问题，可以从 ScorpionTrack 集成中",(0,r.jsx)(e.a,{href:"/home-assistant/integrations/diagnostics/index.html",children:"下载诊断信息"}),"。下载使用最近缓存的数据，不会再次向 ScorpionTrack 发起请求。共享令牌、名称、注册号、地址和坐标都会被脱敏处理。请在分享文件之前先查看它。"]}),`
`,(0,r.jsxs)(e.h2,{id:"移除车辆",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除车辆",children:"#"}),"移除车辆"]}),`
`,(0,r.jsx)(e.p,{children:"在成功更新确认某辆车辆已不在 ScorpionTrack 共享中后，Home Assistant 会自动移除其设备和实体。更新失败或缺少位置数据不会移除共享车辆。"}),`
`,(0,r.jsx)(e.p,{children:"如果您将车辆重新添加到共享中，Home Assistant 会在下一次成功更新时创建其设备和实体。您无需重新加载集成。"}),`
`,(0,r.jsxs)(e.h2,{id:"移除集成",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(e.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fscorpiontrack.md"]={toc:[{id:"前提条件",text:"前提条件",depth:2},{id:"创建共享链接",text:"创建共享链接",depth:2},{id:"配置",text:"配置",depth:2},{id:"重新配置共享",text:"重新配置共享",depth:2},{id:"支持的功能",text:"支持的功能",depth:2},{id:"scorpiontrack-自动化示例",text:"ScorpionTrack 自动化示例",depth:2},{id:"自动化点火开启时通知",text:"自动化：点火开启时通知",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"集成提示共享无效",text:"集成提示共享无效",depth:3},{id:"设置后没有出现车辆",text:"设置后没有出现车辆",depth:3},{id:"下载诊断信息",text:"下载诊断信息",depth:3},{id:"移除车辆",text:"移除车辆",depth:2},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"ScorpionTrack",headingTitle:"ScorpionTrack",frontmatter:{title:"ScorpionTrack",ha_release:2026.8,ha_domain:"scorpiontrack",ha_integration_type:"hub",ha_category:["Cars & EVs","Trackers"],ha_iot_class:"Cloud Polling",ha_quality_scale:"platinum",ha_config_flow:!0,ha_codeowners:["@Herbertmt978"],ha_platforms:["binary_sensor","device_tracker","diagnostics","sensor"],description:"介绍如何将 ScorpionTrack 共享的车辆位置、速度和点火状态集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"介绍如何将 ScorpionTrack 共享的车辆位置、速度和点火状态集成到 Home Assistant 的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:c})}}]);