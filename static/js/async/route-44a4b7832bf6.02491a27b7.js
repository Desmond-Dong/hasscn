"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["89r"],{vRv(e,s,n){n.N(s);var r=n.r("X1"),i=n.r("l"),t=n.r("A");function l(e){let s={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...i.R(),...e.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(s.h1,{id:"energyid",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#energyid",children:"#"}),"EnergyID"]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.strong,{children:"EnergyID"})," 集成 将你的 Home Assistant 连接到 ",(0,r.jsx)(s.a,{href:"https://www.energyid.eu/",rel:"noopener noreferrer",target:"_blank",children:"EnergyID"}),`，这是一个用于能源监控和优化的云平台。
此集成会上传你的 Home Assistant 传感器数据，并为太阳能、电池、能源消耗等提供高级分析和性能跟踪。
它还可以接收 EnergyID 指令，并将每条指令公开为一个传感器，你可以在仪表盘和自动化中使用。`]}),`
`,(0,r.jsxs)(s.h2,{id:"先决条件",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#先决条件",children:"#"}),"先决条件"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["一个有效的 ",(0,r.jsx)(s.a,{href:"https://www.energyid.eu/",rel:"noopener noreferrer",target:"_blank",children:"EnergyID"})," 账户。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["从你的 EnergyID 门户生成的 ",(0,r.jsx)(s.strong,{children:"Provisioning Key"}),"（预配密钥）和 ",(0,r.jsx)(s.strong,{children:"Provisioning Secret"}),"（预配密钥密码）。这些凭据允许 Home Assistant 安全地连接到你的账户。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:["有关详细说明，请参阅",(0,r.jsx)(s.a,{href:"https://help.energyid.eu/en/apps/home-assistant/",rel:"noopener noreferrer",target:"_blank",children:"官方 EnergyID Home Assistant 文档"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"配置",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#配置",children:"#"}),"配置"]}),`
`,(0,r.jsx)(s.p,{children:"要将 EnergyID service 添加到您的 Home Assistant 实例，请使用此 My 按钮："}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=energyid",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})}),`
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
`,(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/config_flow_start/?domain=energyid",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/config_flow_start.svg",alt:"Open Add integration in your Home Assistant instance."})})," 按钮。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["搜索 ",(0,r.jsx)(s.strong,{children:"EnergyID"})," 并选择它。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"按照屏幕上的说明完成设置。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在设置过程中，系统会提示你输入以下信息："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Provisioning Key"})}),"：从你的 EnergyID 门户获取的 Provisioning Key。"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Provisioning Secret"})}),"：与你的密钥关联的 Provisioning Secret，从你的 EnergyID 门户获取。"]}),`
`]}),`
`,(0,r.jsxs)(s.h3,{id:"初始设置步骤",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#初始设置步骤",children:"#"}),"初始设置步骤"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["添加集成后，输入你的 ",(0,r.jsx)(s.strong,{children:"Provisioning Key"})," 和 ",(0,r.jsx)(s.strong,{children:"Secret"}),`。
 `,(0,r.jsx)(s.p,{className:"img",children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/energyid/image-2.png",alt:"Screenshot of the EnergyID connection screen in Home Assistant, asking for Provisioning Key and Secret."})}),`
`]}),`
`,(0,r.jsx)(s.li,{children:"如果这是你首次连接此 Home Assistant 实例，你将被引导至 EnergyID 网站。认领你的设备。此步骤会将你的 Home Assistant 实例关联到你的 EnergyID 账户中的特定记录（例如你的房屋）。"}),`
`,(0,r.jsx)(s.li,{children:"认领设备后，设置会自动继续。"}),`
`,(0,r.jsxs)(s.li,{children:["可选：选择是否接收 EnergyID 指令。之后可以通过集成的选项更改此设置。更多信息，请参阅",(0,r.jsx)(s.a,{href:"#receiving-directives",children:"接收指令"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"管理传感器映射",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#管理传感器映射",children:"#"}),"管理传感器映射"]}),`
`,(0,r.jsx)(s.p,{children:"初始设置完成后，你可以管理哪些 Home Assistant 传感器向 EnergyID 发送数据。"}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:["前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(s.li,{children:["找到 EnergyID 集成并选择 ",(0,r.jsx)(s.strong,{children:"Configure"}),"。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"在这里，你可以添加新的传感器映射。添加映射时，系统会要求你提供以下信息："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Home Assistant sensor"})}),"：从你的 Home Assistant 实例中选择要发送其数据的传感器实体。列表会自动筛选以建议合适的数值传感器。"]}),`
`]}),`
`,(0,r.jsx)(s.p,{className:"img",children:(0,r.jsx)(s.img,{src:"/home-assistant/images/integrations/energyid/image-1.png",alt:"Home Assistant 中 EnergyID 配置界面的截图，显示添加和管理传感器映射的选项。"})}),`
`,(0,r.jsxs)(s.p,{children:["当你选择一个传感器时，其 ",(0,r.jsx)(s.code,{children:"object_id"}),"（实体 ID 中点之后的部分）将用作 ",(0,r.jsx)(s.strong,{children:"EnergyID Metric Key"}),"（指标键）。例如，映射 ",(0,r.jsx)(s.code,{children:"sensor.total_active_power"})," 将以键 ",(0,r.jsx)(s.code,{children:"total_active_power"})," 向 EnergyID 发送数据。"]}),`
`,(0,r.jsxs)(s.h2,{id:"接收指令",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#接收指令",children:"#"}),"接收指令"]}),`
`,(0,r.jsx)(s.p,{children:"EnergyID 记录可以被授予访问指令的权限，这些指令会告诉你何时是消耗电力的好时机或坏时机。"}),`
`,(0,r.jsx)(s.p,{children:`指令对你的装置意味着什么由其提供方决定。
在以指令为基础构建自动化之前，请先查看 EnergyID 中该指令的描述。`}),`
`,(0,r.jsxs)(s.p,{children:["当选项中的 ",(0,r.jsx)(s.strong,{children:"Receive EnergyID directives"})," 启用时，为你的记录授权的每条指令都会被自动发现（包括之后授予的指令），并公开为一个传感器。"]}),`
`,(0,r.jsx)(s.p,{children:"传感器状态是五种时机之一："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"非常糟糕的时机"}),`
`,(0,r.jsx)(s.li,{children:"糟糕的时机"}),`
`,(0,r.jsx)(s.li,{children:"中性"}),`
`,(0,r.jsx)(s.li,{children:"良好时机"}),`
`,(0,r.jsx)(s.li,{children:"非常良好的时机"}),`
`]}),`
`,(0,r.jsxs)(s.p,{children:[(0,r.jsx)(s.code,{children:"next_change"})," 和 ",(0,r.jsx)(s.code,{children:"next_state"}),` 属性会告诉你信号下一次何时变化以及变化为什么，这使它们成为便捷的自动化触发器。
传感器会在预定时间改变状态，而无需等待来自 EnergyID 的下一次更新。
当计划的最后一个时段处于活动状态时，`,(0,r.jsx)(s.code,{children:"next_change"})," 是该时段结束的时刻，而 ",(0,r.jsx)(s.code,{children:"next_state"})," 为空。"]}),`
`,(0,r.jsxs)(s.h2,{id:"选项",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#选项",children:"#"}),"选项"]}),`
`,(0,r.jsx)(s.p,{children:"要为 EnergyID 定义选项，请按照以下步骤操作："}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["在 Home Assistant 中，前往 ",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open Settings > Devices & services in your Home Assistant instance."})}),"。"]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"如果配置了多个 EnergyID 实例，请选择要配置的实例。"}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsx)(s.p,{children:"在卡片上，选择齿轮图标 [mdi:cog-outline]。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"如果卡片上没有齿轮图标，则该集成不支持此服务的选项。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:(0,r.jsx)(s.img,{src:"/home-assistant/images/screenshots/service-options.png",alt:'屏幕截图：显示"设置 > 设备与服务"页面中集成卡片上的齿轮图标'})}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[`
`,(0,r.jsxs)(s.p,{children:["编辑选项，然后选择 ",(0,r.jsx)(s.strong,{children:"提交"})," 以保存更改。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:(0,r.jsx)(s.code,{children:"Receive EnergyID directives"})}),"：启用后，会为此记录可能访问的每条指令创建一个实体。禁用可再次移除这些指令实体。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"energyid-自动化示例",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#energyid-自动化示例",children:"#"}),"EnergyID 自动化示例"]}),`
`,(0,r.jsx)(s.p,{children:"指令传感器每天会改变几次状态。你可以利用这些变化，在你的能源社区需要时运行电器。"}),`
`,(0,r.jsx)(t.P,{type:"tip",title:"Tip",children:(0,r.jsxs)(s.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,r.jsx)(s.kbd,{children:"Ctrl"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"（Mac 上为 ",(0,r.jsx)(s.kbd,{children:"Cmd"}),"+",(0,r.jsx)(s.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,r.jsxs)(s.h3,{id:"自动化在非常良好的时机运行洗碗机",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化在非常良好的时机运行洗碗机",children:"#"}),"自动化：在非常良好的时机运行洗碗机"]}),`
`,(0,r.jsx)(s.p,{children:"当规划器变为非常良好的时机时启动洗碗机。"}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"触发器"}),`：状态
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"实体"}),"：My home Energy planner"]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"变为"}),"：非常良好的时机"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"动作"}),`：打开开关
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsxs)(s.li,{children:[(0,r.jsx)(s.strong,{children:"目标"}),"：洗碗机"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"在最佳时机运行洗碗机的 YAML 示例"}),`
`,(0,r.jsxs)(s.details,{children:[`
`,(0,r.jsx)(s.summary,{children:"示例 YAML 配置"}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(s.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(s.code,{children:[(0,r.jsxs)(s.span,{className:"line",children:[(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Run the dishwasher at a very good moment"'})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: state"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      entity_id: sensor.my_home_energy_planner"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      to: very_good_moment"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: switch.turn_on"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"      target:"})}),`
`,(0,r.jsx)(s.span,{className:"line",children:(0,r.jsx)(s.span,{style:{color:"var(--shiki-token-string)"},children:"        entity_id: switch.dishwasher"})})]})})}),`
`]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"数据更新",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据更新",children:"#"}),"数据更新"]}),`
`,(0,r.jsx)(s.p,{children:"传出测量数据使用基于推送的机制并采用批处理："}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"它监听已映射传感器上的 状态 变化。"}),`
`,(0,r.jsx)(s.li,{children:"当传感器的值发生变化时，新值和时间戳会被排队。"}),`
`,(0,r.jsx)(s.li,{children:"排队的数据会自动分批发送到 EnergyID。上传间隔由从 EnergyID 接收的策略决定（通常每 60 秒一次）。"}),`
`]}),`
`,(0,r.jsx)(s.p,{children:"这比传统的 轮询 更高效，因为它仅在出现新更新时才发送数据。"}),`
`,(0,r.jsx)(s.p,{children:"传入指令每 5 分钟通过 轮询 获取一次。"}),`
`,(0,r.jsxs)(s.h2,{id:"已知限制",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#已知限制",children:"#"}),"已知限制"]}),`
`,(0,r.jsxs)(s.ul,{children:[`
`,(0,r.jsx)(s.li,{children:"指令访问权限在 EnergyID 中授予。集成仅接收你的记录已可用的指令，无法请求新的指令。"}),`
`,(0,r.jsx)(s.li,{children:"指令计划每 5 分钟轮询一次，因此在 EnergyID 中所做的更改最多可能需要 5 分钟才会出现在 Home Assistant 中。"}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"使用场景",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用场景",children:"#"}),"使用场景"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"将 Home Assistant 中的任何数据发送到 EnergyID，用于长期存储/绘图和详细分析。"}),`
`,(0,r.jsx)(s.li,{children:"使用 EnergyID 的功能将你的能源使用情况与来自相似家庭的匿名数据进行比较，并生成详细报告。"}),`
`,(0,r.jsxs)(s.li,{children:["可找到更多 ",(0,r.jsx)(s.a,{href:"https://help.energyid.eu/en/using-energyid/getting-started-with-energyid/",rel:"noopener noreferrer",target:"_blank",children:"EnergyID 的优势"}),"以及简要介绍。"]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"故障排除",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,r.jsx)(s.p,{children:"如果你在使用 EnergyID 集成时遇到问题，请尝试以下常规故障排除步骤："}),`
`,(0,r.jsxs)(s.h3,{id:"数据未出现在-energyid-中",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#数据未出现在-energyid-中",children:"#"}),"数据未出现在 EnergyID 中"]}),`
`,(0,r.jsxs)(s.ol,{children:[`
`,(0,r.jsx)(s.li,{children:"验证你 Home Assistant 中关联的实体确实在更新，而不只是静止或过期的。并非所有实体都会频繁发送变化。"}),`
`,(0,r.jsx)(s.li,{children:"确保你的实体在集成设置中已正确映射。"}),`
`,(0,r.jsx)(s.li,{children:"尝试重新加载 EnergyID 集成，甚至尝试重新加载未在 EnergyID 中更新数据的实体所属的集成。"}),`
`,(0,r.jsxs)(s.li,{children:["务必检查 Home Assistant 日志中是否有任何错误或问题，或为集成开启调试以获取有关其工作情况的更多信息。",(0,r.jsx)(s.a,{href:"https://my.home-assistant.io/redirect/logs/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(s.img,{src:"https://my.home-assistant.io/badges/logs.svg",alt:"Open Settings > System > Logs in your Home Assistant instance."})})]}),`
`]}),`
`,(0,r.jsxs)(s.h2,{id:"移除集成",children:[(0,r.jsx)(s.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#移除集成",children:"#"}),"移除集成"]}),`
`,(0,r.jsx)(s.p,{children:"此集成遵循标准的集成移除流程。"}),`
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
`]})]})}function d(){let e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:s}={...i.R(),...e.components};return s?(0,r.jsx)(s,{...e,children:(0,r.jsx)(l,{...e})}):l(e)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fintegrations%2Fenergyid.md"]={toc:[{id:"先决条件",text:"先决条件",depth:2},{id:"配置",text:"配置",depth:2},{id:"初始设置步骤",text:"初始设置步骤",depth:3},{id:"管理传感器映射",text:"管理传感器映射",depth:2},{id:"接收指令",text:"接收指令",depth:2},{id:"选项",text:"选项",depth:2},{id:"energyid-自动化示例",text:"EnergyID 自动化示例",depth:2},{id:"自动化在非常良好的时机运行洗碗机",text:"自动化：在非常良好的时机运行洗碗机",depth:3},{id:"数据更新",text:"数据更新",depth:2},{id:"已知限制",text:"已知限制",depth:2},{id:"使用场景",text:"使用场景",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"数据未出现在-energyid-中",text:"数据未出现在 EnergyID 中",depth:3},{id:"移除集成",text:"移除集成",depth:2},{id:"从-home-assistant-中移除集成实例",text:"从 Home Assistant 中移除集成实例",depth:3}],title:"EnergyID",headingTitle:"EnergyID",frontmatter:{title:"EnergyID",ha_domain:"energyid",ha_release:2025.12,ha_integration_type:"service",ha_category:["Meters & monitoring"],ha_iot_class:"Cloud Polling",ha_quality_scale:"silver",ha_config_flow:!0,ha_codeowners:["@JrtPec","@Molier"],ha_platforms:["sensor"],description:"将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"将 EnergyID 集成到 Home Assistant 以将传感器数据发送到 EnergyID 平台的说明。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(s,{},{default:d})}}]);