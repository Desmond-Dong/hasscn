"use strict";(self.rspackChunkhasscn_top=self.rspackChunkhasscn_top||[]).push([["c6l"],{imm(s,e,i){i.N(e);var r=i.r("X1"),n=i.r("l"),t=i.r("A");function l(s){let e={a:"a",code:"code",h1:"h1",h2:"h2",h3:"h3",img:"img",li:"li",ol:"ol",p:"p",pre:"pre",span:"span",strong:"strong",ul:"ul",...n.R(),...s.components};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsxs)(e.h1,{id:"测试自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试自动化",children:"#"}),"测试自动化"]}),`
`,(0,r.jsx)(e.p,{children:"有时自动化没有按你预期的方式运行。可能它根本没有运行，可能在错误的时刻运行，也可能中间的某个动作悄悄失败了。Home Assistant 内置了工具，帮助你确切了解发生了什么，而无需翻查日志文件。"}),`
`,(0,r.jsxs)(e.p,{children:["最有用的工具是",(0,r.jsx)(e.strong,{children:"追踪（trace）"}),"。每次自动化运行时，Home Assistant 都会记录一个逐步的时间线：什么触发了它、检查了哪些条件、每个动作做了什么。你还可以直接在编辑器中测试自动化的部分内容，而无需等待真实的触发器。"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你已经知道症状，例如自动化没有触发，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/troubleshooting/index.html",children:"自动化故障排除"}),"。"]}),`
`,(0,r.jsxs)(e.h2,{id:"测试你的自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试你的自动化",children:"#"}),"测试你的自动化"]}),`
`,(0,r.jsx)(e.p,{children:"许多自动化可以直接在自动化编辑器 UI 中测试。"}),`
`,(0,r.jsxs)(e.h3,{id:"检查条件的状态",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查条件的状态",children:"#"}),"检查条件的状态"]}),`
`,(0,r.jsx)(e.p,{children:"当自动化在自动化编辑器中打开时，你可以随时查看每个条件是否通过。只要条件的某个实体发生变化，例如门被打开，Home Assistant 就会重新检查该条件。依赖于时间、模板或持续时间的条件也会每秒重新检查一次。这样，当情况发生变化时，你可以观察到结果的变化。编辑条件时也会重新检查它。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:[`将鼠标悬停在条件行开头条件图标上的状态指示器上。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Triggered by"})," 条件没有状态指示器。"]}),`
`,(0,r.jsxs)(e.li,{children:[`结果：工具提示显示以下状态之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Condition passes"}),"：条件已满足。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Condition did not pass"}),"：条件未满足。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Invalid condition configuration"}),"：例如，条件的某个选项输入值无效。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"Condition state unknown"}),"：例如，由于某个选项缺少输入值，无法检查条件状态。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"测试条件",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试条件",children:"#"}),"测试条件"]}),`
`,(0,r.jsx)(e.p,{children:"你可以单独测试自动化的每个条件。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:["在条件行右侧，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"测试"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["你可以将",(0,r.jsx)(e.strong,{children:"And"}),"等构建块作为一个整体进行测试，也可以测试其中的每个条件。"]}),`
`,(0,r.jsxs)(e.li,{children:["该测试会单独检查条件，不包含触发器数据或来自前面块的变量。如果条件依赖于它们，结果就不可靠。在这种情况下，请改为",(0,r.jsx)(e.a,{href:"#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器运行自动化"}),"并查看其",(0,r.jsx)(e.a,{href:"#traces",children:"追踪"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`结果：条件会高亮显示几秒钟，以表明在测试时它是否通过：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果条件满足，条件行会显示",(0,r.jsx)(e.strong,{children:"Condition passes"}),"消息。"]}),`
`,(0,r.jsxs)(e.li,{children:["如果条件不满足，条件行会显示",(0,r.jsx)(e.strong,{children:"Condition did not pass"}),"消息。"]}),`
`,(0,r.jsx)(e.li,{children:"如果自动化的所有条件都通过，则自动化被触发时会运行其动作。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"测试动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试动作",children:"#"}),"测试动作"]}),`
`,(0,r.jsx)(e.p,{children:"要测试自动化的单个动作，你可以手动运行它。"}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开你关注的自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:["在动作行右侧，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"运行动作"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["该动作会单独运行，不包含触发器数据、变量或前面块返回的数据。如果动作依赖于它们，请改为",(0,r.jsx)(e.a,{href:"#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器运行自动化"}),"并查看其",(0,r.jsx)(e.a,{href:"#traces",children:"追踪"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["结果：动作立即运行。几秒钟内，动作行会显示",(0,r.jsx)(e.strong,{children:"Action ran successfully"}),"或",(0,r.jsx)(e.strong,{children:"Error running action"}),"消息。"]}),`
`]}),`
`]}),`
`,(0,r.jsx)(e.li,{children:"如果动作失败，在消息显示时选择它，以查看有关错误的更多信息。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"测试所有动作",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试所有动作",children:"#"}),"测试所有动作"]}),`
`,(0,r.jsx)(e.p,{children:"要测试自动化的完整动作序列，你可以一次性手动运行所有动作。这会跳过自动化的触发器和条件。"}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
动作在没有触发器数据的情况下运行，因此没有`,(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-id",children:"触发器 ID"}),"。如果某个动作依赖于哪个触发器启动了自动化，例如",(0,r.jsx)(e.strong,{children:"Choose"}),"块中的",(0,r.jsx)(e.strong,{children:"Triggered by"}),"条件，或使用 ",(0,r.jsx)(e.code,{children:"trigger"})," 数据的模板，请改为",(0,r.jsx)(e.a,{href:"#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器运行自动化"}),"。"]})}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:[`执行以下操作之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在自动化列表中，选择自动化旁边的",(0,r.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]。"]}),`
`,(0,r.jsxs)(e.li,{children:["打开自动化，在自动化编辑器的顶栏中选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"运行动作"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：动作按顺序运行，就像自动化被触发且所有条件都满足一样。动作内部的条件仍然生效，因此条件步骤可以阻止其后的动作。"}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"手动触发自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#手动触发自动化",children:"#"}),"手动触发自动化"]}),`
`,(0,r.jsxs)(e.p,{children:["要一起测试条件和动作，而无需等待真实的触发器，你可以从",(0,r.jsx)(e.strong,{children:"动作"}),"工具触发自动化。"]}),`
`,(0,r.jsx)(t.P,{type:"note",title:"Note",children:(0,r.jsxs)(e.p,{children:[`
自动化在没有触发器数据的情况下运行，因此没有`,(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-id",children:"触发器 ID"}),"。",(0,r.jsx)(e.strong,{children:"Triggered by"}),"条件永远不会满足，使用 ",(0,r.jsx)(e.code,{children:"trigger"})," 数据的模板也没有可读取的内容。如果你的条件或动作依赖于触发器，请改为",(0,r.jsx)(e.a,{href:"#using-a-simulated-trigger-to-test-an-automation",children:"使用模拟触发器运行自动化"}),"。"]})}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_actions/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_actions.svg",alt:"Open Settings > Tools > Actions in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"动作"}),"下拉列表中，选择",(0,r.jsx)(e.strong,{children:"触发自动化"}),"，旁边带有",(0,r.jsx)(e.strong,{children:"自动化"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"添加目标"}),"，然后选择你正在测试的自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:["要检查条件，请关闭",(0,r.jsx)(e.strong,{children:"跳过条件"}),"。要跳过它们，请保持开启。"]}),`
`,(0,r.jsxs)(e.li,{children:["可选：要传递用于测试的变量，请切换到 ",(0,r.jsx)(e.strong,{children:"YAML 模式"}),"，并在动作的 ",(0,r.jsx)(e.code,{children:"data"})," 中的 ",(0,r.jsx)(e.code,{children:"variables"})," 下添加它们。"]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"执行动作"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：自动化运行。如果",(0,r.jsx)(e.strong,{children:"跳过条件"}),"已关闭，自动化会先检查条件。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"使用模拟触发器测试自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#使用模拟触发器测试自动化",children:"#"}),"使用模拟触发器测试自动化"]}),`
`,(0,r.jsxs)(e.p,{children:["要测试其条件或动作依赖于哪个触发器启动它的自动化，请使用模拟触发器运行它。你可以通过模拟状态更改或事件来引发触发器所响应的变化。然后自动化会从头开始运行，并带有真实的触发器数据，包括",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/trigger/index.html#trigger-id",children:"触发器 ID"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["这适用于响应状态更改或事件的触发器，例如",(0,r.jsx)(e.strong,{children:"状态已更改"}),"、",(0,r.jsx)(e.strong,{children:"数值状态越过阈值"}),"和",(0,r.jsx)(e.strong,{children:"收到手动事件"}),"触发器。对于其他触发器，例如时间或 MQTT 触发器，请改为引发触发器所响应的真实事件，例如发布 MQTT 消息。"]}),`
`,(0,r.jsxs)(t.P,{type:"note",title:"Note",children:[(0,r.jsxs)(e.p,{children:[`
`,(0,r.jsx)(e.strong,{children:"设备意外动作的风险"})]}),(0,r.jsx)(e.p,{children:"模拟状态更改或触发事件会启动所有具有响应它的触发器的自动化。这些自动化控制着真实的设备和服务。"}),(0,r.jsx)(e.p,{children:"为避免这种情况："}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"在继续之前，检查哪些自动化会响应此状态更改或事件。"}),`
`,(0,r.jsx)(e.li,{children:`关闭你不希望运行的这些自动化。
:::`}),`
`]}),(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`执行以下操作之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["要模拟状态更改，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_states/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_states.svg",alt:"Open Settings > Tools > States in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"实体"}),"下，选择该实体。然后使用",(0,r.jsx)(e.strong,{children:"设置状态"}),`来重现你的触发器所响应的变化：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["对于",(0,r.jsx)(e.strong,{children:"状态已更改"}),"触发器，将",(0,r.jsx)(e.strong,{children:"状态"}),"从其",(0,r.jsx)(e.strong,{children:"From"}),"值设置为其",(0,r.jsx)(e.strong,{children:"To"}),"值。如果实体已经处于",(0,r.jsx)(e.strong,{children:"To"}),"状态，请先将其设置为另一个状态。再次设置相同的状态不算状态更改，因此触发器不会响应。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于",(0,r.jsx)(e.strong,{children:"数值状态越过阈值"}),"触发器，在",(0,r.jsx)(e.strong,{children:"状态"}),"中设置一个越过其",(0,r.jsx)(e.strong,{children:"Above"}),"或",(0,r.jsx)(e.strong,{children:"Below"}),"阈值的值。如果该值已经越过阈值，请先设置另一侧的值。"]}),`
`,(0,r.jsxs)(e.li,{children:["对于基于属性的触发器，请在",(0,r.jsx)(e.strong,{children:"状态属性（YAML，可选）"}),"下更改该属性。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#setting-the-state-of-an-entity",children:"设置实体的状态"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在此处更改状态不会更改设备。它只更改 Home Assistant 显示的状态，以便触发器响应。测试后，在设备再次报告其状态之前，显示的状态可能是错误的。"}),`
`,(0,r.jsx)(e.li,{children:"结果：每个具有响应该状态更改的触发器的自动化都会启动，并带有模拟更改的触发器数据。自动化的动作会真实运行。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要模拟事件，请前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_events/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_events.svg",alt:"Open Settings > Tools > Events in your Home Assistant instance."})}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果你不知道事件数据的样子，请先",(0,r.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#listening-to-events",children:"监听真实事件"}),"以查看它。"]}),`
`,(0,r.jsxs)(e.li,{children:["输入与你的自动化触发器中相同的",(0,r.jsx)(e.strong,{children:"事件类型"}),"和",(0,r.jsx)(e.strong,{children:"事件数据（YAML，可选）"}),"，然后选择",(0,r.jsx)(e.strong,{children:"触发事件"}),"。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#firing-an-event",children:"触发事件"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"结果：每个具有响应该事件的触发器的自动化都会启动，并带有模拟事件的触发器数据。自动化的动作会真实运行。"}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要查看自动化做了什么，请打开其",(0,r.jsx)(e.a,{href:"#traces",children:"追踪"}),"。"]}),`
`]}),(0,r.jsxs)(e.h3,{id:"检查是什么触发了自动化",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查是什么触发了自动化",children:"#"}),"检查是什么触发了自动化"]}),(0,r.jsx)(e.p,{children:"当自动化在自动化编辑器中打开时，你可以看到触发器何时响应，以及它响应了什么。"}),(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`,(0,r.jsxs)(e.li,{children:["当触发器响应时，其行会显示",(0,r.jsx)(e.strong,{children:"Triggered"}),`消息几秒钟。选择该消息。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：",(0,r.jsx)(e.strong,{children:"触发事件详情"}),"对话框以 YAML 格式显示触发器数据，例如实体及其旧状态和新状态。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"检查你的-yaml-配置",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#检查你的-yaml-配置",children:"#"}),"检查你的 YAML 配置"]}),(0,r.jsx)(e.p,{children:"如果你在用 YAML 编写自动化，请在重启 Home Assistant 之前检查配置是否存在语法错误。"}),(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/tools_yaml/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/tools_yaml.svg",alt:"Open Settings > Tools > YAML in your Home Assistant instance."})}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"检查并重启"}),"部分，选择",(0,r.jsx)(e.strong,{children:"检查配置"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：Home Assistant 显示配置是否有效，并列出任何错误或警告。"}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h2,{id:"追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#追踪",children:"#"}),"追踪"]}),(0,r.jsxs)(e.p,{children:["每次自动化运行时，Home Assistant 都会记录一个追踪：一份逐步的记录。追踪显示哪个触发器启动了自动化、每个条件是否通过、每个动作做了什么，以及哪些变量发生了变化。如果你手动运行了动作，追踪中没有触发器，并且自动化的条件会被跳过。动作内部的条件（例如",(0,r.jsx)(e.strong,{children:"If-then"}),"或",(0,r.jsx)(e.strong,{children:"Choose"}),"块中的条件）仍会运行并显示。使用它来找出自动化为什么没有按你预期的方式运行。"]}),(0,r.jsxs)(e.h3,{id:"查看自动化的追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#查看自动化的追踪",children:"#"}),"查看自动化的追踪"]}),(0,r.jsxs)(e.p,{children:["当自动化没有按预期运行时，执行此操作，以查看它走了哪条路径以及在哪里停止。你可以从自动化列表、自动化编辑器或",(0,r.jsx)(e.strong,{children:"活动"}),"中打开追踪。"]}),(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`执行以下操作之一：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})}),"。在自动化列表中，选择自动化旁边的",(0,r.jsx)(e.strong,{children:"溢出菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"追踪"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：最新一次运行的追踪会打开。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在自动化编辑器中，在顶栏中选择",(0,r.jsx)(e.strong,{children:"追踪"}),"。在窄屏幕上，选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"追踪"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：最新一次运行的追踪会打开。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["在",(0,r.jsx)(e.strong,{children:"活动"}),"中，选择由该自动化引起的一个条目。在打开的对话框中，选择自动化旁边的",(0,r.jsx)(e.strong,{children:"查看追踪"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：引起此条目的那次运行的追踪会打开。如果自动化调用了脚本，每个脚本运行都有自己的",(0,r.jsx)(e.strong,{children:"查看追踪"}),"，可打开该次运行的追踪。"]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["要查看另一次运行，请在",(0,r.jsx)(e.strong,{children:"选择追踪"}),"下选择它，或选择",(0,r.jsx)(e.strong,{children:"较早的追踪"})," [mdi:ray-end-arrow]或",(0,r.jsx)(e.strong,{children:"较新的追踪"}),` [mdi:ray-start-arrow]。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["列表显示每次运行的开始时间和结束方式，例如",(0,r.jsx)(e.strong,{children:"因条件未满足而停止"}),"。"]}),`
`]}),`
`]}),`
`]}),(0,r.jsxs)(e.h3,{id:"追踪的组成部分",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#追踪的组成部分",children:"#"}),"追踪的组成部分"]}),(0,r.jsx)(e.p,{children:"图表显示了自动化所走的路径。要查看某个步骤中发生了什么，请在图表中选择它。"}),(0,r.jsx)(e.p,{children:"触发器、条件和动作会以其类型的图标显示。常见的触发器和条件使用以下图标："}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["[mdi:state-machine] ",(0,r.jsx)(e.strong,{children:"状态已更改"}),"触发器和",(0,r.jsx)(e.strong,{children:"状态"}),"条件。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:numeric] ",(0,r.jsx)(e.strong,{children:"数值状态越过阈值"}),"触发器和",(0,r.jsx)(e.strong,{children:"数值状态"}),"条件。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:clock-outline] ",(0,r.jsx)(e.strong,{children:"时间"}),"触发器和条件。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:av-timer] ",(0,r.jsx)(e.strong,{children:"时间模式"}),"触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:weather-sunny] ",(0,r.jsx)(e.strong,{children:"太阳"}),"触发器和条件。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:gesture-double-tap] ",(0,r.jsx)(e.strong,{children:"收到手动事件"}),"触发器。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:map-marker-radius] ",(0,r.jsx)(e.strong,{children:"地理位置区域"}),"触发器和条件。"]}),`
`]}),(0,r.jsx)(e.p,{children:"构建块使用以下图标："}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["[mdi:arrow-decision] ",(0,r.jsx)(e.strong,{children:"Choose"}),"。如果自动化选择了某个选项，该选项会显示 [mdi:checkbox-marked-outline]，否则显示 [mdi:checkbox-blank-outline]。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:call-split] ",(0,r.jsx)(e.strong,{children:"If-then"}),"，其中 [mdi:call-received] 表示",(0,r.jsx)(e.strong,{children:"Then"}),"，[mdi:call-missed] 表示",(0,r.jsx)(e.strong,{children:"Else"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:refresh] ",(0,r.jsx)(e.strong,{children:"Repeat"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:format-list-numbered] ",(0,r.jsx)(e.strong,{children:"按顺序运行"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:shuffle-disabled] ",(0,r.jsx)(e.strong,{children:"并行运行"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:timer-outline] ",(0,r.jsx)(e.strong,{children:"等待时间流逝（延迟）"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:code-braces] ",(0,r.jsx)(e.strong,{children:"等待模板"}),"。"]}),`
`,(0,r.jsxs)(e.li,{children:["[mdi:traffic-light] ",(0,r.jsx)(e.strong,{children:"等待触发器"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"[mdi:close] 条件未满足时路径的终点。"}),`
`]}),(0,r.jsx)(e.p,{children:"图表旁边的标签页显示更多信息："}),(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"步骤详情"}),`：所选步骤的结果，包含以下标签页：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"步骤配置"}),"：该步骤的配置。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"已更改的变量"}),"：该步骤更改的变量。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"相关活动"}),"：该步骤引起的活动。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"追踪时间线"}),"：运行了哪些步骤，以及何时运行。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"相关活动"}),"：与此自动化运行相关的活动。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"自动化配置"}),"：自动化运行时的配置。"]}),`
`,(0,r.jsxs)(e.li,{children:[(0,r.jsx)(e.strong,{children:"蓝图配置"}),"：仅当自动化是从蓝图创建时才显示。"]}),`
`]}),(0,r.jsxs)(e.h3,{id:"下载追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#下载追踪",children:"#"}),"下载追踪"]}),(0,r.jsxs)(e.p,{children:["下载追踪以便在报告问题或寻求帮助时分享，例如在",(0,r.jsx)(e.a,{href:"https://community.home-assistant.io",rel:"noopener noreferrer",target:"_blank",children:"社区论坛"}),"中。"]}),(0,r.jsxs)(e.p,{children:[`:::important
`,(0,r.jsx)(e.strong,{children:"分享追踪时暴露密码和个人数据的风险"})]}),(0,r.jsxs)(e.p,{children:["下载的追踪可能包含私密信息，例如来自你的 ",(0,r.jsx)(e.code,{children:"secrets.yaml"})," 文件的密码，或某个人的位置。"]}),(0,r.jsxs)(e.p,{children:["在分享追踪之前，请删除这些信息。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"#preparing-a-trace-for-sharing",children:"准备要分享的追踪"}),"。"]}),(0,r.jsx)(e.p,{children:"如果你已经分享了密码或 webhook ID，请更改它们。"})]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["打开你想要下载的追踪。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"#viewing-the-traces-of-an-automation",children:"查看自动化的追踪"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["如果在你打开追踪后自动化又运行了，请选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"刷新"}),"以加载新的运行。"]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"下载追踪"}),`。
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsx)(e.li,{children:"结果：你的浏览器将追踪及其相关活动下载为 JSON 文件。"}),`
`,(0,r.jsxs)(e.li,{children:["在分享文件之前，请先进行处理。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"#preparing-a-trace-for-sharing",children:"准备要分享的追踪"}),"。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"准备要分享的追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#准备要分享的追踪",children:"#"}),"准备要分享的追踪"]}),`
`,(0,r.jsx)(e.p,{children:"追踪可能包含私密信息，任何与你分享它的人都可以读取它。例如，追踪可能包含以下信息："}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["自动化的配置，包括来自你的 ",(0,r.jsx)(e.code,{children:"secrets.yaml"})," 文件的真实值，例如密码、API 密钥或 webhook ID。"]}),`
`,(0,r.jsx)(e.li,{children:"实体的状态和属性，例如某个人或手机的位置。"}),`
`,(0,r.jsx)(e.li,{children:"启动自动化的数据，例如 webhook 请求的内容。"}),`
`,(0,r.jsx)(e.li,{children:"你家中人员、设备和区域的名称。"}),`
`]}),`
`,(0,r.jsx)(e.p,{children:"在分享追踪之前，请按照以下步骤删除这些信息："}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:["下载追踪。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"#downloading-a-trace",children:"下载追踪"}),"。"]}),`
`,(0,r.jsx)(e.li,{children:"在文本编辑器中打开下载的文件。"}),`
`,(0,r.jsxs)(e.li,{children:[`在文件中搜索私密值。查找以下值：
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["来自你的 ",(0,r.jsx)(e.code,{children:"secrets.yaml"})," 文件的密码、API 密钥和令牌。"]}),`
`,(0,r.jsx)(e.li,{children:"Webhook ID。"}),`
`,(0,r.jsxs)(e.li,{children:["坐标（",(0,r.jsx)(e.code,{children:"latitude"})," 和 ",(0,r.jsx)(e.code,{children:"longitude"}),"），例如启动自动化的人员或手机的坐标。"]}),`
`,(0,r.jsx)(e.li,{children:"街道地址，如果自动化使用状态为地址的实体，例如 Companion 应用的地理编码位置传感器。"}),`
`,(0,r.jsx)(e.li,{children:"电话号码和电子邮件地址，如果自动化向它们发送消息，例如通过短信或电子邮件通知。"}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:["将私密文本替换为占位符，例如 ",(0,r.jsx)(e.code,{children:"REDACTED"}),"，并保留周围的引号。将私密数字（例如坐标）替换为数字占位符，例如 ",(0,r.jsx)(e.code,{children:"0"}),"。保持 JSON 结构的其余部分不变。"]}),`
`,(0,r.jsx)(e.li,{children:"保存文件，并分享编辑后的副本。"}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"保留多少条追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#保留多少条追踪",children:"#"}),"保留多少条追踪"]}),`
`,(0,r.jsxs)(e.p,{children:["Home Assistant 会保留每个自动化的最后 5 条追踪。某些触发器在注意到相关变化但未启动自动化时，也会记录一条追踪。这些追踪被标记为",(0,r.jsx)(e.strong,{children:"未触发"}),"。它们被单独保存，因此永远不会取代真实运行的追踪。"]}),`
`,(0,r.jsxs)(e.h3,{id:"为什么你想要的追踪不见了",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#为什么你想要的追踪不见了",children:"#"}),"为什么你想要的追踪不见了"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你找不到某次运行的追踪，很可能是被更新的运行取代了。每次运行都会占用一条存储的追踪，包括立即停止的运行。例如，当条件未满足时，或当自动化已经在",(0,r.jsx)(e.strong,{children:"Single"}),(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/modes/index.html",children:"模式"}),"下运行时，运行会立即停止。如果自动化频繁启动，这些短暂的运行可能会挤掉你想查看的追踪。要保留更多追踪，请参阅",(0,r.jsx)(e.a,{href:"#changing-the-number-of-stored-traces",children:"更改存储的追踪数量"}),"。"]}),`
`,(0,r.jsxs)(e.p,{children:["在 Home Assistant 意外停止后，或者如果 YAML 中的自动化没有 ",(0,r.jsx)(e.code,{children:"id"}),"，追踪也可能丢失。有关详细信息，请参阅",(0,r.jsx)(e.a,{href:"#traces-after-a-restart",children:"重启后的追踪"}),"和",(0,r.jsx)(e.a,{href:"#traces-of-automations-created-in-yaml",children:"以 YAML 创建的自动化的追踪"}),"。"]}),`
`,(0,r.jsxs)(e.h3,{id:"更改存储的追踪数量",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#更改存储的追踪数量",children:"#"}),"更改存储的追踪数量"]}),`
`,(0,r.jsxs)(e.p,{children:["默认情况下，Home Assistant 会保留每个自动化的最后 5 条追踪。要保留更多，请向自动化添加 ",(0,r.jsx)(e.code,{children:"trace"})," 选项。可视化编辑器没有此选项的字段，因此你需要在 YAML 中添加它。"]}),`
`,(0,r.jsxs)(e.ol,{children:[`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["前往 ",(0,r.jsx)(e.a,{href:"https://my.home-assistant.io/redirect/automations/",rel:"noopener noreferrer",target:"_blank",children:(0,r.jsx)(e.img,{src:"https://my.home-assistant.io/badges/automations.svg",alt:"Open Settings > Automations & scenes in your Home Assistant instance."})})," 并打开该自动化。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["选择",(0,r.jsx)(e.strong,{children:"菜单"})," [mdi:dots-vertical]，然后选择",(0,r.jsx)(e.strong,{children:"以 YAML 编辑"}),"。"]}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsx)(e.p,{children:"添加以下选项，并设置你想要保留的追踪数量："}),`
`,(0,r.jsx)(r.Fragment,{children:(0,r.jsx)(e.pre,{className:"shiki css-variables",style:{backgroundColor:"var(--shiki-background)",color:"var(--shiki-foreground)"},tabIndex:"0",lang:"yaml",children:(0,r.jsxs)(e.code,{children:[(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"trace"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"})]}),`
`,(0,r.jsxs)(e.span,{className:"line",children:[(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:"  stored_traces"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-keyword)"},children:":"}),(0,r.jsx)(e.span,{style:{color:"var(--shiki-token-constant)"},children:" 20"})]})]})})}),`
`]}),`
`,(0,r.jsxs)(e.li,{children:[`
`,(0,r.jsxs)(e.p,{children:["选择",(0,r.jsx)(e.strong,{children:"保存"}),"。"]}),`
`,(0,r.jsxs)(e.ul,{children:[`
`,(0,r.jsxs)(e.li,{children:["结果：Home Assistant 会保留最多此数量的运行追踪，以及相同数量的",(0,r.jsx)(e.strong,{children:"未触发"}),"追踪。"]}),`
`]}),`
`]}),`
`]}),`
`,(0,r.jsxs)(e.h3,{id:"重启后的追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#重启后的追踪",children:"#"}),"重启后的追踪"]}),`
`,(0,r.jsx)(e.p,{children:"Home Assistant 重启时追踪会被保留。Home Assistant 在停止时保存它们，并在启动后重新加载。如果 Home Assistant 意外停止，例如断电时，自上次重启以来的追踪会丢失。"}),`
`,(0,r.jsxs)(e.h3,{id:"以-yaml-创建的自动化的追踪",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#以-yaml-创建的自动化的追踪",children:"#"}),"以 YAML 创建的自动化的追踪"]}),`
`,(0,r.jsxs)(e.p,{children:["以 YAML 创建的自动化必须具有 ",(0,r.jsx)(e.a,{href:"/home-assistant/docs/automation/yaml/index.html#migrating-your-yaml-automations-to-automationsyaml",children:(0,r.jsx)(e.code,{children:"id"})}),"，其追踪才可用。"]}),`
`,(0,r.jsxs)(e.h2,{id:"测试模板",children:[(0,r.jsx)(e.a,{className:"rp-header-anchor","aria-hidden":"true",tabIndex:"-1",href:"#测试模板",children:"#"}),"测试模板"]}),`
`,(0,r.jsxs)(e.p,{children:["如果你的自动化使用了",(0,r.jsx)(e.a,{href:"/home-assistant/docs/templating/index.html",children:"模板"}),"，请在将其用于自动化之前先在模板编辑器中测试。模板编辑器没有 ",(0,r.jsx)(e.code,{children:"trigger"})," 变量，因此你需要自己定义模板所使用的值。有关步骤，请参阅",(0,r.jsx)(e.a,{href:"/home-assistant/docs/tools/dev-tools/index.html#testing-a-template",children:"测试模板"}),"。"]})]})}function d(){let s=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},{wrapper:e}={...n.R(),...s.components};return e?(0,r.jsx)(e,{...s,children:(0,r.jsx)(l,{...s})}):l(s)}d.__RSPRESS_PAGE_META={},d.__RSPRESS_PAGE_META["home-assistant%2Fdocs%2Fautomation%2Ftesting.md"]={toc:[{id:"测试你的自动化",text:"测试你的自动化",depth:2},{id:"检查条件的状态",text:"检查条件的状态",depth:3},{id:"测试条件",text:"测试条件",depth:3},{id:"测试动作",text:"测试动作",depth:3},{id:"测试所有动作",text:"测试所有动作",depth:3},{id:"手动触发自动化",text:"手动触发自动化",depth:3},{id:"使用模拟触发器测试自动化",text:"使用模拟触发器测试自动化",depth:3},{id:"检查是什么触发了自动化",text:"检查是什么触发了自动化",depth:3},{id:"检查你的-yaml-配置",text:"检查你的 YAML 配置",depth:3},{id:"追踪",text:"追踪",depth:2},{id:"查看自动化的追踪",text:"查看自动化的追踪",depth:3},{id:"追踪的组成部分",text:"追踪的组成部分",depth:3},{id:"下载追踪",text:"下载追踪",depth:3},{id:"准备要分享的追踪",text:"准备要分享的追踪",depth:3},{id:"保留多少条追踪",text:"保留多少条追踪",depth:3},{id:"为什么你想要的追踪不见了",text:"为什么你想要的追踪不见了",depth:3},{id:"更改存储的追踪数量",text:"更改存储的追踪数量",depth:3},{id:"重启后的追踪",text:"重启后的追踪",depth:3},{id:"以-yaml-创建的自动化的追踪",text:"以 YAML 创建的自动化的追踪",depth:3},{id:"测试模板",text:"测试模板",depth:2}],title:"测试自动化",headingTitle:"测试自动化",frontmatter:{title:"测试自动化",description:"如何测试自动化的触发器、条件和动作，以及如何使用追踪（trace）逐步查看自动化做了什么。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。",search:!1},description:"如何测试自动化的触发器、条件和动作，以及如何使用追踪（trace）逐步查看自动化做了什么。 本页属于 Home Assistant 中文文档，适合查阅安装部署、集成、自动化与日常使用说明。"},i.d(e,{},{default:d})}}]);