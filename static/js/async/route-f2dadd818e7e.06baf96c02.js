"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["2n9"],{qke(s,e,n){n.N(e);var i=n.r("X1"),r=n.r("l"),l=n.r("A");function a(s){let e={a:"a",code:"code",details:"details",h1:"h1",h2:"h2",h3:"h3",img:"img",kbd:"kbd",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",summary:"summary",ul:"ul",...r.R(),...s.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(e.h1,{id:"发送命令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#发送命令",children:"#"}),"发送命令"]}),`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.strong,{children:"发送命令"}),"（Send command）动作直接向 Shelly 设备发送一条命令，并返回设备的响应。当您想使用某个在 Home Assistant 中没有对应 实体 或动作的设备功能时，这会非常方便，例如设备上运行的定时器、某项设备设置，或设备上存储的定时计划列表。"]}),`
`,(0,i.jsxs)(e.p,{children:["您需要提供命令，并在需要时提供其参数。这些命令由设备定义，而不是由 Home Assistant 定义，并且取决于您的 ",(0,i.jsx)(e.a,{href:"/home-assistant/integrations/shelly/index.html#shelly-device-generations",children:"Shelly 设备的代数"}),"："]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"第二代及之后"}),"：命令是方法的名称，例如 ",(0,i.jsx)(e.code,{children:"Switch.Set"}),"。请参阅 ",(0,i.jsx)(e.a,{href:"https://shelly-api-docs.shelly.cloud/gen2/",rel:"noopener noreferrer",target:"_blank",children:"第二代及之后的 Shelly API 参考"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"第一代"}),"：命令是 HTTP 端点，例如 ",(0,i.jsx)(e.code,{children:"relay/0"}),"。请参阅 ",(0,i.jsx)(e.a,{href:"https://shelly-api-docs.shelly.cloud/gen1/",rel:"noopener noreferrer",target:"_blank",children:"第一代的 Shelly API 参考"}),"。"]}),`
`]}),`
`,(0,i.jsx)(l.P,{type:"caution",title:"Caution",children:(0,i.jsx)(e.p,{children:`
命令可能会更改设备的配置，包括 Home Assistant 用来连接设备的设置，例如 Wi-Fi 和身份验证。在发送命令之前，请先在 Shelly API 参考中查看该命令。`})}),`
`,(0,i.jsx)(e.p,{children:"此动作可以返回数据，供您在同一自动化或脚本的后续步骤中使用。"}),`
`,(0,i.jsxs)(e.h2,{id:"从用户界面使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#从用户界面使用此动作",children:"#"}),"从用户界面使用此动作"]}),`
`,(0,i.jsx)(e.p,{children:"如果您更喜欢以可视化方式构建自动化和脚本，Home Assistant 会逐步引导您完成此动作。您选择目标对象，微调几个选项，然后保存。 无需 YAML 知识。"}),`
`,(0,i.jsx)(e.p,{children:"要从自动化或脚本中发送命令："}),`
`,(0,i.jsxs)(e.ol,{children:[`
`,(0,i.jsxs)(e.li,{children:["前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open 设置 > 自动化与场景 in your Home Assistant instance."})}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["打开现有的自动化或脚本，或者选择 ",(0,i.jsx)(e.strong,{children:"创建自动化"})," > ",(0,i.jsx)(e.strong,{children:"创建新自动化"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果您正在设置新的自动化，请在 ",(0,i.jsx)(e.strong,{children:"当"})," 部分添加一个触发器。脚本不需要触发器，它们在被其他内容调用时运行。"]}),`
`,(0,i.jsxs)(e.li,{children:["在 ",(0,i.jsx)(e.strong,{children:"然后执行"})," 部分，选择 ",(0,i.jsx)(e.strong,{children:"添加动作"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["搜索 ",(0,i.jsx)(e.strong,{children:"发送命令"}),"，并选择来自 Shelly 的那一项。"]}),`
`,(0,i.jsxs)(e.li,{children:["将 ",(0,i.jsx)(e.strong,{children:"设备"})," 设置为该 Shelly 设备，将 ",(0,i.jsx)(e.strong,{children:"命令"})," 设置为要发送的命令。"]}),`
`,(0,i.jsxs)(e.li,{children:["如果命令需要参数，请打开 ",(0,i.jsx)(e.strong,{children:"参数"}),"，并以键值对的形式输入它们。"]}),`
`,(0,i.jsxs)(e.li,{children:["选择 ",(0,i.jsx)(e.strong,{children:"保存"}),"。"]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"用户界面中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#用户界面中的选项",children:"#"}),"用户界面中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Device"})}),"：要向其发送命令的 Shelly 设备。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Command"})}),"：要发送的命令。对于第二代及之后的设备，这是方法名称，例如 Switch.Set。对于第一代设备，这是 HTTP 端点，例如 relay/0。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"Parameters"})}),"（可选）：命令的参数，以一个或多个键值对的形式表示。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"在-yaml-中使用此动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#在-yaml-中使用此动作",children:"#"}),"在 YAML 中使用此动作"]}),`
`,(0,i.jsxs)(e.p,{children:["如果你直接在 YAML 中工作，或者想确切了解 Home Assistant 在底层做了什么，本节提供了技术参考。它列出了你在 YAML 中使用的字段名称、它们的类型，以及哪些是必需的。有关如何在 YAML 中构建自动化或脚本，请参阅 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html",children:"YAML 中的自动化"})," 和 ",(0,i.jsx)(e.a,{href:"/home-assistant/docs/script/index.html",children:"脚本"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["在 YAML 中，此动作写作 ",(0,i.jsx)(e.code,{children:"shelly.command"}),"。一个打开开关并让设备在 30 秒后自动将其关闭的基本示例如下："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: shelly.command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: abcdef0123456789abcdef0123456789"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    command: "Switch.Set"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    params:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      id: 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      on: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      toggle_after: 30"})})]})})}),`
`]}),`
`,(0,i.jsx)(e.p,{children:"定时器在设备上运行，因此即使 Home Assistant 或您的 Wi-Fi 网络不可用，开关也会关闭。"}),`
`,(0,i.jsxs)(e.h3,{id:"yaml-中的选项",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#yaml-中的选项",children:"#"}),"YAML 中的选项"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"device_id"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：要向其发送命令的 Shelly 设备。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"command"})}),"（",(0,i.jsx)(e.code,{children:"string"}),"，必需）：要发送的命令。对于第二代及之后的设备，这是方法名称，例如 ",(0,i.jsx)(e.code,{children:"Switch.Set"}),"。对于第一代设备，这是 HTTP 端点，例如 ",(0,i.jsx)(e.code,{children:"relay/0"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:(0,i.jsx)(e.code,{children:"params"})}),"（",(0,i.jsx)(e.code,{children:"map"}),"，可选）：命令的参数，以一个或多个键值对的形式表示。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"响应数据",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#响应数据",children:"#"}),"响应数据"]}),`
`,(0,i.jsxs)(e.p,{children:["此动作可以返回设备的响应。其内容取决于命令，因此字段因命令而异。如果设备没有返回任何内容，则响应是一个空映射（",(0,i.jsx)(e.code,{children:"{}"}),"）。"]}),`
`,(0,i.jsxs)(e.p,{children:["使用响应是可选的。要捕获响应，请设置一个 ",(0,i.jsx)(e.code,{children:"response_variable"})," 并在后续步骤中使用它。此示例列出设备能够看到的 Wi-Fi 网络及其信号强度："]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: shelly.command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: abcdef0123456789abcdef0123456789"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    command: "WiFi.Scan"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  response_variable: result"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"第一代设备的命令",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#第一代设备的命令",children:"#"}),"第一代设备的命令"]}),`
`,(0,i.jsx)(e.p,{children:"在第一代设备上，命令是 HTTP 端点，参数作为请求的查询字符串发送。此示例关闭设备的状态 LED："}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"action"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  action: shelly.command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    device_id: abcdef0123456789abcdef0123456789"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'    command: "settings"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    params:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      led_status_disable: true"})})]})})}),`
`]}),`
`,(0,i.jsxs)(e.p,{children:["命令开头的斜杠是允许的，因此 ",(0,i.jsx)(e.code,{children:"/relay/0"})," 和 ",(0,i.jsx)(e.code,{children:"relay/0"})," 是同一个命令。每个参数值必须是文本、数字或布尔值。第一代设备不支持嵌套值，例如映射或列表。"]}),`
`,(0,i.jsxs)(e.h2,{id:"其他须知",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#其他须知",children:"#"}),"其他须知"]}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsx)(e.li,{children:"可用的命令及其参数由设备定义，而不是由 Home Assistant 定义。在某个 Shelly 型号上有效的命令在另一个型号上可能不存在。"}),`
`,(0,i.jsx)(e.li,{children:"在第二代及之后的设备上，参数会原样传递给设备，因此可以包含嵌套值。"}),`
`,(0,i.jsx)(e.li,{children:"只有管理员可以直接运行此动作。使用它的自动化和脚本不受影响。"}),`
`,(0,i.jsx)(e.li,{children:"大部分时间处于休眠状态的电池供电设备不受支持。此动作对这些设备会返回错误。"}),`
`,(0,i.jsxs)(e.li,{children:["会重置设备的命令是不允许的，Home Assistant 不会发送它们：第二代及之后设备上的 ",(0,i.jsx)(e.code,{children:"Shelly.FactoryReset"})," 和 ",(0,i.jsx)(e.code,{children:"Shelly.ResetWiFiConfig"}),"，以及第一代设备上带有 ",(0,i.jsx)(e.code,{children:"reset"})," 参数的 ",(0,i.jsx)(e.code,{children:"settings"}),"。"]}),`
`,(0,i.jsxs)(e.li,{children:["当为 Shelly 集成开启",(0,i.jsx)(e.a,{href:"/home-assistant/docs/configuration/troubleshooting/index.html#enabling-debug-logging",children:"调试日志"}),"时，命令、其参数和响应会被写入日志。这包括敏感参数，例如 Wi-Fi 密码。在分享日志之前，请先检查您的日志。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"故障排除",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#故障排除",children:"#"}),"故障排除"]}),`
`,(0,i.jsx)(e.p,{children:"如果动作失败，错误消息会告诉您原因："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command ... is not allowed for ..."}),"：该命令是 Home Assistant 不会发送的重置命令之一。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"... is a sleeping device and does not support commands"}),"：该设备由电池供电且大部分时间处于休眠状态，因此 Home Assistant 无法按需连接到它。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command parameters for ... must be text, number or boolean values"}),"：第一代设备的某个参数包含嵌套值。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command ... failed for ... with error ..."}),"：第二代或之后的设备拒绝了该命令。错误代码和消息来自设备，描述了问题所在，例如缺少参数或未知方法。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Command ... failed for ... with HTTP status ..."}),"：第一代设备拒绝了该命令。状态 404 表示该端点在设备上不存在。状态 400 表示某个参数无效。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Device communication error occurred for ..."}),"：Home Assistant 无法连接到设备。请检查设备是否已通电并连接到您的网络，然后重试。"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"Authentication failed for ..., please update your credentials"}),"：设备不再接受存储的凭据。前往 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/integrations/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/integrations.svg",alt:"Open 设置 > 设备与服务 in your Home Assistant instance."})}),"，并在 Home Assistant 询问时为该设备输入新的凭据。"]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"亲自试一试",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#亲自试一试",children:"#"}),"亲自试一试"]}),`
`,(0,i.jsxs)(e.p,{children:["准备好测试了吗？打开 ",(0,i.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,i.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"，搜索此动作，填写各字段，然后选择 ",(0,i.jsx)(e.strong,{children:"执行动作"}),"。无需编写一行 YAML，即可看到您的实际 实体 上会发生什么。"]}),`
`,(0,i.jsxs)(e.h2,{id:"更多示例",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更多示例",children:"#"}),"更多示例"]}),`
`,(0,i.jsx)(e.p,{children:"此动作出现在自动化和脚本中的真实场景。复制任意示例并根据你的设置进行调整。在可视化编辑器中，选择示例中列出的 UI 选项，或粘贴 YAML 代码。"}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsxs)(e.p,{children:[`
使用这些示例无需编辑 YAML。从本页面复制一段 YAML 片段，打开 Home Assistant 中的可视化自动化编辑器，然后按下 `,(0,i.jsx)(e.kbd,{children:"Ctrl"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"（Mac 上为 ",(0,i.jsx)(e.kbd,{children:"Cmd"}),"+",(0,i.jsx)(e.kbd,{children:"V"}),"）。Home Assistant 会自动将粘贴的 YAML 转换为可视化编辑器格式，无论是完整的自动化、单个触发器、条件还是动作。"]})}),`
`,(0,i.jsxs)(e.h3,{id:"自动化让水泵运行固定时间",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化让水泵运行固定时间",children:"#"}),"自动化：让水泵运行固定时间"]}),`
`,(0,i.jsx)(e.p,{children:"当您每天早上给花园浇水时，可以让设备自行关闭水泵。由于定时器在设备上运行，即使 Home Assistant 或您的 Wi-Fi 网络不可用，水泵也会在 10 分钟后停止。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"时间"}),"：06:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：Shelly：发送命令
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"}),"：花园水泵"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"命令"}),"：Switch.Set"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"参数"}),"：",(0,i.jsx)(e.code,{children:"id: 0"}),"、",(0,i.jsx)(e.code,{children:"on: true"}),"、",(0,i.jsx)(e.code,{children:"toggle_after: 600"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"让水泵运行固定时间的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Run the garden pump for 10 minutes"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "06:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: shelly.command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: abcdef0123456789abcdef0123456789"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        command: "Switch.Set"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        params:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          id: 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          on: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          toggle_after: 600"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h3,{id:"自动化夜间使用更短的自动关闭定时器",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#自动化夜间使用更短的自动关闭定时器",children:"#"}),"自动化：夜间使用更短的自动关闭定时器"]}),`
`,(0,i.jsx)(e.p,{children:"当 Shelly 开关自动关闭走廊的灯时，您可以更改灯保持开启的时长。此自动化在一天结束时将设备的自动关闭定时器设置为 2 分钟。"}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"触发器"}),`：时间
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"时间"}),"：23:00"]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"动作"}),`：Shelly：发送命令
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"设备"}),"：走廊灯"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"命令"}),"：Switch.SetConfig"]}),`
`,(0,i.jsxs)(e.li,{children:[(0,i.jsx)(e.strong,{children:"参数"}),"：",(0,i.jsx)(e.code,{children:"id: 0"}),"，以及一个包含 ",(0,i.jsx)(e.code,{children:"auto_off: true"})," 和 ",(0,i.jsx)(e.code,{children:"auto_off_delay: 120"})," 的 ",(0,i.jsx)(e.code,{children:"config"})]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"夜间使用更短自动关闭定时器的 YAML 示例"}),`
`,(0,i.jsxs)(e.details,{children:[`
`,(0,i.jsx)(e.summary,{children:"示例 YAML 配置"}),`
`,(0,i.jsx)(i.Fragment,{children:(0,i.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,i.jsxs)(e.code,{children:[(0,i.jsxs)(e.span,{className:"line",children:[(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"automation"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:" |"})]}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'  alias: "Shorten the hallway light auto-off timer at night"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  triggers:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - trigger: time"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'      at: "23:00:00"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"  actions:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"    - action: shelly.command"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"      data:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        device_id: abcdef0123456789abcdef0123456789"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:'        command: "Switch.SetConfig"'})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"        params:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          id: 0"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"          config:"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            auto_off: true"})}),`
`,(0,i.jsx)(e.span,{className:"line",children:(0,i.jsx)(e.span,{style:{color:"var(--shiki-token-string)"},children:"            auto_off_delay: 120"})})]})})}),`
`]}),`
`]}),`
`,(0,i.jsxs)(e.h2,{id:"仍然卡住了",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#仍然卡住了",children:"#"}),"仍然卡住了？"]}),`
`,(0,i.jsxs)(e.p,{children:["要单独测试动作，可在自动化编辑器中使用 ",(0,i.jsx)(e.strong,{children:"Run action"})," 运行它，并查看它显示的消息。要查看自动化运行时该动作做了什么，请打开该次运行的追踪。详情请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/testing/index.html",children:"测试自动化"}),"。有关常见问题及其解决方法，请参阅",(0,i.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,i.jsxs)(e.p,{children:["如果这些都没有帮助，Home Assistant 社区会很快提供帮助：加入 ",(0,i.jsx)(e.a,{href:"https://discord.gg/home-assistant",rel:"noopener noreferrer",target:"_blank",children:"Discord"})," 进行实时聊天，在",(0,i.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"上发布你正在调用的动作以及你期望发生的结果，或在",(0,i.jsx)(e.a,{href:"https://reddit.com/r/homeassistant",rel:"noopener noreferrer",target:"_blank",children:"我们的 subreddit /r/homeassistant"})," 上分享。"]}),`
`,(0,i.jsx)(l.P,{type:"tip",title:"Tip",children:(0,i.jsx)(e.p,{children:`
像 ChatGPT 或 Claude 这样的 AI 助手也可以解释动作，或者当你用日常语言描述需求时，为你推荐合适的动作。`})}),`
`,(0,i.jsxs)(e.h2,{id:"相关动作",children:[(0,i.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#相关动作",children:"#"}),"相关动作"]}),`
`,(0,i.jsx)(e.p,{children:"探索相关动作："}),`
`,(0,i.jsxs)(e.ul,{children:[`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/shelly.get_kvs_value/index.html",children:"获取 Shelly KVS 值"}),"：从 Shelly 设备的键值存储（Key-Value Storage）中读取一个值。"]}),`
`]}),`
`,(0,i.jsxs)(e.li,{children:[`
`,(0,i.jsxs)(e.p,{children:[(0,i.jsx)(e.a,{href:"/home-assistant/actions/shelly.set_kvs_value/index.html",children:"设置 Shelly KVS 值"}),"：将一个值存储到 Shelly 设备的键值存储（Key-Value Storage）中。"]}),`
`]}),`
`]})]})}function c(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...r.R(),...s.components};return e?(0,i.jsx)(e,{...s,children:(0,i.jsx)(a,{...s})}):a(s)}c.__RSPRESS_PAGE_META={},c.__RSPRESS_PAGE_META["home-assistant%2Factions%2Fshelly.command.md"]={toc:[{id:"从用户界面使用此动作",text:"从用户界面使用此动作",depth:2},{id:"用户界面中的选项",text:"用户界面中的选项",depth:3},{id:"在-yaml-中使用此动作",text:"在 YAML 中使用此动作",depth:2},{id:"yaml-中的选项",text:"YAML 中的选项",depth:3},{id:"响应数据",text:"响应数据",depth:2},{id:"第一代设备的命令",text:"第一代设备的命令",depth:2},{id:"其他须知",text:"其他须知",depth:2},{id:"故障排除",text:"故障排除",depth:2},{id:"亲自试一试",text:"亲自试一试",depth:2},{id:"更多示例",text:"更多示例",depth:2},{id:"自动化让水泵运行固定时间",text:"自动化：让水泵运行固定时间",depth:3},{id:"自动化夜间使用更短的自动关闭定时器",text:"自动化：夜间使用更短的自动关闭定时器",depth:3},{id:"仍然卡住了",text:"仍然卡住了？",depth:2},{id:"相关动作",text:"相关动作",depth:2}],title:"发送命令",headingTitle:"发送命令",frontmatter:{title:"发送命令",action:"shelly.command",domain:"shelly",description:"向 Shelly 设备发送命令并返回设备的响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",response:"optional",since:2026.12,related_actions:["shelly.get_kvs_value","shelly.set_kvs_value"],search:!1},description:"向 Shelly 设备发送命令并返回设备的响应。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},n.d(e,{},{default:c})}}]);